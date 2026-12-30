/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Le = "srgb", Ts = "srgb-linear", zo = "linear", Se = "srgb";
const rh = "300 es";
class As {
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
      for (let r = 0, o = i.length; r < o; r++)
        i[r].call(this, t);
      t.target = null;
    }
  }
}
const nn = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], wa = Math.PI / 180, ol = 180 / Math.PI;
function ti() {
  const s = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (nn[s & 255] + nn[s >> 8 & 255] + nn[s >> 16 & 255] + nn[s >> 24 & 255] + "-" + nn[t & 255] + nn[t >> 8 & 255] + "-" + nn[t >> 16 & 15 | 64] + nn[t >> 24 & 255] + "-" + nn[e & 63 | 128] + nn[e >> 8 & 255] + "-" + nn[e >> 16 & 255] + nn[e >> 24 & 255] + nn[n & 255] + nn[n >> 8 & 255] + nn[n >> 16 & 255] + nn[n >> 24 & 255]).toLowerCase();
}
function $e(s, t, e) {
  return Math.max(t, Math.min(e, s));
}
function Dd(s, t) {
  return (s % t + t) % t;
}
function Sa(s, t, e) {
  return (1 - e) * s + e * t;
}
function Un(s, t) {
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
function be(s, t) {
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
class it {
  constructor(t = 0, e = 0) {
    it.prototype.isVector2 = !0, this.x = t, this.y = e;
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
    return Math.acos($e(n, -1, 1));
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
    const n = Math.cos(e), i = Math.sin(e), r = this.x - t.x, o = this.y - t.y;
    return this.x = r * n - o * i + t.x, this.y = r * i + o * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class ne {
  constructor(t, e, n, i, r, o, a, l, c) {
    ne.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, i, r, o, a, l, c);
  }
  set(t, e, n, i, r, o, a, l, c) {
    const h = this.elements;
    return h[0] = t, h[1] = i, h[2] = a, h[3] = e, h[4] = r, h[5] = l, h[6] = n, h[7] = o, h[8] = c, this;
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
    const n = t.elements, i = e.elements, r = this.elements, o = n[0], a = n[3], l = n[6], c = n[1], h = n[4], u = n[7], f = n[2], g = n[5], _ = n[8], m = i[0], p = i[3], d = i[6], M = i[1], y = i[4], x = i[7], N = i[2], R = i[5], L = i[8];
    return r[0] = o * m + a * M + l * N, r[3] = o * p + a * y + l * R, r[6] = o * d + a * x + l * L, r[1] = c * m + h * M + u * N, r[4] = c * p + h * y + u * R, r[7] = c * d + h * x + u * L, r[2] = f * m + g * M + _ * N, r[5] = f * p + g * y + _ * R, r[8] = f * d + g * x + _ * L, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8];
    return e * o * h - e * a * c - n * r * h + n * a * l + i * r * c - i * o * l;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], u = h * o - a * c, f = a * l - h * r, g = c * r - o * l, _ = e * u + n * f + i * g;
    if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const m = 1 / _;
    return t[0] = u * m, t[1] = (i * c - h * n) * m, t[2] = (a * n - i * o) * m, t[3] = f * m, t[4] = (h * e - i * l) * m, t[5] = (i * r - a * e) * m, t[6] = g * m, t[7] = (n * l - c * e) * m, t[8] = (o * e - n * r) * m, this;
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
  setUvTransform(t, e, n, i, r, o, a) {
    const l = Math.cos(r), c = Math.sin(r);
    return this.set(
      n * l,
      n * c,
      -n * (l * o + c * a) + o + t,
      -i * c,
      i * l,
      -i * (-c * o + l * a) + a + e,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, e) {
    return this.premultiply(ba.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(ba.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(ba.makeTranslation(t, e)), this;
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
const ba = /* @__PURE__ */ new ne();
function Au(s) {
  for (let t = s.length - 1; t >= 0; --t)
    if (s[t] >= 65535) return !0;
  return !1;
}
function cr(s) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s);
}
function Ld() {
  const s = cr("canvas");
  return s.style.display = "block", s;
}
const oh = {};
function sr(s) {
  s in oh || (oh[s] = !0, console.warn(s));
}
function Fd(s, t, e) {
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
function Id(s) {
  const t = s.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function Ud(s) {
  const t = s.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const pe = {
  enabled: !0,
  workingColorSpace: Ts,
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
    return this.enabled === !1 || t === e || !t || !e || (this.spaces[t].transfer === Se && (s.r = ei(s.r), s.g = ei(s.g), s.b = ei(s.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (s.applyMatrix3(this.spaces[t].toXYZ), s.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === Se && (s.r = ws(s.r), s.g = ws(s.g), s.b = ws(s.b))), s;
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
    return s === "" ? zo : this.spaces[s].transfer;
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
function ei(s) {
  return s < 0.04045 ? s * 0.0773993808 : Math.pow(s * 0.9478672986 + 0.0521327014, 2.4);
}
function ws(s) {
  return s < 31308e-7 ? s * 12.92 : 1.055 * Math.pow(s, 0.41666) - 0.055;
}
const ah = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], lh = [0.2126, 0.7152, 0.0722], ch = [0.3127, 0.329], hh = /* @__PURE__ */ new ne().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), uh = /* @__PURE__ */ new ne().set(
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
pe.define({
  [Ts]: {
    primaries: ah,
    whitePoint: ch,
    transfer: zo,
    toXYZ: hh,
    fromXYZ: uh,
    luminanceCoefficients: lh,
    workingColorSpaceConfig: { unpackColorSpace: Le },
    outputColorSpaceConfig: { drawingBufferColorSpace: Le }
  },
  [Le]: {
    primaries: ah,
    whitePoint: ch,
    transfer: Se,
    toXYZ: hh,
    fromXYZ: uh,
    luminanceCoefficients: lh,
    outputColorSpaceConfig: { drawingBufferColorSpace: Le }
  }
});
let ts;
class Nd {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      ts === void 0 && (ts = cr("canvas")), ts.width = t.width, ts.height = t.height;
      const n = ts.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = ts;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = cr("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const i = n.getImageData(0, 0, t.width, t.height), r = i.data;
      for (let o = 0; o < r.length; o++)
        r[o] = ei(r[o] / 255) * 255;
      return n.putImageData(i, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(ei(e[n] / 255) * 255) : e[n] = ei(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let Bd = 0;
class Cu {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Bd++ }), this.uuid = ti(), this.data = t, this.dataReady = !0, this.version = 0;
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
        for (let o = 0, a = i.length; o < a; o++)
          i[o].isDataTexture ? r.push(Ea(i[o].image)) : r.push(Ea(i[o]));
      } else
        r = Ea(i);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function Ea(s) {
  return typeof HTMLImageElement < "u" && s instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s instanceof ImageBitmap ? Nd.getDataURL(s) : s.data ? {
    data: Array.from(s.data),
    width: s.width,
    height: s.height,
    type: s.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let zd = 0;
class tn extends As {
  constructor(t = tn.DEFAULT_IMAGE, e = tn.DEFAULT_MAPPING, n = 1001, i = 1001, r = 1006, o = 1008, a = 1023, l = 1009, c = tn.DEFAULT_ANISOTROPY, h = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: zd++ }), this.uuid = ti(), this.name = "", this.source = new Cu(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new it(0, 0), this.repeat = new it(1, 1), this.center = new it(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new ne(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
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
tn.DEFAULT_IMAGE = null;
tn.DEFAULT_MAPPING = 300;
tn.DEFAULT_ANISOTROPY = 1;
class me {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    me.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = i;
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
    const e = this.x, n = this.y, i = this.z, r = this.w, o = t.elements;
    return this.x = o[0] * e + o[4] * n + o[8] * i + o[12] * r, this.y = o[1] * e + o[5] * n + o[9] * i + o[13] * r, this.z = o[2] * e + o[6] * n + o[10] * i + o[14] * r, this.w = o[3] * e + o[7] * n + o[11] * i + o[15] * r, this;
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
    const l = t.elements, c = l[0], h = l[4], u = l[8], f = l[1], g = l[5], _ = l[9], m = l[2], p = l[6], d = l[10];
    if (Math.abs(h - f) < 0.01 && Math.abs(u - m) < 0.01 && Math.abs(_ - p) < 0.01) {
      if (Math.abs(h + f) < 0.1 && Math.abs(u + m) < 0.1 && Math.abs(_ + p) < 0.1 && Math.abs(c + g + d - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const y = (c + 1) / 2, x = (g + 1) / 2, N = (d + 1) / 2, R = (h + f) / 4, L = (u + m) / 4, U = (_ + p) / 4;
      return y > x && y > N ? y < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(y), i = R / n, r = L / n) : x > N ? x < 0.01 ? (n = 0.707106781, i = 0, r = 0.707106781) : (i = Math.sqrt(x), n = R / i, r = U / i) : N < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(N), n = L / r, i = U / r), this.set(n, i, r, e), this;
    }
    let M = Math.sqrt((p - _) * (p - _) + (u - m) * (u - m) + (f - h) * (f - h));
    return Math.abs(M) < 1e-3 && (M = 1), this.x = (p - _) / M, this.y = (u - m) / M, this.z = (f - h) / M, this.w = Math.acos((c + g + d - 1) / 2), this;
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
class Od extends As {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new me(0, 0, t, e), this.scissorTest = !1, this.viewport = new me(0, 0, t, e);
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
    const r = new tn(i, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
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
    return this.texture.source = new Cu(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class bn extends Od {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class Ru extends tn {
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
class kd extends tn {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class fr {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = i;
  }
  static slerpFlat(t, e, n, i, r, o, a) {
    let l = n[i + 0], c = n[i + 1], h = n[i + 2], u = n[i + 3];
    const f = r[o + 0], g = r[o + 1], _ = r[o + 2], m = r[o + 3];
    if (a === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (a === 1) {
      t[e + 0] = f, t[e + 1] = g, t[e + 2] = _, t[e + 3] = m;
      return;
    }
    if (u !== m || l !== f || c !== g || h !== _) {
      let p = 1 - a;
      const d = l * f + c * g + h * _ + u * m, M = d >= 0 ? 1 : -1, y = 1 - d * d;
      if (y > Number.EPSILON) {
        const N = Math.sqrt(y), R = Math.atan2(N, d * M);
        p = Math.sin(p * R) / N, a = Math.sin(a * R) / N;
      }
      const x = a * M;
      if (l = l * p + f * x, c = c * p + g * x, h = h * p + _ * x, u = u * p + m * x, p === 1 - a) {
        const N = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= N, c *= N, h *= N, u *= N;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, i, r, o) {
    const a = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], u = r[o], f = r[o + 1], g = r[o + 2], _ = r[o + 3];
    return t[e] = a * _ + h * u + l * g - c * f, t[e + 1] = l * _ + h * f + c * u - a * g, t[e + 2] = c * _ + h * g + a * f - l * u, t[e + 3] = h * _ - a * u - l * f - c * g, t;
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
    const n = t._x, i = t._y, r = t._z, o = t._order, a = Math.cos, l = Math.sin, c = a(n / 2), h = a(i / 2), u = a(r / 2), f = l(n / 2), g = l(i / 2), _ = l(r / 2);
    switch (o) {
      case "XYZ":
        this._x = f * h * u + c * g * _, this._y = c * g * u - f * h * _, this._z = c * h * _ + f * g * u, this._w = c * h * u - f * g * _;
        break;
      case "YXZ":
        this._x = f * h * u + c * g * _, this._y = c * g * u - f * h * _, this._z = c * h * _ - f * g * u, this._w = c * h * u + f * g * _;
        break;
      case "ZXY":
        this._x = f * h * u - c * g * _, this._y = c * g * u + f * h * _, this._z = c * h * _ + f * g * u, this._w = c * h * u - f * g * _;
        break;
      case "ZYX":
        this._x = f * h * u - c * g * _, this._y = c * g * u + f * h * _, this._z = c * h * _ - f * g * u, this._w = c * h * u + f * g * _;
        break;
      case "YZX":
        this._x = f * h * u + c * g * _, this._y = c * g * u + f * h * _, this._z = c * h * _ - f * g * u, this._w = c * h * u - f * g * _;
        break;
      case "XZY":
        this._x = f * h * u - c * g * _, this._y = c * g * u - f * h * _, this._z = c * h * _ + f * g * u, this._w = c * h * u + f * g * _;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const n = e / 2, i = Math.sin(n);
    return this._x = t.x * i, this._y = t.y * i, this._z = t.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], i = e[4], r = e[8], o = e[1], a = e[5], l = e[9], c = e[2], h = e[6], u = e[10], f = n + a + u;
    if (f > 0) {
      const g = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / g, this._x = (h - l) * g, this._y = (r - c) * g, this._z = (o - i) * g;
    } else if (n > a && n > u) {
      const g = 2 * Math.sqrt(1 + n - a - u);
      this._w = (h - l) / g, this._x = 0.25 * g, this._y = (i + o) / g, this._z = (r + c) / g;
    } else if (a > u) {
      const g = 2 * Math.sqrt(1 + a - n - u);
      this._w = (r - c) / g, this._x = (i + o) / g, this._y = 0.25 * g, this._z = (l + h) / g;
    } else {
      const g = 2 * Math.sqrt(1 + u - n - a);
      this._w = (o - i) / g, this._x = (r + c) / g, this._y = (l + h) / g, this._z = 0.25 * g;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs($e(this.dot(t), -1, 1)));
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
    const n = t._x, i = t._y, r = t._z, o = t._w, a = e._x, l = e._y, c = e._z, h = e._w;
    return this._x = n * h + o * a + i * c - r * l, this._y = i * h + o * l + r * a - n * c, this._z = r * h + o * c + n * l - i * a, this._w = o * h - n * a - i * l - r * c, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, i = this._y, r = this._z, o = this._w;
    let a = o * t._w + n * t._x + i * t._y + r * t._z;
    if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1)
      return this._w = o, this._x = n, this._y = i, this._z = r, this;
    const l = 1 - a * a;
    if (l <= Number.EPSILON) {
      const g = 1 - e;
      return this._w = g * o + e * this._w, this._x = g * n + e * this._x, this._y = g * i + e * this._y, this._z = g * r + e * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), h = Math.atan2(c, a), u = Math.sin((1 - e) * h) / c, f = Math.sin(e * h) / c;
    return this._w = o * u + this._w * f, this._x = n * u + this._x * f, this._y = i * u + this._y * f, this._z = r * u + this._z * f, this._onChangeCallback(), this;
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
    return this.applyQuaternion(dh.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(dh.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, i = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * i, this.y = r[1] * e + r[4] * n + r[7] * i, this.z = r[2] * e + r[5] * n + r[8] * i, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, i = this.z, r = t.elements, o = 1 / (r[3] * e + r[7] * n + r[11] * i + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * i + r[12]) * o, this.y = (r[1] * e + r[5] * n + r[9] * i + r[13]) * o, this.z = (r[2] * e + r[6] * n + r[10] * i + r[14]) * o, this;
  }
  applyQuaternion(t) {
    const e = this.x, n = this.y, i = this.z, r = t.x, o = t.y, a = t.z, l = t.w, c = 2 * (o * i - a * n), h = 2 * (a * e - r * i), u = 2 * (r * n - o * e);
    return this.x = e + l * c + o * u - a * h, this.y = n + l * h + a * c - r * u, this.z = i + l * u + r * h - o * c, this;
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
    const n = t.x, i = t.y, r = t.z, o = e.x, a = e.y, l = e.z;
    return this.x = i * l - r * a, this.y = r * o - n * l, this.z = n * a - i * o, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return Ta.copy(this).projectOnVector(t), this.sub(Ta);
  }
  reflect(t) {
    return this.sub(Ta.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos($e(n, -1, 1));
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
const Ta = /* @__PURE__ */ new b(), dh = /* @__PURE__ */ new fr();
class Bi {
  constructor(t = new b(1 / 0, 1 / 0, 1 / 0), e = new b(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(An.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(An.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = An.copy(e).multiplyScalar(0.5);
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
          t.isMesh === !0 ? t.getVertexPosition(o, An) : An.fromBufferAttribute(r, o), An.applyMatrix4(t.matrixWorld), this.expandByPoint(An);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), $r.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), $r.copy(n.boundingBox)), $r.applyMatrix4(t.matrixWorld), this.union($r);
    }
    const i = t.children;
    for (let r = 0, o = i.length; r < o; r++)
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
    return this.clampPoint(t.center, An), An.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(qs), Zr.subVectors(this.max, qs), es.subVectors(t.a, qs), ns.subVectors(t.b, qs), is.subVectors(t.c, qs), ai.subVectors(ns, es), li.subVectors(is, ns), Ti.subVectors(es, is);
    let e = [
      0,
      -ai.z,
      ai.y,
      0,
      -li.z,
      li.y,
      0,
      -Ti.z,
      Ti.y,
      ai.z,
      0,
      -ai.x,
      li.z,
      0,
      -li.x,
      Ti.z,
      0,
      -Ti.x,
      -ai.y,
      ai.x,
      0,
      -li.y,
      li.x,
      0,
      -Ti.y,
      Ti.x,
      0
    ];
    return !Aa(e, es, ns, is, Zr) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Aa(e, es, ns, is, Zr)) ? !1 : (jr.crossVectors(ai, li), e = [jr.x, jr.y, jr.z], Aa(e, es, ns, is, Zr));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, An).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(An).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Hn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Hn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Hn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Hn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Hn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Hn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Hn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Hn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Hn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const Hn = [
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b()
], An = /* @__PURE__ */ new b(), $r = /* @__PURE__ */ new Bi(), es = /* @__PURE__ */ new b(), ns = /* @__PURE__ */ new b(), is = /* @__PURE__ */ new b(), ai = /* @__PURE__ */ new b(), li = /* @__PURE__ */ new b(), Ti = /* @__PURE__ */ new b(), qs = /* @__PURE__ */ new b(), Zr = /* @__PURE__ */ new b(), jr = /* @__PURE__ */ new b(), Ai = /* @__PURE__ */ new b();
function Aa(s, t, e, n, i) {
  for (let r = 0, o = s.length - 3; r <= o; r += 3) {
    Ai.fromArray(s, r);
    const a = i.x * Math.abs(Ai.x) + i.y * Math.abs(Ai.y) + i.z * Math.abs(Ai.z), l = t.dot(Ai), c = e.dot(Ai), h = n.dot(Ai);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a)
      return !1;
  }
  return !0;
}
const Gd = /* @__PURE__ */ new Bi(), Ys = /* @__PURE__ */ new b(), Ca = /* @__PURE__ */ new b();
class zi {
  constructor(t = new b(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : Gd.setFromPoints(t).getCenter(n);
    let i = 0;
    for (let r = 0, o = t.length; r < o; r++)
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
    Ys.subVectors(t, this.center);
    const e = Ys.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), i = (n - this.radius) * 0.5;
      this.center.addScaledVector(Ys, i / n), this.radius += i;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Ca.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Ys.copy(t.center).add(Ca)), this.expandByPoint(Ys.copy(t.center).sub(Ca))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Wn = /* @__PURE__ */ new b(), Ra = /* @__PURE__ */ new b(), Kr = /* @__PURE__ */ new b(), ci = /* @__PURE__ */ new b(), Pa = /* @__PURE__ */ new b(), Jr = /* @__PURE__ */ new b(), Da = /* @__PURE__ */ new b();
class ml {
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
    return this.origin.copy(this.at(t, Wn)), this;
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
    const e = Wn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (Wn.copy(this.origin).addScaledVector(this.direction, e), Wn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, i) {
    Ra.copy(t).add(e).multiplyScalar(0.5), Kr.copy(e).sub(t).normalize(), ci.copy(this.origin).sub(Ra);
    const r = t.distanceTo(e) * 0.5, o = -this.direction.dot(Kr), a = ci.dot(this.direction), l = -ci.dot(Kr), c = ci.lengthSq(), h = Math.abs(1 - o * o);
    let u, f, g, _;
    if (h > 0)
      if (u = o * l - a, f = o * a - l, _ = r * h, u >= 0)
        if (f >= -_)
          if (f <= _) {
            const m = 1 / h;
            u *= m, f *= m, g = u * (u + o * f + 2 * a) + f * (o * u + f + 2 * l) + c;
          } else
            f = r, u = Math.max(0, -(o * f + a)), g = -u * u + f * (f + 2 * l) + c;
        else
          f = -r, u = Math.max(0, -(o * f + a)), g = -u * u + f * (f + 2 * l) + c;
      else
        f <= -_ ? (u = Math.max(0, -(-o * r + a)), f = u > 0 ? -r : Math.min(Math.max(-r, -l), r), g = -u * u + f * (f + 2 * l) + c) : f <= _ ? (u = 0, f = Math.min(Math.max(-r, -l), r), g = f * (f + 2 * l) + c) : (u = Math.max(0, -(o * r + a)), f = u > 0 ? r : Math.min(Math.max(-r, -l), r), g = -u * u + f * (f + 2 * l) + c);
    else
      f = o > 0 ? -r : r, u = Math.max(0, -(o * f + a)), g = -u * u + f * (f + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(Ra).addScaledVector(Kr, f), g;
  }
  intersectSphere(t, e) {
    Wn.subVectors(t.center, this.origin);
    const n = Wn.dot(this.direction), i = Wn.dot(Wn) - n * n, r = t.radius * t.radius;
    if (i > r) return null;
    const o = Math.sqrt(r - i), a = n - o, l = n + o;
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
    let n, i, r, o, a, l;
    const c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, f = this.origin;
    return c >= 0 ? (n = (t.min.x - f.x) * c, i = (t.max.x - f.x) * c) : (n = (t.max.x - f.x) * c, i = (t.min.x - f.x) * c), h >= 0 ? (r = (t.min.y - f.y) * h, o = (t.max.y - f.y) * h) : (r = (t.max.y - f.y) * h, o = (t.min.y - f.y) * h), n > o || r > i || ((r > n || isNaN(n)) && (n = r), (o < i || isNaN(i)) && (i = o), u >= 0 ? (a = (t.min.z - f.z) * u, l = (t.max.z - f.z) * u) : (a = (t.max.z - f.z) * u, l = (t.min.z - f.z) * u), n > l || a > i) || ((a > n || n !== n) && (n = a), (l < i || i !== i) && (i = l), i < 0) ? null : this.at(n >= 0 ? n : i, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, Wn) !== null;
  }
  intersectTriangle(t, e, n, i, r) {
    Pa.subVectors(e, t), Jr.subVectors(n, t), Da.crossVectors(Pa, Jr);
    let o = this.direction.dot(Da), a;
    if (o > 0) {
      if (i) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    ci.subVectors(this.origin, t);
    const l = a * this.direction.dot(Jr.crossVectors(ci, Jr));
    if (l < 0)
      return null;
    const c = a * this.direction.dot(Pa.cross(ci));
    if (c < 0 || l + c > o)
      return null;
    const h = -a * ci.dot(Da);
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
  constructor(t, e, n, i, r, o, a, l, c, h, u, f, g, _, m, p) {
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
    ], t !== void 0 && this.set(t, e, n, i, r, o, a, l, c, h, u, f, g, _, m, p);
  }
  set(t, e, n, i, r, o, a, l, c, h, u, f, g, _, m, p) {
    const d = this.elements;
    return d[0] = t, d[4] = e, d[8] = n, d[12] = i, d[1] = r, d[5] = o, d[9] = a, d[13] = l, d[2] = c, d[6] = h, d[10] = u, d[14] = f, d[3] = g, d[7] = _, d[11] = m, d[15] = p, this;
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
    const e = this.elements, n = t.elements, i = 1 / ss.setFromMatrixColumn(t, 0).length(), r = 1 / ss.setFromMatrixColumn(t, 1).length(), o = 1 / ss.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * o, e[9] = n[9] * o, e[10] = n[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, i = t.y, r = t.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const f = o * h, g = o * u, _ = a * h, m = a * u;
      e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = g + _ * c, e[5] = f - m * c, e[9] = -a * l, e[2] = m - f * c, e[6] = _ + g * c, e[10] = o * l;
    } else if (t.order === "YXZ") {
      const f = l * h, g = l * u, _ = c * h, m = c * u;
      e[0] = f + m * a, e[4] = _ * a - g, e[8] = o * c, e[1] = o * u, e[5] = o * h, e[9] = -a, e[2] = g * a - _, e[6] = m + f * a, e[10] = o * l;
    } else if (t.order === "ZXY") {
      const f = l * h, g = l * u, _ = c * h, m = c * u;
      e[0] = f - m * a, e[4] = -o * u, e[8] = _ + g * a, e[1] = g + _ * a, e[5] = o * h, e[9] = m - f * a, e[2] = -o * c, e[6] = a, e[10] = o * l;
    } else if (t.order === "ZYX") {
      const f = o * h, g = o * u, _ = a * h, m = a * u;
      e[0] = l * h, e[4] = _ * c - g, e[8] = f * c + m, e[1] = l * u, e[5] = m * c + f, e[9] = g * c - _, e[2] = -c, e[6] = a * l, e[10] = o * l;
    } else if (t.order === "YZX") {
      const f = o * l, g = o * c, _ = a * l, m = a * c;
      e[0] = l * h, e[4] = m - f * u, e[8] = _ * u + g, e[1] = u, e[5] = o * h, e[9] = -a * h, e[2] = -c * h, e[6] = g * u + _, e[10] = f - m * u;
    } else if (t.order === "XZY") {
      const f = o * l, g = o * c, _ = a * l, m = a * c;
      e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = f * u + m, e[5] = o * h, e[9] = g * u - _, e[2] = _ * u - g, e[6] = a * h, e[10] = m * u + f;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(Vd, t, Hd);
  }
  lookAt(t, e, n) {
    const i = this.elements;
    return mn.subVectors(t, e), mn.lengthSq() === 0 && (mn.z = 1), mn.normalize(), hi.crossVectors(n, mn), hi.lengthSq() === 0 && (Math.abs(n.z) === 1 ? mn.x += 1e-4 : mn.z += 1e-4, mn.normalize(), hi.crossVectors(n, mn)), hi.normalize(), Qr.crossVectors(mn, hi), i[0] = hi.x, i[4] = Qr.x, i[8] = mn.x, i[1] = hi.y, i[5] = Qr.y, i[9] = mn.y, i[2] = hi.z, i[6] = Qr.z, i[10] = mn.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, i = e.elements, r = this.elements, o = n[0], a = n[4], l = n[8], c = n[12], h = n[1], u = n[5], f = n[9], g = n[13], _ = n[2], m = n[6], p = n[10], d = n[14], M = n[3], y = n[7], x = n[11], N = n[15], R = i[0], L = i[4], U = i[8], E = i[12], S = i[1], P = i[5], G = i[9], z = i[13], H = i[2], K = i[6], q = i[10], st = i[14], Z = i[3], ct = i[7], gt = i[11], Ct = i[15];
    return r[0] = o * R + a * S + l * H + c * Z, r[4] = o * L + a * P + l * K + c * ct, r[8] = o * U + a * G + l * q + c * gt, r[12] = o * E + a * z + l * st + c * Ct, r[1] = h * R + u * S + f * H + g * Z, r[5] = h * L + u * P + f * K + g * ct, r[9] = h * U + u * G + f * q + g * gt, r[13] = h * E + u * z + f * st + g * Ct, r[2] = _ * R + m * S + p * H + d * Z, r[6] = _ * L + m * P + p * K + d * ct, r[10] = _ * U + m * G + p * q + d * gt, r[14] = _ * E + m * z + p * st + d * Ct, r[3] = M * R + y * S + x * H + N * Z, r[7] = M * L + y * P + x * K + N * ct, r[11] = M * U + y * G + x * q + N * gt, r[15] = M * E + y * z + x * st + N * Ct, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], i = t[8], r = t[12], o = t[1], a = t[5], l = t[9], c = t[13], h = t[2], u = t[6], f = t[10], g = t[14], _ = t[3], m = t[7], p = t[11], d = t[15];
    return _ * (+r * l * u - i * c * u - r * a * f + n * c * f + i * a * g - n * l * g) + m * (+e * l * g - e * c * f + r * o * f - i * o * g + i * c * h - r * l * h) + p * (+e * c * u - e * a * g - r * o * u + n * o * g + r * a * h - n * c * h) + d * (-i * a * h - e * l * u + e * a * f + i * o * u - n * o * f + n * l * h);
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
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], u = t[9], f = t[10], g = t[11], _ = t[12], m = t[13], p = t[14], d = t[15], M = u * p * c - m * f * c + m * l * g - a * p * g - u * l * d + a * f * d, y = _ * f * c - h * p * c - _ * l * g + o * p * g + h * l * d - o * f * d, x = h * m * c - _ * u * c + _ * a * g - o * m * g - h * a * d + o * u * d, N = _ * u * l - h * m * l - _ * a * f + o * m * f + h * a * p - o * u * p, R = e * M + n * y + i * x + r * N;
    if (R === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const L = 1 / R;
    return t[0] = M * L, t[1] = (m * f * r - u * p * r - m * i * g + n * p * g + u * i * d - n * f * d) * L, t[2] = (a * p * r - m * l * r + m * i * c - n * p * c - a * i * d + n * l * d) * L, t[3] = (u * l * r - a * f * r - u * i * c + n * f * c + a * i * g - n * l * g) * L, t[4] = y * L, t[5] = (h * p * r - _ * f * r + _ * i * g - e * p * g - h * i * d + e * f * d) * L, t[6] = (_ * l * r - o * p * r - _ * i * c + e * p * c + o * i * d - e * l * d) * L, t[7] = (o * f * r - h * l * r + h * i * c - e * f * c - o * i * g + e * l * g) * L, t[8] = x * L, t[9] = (_ * u * r - h * m * r - _ * n * g + e * m * g + h * n * d - e * u * d) * L, t[10] = (o * m * r - _ * a * r + _ * n * c - e * m * c - o * n * d + e * a * d) * L, t[11] = (h * a * r - o * u * r - h * n * c + e * u * c + o * n * g - e * a * g) * L, t[12] = N * L, t[13] = (h * m * i - _ * u * i + _ * n * f - e * m * f - h * n * p + e * u * p) * L, t[14] = (_ * a * i - o * m * i - _ * n * l + e * m * l + o * n * p - e * a * p) * L, t[15] = (o * u * i - h * a * i + h * n * l - e * u * l - o * n * f + e * a * f) * L, this;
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
    const n = Math.cos(e), i = Math.sin(e), r = 1 - n, o = t.x, a = t.y, l = t.z, c = r * o, h = r * a;
    return this.set(
      c * o + n,
      c * a - i * l,
      c * l + i * a,
      0,
      c * a + i * l,
      h * a + n,
      h * l - i * o,
      0,
      c * l - i * a,
      h * l + i * o,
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
  makeShear(t, e, n, i, r, o) {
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
    const i = this.elements, r = e._x, o = e._y, a = e._z, l = e._w, c = r + r, h = o + o, u = a + a, f = r * c, g = r * h, _ = r * u, m = o * h, p = o * u, d = a * u, M = l * c, y = l * h, x = l * u, N = n.x, R = n.y, L = n.z;
    return i[0] = (1 - (m + d)) * N, i[1] = (g + x) * N, i[2] = (_ - y) * N, i[3] = 0, i[4] = (g - x) * R, i[5] = (1 - (f + d)) * R, i[6] = (p + M) * R, i[7] = 0, i[8] = (_ + y) * L, i[9] = (p - M) * L, i[10] = (1 - (f + m)) * L, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
  }
  decompose(t, e, n) {
    const i = this.elements;
    let r = ss.set(i[0], i[1], i[2]).length();
    const o = ss.set(i[4], i[5], i[6]).length(), a = ss.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (r = -r), t.x = i[12], t.y = i[13], t.z = i[14], Cn.copy(this);
    const c = 1 / r, h = 1 / o, u = 1 / a;
    return Cn.elements[0] *= c, Cn.elements[1] *= c, Cn.elements[2] *= c, Cn.elements[4] *= h, Cn.elements[5] *= h, Cn.elements[6] *= h, Cn.elements[8] *= u, Cn.elements[9] *= u, Cn.elements[10] *= u, e.setFromRotationMatrix(Cn), n.x = r, n.y = o, n.z = a, this;
  }
  makePerspective(t, e, n, i, r, o, a = 2e3) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - i), u = (e + t) / (e - t), f = (n + i) / (n - i);
    let g, _;
    if (a === 2e3)
      g = -(o + r) / (o - r), _ = -2 * o * r / (o - r);
    else if (a === 2001)
      g = -o / (o - r), _ = -o * r / (o - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = f, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = g, l[14] = _, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, i, r, o, a = 2e3) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (n - i), u = 1 / (o - r), f = (e + t) * c, g = (n + i) * h;
    let _, m;
    if (a === 2e3)
      _ = (o + r) * u, m = -2 * u;
    else if (a === 2001)
      _ = r * u, m = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -f, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -g, l[2] = 0, l[6] = 0, l[10] = m, l[14] = -_, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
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
const ss = /* @__PURE__ */ new b(), Cn = /* @__PURE__ */ new ve(), Vd = /* @__PURE__ */ new b(0, 0, 0), Hd = /* @__PURE__ */ new b(1, 1, 1), hi = /* @__PURE__ */ new b(), Qr = /* @__PURE__ */ new b(), mn = /* @__PURE__ */ new b(), fh = /* @__PURE__ */ new ve(), ph = /* @__PURE__ */ new fr();
class Nn {
  constructor(t = 0, e = 0, n = 0, i = Nn.DEFAULT_ORDER) {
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
    const i = t.elements, r = i[0], o = i[4], a = i[8], l = i[1], c = i[5], h = i[9], u = i[2], f = i[6], g = i[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin($e(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, g), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(f, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-$e(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, g), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin($e(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-u, g), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-$e(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(f, g), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin($e(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(a, g));
        break;
      case "XZY":
        this._z = Math.asin(-$e(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(f, c), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-h, g), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return fh.makeRotationFromQuaternion(t), this.setFromRotationMatrix(fh, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return ph.setFromEuler(this), this.setFromQuaternion(ph, t);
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
Nn.DEFAULT_ORDER = "XYZ";
class Pu {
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
let Wd = 0;
const mh = /* @__PURE__ */ new b(), rs = /* @__PURE__ */ new fr(), Xn = /* @__PURE__ */ new ve(), to = /* @__PURE__ */ new b(), $s = /* @__PURE__ */ new b(), Xd = /* @__PURE__ */ new b(), qd = /* @__PURE__ */ new fr(), gh = /* @__PURE__ */ new b(1, 0, 0), vh = /* @__PURE__ */ new b(0, 1, 0), _h = /* @__PURE__ */ new b(0, 0, 1), xh = { type: "added" }, Yd = { type: "removed" }, os = { type: "childadded", child: null }, La = { type: "childremoved", child: null };
class Ue extends As {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Wd++ }), this.uuid = ti(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Ue.DEFAULT_UP.clone();
    const t = new b(), e = new Nn(), n = new fr(), i = new b(1, 1, 1);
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
        value: i
      },
      modelViewMatrix: {
        value: new ve()
      },
      normalMatrix: {
        value: new ne()
      }
    }), this.matrix = new ve(), this.matrixWorld = new ve(), this.matrixAutoUpdate = Ue.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Pu(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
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
    return rs.setFromAxisAngle(t, e), this.quaternion.multiply(rs), this;
  }
  rotateOnWorldAxis(t, e) {
    return rs.setFromAxisAngle(t, e), this.quaternion.premultiply(rs), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(gh, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(vh, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(_h, t);
  }
  translateOnAxis(t, e) {
    return mh.copy(t).applyQuaternion(this.quaternion), this.position.add(mh.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(gh, t);
  }
  translateY(t) {
    return this.translateOnAxis(vh, t);
  }
  translateZ(t) {
    return this.translateOnAxis(_h, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Xn.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? to.copy(t) : to.set(t, e, n);
    const i = this.parent;
    this.updateWorldMatrix(!0, !1), $s.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Xn.lookAt($s, to, this.up) : Xn.lookAt(to, $s, this.up), this.quaternion.setFromRotationMatrix(Xn), i && (Xn.extractRotation(i.matrixWorld), rs.setFromRotationMatrix(Xn), this.quaternion.premultiply(rs.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(xh), os.child = t, this.dispatchEvent(os), os.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Yd), La.child = t, this.dispatchEvent(La), La.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), Xn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Xn.multiply(t.parent.matrixWorld)), t.applyMatrix4(Xn), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(xh), os.child = t, this.dispatchEvent(os), os.child = null, this;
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
      const o = this.children[n].getObjectByProperty(t, e);
      if (o !== void 0)
        return o;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const i = this.children;
    for (let r = 0, o = i.length; r < o; r++)
      i[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose($s, t, Xd), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose($s, qd, t), t;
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
      for (let r = 0, o = i.length; r < o; r++)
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
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.castShadow === !0 && (i.castShadow = !0), this.receiveShadow === !0 && (i.receiveShadow = !0), this.visible === !1 && (i.visible = !1), this.frustumCulled === !1 && (i.frustumCulled = !1), this.renderOrder !== 0 && (i.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (i.matrixAutoUpdate = !1), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.visibility = this._visibility, i.active = this._active, i.bounds = this._bounds.map((a) => ({
      boxInitialized: a.boxInitialized,
      boxMin: a.box.min.toArray(),
      boxMax: a.box.max.toArray(),
      sphereInitialized: a.sphereInitialized,
      sphereRadius: a.sphere.radius,
      sphereCenter: a.sphere.center.toArray()
    })), i.maxInstanceCount = this._maxInstanceCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.geometryCount = this._geometryCount, i.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (i.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (i.boundingSphere = {
      center: i.boundingSphere.center.toArray(),
      radius: i.boundingSphere.radius
    }), this.boundingBox !== null && (i.boundingBox = {
      min: i.boundingBox.min.toArray(),
      max: i.boundingBox.max.toArray()
    }));
    function r(a, l) {
      return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (i.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      i.geometry = r(t.geometries, this.geometry);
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
    if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          a.push(r(t.materials, this.material[l]));
        i.material = a;
      } else
        i.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      i.children = [];
      for (let a = 0; a < this.children.length; a++)
        i.children.push(this.children[a].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      i.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const l = this.animations[a];
        i.animations.push(r(t.animations, l));
      }
    }
    if (e) {
      const a = o(t.geometries), l = o(t.materials), c = o(t.textures), h = o(t.images), u = o(t.shapes), f = o(t.skeletons), g = o(t.animations), _ = o(t.nodes);
      a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), f.length > 0 && (n.skeletons = f), g.length > 0 && (n.animations = g), _.length > 0 && (n.nodes = _);
    }
    return n.object = i, n;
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
        const i = t.children[n];
        this.add(i.clone());
      }
    return this;
  }
}
Ue.DEFAULT_UP = /* @__PURE__ */ new b(0, 1, 0);
Ue.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const Rn = /* @__PURE__ */ new b(), qn = /* @__PURE__ */ new b(), Fa = /* @__PURE__ */ new b(), Yn = /* @__PURE__ */ new b(), as = /* @__PURE__ */ new b(), ls = /* @__PURE__ */ new b(), yh = /* @__PURE__ */ new b(), Ia = /* @__PURE__ */ new b(), Ua = /* @__PURE__ */ new b(), Na = /* @__PURE__ */ new b(), Ba = /* @__PURE__ */ new me(), za = /* @__PURE__ */ new me(), Oa = /* @__PURE__ */ new me();
class Sn {
  constructor(t = new b(), e = new b(), n = new b()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, i) {
    i.subVectors(n, e), Rn.subVectors(t, e), i.cross(Rn);
    const r = i.lengthSq();
    return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, i, r) {
    Rn.subVectors(i, e), qn.subVectors(n, e), Fa.subVectors(t, e);
    const o = Rn.dot(Rn), a = Rn.dot(qn), l = Rn.dot(Fa), c = qn.dot(qn), h = qn.dot(Fa), u = o * c - a * a;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const f = 1 / u, g = (c * l - a * h) * f, _ = (o * h - a * l) * f;
    return r.set(1 - g - _, _, g);
  }
  static containsPoint(t, e, n, i) {
    return this.getBarycoord(t, e, n, i, Yn) === null ? !1 : Yn.x >= 0 && Yn.y >= 0 && Yn.x + Yn.y <= 1;
  }
  static getInterpolation(t, e, n, i, r, o, a, l) {
    return this.getBarycoord(t, e, n, i, Yn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, Yn.x), l.addScaledVector(o, Yn.y), l.addScaledVector(a, Yn.z), l);
  }
  static getInterpolatedAttribute(t, e, n, i, r, o) {
    return Ba.setScalar(0), za.setScalar(0), Oa.setScalar(0), Ba.fromBufferAttribute(t, e), za.fromBufferAttribute(t, n), Oa.fromBufferAttribute(t, i), o.setScalar(0), o.addScaledVector(Ba, r.x), o.addScaledVector(za, r.y), o.addScaledVector(Oa, r.z), o;
  }
  static isFrontFacing(t, e, n, i) {
    return Rn.subVectors(n, e), qn.subVectors(t, e), Rn.cross(qn).dot(i) < 0;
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
    return Rn.subVectors(this.c, this.b), qn.subVectors(this.a, this.b), Rn.cross(qn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return Sn.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return Sn.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, i, r) {
    return Sn.getInterpolation(t, this.a, this.b, this.c, e, n, i, r);
  }
  containsPoint(t) {
    return Sn.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return Sn.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, i = this.b, r = this.c;
    let o, a;
    as.subVectors(i, n), ls.subVectors(r, n), Ia.subVectors(t, n);
    const l = as.dot(Ia), c = ls.dot(Ia);
    if (l <= 0 && c <= 0)
      return e.copy(n);
    Ua.subVectors(t, i);
    const h = as.dot(Ua), u = ls.dot(Ua);
    if (h >= 0 && u <= h)
      return e.copy(i);
    const f = l * u - h * c;
    if (f <= 0 && l >= 0 && h <= 0)
      return o = l / (l - h), e.copy(n).addScaledVector(as, o);
    Na.subVectors(t, r);
    const g = as.dot(Na), _ = ls.dot(Na);
    if (_ >= 0 && g <= _)
      return e.copy(r);
    const m = g * c - l * _;
    if (m <= 0 && c >= 0 && _ <= 0)
      return a = c / (c - _), e.copy(n).addScaledVector(ls, a);
    const p = h * _ - g * u;
    if (p <= 0 && u - h >= 0 && g - _ >= 0)
      return yh.subVectors(r, i), a = (u - h) / (u - h + (g - _)), e.copy(i).addScaledVector(yh, a);
    const d = 1 / (p + m + f);
    return o = m * d, a = f * d, e.copy(n).addScaledVector(as, o).addScaledVector(ls, a);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const Du = {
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
}, ui = { h: 0, s: 0, l: 0 }, eo = { h: 0, s: 0, l: 0 };
function ka(s, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? s + (t - s) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? s + (t - s) * 6 * (2 / 3 - e) : s;
}
class dt {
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
  setHex(t, e = Le) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, pe.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, i = pe.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, pe.toWorkingColorSpace(this, i), this;
  }
  setHSL(t, e, n, i = pe.workingColorSpace) {
    if (t = Dd(t, 1), e = $e(e, 0, 1), n = $e(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, o = 2 * n - r;
      this.r = ka(o, r, t + 1 / 3), this.g = ka(o, r, t), this.b = ka(o, r, t - 1 / 3);
    }
    return pe.toWorkingColorSpace(this, i), this;
  }
  setStyle(t, e = Le) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let i;
    if (i = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const o = i[1], a = i[2];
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
    } else if (i = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = i[1], o = r.length;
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
  setColorName(t, e = Le) {
    const n = Du[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = ei(t.r), this.g = ei(t.g), this.b = ei(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = ws(t.r), this.g = ws(t.g), this.b = ws(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Le) {
    return pe.fromWorkingColorSpace(sn.copy(this), t), Math.round($e(sn.r * 255, 0, 255)) * 65536 + Math.round($e(sn.g * 255, 0, 255)) * 256 + Math.round($e(sn.b * 255, 0, 255));
  }
  getHexString(t = Le) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = pe.workingColorSpace) {
    pe.fromWorkingColorSpace(sn.copy(this), e);
    const n = sn.r, i = sn.g, r = sn.b, o = Math.max(n, i, r), a = Math.min(n, i, r);
    let l, c;
    const h = (a + o) / 2;
    if (a === o)
      l = 0, c = 0;
    else {
      const u = o - a;
      switch (c = h <= 0.5 ? u / (o + a) : u / (2 - o - a), o) {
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
  getRGB(t, e = pe.workingColorSpace) {
    return pe.fromWorkingColorSpace(sn.copy(this), e), t.r = sn.r, t.g = sn.g, t.b = sn.b, t;
  }
  getStyle(t = Le) {
    pe.fromWorkingColorSpace(sn.copy(this), t);
    const e = sn.r, n = sn.g, i = sn.b;
    return t !== Le ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(ui), this.setHSL(ui.h + t, ui.s + e, ui.l + n);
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
    this.getHSL(ui), t.getHSL(eo);
    const n = Sa(ui.h, eo.h, e), i = Sa(ui.s, eo.s, e), r = Sa(ui.l, eo.l, e);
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
const sn = /* @__PURE__ */ new dt();
dt.NAMES = Du;
let $d = 0;
class gi extends As {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: $d++ }), this.uuid = ti(), this.name = "", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new dt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
      const o = [];
      for (const a in r) {
        const l = r[a];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (e) {
      const r = i(t.textures), o = i(t.images);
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
class Ht extends gi {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.color = new dt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Nn(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const Ge = /* @__PURE__ */ new b(), no = /* @__PURE__ */ new it();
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
        no.fromBufferAttribute(this, e), no.applyMatrix3(t), this.setXY(e, no.x, no.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        Ge.fromBufferAttribute(this, e), Ge.applyMatrix3(t), this.setXYZ(e, Ge.x, Ge.y, Ge.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ge.fromBufferAttribute(this, e), Ge.applyMatrix4(t), this.setXYZ(e, Ge.x, Ge.y, Ge.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ge.fromBufferAttribute(this, e), Ge.applyNormalMatrix(t), this.setXYZ(e, Ge.x, Ge.y, Ge.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ge.fromBufferAttribute(this, e), Ge.transformDirection(t), this.setXYZ(e, Ge.x, Ge.y, Ge.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = Un(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = be(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Un(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = be(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Un(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = be(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Un(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = be(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Un(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = be(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = be(e, this.array), n = be(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t *= this.itemSize, this.normalized && (e = be(e, this.array), n = be(n, this.array), i = be(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t *= this.itemSize, this.normalized && (e = be(e, this.array), n = be(n, this.array), i = be(i, this.array), r = be(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this.array[t + 3] = r, this;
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
class Lu extends Ce {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class Fu extends Ce {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class he extends Ce {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let Zd = 0;
const Mn = /* @__PURE__ */ new ve(), Ga = /* @__PURE__ */ new Ue(), cs = /* @__PURE__ */ new b(), gn = /* @__PURE__ */ new Bi(), Zs = /* @__PURE__ */ new Bi(), Ye = /* @__PURE__ */ new b();
class ge extends As {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Zd++ }), this.uuid = ti(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Au(t) ? Fu : Lu)(t, 1) : this.index = t, this;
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
      const r = new ne().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const i = this.attributes.tangent;
    return i !== void 0 && (i.transformDirection(t), i.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return Mn.makeRotationFromQuaternion(t), this.applyMatrix4(Mn), this;
  }
  rotateX(t) {
    return Mn.makeRotationX(t), this.applyMatrix4(Mn), this;
  }
  rotateY(t) {
    return Mn.makeRotationY(t), this.applyMatrix4(Mn), this;
  }
  rotateZ(t) {
    return Mn.makeRotationZ(t), this.applyMatrix4(Mn), this;
  }
  translate(t, e, n) {
    return Mn.makeTranslation(t, e, n), this.applyMatrix4(Mn), this;
  }
  scale(t, e, n) {
    return Mn.makeScale(t, e, n), this.applyMatrix4(Mn), this;
  }
  lookAt(t) {
    return Ga.lookAt(t), Ga.updateMatrix(), this.applyMatrix4(Ga.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(cs).negate(), this.translate(cs.x, cs.y, cs.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let i = 0, r = t.length; i < r; i++) {
        const o = t[i];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new he(n, 3));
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
    this.boundingBox === null && (this.boundingBox = new Bi());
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
          gn.setFromBufferAttribute(r), this.morphTargetsRelative ? (Ye.addVectors(this.boundingBox.min, gn.min), this.boundingBox.expandByPoint(Ye), Ye.addVectors(this.boundingBox.max, gn.max), this.boundingBox.expandByPoint(Ye)) : (this.boundingBox.expandByPoint(gn.min), this.boundingBox.expandByPoint(gn.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new zi());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new b(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (gn.setFromBufferAttribute(t), e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r];
          Zs.setFromBufferAttribute(a), this.morphTargetsRelative ? (Ye.addVectors(gn.min, Zs.min), gn.expandByPoint(Ye), Ye.addVectors(gn.max, Zs.max), gn.expandByPoint(Ye)) : (gn.expandByPoint(Zs.min), gn.expandByPoint(Zs.max));
        }
      gn.getCenter(n);
      let i = 0;
      for (let r = 0, o = t.count; r < o; r++)
        Ye.fromBufferAttribute(t, r), i = Math.max(i, n.distanceToSquared(Ye));
      if (e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r], l = this.morphTargetsRelative;
          for (let c = 0, h = a.count; c < h; c++)
            Ye.fromBufferAttribute(a, c), l && (cs.fromBufferAttribute(t, c), Ye.add(cs)), i = Math.max(i, n.distanceToSquared(Ye));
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
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Ce(new Float32Array(4 * n.count), 4));
    const o = this.getAttribute("tangent"), a = [], l = [];
    for (let U = 0; U < n.count; U++)
      a[U] = new b(), l[U] = new b();
    const c = new b(), h = new b(), u = new b(), f = new it(), g = new it(), _ = new it(), m = new b(), p = new b();
    function d(U, E, S) {
      c.fromBufferAttribute(n, U), h.fromBufferAttribute(n, E), u.fromBufferAttribute(n, S), f.fromBufferAttribute(r, U), g.fromBufferAttribute(r, E), _.fromBufferAttribute(r, S), h.sub(c), u.sub(c), g.sub(f), _.sub(f);
      const P = 1 / (g.x * _.y - _.x * g.y);
      isFinite(P) && (m.copy(h).multiplyScalar(_.y).addScaledVector(u, -g.y).multiplyScalar(P), p.copy(u).multiplyScalar(g.x).addScaledVector(h, -_.x).multiplyScalar(P), a[U].add(m), a[E].add(m), a[S].add(m), l[U].add(p), l[E].add(p), l[S].add(p));
    }
    let M = this.groups;
    M.length === 0 && (M = [{
      start: 0,
      count: t.count
    }]);
    for (let U = 0, E = M.length; U < E; ++U) {
      const S = M[U], P = S.start, G = S.count;
      for (let z = P, H = P + G; z < H; z += 3)
        d(
          t.getX(z + 0),
          t.getX(z + 1),
          t.getX(z + 2)
        );
    }
    const y = new b(), x = new b(), N = new b(), R = new b();
    function L(U) {
      N.fromBufferAttribute(i, U), R.copy(N);
      const E = a[U];
      y.copy(E), y.sub(N.multiplyScalar(N.dot(E))).normalize(), x.crossVectors(R, E);
      const P = x.dot(l[U]) < 0 ? -1 : 1;
      o.setXYZW(U, y.x, y.y, y.z, P);
    }
    for (let U = 0, E = M.length; U < E; ++U) {
      const S = M[U], P = S.start, G = S.count;
      for (let z = P, H = P + G; z < H; z += 3)
        L(t.getX(z + 0)), L(t.getX(z + 1)), L(t.getX(z + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new Ce(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let f = 0, g = n.count; f < g; f++)
          n.setXYZ(f, 0, 0, 0);
      const i = new b(), r = new b(), o = new b(), a = new b(), l = new b(), c = new b(), h = new b(), u = new b();
      if (t)
        for (let f = 0, g = t.count; f < g; f += 3) {
          const _ = t.getX(f + 0), m = t.getX(f + 1), p = t.getX(f + 2);
          i.fromBufferAttribute(e, _), r.fromBufferAttribute(e, m), o.fromBufferAttribute(e, p), h.subVectors(o, r), u.subVectors(i, r), h.cross(u), a.fromBufferAttribute(n, _), l.fromBufferAttribute(n, m), c.fromBufferAttribute(n, p), a.add(h), l.add(h), c.add(h), n.setXYZ(_, a.x, a.y, a.z), n.setXYZ(m, l.x, l.y, l.z), n.setXYZ(p, c.x, c.y, c.z);
        }
      else
        for (let f = 0, g = e.count; f < g; f += 3)
          i.fromBufferAttribute(e, f + 0), r.fromBufferAttribute(e, f + 1), o.fromBufferAttribute(e, f + 2), h.subVectors(o, r), u.subVectors(i, r), h.cross(u), n.setXYZ(f + 0, h.x, h.y, h.z), n.setXYZ(f + 1, h.x, h.y, h.z), n.setXYZ(f + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      Ye.fromBufferAttribute(t, e), Ye.normalize(), t.setXYZ(e, Ye.x, Ye.y, Ye.z);
  }
  toNonIndexed() {
    function t(a, l) {
      const c = a.array, h = a.itemSize, u = a.normalized, f = new c.constructor(l.length * h);
      let g = 0, _ = 0;
      for (let m = 0, p = l.length; m < p; m++) {
        a.isInterleavedBufferAttribute ? g = l[m] * a.data.stride + a.offset : g = l[m] * h;
        for (let d = 0; d < h; d++)
          f[_++] = c[g++];
      }
      return new Ce(f, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new ge(), n = this.index.array, i = this.attributes;
    for (const a in i) {
      const l = i[a], c = t(l, n);
      e.setAttribute(a, c);
    }
    const r = this.morphAttributes;
    for (const a in r) {
      const l = [], c = r[a];
      for (let h = 0, u = c.length; h < u; h++) {
        const f = c[h], g = t(f, n);
        l.push(g);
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
    const i = {};
    let r = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], h = [];
      for (let u = 0, f = c.length; u < f; u++) {
        const g = c[u];
        h.push(g.toJSON(t.data));
      }
      h.length > 0 && (i[l] = h, r = !0);
    }
    r && (t.data.morphAttributes = i, t.data.morphTargetsRelative = this.morphTargetsRelative);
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
    const i = t.attributes;
    for (const c in i) {
      const h = i[c];
      this.setAttribute(c, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const c in r) {
      const h = [], u = r[c];
      for (let f = 0, g = u.length; f < g; f++)
        h.push(u[f].clone(e));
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
const Mh = /* @__PURE__ */ new ve(), Ci = /* @__PURE__ */ new ml(), io = /* @__PURE__ */ new zi(), wh = /* @__PURE__ */ new b(), so = /* @__PURE__ */ new b(), ro = /* @__PURE__ */ new b(), oo = /* @__PURE__ */ new b(), Va = /* @__PURE__ */ new b(), ao = /* @__PURE__ */ new b(), Sh = /* @__PURE__ */ new b(), lo = /* @__PURE__ */ new b();
class I extends Ue {
  constructor(t = new ge(), e = new Ht()) {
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
        for (let r = 0, o = i.length; r < o; r++) {
          const a = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const n = this.geometry, i = n.attributes.position, r = n.morphAttributes.position, o = n.morphTargetsRelative;
    e.fromBufferAttribute(i, t);
    const a = this.morphTargetInfluences;
    if (r && a) {
      ao.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = a[l], u = r[l];
        h !== 0 && (Va.fromBufferAttribute(u, t), o ? ao.addScaledVector(Va, h) : ao.addScaledVector(Va.sub(e), h));
      }
      e.add(ao);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.material, r = this.matrixWorld;
    i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), io.copy(n.boundingSphere), io.applyMatrix4(r), Ci.copy(t.ray).recast(t.near), !(io.containsPoint(Ci.origin) === !1 && (Ci.intersectSphere(io, wh) === null || Ci.origin.distanceToSquared(wh) > (t.far - t.near) ** 2)) && (Mh.copy(r).invert(), Ci.copy(t.ray).applyMatrix4(Mh), !(n.boundingBox !== null && Ci.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, Ci)));
  }
  _computeIntersections(t, e, n) {
    let i;
    const r = this.geometry, o = this.material, a = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, f = r.groups, g = r.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let _ = 0, m = f.length; _ < m; _++) {
          const p = f[_], d = o[p.materialIndex], M = Math.max(p.start, g.start), y = Math.min(a.count, Math.min(p.start + p.count, g.start + g.count));
          for (let x = M, N = y; x < N; x += 3) {
            const R = a.getX(x), L = a.getX(x + 1), U = a.getX(x + 2);
            i = co(this, d, t, n, c, h, u, R, L, U), i && (i.faceIndex = Math.floor(x / 3), i.face.materialIndex = p.materialIndex, e.push(i));
          }
        }
      else {
        const _ = Math.max(0, g.start), m = Math.min(a.count, g.start + g.count);
        for (let p = _, d = m; p < d; p += 3) {
          const M = a.getX(p), y = a.getX(p + 1), x = a.getX(p + 2);
          i = co(this, o, t, n, c, h, u, M, y, x), i && (i.faceIndex = Math.floor(p / 3), e.push(i));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(o))
        for (let _ = 0, m = f.length; _ < m; _++) {
          const p = f[_], d = o[p.materialIndex], M = Math.max(p.start, g.start), y = Math.min(l.count, Math.min(p.start + p.count, g.start + g.count));
          for (let x = M, N = y; x < N; x += 3) {
            const R = x, L = x + 1, U = x + 2;
            i = co(this, d, t, n, c, h, u, R, L, U), i && (i.faceIndex = Math.floor(x / 3), i.face.materialIndex = p.materialIndex, e.push(i));
          }
        }
      else {
        const _ = Math.max(0, g.start), m = Math.min(l.count, g.start + g.count);
        for (let p = _, d = m; p < d; p += 3) {
          const M = p, y = p + 1, x = p + 2;
          i = co(this, o, t, n, c, h, u, M, y, x), i && (i.faceIndex = Math.floor(p / 3), e.push(i));
        }
      }
  }
}
function jd(s, t, e, n, i, r, o, a) {
  let l;
  if (t.side === 1 ? l = n.intersectTriangle(o, r, i, !0, a) : l = n.intersectTriangle(i, r, o, t.side === 0, a), l === null) return null;
  lo.copy(a), lo.applyMatrix4(s.matrixWorld);
  const c = e.ray.origin.distanceTo(lo);
  return c < e.near || c > e.far ? null : {
    distance: c,
    point: lo.clone(),
    object: s
  };
}
function co(s, t, e, n, i, r, o, a, l, c) {
  s.getVertexPosition(a, so), s.getVertexPosition(l, ro), s.getVertexPosition(c, oo);
  const h = jd(s, t, e, n, so, ro, oo, Sh);
  if (h) {
    const u = new b();
    Sn.getBarycoord(Sh, so, ro, oo, u), i && (h.uv = Sn.getInterpolatedAttribute(i, a, l, c, u, new it())), r && (h.uv1 = Sn.getInterpolatedAttribute(r, a, l, c, u, new it())), o && (h.normal = Sn.getInterpolatedAttribute(o, a, l, c, u, new b()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const f = {
      a,
      b: l,
      c,
      normal: new b(),
      materialIndex: 0
    };
    Sn.getNormal(so, ro, oo, f.normal), h.face = f, h.barycoord = u;
  }
  return h;
}
class zt extends ge {
  constructor(t = 1, e = 1, n = 1, i = 1, r = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: i,
      heightSegments: r,
      depthSegments: o
    };
    const a = this;
    i = Math.floor(i), r = Math.floor(r), o = Math.floor(o);
    const l = [], c = [], h = [], u = [];
    let f = 0, g = 0;
    _("z", "y", "x", -1, -1, n, e, t, o, r, 0), _("z", "y", "x", 1, -1, n, e, -t, o, r, 1), _("x", "z", "y", 1, 1, t, n, e, i, o, 2), _("x", "z", "y", 1, -1, t, n, -e, i, o, 3), _("x", "y", "z", 1, -1, t, e, n, i, r, 4), _("x", "y", "z", -1, -1, t, e, -n, i, r, 5), this.setIndex(l), this.setAttribute("position", new he(c, 3)), this.setAttribute("normal", new he(h, 3)), this.setAttribute("uv", new he(u, 2));
    function _(m, p, d, M, y, x, N, R, L, U, E) {
      const S = x / L, P = N / U, G = x / 2, z = N / 2, H = R / 2, K = L + 1, q = U + 1;
      let st = 0, Z = 0;
      const ct = new b();
      for (let gt = 0; gt < q; gt++) {
        const Ct = gt * P - z;
        for (let qt = 0; qt < K; qt++) {
          const re = qt * S - G;
          ct[m] = re * M, ct[p] = Ct * y, ct[d] = H, c.push(ct.x, ct.y, ct.z), ct[m] = 0, ct[p] = 0, ct[d] = R > 0 ? 1 : -1, h.push(ct.x, ct.y, ct.z), u.push(qt / L), u.push(1 - gt / U), st += 1;
        }
      }
      for (let gt = 0; gt < U; gt++)
        for (let Ct = 0; Ct < L; Ct++) {
          const qt = f + Ct + K * gt, re = f + Ct + K * (gt + 1), nt = f + (Ct + 1) + K * (gt + 1), ft = f + (Ct + 1) + K * gt;
          l.push(qt, re, ft), l.push(re, nt, ft), Z += 6;
        }
      a.addGroup(g, Z, E), g += Z, f += st;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new zt(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function Ss(s) {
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
function an(s) {
  const t = {};
  for (let e = 0; e < s.length; e++) {
    const n = Ss(s[e]);
    for (const i in n)
      t[i] = n[i];
  }
  return t;
}
function Kd(s) {
  const t = [];
  for (let e = 0; e < s.length; e++)
    t.push(s[e].clone());
  return t;
}
function Iu(s) {
  const t = s.getRenderTarget();
  return t === null ? s.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : pe.workingColorSpace;
}
const Lo = { clone: Ss, merge: an };
var Jd = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Qd = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Pe extends gi {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Jd, this.fragmentShader = Qd, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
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
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Ss(t.uniforms), this.uniformsGroups = Kd(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const i in this.uniforms) {
      const o = this.uniforms[i].value;
      o && o.isTexture ? e.uniforms[i] = {
        type: "t",
        value: o.toJSON(t).uuid
      } : o && o.isColor ? e.uniforms[i] = {
        type: "c",
        value: o.getHex()
      } : o && o.isVector2 ? e.uniforms[i] = {
        type: "v2",
        value: o.toArray()
      } : o && o.isVector3 ? e.uniforms[i] = {
        type: "v3",
        value: o.toArray()
      } : o && o.isVector4 ? e.uniforms[i] = {
        type: "v4",
        value: o.toArray()
      } : o && o.isMatrix3 ? e.uniforms[i] = {
        type: "m3",
        value: o.toArray()
      } : o && o.isMatrix4 ? e.uniforms[i] = {
        type: "m4",
        value: o.toArray()
      } : e.uniforms[i] = {
        value: o
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const n = {};
    for (const i in this.extensions)
      this.extensions[i] === !0 && (n[i] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
class Uu extends Ue {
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
const di = /* @__PURE__ */ new b(), bh = /* @__PURE__ */ new it(), Eh = /* @__PURE__ */ new it();
class vn extends Uu {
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
    this.fov = ol * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(wa * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return ol * 2 * Math.atan(
      Math.tan(wa * 0.5 * this.fov) / this.zoom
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
    di.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(di.x, di.y).multiplyScalar(-t / di.z), di.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(di.x, di.y).multiplyScalar(-t / di.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, bh, Eh), e.subVectors(Eh, bh);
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
  setViewOffset(t, e, n, i, r, o) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(wa * 0.5 * this.fov) / this.zoom, n = 2 * e, i = this.aspect * n, r = -0.5 * i;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = o.fullWidth, c = o.fullHeight;
      r += o.offsetX * i / l, e -= o.offsetY * n / c, i *= o.width / l, n *= o.height / c;
    }
    const a = this.filmOffset;
    a !== 0 && (r += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + i, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const hs = -90, us = 1;
class tf extends Ue {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const i = new vn(hs, us, t, e);
    i.layers = this.layers, this.add(i);
    const r = new vn(hs, us, t, e);
    r.layers = this.layers, this.add(r);
    const o = new vn(hs, us, t, e);
    o.layers = this.layers, this.add(o);
    const a = new vn(hs, us, t, e);
    a.layers = this.layers, this.add(a);
    const l = new vn(hs, us, t, e);
    l.layers = this.layers, this.add(l);
    const c = new vn(hs, us, t, e);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, i, r, o, a, l] = e;
    for (const c of e) this.remove(c);
    if (t === 2e3)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === 2001)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const c of e)
      this.add(c), c.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: i } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, o, a, l, c, h] = this.children, u = t.getRenderTarget(), f = t.getActiveCubeFace(), g = t.getActiveMipmapLevel(), _ = t.xr.enabled;
    t.xr.enabled = !1;
    const m = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, i), t.render(e, r), t.setRenderTarget(n, 1, i), t.render(e, o), t.setRenderTarget(n, 2, i), t.render(e, a), t.setRenderTarget(n, 3, i), t.render(e, l), t.setRenderTarget(n, 4, i), t.render(e, c), n.texture.generateMipmaps = m, t.setRenderTarget(n, 5, i), t.render(e, h), t.setRenderTarget(u, f, g), t.xr.enabled = _, n.texture.needsPMREMUpdate = !0;
  }
}
class Nu extends tn {
  constructor(t, e, n, i, r, o, a, l, c, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : 301, super(t, e, n, i, r, o, a, l, c, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class ef extends bn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, i = [n, n, n, n, n, n];
    this.texture = new Nu(i, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006;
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
    }, i = new zt(5, 5, 5), r = new Pe({
      name: "CubemapFromEquirect",
      uniforms: Ss(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    r.uniforms.tEquirect.value = e;
    const o = new I(i, r), a = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new tf(1, 10, this).update(t, o), e.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  clear(t, e, n, i) {
    const r = t.getRenderTarget();
    for (let o = 0; o < 6; o++)
      t.setRenderTarget(this, o), t.clear(e, n, i);
    t.setRenderTarget(r);
  }
}
const Ha = /* @__PURE__ */ new b(), nf = /* @__PURE__ */ new b(), sf = /* @__PURE__ */ new ne();
class Li {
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
    const i = Ha.subVectors(n, e).cross(nf.subVectors(t, e)).normalize();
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
    const n = t.delta(Ha), i = this.normal.dot(n);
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
    const n = e || sf.getNormalMatrix(t), i = this.coplanarPoint(Ha).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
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
const Ri = /* @__PURE__ */ new zi(), ho = /* @__PURE__ */ new b();
class gl {
  constructor(t = new Li(), e = new Li(), n = new Li(), i = new Li(), r = new Li(), o = new Li()) {
    this.planes = [t, e, n, i, r, o];
  }
  set(t, e, n, i, r, o) {
    const a = this.planes;
    return a[0].copy(t), a[1].copy(e), a[2].copy(n), a[3].copy(i), a[4].copy(r), a[5].copy(o), this;
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = 2e3) {
    const n = this.planes, i = t.elements, r = i[0], o = i[1], a = i[2], l = i[3], c = i[4], h = i[5], u = i[6], f = i[7], g = i[8], _ = i[9], m = i[10], p = i[11], d = i[12], M = i[13], y = i[14], x = i[15];
    if (n[0].setComponents(l - r, f - c, p - g, x - d).normalize(), n[1].setComponents(l + r, f + c, p + g, x + d).normalize(), n[2].setComponents(l + o, f + h, p + _, x + M).normalize(), n[3].setComponents(l - o, f - h, p - _, x - M).normalize(), n[4].setComponents(l - a, f - u, p - m, x - y).normalize(), e === 2e3)
      n[5].setComponents(l + a, f + u, p + m, x + y).normalize();
    else if (e === 2001)
      n[5].setComponents(a, u, m, y).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(Ri);
  }
  intersectsSprite(t) {
    return Ri.center.set(0, 0, 0), Ri.radius = 0.7071067811865476, Ri.applyMatrix4(t.matrixWorld), this.intersectsSphere(Ri);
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
      if (ho.x = i.normal.x > 0 ? t.max.x : t.min.x, ho.y = i.normal.y > 0 ? t.max.y : t.min.y, ho.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint(ho) < 0)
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
function Bu() {
  let s = null, t = !1, e = null, n = null;
  function i(r, o) {
    e(r, o), n = s.requestAnimationFrame(i);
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
function rf(s) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(a, l) {
    const c = a.array, h = a.usage, u = c.byteLength, f = s.createBuffer();
    s.bindBuffer(l, f), s.bufferData(l, c, h), a.onUploadCallback();
    let g;
    if (c instanceof Float32Array)
      g = s.FLOAT;
    else if (c instanceof Uint16Array)
      a.isFloat16BufferAttribute ? g = s.HALF_FLOAT : g = s.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      g = s.SHORT;
    else if (c instanceof Uint32Array)
      g = s.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      g = s.INT;
    else if (c instanceof Int8Array)
      g = s.BYTE;
    else if (c instanceof Uint8Array)
      g = s.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      g = s.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: f,
      type: g,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: a.version,
      size: u
    };
  }
  function n(a, l, c) {
    const h = l.array, u = l.updateRanges;
    if (s.bindBuffer(c, a), u.length === 0)
      s.bufferSubData(c, 0, h);
    else {
      u.sort((g, _) => g.start - _.start);
      let f = 0;
      for (let g = 1; g < u.length; g++) {
        const _ = u[f], m = u[g];
        m.start <= _.start + _.count + 1 ? _.count = Math.max(
          _.count,
          m.start + m.count - _.start
        ) : (++f, u[f] = m);
      }
      u.length = f + 1;
      for (let g = 0, _ = u.length; g < _; g++) {
        const m = u[g];
        s.bufferSubData(
          c,
          m.start * h.BYTES_PER_ELEMENT,
          h,
          m.start,
          m.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function i(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), t.get(a);
  }
  function r(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const l = t.get(a);
    l && (s.deleteBuffer(l.buffer), t.delete(a));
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
    get: i,
    remove: r,
    update: o
  };
}
class Te extends ge {
  constructor(t = 1, e = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: i
    };
    const r = t / 2, o = e / 2, a = Math.floor(n), l = Math.floor(i), c = a + 1, h = l + 1, u = t / a, f = e / l, g = [], _ = [], m = [], p = [];
    for (let d = 0; d < h; d++) {
      const M = d * f - o;
      for (let y = 0; y < c; y++) {
        const x = y * u - r;
        _.push(x, -M, 0), m.push(0, 0, 1), p.push(y / a), p.push(1 - d / l);
      }
    }
    for (let d = 0; d < l; d++)
      for (let M = 0; M < a; M++) {
        const y = M + c * d, x = M + c * (d + 1), N = M + 1 + c * (d + 1), R = M + 1 + c * d;
        g.push(y, x, R), g.push(x, N, R);
      }
    this.setIndex(g), this.setAttribute("position", new he(_, 3)), this.setAttribute("normal", new he(m, 3)), this.setAttribute("uv", new he(p, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Te(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var of = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, af = `#ifdef USE_ALPHAHASH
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
#endif`, lf = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, cf = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, hf = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, uf = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, df = `#ifdef USE_AOMAP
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
#endif`, ff = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, pf = `#ifdef USE_BATCHING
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
#endif`, mf = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, gf = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, vf = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, _f = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, xf = `#ifdef USE_IRIDESCENCE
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
#endif`, yf = `#ifdef USE_BUMPMAP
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
#endif`, Mf = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, wf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Sf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, bf = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Ef = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Tf = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Af = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Cf = `#if defined( USE_COLOR_ALPHA )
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
#endif`, Rf = `#define PI 3.141592653589793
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
} // validated`, Pf = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, Df = `vec3 transformedNormal = objectNormal;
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
#endif`, Lf = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Ff = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, If = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Uf = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Nf = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Bf = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, zf = `#ifdef USE_ENVMAP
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
#endif`, Of = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, kf = `#ifdef USE_ENVMAP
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
#endif`, Gf = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Vf = `#ifdef USE_ENVMAP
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
#endif`, Hf = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Wf = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Xf = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, qf = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Yf = `#ifdef USE_GRADIENTMAP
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
}`, $f = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Zf = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, jf = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Kf = `uniform bool receiveShadow;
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
#endif`, Jf = `#ifdef USE_ENVMAP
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
#endif`, Qf = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, tp = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, ep = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, np = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, ip = `PhysicalMaterial material;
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
#endif`, sp = `struct PhysicalMaterial {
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
}`, rp = `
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
#endif`, op = `#if defined( RE_IndirectDiffuse )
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
#endif`, ap = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, lp = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, cp = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, hp = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, up = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, dp = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, fp = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, pp = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, mp = `#if defined( USE_POINTS_UV )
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
#endif`, gp = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, vp = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, _p = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, xp = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, yp = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Mp = `#ifdef USE_MORPHTARGETS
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
#endif`, wp = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Sp = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, bp = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, Ep = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Tp = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Ap = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Cp = `#ifdef USE_NORMALMAP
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
#endif`, Rp = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Pp = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Dp = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Lp = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Fp = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Ip = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, Up = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Np = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Bp = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, zp = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Op = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, kp = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Gp = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Vp = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Hp = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, Wp = `float getShadowMask() {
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
}`, Xp = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, qp = `#ifdef USE_SKINNING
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
#endif`, Yp = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, $p = `#ifdef USE_SKINNING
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
#endif`, Zp = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, jp = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Kp = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Jp = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, Qp = `#ifdef USE_TRANSMISSION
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
#endif`, tm = `#ifdef USE_TRANSMISSION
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
#endif`, em = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, nm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, im = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, sm = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const rm = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, om = `uniform sampler2D t2D;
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
}`, am = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, lm = `#ifdef ENVMAP_TYPE_CUBE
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
}`, cm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, hm = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, um = `#include <common>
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
}`, dm = `#if DEPTH_PACKING == 3200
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
}`, fm = `#define DISTANCE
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
}`, pm = `#define DISTANCE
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
}`, mm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, gm = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, vm = `uniform float scale;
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
}`, _m = `uniform vec3 diffuse;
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
}`, xm = `#include <common>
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
}`, ym = `uniform vec3 diffuse;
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
}`, Mm = `#define LAMBERT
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
}`, wm = `#define LAMBERT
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
}`, Sm = `#define MATCAP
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
}`, bm = `#define MATCAP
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
}`, Em = `#define NORMAL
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
}`, Tm = `#define NORMAL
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
}`, Am = `#define PHONG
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
}`, Cm = `#define PHONG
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
}`, Rm = `#define STANDARD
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
}`, Pm = `#define STANDARD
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
}`, Dm = `#define TOON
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
}`, Lm = `#define TOON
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
}`, Fm = `uniform float size;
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
}`, Im = `uniform vec3 diffuse;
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
}`, Um = `#include <common>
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
}`, Nm = `uniform vec3 color;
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
}`, Bm = `uniform float rotation;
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
}`, zm = `uniform vec3 diffuse;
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
}`, se = {
  alphahash_fragment: of,
  alphahash_pars_fragment: af,
  alphamap_fragment: lf,
  alphamap_pars_fragment: cf,
  alphatest_fragment: hf,
  alphatest_pars_fragment: uf,
  aomap_fragment: df,
  aomap_pars_fragment: ff,
  batching_pars_vertex: pf,
  batching_vertex: mf,
  begin_vertex: gf,
  beginnormal_vertex: vf,
  bsdfs: _f,
  iridescence_fragment: xf,
  bumpmap_pars_fragment: yf,
  clipping_planes_fragment: Mf,
  clipping_planes_pars_fragment: wf,
  clipping_planes_pars_vertex: Sf,
  clipping_planes_vertex: bf,
  color_fragment: Ef,
  color_pars_fragment: Tf,
  color_pars_vertex: Af,
  color_vertex: Cf,
  common: Rf,
  cube_uv_reflection_fragment: Pf,
  defaultnormal_vertex: Df,
  displacementmap_pars_vertex: Lf,
  displacementmap_vertex: Ff,
  emissivemap_fragment: If,
  emissivemap_pars_fragment: Uf,
  colorspace_fragment: Nf,
  colorspace_pars_fragment: Bf,
  envmap_fragment: zf,
  envmap_common_pars_fragment: Of,
  envmap_pars_fragment: kf,
  envmap_pars_vertex: Gf,
  envmap_physical_pars_fragment: Jf,
  envmap_vertex: Vf,
  fog_vertex: Hf,
  fog_pars_vertex: Wf,
  fog_fragment: Xf,
  fog_pars_fragment: qf,
  gradientmap_pars_fragment: Yf,
  lightmap_pars_fragment: $f,
  lights_lambert_fragment: Zf,
  lights_lambert_pars_fragment: jf,
  lights_pars_begin: Kf,
  lights_toon_fragment: Qf,
  lights_toon_pars_fragment: tp,
  lights_phong_fragment: ep,
  lights_phong_pars_fragment: np,
  lights_physical_fragment: ip,
  lights_physical_pars_fragment: sp,
  lights_fragment_begin: rp,
  lights_fragment_maps: op,
  lights_fragment_end: ap,
  logdepthbuf_fragment: lp,
  logdepthbuf_pars_fragment: cp,
  logdepthbuf_pars_vertex: hp,
  logdepthbuf_vertex: up,
  map_fragment: dp,
  map_pars_fragment: fp,
  map_particle_fragment: pp,
  map_particle_pars_fragment: mp,
  metalnessmap_fragment: gp,
  metalnessmap_pars_fragment: vp,
  morphinstance_vertex: _p,
  morphcolor_vertex: xp,
  morphnormal_vertex: yp,
  morphtarget_pars_vertex: Mp,
  morphtarget_vertex: wp,
  normal_fragment_begin: Sp,
  normal_fragment_maps: bp,
  normal_pars_fragment: Ep,
  normal_pars_vertex: Tp,
  normal_vertex: Ap,
  normalmap_pars_fragment: Cp,
  clearcoat_normal_fragment_begin: Rp,
  clearcoat_normal_fragment_maps: Pp,
  clearcoat_pars_fragment: Dp,
  iridescence_pars_fragment: Lp,
  opaque_fragment: Fp,
  packing: Ip,
  premultiplied_alpha_fragment: Up,
  project_vertex: Np,
  dithering_fragment: Bp,
  dithering_pars_fragment: zp,
  roughnessmap_fragment: Op,
  roughnessmap_pars_fragment: kp,
  shadowmap_pars_fragment: Gp,
  shadowmap_pars_vertex: Vp,
  shadowmap_vertex: Hp,
  shadowmask_pars_fragment: Wp,
  skinbase_vertex: Xp,
  skinning_pars_vertex: qp,
  skinning_vertex: Yp,
  skinnormal_vertex: $p,
  specularmap_fragment: Zp,
  specularmap_pars_fragment: jp,
  tonemapping_fragment: Kp,
  tonemapping_pars_fragment: Jp,
  transmission_fragment: Qp,
  transmission_pars_fragment: tm,
  uv_pars_fragment: em,
  uv_pars_vertex: nm,
  uv_vertex: im,
  worldpos_vertex: sm,
  background_vert: rm,
  background_frag: om,
  backgroundCube_vert: am,
  backgroundCube_frag: lm,
  cube_vert: cm,
  cube_frag: hm,
  depth_vert: um,
  depth_frag: dm,
  distanceRGBA_vert: fm,
  distanceRGBA_frag: pm,
  equirect_vert: mm,
  equirect_frag: gm,
  linedashed_vert: vm,
  linedashed_frag: _m,
  meshbasic_vert: xm,
  meshbasic_frag: ym,
  meshlambert_vert: Mm,
  meshlambert_frag: wm,
  meshmatcap_vert: Sm,
  meshmatcap_frag: bm,
  meshnormal_vert: Em,
  meshnormal_frag: Tm,
  meshphong_vert: Am,
  meshphong_frag: Cm,
  meshphysical_vert: Rm,
  meshphysical_frag: Pm,
  meshtoon_vert: Dm,
  meshtoon_frag: Lm,
  points_vert: Fm,
  points_frag: Im,
  shadow_vert: Um,
  shadow_frag: Nm,
  sprite_vert: Bm,
  sprite_frag: zm
}, Tt = {
  common: {
    diffuse: { value: /* @__PURE__ */ new dt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new ne() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new ne() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new ne() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new ne() },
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
    aoMapTransform: { value: /* @__PURE__ */ new ne() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new ne() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new ne() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new ne() },
    normalScale: { value: /* @__PURE__ */ new it(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new ne() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new ne() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new ne() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new ne() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new dt(16777215) }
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
    diffuse: { value: /* @__PURE__ */ new dt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new ne() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new ne() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new dt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new it(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new ne() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new ne() },
    alphaTest: { value: 0 }
  }
}, In = {
  basic: {
    uniforms: /* @__PURE__ */ an([
      Tt.common,
      Tt.specularmap,
      Tt.envmap,
      Tt.aomap,
      Tt.lightmap,
      Tt.fog
    ]),
    vertexShader: se.meshbasic_vert,
    fragmentShader: se.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ an([
      Tt.common,
      Tt.specularmap,
      Tt.envmap,
      Tt.aomap,
      Tt.lightmap,
      Tt.emissivemap,
      Tt.bumpmap,
      Tt.normalmap,
      Tt.displacementmap,
      Tt.fog,
      Tt.lights,
      {
        emissive: { value: /* @__PURE__ */ new dt(0) }
      }
    ]),
    vertexShader: se.meshlambert_vert,
    fragmentShader: se.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ an([
      Tt.common,
      Tt.specularmap,
      Tt.envmap,
      Tt.aomap,
      Tt.lightmap,
      Tt.emissivemap,
      Tt.bumpmap,
      Tt.normalmap,
      Tt.displacementmap,
      Tt.fog,
      Tt.lights,
      {
        emissive: { value: /* @__PURE__ */ new dt(0) },
        specular: { value: /* @__PURE__ */ new dt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: se.meshphong_vert,
    fragmentShader: se.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ an([
      Tt.common,
      Tt.envmap,
      Tt.aomap,
      Tt.lightmap,
      Tt.emissivemap,
      Tt.bumpmap,
      Tt.normalmap,
      Tt.displacementmap,
      Tt.roughnessmap,
      Tt.metalnessmap,
      Tt.fog,
      Tt.lights,
      {
        emissive: { value: /* @__PURE__ */ new dt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: se.meshphysical_vert,
    fragmentShader: se.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ an([
      Tt.common,
      Tt.aomap,
      Tt.lightmap,
      Tt.emissivemap,
      Tt.bumpmap,
      Tt.normalmap,
      Tt.displacementmap,
      Tt.gradientmap,
      Tt.fog,
      Tt.lights,
      {
        emissive: { value: /* @__PURE__ */ new dt(0) }
      }
    ]),
    vertexShader: se.meshtoon_vert,
    fragmentShader: se.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ an([
      Tt.common,
      Tt.bumpmap,
      Tt.normalmap,
      Tt.displacementmap,
      Tt.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: se.meshmatcap_vert,
    fragmentShader: se.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ an([
      Tt.points,
      Tt.fog
    ]),
    vertexShader: se.points_vert,
    fragmentShader: se.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ an([
      Tt.common,
      Tt.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: se.linedashed_vert,
    fragmentShader: se.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ an([
      Tt.common,
      Tt.displacementmap
    ]),
    vertexShader: se.depth_vert,
    fragmentShader: se.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ an([
      Tt.common,
      Tt.bumpmap,
      Tt.normalmap,
      Tt.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: se.meshnormal_vert,
    fragmentShader: se.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ an([
      Tt.sprite,
      Tt.fog
    ]),
    vertexShader: se.sprite_vert,
    fragmentShader: se.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new ne() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: se.background_vert,
    fragmentShader: se.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new ne() }
    },
    vertexShader: se.backgroundCube_vert,
    fragmentShader: se.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: se.cube_vert,
    fragmentShader: se.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: se.equirect_vert,
    fragmentShader: se.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ an([
      Tt.common,
      Tt.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new b() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: se.distanceRGBA_vert,
    fragmentShader: se.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ an([
      Tt.lights,
      Tt.fog,
      {
        color: { value: /* @__PURE__ */ new dt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: se.shadow_vert,
    fragmentShader: se.shadow_frag
  }
};
In.physical = {
  uniforms: /* @__PURE__ */ an([
    In.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new ne() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new ne() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new it(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new ne() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new ne() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new ne() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new dt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new ne() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new ne() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new ne() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new it() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new ne() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new dt(0) },
      specularColor: { value: /* @__PURE__ */ new dt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new ne() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new ne() },
      anisotropyVector: { value: /* @__PURE__ */ new it() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new ne() }
    }
  ]),
  vertexShader: se.meshphysical_vert,
  fragmentShader: se.meshphysical_frag
};
const uo = { r: 0, b: 0, g: 0 }, Pi = /* @__PURE__ */ new Nn(), Om = /* @__PURE__ */ new ve();
function km(s, t, e, n, i, r, o) {
  const a = new dt(0);
  let l = r === !0 ? 0 : 1, c, h, u = null, f = 0, g = null;
  function _(M) {
    let y = M.isScene === !0 ? M.background : null;
    return y && y.isTexture && (y = (M.backgroundBlurriness > 0 ? e : t).get(y)), y;
  }
  function m(M) {
    let y = !1;
    const x = _(M);
    x === null ? d(a, l) : x && x.isColor && (d(x, 1), y = !0);
    const N = s.xr.getEnvironmentBlendMode();
    N === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : N === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (s.autoClear || y) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil));
  }
  function p(M, y) {
    const x = _(y);
    x && (x.isCubeTexture || x.mapping === 306) ? (h === void 0 && (h = new I(
      new zt(1, 1, 1),
      new Pe({
        name: "BackgroundCubeMaterial",
        uniforms: Ss(In.backgroundCube.uniforms),
        vertexShader: In.backgroundCube.vertexShader,
        fragmentShader: In.backgroundCube.fragmentShader,
        side: 1,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(N, R, L) {
      this.matrixWorld.copyPosition(L.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), i.update(h)), Pi.copy(y.backgroundRotation), Pi.x *= -1, Pi.y *= -1, Pi.z *= -1, x.isCubeTexture && x.isRenderTargetTexture === !1 && (Pi.y *= -1, Pi.z *= -1), h.material.uniforms.envMap.value = x, h.material.uniforms.flipEnvMap.value = x.isCubeTexture && x.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(Pi)), h.material.toneMapped = pe.getTransfer(x.colorSpace) !== Se, (u !== x || f !== x.version || g !== s.toneMapping) && (h.material.needsUpdate = !0, u = x, f = x.version, g = s.toneMapping), h.layers.enableAll(), M.unshift(h, h.geometry, h.material, 0, 0, null)) : x && x.isTexture && (c === void 0 && (c = new I(
      new Te(2, 2),
      new Pe({
        name: "BackgroundMaterial",
        uniforms: Ss(In.background.uniforms),
        vertexShader: In.background.vertexShader,
        fragmentShader: In.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), i.update(c)), c.material.uniforms.t2D.value = x, c.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, c.material.toneMapped = pe.getTransfer(x.colorSpace) !== Se, x.matrixAutoUpdate === !0 && x.updateMatrix(), c.material.uniforms.uvTransform.value.copy(x.matrix), (u !== x || f !== x.version || g !== s.toneMapping) && (c.material.needsUpdate = !0, u = x, f = x.version, g = s.toneMapping), c.layers.enableAll(), M.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function d(M, y) {
    M.getRGB(uo, Iu(s)), n.buffers.color.setClear(uo.r, uo.g, uo.b, y, o);
  }
  return {
    getClearColor: function() {
      return a;
    },
    setClearColor: function(M, y = 1) {
      a.set(M), l = y, d(a, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(M) {
      l = M, d(a, l);
    },
    render: m,
    addToRenderList: p
  };
}
function Gm(s, t) {
  const e = s.getParameter(s.MAX_VERTEX_ATTRIBS), n = {}, i = f(null);
  let r = i, o = !1;
  function a(S, P, G, z, H) {
    let K = !1;
    const q = u(z, G, P);
    r !== q && (r = q, c(r.object)), K = g(S, z, G, H), K && _(S, z, G, H), H !== null && t.update(H, s.ELEMENT_ARRAY_BUFFER), (K || o) && (o = !1, x(S, P, G, z), H !== null && s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, t.get(H).buffer));
  }
  function l() {
    return s.createVertexArray();
  }
  function c(S) {
    return s.bindVertexArray(S);
  }
  function h(S) {
    return s.deleteVertexArray(S);
  }
  function u(S, P, G) {
    const z = G.wireframe === !0;
    let H = n[S.id];
    H === void 0 && (H = {}, n[S.id] = H);
    let K = H[P.id];
    K === void 0 && (K = {}, H[P.id] = K);
    let q = K[z];
    return q === void 0 && (q = f(l()), K[z] = q), q;
  }
  function f(S) {
    const P = [], G = [], z = [];
    for (let H = 0; H < e; H++)
      P[H] = 0, G[H] = 0, z[H] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: P,
      enabledAttributes: G,
      attributeDivisors: z,
      object: S,
      attributes: {},
      index: null
    };
  }
  function g(S, P, G, z) {
    const H = r.attributes, K = P.attributes;
    let q = 0;
    const st = G.getAttributes();
    for (const Z in st)
      if (st[Z].location >= 0) {
        const gt = H[Z];
        let Ct = K[Z];
        if (Ct === void 0 && (Z === "instanceMatrix" && S.instanceMatrix && (Ct = S.instanceMatrix), Z === "instanceColor" && S.instanceColor && (Ct = S.instanceColor)), gt === void 0 || gt.attribute !== Ct || Ct && gt.data !== Ct.data) return !0;
        q++;
      }
    return r.attributesNum !== q || r.index !== z;
  }
  function _(S, P, G, z) {
    const H = {}, K = P.attributes;
    let q = 0;
    const st = G.getAttributes();
    for (const Z in st)
      if (st[Z].location >= 0) {
        let gt = K[Z];
        gt === void 0 && (Z === "instanceMatrix" && S.instanceMatrix && (gt = S.instanceMatrix), Z === "instanceColor" && S.instanceColor && (gt = S.instanceColor));
        const Ct = {};
        Ct.attribute = gt, gt && gt.data && (Ct.data = gt.data), H[Z] = Ct, q++;
      }
    r.attributes = H, r.attributesNum = q, r.index = z;
  }
  function m() {
    const S = r.newAttributes;
    for (let P = 0, G = S.length; P < G; P++)
      S[P] = 0;
  }
  function p(S) {
    d(S, 0);
  }
  function d(S, P) {
    const G = r.newAttributes, z = r.enabledAttributes, H = r.attributeDivisors;
    G[S] = 1, z[S] === 0 && (s.enableVertexAttribArray(S), z[S] = 1), H[S] !== P && (s.vertexAttribDivisor(S, P), H[S] = P);
  }
  function M() {
    const S = r.newAttributes, P = r.enabledAttributes;
    for (let G = 0, z = P.length; G < z; G++)
      P[G] !== S[G] && (s.disableVertexAttribArray(G), P[G] = 0);
  }
  function y(S, P, G, z, H, K, q) {
    q === !0 ? s.vertexAttribIPointer(S, P, G, H, K) : s.vertexAttribPointer(S, P, G, z, H, K);
  }
  function x(S, P, G, z) {
    m();
    const H = z.attributes, K = G.getAttributes(), q = P.defaultAttributeValues;
    for (const st in K) {
      const Z = K[st];
      if (Z.location >= 0) {
        let ct = H[st];
        if (ct === void 0 && (st === "instanceMatrix" && S.instanceMatrix && (ct = S.instanceMatrix), st === "instanceColor" && S.instanceColor && (ct = S.instanceColor)), ct !== void 0) {
          const gt = ct.normalized, Ct = ct.itemSize, qt = t.get(ct);
          if (qt === void 0) continue;
          const re = qt.buffer, nt = qt.type, ft = qt.bytesPerElement, Lt = nt === s.INT || nt === s.UNSIGNED_INT || ct.gpuType === 1013;
          if (ct.isInterleavedBufferAttribute) {
            const vt = ct.data, pt = vt.stride, Wt = ct.offset;
            if (vt.isInstancedInterleavedBuffer) {
              for (let Vt = 0; Vt < Z.locationSize; Vt++)
                d(Z.location + Vt, vt.meshPerAttribute);
              S.isInstancedMesh !== !0 && z._maxInstanceCount === void 0 && (z._maxInstanceCount = vt.meshPerAttribute * vt.count);
            } else
              for (let Vt = 0; Vt < Z.locationSize; Vt++)
                p(Z.location + Vt);
            s.bindBuffer(s.ARRAY_BUFFER, re);
            for (let Vt = 0; Vt < Z.locationSize; Vt++)
              y(
                Z.location + Vt,
                Ct / Z.locationSize,
                nt,
                gt,
                pt * ft,
                (Wt + Ct / Z.locationSize * Vt) * ft,
                Lt
              );
          } else {
            if (ct.isInstancedBufferAttribute) {
              for (let vt = 0; vt < Z.locationSize; vt++)
                d(Z.location + vt, ct.meshPerAttribute);
              S.isInstancedMesh !== !0 && z._maxInstanceCount === void 0 && (z._maxInstanceCount = ct.meshPerAttribute * ct.count);
            } else
              for (let vt = 0; vt < Z.locationSize; vt++)
                p(Z.location + vt);
            s.bindBuffer(s.ARRAY_BUFFER, re);
            for (let vt = 0; vt < Z.locationSize; vt++)
              y(
                Z.location + vt,
                Ct / Z.locationSize,
                nt,
                gt,
                Ct * ft,
                Ct / Z.locationSize * vt * ft,
                Lt
              );
          }
        } else if (q !== void 0) {
          const gt = q[st];
          if (gt !== void 0)
            switch (gt.length) {
              case 2:
                s.vertexAttrib2fv(Z.location, gt);
                break;
              case 3:
                s.vertexAttrib3fv(Z.location, gt);
                break;
              case 4:
                s.vertexAttrib4fv(Z.location, gt);
                break;
              default:
                s.vertexAttrib1fv(Z.location, gt);
            }
        }
      }
    }
    M();
  }
  function N() {
    U();
    for (const S in n) {
      const P = n[S];
      for (const G in P) {
        const z = P[G];
        for (const H in z)
          h(z[H].object), delete z[H];
        delete P[G];
      }
      delete n[S];
    }
  }
  function R(S) {
    if (n[S.id] === void 0) return;
    const P = n[S.id];
    for (const G in P) {
      const z = P[G];
      for (const H in z)
        h(z[H].object), delete z[H];
      delete P[G];
    }
    delete n[S.id];
  }
  function L(S) {
    for (const P in n) {
      const G = n[P];
      if (G[S.id] === void 0) continue;
      const z = G[S.id];
      for (const H in z)
        h(z[H].object), delete z[H];
      delete G[S.id];
    }
  }
  function U() {
    E(), o = !0, r !== i && (r = i, c(r.object));
  }
  function E() {
    i.geometry = null, i.program = null, i.wireframe = !1;
  }
  return {
    setup: a,
    reset: U,
    resetDefaultState: E,
    dispose: N,
    releaseStatesOfGeometry: R,
    releaseStatesOfProgram: L,
    initAttributes: m,
    enableAttribute: p,
    disableUnusedAttributes: M
  };
}
function Vm(s, t, e) {
  let n;
  function i(c) {
    n = c;
  }
  function r(c, h) {
    s.drawArrays(n, c, h), e.update(h, n, 1);
  }
  function o(c, h, u) {
    u !== 0 && (s.drawArraysInstanced(n, c, h, u), e.update(h, n, u));
  }
  function a(c, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
    let g = 0;
    for (let _ = 0; _ < u; _++)
      g += h[_];
    e.update(g, n, 1);
  }
  function l(c, h, u, f) {
    if (u === 0) return;
    const g = t.get("WEBGL_multi_draw");
    if (g === null)
      for (let _ = 0; _ < c.length; _++)
        o(c[_], h[_], f[_]);
    else {
      g.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, f, 0, u);
      let _ = 0;
      for (let m = 0; m < u; m++)
        _ += h[m] * f[m];
      e.update(_, n, 1);
    }
  }
  this.setMode = i, this.render = r, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l;
}
function Hm(s, t, e, n) {
  let i;
  function r() {
    if (i !== void 0) return i;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const L = t.get("EXT_texture_filter_anisotropic");
      i = s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      i = 0;
    return i;
  }
  function o(L) {
    return !(L !== 1023 && n.convert(L) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(L) {
    const U = L === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(L !== 1009 && n.convert(L) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    L !== 1015 && !U);
  }
  function l(L) {
    if (L === "highp") {
      if (s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.HIGH_FLOAT).precision > 0 && s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.HIGH_FLOAT).precision > 0)
        return "highp";
      L = "mediump";
    }
    return L === "mediump" && s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.MEDIUM_FLOAT).precision > 0 && s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp";
  const h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  const u = e.logarithmicDepthBuffer === !0, f = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), g = s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS), _ = s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS), m = s.getParameter(s.MAX_TEXTURE_SIZE), p = s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE), d = s.getParameter(s.MAX_VERTEX_ATTRIBS), M = s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS), y = s.getParameter(s.MAX_VARYING_VECTORS), x = s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS), N = _ > 0, R = s.getParameter(s.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: c,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: f,
    maxTextures: g,
    maxVertexTextures: _,
    maxTextureSize: m,
    maxCubemapSize: p,
    maxAttributes: d,
    maxVertexUniforms: M,
    maxVaryings: y,
    maxFragmentUniforms: x,
    vertexTextures: N,
    maxSamples: R
  };
}
function Wm(s) {
  const t = this;
  let e = null, n = 0, i = !1, r = !1;
  const o = new Li(), a = new ne(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, f) {
    const g = u.length !== 0 || f || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || i;
    return i = f, n = u.length, g;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(u, f) {
    e = h(u, f, 0);
  }, this.setState = function(u, f, g) {
    const _ = u.clippingPlanes, m = u.clipIntersection, p = u.clipShadows, d = s.get(u);
    if (!i || _ === null || _.length === 0 || r && !p)
      r ? h(null) : c();
    else {
      const M = r ? 0 : n, y = M * 4;
      let x = d.clippingState || null;
      l.value = x, x = h(_, f, y, g);
      for (let N = 0; N !== y; ++N)
        x[N] = e[N];
      d.clippingState = x, this.numIntersection = m ? this.numPlanes : 0, this.numPlanes += M;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, f, g, _) {
    const m = u !== null ? u.length : 0;
    let p = null;
    if (m !== 0) {
      if (p = l.value, _ !== !0 || p === null) {
        const d = g + m * 4, M = f.matrixWorldInverse;
        a.getNormalMatrix(M), (p === null || p.length < d) && (p = new Float32Array(d));
        for (let y = 0, x = g; y !== m; ++y, x += 4)
          o.copy(u[y]).applyMatrix4(M, a), o.normal.toArray(p, x), p[x + 3] = o.constant;
      }
      l.value = p, l.needsUpdate = !0;
    }
    return t.numPlanes = m, t.numIntersection = 0, p;
  }
}
function Xm(s) {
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
            const c = new ef(l.height);
            return c.fromEquirectangularTexture(s, o), t.set(o, c), o.addEventListener("dispose", i), e(c.texture, o.mapping);
          } else
            return null;
        }
    }
    return o;
  }
  function i(o) {
    const a = o.target;
    a.removeEventListener("dispose", i);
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
class vl extends Uu {
  constructor(t = -1, e = 1, n = 1, i = -1, r = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = i, this.near = r, this.far = o, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, i, r, o) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2;
    let r = n - t, o = n + t, a = i + e, l = i - e;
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
const ys = 4, Th = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Ii = 20, Wa = /* @__PURE__ */ new vl(), Ah = /* @__PURE__ */ new dt();
let Xa = null, qa = 0, Ya = 0, $a = !1;
const Fi = (1 + Math.sqrt(5)) / 2, ds = 1 / Fi, Ch = [
  /* @__PURE__ */ new b(-Fi, ds, 0),
  /* @__PURE__ */ new b(Fi, ds, 0),
  /* @__PURE__ */ new b(-ds, 0, Fi),
  /* @__PURE__ */ new b(ds, 0, Fi),
  /* @__PURE__ */ new b(0, Fi, -ds),
  /* @__PURE__ */ new b(0, Fi, ds),
  /* @__PURE__ */ new b(-1, 1, -1),
  /* @__PURE__ */ new b(1, 1, -1),
  /* @__PURE__ */ new b(-1, 1, 1),
  /* @__PURE__ */ new b(1, 1, 1)
];
class al {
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
    Xa = this._renderer.getRenderTarget(), qa = this._renderer.getActiveCubeFace(), Ya = this._renderer.getActiveMipmapLevel(), $a = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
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
    this._cubemapMaterial === null && (this._cubemapMaterial = Dh(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Ph(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(Xa, qa, Ya), this._renderer.xr.enabled = $a, t.scissorTest = !1, fo(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), Xa = this._renderer.getRenderTarget(), qa = this._renderer.getActiveCubeFace(), Ya = this._renderer.getActiveMipmapLevel(), $a = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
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
      colorSpace: Ts,
      depthBuffer: !1
    }, i = Rh(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Rh(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = qm(r)), this._blurMaterial = Ym(r, t, e);
    }
    return i;
  }
  _compileMaterial(t) {
    const e = new I(this._lodPlanes[0], t);
    this._renderer.compile(e, Wa);
  }
  _sceneToCubeUV(t, e, n, i) {
    const a = new vn(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, f = h.toneMapping;
    h.getClearColor(Ah), h.toneMapping = 0, h.autoClear = !1;
    const g = new Ht({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), _ = new I(new zt(), g);
    let m = !1;
    const p = t.background;
    p ? p.isColor && (g.color.copy(p), t.background = null, m = !0) : (g.color.copy(Ah), m = !0);
    for (let d = 0; d < 6; d++) {
      const M = d % 3;
      M === 0 ? (a.up.set(0, l[d], 0), a.lookAt(c[d], 0, 0)) : M === 1 ? (a.up.set(0, 0, l[d]), a.lookAt(0, c[d], 0)) : (a.up.set(0, l[d], 0), a.lookAt(0, 0, c[d]));
      const y = this._cubeSize;
      fo(i, M * y, d > 2 ? y : 0, y, y), h.setRenderTarget(i), m && h.render(_, a), h.render(t, a);
    }
    _.geometry.dispose(), _.material.dispose(), h.toneMapping = f, h.autoClear = u, t.background = p;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, i = t.mapping === 301 || t.mapping === 302;
    i ? (this._cubemapMaterial === null && (this._cubemapMaterial = Dh()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Ph());
    const r = i ? this._cubemapMaterial : this._equirectMaterial, o = new I(this._lodPlanes[0], r), a = r.uniforms;
    a.envMap.value = t;
    const l = this._cubeSize;
    fo(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(o, Wa);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const i = this._lodPlanes.length;
    for (let r = 1; r < i; r++) {
      const o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), a = Ch[(i - r - 1) % Ch.length];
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
  _blur(t, e, n, i, r) {
    const o = this._pingPongRenderTarget;
    this._halfBlur(
      t,
      o,
      e,
      n,
      i,
      "latitudinal",
      r
    ), this._halfBlur(
      o,
      t,
      n,
      n,
      i,
      "longitudinal",
      r
    );
  }
  _halfBlur(t, e, n, i, r, o, a) {
    const l = this._renderer, c = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, u = new I(this._lodPlanes[i], c), f = c.uniforms, g = this._sizeLods[n] - 1, _ = isFinite(r) ? Math.PI / (2 * g) : 2 * Math.PI / (2 * Ii - 1), m = r / _, p = isFinite(r) ? 1 + Math.floor(h * m) : Ii;
    p > Ii && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ii}`);
    const d = [];
    let M = 0;
    for (let L = 0; L < Ii; ++L) {
      const U = L / m, E = Math.exp(-U * U / 2);
      d.push(E), L === 0 ? M += E : L < p && (M += 2 * E);
    }
    for (let L = 0; L < d.length; L++)
      d[L] = d[L] / M;
    f.envMap.value = t.texture, f.samples.value = p, f.weights.value = d, f.latitudinal.value = o === "latitudinal", a && (f.poleAxis.value = a);
    const { _lodMax: y } = this;
    f.dTheta.value = _, f.mipInt.value = y - n;
    const x = this._sizeLods[i], N = 3 * x * (i > y - ys ? i - y + ys : 0), R = 4 * (this._cubeSize - x);
    fo(e, N, R, 3 * x, 2 * x), l.setRenderTarget(e), l.render(u, Wa);
  }
}
function qm(s) {
  const t = [], e = [], n = [];
  let i = s;
  const r = s - ys + 1 + Th.length;
  for (let o = 0; o < r; o++) {
    const a = Math.pow(2, i);
    e.push(a);
    let l = 1 / a;
    o > s - ys ? l = Th[o - s + ys - 1] : o === 0 && (l = 0), n.push(l);
    const c = 1 / (a - 2), h = -c, u = 1 + c, f = [h, h, u, h, u, u, h, h, u, u, h, u], g = 6, _ = 6, m = 3, p = 2, d = 1, M = new Float32Array(m * _ * g), y = new Float32Array(p * _ * g), x = new Float32Array(d * _ * g);
    for (let R = 0; R < g; R++) {
      const L = R % 3 * 2 / 3 - 1, U = R > 2 ? 0 : -1, E = [
        L,
        U,
        0,
        L + 2 / 3,
        U,
        0,
        L + 2 / 3,
        U + 1,
        0,
        L,
        U,
        0,
        L + 2 / 3,
        U + 1,
        0,
        L,
        U + 1,
        0
      ];
      M.set(E, m * _ * R), y.set(f, p * _ * R);
      const S = [R, R, R, R, R, R];
      x.set(S, d * _ * R);
    }
    const N = new ge();
    N.setAttribute("position", new Ce(M, m)), N.setAttribute("uv", new Ce(y, p)), N.setAttribute("faceIndex", new Ce(x, d)), t.push(N), i > ys && i--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function Rh(s, t, e) {
  const n = new bn(s, t, e);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function fo(s, t, e, n, i) {
  s.viewport.set(t, e, n, i), s.scissor.set(t, e, n, i);
}
function Ym(s, t, e) {
  const n = new Float32Array(Ii), i = new b(0, 1, 0);
  return new Pe({
    name: "SphericalGaussianBlur",
    defines: {
      n: Ii,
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
    vertexShader: _l(),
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
function Ph() {
  return new Pe({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: _l(),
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
function Dh() {
  return new Pe({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: _l(),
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
function _l() {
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
function $m(s) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(a) {
    if (a && a.isTexture) {
      const l = a.mapping, c = l === 303 || l === 304, h = l === 301 || l === 302;
      if (c || h) {
        let u = t.get(a);
        const f = u !== void 0 ? u.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== f)
          return e === null && (e = new al(s)), u = c ? e.fromEquirectangular(a, u) : e.fromCubemap(a, u), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const g = a.image;
          return c && g && g.height > 0 || h && g && i(g) ? (e === null && (e = new al(s)), u = c ? e.fromEquirectangular(a) : e.fromCubemap(a), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), a.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return a;
  }
  function i(a) {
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
function Zm(s) {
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
      return i === null && sr("THREE.WebGLRenderer: " + n + " extension not supported."), i;
    }
  };
}
function jm(s, t, e, n) {
  const i = {}, r = /* @__PURE__ */ new WeakMap();
  function o(u) {
    const f = u.target;
    f.index !== null && t.remove(f.index);
    for (const _ in f.attributes)
      t.remove(f.attributes[_]);
    for (const _ in f.morphAttributes) {
      const m = f.morphAttributes[_];
      for (let p = 0, d = m.length; p < d; p++)
        t.remove(m[p]);
    }
    f.removeEventListener("dispose", o), delete i[f.id];
    const g = r.get(f);
    g && (t.remove(g), r.delete(f)), n.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount, e.memory.geometries--;
  }
  function a(u, f) {
    return i[f.id] === !0 || (f.addEventListener("dispose", o), i[f.id] = !0, e.memory.geometries++), f;
  }
  function l(u) {
    const f = u.attributes;
    for (const _ in f)
      t.update(f[_], s.ARRAY_BUFFER);
    const g = u.morphAttributes;
    for (const _ in g) {
      const m = g[_];
      for (let p = 0, d = m.length; p < d; p++)
        t.update(m[p], s.ARRAY_BUFFER);
    }
  }
  function c(u) {
    const f = [], g = u.index, _ = u.attributes.position;
    let m = 0;
    if (g !== null) {
      const M = g.array;
      m = g.version;
      for (let y = 0, x = M.length; y < x; y += 3) {
        const N = M[y + 0], R = M[y + 1], L = M[y + 2];
        f.push(N, R, R, L, L, N);
      }
    } else if (_ !== void 0) {
      const M = _.array;
      m = _.version;
      for (let y = 0, x = M.length / 3 - 1; y < x; y += 3) {
        const N = y + 0, R = y + 1, L = y + 2;
        f.push(N, R, R, L, L, N);
      }
    } else
      return;
    const p = new (Au(f) ? Fu : Lu)(f, 1);
    p.version = m;
    const d = r.get(u);
    d && t.remove(d), r.set(u, p);
  }
  function h(u) {
    const f = r.get(u);
    if (f) {
      const g = u.index;
      g !== null && f.version < g.version && c(u);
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
function Km(s, t, e) {
  let n;
  function i(f) {
    n = f;
  }
  let r, o;
  function a(f) {
    r = f.type, o = f.bytesPerElement;
  }
  function l(f, g) {
    s.drawElements(n, g, r, f * o), e.update(g, n, 1);
  }
  function c(f, g, _) {
    _ !== 0 && (s.drawElementsInstanced(n, g, r, f * o, _), e.update(g, n, _));
  }
  function h(f, g, _) {
    if (_ === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, g, 0, r, f, 0, _);
    let p = 0;
    for (let d = 0; d < _; d++)
      p += g[d];
    e.update(p, n, 1);
  }
  function u(f, g, _, m) {
    if (_ === 0) return;
    const p = t.get("WEBGL_multi_draw");
    if (p === null)
      for (let d = 0; d < f.length; d++)
        c(f[d] / o, g[d], m[d]);
    else {
      p.multiDrawElementsInstancedWEBGL(n, g, 0, r, f, 0, m, 0, _);
      let d = 0;
      for (let M = 0; M < _; M++)
        d += g[M] * m[M];
      e.update(d, n, 1);
    }
  }
  this.setMode = i, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function Jm(s) {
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
      case s.TRIANGLES:
        e.triangles += a * (r / 3);
        break;
      case s.LINES:
        e.lines += a * (r / 2);
        break;
      case s.LINE_STRIP:
        e.lines += a * (r - 1);
        break;
      case s.LINE_LOOP:
        e.lines += a * r;
        break;
      case s.POINTS:
        e.points += a * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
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
function Qm(s, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), i = new me();
  function r(o, a, l) {
    const c = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let f = n.get(a);
    if (f === void 0 || f.count !== u) {
      let E = function() {
        L.dispose(), n.delete(a), a.removeEventListener("dispose", E);
      };
      f !== void 0 && f.texture.dispose();
      const g = a.morphAttributes.position !== void 0, _ = a.morphAttributes.normal !== void 0, m = a.morphAttributes.color !== void 0, p = a.morphAttributes.position || [], d = a.morphAttributes.normal || [], M = a.morphAttributes.color || [];
      let y = 0;
      g === !0 && (y = 1), _ === !0 && (y = 2), m === !0 && (y = 3);
      let x = a.attributes.position.count * y, N = 1;
      x > t.maxTextureSize && (N = Math.ceil(x / t.maxTextureSize), x = t.maxTextureSize);
      const R = new Float32Array(x * N * 4 * u), L = new Ru(R, x, N, u);
      L.type = 1015, L.needsUpdate = !0;
      const U = y * 4;
      for (let S = 0; S < u; S++) {
        const P = p[S], G = d[S], z = M[S], H = x * N * 4 * S;
        for (let K = 0; K < P.count; K++) {
          const q = K * U;
          g === !0 && (i.fromBufferAttribute(P, K), R[H + q + 0] = i.x, R[H + q + 1] = i.y, R[H + q + 2] = i.z, R[H + q + 3] = 0), _ === !0 && (i.fromBufferAttribute(G, K), R[H + q + 4] = i.x, R[H + q + 5] = i.y, R[H + q + 6] = i.z, R[H + q + 7] = 0), m === !0 && (i.fromBufferAttribute(z, K), R[H + q + 8] = i.x, R[H + q + 9] = i.y, R[H + q + 10] = i.z, R[H + q + 11] = z.itemSize === 4 ? i.w : 1);
        }
      }
      f = {
        count: u,
        texture: L,
        size: new it(x, N)
      }, n.set(a, f), a.addEventListener("dispose", E);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      l.getUniforms().setValue(s, "morphTexture", o.morphTexture, e);
    else {
      let g = 0;
      for (let m = 0; m < c.length; m++)
        g += c[m];
      const _ = a.morphTargetsRelative ? 1 : 1 - g;
      l.getUniforms().setValue(s, "morphTargetBaseInfluence", _), l.getUniforms().setValue(s, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(s, "morphTargetsTexture", f.texture, e), l.getUniforms().setValue(s, "morphTargetsTextureSize", f.size);
  }
  return {
    update: r
  };
}
function t0(s, t, e, n) {
  let i = /* @__PURE__ */ new WeakMap();
  function r(l) {
    const c = n.render.frame, h = l.geometry, u = t.get(l, h);
    if (i.get(u) !== c && (t.update(u), i.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === !1 && l.addEventListener("dispose", a), i.get(l) !== c && (e.update(l.instanceMatrix, s.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, s.ARRAY_BUFFER), i.set(l, c))), l.isSkinnedMesh) {
      const f = l.skeleton;
      i.get(f) !== c && (f.update(), i.set(f, c));
    }
    return u;
  }
  function o() {
    i = /* @__PURE__ */ new WeakMap();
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
class zu extends tn {
  constructor(t, e, n, i, r, o, a, l, c, h = 1026) {
    if (h !== 1026 && h !== 1027)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === 1026 && (n = 1014), n === void 0 && h === 1027 && (n = 1020), super(null, i, r, o, a, l, h, n, c), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = a !== void 0 ? a : 1003, this.minFilter = l !== void 0 ? l : 1003, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
const Ou = /* @__PURE__ */ new tn(), Lh = /* @__PURE__ */ new zu(1, 1), ku = /* @__PURE__ */ new Ru(), Gu = /* @__PURE__ */ new kd(), Vu = /* @__PURE__ */ new Nu(), Fh = [], Ih = [], Uh = new Float32Array(16), Nh = new Float32Array(9), Bh = new Float32Array(4);
function Cs(s, t, e) {
  const n = s[0];
  if (n <= 0 || n > 0) return s;
  const i = t * e;
  let r = Fh[i];
  if (r === void 0 && (r = new Float32Array(i), Fh[i] = r), t !== 0) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== t; ++o)
      a += e, s[o].toArray(r, a);
  }
  return r;
}
function Xe(s, t) {
  if (s.length !== t.length) return !1;
  for (let e = 0, n = s.length; e < n; e++)
    if (s[e] !== t[e]) return !1;
  return !0;
}
function qe(s, t) {
  for (let e = 0, n = t.length; e < n; e++)
    s[e] = t[e];
}
function Oo(s, t) {
  let e = Ih[t];
  e === void 0 && (e = new Int32Array(t), Ih[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = s.allocateTextureUnit();
  return e;
}
function e0(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1f(this.addr, t), e[0] = t);
}
function n0(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Xe(e, t)) return;
    s.uniform2fv(this.addr, t), qe(e, t);
  }
}
function i0(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (s.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (Xe(e, t)) return;
    s.uniform3fv(this.addr, t), qe(e, t);
  }
}
function s0(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Xe(e, t)) return;
    s.uniform4fv(this.addr, t), qe(e, t);
  }
}
function r0(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Xe(e, t)) return;
    s.uniformMatrix2fv(this.addr, !1, t), qe(e, t);
  } else {
    if (Xe(e, n)) return;
    Bh.set(n), s.uniformMatrix2fv(this.addr, !1, Bh), qe(e, n);
  }
}
function o0(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Xe(e, t)) return;
    s.uniformMatrix3fv(this.addr, !1, t), qe(e, t);
  } else {
    if (Xe(e, n)) return;
    Nh.set(n), s.uniformMatrix3fv(this.addr, !1, Nh), qe(e, n);
  }
}
function a0(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Xe(e, t)) return;
    s.uniformMatrix4fv(this.addr, !1, t), qe(e, t);
  } else {
    if (Xe(e, n)) return;
    Uh.set(n), s.uniformMatrix4fv(this.addr, !1, Uh), qe(e, n);
  }
}
function l0(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1i(this.addr, t), e[0] = t);
}
function c0(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Xe(e, t)) return;
    s.uniform2iv(this.addr, t), qe(e, t);
  }
}
function h0(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Xe(e, t)) return;
    s.uniform3iv(this.addr, t), qe(e, t);
  }
}
function u0(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Xe(e, t)) return;
    s.uniform4iv(this.addr, t), qe(e, t);
  }
}
function d0(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1ui(this.addr, t), e[0] = t);
}
function f0(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Xe(e, t)) return;
    s.uniform2uiv(this.addr, t), qe(e, t);
  }
}
function p0(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Xe(e, t)) return;
    s.uniform3uiv(this.addr, t), qe(e, t);
  }
}
function m0(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Xe(e, t)) return;
    s.uniform4uiv(this.addr, t), qe(e, t);
  }
}
function g0(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i);
  let r;
  this.type === s.SAMPLER_2D_SHADOW ? (Lh.compareFunction = 515, r = Lh) : r = Ou, e.setTexture2D(t || r, i);
}
function v0(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture3D(t || Gu, i);
}
function _0(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTextureCube(t || Vu, i);
}
function x0(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture2DArray(t || ku, i);
}
function y0(s) {
  switch (s) {
    case 5126:
      return e0;
    // FLOAT
    case 35664:
      return n0;
    // _VEC2
    case 35665:
      return i0;
    // _VEC3
    case 35666:
      return s0;
    // _VEC4
    case 35674:
      return r0;
    // _MAT2
    case 35675:
      return o0;
    // _MAT3
    case 35676:
      return a0;
    // _MAT4
    case 5124:
    case 35670:
      return l0;
    // INT, BOOL
    case 35667:
    case 35671:
      return c0;
    // _VEC2
    case 35668:
    case 35672:
      return h0;
    // _VEC3
    case 35669:
    case 35673:
      return u0;
    // _VEC4
    case 5125:
      return d0;
    // UINT
    case 36294:
      return f0;
    // _VEC2
    case 36295:
      return p0;
    // _VEC3
    case 36296:
      return m0;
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
      return g0;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return v0;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return _0;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return x0;
  }
}
function M0(s, t) {
  s.uniform1fv(this.addr, t);
}
function w0(s, t) {
  const e = Cs(t, this.size, 2);
  s.uniform2fv(this.addr, e);
}
function S0(s, t) {
  const e = Cs(t, this.size, 3);
  s.uniform3fv(this.addr, e);
}
function b0(s, t) {
  const e = Cs(t, this.size, 4);
  s.uniform4fv(this.addr, e);
}
function E0(s, t) {
  const e = Cs(t, this.size, 4);
  s.uniformMatrix2fv(this.addr, !1, e);
}
function T0(s, t) {
  const e = Cs(t, this.size, 9);
  s.uniformMatrix3fv(this.addr, !1, e);
}
function A0(s, t) {
  const e = Cs(t, this.size, 16);
  s.uniformMatrix4fv(this.addr, !1, e);
}
function C0(s, t) {
  s.uniform1iv(this.addr, t);
}
function R0(s, t) {
  s.uniform2iv(this.addr, t);
}
function P0(s, t) {
  s.uniform3iv(this.addr, t);
}
function D0(s, t) {
  s.uniform4iv(this.addr, t);
}
function L0(s, t) {
  s.uniform1uiv(this.addr, t);
}
function F0(s, t) {
  s.uniform2uiv(this.addr, t);
}
function I0(s, t) {
  s.uniform3uiv(this.addr, t);
}
function U0(s, t) {
  s.uniform4uiv(this.addr, t);
}
function N0(s, t, e) {
  const n = this.cache, i = t.length, r = Oo(e, i);
  Xe(n, r) || (s.uniform1iv(this.addr, r), qe(n, r));
  for (let o = 0; o !== i; ++o)
    e.setTexture2D(t[o] || Ou, r[o]);
}
function B0(s, t, e) {
  const n = this.cache, i = t.length, r = Oo(e, i);
  Xe(n, r) || (s.uniform1iv(this.addr, r), qe(n, r));
  for (let o = 0; o !== i; ++o)
    e.setTexture3D(t[o] || Gu, r[o]);
}
function z0(s, t, e) {
  const n = this.cache, i = t.length, r = Oo(e, i);
  Xe(n, r) || (s.uniform1iv(this.addr, r), qe(n, r));
  for (let o = 0; o !== i; ++o)
    e.setTextureCube(t[o] || Vu, r[o]);
}
function O0(s, t, e) {
  const n = this.cache, i = t.length, r = Oo(e, i);
  Xe(n, r) || (s.uniform1iv(this.addr, r), qe(n, r));
  for (let o = 0; o !== i; ++o)
    e.setTexture2DArray(t[o] || ku, r[o]);
}
function k0(s) {
  switch (s) {
    case 5126:
      return M0;
    // FLOAT
    case 35664:
      return w0;
    // _VEC2
    case 35665:
      return S0;
    // _VEC3
    case 35666:
      return b0;
    // _VEC4
    case 35674:
      return E0;
    // _MAT2
    case 35675:
      return T0;
    // _MAT3
    case 35676:
      return A0;
    // _MAT4
    case 5124:
    case 35670:
      return C0;
    // INT, BOOL
    case 35667:
    case 35671:
      return R0;
    // _VEC2
    case 35668:
    case 35672:
      return P0;
    // _VEC3
    case 35669:
    case 35673:
      return D0;
    // _VEC4
    case 5125:
      return L0;
    // UINT
    case 36294:
      return F0;
    // _VEC2
    case 36295:
      return I0;
    // _VEC3
    case 36296:
      return U0;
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
      return N0;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return B0;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return z0;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return O0;
  }
}
class G0 {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = y0(e.type);
  }
}
class V0 {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = k0(e.type);
  }
}
class H0 {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    const i = this.seq;
    for (let r = 0, o = i.length; r !== o; ++r) {
      const a = i[r];
      a.setValue(t, e[a.id], n);
    }
  }
}
const Za = /(\w+)(\])?(\[|\.)?/g;
function zh(s, t) {
  s.seq.push(t), s.map[t.id] = t;
}
function W0(s, t, e) {
  const n = s.name, i = n.length;
  for (Za.lastIndex = 0; ; ) {
    const r = Za.exec(n), o = Za.lastIndex;
    let a = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === i) {
      zh(e, c === void 0 ? new G0(a, s, t) : new V0(a, s, t));
      break;
    } else {
      let u = e.map[a];
      u === void 0 && (u = new H0(a), zh(e, u)), e = u;
    }
  }
}
class Co {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; ++i) {
      const r = t.getActiveUniform(e, i), o = t.getUniformLocation(e, r.name);
      W0(r, o, this);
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
    for (let r = 0, o = e.length; r !== o; ++r) {
      const a = e[r], l = n[a.id];
      l.needsUpdate !== !1 && a.setValue(t, l.value, i);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let i = 0, r = t.length; i !== r; ++i) {
      const o = t[i];
      o.id in e && n.push(o);
    }
    return n;
  }
}
function Oh(s, t, e) {
  const n = s.createShader(t);
  return s.shaderSource(n, e), s.compileShader(n), n;
}
const X0 = 37297;
let q0 = 0;
function Y0(s, t) {
  const e = s.split(`
`), n = [], i = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let o = i; o < r; o++) {
    const a = o + 1;
    n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
  }
  return n.join(`
`);
}
const kh = /* @__PURE__ */ new ne();
function $0(s) {
  pe._getMatrix(kh, pe.workingColorSpace, s);
  const t = `mat3( ${kh.elements.map((e) => e.toFixed(4))} )`;
  switch (pe.getTransfer(s)) {
    case zo:
      return [t, "LinearTransferOETF"];
    case Se:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", s), [t, "LinearTransferOETF"];
  }
}
function Gh(s, t, e) {
  const n = s.getShaderParameter(t, s.COMPILE_STATUS), i = s.getShaderInfoLog(t).trim();
  if (n && i === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(i);
  if (r) {
    const o = parseInt(r[1]);
    return e.toUpperCase() + `

` + i + `

` + Y0(s.getShaderSource(t), o);
  } else
    return i;
}
function Z0(s, t) {
  const e = $0(t);
  return [
    `vec4 ${s}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function j0(s, t) {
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
const po = /* @__PURE__ */ new b();
function K0() {
  pe.getLuminanceCoefficients(po);
  const s = po.x.toFixed(4), t = po.y.toFixed(4), e = po.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function J0(s) {
  return [
    s.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    s.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(rr).join(`
`);
}
function Q0(s) {
  const t = [];
  for (const e in s) {
    const n = s[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function tg(s, t) {
  const e = {}, n = s.getProgramParameter(t, s.ACTIVE_ATTRIBUTES);
  for (let i = 0; i < n; i++) {
    const r = s.getActiveAttrib(t, i), o = r.name;
    let a = 1;
    r.type === s.FLOAT_MAT2 && (a = 2), r.type === s.FLOAT_MAT3 && (a = 3), r.type === s.FLOAT_MAT4 && (a = 4), e[o] = {
      type: r.type,
      location: s.getAttribLocation(t, o),
      locationSize: a
    };
  }
  return e;
}
function rr(s) {
  return s !== "";
}
function Vh(s, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return s.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Hh(s, t) {
  return s.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const eg = /^[ \t]*#include +<([\w\d./]+)>/gm;
function ll(s) {
  return s.replace(eg, ig);
}
const ng = /* @__PURE__ */ new Map();
function ig(s, t) {
  let e = se[t];
  if (e === void 0) {
    const n = ng.get(t);
    if (n !== void 0)
      e = se[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return ll(e);
}
const sg = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Wh(s) {
  return s.replace(sg, rg);
}
function rg(s, t, e, n) {
  let i = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return i;
}
function Xh(s) {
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
function og(s) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return s.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : s.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : s.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function ag(s) {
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
function lg(s) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (s.envMap)
    switch (s.envMapMode) {
      case 302:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function cg(s) {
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
function hg(s) {
  const t = s.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function ug(s, t, e, n) {
  const i = s.getContext(), r = e.defines;
  let o = e.vertexShader, a = e.fragmentShader;
  const l = og(e), c = ag(e), h = lg(e), u = cg(e), f = hg(e), g = J0(e), _ = Q0(r), m = i.createProgram();
  let p, d, M = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (p = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _
  ].filter(rr).join(`
`), p.length > 0 && (p += `
`), d = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _
  ].filter(rr).join(`
`), d.length > 0 && (d += `
`)) : (p = [
    Xh(e),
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
  ].filter(rr).join(`
`), d = [
    Xh(e),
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
    f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
    f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
    f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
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
    e.toneMapping !== 0 ? se.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? j0("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    se.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    Z0("linearToOutputTexel", e.outputColorSpace),
    K0(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(rr).join(`
`)), o = ll(o), o = Vh(o, e), o = Hh(o, e), a = ll(a), a = Vh(a, e), a = Hh(a, e), o = Wh(o), a = Wh(a), e.isRawShaderMaterial !== !0 && (M = `#version 300 es
`, p = [
    g,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + p, d = [
    "#define varying in",
    e.glslVersion === rh ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === rh ? "" : "#define gl_FragColor pc_fragColor",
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
  const y = M + p + o, x = M + d + a, N = Oh(i, i.VERTEX_SHADER, y), R = Oh(i, i.FRAGMENT_SHADER, x);
  i.attachShader(m, N), i.attachShader(m, R), e.index0AttributeName !== void 0 ? i.bindAttribLocation(m, 0, e.index0AttributeName) : e.morphTargets === !0 && i.bindAttribLocation(m, 0, "position"), i.linkProgram(m);
  function L(P) {
    if (s.debug.checkShaderErrors) {
      const G = i.getProgramInfoLog(m).trim(), z = i.getShaderInfoLog(N).trim(), H = i.getShaderInfoLog(R).trim();
      let K = !0, q = !0;
      if (i.getProgramParameter(m, i.LINK_STATUS) === !1)
        if (K = !1, typeof s.debug.onShaderError == "function")
          s.debug.onShaderError(i, m, N, R);
        else {
          const st = Gh(i, N, "vertex"), Z = Gh(i, R, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(m, i.VALIDATE_STATUS) + `

Material Name: ` + P.name + `
Material Type: ` + P.type + `

Program Info Log: ` + G + `
` + st + `
` + Z
          );
        }
      else G !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", G) : (z === "" || H === "") && (q = !1);
      q && (P.diagnostics = {
        runnable: K,
        programLog: G,
        vertexShader: {
          log: z,
          prefix: p
        },
        fragmentShader: {
          log: H,
          prefix: d
        }
      });
    }
    i.deleteShader(N), i.deleteShader(R), U = new Co(i, m), E = tg(i, m);
  }
  let U;
  this.getUniforms = function() {
    return U === void 0 && L(this), U;
  };
  let E;
  this.getAttributes = function() {
    return E === void 0 && L(this), E;
  };
  let S = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return S === !1 && (S = i.getProgramParameter(m, X0)), S;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(m), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = q0++, this.cacheKey = t, this.usedTimes = 1, this.program = m, this.vertexShader = N, this.fragmentShader = R, this;
}
let dg = 0;
class fg {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, n = t.fragmentShader, i = this._getShaderStage(e), r = this._getShaderStage(n), o = this._getShaderCacheForMaterial(t);
    return o.has(i) === !1 && (o.add(i), i.usedTimes++), o.has(r) === !1 && (o.add(r), r.usedTimes++), this;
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
    return n === void 0 && (n = new pg(t), e.set(t, n)), n;
  }
}
class pg {
  constructor(t) {
    this.id = dg++, this.code = t, this.usedTimes = 0;
  }
}
function mg(s, t, e, n, i, r, o) {
  const a = new Pu(), l = new fg(), c = /* @__PURE__ */ new Set(), h = [], u = i.logarithmicDepthBuffer, f = i.vertexTextures;
  let g = i.precision;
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
  function m(E) {
    return c.add(E), E === 0 ? "uv" : `uv${E}`;
  }
  function p(E, S, P, G, z) {
    const H = G.fog, K = z.geometry, q = E.isMeshStandardMaterial ? G.environment : null, st = (E.isMeshStandardMaterial ? e : t).get(E.envMap || q), Z = st && st.mapping === 306 ? st.image.height : null, ct = _[E.type];
    E.precision !== null && (g = i.getMaxPrecision(E.precision), g !== E.precision && console.warn("THREE.WebGLProgram.getParameters:", E.precision, "not supported, using", g, "instead."));
    const gt = K.morphAttributes.position || K.morphAttributes.normal || K.morphAttributes.color, Ct = gt !== void 0 ? gt.length : 0;
    let qt = 0;
    K.morphAttributes.position !== void 0 && (qt = 1), K.morphAttributes.normal !== void 0 && (qt = 2), K.morphAttributes.color !== void 0 && (qt = 3);
    let re, nt, ft, Lt;
    if (ct) {
      const de = In[ct];
      re = de.vertexShader, nt = de.fragmentShader;
    } else
      re = E.vertexShader, nt = E.fragmentShader, l.update(E), ft = l.getVertexShaderID(E), Lt = l.getFragmentShaderID(E);
    const vt = s.getRenderTarget(), pt = s.state.buffers.depth.getReversed(), Wt = z.isInstancedMesh === !0, Vt = z.isBatchedMesh === !0, ee = !!E.map, rt = !!E.matcap, at = !!st, D = !!E.aoMap, St = !!E.lightMap, tt = !!E.bumpMap, Mt = !!E.normalMap, ht = !!E.displacementMap, Ft = !!E.emissiveMap, Pt = !!E.metalnessMap, C = !!E.roughnessMap, w = E.anisotropy > 0, W = E.clearcoat > 0, et = E.dispersion > 0, lt = E.iridescence > 0, Q = E.sheen > 0, Bt = E.transmission > 0, wt = w && !!E.anisotropyMap, Dt = W && !!E.clearcoatMap, oe = W && !!E.clearcoatNormalMap, ut = W && !!E.clearcoatRoughnessMap, Ut = lt && !!E.iridescenceMap, Yt = lt && !!E.iridescenceThicknessMap, Zt = Q && !!E.sheenColorMap, It = Q && !!E.sheenRoughnessMap, Kt = !!E.specularMap, jt = !!E.specularColorMap, _e = !!E.specularIntensityMap, B = Bt && !!E.transmissionMap, bt = Bt && !!E.thicknessMap, J = !!E.gradientMap, ot = !!E.alphaMap, Rt = E.alphaTest > 0, At = !!E.alphaHash, Jt = !!E.extensions;
    let De = 0;
    E.toneMapped && (vt === null || vt.isXRRenderTarget === !0) && (De = s.toneMapping);
    const Fe = {
      shaderID: ct,
      shaderType: E.type,
      shaderName: E.name,
      vertexShader: re,
      fragmentShader: nt,
      defines: E.defines,
      customVertexShaderID: ft,
      customFragmentShaderID: Lt,
      isRawShaderMaterial: E.isRawShaderMaterial === !0,
      glslVersion: E.glslVersion,
      precision: g,
      batching: Vt,
      batchingColor: Vt && z._colorsTexture !== null,
      instancing: Wt,
      instancingColor: Wt && z.instanceColor !== null,
      instancingMorph: Wt && z.morphTexture !== null,
      supportsVertexTextures: f,
      outputColorSpace: vt === null ? s.outputColorSpace : vt.isXRRenderTarget === !0 ? vt.texture.colorSpace : Ts,
      alphaToCoverage: !!E.alphaToCoverage,
      map: ee,
      matcap: rt,
      envMap: at,
      envMapMode: at && st.mapping,
      envMapCubeUVHeight: Z,
      aoMap: D,
      lightMap: St,
      bumpMap: tt,
      normalMap: Mt,
      displacementMap: f && ht,
      emissiveMap: Ft,
      normalMapObjectSpace: Mt && E.normalMapType === 1,
      normalMapTangentSpace: Mt && E.normalMapType === 0,
      metalnessMap: Pt,
      roughnessMap: C,
      anisotropy: w,
      anisotropyMap: wt,
      clearcoat: W,
      clearcoatMap: Dt,
      clearcoatNormalMap: oe,
      clearcoatRoughnessMap: ut,
      dispersion: et,
      iridescence: lt,
      iridescenceMap: Ut,
      iridescenceThicknessMap: Yt,
      sheen: Q,
      sheenColorMap: Zt,
      sheenRoughnessMap: It,
      specularMap: Kt,
      specularColorMap: jt,
      specularIntensityMap: _e,
      transmission: Bt,
      transmissionMap: B,
      thicknessMap: bt,
      gradientMap: J,
      opaque: E.transparent === !1 && E.blending === 1 && E.alphaToCoverage === !1,
      alphaMap: ot,
      alphaTest: Rt,
      alphaHash: At,
      combine: E.combine,
      //
      mapUv: ee && m(E.map.channel),
      aoMapUv: D && m(E.aoMap.channel),
      lightMapUv: St && m(E.lightMap.channel),
      bumpMapUv: tt && m(E.bumpMap.channel),
      normalMapUv: Mt && m(E.normalMap.channel),
      displacementMapUv: ht && m(E.displacementMap.channel),
      emissiveMapUv: Ft && m(E.emissiveMap.channel),
      metalnessMapUv: Pt && m(E.metalnessMap.channel),
      roughnessMapUv: C && m(E.roughnessMap.channel),
      anisotropyMapUv: wt && m(E.anisotropyMap.channel),
      clearcoatMapUv: Dt && m(E.clearcoatMap.channel),
      clearcoatNormalMapUv: oe && m(E.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: ut && m(E.clearcoatRoughnessMap.channel),
      iridescenceMapUv: Ut && m(E.iridescenceMap.channel),
      iridescenceThicknessMapUv: Yt && m(E.iridescenceThicknessMap.channel),
      sheenColorMapUv: Zt && m(E.sheenColorMap.channel),
      sheenRoughnessMapUv: It && m(E.sheenRoughnessMap.channel),
      specularMapUv: Kt && m(E.specularMap.channel),
      specularColorMapUv: jt && m(E.specularColorMap.channel),
      specularIntensityMapUv: _e && m(E.specularIntensityMap.channel),
      transmissionMapUv: B && m(E.transmissionMap.channel),
      thicknessMapUv: bt && m(E.thicknessMap.channel),
      alphaMapUv: ot && m(E.alphaMap.channel),
      //
      vertexTangents: !!K.attributes.tangent && (Mt || w),
      vertexColors: E.vertexColors,
      vertexAlphas: E.vertexColors === !0 && !!K.attributes.color && K.attributes.color.itemSize === 4,
      pointsUvs: z.isPoints === !0 && !!K.attributes.uv && (ee || ot),
      fog: !!H,
      useFog: E.fog === !0,
      fogExp2: !!H && H.isFogExp2,
      flatShading: E.flatShading === !0,
      sizeAttenuation: E.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: pt,
      skinning: z.isSkinnedMesh === !0,
      morphTargets: K.morphAttributes.position !== void 0,
      morphNormals: K.morphAttributes.normal !== void 0,
      morphColors: K.morphAttributes.color !== void 0,
      morphTargetsCount: Ct,
      morphTextureStride: qt,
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
      dithering: E.dithering,
      shadowMapEnabled: s.shadowMap.enabled && P.length > 0,
      shadowMapType: s.shadowMap.type,
      toneMapping: De,
      decodeVideoTexture: ee && E.map.isVideoTexture === !0 && pe.getTransfer(E.map.colorSpace) === Se,
      decodeVideoTextureEmissive: Ft && E.emissiveMap.isVideoTexture === !0 && pe.getTransfer(E.emissiveMap.colorSpace) === Se,
      premultipliedAlpha: E.premultipliedAlpha,
      doubleSided: E.side === 2,
      flipSided: E.side === 1,
      useDepthPacking: E.depthPacking >= 0,
      depthPacking: E.depthPacking || 0,
      index0AttributeName: E.index0AttributeName,
      extensionClipCullDistance: Jt && E.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Jt && E.extensions.multiDraw === !0 || Vt) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: E.customProgramCacheKey()
    };
    return Fe.vertexUv1s = c.has(1), Fe.vertexUv2s = c.has(2), Fe.vertexUv3s = c.has(3), c.clear(), Fe;
  }
  function d(E) {
    const S = [];
    if (E.shaderID ? S.push(E.shaderID) : (S.push(E.customVertexShaderID), S.push(E.customFragmentShaderID)), E.defines !== void 0)
      for (const P in E.defines)
        S.push(P), S.push(E.defines[P]);
    return E.isRawShaderMaterial === !1 && (M(S, E), y(S, E), S.push(s.outputColorSpace)), S.push(E.customProgramCacheKey), S.join();
  }
  function M(E, S) {
    E.push(S.precision), E.push(S.outputColorSpace), E.push(S.envMapMode), E.push(S.envMapCubeUVHeight), E.push(S.mapUv), E.push(S.alphaMapUv), E.push(S.lightMapUv), E.push(S.aoMapUv), E.push(S.bumpMapUv), E.push(S.normalMapUv), E.push(S.displacementMapUv), E.push(S.emissiveMapUv), E.push(S.metalnessMapUv), E.push(S.roughnessMapUv), E.push(S.anisotropyMapUv), E.push(S.clearcoatMapUv), E.push(S.clearcoatNormalMapUv), E.push(S.clearcoatRoughnessMapUv), E.push(S.iridescenceMapUv), E.push(S.iridescenceThicknessMapUv), E.push(S.sheenColorMapUv), E.push(S.sheenRoughnessMapUv), E.push(S.specularMapUv), E.push(S.specularColorMapUv), E.push(S.specularIntensityMapUv), E.push(S.transmissionMapUv), E.push(S.thicknessMapUv), E.push(S.combine), E.push(S.fogExp2), E.push(S.sizeAttenuation), E.push(S.morphTargetsCount), E.push(S.morphAttributeCount), E.push(S.numDirLights), E.push(S.numPointLights), E.push(S.numSpotLights), E.push(S.numSpotLightMaps), E.push(S.numHemiLights), E.push(S.numRectAreaLights), E.push(S.numDirLightShadows), E.push(S.numPointLightShadows), E.push(S.numSpotLightShadows), E.push(S.numSpotLightShadowsWithMaps), E.push(S.numLightProbes), E.push(S.shadowMapType), E.push(S.toneMapping), E.push(S.numClippingPlanes), E.push(S.numClipIntersection), E.push(S.depthPacking);
  }
  function y(E, S) {
    a.disableAll(), S.supportsVertexTextures && a.enable(0), S.instancing && a.enable(1), S.instancingColor && a.enable(2), S.instancingMorph && a.enable(3), S.matcap && a.enable(4), S.envMap && a.enable(5), S.normalMapObjectSpace && a.enable(6), S.normalMapTangentSpace && a.enable(7), S.clearcoat && a.enable(8), S.iridescence && a.enable(9), S.alphaTest && a.enable(10), S.vertexColors && a.enable(11), S.vertexAlphas && a.enable(12), S.vertexUv1s && a.enable(13), S.vertexUv2s && a.enable(14), S.vertexUv3s && a.enable(15), S.vertexTangents && a.enable(16), S.anisotropy && a.enable(17), S.alphaHash && a.enable(18), S.batching && a.enable(19), S.dispersion && a.enable(20), S.batchingColor && a.enable(21), E.push(a.mask), a.disableAll(), S.fog && a.enable(0), S.useFog && a.enable(1), S.flatShading && a.enable(2), S.logarithmicDepthBuffer && a.enable(3), S.reverseDepthBuffer && a.enable(4), S.skinning && a.enable(5), S.morphTargets && a.enable(6), S.morphNormals && a.enable(7), S.morphColors && a.enable(8), S.premultipliedAlpha && a.enable(9), S.shadowMapEnabled && a.enable(10), S.doubleSided && a.enable(11), S.flipSided && a.enable(12), S.useDepthPacking && a.enable(13), S.dithering && a.enable(14), S.transmission && a.enable(15), S.sheen && a.enable(16), S.opaque && a.enable(17), S.pointsUvs && a.enable(18), S.decodeVideoTexture && a.enable(19), S.decodeVideoTextureEmissive && a.enable(20), S.alphaToCoverage && a.enable(21), E.push(a.mask);
  }
  function x(E) {
    const S = _[E.type];
    let P;
    if (S) {
      const G = In[S];
      P = Lo.clone(G.uniforms);
    } else
      P = E.uniforms;
    return P;
  }
  function N(E, S) {
    let P;
    for (let G = 0, z = h.length; G < z; G++) {
      const H = h[G];
      if (H.cacheKey === S) {
        P = H, ++P.usedTimes;
        break;
      }
    }
    return P === void 0 && (P = new ug(s, S, E, r), h.push(P)), P;
  }
  function R(E) {
    if (--E.usedTimes === 0) {
      const S = h.indexOf(E);
      h[S] = h[h.length - 1], h.pop(), E.destroy();
    }
  }
  function L(E) {
    l.remove(E);
  }
  function U() {
    l.dispose();
  }
  return {
    getParameters: p,
    getProgramCacheKey: d,
    getUniforms: x,
    acquireProgram: N,
    releaseProgram: R,
    releaseShaderCache: L,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: U
  };
}
function gg() {
  let s = /* @__PURE__ */ new WeakMap();
  function t(o) {
    return s.has(o);
  }
  function e(o) {
    let a = s.get(o);
    return a === void 0 && (a = {}, s.set(o, a)), a;
  }
  function n(o) {
    s.delete(o);
  }
  function i(o, a, l) {
    s.get(o)[a] = l;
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
function vg(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.material.id !== t.material.id ? s.material.id - t.material.id : s.z !== t.z ? s.z - t.z : s.id - t.id;
}
function qh(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.z !== t.z ? t.z - s.z : s.id - t.id;
}
function Yh() {
  const s = [];
  let t = 0;
  const e = [], n = [], i = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, i.length = 0;
  }
  function o(u, f, g, _, m, p) {
    let d = s[t];
    return d === void 0 ? (d = {
      id: u.id,
      object: u,
      geometry: f,
      material: g,
      groupOrder: _,
      renderOrder: u.renderOrder,
      z: m,
      group: p
    }, s[t] = d) : (d.id = u.id, d.object = u, d.geometry = f, d.material = g, d.groupOrder = _, d.renderOrder = u.renderOrder, d.z = m, d.group = p), t++, d;
  }
  function a(u, f, g, _, m, p) {
    const d = o(u, f, g, _, m, p);
    g.transmission > 0 ? n.push(d) : g.transparent === !0 ? i.push(d) : e.push(d);
  }
  function l(u, f, g, _, m, p) {
    const d = o(u, f, g, _, m, p);
    g.transmission > 0 ? n.unshift(d) : g.transparent === !0 ? i.unshift(d) : e.unshift(d);
  }
  function c(u, f) {
    e.length > 1 && e.sort(u || vg), n.length > 1 && n.sort(f || qh), i.length > 1 && i.sort(f || qh);
  }
  function h() {
    for (let u = t, f = s.length; u < f; u++) {
      const g = s[u];
      if (g.id === null) break;
      g.id = null, g.object = null, g.geometry = null, g.material = null, g.group = null;
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: i,
    init: r,
    push: a,
    unshift: l,
    finish: h,
    sort: c
  };
}
function _g() {
  let s = /* @__PURE__ */ new WeakMap();
  function t(n, i) {
    const r = s.get(n);
    let o;
    return r === void 0 ? (o = new Yh(), s.set(n, [o])) : i >= r.length ? (o = new Yh(), r.push(o)) : o = r[i], o;
  }
  function e() {
    s = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function xg() {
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
            color: new dt()
          };
          break;
        case "SpotLight":
          e = {
            position: new b(),
            direction: new b(),
            color: new dt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new b(),
            color: new dt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new b(),
            skyColor: new dt(),
            groundColor: new dt()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new dt(),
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
function yg() {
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
            shadowMapSize: new it()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new it()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new it(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return s[t.id] = e, e;
    }
  };
}
let Mg = 0;
function wg(s, t) {
  return (t.castShadow ? 2 : 0) - (s.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (s.map ? 1 : 0);
}
function Sg(s) {
  const t = new xg(), e = yg(), n = {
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
  const i = new b(), r = new ve(), o = new ve();
  function a(c) {
    let h = 0, u = 0, f = 0;
    for (let E = 0; E < 9; E++) n.probe[E].set(0, 0, 0);
    let g = 0, _ = 0, m = 0, p = 0, d = 0, M = 0, y = 0, x = 0, N = 0, R = 0, L = 0;
    c.sort(wg);
    for (let E = 0, S = c.length; E < S; E++) {
      const P = c[E], G = P.color, z = P.intensity, H = P.distance, K = P.shadow && P.shadow.map ? P.shadow.map.texture : null;
      if (P.isAmbientLight)
        h += G.r * z, u += G.g * z, f += G.b * z;
      else if (P.isLightProbe) {
        for (let q = 0; q < 9; q++)
          n.probe[q].addScaledVector(P.sh.coefficients[q], z);
        L++;
      } else if (P.isDirectionalLight) {
        const q = t.get(P);
        if (q.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) {
          const st = P.shadow, Z = e.get(P);
          Z.shadowIntensity = st.intensity, Z.shadowBias = st.bias, Z.shadowNormalBias = st.normalBias, Z.shadowRadius = st.radius, Z.shadowMapSize = st.mapSize, n.directionalShadow[g] = Z, n.directionalShadowMap[g] = K, n.directionalShadowMatrix[g] = P.shadow.matrix, M++;
        }
        n.directional[g] = q, g++;
      } else if (P.isSpotLight) {
        const q = t.get(P);
        q.position.setFromMatrixPosition(P.matrixWorld), q.color.copy(G).multiplyScalar(z), q.distance = H, q.coneCos = Math.cos(P.angle), q.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)), q.decay = P.decay, n.spot[m] = q;
        const st = P.shadow;
        if (P.map && (n.spotLightMap[N] = P.map, N++, st.updateMatrices(P), P.castShadow && R++), n.spotLightMatrix[m] = st.matrix, P.castShadow) {
          const Z = e.get(P);
          Z.shadowIntensity = st.intensity, Z.shadowBias = st.bias, Z.shadowNormalBias = st.normalBias, Z.shadowRadius = st.radius, Z.shadowMapSize = st.mapSize, n.spotShadow[m] = Z, n.spotShadowMap[m] = K, x++;
        }
        m++;
      } else if (P.isRectAreaLight) {
        const q = t.get(P);
        q.color.copy(G).multiplyScalar(z), q.halfWidth.set(P.width * 0.5, 0, 0), q.halfHeight.set(0, P.height * 0.5, 0), n.rectArea[p] = q, p++;
      } else if (P.isPointLight) {
        const q = t.get(P);
        if (q.color.copy(P.color).multiplyScalar(P.intensity), q.distance = P.distance, q.decay = P.decay, P.castShadow) {
          const st = P.shadow, Z = e.get(P);
          Z.shadowIntensity = st.intensity, Z.shadowBias = st.bias, Z.shadowNormalBias = st.normalBias, Z.shadowRadius = st.radius, Z.shadowMapSize = st.mapSize, Z.shadowCameraNear = st.camera.near, Z.shadowCameraFar = st.camera.far, n.pointShadow[_] = Z, n.pointShadowMap[_] = K, n.pointShadowMatrix[_] = P.shadow.matrix, y++;
        }
        n.point[_] = q, _++;
      } else if (P.isHemisphereLight) {
        const q = t.get(P);
        q.skyColor.copy(P.color).multiplyScalar(z), q.groundColor.copy(P.groundColor).multiplyScalar(z), n.hemi[d] = q, d++;
      }
    }
    p > 0 && (s.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = Tt.LTC_FLOAT_1, n.rectAreaLTC2 = Tt.LTC_FLOAT_2) : (n.rectAreaLTC1 = Tt.LTC_HALF_1, n.rectAreaLTC2 = Tt.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = f;
    const U = n.hash;
    (U.directionalLength !== g || U.pointLength !== _ || U.spotLength !== m || U.rectAreaLength !== p || U.hemiLength !== d || U.numDirectionalShadows !== M || U.numPointShadows !== y || U.numSpotShadows !== x || U.numSpotMaps !== N || U.numLightProbes !== L) && (n.directional.length = g, n.spot.length = m, n.rectArea.length = p, n.point.length = _, n.hemi.length = d, n.directionalShadow.length = M, n.directionalShadowMap.length = M, n.pointShadow.length = y, n.pointShadowMap.length = y, n.spotShadow.length = x, n.spotShadowMap.length = x, n.directionalShadowMatrix.length = M, n.pointShadowMatrix.length = y, n.spotLightMatrix.length = x + N - R, n.spotLightMap.length = N, n.numSpotLightShadowsWithMaps = R, n.numLightProbes = L, U.directionalLength = g, U.pointLength = _, U.spotLength = m, U.rectAreaLength = p, U.hemiLength = d, U.numDirectionalShadows = M, U.numPointShadows = y, U.numSpotShadows = x, U.numSpotMaps = N, U.numLightProbes = L, n.version = Mg++);
  }
  function l(c, h) {
    let u = 0, f = 0, g = 0, _ = 0, m = 0;
    const p = h.matrixWorldInverse;
    for (let d = 0, M = c.length; d < M; d++) {
      const y = c[d];
      if (y.isDirectionalLight) {
        const x = n.directional[u];
        x.direction.setFromMatrixPosition(y.matrixWorld), i.setFromMatrixPosition(y.target.matrixWorld), x.direction.sub(i), x.direction.transformDirection(p), u++;
      } else if (y.isSpotLight) {
        const x = n.spot[g];
        x.position.setFromMatrixPosition(y.matrixWorld), x.position.applyMatrix4(p), x.direction.setFromMatrixPosition(y.matrixWorld), i.setFromMatrixPosition(y.target.matrixWorld), x.direction.sub(i), x.direction.transformDirection(p), g++;
      } else if (y.isRectAreaLight) {
        const x = n.rectArea[_];
        x.position.setFromMatrixPosition(y.matrixWorld), x.position.applyMatrix4(p), o.identity(), r.copy(y.matrixWorld), r.premultiply(p), o.extractRotation(r), x.halfWidth.set(y.width * 0.5, 0, 0), x.halfHeight.set(0, y.height * 0.5, 0), x.halfWidth.applyMatrix4(o), x.halfHeight.applyMatrix4(o), _++;
      } else if (y.isPointLight) {
        const x = n.point[f];
        x.position.setFromMatrixPosition(y.matrixWorld), x.position.applyMatrix4(p), f++;
      } else if (y.isHemisphereLight) {
        const x = n.hemi[m];
        x.direction.setFromMatrixPosition(y.matrixWorld), x.direction.transformDirection(p), m++;
      }
    }
  }
  return {
    setup: a,
    setupView: l,
    state: n
  };
}
function $h(s) {
  const t = new Sg(s), e = [], n = [];
  function i(h) {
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
    init: i,
    state: c,
    setupLights: a,
    setupLightsView: l,
    pushLight: r,
    pushShadow: o
  };
}
function bg(s) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(i, r = 0) {
    const o = t.get(i);
    let a;
    return o === void 0 ? (a = new $h(s), t.set(i, [a])) : r >= o.length ? (a = new $h(s), o.push(a)) : a = o[r], a;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
class Eg extends gi {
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
class Tg extends gi {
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
const Ag = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Cg = `uniform sampler2D shadow_pass;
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
function Rg(s, t, e) {
  let n = new gl();
  const i = new it(), r = new it(), o = new me(), a = new Eg({ depthPacking: 3201 }), l = new Tg(), c = {}, h = e.maxTextureSize, u = { 0: 1, 1: 0, 2: 2 }, f = new Pe({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new it() },
      radius: { value: 4 }
    },
    vertexShader: Ag,
    fragmentShader: Cg
  }), g = f.clone();
  g.defines.HORIZONTAL_PASS = 1;
  const _ = new ge();
  _.setAttribute(
    "position",
    new Ce(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const m = new I(_, f), p = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let d = this.type;
  this.render = function(R, L, U) {
    if (p.enabled === !1 || p.autoUpdate === !1 && p.needsUpdate === !1 || R.length === 0) return;
    const E = s.getRenderTarget(), S = s.getActiveCubeFace(), P = s.getActiveMipmapLevel(), G = s.state;
    G.setBlending(0), G.buffers.color.setClear(1, 1, 1, 1), G.buffers.depth.setTest(!0), G.setScissorTest(!1);
    const z = d !== 3 && this.type === 3, H = d === 3 && this.type !== 3;
    for (let K = 0, q = R.length; K < q; K++) {
      const st = R[K], Z = st.shadow;
      if (Z === void 0) {
        console.warn("THREE.WebGLShadowMap:", st, "has no shadow.");
        continue;
      }
      if (Z.autoUpdate === !1 && Z.needsUpdate === !1) continue;
      i.copy(Z.mapSize);
      const ct = Z.getFrameExtents();
      if (i.multiply(ct), r.copy(Z.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / ct.x), i.x = r.x * ct.x, Z.mapSize.x = r.x), i.y > h && (r.y = Math.floor(h / ct.y), i.y = r.y * ct.y, Z.mapSize.y = r.y)), Z.map === null || z === !0 || H === !0) {
        const Ct = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        Z.map !== null && Z.map.dispose(), Z.map = new bn(i.x, i.y, Ct), Z.map.texture.name = st.name + ".shadowMap", Z.camera.updateProjectionMatrix();
      }
      s.setRenderTarget(Z.map), s.clear();
      const gt = Z.getViewportCount();
      for (let Ct = 0; Ct < gt; Ct++) {
        const qt = Z.getViewport(Ct);
        o.set(
          r.x * qt.x,
          r.y * qt.y,
          r.x * qt.z,
          r.y * qt.w
        ), G.viewport(o), Z.updateMatrices(st, Ct), n = Z.getFrustum(), x(L, U, Z.camera, st, this.type);
      }
      Z.isPointLightShadow !== !0 && this.type === 3 && M(Z, U), Z.needsUpdate = !1;
    }
    d = this.type, p.needsUpdate = !1, s.setRenderTarget(E, S, P);
  };
  function M(R, L) {
    const U = t.update(m);
    f.defines.VSM_SAMPLES !== R.blurSamples && (f.defines.VSM_SAMPLES = R.blurSamples, g.defines.VSM_SAMPLES = R.blurSamples, f.needsUpdate = !0, g.needsUpdate = !0), R.mapPass === null && (R.mapPass = new bn(i.x, i.y)), f.uniforms.shadow_pass.value = R.map.texture, f.uniforms.resolution.value = R.mapSize, f.uniforms.radius.value = R.radius, s.setRenderTarget(R.mapPass), s.clear(), s.renderBufferDirect(L, null, U, f, m, null), g.uniforms.shadow_pass.value = R.mapPass.texture, g.uniforms.resolution.value = R.mapSize, g.uniforms.radius.value = R.radius, s.setRenderTarget(R.map), s.clear(), s.renderBufferDirect(L, null, U, g, m, null);
  }
  function y(R, L, U, E) {
    let S = null;
    const P = U.isPointLight === !0 ? R.customDistanceMaterial : R.customDepthMaterial;
    if (P !== void 0)
      S = P;
    else if (S = U.isPointLight === !0 ? l : a, s.localClippingEnabled && L.clipShadows === !0 && Array.isArray(L.clippingPlanes) && L.clippingPlanes.length !== 0 || L.displacementMap && L.displacementScale !== 0 || L.alphaMap && L.alphaTest > 0 || L.map && L.alphaTest > 0) {
      const G = S.uuid, z = L.uuid;
      let H = c[G];
      H === void 0 && (H = {}, c[G] = H);
      let K = H[z];
      K === void 0 && (K = S.clone(), H[z] = K, L.addEventListener("dispose", N)), S = K;
    }
    if (S.visible = L.visible, S.wireframe = L.wireframe, E === 3 ? S.side = L.shadowSide !== null ? L.shadowSide : L.side : S.side = L.shadowSide !== null ? L.shadowSide : u[L.side], S.alphaMap = L.alphaMap, S.alphaTest = L.alphaTest, S.map = L.map, S.clipShadows = L.clipShadows, S.clippingPlanes = L.clippingPlanes, S.clipIntersection = L.clipIntersection, S.displacementMap = L.displacementMap, S.displacementScale = L.displacementScale, S.displacementBias = L.displacementBias, S.wireframeLinewidth = L.wireframeLinewidth, S.linewidth = L.linewidth, U.isPointLight === !0 && S.isMeshDistanceMaterial === !0) {
      const G = s.properties.get(S);
      G.light = U;
    }
    return S;
  }
  function x(R, L, U, E, S) {
    if (R.visible === !1) return;
    if (R.layers.test(L.layers) && (R.isMesh || R.isLine || R.isPoints) && (R.castShadow || R.receiveShadow && S === 3) && (!R.frustumCulled || n.intersectsObject(R))) {
      R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse, R.matrixWorld);
      const z = t.update(R), H = R.material;
      if (Array.isArray(H)) {
        const K = z.groups;
        for (let q = 0, st = K.length; q < st; q++) {
          const Z = K[q], ct = H[Z.materialIndex];
          if (ct && ct.visible) {
            const gt = y(R, ct, E, S);
            R.onBeforeShadow(s, R, L, U, z, gt, Z), s.renderBufferDirect(U, null, z, gt, R, Z), R.onAfterShadow(s, R, L, U, z, gt, Z);
          }
        }
      } else if (H.visible) {
        const K = y(R, H, E, S);
        R.onBeforeShadow(s, R, L, U, z, K, null), s.renderBufferDirect(U, null, z, K, R, null), R.onAfterShadow(s, R, L, U, z, K, null);
      }
    }
    const G = R.children;
    for (let z = 0, H = G.length; z < H; z++)
      x(G[z], L, U, E, S);
  }
  function N(R) {
    R.target.removeEventListener("dispose", N);
    for (const U in c) {
      const E = c[U], S = R.target.uuid;
      S in E && (E[S].dispose(), delete E[S]);
    }
  }
}
const Pg = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function Dg(s, t) {
  function e() {
    let B = !1;
    const bt = new me();
    let J = null;
    const ot = new me(0, 0, 0, 0);
    return {
      setMask: function(Rt) {
        J !== Rt && !B && (s.colorMask(Rt, Rt, Rt, Rt), J = Rt);
      },
      setLocked: function(Rt) {
        B = Rt;
      },
      setClear: function(Rt, At, Jt, De, Fe) {
        Fe === !0 && (Rt *= De, At *= De, Jt *= De), bt.set(Rt, At, Jt, De), ot.equals(bt) === !1 && (s.clearColor(Rt, At, Jt, De), ot.copy(bt));
      },
      reset: function() {
        B = !1, J = null, ot.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let B = !1, bt = !1, J = null, ot = null, Rt = null;
    return {
      setReversed: function(At) {
        if (bt !== At) {
          const Jt = t.get("EXT_clip_control");
          bt ? Jt.clipControlEXT(Jt.LOWER_LEFT_EXT, Jt.ZERO_TO_ONE_EXT) : Jt.clipControlEXT(Jt.LOWER_LEFT_EXT, Jt.NEGATIVE_ONE_TO_ONE_EXT);
          const De = Rt;
          Rt = null, this.setClear(De);
        }
        bt = At;
      },
      getReversed: function() {
        return bt;
      },
      setTest: function(At) {
        At ? vt(s.DEPTH_TEST) : pt(s.DEPTH_TEST);
      },
      setMask: function(At) {
        J !== At && !B && (s.depthMask(At), J = At);
      },
      setFunc: function(At) {
        if (bt && (At = Pg[At]), ot !== At) {
          switch (At) {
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
          ot = At;
        }
      },
      setLocked: function(At) {
        B = At;
      },
      setClear: function(At) {
        Rt !== At && (bt && (At = 1 - At), s.clearDepth(At), Rt = At);
      },
      reset: function() {
        B = !1, J = null, ot = null, Rt = null, bt = !1;
      }
    };
  }
  function i() {
    let B = !1, bt = null, J = null, ot = null, Rt = null, At = null, Jt = null, De = null, Fe = null;
    return {
      setTest: function(de) {
        B || (de ? vt(s.STENCIL_TEST) : pt(s.STENCIL_TEST));
      },
      setMask: function(de) {
        bt !== de && !B && (s.stencilMask(de), bt = de);
      },
      setFunc: function(de, un, fn) {
        (J !== de || ot !== un || Rt !== fn) && (s.stencilFunc(de, un, fn), J = de, ot = un, Rt = fn);
      },
      setOp: function(de, un, fn) {
        (At !== de || Jt !== un || De !== fn) && (s.stencilOp(de, un, fn), At = de, Jt = un, De = fn);
      },
      setLocked: function(de) {
        B = de;
      },
      setClear: function(de) {
        Fe !== de && (s.clearStencil(de), Fe = de);
      },
      reset: function() {
        B = !1, bt = null, J = null, ot = null, Rt = null, At = null, Jt = null, De = null, Fe = null;
      }
    };
  }
  const r = new e(), o = new n(), a = new i(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), g = [], _ = null, m = !1, p = null, d = null, M = null, y = null, x = null, N = null, R = null, L = new dt(0, 0, 0), U = 0, E = !1, S = null, P = null, G = null, z = null, H = null;
  const K = s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let q = !1, st = 0;
  const Z = s.getParameter(s.VERSION);
  Z.indexOf("WebGL") !== -1 ? (st = parseFloat(/^WebGL (\d)/.exec(Z)[1]), q = st >= 1) : Z.indexOf("OpenGL ES") !== -1 && (st = parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]), q = st >= 2);
  let ct = null, gt = {};
  const Ct = s.getParameter(s.SCISSOR_BOX), qt = s.getParameter(s.VIEWPORT), re = new me().fromArray(Ct), nt = new me().fromArray(qt);
  function ft(B, bt, J, ot) {
    const Rt = new Uint8Array(4), At = s.createTexture();
    s.bindTexture(B, At), s.texParameteri(B, s.TEXTURE_MIN_FILTER, s.NEAREST), s.texParameteri(B, s.TEXTURE_MAG_FILTER, s.NEAREST);
    for (let Jt = 0; Jt < J; Jt++)
      B === s.TEXTURE_3D || B === s.TEXTURE_2D_ARRAY ? s.texImage3D(bt, 0, s.RGBA, 1, 1, ot, 0, s.RGBA, s.UNSIGNED_BYTE, Rt) : s.texImage2D(bt + Jt, 0, s.RGBA, 1, 1, 0, s.RGBA, s.UNSIGNED_BYTE, Rt);
    return At;
  }
  const Lt = {};
  Lt[s.TEXTURE_2D] = ft(s.TEXTURE_2D, s.TEXTURE_2D, 1), Lt[s.TEXTURE_CUBE_MAP] = ft(s.TEXTURE_CUBE_MAP, s.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Lt[s.TEXTURE_2D_ARRAY] = ft(s.TEXTURE_2D_ARRAY, s.TEXTURE_2D_ARRAY, 1, 1), Lt[s.TEXTURE_3D] = ft(s.TEXTURE_3D, s.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), vt(s.DEPTH_TEST), o.setFunc(3), tt(!1), Mt(1), vt(s.CULL_FACE), D(0);
  function vt(B) {
    h[B] !== !0 && (s.enable(B), h[B] = !0);
  }
  function pt(B) {
    h[B] !== !1 && (s.disable(B), h[B] = !1);
  }
  function Wt(B, bt) {
    return u[B] !== bt ? (s.bindFramebuffer(B, bt), u[B] = bt, B === s.DRAW_FRAMEBUFFER && (u[s.FRAMEBUFFER] = bt), B === s.FRAMEBUFFER && (u[s.DRAW_FRAMEBUFFER] = bt), !0) : !1;
  }
  function Vt(B, bt) {
    let J = g, ot = !1;
    if (B) {
      J = f.get(bt), J === void 0 && (J = [], f.set(bt, J));
      const Rt = B.textures;
      if (J.length !== Rt.length || J[0] !== s.COLOR_ATTACHMENT0) {
        for (let At = 0, Jt = Rt.length; At < Jt; At++)
          J[At] = s.COLOR_ATTACHMENT0 + At;
        J.length = Rt.length, ot = !0;
      }
    } else
      J[0] !== s.BACK && (J[0] = s.BACK, ot = !0);
    ot && s.drawBuffers(J);
  }
  function ee(B) {
    return _ !== B ? (s.useProgram(B), _ = B, !0) : !1;
  }
  const rt = {
    100: s.FUNC_ADD,
    101: s.FUNC_SUBTRACT,
    102: s.FUNC_REVERSE_SUBTRACT
  };
  rt[103] = s.MIN, rt[104] = s.MAX;
  const at = {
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
  function D(B, bt, J, ot, Rt, At, Jt, De, Fe, de) {
    if (B === 0) {
      m === !0 && (pt(s.BLEND), m = !1);
      return;
    }
    if (m === !1 && (vt(s.BLEND), m = !0), B !== 5) {
      if (B !== p || de !== E) {
        if ((d !== 100 || x !== 100) && (s.blendEquation(s.FUNC_ADD), d = 100, x = 100), de)
          switch (B) {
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
              console.error("THREE.WebGLState: Invalid blending: ", B);
              break;
          }
        else
          switch (B) {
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
              console.error("THREE.WebGLState: Invalid blending: ", B);
              break;
          }
        M = null, y = null, N = null, R = null, L.set(0, 0, 0), U = 0, p = B, E = de;
      }
      return;
    }
    Rt = Rt || bt, At = At || J, Jt = Jt || ot, (bt !== d || Rt !== x) && (s.blendEquationSeparate(rt[bt], rt[Rt]), d = bt, x = Rt), (J !== M || ot !== y || At !== N || Jt !== R) && (s.blendFuncSeparate(at[J], at[ot], at[At], at[Jt]), M = J, y = ot, N = At, R = Jt), (De.equals(L) === !1 || Fe !== U) && (s.blendColor(De.r, De.g, De.b, Fe), L.copy(De), U = Fe), p = B, E = !1;
  }
  function St(B, bt) {
    B.side === 2 ? pt(s.CULL_FACE) : vt(s.CULL_FACE);
    let J = B.side === 1;
    bt && (J = !J), tt(J), B.blending === 1 && B.transparent === !1 ? D(0) : D(B.blending, B.blendEquation, B.blendSrc, B.blendDst, B.blendEquationAlpha, B.blendSrcAlpha, B.blendDstAlpha, B.blendColor, B.blendAlpha, B.premultipliedAlpha), o.setFunc(B.depthFunc), o.setTest(B.depthTest), o.setMask(B.depthWrite), r.setMask(B.colorWrite);
    const ot = B.stencilWrite;
    a.setTest(ot), ot && (a.setMask(B.stencilWriteMask), a.setFunc(B.stencilFunc, B.stencilRef, B.stencilFuncMask), a.setOp(B.stencilFail, B.stencilZFail, B.stencilZPass)), Ft(B.polygonOffset, B.polygonOffsetFactor, B.polygonOffsetUnits), B.alphaToCoverage === !0 ? vt(s.SAMPLE_ALPHA_TO_COVERAGE) : pt(s.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function tt(B) {
    S !== B && (B ? s.frontFace(s.CW) : s.frontFace(s.CCW), S = B);
  }
  function Mt(B) {
    B !== 0 ? (vt(s.CULL_FACE), B !== P && (B === 1 ? s.cullFace(s.BACK) : B === 2 ? s.cullFace(s.FRONT) : s.cullFace(s.FRONT_AND_BACK))) : pt(s.CULL_FACE), P = B;
  }
  function ht(B) {
    B !== G && (q && s.lineWidth(B), G = B);
  }
  function Ft(B, bt, J) {
    B ? (vt(s.POLYGON_OFFSET_FILL), (z !== bt || H !== J) && (s.polygonOffset(bt, J), z = bt, H = J)) : pt(s.POLYGON_OFFSET_FILL);
  }
  function Pt(B) {
    B ? vt(s.SCISSOR_TEST) : pt(s.SCISSOR_TEST);
  }
  function C(B) {
    B === void 0 && (B = s.TEXTURE0 + K - 1), ct !== B && (s.activeTexture(B), ct = B);
  }
  function w(B, bt, J) {
    J === void 0 && (ct === null ? J = s.TEXTURE0 + K - 1 : J = ct);
    let ot = gt[J];
    ot === void 0 && (ot = { type: void 0, texture: void 0 }, gt[J] = ot), (ot.type !== B || ot.texture !== bt) && (ct !== J && (s.activeTexture(J), ct = J), s.bindTexture(B, bt || Lt[B]), ot.type = B, ot.texture = bt);
  }
  function W() {
    const B = gt[ct];
    B !== void 0 && B.type !== void 0 && (s.bindTexture(B.type, null), B.type = void 0, B.texture = void 0);
  }
  function et() {
    try {
      s.compressedTexImage2D.apply(s, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function lt() {
    try {
      s.compressedTexImage3D.apply(s, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function Q() {
    try {
      s.texSubImage2D.apply(s, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function Bt() {
    try {
      s.texSubImage3D.apply(s, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function wt() {
    try {
      s.compressedTexSubImage2D.apply(s, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function Dt() {
    try {
      s.compressedTexSubImage3D.apply(s, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function oe() {
    try {
      s.texStorage2D.apply(s, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function ut() {
    try {
      s.texStorage3D.apply(s, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function Ut() {
    try {
      s.texImage2D.apply(s, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function Yt() {
    try {
      s.texImage3D.apply(s, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function Zt(B) {
    re.equals(B) === !1 && (s.scissor(B.x, B.y, B.z, B.w), re.copy(B));
  }
  function It(B) {
    nt.equals(B) === !1 && (s.viewport(B.x, B.y, B.z, B.w), nt.copy(B));
  }
  function Kt(B, bt) {
    let J = c.get(bt);
    J === void 0 && (J = /* @__PURE__ */ new WeakMap(), c.set(bt, J));
    let ot = J.get(B);
    ot === void 0 && (ot = s.getUniformBlockIndex(bt, B.name), J.set(B, ot));
  }
  function jt(B, bt) {
    const ot = c.get(bt).get(B);
    l.get(bt) !== ot && (s.uniformBlockBinding(bt, ot, B.__bindingPointIndex), l.set(bt, ot));
  }
  function _e() {
    s.disable(s.BLEND), s.disable(s.CULL_FACE), s.disable(s.DEPTH_TEST), s.disable(s.POLYGON_OFFSET_FILL), s.disable(s.SCISSOR_TEST), s.disable(s.STENCIL_TEST), s.disable(s.SAMPLE_ALPHA_TO_COVERAGE), s.blendEquation(s.FUNC_ADD), s.blendFunc(s.ONE, s.ZERO), s.blendFuncSeparate(s.ONE, s.ZERO, s.ONE, s.ZERO), s.blendColor(0, 0, 0, 0), s.colorMask(!0, !0, !0, !0), s.clearColor(0, 0, 0, 0), s.depthMask(!0), s.depthFunc(s.LESS), o.setReversed(!1), s.clearDepth(1), s.stencilMask(4294967295), s.stencilFunc(s.ALWAYS, 0, 4294967295), s.stencilOp(s.KEEP, s.KEEP, s.KEEP), s.clearStencil(0), s.cullFace(s.BACK), s.frontFace(s.CCW), s.polygonOffset(0, 0), s.activeTexture(s.TEXTURE0), s.bindFramebuffer(s.FRAMEBUFFER, null), s.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), s.bindFramebuffer(s.READ_FRAMEBUFFER, null), s.useProgram(null), s.lineWidth(1), s.scissor(0, 0, s.canvas.width, s.canvas.height), s.viewport(0, 0, s.canvas.width, s.canvas.height), h = {}, ct = null, gt = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), g = [], _ = null, m = !1, p = null, d = null, M = null, y = null, x = null, N = null, R = null, L = new dt(0, 0, 0), U = 0, E = !1, S = null, P = null, G = null, z = null, H = null, re.set(0, 0, s.canvas.width, s.canvas.height), nt.set(0, 0, s.canvas.width, s.canvas.height), r.reset(), o.reset(), a.reset();
  }
  return {
    buffers: {
      color: r,
      depth: o,
      stencil: a
    },
    enable: vt,
    disable: pt,
    bindFramebuffer: Wt,
    drawBuffers: Vt,
    useProgram: ee,
    setBlending: D,
    setMaterial: St,
    setFlipSided: tt,
    setCullFace: Mt,
    setLineWidth: ht,
    setPolygonOffset: Ft,
    setScissorTest: Pt,
    activeTexture: C,
    bindTexture: w,
    unbindTexture: W,
    compressedTexImage2D: et,
    compressedTexImage3D: lt,
    texImage2D: Ut,
    texImage3D: Yt,
    updateUBOMapping: Kt,
    uniformBlockBinding: jt,
    texStorage2D: oe,
    texStorage3D: ut,
    texSubImage2D: Q,
    texSubImage3D: Bt,
    compressedTexSubImage2D: wt,
    compressedTexSubImage3D: Dt,
    scissor: Zt,
    viewport: It,
    reset: _e
  };
}
function Zh(s, t, e, n) {
  const i = Lg(n);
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
function Lg(s) {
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
function Fg(s, t, e, n, i, r, o) {
  const a = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new it(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const f = /* @__PURE__ */ new WeakMap();
  let g = !1;
  try {
    g = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function _(C, w) {
    return g ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(C, w)
    ) : cr("canvas");
  }
  function m(C, w, W) {
    let et = 1;
    const lt = Pt(C);
    if ((lt.width > W || lt.height > W) && (et = W / Math.max(lt.width, lt.height)), et < 1)
      if (typeof HTMLImageElement < "u" && C instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && C instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && C instanceof ImageBitmap || typeof VideoFrame < "u" && C instanceof VideoFrame) {
        const Q = Math.floor(et * lt.width), Bt = Math.floor(et * lt.height);
        u === void 0 && (u = _(Q, Bt));
        const wt = w ? _(Q, Bt) : u;
        return wt.width = Q, wt.height = Bt, wt.getContext("2d").drawImage(C, 0, 0, Q, Bt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + lt.width + "x" + lt.height + ") to (" + Q + "x" + Bt + ")."), wt;
      } else
        return "data" in C && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + lt.width + "x" + lt.height + ")."), C;
    return C;
  }
  function p(C) {
    return C.generateMipmaps;
  }
  function d(C) {
    s.generateMipmap(C);
  }
  function M(C) {
    return C.isWebGLCubeRenderTarget ? s.TEXTURE_CUBE_MAP : C.isWebGL3DRenderTarget ? s.TEXTURE_3D : C.isWebGLArrayRenderTarget || C.isCompressedArrayTexture ? s.TEXTURE_2D_ARRAY : s.TEXTURE_2D;
  }
  function y(C, w, W, et, lt = !1) {
    if (C !== null) {
      if (s[C] !== void 0) return s[C];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + C + "'");
    }
    let Q = w;
    if (w === s.RED && (W === s.FLOAT && (Q = s.R32F), W === s.HALF_FLOAT && (Q = s.R16F), W === s.UNSIGNED_BYTE && (Q = s.R8)), w === s.RED_INTEGER && (W === s.UNSIGNED_BYTE && (Q = s.R8UI), W === s.UNSIGNED_SHORT && (Q = s.R16UI), W === s.UNSIGNED_INT && (Q = s.R32UI), W === s.BYTE && (Q = s.R8I), W === s.SHORT && (Q = s.R16I), W === s.INT && (Q = s.R32I)), w === s.RG && (W === s.FLOAT && (Q = s.RG32F), W === s.HALF_FLOAT && (Q = s.RG16F), W === s.UNSIGNED_BYTE && (Q = s.RG8)), w === s.RG_INTEGER && (W === s.UNSIGNED_BYTE && (Q = s.RG8UI), W === s.UNSIGNED_SHORT && (Q = s.RG16UI), W === s.UNSIGNED_INT && (Q = s.RG32UI), W === s.BYTE && (Q = s.RG8I), W === s.SHORT && (Q = s.RG16I), W === s.INT && (Q = s.RG32I)), w === s.RGB_INTEGER && (W === s.UNSIGNED_BYTE && (Q = s.RGB8UI), W === s.UNSIGNED_SHORT && (Q = s.RGB16UI), W === s.UNSIGNED_INT && (Q = s.RGB32UI), W === s.BYTE && (Q = s.RGB8I), W === s.SHORT && (Q = s.RGB16I), W === s.INT && (Q = s.RGB32I)), w === s.RGBA_INTEGER && (W === s.UNSIGNED_BYTE && (Q = s.RGBA8UI), W === s.UNSIGNED_SHORT && (Q = s.RGBA16UI), W === s.UNSIGNED_INT && (Q = s.RGBA32UI), W === s.BYTE && (Q = s.RGBA8I), W === s.SHORT && (Q = s.RGBA16I), W === s.INT && (Q = s.RGBA32I)), w === s.RGB && W === s.UNSIGNED_INT_5_9_9_9_REV && (Q = s.RGB9_E5), w === s.RGBA) {
      const Bt = lt ? zo : pe.getTransfer(et);
      W === s.FLOAT && (Q = s.RGBA32F), W === s.HALF_FLOAT && (Q = s.RGBA16F), W === s.UNSIGNED_BYTE && (Q = Bt === Se ? s.SRGB8_ALPHA8 : s.RGBA8), W === s.UNSIGNED_SHORT_4_4_4_4 && (Q = s.RGBA4), W === s.UNSIGNED_SHORT_5_5_5_1 && (Q = s.RGB5_A1);
    }
    return (Q === s.R16F || Q === s.R32F || Q === s.RG16F || Q === s.RG32F || Q === s.RGBA16F || Q === s.RGBA32F) && t.get("EXT_color_buffer_float"), Q;
  }
  function x(C, w) {
    let W;
    return C ? w === null || w === 1014 || w === 1020 ? W = s.DEPTH24_STENCIL8 : w === 1015 ? W = s.DEPTH32F_STENCIL8 : w === 1012 && (W = s.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : w === null || w === 1014 || w === 1020 ? W = s.DEPTH_COMPONENT24 : w === 1015 ? W = s.DEPTH_COMPONENT32F : w === 1012 && (W = s.DEPTH_COMPONENT16), W;
  }
  function N(C, w) {
    return p(C) === !0 || C.isFramebufferTexture && C.minFilter !== 1003 && C.minFilter !== 1006 ? Math.log2(Math.max(w.width, w.height)) + 1 : C.mipmaps !== void 0 && C.mipmaps.length > 0 ? C.mipmaps.length : C.isCompressedTexture && Array.isArray(C.image) ? w.mipmaps.length : 1;
  }
  function R(C) {
    const w = C.target;
    w.removeEventListener("dispose", R), U(w), w.isVideoTexture && h.delete(w);
  }
  function L(C) {
    const w = C.target;
    w.removeEventListener("dispose", L), S(w);
  }
  function U(C) {
    const w = n.get(C);
    if (w.__webglInit === void 0) return;
    const W = C.source, et = f.get(W);
    if (et) {
      const lt = et[w.__cacheKey];
      lt.usedTimes--, lt.usedTimes === 0 && E(C), Object.keys(et).length === 0 && f.delete(W);
    }
    n.remove(C);
  }
  function E(C) {
    const w = n.get(C);
    s.deleteTexture(w.__webglTexture);
    const W = C.source, et = f.get(W);
    delete et[w.__cacheKey], o.memory.textures--;
  }
  function S(C) {
    const w = n.get(C);
    if (C.depthTexture && (C.depthTexture.dispose(), n.remove(C.depthTexture)), C.isWebGLCubeRenderTarget)
      for (let et = 0; et < 6; et++) {
        if (Array.isArray(w.__webglFramebuffer[et]))
          for (let lt = 0; lt < w.__webglFramebuffer[et].length; lt++) s.deleteFramebuffer(w.__webglFramebuffer[et][lt]);
        else
          s.deleteFramebuffer(w.__webglFramebuffer[et]);
        w.__webglDepthbuffer && s.deleteRenderbuffer(w.__webglDepthbuffer[et]);
      }
    else {
      if (Array.isArray(w.__webglFramebuffer))
        for (let et = 0; et < w.__webglFramebuffer.length; et++) s.deleteFramebuffer(w.__webglFramebuffer[et]);
      else
        s.deleteFramebuffer(w.__webglFramebuffer);
      if (w.__webglDepthbuffer && s.deleteRenderbuffer(w.__webglDepthbuffer), w.__webglMultisampledFramebuffer && s.deleteFramebuffer(w.__webglMultisampledFramebuffer), w.__webglColorRenderbuffer)
        for (let et = 0; et < w.__webglColorRenderbuffer.length; et++)
          w.__webglColorRenderbuffer[et] && s.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);
      w.__webglDepthRenderbuffer && s.deleteRenderbuffer(w.__webglDepthRenderbuffer);
    }
    const W = C.textures;
    for (let et = 0, lt = W.length; et < lt; et++) {
      const Q = n.get(W[et]);
      Q.__webglTexture && (s.deleteTexture(Q.__webglTexture), o.memory.textures--), n.remove(W[et]);
    }
    n.remove(C);
  }
  let P = 0;
  function G() {
    P = 0;
  }
  function z() {
    const C = P;
    return C >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + C + " texture units while this GPU supports only " + i.maxTextures), P += 1, C;
  }
  function H(C) {
    const w = [];
    return w.push(C.wrapS), w.push(C.wrapT), w.push(C.wrapR || 0), w.push(C.magFilter), w.push(C.minFilter), w.push(C.anisotropy), w.push(C.internalFormat), w.push(C.format), w.push(C.type), w.push(C.generateMipmaps), w.push(C.premultiplyAlpha), w.push(C.flipY), w.push(C.unpackAlignment), w.push(C.colorSpace), w.join();
  }
  function K(C, w) {
    const W = n.get(C);
    if (C.isVideoTexture && ht(C), C.isRenderTargetTexture === !1 && C.version > 0 && W.__version !== C.version) {
      const et = C.image;
      if (et === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (et.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        nt(W, C, w);
        return;
      }
    }
    e.bindTexture(s.TEXTURE_2D, W.__webglTexture, s.TEXTURE0 + w);
  }
  function q(C, w) {
    const W = n.get(C);
    if (C.version > 0 && W.__version !== C.version) {
      nt(W, C, w);
      return;
    }
    e.bindTexture(s.TEXTURE_2D_ARRAY, W.__webglTexture, s.TEXTURE0 + w);
  }
  function st(C, w) {
    const W = n.get(C);
    if (C.version > 0 && W.__version !== C.version) {
      nt(W, C, w);
      return;
    }
    e.bindTexture(s.TEXTURE_3D, W.__webglTexture, s.TEXTURE0 + w);
  }
  function Z(C, w) {
    const W = n.get(C);
    if (C.version > 0 && W.__version !== C.version) {
      ft(W, C, w);
      return;
    }
    e.bindTexture(s.TEXTURE_CUBE_MAP, W.__webglTexture, s.TEXTURE0 + w);
  }
  const ct = {
    1e3: s.REPEAT,
    1001: s.CLAMP_TO_EDGE,
    1002: s.MIRRORED_REPEAT
  }, gt = {
    1003: s.NEAREST,
    1004: s.NEAREST_MIPMAP_NEAREST,
    1005: s.NEAREST_MIPMAP_LINEAR,
    1006: s.LINEAR,
    1007: s.LINEAR_MIPMAP_NEAREST,
    1008: s.LINEAR_MIPMAP_LINEAR
  }, Ct = {
    512: s.NEVER,
    519: s.ALWAYS,
    513: s.LESS,
    515: s.LEQUAL,
    514: s.EQUAL,
    518: s.GEQUAL,
    516: s.GREATER,
    517: s.NOTEQUAL
  };
  function qt(C, w) {
    if (w.type === 1015 && t.has("OES_texture_float_linear") === !1 && (w.magFilter === 1006 || w.magFilter === 1007 || w.magFilter === 1005 || w.magFilter === 1008 || w.minFilter === 1006 || w.minFilter === 1007 || w.minFilter === 1005 || w.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), s.texParameteri(C, s.TEXTURE_WRAP_S, ct[w.wrapS]), s.texParameteri(C, s.TEXTURE_WRAP_T, ct[w.wrapT]), (C === s.TEXTURE_3D || C === s.TEXTURE_2D_ARRAY) && s.texParameteri(C, s.TEXTURE_WRAP_R, ct[w.wrapR]), s.texParameteri(C, s.TEXTURE_MAG_FILTER, gt[w.magFilter]), s.texParameteri(C, s.TEXTURE_MIN_FILTER, gt[w.minFilter]), w.compareFunction && (s.texParameteri(C, s.TEXTURE_COMPARE_MODE, s.COMPARE_REF_TO_TEXTURE), s.texParameteri(C, s.TEXTURE_COMPARE_FUNC, Ct[w.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (w.magFilter === 1003 || w.minFilter !== 1005 && w.minFilter !== 1008 || w.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (w.anisotropy > 1 || n.get(w).__currentAnisotropy) {
        const W = t.get("EXT_texture_filter_anisotropic");
        s.texParameterf(C, W.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(w.anisotropy, i.getMaxAnisotropy())), n.get(w).__currentAnisotropy = w.anisotropy;
      }
    }
  }
  function re(C, w) {
    let W = !1;
    C.__webglInit === void 0 && (C.__webglInit = !0, w.addEventListener("dispose", R));
    const et = w.source;
    let lt = f.get(et);
    lt === void 0 && (lt = {}, f.set(et, lt));
    const Q = H(w);
    if (Q !== C.__cacheKey) {
      lt[Q] === void 0 && (lt[Q] = {
        texture: s.createTexture(),
        usedTimes: 0
      }, o.memory.textures++, W = !0), lt[Q].usedTimes++;
      const Bt = lt[C.__cacheKey];
      Bt !== void 0 && (lt[C.__cacheKey].usedTimes--, Bt.usedTimes === 0 && E(w)), C.__cacheKey = Q, C.__webglTexture = lt[Q].texture;
    }
    return W;
  }
  function nt(C, w, W) {
    let et = s.TEXTURE_2D;
    (w.isDataArrayTexture || w.isCompressedArrayTexture) && (et = s.TEXTURE_2D_ARRAY), w.isData3DTexture && (et = s.TEXTURE_3D);
    const lt = re(C, w), Q = w.source;
    e.bindTexture(et, C.__webglTexture, s.TEXTURE0 + W);
    const Bt = n.get(Q);
    if (Q.version !== Bt.__version || lt === !0) {
      e.activeTexture(s.TEXTURE0 + W);
      const wt = pe.getPrimaries(pe.workingColorSpace), Dt = w.colorSpace === "" ? null : pe.getPrimaries(w.colorSpace), oe = w.colorSpace === "" || wt === Dt ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, w.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, w.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, w.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, oe);
      let ut = m(w.image, !1, i.maxTextureSize);
      ut = Ft(w, ut);
      const Ut = r.convert(w.format, w.colorSpace), Yt = r.convert(w.type);
      let Zt = y(w.internalFormat, Ut, Yt, w.colorSpace, w.isVideoTexture);
      qt(et, w);
      let It;
      const Kt = w.mipmaps, jt = w.isVideoTexture !== !0, _e = Bt.__version === void 0 || lt === !0, B = Q.dataReady, bt = N(w, ut);
      if (w.isDepthTexture)
        Zt = x(w.format === 1027, w.type), _e && (jt ? e.texStorage2D(s.TEXTURE_2D, 1, Zt, ut.width, ut.height) : e.texImage2D(s.TEXTURE_2D, 0, Zt, ut.width, ut.height, 0, Ut, Yt, null));
      else if (w.isDataTexture)
        if (Kt.length > 0) {
          jt && _e && e.texStorage2D(s.TEXTURE_2D, bt, Zt, Kt[0].width, Kt[0].height);
          for (let J = 0, ot = Kt.length; J < ot; J++)
            It = Kt[J], jt ? B && e.texSubImage2D(s.TEXTURE_2D, J, 0, 0, It.width, It.height, Ut, Yt, It.data) : e.texImage2D(s.TEXTURE_2D, J, Zt, It.width, It.height, 0, Ut, Yt, It.data);
          w.generateMipmaps = !1;
        } else
          jt ? (_e && e.texStorage2D(s.TEXTURE_2D, bt, Zt, ut.width, ut.height), B && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, ut.width, ut.height, Ut, Yt, ut.data)) : e.texImage2D(s.TEXTURE_2D, 0, Zt, ut.width, ut.height, 0, Ut, Yt, ut.data);
      else if (w.isCompressedTexture)
        if (w.isCompressedArrayTexture) {
          jt && _e && e.texStorage3D(s.TEXTURE_2D_ARRAY, bt, Zt, Kt[0].width, Kt[0].height, ut.depth);
          for (let J = 0, ot = Kt.length; J < ot; J++)
            if (It = Kt[J], w.format !== 1023)
              if (Ut !== null)
                if (jt) {
                  if (B)
                    if (w.layerUpdates.size > 0) {
                      const Rt = Zh(It.width, It.height, w.format, w.type);
                      for (const At of w.layerUpdates) {
                        const Jt = It.data.subarray(
                          At * Rt / It.data.BYTES_PER_ELEMENT,
                          (At + 1) * Rt / It.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, J, 0, 0, At, It.width, It.height, 1, Ut, Jt);
                      }
                      w.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, J, 0, 0, 0, It.width, It.height, ut.depth, Ut, It.data);
                } else
                  e.compressedTexImage3D(s.TEXTURE_2D_ARRAY, J, Zt, It.width, It.height, ut.depth, 0, It.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              jt ? B && e.texSubImage3D(s.TEXTURE_2D_ARRAY, J, 0, 0, 0, It.width, It.height, ut.depth, Ut, Yt, It.data) : e.texImage3D(s.TEXTURE_2D_ARRAY, J, Zt, It.width, It.height, ut.depth, 0, Ut, Yt, It.data);
        } else {
          jt && _e && e.texStorage2D(s.TEXTURE_2D, bt, Zt, Kt[0].width, Kt[0].height);
          for (let J = 0, ot = Kt.length; J < ot; J++)
            It = Kt[J], w.format !== 1023 ? Ut !== null ? jt ? B && e.compressedTexSubImage2D(s.TEXTURE_2D, J, 0, 0, It.width, It.height, Ut, It.data) : e.compressedTexImage2D(s.TEXTURE_2D, J, Zt, It.width, It.height, 0, It.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : jt ? B && e.texSubImage2D(s.TEXTURE_2D, J, 0, 0, It.width, It.height, Ut, Yt, It.data) : e.texImage2D(s.TEXTURE_2D, J, Zt, It.width, It.height, 0, Ut, Yt, It.data);
        }
      else if (w.isDataArrayTexture)
        if (jt) {
          if (_e && e.texStorage3D(s.TEXTURE_2D_ARRAY, bt, Zt, ut.width, ut.height, ut.depth), B)
            if (w.layerUpdates.size > 0) {
              const J = Zh(ut.width, ut.height, w.format, w.type);
              for (const ot of w.layerUpdates) {
                const Rt = ut.data.subarray(
                  ot * J / ut.data.BYTES_PER_ELEMENT,
                  (ot + 1) * J / ut.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, ot, ut.width, ut.height, 1, Ut, Yt, Rt);
              }
              w.clearLayerUpdates();
            } else
              e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ut.width, ut.height, ut.depth, Ut, Yt, ut.data);
        } else
          e.texImage3D(s.TEXTURE_2D_ARRAY, 0, Zt, ut.width, ut.height, ut.depth, 0, Ut, Yt, ut.data);
      else if (w.isData3DTexture)
        jt ? (_e && e.texStorage3D(s.TEXTURE_3D, bt, Zt, ut.width, ut.height, ut.depth), B && e.texSubImage3D(s.TEXTURE_3D, 0, 0, 0, 0, ut.width, ut.height, ut.depth, Ut, Yt, ut.data)) : e.texImage3D(s.TEXTURE_3D, 0, Zt, ut.width, ut.height, ut.depth, 0, Ut, Yt, ut.data);
      else if (w.isFramebufferTexture) {
        if (_e)
          if (jt)
            e.texStorage2D(s.TEXTURE_2D, bt, Zt, ut.width, ut.height);
          else {
            let J = ut.width, ot = ut.height;
            for (let Rt = 0; Rt < bt; Rt++)
              e.texImage2D(s.TEXTURE_2D, Rt, Zt, J, ot, 0, Ut, Yt, null), J >>= 1, ot >>= 1;
          }
      } else if (Kt.length > 0) {
        if (jt && _e) {
          const J = Pt(Kt[0]);
          e.texStorage2D(s.TEXTURE_2D, bt, Zt, J.width, J.height);
        }
        for (let J = 0, ot = Kt.length; J < ot; J++)
          It = Kt[J], jt ? B && e.texSubImage2D(s.TEXTURE_2D, J, 0, 0, Ut, Yt, It) : e.texImage2D(s.TEXTURE_2D, J, Zt, Ut, Yt, It);
        w.generateMipmaps = !1;
      } else if (jt) {
        if (_e) {
          const J = Pt(ut);
          e.texStorage2D(s.TEXTURE_2D, bt, Zt, J.width, J.height);
        }
        B && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, Ut, Yt, ut);
      } else
        e.texImage2D(s.TEXTURE_2D, 0, Zt, Ut, Yt, ut);
      p(w) && d(et), Bt.__version = Q.version, w.onUpdate && w.onUpdate(w);
    }
    C.__version = w.version;
  }
  function ft(C, w, W) {
    if (w.image.length !== 6) return;
    const et = re(C, w), lt = w.source;
    e.bindTexture(s.TEXTURE_CUBE_MAP, C.__webglTexture, s.TEXTURE0 + W);
    const Q = n.get(lt);
    if (lt.version !== Q.__version || et === !0) {
      e.activeTexture(s.TEXTURE0 + W);
      const Bt = pe.getPrimaries(pe.workingColorSpace), wt = w.colorSpace === "" ? null : pe.getPrimaries(w.colorSpace), Dt = w.colorSpace === "" || Bt === wt ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, w.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, w.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, w.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, Dt);
      const oe = w.isCompressedTexture || w.image[0].isCompressedTexture, ut = w.image[0] && w.image[0].isDataTexture, Ut = [];
      for (let ot = 0; ot < 6; ot++)
        !oe && !ut ? Ut[ot] = m(w.image[ot], !0, i.maxCubemapSize) : Ut[ot] = ut ? w.image[ot].image : w.image[ot], Ut[ot] = Ft(w, Ut[ot]);
      const Yt = Ut[0], Zt = r.convert(w.format, w.colorSpace), It = r.convert(w.type), Kt = y(w.internalFormat, Zt, It, w.colorSpace), jt = w.isVideoTexture !== !0, _e = Q.__version === void 0 || et === !0, B = lt.dataReady;
      let bt = N(w, Yt);
      qt(s.TEXTURE_CUBE_MAP, w);
      let J;
      if (oe) {
        jt && _e && e.texStorage2D(s.TEXTURE_CUBE_MAP, bt, Kt, Yt.width, Yt.height);
        for (let ot = 0; ot < 6; ot++) {
          J = Ut[ot].mipmaps;
          for (let Rt = 0; Rt < J.length; Rt++) {
            const At = J[Rt];
            w.format !== 1023 ? Zt !== null ? jt ? B && e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Rt, 0, 0, At.width, At.height, Zt, At.data) : e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Rt, Kt, At.width, At.height, 0, At.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : jt ? B && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Rt, 0, 0, At.width, At.height, Zt, It, At.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Rt, Kt, At.width, At.height, 0, Zt, It, At.data);
          }
        }
      } else {
        if (J = w.mipmaps, jt && _e) {
          J.length > 0 && bt++;
          const ot = Pt(Ut[0]);
          e.texStorage2D(s.TEXTURE_CUBE_MAP, bt, Kt, ot.width, ot.height);
        }
        for (let ot = 0; ot < 6; ot++)
          if (ut) {
            jt ? B && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, 0, 0, 0, Ut[ot].width, Ut[ot].height, Zt, It, Ut[ot].data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, 0, Kt, Ut[ot].width, Ut[ot].height, 0, Zt, It, Ut[ot].data);
            for (let Rt = 0; Rt < J.length; Rt++) {
              const Jt = J[Rt].image[ot].image;
              jt ? B && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Rt + 1, 0, 0, Jt.width, Jt.height, Zt, It, Jt.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Rt + 1, Kt, Jt.width, Jt.height, 0, Zt, It, Jt.data);
            }
          } else {
            jt ? B && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, 0, 0, 0, Zt, It, Ut[ot]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, 0, Kt, Zt, It, Ut[ot]);
            for (let Rt = 0; Rt < J.length; Rt++) {
              const At = J[Rt];
              jt ? B && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Rt + 1, 0, 0, Zt, It, At.image[ot]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Rt + 1, Kt, Zt, It, At.image[ot]);
            }
          }
      }
      p(w) && d(s.TEXTURE_CUBE_MAP), Q.__version = lt.version, w.onUpdate && w.onUpdate(w);
    }
    C.__version = w.version;
  }
  function Lt(C, w, W, et, lt, Q) {
    const Bt = r.convert(W.format, W.colorSpace), wt = r.convert(W.type), Dt = y(W.internalFormat, Bt, wt, W.colorSpace), oe = n.get(w), ut = n.get(W);
    if (ut.__renderTarget = w, !oe.__hasExternalTextures) {
      const Ut = Math.max(1, w.width >> Q), Yt = Math.max(1, w.height >> Q);
      lt === s.TEXTURE_3D || lt === s.TEXTURE_2D_ARRAY ? e.texImage3D(lt, Q, Dt, Ut, Yt, w.depth, 0, Bt, wt, null) : e.texImage2D(lt, Q, Dt, Ut, Yt, 0, Bt, wt, null);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, C), Mt(w) ? a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, et, lt, ut.__webglTexture, 0, tt(w)) : (lt === s.TEXTURE_2D || lt >= s.TEXTURE_CUBE_MAP_POSITIVE_X && lt <= s.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s.framebufferTexture2D(s.FRAMEBUFFER, et, lt, ut.__webglTexture, Q), e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function vt(C, w, W) {
    if (s.bindRenderbuffer(s.RENDERBUFFER, C), w.depthBuffer) {
      const et = w.depthTexture, lt = et && et.isDepthTexture ? et.type : null, Q = x(w.stencilBuffer, lt), Bt = w.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, wt = tt(w);
      Mt(w) ? a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, wt, Q, w.width, w.height) : W ? s.renderbufferStorageMultisample(s.RENDERBUFFER, wt, Q, w.width, w.height) : s.renderbufferStorage(s.RENDERBUFFER, Q, w.width, w.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, Bt, s.RENDERBUFFER, C);
    } else {
      const et = w.textures;
      for (let lt = 0; lt < et.length; lt++) {
        const Q = et[lt], Bt = r.convert(Q.format, Q.colorSpace), wt = r.convert(Q.type), Dt = y(Q.internalFormat, Bt, wt, Q.colorSpace), oe = tt(w);
        W && Mt(w) === !1 ? s.renderbufferStorageMultisample(s.RENDERBUFFER, oe, Dt, w.width, w.height) : Mt(w) ? a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, oe, Dt, w.width, w.height) : s.renderbufferStorage(s.RENDERBUFFER, Dt, w.width, w.height);
      }
    }
    s.bindRenderbuffer(s.RENDERBUFFER, null);
  }
  function pt(C, w) {
    if (w && w.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(s.FRAMEBUFFER, C), !(w.depthTexture && w.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const et = n.get(w.depthTexture);
    et.__renderTarget = w, (!et.__webglTexture || w.depthTexture.image.width !== w.width || w.depthTexture.image.height !== w.height) && (w.depthTexture.image.width = w.width, w.depthTexture.image.height = w.height, w.depthTexture.needsUpdate = !0), K(w.depthTexture, 0);
    const lt = et.__webglTexture, Q = tt(w);
    if (w.depthTexture.format === 1026)
      Mt(w) ? a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, lt, 0, Q) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, lt, 0);
    else if (w.depthTexture.format === 1027)
      Mt(w) ? a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, lt, 0, Q) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, lt, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Wt(C) {
    const w = n.get(C), W = C.isWebGLCubeRenderTarget === !0;
    if (w.__boundDepthTexture !== C.depthTexture) {
      const et = C.depthTexture;
      if (w.__depthDisposeCallback && w.__depthDisposeCallback(), et) {
        const lt = () => {
          delete w.__boundDepthTexture, delete w.__depthDisposeCallback, et.removeEventListener("dispose", lt);
        };
        et.addEventListener("dispose", lt), w.__depthDisposeCallback = lt;
      }
      w.__boundDepthTexture = et;
    }
    if (C.depthTexture && !w.__autoAllocateDepthBuffer) {
      if (W) throw new Error("target.depthTexture not supported in Cube render targets");
      pt(w.__webglFramebuffer, C);
    } else if (W) {
      w.__webglDepthbuffer = [];
      for (let et = 0; et < 6; et++)
        if (e.bindFramebuffer(s.FRAMEBUFFER, w.__webglFramebuffer[et]), w.__webglDepthbuffer[et] === void 0)
          w.__webglDepthbuffer[et] = s.createRenderbuffer(), vt(w.__webglDepthbuffer[et], C, !1);
        else {
          const lt = C.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, Q = w.__webglDepthbuffer[et];
          s.bindRenderbuffer(s.RENDERBUFFER, Q), s.framebufferRenderbuffer(s.FRAMEBUFFER, lt, s.RENDERBUFFER, Q);
        }
    } else if (e.bindFramebuffer(s.FRAMEBUFFER, w.__webglFramebuffer), w.__webglDepthbuffer === void 0)
      w.__webglDepthbuffer = s.createRenderbuffer(), vt(w.__webglDepthbuffer, C, !1);
    else {
      const et = C.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, lt = w.__webglDepthbuffer;
      s.bindRenderbuffer(s.RENDERBUFFER, lt), s.framebufferRenderbuffer(s.FRAMEBUFFER, et, s.RENDERBUFFER, lt);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function Vt(C, w, W) {
    const et = n.get(C);
    w !== void 0 && Lt(et.__webglFramebuffer, C, C.texture, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, 0), W !== void 0 && Wt(C);
  }
  function ee(C) {
    const w = C.texture, W = n.get(C), et = n.get(w);
    C.addEventListener("dispose", L);
    const lt = C.textures, Q = C.isWebGLCubeRenderTarget === !0, Bt = lt.length > 1;
    if (Bt || (et.__webglTexture === void 0 && (et.__webglTexture = s.createTexture()), et.__version = w.version, o.memory.textures++), Q) {
      W.__webglFramebuffer = [];
      for (let wt = 0; wt < 6; wt++)
        if (w.mipmaps && w.mipmaps.length > 0) {
          W.__webglFramebuffer[wt] = [];
          for (let Dt = 0; Dt < w.mipmaps.length; Dt++)
            W.__webglFramebuffer[wt][Dt] = s.createFramebuffer();
        } else
          W.__webglFramebuffer[wt] = s.createFramebuffer();
    } else {
      if (w.mipmaps && w.mipmaps.length > 0) {
        W.__webglFramebuffer = [];
        for (let wt = 0; wt < w.mipmaps.length; wt++)
          W.__webglFramebuffer[wt] = s.createFramebuffer();
      } else
        W.__webglFramebuffer = s.createFramebuffer();
      if (Bt)
        for (let wt = 0, Dt = lt.length; wt < Dt; wt++) {
          const oe = n.get(lt[wt]);
          oe.__webglTexture === void 0 && (oe.__webglTexture = s.createTexture(), o.memory.textures++);
        }
      if (C.samples > 0 && Mt(C) === !1) {
        W.__webglMultisampledFramebuffer = s.createFramebuffer(), W.__webglColorRenderbuffer = [], e.bindFramebuffer(s.FRAMEBUFFER, W.__webglMultisampledFramebuffer);
        for (let wt = 0; wt < lt.length; wt++) {
          const Dt = lt[wt];
          W.__webglColorRenderbuffer[wt] = s.createRenderbuffer(), s.bindRenderbuffer(s.RENDERBUFFER, W.__webglColorRenderbuffer[wt]);
          const oe = r.convert(Dt.format, Dt.colorSpace), ut = r.convert(Dt.type), Ut = y(Dt.internalFormat, oe, ut, Dt.colorSpace, C.isXRRenderTarget === !0), Yt = tt(C);
          s.renderbufferStorageMultisample(s.RENDERBUFFER, Yt, Ut, C.width, C.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + wt, s.RENDERBUFFER, W.__webglColorRenderbuffer[wt]);
        }
        s.bindRenderbuffer(s.RENDERBUFFER, null), C.depthBuffer && (W.__webglDepthRenderbuffer = s.createRenderbuffer(), vt(W.__webglDepthRenderbuffer, C, !0)), e.bindFramebuffer(s.FRAMEBUFFER, null);
      }
    }
    if (Q) {
      e.bindTexture(s.TEXTURE_CUBE_MAP, et.__webglTexture), qt(s.TEXTURE_CUBE_MAP, w);
      for (let wt = 0; wt < 6; wt++)
        if (w.mipmaps && w.mipmaps.length > 0)
          for (let Dt = 0; Dt < w.mipmaps.length; Dt++)
            Lt(W.__webglFramebuffer[wt][Dt], C, w, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + wt, Dt);
        else
          Lt(W.__webglFramebuffer[wt], C, w, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + wt, 0);
      p(w) && d(s.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Bt) {
      for (let wt = 0, Dt = lt.length; wt < Dt; wt++) {
        const oe = lt[wt], ut = n.get(oe);
        e.bindTexture(s.TEXTURE_2D, ut.__webglTexture), qt(s.TEXTURE_2D, oe), Lt(W.__webglFramebuffer, C, oe, s.COLOR_ATTACHMENT0 + wt, s.TEXTURE_2D, 0), p(oe) && d(s.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let wt = s.TEXTURE_2D;
      if ((C.isWebGL3DRenderTarget || C.isWebGLArrayRenderTarget) && (wt = C.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY), e.bindTexture(wt, et.__webglTexture), qt(wt, w), w.mipmaps && w.mipmaps.length > 0)
        for (let Dt = 0; Dt < w.mipmaps.length; Dt++)
          Lt(W.__webglFramebuffer[Dt], C, w, s.COLOR_ATTACHMENT0, wt, Dt);
      else
        Lt(W.__webglFramebuffer, C, w, s.COLOR_ATTACHMENT0, wt, 0);
      p(w) && d(wt), e.unbindTexture();
    }
    C.depthBuffer && Wt(C);
  }
  function rt(C) {
    const w = C.textures;
    for (let W = 0, et = w.length; W < et; W++) {
      const lt = w[W];
      if (p(lt)) {
        const Q = M(C), Bt = n.get(lt).__webglTexture;
        e.bindTexture(Q, Bt), d(Q), e.unbindTexture();
      }
    }
  }
  const at = [], D = [];
  function St(C) {
    if (C.samples > 0) {
      if (Mt(C) === !1) {
        const w = C.textures, W = C.width, et = C.height;
        let lt = s.COLOR_BUFFER_BIT;
        const Q = C.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, Bt = n.get(C), wt = w.length > 1;
        if (wt)
          for (let Dt = 0; Dt < w.length; Dt++)
            e.bindFramebuffer(s.FRAMEBUFFER, Bt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + Dt, s.RENDERBUFFER, null), e.bindFramebuffer(s.FRAMEBUFFER, Bt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + Dt, s.TEXTURE_2D, null, 0);
        e.bindFramebuffer(s.READ_FRAMEBUFFER, Bt.__webglMultisampledFramebuffer), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, Bt.__webglFramebuffer);
        for (let Dt = 0; Dt < w.length; Dt++) {
          if (C.resolveDepthBuffer && (C.depthBuffer && (lt |= s.DEPTH_BUFFER_BIT), C.stencilBuffer && C.resolveStencilBuffer && (lt |= s.STENCIL_BUFFER_BIT)), wt) {
            s.framebufferRenderbuffer(s.READ_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.RENDERBUFFER, Bt.__webglColorRenderbuffer[Dt]);
            const oe = n.get(w[Dt]).__webglTexture;
            s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, oe, 0);
          }
          s.blitFramebuffer(0, 0, W, et, 0, 0, W, et, lt, s.NEAREST), l === !0 && (at.length = 0, D.length = 0, at.push(s.COLOR_ATTACHMENT0 + Dt), C.depthBuffer && C.resolveDepthBuffer === !1 && (at.push(Q), D.push(Q), s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, D)), s.invalidateFramebuffer(s.READ_FRAMEBUFFER, at));
        }
        if (e.bindFramebuffer(s.READ_FRAMEBUFFER, null), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), wt)
          for (let Dt = 0; Dt < w.length; Dt++) {
            e.bindFramebuffer(s.FRAMEBUFFER, Bt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + Dt, s.RENDERBUFFER, Bt.__webglColorRenderbuffer[Dt]);
            const oe = n.get(w[Dt]).__webglTexture;
            e.bindFramebuffer(s.FRAMEBUFFER, Bt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + Dt, s.TEXTURE_2D, oe, 0);
          }
        e.bindFramebuffer(s.DRAW_FRAMEBUFFER, Bt.__webglMultisampledFramebuffer);
      } else if (C.depthBuffer && C.resolveDepthBuffer === !1 && l) {
        const w = C.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT;
        s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, [w]);
      }
    }
  }
  function tt(C) {
    return Math.min(i.maxSamples, C.samples);
  }
  function Mt(C) {
    const w = n.get(C);
    return C.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && w.__useRenderToTexture !== !1;
  }
  function ht(C) {
    const w = o.render.frame;
    h.get(C) !== w && (h.set(C, w), C.update());
  }
  function Ft(C, w) {
    const W = C.colorSpace, et = C.format, lt = C.type;
    return C.isCompressedTexture === !0 || C.isVideoTexture === !0 || W !== Ts && W !== "" && (pe.getTransfer(W) === Se ? (et !== 1023 || lt !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", W)), w;
  }
  function Pt(C) {
    return typeof HTMLImageElement < "u" && C instanceof HTMLImageElement ? (c.width = C.naturalWidth || C.width, c.height = C.naturalHeight || C.height) : typeof VideoFrame < "u" && C instanceof VideoFrame ? (c.width = C.displayWidth, c.height = C.displayHeight) : (c.width = C.width, c.height = C.height), c;
  }
  this.allocateTextureUnit = z, this.resetTextureUnits = G, this.setTexture2D = K, this.setTexture2DArray = q, this.setTexture3D = st, this.setTextureCube = Z, this.rebindTextures = Vt, this.setupRenderTarget = ee, this.updateRenderTargetMipmap = rt, this.updateMultisampleRenderTarget = St, this.setupDepthRenderbuffer = Wt, this.setupFrameBufferTexture = Lt, this.useMultisampledRTT = Mt;
}
function Ig(s, t) {
  function e(n, i = "") {
    let r;
    const o = pe.getTransfer(i);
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
    return n === 1020 ? s.UNSIGNED_INT_24_8 : s[n] !== void 0 ? s[n] : null;
  }
  return { convert: e };
}
class Ug extends vn {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
class le extends Ue {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Ng = { type: "move" };
class ja {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new le(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new le(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new b(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new b()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new le(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new b(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new b()), this._grip;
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
    let i = null, r = null, o = null;
    const a = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        o = !0;
        for (const m of t.hand.values()) {
          const p = e.getJointPose(m, n), d = this._getHandJoint(c, m);
          p !== null && (d.matrix.fromArray(p.transform.matrix), d.matrix.decompose(d.position, d.rotation, d.scale), d.matrixWorldNeedsUpdate = !0, d.jointRadius = p.radius), d.visible = p !== null;
        }
        const h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], f = h.position.distanceTo(u.position), g = 0.02, _ = 5e-3;
        c.inputState.pinching && f > g + _ ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !c.inputState.pinching && f <= g - _ && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1));
      a !== null && (i = e.getPose(t.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (a.matrix.fromArray(i.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(i.linearVelocity)) : a.hasLinearVelocity = !1, i.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(i.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(Ng)));
    }
    return a !== null && (a.visible = i !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = o !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new le();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
const Bg = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, zg = `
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
class Og {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const i = new tn(), r = t.properties.get(i);
      r.__webglTexture = e.texture, (e.depthNear != n.depthNear || e.depthFar != n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new Pe({
        vertexShader: Bg,
        fragmentShader: zg,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new I(new Te(20, 20), n);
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
class kg extends As {
  constructor(t, e) {
    super();
    const n = this;
    let i = null, r = 1, o = null, a = "local-floor", l = 1, c = null, h = null, u = null, f = null, g = null, _ = null;
    const m = new Og(), p = e.getContextAttributes();
    let d = null, M = null;
    const y = [], x = [], N = new it();
    let R = null;
    const L = new vn();
    L.viewport = new me();
    const U = new vn();
    U.viewport = new me();
    const E = [L, U], S = new Ug();
    let P = null, G = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(nt) {
      let ft = y[nt];
      return ft === void 0 && (ft = new ja(), y[nt] = ft), ft.getTargetRaySpace();
    }, this.getControllerGrip = function(nt) {
      let ft = y[nt];
      return ft === void 0 && (ft = new ja(), y[nt] = ft), ft.getGripSpace();
    }, this.getHand = function(nt) {
      let ft = y[nt];
      return ft === void 0 && (ft = new ja(), y[nt] = ft), ft.getHandSpace();
    };
    function z(nt) {
      const ft = x.indexOf(nt.inputSource);
      if (ft === -1)
        return;
      const Lt = y[ft];
      Lt !== void 0 && (Lt.update(nt.inputSource, nt.frame, c || o), Lt.dispatchEvent({ type: nt.type, data: nt.inputSource }));
    }
    function H() {
      i.removeEventListener("select", z), i.removeEventListener("selectstart", z), i.removeEventListener("selectend", z), i.removeEventListener("squeeze", z), i.removeEventListener("squeezestart", z), i.removeEventListener("squeezeend", z), i.removeEventListener("end", H), i.removeEventListener("inputsourceschange", K);
      for (let nt = 0; nt < y.length; nt++) {
        const ft = x[nt];
        ft !== null && (x[nt] = null, y[nt].disconnect(ft));
      }
      P = null, G = null, m.reset(), t.setRenderTarget(d), g = null, f = null, u = null, i = null, M = null, re.stop(), n.isPresenting = !1, t.setPixelRatio(R), t.setSize(N.width, N.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(nt) {
      r = nt, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(nt) {
      a = nt, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(nt) {
      c = nt;
    }, this.getBaseLayer = function() {
      return f !== null ? f : g;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return _;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(nt) {
      if (i = nt, i !== null) {
        if (d = t.getRenderTarget(), i.addEventListener("select", z), i.addEventListener("selectstart", z), i.addEventListener("selectend", z), i.addEventListener("squeeze", z), i.addEventListener("squeezestart", z), i.addEventListener("squeezeend", z), i.addEventListener("end", H), i.addEventListener("inputsourceschange", K), p.xrCompatible !== !0 && await e.makeXRCompatible(), R = t.getPixelRatio(), t.getSize(N), i.renderState.layers === void 0) {
          const ft = {
            antialias: p.antialias,
            alpha: !0,
            depth: p.depth,
            stencil: p.stencil,
            framebufferScaleFactor: r
          };
          g = new XRWebGLLayer(i, e, ft), i.updateRenderState({ baseLayer: g }), t.setPixelRatio(1), t.setSize(g.framebufferWidth, g.framebufferHeight, !1), M = new bn(
            g.framebufferWidth,
            g.framebufferHeight,
            {
              format: 1023,
              type: 1009,
              colorSpace: t.outputColorSpace,
              stencilBuffer: p.stencil
            }
          );
        } else {
          let ft = null, Lt = null, vt = null;
          p.depth && (vt = p.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, ft = p.stencil ? 1027 : 1026, Lt = p.stencil ? 1020 : 1014);
          const pt = {
            colorFormat: e.RGBA8,
            depthFormat: vt,
            scaleFactor: r
          };
          u = new XRWebGLBinding(i, e), f = u.createProjectionLayer(pt), i.updateRenderState({ layers: [f] }), t.setPixelRatio(1), t.setSize(f.textureWidth, f.textureHeight, !1), M = new bn(
            f.textureWidth,
            f.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new zu(f.textureWidth, f.textureHeight, Lt, void 0, void 0, void 0, void 0, void 0, void 0, ft),
              stencilBuffer: p.stencil,
              colorSpace: t.outputColorSpace,
              samples: p.antialias ? 4 : 0,
              resolveDepthBuffer: f.ignoreDepthValues === !1
            }
          );
        }
        M.isXRRenderTarget = !0, this.setFoveation(l), c = null, o = await i.requestReferenceSpace(a), re.setContext(i), re.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null)
        return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return m.getDepthTexture();
    };
    function K(nt) {
      for (let ft = 0; ft < nt.removed.length; ft++) {
        const Lt = nt.removed[ft], vt = x.indexOf(Lt);
        vt >= 0 && (x[vt] = null, y[vt].disconnect(Lt));
      }
      for (let ft = 0; ft < nt.added.length; ft++) {
        const Lt = nt.added[ft];
        let vt = x.indexOf(Lt);
        if (vt === -1) {
          for (let Wt = 0; Wt < y.length; Wt++)
            if (Wt >= x.length) {
              x.push(Lt), vt = Wt;
              break;
            } else if (x[Wt] === null) {
              x[Wt] = Lt, vt = Wt;
              break;
            }
          if (vt === -1) break;
        }
        const pt = y[vt];
        pt && pt.connect(Lt);
      }
    }
    const q = new b(), st = new b();
    function Z(nt, ft, Lt) {
      q.setFromMatrixPosition(ft.matrixWorld), st.setFromMatrixPosition(Lt.matrixWorld);
      const vt = q.distanceTo(st), pt = ft.projectionMatrix.elements, Wt = Lt.projectionMatrix.elements, Vt = pt[14] / (pt[10] - 1), ee = pt[14] / (pt[10] + 1), rt = (pt[9] + 1) / pt[5], at = (pt[9] - 1) / pt[5], D = (pt[8] - 1) / pt[0], St = (Wt[8] + 1) / Wt[0], tt = Vt * D, Mt = Vt * St, ht = vt / (-D + St), Ft = ht * -D;
      if (ft.matrixWorld.decompose(nt.position, nt.quaternion, nt.scale), nt.translateX(Ft), nt.translateZ(ht), nt.matrixWorld.compose(nt.position, nt.quaternion, nt.scale), nt.matrixWorldInverse.copy(nt.matrixWorld).invert(), pt[10] === -1)
        nt.projectionMatrix.copy(ft.projectionMatrix), nt.projectionMatrixInverse.copy(ft.projectionMatrixInverse);
      else {
        const Pt = Vt + ht, C = ee + ht, w = tt - Ft, W = Mt + (vt - Ft), et = rt * ee / C * Pt, lt = at * ee / C * Pt;
        nt.projectionMatrix.makePerspective(w, W, et, lt, Pt, C), nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert();
      }
    }
    function ct(nt, ft) {
      ft === null ? nt.matrixWorld.copy(nt.matrix) : nt.matrixWorld.multiplyMatrices(ft.matrixWorld, nt.matrix), nt.matrixWorldInverse.copy(nt.matrixWorld).invert();
    }
    this.updateCamera = function(nt) {
      if (i === null) return;
      let ft = nt.near, Lt = nt.far;
      m.texture !== null && (m.depthNear > 0 && (ft = m.depthNear), m.depthFar > 0 && (Lt = m.depthFar)), S.near = U.near = L.near = ft, S.far = U.far = L.far = Lt, (P !== S.near || G !== S.far) && (i.updateRenderState({
        depthNear: S.near,
        depthFar: S.far
      }), P = S.near, G = S.far), L.layers.mask = nt.layers.mask | 2, U.layers.mask = nt.layers.mask | 4, S.layers.mask = L.layers.mask | U.layers.mask;
      const vt = nt.parent, pt = S.cameras;
      ct(S, vt);
      for (let Wt = 0; Wt < pt.length; Wt++)
        ct(pt[Wt], vt);
      pt.length === 2 ? Z(S, L, U) : S.projectionMatrix.copy(L.projectionMatrix), gt(nt, S, vt);
    };
    function gt(nt, ft, Lt) {
      Lt === null ? nt.matrix.copy(ft.matrixWorld) : (nt.matrix.copy(Lt.matrixWorld), nt.matrix.invert(), nt.matrix.multiply(ft.matrixWorld)), nt.matrix.decompose(nt.position, nt.quaternion, nt.scale), nt.updateMatrixWorld(!0), nt.projectionMatrix.copy(ft.projectionMatrix), nt.projectionMatrixInverse.copy(ft.projectionMatrixInverse), nt.isPerspectiveCamera && (nt.fov = ol * 2 * Math.atan(1 / nt.projectionMatrix.elements[5]), nt.zoom = 1);
    }
    this.getCamera = function() {
      return S;
    }, this.getFoveation = function() {
      if (!(f === null && g === null))
        return l;
    }, this.setFoveation = function(nt) {
      l = nt, f !== null && (f.fixedFoveation = nt), g !== null && g.fixedFoveation !== void 0 && (g.fixedFoveation = nt);
    }, this.hasDepthSensing = function() {
      return m.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return m.getMesh(S);
    };
    let Ct = null;
    function qt(nt, ft) {
      if (h = ft.getViewerPose(c || o), _ = ft, h !== null) {
        const Lt = h.views;
        g !== null && (t.setRenderTargetFramebuffer(M, g.framebuffer), t.setRenderTarget(M));
        let vt = !1;
        Lt.length !== S.cameras.length && (S.cameras.length = 0, vt = !0);
        for (let Wt = 0; Wt < Lt.length; Wt++) {
          const Vt = Lt[Wt];
          let ee = null;
          if (g !== null)
            ee = g.getViewport(Vt);
          else {
            const at = u.getViewSubImage(f, Vt);
            ee = at.viewport, Wt === 0 && (t.setRenderTargetTextures(
              M,
              at.colorTexture,
              f.ignoreDepthValues ? void 0 : at.depthStencilTexture
            ), t.setRenderTarget(M));
          }
          let rt = E[Wt];
          rt === void 0 && (rt = new vn(), rt.layers.enable(Wt), rt.viewport = new me(), E[Wt] = rt), rt.matrix.fromArray(Vt.transform.matrix), rt.matrix.decompose(rt.position, rt.quaternion, rt.scale), rt.projectionMatrix.fromArray(Vt.projectionMatrix), rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(), rt.viewport.set(ee.x, ee.y, ee.width, ee.height), Wt === 0 && (S.matrix.copy(rt.matrix), S.matrix.decompose(S.position, S.quaternion, S.scale)), vt === !0 && S.cameras.push(rt);
        }
        const pt = i.enabledFeatures;
        if (pt && pt.includes("depth-sensing")) {
          const Wt = u.getDepthInformation(Lt[0]);
          Wt && Wt.isValid && Wt.texture && m.init(t, Wt, i.renderState);
        }
      }
      for (let Lt = 0; Lt < y.length; Lt++) {
        const vt = x[Lt], pt = y[Lt];
        vt !== null && pt !== void 0 && pt.update(vt, ft, c || o);
      }
      Ct && Ct(nt, ft), ft.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: ft }), _ = null;
    }
    const re = new Bu();
    re.setAnimationLoop(qt), this.setAnimationLoop = function(nt) {
      Ct = nt;
    }, this.dispose = function() {
    };
  }
}
const Di = /* @__PURE__ */ new Nn(), Gg = /* @__PURE__ */ new ve();
function Vg(s, t) {
  function e(p, d) {
    p.matrixAutoUpdate === !0 && p.updateMatrix(), d.value.copy(p.matrix);
  }
  function n(p, d) {
    d.color.getRGB(p.fogColor.value, Iu(s)), d.isFog ? (p.fogNear.value = d.near, p.fogFar.value = d.far) : d.isFogExp2 && (p.fogDensity.value = d.density);
  }
  function i(p, d, M, y, x) {
    d.isMeshBasicMaterial || d.isMeshLambertMaterial ? r(p, d) : d.isMeshToonMaterial ? (r(p, d), u(p, d)) : d.isMeshPhongMaterial ? (r(p, d), h(p, d)) : d.isMeshStandardMaterial ? (r(p, d), f(p, d), d.isMeshPhysicalMaterial && g(p, d, x)) : d.isMeshMatcapMaterial ? (r(p, d), _(p, d)) : d.isMeshDepthMaterial ? r(p, d) : d.isMeshDistanceMaterial ? (r(p, d), m(p, d)) : d.isMeshNormalMaterial ? r(p, d) : d.isLineBasicMaterial ? (o(p, d), d.isLineDashedMaterial && a(p, d)) : d.isPointsMaterial ? l(p, d, M, y) : d.isSpriteMaterial ? c(p, d) : d.isShadowMaterial ? (p.color.value.copy(d.color), p.opacity.value = d.opacity) : d.isShaderMaterial && (d.uniformsNeedUpdate = !1);
  }
  function r(p, d) {
    p.opacity.value = d.opacity, d.color && p.diffuse.value.copy(d.color), d.emissive && p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity), d.map && (p.map.value = d.map, e(d.map, p.mapTransform)), d.alphaMap && (p.alphaMap.value = d.alphaMap, e(d.alphaMap, p.alphaMapTransform)), d.bumpMap && (p.bumpMap.value = d.bumpMap, e(d.bumpMap, p.bumpMapTransform), p.bumpScale.value = d.bumpScale, d.side === 1 && (p.bumpScale.value *= -1)), d.normalMap && (p.normalMap.value = d.normalMap, e(d.normalMap, p.normalMapTransform), p.normalScale.value.copy(d.normalScale), d.side === 1 && p.normalScale.value.negate()), d.displacementMap && (p.displacementMap.value = d.displacementMap, e(d.displacementMap, p.displacementMapTransform), p.displacementScale.value = d.displacementScale, p.displacementBias.value = d.displacementBias), d.emissiveMap && (p.emissiveMap.value = d.emissiveMap, e(d.emissiveMap, p.emissiveMapTransform)), d.specularMap && (p.specularMap.value = d.specularMap, e(d.specularMap, p.specularMapTransform)), d.alphaTest > 0 && (p.alphaTest.value = d.alphaTest);
    const M = t.get(d), y = M.envMap, x = M.envMapRotation;
    y && (p.envMap.value = y, Di.copy(x), Di.x *= -1, Di.y *= -1, Di.z *= -1, y.isCubeTexture && y.isRenderTargetTexture === !1 && (Di.y *= -1, Di.z *= -1), p.envMapRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(Di)), p.flipEnvMap.value = y.isCubeTexture && y.isRenderTargetTexture === !1 ? -1 : 1, p.reflectivity.value = d.reflectivity, p.ior.value = d.ior, p.refractionRatio.value = d.refractionRatio), d.lightMap && (p.lightMap.value = d.lightMap, p.lightMapIntensity.value = d.lightMapIntensity, e(d.lightMap, p.lightMapTransform)), d.aoMap && (p.aoMap.value = d.aoMap, p.aoMapIntensity.value = d.aoMapIntensity, e(d.aoMap, p.aoMapTransform));
  }
  function o(p, d) {
    p.diffuse.value.copy(d.color), p.opacity.value = d.opacity, d.map && (p.map.value = d.map, e(d.map, p.mapTransform));
  }
  function a(p, d) {
    p.dashSize.value = d.dashSize, p.totalSize.value = d.dashSize + d.gapSize, p.scale.value = d.scale;
  }
  function l(p, d, M, y) {
    p.diffuse.value.copy(d.color), p.opacity.value = d.opacity, p.size.value = d.size * M, p.scale.value = y * 0.5, d.map && (p.map.value = d.map, e(d.map, p.uvTransform)), d.alphaMap && (p.alphaMap.value = d.alphaMap, e(d.alphaMap, p.alphaMapTransform)), d.alphaTest > 0 && (p.alphaTest.value = d.alphaTest);
  }
  function c(p, d) {
    p.diffuse.value.copy(d.color), p.opacity.value = d.opacity, p.rotation.value = d.rotation, d.map && (p.map.value = d.map, e(d.map, p.mapTransform)), d.alphaMap && (p.alphaMap.value = d.alphaMap, e(d.alphaMap, p.alphaMapTransform)), d.alphaTest > 0 && (p.alphaTest.value = d.alphaTest);
  }
  function h(p, d) {
    p.specular.value.copy(d.specular), p.shininess.value = Math.max(d.shininess, 1e-4);
  }
  function u(p, d) {
    d.gradientMap && (p.gradientMap.value = d.gradientMap);
  }
  function f(p, d) {
    p.metalness.value = d.metalness, d.metalnessMap && (p.metalnessMap.value = d.metalnessMap, e(d.metalnessMap, p.metalnessMapTransform)), p.roughness.value = d.roughness, d.roughnessMap && (p.roughnessMap.value = d.roughnessMap, e(d.roughnessMap, p.roughnessMapTransform)), d.envMap && (p.envMapIntensity.value = d.envMapIntensity);
  }
  function g(p, d, M) {
    p.ior.value = d.ior, d.sheen > 0 && (p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen), p.sheenRoughness.value = d.sheenRoughness, d.sheenColorMap && (p.sheenColorMap.value = d.sheenColorMap, e(d.sheenColorMap, p.sheenColorMapTransform)), d.sheenRoughnessMap && (p.sheenRoughnessMap.value = d.sheenRoughnessMap, e(d.sheenRoughnessMap, p.sheenRoughnessMapTransform))), d.clearcoat > 0 && (p.clearcoat.value = d.clearcoat, p.clearcoatRoughness.value = d.clearcoatRoughness, d.clearcoatMap && (p.clearcoatMap.value = d.clearcoatMap, e(d.clearcoatMap, p.clearcoatMapTransform)), d.clearcoatRoughnessMap && (p.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap, e(d.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)), d.clearcoatNormalMap && (p.clearcoatNormalMap.value = d.clearcoatNormalMap, e(d.clearcoatNormalMap, p.clearcoatNormalMapTransform), p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale), d.side === 1 && p.clearcoatNormalScale.value.negate())), d.dispersion > 0 && (p.dispersion.value = d.dispersion), d.iridescence > 0 && (p.iridescence.value = d.iridescence, p.iridescenceIOR.value = d.iridescenceIOR, p.iridescenceThicknessMinimum.value = d.iridescenceThicknessRange[0], p.iridescenceThicknessMaximum.value = d.iridescenceThicknessRange[1], d.iridescenceMap && (p.iridescenceMap.value = d.iridescenceMap, e(d.iridescenceMap, p.iridescenceMapTransform)), d.iridescenceThicknessMap && (p.iridescenceThicknessMap.value = d.iridescenceThicknessMap, e(d.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))), d.transmission > 0 && (p.transmission.value = d.transmission, p.transmissionSamplerMap.value = M.texture, p.transmissionSamplerSize.value.set(M.width, M.height), d.transmissionMap && (p.transmissionMap.value = d.transmissionMap, e(d.transmissionMap, p.transmissionMapTransform)), p.thickness.value = d.thickness, d.thicknessMap && (p.thicknessMap.value = d.thicknessMap, e(d.thicknessMap, p.thicknessMapTransform)), p.attenuationDistance.value = d.attenuationDistance, p.attenuationColor.value.copy(d.attenuationColor)), d.anisotropy > 0 && (p.anisotropyVector.value.set(d.anisotropy * Math.cos(d.anisotropyRotation), d.anisotropy * Math.sin(d.anisotropyRotation)), d.anisotropyMap && (p.anisotropyMap.value = d.anisotropyMap, e(d.anisotropyMap, p.anisotropyMapTransform))), p.specularIntensity.value = d.specularIntensity, p.specularColor.value.copy(d.specularColor), d.specularColorMap && (p.specularColorMap.value = d.specularColorMap, e(d.specularColorMap, p.specularColorMapTransform)), d.specularIntensityMap && (p.specularIntensityMap.value = d.specularIntensityMap, e(d.specularIntensityMap, p.specularIntensityMapTransform));
  }
  function _(p, d) {
    d.matcap && (p.matcap.value = d.matcap);
  }
  function m(p, d) {
    const M = t.get(d).light;
    p.referencePosition.value.setFromMatrixPosition(M.matrixWorld), p.nearDistance.value = M.shadow.camera.near, p.farDistance.value = M.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: i
  };
}
function Hg(s, t, e, n) {
  let i = {}, r = {}, o = [];
  const a = s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(M, y) {
    const x = y.program;
    n.uniformBlockBinding(M, x);
  }
  function c(M, y) {
    let x = i[M.id];
    x === void 0 && (_(M), x = h(M), i[M.id] = x, M.addEventListener("dispose", p));
    const N = y.program;
    n.updateUBOMapping(M, N);
    const R = t.render.frame;
    r[M.id] !== R && (f(M), r[M.id] = R);
  }
  function h(M) {
    const y = u();
    M.__bindingPointIndex = y;
    const x = s.createBuffer(), N = M.__size, R = M.usage;
    return s.bindBuffer(s.UNIFORM_BUFFER, x), s.bufferData(s.UNIFORM_BUFFER, N, R), s.bindBuffer(s.UNIFORM_BUFFER, null), s.bindBufferBase(s.UNIFORM_BUFFER, y, x), x;
  }
  function u() {
    for (let M = 0; M < a; M++)
      if (o.indexOf(M) === -1)
        return o.push(M), M;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(M) {
    const y = i[M.id], x = M.uniforms, N = M.__cache;
    s.bindBuffer(s.UNIFORM_BUFFER, y);
    for (let R = 0, L = x.length; R < L; R++) {
      const U = Array.isArray(x[R]) ? x[R] : [x[R]];
      for (let E = 0, S = U.length; E < S; E++) {
        const P = U[E];
        if (g(P, R, E, N) === !0) {
          const G = P.__offset, z = Array.isArray(P.value) ? P.value : [P.value];
          let H = 0;
          for (let K = 0; K < z.length; K++) {
            const q = z[K], st = m(q);
            typeof q == "number" || typeof q == "boolean" ? (P.__data[0] = q, s.bufferSubData(s.UNIFORM_BUFFER, G + H, P.__data)) : q.isMatrix3 ? (P.__data[0] = q.elements[0], P.__data[1] = q.elements[1], P.__data[2] = q.elements[2], P.__data[3] = 0, P.__data[4] = q.elements[3], P.__data[5] = q.elements[4], P.__data[6] = q.elements[5], P.__data[7] = 0, P.__data[8] = q.elements[6], P.__data[9] = q.elements[7], P.__data[10] = q.elements[8], P.__data[11] = 0) : (q.toArray(P.__data, H), H += st.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          s.bufferSubData(s.UNIFORM_BUFFER, G, P.__data);
        }
      }
    }
    s.bindBuffer(s.UNIFORM_BUFFER, null);
  }
  function g(M, y, x, N) {
    const R = M.value, L = y + "_" + x;
    if (N[L] === void 0)
      return typeof R == "number" || typeof R == "boolean" ? N[L] = R : N[L] = R.clone(), !0;
    {
      const U = N[L];
      if (typeof R == "number" || typeof R == "boolean") {
        if (U !== R)
          return N[L] = R, !0;
      } else if (U.equals(R) === !1)
        return U.copy(R), !0;
    }
    return !1;
  }
  function _(M) {
    const y = M.uniforms;
    let x = 0;
    const N = 16;
    for (let L = 0, U = y.length; L < U; L++) {
      const E = Array.isArray(y[L]) ? y[L] : [y[L]];
      for (let S = 0, P = E.length; S < P; S++) {
        const G = E[S], z = Array.isArray(G.value) ? G.value : [G.value];
        for (let H = 0, K = z.length; H < K; H++) {
          const q = z[H], st = m(q), Z = x % N, ct = Z % st.boundary, gt = Z + ct;
          x += ct, gt !== 0 && N - gt < st.storage && (x += N - gt), G.__data = new Float32Array(st.storage / Float32Array.BYTES_PER_ELEMENT), G.__offset = x, x += st.storage;
        }
      }
    }
    const R = x % N;
    return R > 0 && (x += N - R), M.__size = x, M.__cache = {}, this;
  }
  function m(M) {
    const y = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof M == "number" || typeof M == "boolean" ? (y.boundary = 4, y.storage = 4) : M.isVector2 ? (y.boundary = 8, y.storage = 8) : M.isVector3 || M.isColor ? (y.boundary = 16, y.storage = 12) : M.isVector4 ? (y.boundary = 16, y.storage = 16) : M.isMatrix3 ? (y.boundary = 48, y.storage = 48) : M.isMatrix4 ? (y.boundary = 64, y.storage = 64) : M.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", M), y;
  }
  function p(M) {
    const y = M.target;
    y.removeEventListener("dispose", p);
    const x = o.indexOf(y.__bindingPointIndex);
    o.splice(x, 1), s.deleteBuffer(i[y.id]), delete i[y.id], delete r[y.id];
  }
  function d() {
    for (const M in i)
      s.deleteBuffer(i[M]);
    o = [], i = {}, r = {};
  }
  return {
    bind: l,
    update: c,
    dispose: d
  };
}
class Wg {
  constructor(t = {}) {
    const {
      canvas: e = Ld(),
      context: n = null,
      depth: i = !0,
      stencil: r = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reverseDepthBuffer: f = !1
    } = t;
    this.isWebGLRenderer = !0;
    let g;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      g = n.getContextAttributes().alpha;
    } else
      g = o;
    const _ = new Uint32Array(4), m = new Int32Array(4);
    let p = null, d = null;
    const M = [], y = [];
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
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Le, this.toneMapping = 0, this.toneMappingExposure = 1;
    const x = this;
    let N = !1, R = 0, L = 0, U = null, E = -1, S = null;
    const P = new me(), G = new me();
    let z = null;
    const H = new dt(0);
    let K = 0, q = e.width, st = e.height, Z = 1, ct = null, gt = null;
    const Ct = new me(0, 0, q, st), qt = new me(0, 0, q, st);
    let re = !1;
    const nt = new gl();
    let ft = !1, Lt = !1;
    const vt = new ve(), pt = new ve(), Wt = new b(), Vt = new me(), ee = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let rt = !1;
    function at() {
      return U === null ? Z : 1;
    }
    let D = n;
    function St(T, O) {
      return e.getContext(T, O);
    }
    try {
      const T = {
        alpha: !0,
        depth: i,
        stencil: r,
        antialias: a,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r170"), e.addEventListener("webglcontextlost", ot, !1), e.addEventListener("webglcontextrestored", Rt, !1), e.addEventListener("webglcontextcreationerror", At, !1), D === null) {
        const O = "webgl2";
        if (D = St(O, T), D === null)
          throw St(O) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (T) {
      throw console.error("THREE.WebGLRenderer: " + T.message), T;
    }
    let tt, Mt, ht, Ft, Pt, C, w, W, et, lt, Q, Bt, wt, Dt, oe, ut, Ut, Yt, Zt, It, Kt, jt, _e, B;
    function bt() {
      tt = new Zm(D), tt.init(), jt = new Ig(D, tt), Mt = new Hm(D, tt, t, jt), ht = new Dg(D, tt), Mt.reverseDepthBuffer && f && ht.buffers.depth.setReversed(!0), Ft = new Jm(D), Pt = new gg(), C = new Fg(D, tt, ht, Pt, Mt, jt, Ft), w = new Xm(x), W = new $m(x), et = new rf(D), _e = new Gm(D, et), lt = new jm(D, et, Ft, _e), Q = new t0(D, lt, et, Ft), Zt = new Qm(D, Mt, C), ut = new Wm(Pt), Bt = new mg(x, w, W, tt, Mt, _e, ut), wt = new Vg(x, Pt), Dt = new _g(), oe = new bg(tt), Yt = new km(x, w, W, ht, Q, g, l), Ut = new Rg(x, Q, Mt), B = new Hg(D, Ft, Mt, ht), It = new Vm(D, tt, Ft), Kt = new Km(D, tt, Ft), Ft.programs = Bt.programs, x.capabilities = Mt, x.extensions = tt, x.properties = Pt, x.renderLists = Dt, x.shadowMap = Ut, x.state = ht, x.info = Ft;
    }
    bt();
    const J = new kg(x, D);
    this.xr = J, this.getContext = function() {
      return D;
    }, this.getContextAttributes = function() {
      return D.getContextAttributes();
    }, this.forceContextLoss = function() {
      const T = tt.get("WEBGL_lose_context");
      T && T.loseContext();
    }, this.forceContextRestore = function() {
      const T = tt.get("WEBGL_lose_context");
      T && T.restoreContext();
    }, this.getPixelRatio = function() {
      return Z;
    }, this.setPixelRatio = function(T) {
      T !== void 0 && (Z = T, this.setSize(q, st, !1));
    }, this.getSize = function(T) {
      return T.set(q, st);
    }, this.setSize = function(T, O, $ = !0) {
      if (J.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      q = T, st = O, e.width = Math.floor(T * Z), e.height = Math.floor(O * Z), $ === !0 && (e.style.width = T + "px", e.style.height = O + "px"), this.setViewport(0, 0, T, O);
    }, this.getDrawingBufferSize = function(T) {
      return T.set(q * Z, st * Z).floor();
    }, this.setDrawingBufferSize = function(T, O, $) {
      q = T, st = O, Z = $, e.width = Math.floor(T * $), e.height = Math.floor(O * $), this.setViewport(0, 0, T, O);
    }, this.getCurrentViewport = function(T) {
      return T.copy(P);
    }, this.getViewport = function(T) {
      return T.copy(Ct);
    }, this.setViewport = function(T, O, $, Y) {
      T.isVector4 ? Ct.set(T.x, T.y, T.z, T.w) : Ct.set(T, O, $, Y), ht.viewport(P.copy(Ct).multiplyScalar(Z).round());
    }, this.getScissor = function(T) {
      return T.copy(qt);
    }, this.setScissor = function(T, O, $, Y) {
      T.isVector4 ? qt.set(T.x, T.y, T.z, T.w) : qt.set(T, O, $, Y), ht.scissor(G.copy(qt).multiplyScalar(Z).round());
    }, this.getScissorTest = function() {
      return re;
    }, this.setScissorTest = function(T) {
      ht.setScissorTest(re = T);
    }, this.setOpaqueSort = function(T) {
      ct = T;
    }, this.setTransparentSort = function(T) {
      gt = T;
    }, this.getClearColor = function(T) {
      return T.copy(Yt.getClearColor());
    }, this.setClearColor = function() {
      Yt.setClearColor.apply(Yt, arguments);
    }, this.getClearAlpha = function() {
      return Yt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Yt.setClearAlpha.apply(Yt, arguments);
    }, this.clear = function(T = !0, O = !0, $ = !0) {
      let Y = 0;
      if (T) {
        let k = !1;
        if (U !== null) {
          const mt = U.texture.format;
          k = mt === 1033 || mt === 1031 || mt === 1029;
        }
        if (k) {
          const mt = U.texture.type, Et = mt === 1009 || mt === 1014 || mt === 1012 || mt === 1020 || mt === 1017 || mt === 1018, Ot = Yt.getClearColor(), Nt = Yt.getClearAlpha(), $t = Ot.r, Qt = Ot.g, Gt = Ot.b;
          Et ? (_[0] = $t, _[1] = Qt, _[2] = Gt, _[3] = Nt, D.clearBufferuiv(D.COLOR, 0, _)) : (m[0] = $t, m[1] = Qt, m[2] = Gt, m[3] = Nt, D.clearBufferiv(D.COLOR, 0, m));
        } else
          Y |= D.COLOR_BUFFER_BIT;
      }
      O && (Y |= D.DEPTH_BUFFER_BIT), $ && (Y |= D.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), D.clear(Y);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", ot, !1), e.removeEventListener("webglcontextrestored", Rt, !1), e.removeEventListener("webglcontextcreationerror", At, !1), Dt.dispose(), oe.dispose(), Pt.dispose(), w.dispose(), W.dispose(), Q.dispose(), _e.dispose(), B.dispose(), Bt.dispose(), J.dispose(), J.removeEventListener("sessionstart", Ps), J.removeEventListener("sessionend", Oi), He.stop();
    };
    function ot(T) {
      T.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), N = !0;
    }
    function Rt() {
      console.log("THREE.WebGLRenderer: Context Restored."), N = !1;
      const T = Ft.autoReset, O = Ut.enabled, $ = Ut.autoUpdate, Y = Ut.needsUpdate, k = Ut.type;
      bt(), Ft.autoReset = T, Ut.enabled = O, Ut.autoUpdate = $, Ut.needsUpdate = Y, Ut.type = k;
    }
    function At(T) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", T.statusMessage);
    }
    function Jt(T) {
      const O = T.target;
      O.removeEventListener("dispose", Jt), De(O);
    }
    function De(T) {
      Fe(T), Pt.remove(T);
    }
    function Fe(T) {
      const O = Pt.get(T).programs;
      O !== void 0 && (O.forEach(function($) {
        Bt.releaseProgram($);
      }), T.isShaderMaterial && Bt.releaseShaderCache(T));
    }
    this.renderBufferDirect = function(T, O, $, Y, k, mt) {
      O === null && (O = ee);
      const Et = k.isMesh && k.matrixWorld.determinant() < 0, Ot = vr(T, O, $, Y, k);
      ht.setMaterial(Y, Et);
      let Nt = $.index, $t = 1;
      if (Y.wireframe === !0) {
        if (Nt = lt.getWireframeAttribute($), Nt === void 0) return;
        $t = 2;
      }
      const Qt = $.drawRange, Gt = $.attributes.position;
      let ae = Qt.start * $t, xe = (Qt.start + Qt.count) * $t;
      mt !== null && (ae = Math.max(ae, mt.start * $t), xe = Math.min(xe, (mt.start + mt.count) * $t)), Nt !== null ? (ae = Math.max(ae, 0), xe = Math.min(xe, Nt.count)) : Gt != null && (ae = Math.max(ae, 0), xe = Math.min(xe, Gt.count));
      const ye = xe - ae;
      if (ye < 0 || ye === 1 / 0) return;
      _e.setup(k, Y, Ot, $, Nt);
      let Re, ue = It;
      if (Nt !== null && (Re = et.get(Nt), ue = Kt, ue.setIndex(Re)), k.isMesh)
        Y.wireframe === !0 ? (ht.setLineWidth(Y.wireframeLinewidth * at()), ue.setMode(D.LINES)) : ue.setMode(D.TRIANGLES);
      else if (k.isLine) {
        let kt = Y.linewidth;
        kt === void 0 && (kt = 1), ht.setLineWidth(kt * at()), k.isLineSegments ? ue.setMode(D.LINES) : k.isLineLoop ? ue.setMode(D.LINE_LOOP) : ue.setMode(D.LINE_STRIP);
      } else k.isPoints ? ue.setMode(D.POINTS) : k.isSprite && ue.setMode(D.TRIANGLES);
      if (k.isBatchedMesh)
        if (k._multiDrawInstances !== null)
          ue.renderMultiDrawInstances(k._multiDrawStarts, k._multiDrawCounts, k._multiDrawCount, k._multiDrawInstances);
        else if (tt.get("WEBGL_multi_draw"))
          ue.renderMultiDraw(k._multiDrawStarts, k._multiDrawCounts, k._multiDrawCount);
        else {
          const kt = k._multiDrawStarts, je = k._multiDrawCounts, fe = k._multiDrawCount, pn = Nt ? et.get(Nt).bytesPerElement : 1, zn = Pt.get(Y).currentProgram.getUniforms();
          for (let Ke = 0; Ke < fe; Ke++)
            zn.setValue(D, "_gl_DrawID", Ke), ue.render(kt[Ke] / pn, je[Ke]);
        }
      else if (k.isInstancedMesh)
        ue.renderInstances(ae, ye, k.count);
      else if ($.isInstancedBufferGeometry) {
        const kt = $._maxInstanceCount !== void 0 ? $._maxInstanceCount : 1 / 0, je = Math.min($.instanceCount, kt);
        ue.renderInstances(ae, ye, je);
      } else
        ue.render(ae, ye);
    };
    function de(T, O, $) {
      T.transparent === !0 && T.side === 2 && T.forceSinglePass === !1 ? (T.side = 1, T.needsUpdate = !0, ki(T, O, $), T.side = 0, T.needsUpdate = !0, ki(T, O, $), T.side = 2) : ki(T, O, $);
    }
    this.compile = function(T, O, $ = null) {
      $ === null && ($ = T), d = oe.get($), d.init(O), y.push(d), $.traverseVisible(function(k) {
        k.isLight && k.layers.test(O.layers) && (d.pushLight(k), k.castShadow && d.pushShadow(k));
      }), T !== $ && T.traverseVisible(function(k) {
        k.isLight && k.layers.test(O.layers) && (d.pushLight(k), k.castShadow && d.pushShadow(k));
      }), d.setupLights();
      const Y = /* @__PURE__ */ new Set();
      return T.traverse(function(k) {
        if (!(k.isMesh || k.isPoints || k.isLine || k.isSprite))
          return;
        const mt = k.material;
        if (mt)
          if (Array.isArray(mt))
            for (let Et = 0; Et < mt.length; Et++) {
              const Ot = mt[Et];
              de(Ot, $, k), Y.add(Ot);
            }
          else
            de(mt, $, k), Y.add(mt);
      }), y.pop(), d = null, Y;
    }, this.compileAsync = function(T, O, $ = null) {
      const Y = this.compile(T, O, $);
      return new Promise((k) => {
        function mt() {
          if (Y.forEach(function(Et) {
            Pt.get(Et).currentProgram.isReady() && Y.delete(Et);
          }), Y.size === 0) {
            k(T);
            return;
          }
          setTimeout(mt, 10);
        }
        tt.get("KHR_parallel_shader_compile") !== null ? mt() : setTimeout(mt, 10);
      });
    };
    let un = null;
    function fn(T) {
      un && un(T);
    }
    function Ps() {
      He.stop();
    }
    function Oi() {
      He.start();
    }
    const He = new Bu();
    He.setAnimationLoop(fn), typeof self < "u" && He.setContext(self), this.setAnimationLoop = function(T) {
      un = T, J.setAnimationLoop(T), T === null ? He.stop() : He.start();
    }, J.addEventListener("sessionstart", Ps), J.addEventListener("sessionend", Oi), this.render = function(T, O) {
      if (O !== void 0 && O.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (N === !0) return;
      if (T.matrixWorldAutoUpdate === !0 && T.updateMatrixWorld(), O.parent === null && O.matrixWorldAutoUpdate === !0 && O.updateMatrixWorld(), J.enabled === !0 && J.isPresenting === !0 && (J.cameraAutoUpdate === !0 && J.updateCamera(O), O = J.getCamera()), T.isScene === !0 && T.onBeforeRender(x, T, O, U), d = oe.get(T, y.length), d.init(O), y.push(d), pt.multiplyMatrices(O.projectionMatrix, O.matrixWorldInverse), nt.setFromProjectionMatrix(pt), Lt = this.localClippingEnabled, ft = ut.init(this.clippingPlanes, Lt), p = Dt.get(T, M.length), p.init(), M.push(p), J.enabled === !0 && J.isPresenting === !0) {
        const mt = x.xr.getDepthSensingMesh();
        mt !== null && Ds(mt, O, -1 / 0, x.sortObjects);
      }
      Ds(T, O, 0, x.sortObjects), p.finish(), x.sortObjects === !0 && p.sort(ct, gt), rt = J.enabled === !1 || J.isPresenting === !1 || J.hasDepthSensing() === !1, rt && Yt.addToRenderList(p, T), this.info.render.frame++, ft === !0 && ut.beginShadows();
      const $ = d.state.shadowsArray;
      Ut.render($, T, O), ft === !0 && ut.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const Y = p.opaque, k = p.transmissive;
      if (d.setupLights(), O.isArrayCamera) {
        const mt = O.cameras;
        if (k.length > 0)
          for (let Et = 0, Ot = mt.length; Et < Ot; Et++) {
            const Nt = mt[Et];
            vi(Y, k, T, Nt);
          }
        rt && Yt.render(T);
        for (let Et = 0, Ot = mt.length; Et < Ot; Et++) {
          const Nt = mt[Et];
          mr(p, T, Nt, Nt.viewport);
        }
      } else
        k.length > 0 && vi(Y, k, T, O), rt && Yt.render(T), mr(p, T, O);
      U !== null && (C.updateMultisampleRenderTarget(U), C.updateRenderTargetMipmap(U)), T.isScene === !0 && T.onAfterRender(x, T, O), _e.resetDefaultState(), E = -1, S = null, y.pop(), y.length > 0 ? (d = y[y.length - 1], ft === !0 && ut.setGlobalState(x.clippingPlanes, d.state.camera)) : d = null, M.pop(), M.length > 0 ? p = M[M.length - 1] : p = null;
    };
    function Ds(T, O, $, Y) {
      if (T.visible === !1) return;
      if (T.layers.test(O.layers)) {
        if (T.isGroup)
          $ = T.renderOrder;
        else if (T.isLOD)
          T.autoUpdate === !0 && T.update(O);
        else if (T.isLight)
          d.pushLight(T), T.castShadow && d.pushShadow(T);
        else if (T.isSprite) {
          if (!T.frustumCulled || nt.intersectsSprite(T)) {
            Y && Vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pt);
            const Et = Q.update(T), Ot = T.material;
            Ot.visible && p.push(T, Et, Ot, $, Vt.z, null);
          }
        } else if ((T.isMesh || T.isLine || T.isPoints) && (!T.frustumCulled || nt.intersectsObject(T))) {
          const Et = Q.update(T), Ot = T.material;
          if (Y && (T.boundingSphere !== void 0 ? (T.boundingSphere === null && T.computeBoundingSphere(), Vt.copy(T.boundingSphere.center)) : (Et.boundingSphere === null && Et.computeBoundingSphere(), Vt.copy(Et.boundingSphere.center)), Vt.applyMatrix4(T.matrixWorld).applyMatrix4(pt)), Array.isArray(Ot)) {
            const Nt = Et.groups;
            for (let $t = 0, Qt = Nt.length; $t < Qt; $t++) {
              const Gt = Nt[$t], ae = Ot[Gt.materialIndex];
              ae && ae.visible && p.push(T, Et, ae, $, Vt.z, Gt);
            }
          } else Ot.visible && p.push(T, Et, Ot, $, Vt.z, null);
        }
      }
      const mt = T.children;
      for (let Et = 0, Ot = mt.length; Et < Ot; Et++)
        Ds(mt[Et], O, $, Y);
    }
    function mr(T, O, $, Y) {
      const k = T.opaque, mt = T.transmissive, Et = T.transparent;
      d.setupLightsView($), ft === !0 && ut.setGlobalState(x.clippingPlanes, $), Y && ht.viewport(P.copy(Y)), k.length > 0 && ni(k, O, $), mt.length > 0 && ni(mt, O, $), Et.length > 0 && ni(Et, O, $), ht.buffers.depth.setTest(!0), ht.buffers.depth.setMask(!0), ht.buffers.color.setMask(!0), ht.setPolygonOffset(!1);
    }
    function vi(T, O, $, Y) {
      if (($.isScene === !0 ? $.overrideMaterial : null) !== null)
        return;
      d.state.transmissionRenderTarget[Y.id] === void 0 && (d.state.transmissionRenderTarget[Y.id] = new bn(1, 1, {
        generateMipmaps: !0,
        type: tt.has("EXT_color_buffer_half_float") || tt.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: pe.workingColorSpace
      }));
      const mt = d.state.transmissionRenderTarget[Y.id], Et = Y.viewport || P;
      mt.setSize(Et.z, Et.w);
      const Ot = x.getRenderTarget();
      x.setRenderTarget(mt), x.getClearColor(H), K = x.getClearAlpha(), K < 1 && x.setClearColor(16777215, 0.5), x.clear(), rt && Yt.render($);
      const Nt = x.toneMapping;
      x.toneMapping = 0;
      const $t = Y.viewport;
      if (Y.viewport !== void 0 && (Y.viewport = void 0), d.setupLightsView(Y), ft === !0 && ut.setGlobalState(x.clippingPlanes, Y), ni(T, $, Y), C.updateMultisampleRenderTarget(mt), C.updateRenderTargetMipmap(mt), tt.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Qt = !1;
        for (let Gt = 0, ae = O.length; Gt < ae; Gt++) {
          const xe = O[Gt], ye = xe.object, Re = xe.geometry, ue = xe.material, kt = xe.group;
          if (ue.side === 2 && ye.layers.test(Y.layers)) {
            const je = ue.side;
            ue.side = 1, ue.needsUpdate = !0, _i(ye, $, Y, Re, ue, kt), ue.side = je, ue.needsUpdate = !0, Qt = !0;
          }
        }
        Qt === !0 && (C.updateMultisampleRenderTarget(mt), C.updateRenderTargetMipmap(mt));
      }
      x.setRenderTarget(Ot), x.setClearColor(H, K), $t !== void 0 && (Y.viewport = $t), x.toneMapping = Nt;
    }
    function ni(T, O, $) {
      const Y = O.isScene === !0 ? O.overrideMaterial : null;
      for (let k = 0, mt = T.length; k < mt; k++) {
        const Et = T[k], Ot = Et.object, Nt = Et.geometry, $t = Y === null ? Et.material : Y, Qt = Et.group;
        Ot.layers.test($.layers) && _i(Ot, O, $, Nt, $t, Qt);
      }
    }
    function _i(T, O, $, Y, k, mt) {
      T.onBeforeRender(x, O, $, Y, k, mt), T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse, T.matrixWorld), T.normalMatrix.getNormalMatrix(T.modelViewMatrix), k.onBeforeRender(x, O, $, Y, T, mt), k.transparent === !0 && k.side === 2 && k.forceSinglePass === !1 ? (k.side = 1, k.needsUpdate = !0, x.renderBufferDirect($, O, Y, k, T, mt), k.side = 0, k.needsUpdate = !0, x.renderBufferDirect($, O, Y, k, T, mt), k.side = 2) : x.renderBufferDirect($, O, Y, k, T, mt), T.onAfterRender(x, O, $, Y, k, mt);
    }
    function ki(T, O, $) {
      O.isScene !== !0 && (O = ee);
      const Y = Pt.get(T), k = d.state.lights, mt = d.state.shadowsArray, Et = k.state.version, Ot = Bt.getParameters(T, k.state, mt, O, $), Nt = Bt.getProgramCacheKey(Ot);
      let $t = Y.programs;
      Y.environment = T.isMeshStandardMaterial ? O.environment : null, Y.fog = O.fog, Y.envMap = (T.isMeshStandardMaterial ? W : w).get(T.envMap || Y.environment), Y.envMapRotation = Y.environment !== null && T.envMap === null ? O.environmentRotation : T.envMapRotation, $t === void 0 && (T.addEventListener("dispose", Jt), $t = /* @__PURE__ */ new Map(), Y.programs = $t);
      let Qt = $t.get(Nt);
      if (Qt !== void 0) {
        if (Y.currentProgram === Qt && Y.lightsStateVersion === Et)
          return xi(T, Ot), Qt;
      } else
        Ot.uniforms = Bt.getUniforms(T), T.onBeforeCompile(Ot, x), Qt = Bt.acquireProgram(Ot, Nt), $t.set(Nt, Qt), Y.uniforms = Ot.uniforms;
      const Gt = Y.uniforms;
      return (!T.isShaderMaterial && !T.isRawShaderMaterial || T.clipping === !0) && (Gt.clippingPlanes = ut.uniform), xi(T, Ot), Y.needsLights = Fs(T), Y.lightsStateVersion = Et, Y.needsLights && (Gt.ambientLightColor.value = k.state.ambient, Gt.lightProbe.value = k.state.probe, Gt.directionalLights.value = k.state.directional, Gt.directionalLightShadows.value = k.state.directionalShadow, Gt.spotLights.value = k.state.spot, Gt.spotLightShadows.value = k.state.spotShadow, Gt.rectAreaLights.value = k.state.rectArea, Gt.ltc_1.value = k.state.rectAreaLTC1, Gt.ltc_2.value = k.state.rectAreaLTC2, Gt.pointLights.value = k.state.point, Gt.pointLightShadows.value = k.state.pointShadow, Gt.hemisphereLights.value = k.state.hemi, Gt.directionalShadowMap.value = k.state.directionalShadowMap, Gt.directionalShadowMatrix.value = k.state.directionalShadowMatrix, Gt.spotShadowMap.value = k.state.spotShadowMap, Gt.spotLightMatrix.value = k.state.spotLightMatrix, Gt.spotLightMap.value = k.state.spotLightMap, Gt.pointShadowMap.value = k.state.pointShadowMap, Gt.pointShadowMatrix.value = k.state.pointShadowMatrix), Y.currentProgram = Qt, Y.uniformsList = null, Qt;
    }
    function gr(T) {
      if (T.uniformsList === null) {
        const O = T.currentProgram.getUniforms();
        T.uniformsList = Co.seqWithValue(O.seq, T.uniforms);
      }
      return T.uniformsList;
    }
    function xi(T, O) {
      const $ = Pt.get(T);
      $.outputColorSpace = O.outputColorSpace, $.batching = O.batching, $.batchingColor = O.batchingColor, $.instancing = O.instancing, $.instancingColor = O.instancingColor, $.instancingMorph = O.instancingMorph, $.skinning = O.skinning, $.morphTargets = O.morphTargets, $.morphNormals = O.morphNormals, $.morphColors = O.morphColors, $.morphTargetsCount = O.morphTargetsCount, $.numClippingPlanes = O.numClippingPlanes, $.numIntersection = O.numClipIntersection, $.vertexAlphas = O.vertexAlphas, $.vertexTangents = O.vertexTangents, $.toneMapping = O.toneMapping;
    }
    function vr(T, O, $, Y, k) {
      O.isScene !== !0 && (O = ee), C.resetTextureUnits();
      const mt = O.fog, Et = Y.isMeshStandardMaterial ? O.environment : null, Ot = U === null ? x.outputColorSpace : U.isXRRenderTarget === !0 ? U.texture.colorSpace : Ts, Nt = (Y.isMeshStandardMaterial ? W : w).get(Y.envMap || Et), $t = Y.vertexColors === !0 && !!$.attributes.color && $.attributes.color.itemSize === 4, Qt = !!$.attributes.tangent && (!!Y.normalMap || Y.anisotropy > 0), Gt = !!$.morphAttributes.position, ae = !!$.morphAttributes.normal, xe = !!$.morphAttributes.color;
      let ye = 0;
      Y.toneMapped && (U === null || U.isXRRenderTarget === !0) && (ye = x.toneMapping);
      const Re = $.morphAttributes.position || $.morphAttributes.normal || $.morphAttributes.color, ue = Re !== void 0 ? Re.length : 0, kt = Pt.get(Y), je = d.state.lights;
      if (ft === !0 && (Lt === !0 || T !== S)) {
        const rn = T === S && Y.id === E;
        ut.setState(Y, T, rn);
      }
      let fe = !1;
      Y.version === kt.__version ? (kt.needsLights && kt.lightsStateVersion !== je.state.version || kt.outputColorSpace !== Ot || k.isBatchedMesh && kt.batching === !1 || !k.isBatchedMesh && kt.batching === !0 || k.isBatchedMesh && kt.batchingColor === !0 && k.colorTexture === null || k.isBatchedMesh && kt.batchingColor === !1 && k.colorTexture !== null || k.isInstancedMesh && kt.instancing === !1 || !k.isInstancedMesh && kt.instancing === !0 || k.isSkinnedMesh && kt.skinning === !1 || !k.isSkinnedMesh && kt.skinning === !0 || k.isInstancedMesh && kt.instancingColor === !0 && k.instanceColor === null || k.isInstancedMesh && kt.instancingColor === !1 && k.instanceColor !== null || k.isInstancedMesh && kt.instancingMorph === !0 && k.morphTexture === null || k.isInstancedMesh && kt.instancingMorph === !1 && k.morphTexture !== null || kt.envMap !== Nt || Y.fog === !0 && kt.fog !== mt || kt.numClippingPlanes !== void 0 && (kt.numClippingPlanes !== ut.numPlanes || kt.numIntersection !== ut.numIntersection) || kt.vertexAlphas !== $t || kt.vertexTangents !== Qt || kt.morphTargets !== Gt || kt.morphNormals !== ae || kt.morphColors !== xe || kt.toneMapping !== ye || kt.morphTargetsCount !== ue) && (fe = !0) : (fe = !0, kt.__version = Y.version);
      let pn = kt.currentProgram;
      fe === !0 && (pn = ki(Y, O, k));
      let zn = !1, Ke = !1, ii = !1;
      const we = pn.getUniforms(), _n = kt.uniforms;
      if (ht.useProgram(pn.program) && (zn = !0, Ke = !0, ii = !0), Y.id !== E && (E = Y.id, Ke = !0), zn || S !== T) {
        ht.buffers.depth.getReversed() ? (vt.copy(T.projectionMatrix), Id(vt), Ud(vt), we.setValue(D, "projectionMatrix", vt)) : we.setValue(D, "projectionMatrix", T.projectionMatrix), we.setValue(D, "viewMatrix", T.matrixWorldInverse);
        const En = we.map.cameraPosition;
        En !== void 0 && En.setValue(D, Wt.setFromMatrixPosition(T.matrixWorld)), Mt.logarithmicDepthBuffer && we.setValue(
          D,
          "logDepthBufFC",
          2 / (Math.log(T.far + 1) / Math.LN2)
        ), (Y.isMeshPhongMaterial || Y.isMeshToonMaterial || Y.isMeshLambertMaterial || Y.isMeshBasicMaterial || Y.isMeshStandardMaterial || Y.isShaderMaterial) && we.setValue(D, "isOrthographic", T.isOrthographicCamera === !0), S !== T && (S = T, Ke = !0, ii = !0);
      }
      if (k.isSkinnedMesh) {
        we.setOptional(D, k, "bindMatrix"), we.setOptional(D, k, "bindMatrixInverse");
        const rn = k.skeleton;
        rn && (rn.boneTexture === null && rn.computeBoneTexture(), we.setValue(D, "boneTexture", rn.boneTexture, C));
      }
      k.isBatchedMesh && (we.setOptional(D, k, "batchingTexture"), we.setValue(D, "batchingTexture", k._matricesTexture, C), we.setOptional(D, k, "batchingIdTexture"), we.setValue(D, "batchingIdTexture", k._indirectTexture, C), we.setOptional(D, k, "batchingColorTexture"), k._colorsTexture !== null && we.setValue(D, "batchingColorTexture", k._colorsTexture, C));
      const Dn = $.morphAttributes;
      if ((Dn.position !== void 0 || Dn.normal !== void 0 || Dn.color !== void 0) && Zt.update(k, $, pn), (Ke || kt.receiveShadow !== k.receiveShadow) && (kt.receiveShadow = k.receiveShadow, we.setValue(D, "receiveShadow", k.receiveShadow)), Y.isMeshGouraudMaterial && Y.envMap !== null && (_n.envMap.value = Nt, _n.flipEnvMap.value = Nt.isCubeTexture && Nt.isRenderTargetTexture === !1 ? -1 : 1), Y.isMeshStandardMaterial && Y.envMap === null && O.environment !== null && (_n.envMapIntensity.value = O.environmentIntensity), Ke && (we.setValue(D, "toneMappingExposure", x.toneMappingExposure), kt.needsLights && Ls(_n, ii), mt && Y.fog === !0 && wt.refreshFogUniforms(_n, mt), wt.refreshMaterialUniforms(_n, Y, Z, st, d.state.transmissionRenderTarget[T.id]), Co.upload(D, gr(kt), _n, C)), Y.isShaderMaterial && Y.uniformsNeedUpdate === !0 && (Co.upload(D, gr(kt), _n, C), Y.uniformsNeedUpdate = !1), Y.isSpriteMaterial && we.setValue(D, "center", k.center), we.setValue(D, "modelViewMatrix", k.modelViewMatrix), we.setValue(D, "normalMatrix", k.normalMatrix), we.setValue(D, "modelMatrix", k.matrixWorld), Y.isShaderMaterial || Y.isRawShaderMaterial) {
        const rn = Y.uniformsGroups;
        for (let En = 0, xn = rn.length; En < xn; En++) {
          const Is = rn[En];
          B.update(Is, pn), B.bind(Is, pn);
        }
      }
      return pn;
    }
    function Ls(T, O) {
      T.ambientLightColor.needsUpdate = O, T.lightProbe.needsUpdate = O, T.directionalLights.needsUpdate = O, T.directionalLightShadows.needsUpdate = O, T.pointLights.needsUpdate = O, T.pointLightShadows.needsUpdate = O, T.spotLights.needsUpdate = O, T.spotLightShadows.needsUpdate = O, T.rectAreaLights.needsUpdate = O, T.hemisphereLights.needsUpdate = O;
    }
    function Fs(T) {
      return T.isMeshLambertMaterial || T.isMeshToonMaterial || T.isMeshPhongMaterial || T.isMeshStandardMaterial || T.isShadowMaterial || T.isShaderMaterial && T.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return R;
    }, this.getActiveMipmapLevel = function() {
      return L;
    }, this.getRenderTarget = function() {
      return U;
    }, this.setRenderTargetTextures = function(T, O, $) {
      Pt.get(T.texture).__webglTexture = O, Pt.get(T.depthTexture).__webglTexture = $;
      const Y = Pt.get(T);
      Y.__hasExternalTextures = !0, Y.__autoAllocateDepthBuffer = $ === void 0, Y.__autoAllocateDepthBuffer || tt.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), Y.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(T, O) {
      const $ = Pt.get(T);
      $.__webglFramebuffer = O, $.__useDefaultFramebuffer = O === void 0;
    }, this.setRenderTarget = function(T, O = 0, $ = 0) {
      U = T, R = O, L = $;
      let Y = !0, k = null, mt = !1, Et = !1;
      if (T) {
        const Nt = Pt.get(T);
        if (Nt.__useDefaultFramebuffer !== void 0)
          ht.bindFramebuffer(D.FRAMEBUFFER, null), Y = !1;
        else if (Nt.__webglFramebuffer === void 0)
          C.setupRenderTarget(T);
        else if (Nt.__hasExternalTextures)
          C.rebindTextures(T, Pt.get(T.texture).__webglTexture, Pt.get(T.depthTexture).__webglTexture);
        else if (T.depthBuffer) {
          const Gt = T.depthTexture;
          if (Nt.__boundDepthTexture !== Gt) {
            if (Gt !== null && Pt.has(Gt) && (T.width !== Gt.image.width || T.height !== Gt.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            C.setupDepthRenderbuffer(T);
          }
        }
        const $t = T.texture;
        ($t.isData3DTexture || $t.isDataArrayTexture || $t.isCompressedArrayTexture) && (Et = !0);
        const Qt = Pt.get(T).__webglFramebuffer;
        T.isWebGLCubeRenderTarget ? (Array.isArray(Qt[O]) ? k = Qt[O][$] : k = Qt[O], mt = !0) : T.samples > 0 && C.useMultisampledRTT(T) === !1 ? k = Pt.get(T).__webglMultisampledFramebuffer : Array.isArray(Qt) ? k = Qt[$] : k = Qt, P.copy(T.viewport), G.copy(T.scissor), z = T.scissorTest;
      } else
        P.copy(Ct).multiplyScalar(Z).floor(), G.copy(qt).multiplyScalar(Z).floor(), z = re;
      if (ht.bindFramebuffer(D.FRAMEBUFFER, k) && Y && ht.drawBuffers(T, k), ht.viewport(P), ht.scissor(G), ht.setScissorTest(z), mt) {
        const Nt = Pt.get(T.texture);
        D.framebufferTexture2D(D.FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_CUBE_MAP_POSITIVE_X + O, Nt.__webglTexture, $);
      } else if (Et) {
        const Nt = Pt.get(T.texture), $t = O || 0;
        D.framebufferTextureLayer(D.FRAMEBUFFER, D.COLOR_ATTACHMENT0, Nt.__webglTexture, $ || 0, $t);
      }
      E = -1;
    }, this.readRenderTargetPixels = function(T, O, $, Y, k, mt, Et) {
      if (!(T && T.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Ot = Pt.get(T).__webglFramebuffer;
      if (T.isWebGLCubeRenderTarget && Et !== void 0 && (Ot = Ot[Et]), Ot) {
        ht.bindFramebuffer(D.FRAMEBUFFER, Ot);
        try {
          const Nt = T.texture, $t = Nt.format, Qt = Nt.type;
          if (!Mt.textureFormatReadable($t)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Mt.textureTypeReadable(Qt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          O >= 0 && O <= T.width - Y && $ >= 0 && $ <= T.height - k && D.readPixels(O, $, Y, k, jt.convert($t), jt.convert(Qt), mt);
        } finally {
          const Nt = U !== null ? Pt.get(U).__webglFramebuffer : null;
          ht.bindFramebuffer(D.FRAMEBUFFER, Nt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(T, O, $, Y, k, mt, Et) {
      if (!(T && T.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Ot = Pt.get(T).__webglFramebuffer;
      if (T.isWebGLCubeRenderTarget && Et !== void 0 && (Ot = Ot[Et]), Ot) {
        const Nt = T.texture, $t = Nt.format, Qt = Nt.type;
        if (!Mt.textureFormatReadable($t))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Mt.textureTypeReadable(Qt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (O >= 0 && O <= T.width - Y && $ >= 0 && $ <= T.height - k) {
          ht.bindFramebuffer(D.FRAMEBUFFER, Ot);
          const Gt = D.createBuffer();
          D.bindBuffer(D.PIXEL_PACK_BUFFER, Gt), D.bufferData(D.PIXEL_PACK_BUFFER, mt.byteLength, D.STREAM_READ), D.readPixels(O, $, Y, k, jt.convert($t), jt.convert(Qt), 0);
          const ae = U !== null ? Pt.get(U).__webglFramebuffer : null;
          ht.bindFramebuffer(D.FRAMEBUFFER, ae);
          const xe = D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return D.flush(), await Fd(D, xe, 4), D.bindBuffer(D.PIXEL_PACK_BUFFER, Gt), D.getBufferSubData(D.PIXEL_PACK_BUFFER, 0, mt), D.deleteBuffer(Gt), D.deleteSync(xe), mt;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(T, O = null, $ = 0) {
      T.isTexture !== !0 && (sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."), O = arguments[0] || null, T = arguments[1]);
      const Y = Math.pow(2, -$), k = Math.floor(T.image.width * Y), mt = Math.floor(T.image.height * Y), Et = O !== null ? O.x : 0, Ot = O !== null ? O.y : 0;
      C.setTexture2D(T, 0), D.copyTexSubImage2D(D.TEXTURE_2D, $, 0, 0, Et, Ot, k, mt), ht.unbindTexture();
    }, this.copyTextureToTexture = function(T, O, $ = null, Y = null, k = 0) {
      T.isTexture !== !0 && (sr("WebGLRenderer: copyTextureToTexture function signature has changed."), Y = arguments[0] || null, T = arguments[1], O = arguments[2], k = arguments[3] || 0, $ = null);
      let mt, Et, Ot, Nt, $t, Qt, Gt, ae, xe;
      const ye = T.isCompressedTexture ? T.mipmaps[k] : T.image;
      $ !== null ? (mt = $.max.x - $.min.x, Et = $.max.y - $.min.y, Ot = $.isBox3 ? $.max.z - $.min.z : 1, Nt = $.min.x, $t = $.min.y, Qt = $.isBox3 ? $.min.z : 0) : (mt = ye.width, Et = ye.height, Ot = ye.depth || 1, Nt = 0, $t = 0, Qt = 0), Y !== null ? (Gt = Y.x, ae = Y.y, xe = Y.z) : (Gt = 0, ae = 0, xe = 0);
      const Re = jt.convert(O.format), ue = jt.convert(O.type);
      let kt;
      O.isData3DTexture ? (C.setTexture3D(O, 0), kt = D.TEXTURE_3D) : O.isDataArrayTexture || O.isCompressedArrayTexture ? (C.setTexture2DArray(O, 0), kt = D.TEXTURE_2D_ARRAY) : (C.setTexture2D(O, 0), kt = D.TEXTURE_2D), D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL, O.flipY), D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL, O.premultiplyAlpha), D.pixelStorei(D.UNPACK_ALIGNMENT, O.unpackAlignment);
      const je = D.getParameter(D.UNPACK_ROW_LENGTH), fe = D.getParameter(D.UNPACK_IMAGE_HEIGHT), pn = D.getParameter(D.UNPACK_SKIP_PIXELS), zn = D.getParameter(D.UNPACK_SKIP_ROWS), Ke = D.getParameter(D.UNPACK_SKIP_IMAGES);
      D.pixelStorei(D.UNPACK_ROW_LENGTH, ye.width), D.pixelStorei(D.UNPACK_IMAGE_HEIGHT, ye.height), D.pixelStorei(D.UNPACK_SKIP_PIXELS, Nt), D.pixelStorei(D.UNPACK_SKIP_ROWS, $t), D.pixelStorei(D.UNPACK_SKIP_IMAGES, Qt);
      const ii = T.isDataArrayTexture || T.isData3DTexture, we = O.isDataArrayTexture || O.isData3DTexture;
      if (T.isRenderTargetTexture || T.isDepthTexture) {
        const _n = Pt.get(T), Dn = Pt.get(O), rn = Pt.get(_n.__renderTarget), En = Pt.get(Dn.__renderTarget);
        ht.bindFramebuffer(D.READ_FRAMEBUFFER, rn.__webglFramebuffer), ht.bindFramebuffer(D.DRAW_FRAMEBUFFER, En.__webglFramebuffer);
        for (let xn = 0; xn < Ot; xn++)
          ii && D.framebufferTextureLayer(D.READ_FRAMEBUFFER, D.COLOR_ATTACHMENT0, Pt.get(T).__webglTexture, k, Qt + xn), T.isDepthTexture ? (we && D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER, D.COLOR_ATTACHMENT0, Pt.get(O).__webglTexture, k, xe + xn), D.blitFramebuffer(Nt, $t, mt, Et, Gt, ae, mt, Et, D.DEPTH_BUFFER_BIT, D.NEAREST)) : we ? D.copyTexSubImage3D(kt, k, Gt, ae, xe + xn, Nt, $t, mt, Et) : D.copyTexSubImage2D(kt, k, Gt, ae, xe + xn, Nt, $t, mt, Et);
        ht.bindFramebuffer(D.READ_FRAMEBUFFER, null), ht.bindFramebuffer(D.DRAW_FRAMEBUFFER, null);
      } else
        we ? T.isDataTexture || T.isData3DTexture ? D.texSubImage3D(kt, k, Gt, ae, xe, mt, Et, Ot, Re, ue, ye.data) : O.isCompressedArrayTexture ? D.compressedTexSubImage3D(kt, k, Gt, ae, xe, mt, Et, Ot, Re, ye.data) : D.texSubImage3D(kt, k, Gt, ae, xe, mt, Et, Ot, Re, ue, ye) : T.isDataTexture ? D.texSubImage2D(D.TEXTURE_2D, k, Gt, ae, mt, Et, Re, ue, ye.data) : T.isCompressedTexture ? D.compressedTexSubImage2D(D.TEXTURE_2D, k, Gt, ae, ye.width, ye.height, Re, ye.data) : D.texSubImage2D(D.TEXTURE_2D, k, Gt, ae, mt, Et, Re, ue, ye);
      D.pixelStorei(D.UNPACK_ROW_LENGTH, je), D.pixelStorei(D.UNPACK_IMAGE_HEIGHT, fe), D.pixelStorei(D.UNPACK_SKIP_PIXELS, pn), D.pixelStorei(D.UNPACK_SKIP_ROWS, zn), D.pixelStorei(D.UNPACK_SKIP_IMAGES, Ke), k === 0 && O.generateMipmaps && D.generateMipmap(kt), ht.unbindTexture();
    }, this.copyTextureToTexture3D = function(T, O, $ = null, Y = null, k = 0) {
      return T.isTexture !== !0 && (sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."), $ = arguments[0] || null, Y = arguments[1] || null, T = arguments[2], O = arguments[3], k = arguments[4] || 0), sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(T, O, $, Y, k);
    }, this.initRenderTarget = function(T) {
      Pt.get(T).__webglFramebuffer === void 0 && C.setupRenderTarget(T);
    }, this.initTexture = function(T) {
      T.isCubeTexture ? C.setTextureCube(T, 0) : T.isData3DTexture ? C.setTexture3D(T, 0) : T.isDataArrayTexture || T.isCompressedArrayTexture ? C.setTexture2DArray(T, 0) : C.setTexture2D(T, 0), ht.unbindTexture();
    }, this.resetState = function() {
      R = 0, L = 0, U = null, ht.reset(), _e.reset();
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
    e.drawingBufferColorspace = pe._getDrawingBufferColorSpace(t), e.unpackColorSpace = pe._getUnpackColorSpace();
  }
}
class Kn {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = !0, this.name = "", this.color = new dt(t), this.density = e;
  }
  clone() {
    return new Kn(this.color, this.density);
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
class xl extends Ue {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Nn(), this.environmentIntensity = 1, this.environmentRotation = new Nn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class Xg {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRanges = [], this.version = 0, this.uuid = ti();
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
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = ti()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = ti()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const on = /* @__PURE__ */ new b();
class Fo {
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
      on.fromBufferAttribute(this, e), on.applyMatrix4(t), this.setXYZ(e, on.x, on.y, on.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      on.fromBufferAttribute(this, e), on.applyNormalMatrix(t), this.setXYZ(e, on.x, on.y, on.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      on.fromBufferAttribute(this, e), on.transformDirection(t), this.setXYZ(e, on.x, on.y, on.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = Un(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = be(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = be(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = be(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = be(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = be(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = Un(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = Un(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = Un(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = Un(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = be(e, this.array), n = be(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = be(e, this.array), n = be(n, this.array), i = be(i, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = be(e, this.array), n = be(n, this.array), i = be(i, this.array), r = be(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this.data.array[t + 3] = r, this;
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
      return new Ce(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new Fo(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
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
class Zn extends gi {
  static get type() {
    return "SpriteMaterial";
  }
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.color = new dt(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let fs;
const js = /* @__PURE__ */ new b(), ps = /* @__PURE__ */ new b(), ms = /* @__PURE__ */ new b(), gs = /* @__PURE__ */ new it(), Ks = /* @__PURE__ */ new it(), Hu = /* @__PURE__ */ new ve(), mo = /* @__PURE__ */ new b(), Js = /* @__PURE__ */ new b(), go = /* @__PURE__ */ new b(), jh = /* @__PURE__ */ new it(), Ka = /* @__PURE__ */ new it(), Kh = /* @__PURE__ */ new it();
class fi extends Ue {
  constructor(t = new Zn()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", fs === void 0) {
      fs = new ge();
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
      ]), n = new Xg(e, 5);
      fs.setIndex([0, 1, 2, 0, 2, 3]), fs.setAttribute("position", new Fo(n, 3, 0, !1)), fs.setAttribute("uv", new Fo(n, 2, 3, !1));
    }
    this.geometry = fs, this.material = t, this.center = new it(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), ps.setFromMatrixScale(this.matrixWorld), Hu.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), ms.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && ps.multiplyScalar(-ms.z);
    const n = this.material.rotation;
    let i, r;
    n !== 0 && (r = Math.cos(n), i = Math.sin(n));
    const o = this.center;
    vo(mo.set(-0.5, -0.5, 0), ms, o, ps, i, r), vo(Js.set(0.5, -0.5, 0), ms, o, ps, i, r), vo(go.set(0.5, 0.5, 0), ms, o, ps, i, r), jh.set(0, 0), Ka.set(1, 0), Kh.set(1, 1);
    let a = t.ray.intersectTriangle(mo, Js, go, !1, js);
    if (a === null && (vo(Js.set(-0.5, 0.5, 0), ms, o, ps, i, r), Ka.set(0, 1), a = t.ray.intersectTriangle(mo, go, Js, !1, js), a === null))
      return;
    const l = t.ray.origin.distanceTo(js);
    l < t.near || l > t.far || e.push({
      distance: l,
      point: js.clone(),
      uv: Sn.getInterpolation(js, mo, Js, go, jh, Ka, Kh, new it()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function vo(s, t, e, n, i, r) {
  gs.subVectors(s, e).addScalar(0.5).multiply(n), i !== void 0 ? (Ks.x = r * gs.x - i * gs.y, Ks.y = i * gs.x + r * gs.y) : Ks.copy(gs), s.copy(t), s.x += Ks.x, s.y += Ks.y, s.applyMatrix4(Hu);
}
class qg extends tn {
  constructor(t = null, e = 1, n = 1, i, r, o, a, l, c = 1003, h = 1003, u, f) {
    super(null, o, a, l, c, h, i, r, u, f), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class cl extends Ce {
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
const vs = /* @__PURE__ */ new ve(), Jh = /* @__PURE__ */ new ve(), _o = [], Qh = /* @__PURE__ */ new Bi(), Yg = /* @__PURE__ */ new ve(), Qs = /* @__PURE__ */ new I(), tr = /* @__PURE__ */ new zi();
class hl extends I {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new cl(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let i = 0; i < n; i++)
      this.setMatrixAt(i, Yg);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Bi()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, vs), Qh.copy(t.boundingBox).applyMatrix4(vs), this.boundingBox.union(Qh);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new zi()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, vs), tr.copy(t.boundingSphere).applyMatrix4(vs), this.boundingSphere.union(tr);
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
    const n = e.morphTargetInfluences, i = this.morphTexture.source.data.data, r = n.length + 1, o = t * r + 1;
    for (let a = 0; a < n.length; a++)
      n[a] = i[o + a];
  }
  raycast(t, e) {
    const n = this.matrixWorld, i = this.count;
    if (Qs.geometry = this.geometry, Qs.material = this.material, Qs.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), tr.copy(this.boundingSphere), tr.applyMatrix4(n), t.ray.intersectsSphere(tr) !== !1))
      for (let r = 0; r < i; r++) {
        this.getMatrixAt(r, vs), Jh.multiplyMatrices(n, vs), Qs.matrixWorld = Jh, Qs.raycast(t, _o);
        for (let o = 0, a = _o.length; o < a; o++) {
          const l = _o[o];
          l.instanceId = r, l.object = this, e.push(l);
        }
        _o.length = 0;
      }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new cl(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    const n = e.morphTargetInfluences, i = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new qg(new Float32Array(i * this.count), i, this.count, 1028, 1015));
    const r = this.morphTexture.source.data.data;
    let o = 0;
    for (let c = 0; c < n.length; c++)
      o += n[c];
    const a = this.geometry.morphTargetsRelative ? 1 : 1 - o, l = i * t;
    r[l] = a, r.set(n, l + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    return this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this;
  }
}
class Wu extends gi {
  static get type() {
    return "LineBasicMaterial";
  }
  constructor(t) {
    super(), this.isLineBasicMaterial = !0, this.color = new dt(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
  }
}
const Io = /* @__PURE__ */ new b(), Uo = /* @__PURE__ */ new b(), tu = /* @__PURE__ */ new ve(), er = /* @__PURE__ */ new ml(), xo = /* @__PURE__ */ new zi(), Ja = /* @__PURE__ */ new b(), eu = /* @__PURE__ */ new b();
class $g extends Ue {
  constructor(t = new ge(), e = new Wu()) {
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
        Io.fromBufferAttribute(e, i - 1), Uo.fromBufferAttribute(e, i), n[i] = n[i - 1], n[i] += Io.distanceTo(Uo);
      t.setAttribute("lineDistance", new he(n, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.matrixWorld, r = t.params.Line.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), xo.copy(n.boundingSphere), xo.applyMatrix4(i), xo.radius += r, t.ray.intersectsSphere(xo) === !1) return;
    tu.copy(i).invert(), er.copy(t.ray).applyMatrix4(tu);
    const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = this.isLineSegments ? 2 : 1, h = n.index, f = n.attributes.position;
    if (h !== null) {
      const g = Math.max(0, o.start), _ = Math.min(h.count, o.start + o.count);
      for (let m = g, p = _ - 1; m < p; m += c) {
        const d = h.getX(m), M = h.getX(m + 1), y = yo(this, t, er, l, d, M);
        y && e.push(y);
      }
      if (this.isLineLoop) {
        const m = h.getX(_ - 1), p = h.getX(g), d = yo(this, t, er, l, m, p);
        d && e.push(d);
      }
    } else {
      const g = Math.max(0, o.start), _ = Math.min(f.count, o.start + o.count);
      for (let m = g, p = _ - 1; m < p; m += c) {
        const d = yo(this, t, er, l, m, m + 1);
        d && e.push(d);
      }
      if (this.isLineLoop) {
        const m = yo(this, t, er, l, _ - 1, g);
        m && e.push(m);
      }
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const i = e[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = i.length; r < o; r++) {
          const a = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
}
function yo(s, t, e, n, i, r) {
  const o = s.geometry.attributes.position;
  if (Io.fromBufferAttribute(o, i), Uo.fromBufferAttribute(o, r), e.distanceSqToSegment(Io, Uo, Ja, eu) > n) return;
  Ja.applyMatrix4(s.matrixWorld);
  const l = t.ray.origin.distanceTo(Ja);
  if (!(l < t.near || l > t.far))
    return {
      distance: l,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: eu.clone().applyMatrix4(s.matrixWorld),
      index: i,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: s
    };
}
const nu = /* @__PURE__ */ new b(), iu = /* @__PURE__ */ new b();
class Zg extends $g {
  constructor(t, e) {
    super(t, e), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [];
      for (let i = 0, r = e.count; i < r; i += 2)
        nu.fromBufferAttribute(e, i), iu.fromBufferAttribute(e, i + 1), n[i] = i === 0 ? 0 : n[i - 1], n[i + 1] = n[i] + nu.distanceTo(iu);
      t.setAttribute("lineDistance", new he(n, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class Jn extends gi {
  static get type() {
    return "PointsMaterial";
  }
  constructor(t) {
    super(), this.isPointsMaterial = !0, this.color = new dt(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
const su = /* @__PURE__ */ new ve(), ul = /* @__PURE__ */ new ml(), Mo = /* @__PURE__ */ new zi(), wo = /* @__PURE__ */ new b();
class jn extends Ue {
  constructor(t = new ge(), e = new Jn()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.matrixWorld, r = t.params.Points.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Mo.copy(n.boundingSphere), Mo.applyMatrix4(i), Mo.radius += r, t.ray.intersectsSphere(Mo) === !1) return;
    su.copy(i).invert(), ul.copy(t.ray).applyMatrix4(su);
    const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = n.index, u = n.attributes.position;
    if (c !== null) {
      const f = Math.max(0, o.start), g = Math.min(c.count, o.start + o.count);
      for (let _ = f, m = g; _ < m; _++) {
        const p = c.getX(_);
        wo.fromBufferAttribute(u, p), ru(wo, p, l, i, t, e, this);
      }
    } else {
      const f = Math.max(0, o.start), g = Math.min(u.count, o.start + o.count);
      for (let _ = f, m = g; _ < m; _++)
        wo.fromBufferAttribute(u, _), ru(wo, _, l, i, t, e, this);
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const i = e[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = i.length; r < o; r++) {
          const a = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
}
function ru(s, t, e, n, i, r, o) {
  const a = ul.distanceSqToPoint(s);
  if (a < e) {
    const l = new b();
    ul.closestPointToPoint(s, l), l.applyMatrix4(n);
    const c = i.ray.origin.distanceTo(l);
    if (c < i.near || c > i.far) return;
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
class Ze extends tn {
  constructor(t, e, n, i, r, o, a, l, c) {
    super(t, e, n, i, r, o, a, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class Bn {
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
    for (let o = 1; o <= t; o++)
      n = this.getPoint(o / t), r += n.distanceTo(i), e.push(r), i = n;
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
    let o;
    e ? o = e : o = t * n[r - 1];
    let a = 0, l = r - 1, c;
    for (; a <= l; )
      if (i = Math.floor(a + (l - a) / 2), c = n[i] - o, c < 0)
        a = i + 1;
      else if (c > 0)
        l = i - 1;
      else {
        l = i;
        break;
      }
    if (i = l, n[i] === o)
      return i / (r - 1);
    const h = n[i], f = n[i + 1] - h, g = (o - h) / f;
    return (i + g) / (r - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let i = t - 1e-4, r = t + 1e-4;
    i < 0 && (i = 0), r > 1 && (r = 1);
    const o = this.getPoint(i), a = this.getPoint(r), l = e || (o.isVector2 ? new it() : new b());
    return l.copy(a).sub(o).normalize(), l;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new b(), i = [], r = [], o = [], a = new b(), l = new ve();
    for (let g = 0; g <= t; g++) {
      const _ = g / t;
      i[g] = this.getTangentAt(_, new b());
    }
    r[0] = new b(), o[0] = new b();
    let c = Number.MAX_VALUE;
    const h = Math.abs(i[0].x), u = Math.abs(i[0].y), f = Math.abs(i[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), f <= c && n.set(0, 0, 1), a.crossVectors(i[0], n).normalize(), r[0].crossVectors(i[0], a), o[0].crossVectors(i[0], r[0]);
    for (let g = 1; g <= t; g++) {
      if (r[g] = r[g - 1].clone(), o[g] = o[g - 1].clone(), a.crossVectors(i[g - 1], i[g]), a.length() > Number.EPSILON) {
        a.normalize();
        const _ = Math.acos($e(i[g - 1].dot(i[g]), -1, 1));
        r[g].applyMatrix4(l.makeRotationAxis(a, _));
      }
      o[g].crossVectors(i[g], r[g]);
    }
    if (e === !0) {
      let g = Math.acos($e(r[0].dot(r[t]), -1, 1));
      g /= t, i[0].dot(a.crossVectors(r[0], r[t])) > 0 && (g = -g);
      for (let _ = 1; _ <= t; _++)
        r[_].applyMatrix4(l.makeRotationAxis(i[_], g * _)), o[_].crossVectors(i[_], r[_]);
    }
    return {
      tangents: i,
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
class yl extends Bn {
  constructor(t = 0, e = 0, n = 1, i = 1, r = 0, o = Math.PI * 2, a = !1, l = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = i, this.aStartAngle = r, this.aEndAngle = o, this.aClockwise = a, this.aRotation = l;
  }
  getPoint(t, e = new it()) {
    const n = e, i = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const o = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += i;
    for (; r > i; ) r -= i;
    r < Number.EPSILON && (o ? r = 0 : r = i), this.aClockwise === !0 && !o && (r === i ? r = -i : r = r - i);
    const a = this.aStartAngle + t * r;
    let l = this.aX + this.xRadius * Math.cos(a), c = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), f = l - this.aX, g = c - this.aY;
      l = f * h - g * u + this.aX, c = f * u + g * h + this.aY;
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
class jg extends yl {
  constructor(t, e, n, i, r, o) {
    super(t, e, n, n, i, r, o), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function Ml() {
  let s = 0, t = 0, e = 0, n = 0;
  function i(r, o, a, l) {
    s = r, t = a, e = -3 * r + 3 * o - 2 * a - l, n = 2 * r - 2 * o + a + l;
  }
  return {
    initCatmullRom: function(r, o, a, l, c) {
      i(o, a, c * (a - r), c * (l - o));
    },
    initNonuniformCatmullRom: function(r, o, a, l, c, h, u) {
      let f = (o - r) / c - (a - r) / (c + h) + (a - o) / h, g = (a - o) / h - (l - o) / (h + u) + (l - a) / u;
      f *= h, g *= h, i(o, a, f, g);
    },
    calc: function(r) {
      const o = r * r, a = o * r;
      return s + t * r + e * o + n * a;
    }
  };
}
const So = /* @__PURE__ */ new b(), Qa = /* @__PURE__ */ new Ml(), tl = /* @__PURE__ */ new Ml(), el = /* @__PURE__ */ new Ml();
class Pn extends Bn {
  constructor(t = [], e = !1, n = "centripetal", i = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = i;
  }
  getPoint(t, e = new b()) {
    const n = e, i = this.points, r = i.length, o = (r - (this.closed ? 0 : 1)) * t;
    let a = Math.floor(o), l = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / r) + 1) * r : l === 0 && a === r - 1 && (a = r - 2, l = 1);
    let c, h;
    this.closed || a > 0 ? c = i[(a - 1) % r] : (So.subVectors(i[0], i[1]).add(i[0]), c = So);
    const u = i[a % r], f = i[(a + 1) % r];
    if (this.closed || a + 2 < r ? h = i[(a + 2) % r] : (So.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), h = So), this.curveType === "centripetal" || this.curveType === "chordal") {
      const g = this.curveType === "chordal" ? 0.5 : 0.25;
      let _ = Math.pow(c.distanceToSquared(u), g), m = Math.pow(u.distanceToSquared(f), g), p = Math.pow(f.distanceToSquared(h), g);
      m < 1e-4 && (m = 1), _ < 1e-4 && (_ = m), p < 1e-4 && (p = m), Qa.initNonuniformCatmullRom(c.x, u.x, f.x, h.x, _, m, p), tl.initNonuniformCatmullRom(c.y, u.y, f.y, h.y, _, m, p), el.initNonuniformCatmullRom(c.z, u.z, f.z, h.z, _, m, p);
    } else this.curveType === "catmullrom" && (Qa.initCatmullRom(c.x, u.x, f.x, h.x, this.tension), tl.initCatmullRom(c.y, u.y, f.y, h.y, this.tension), el.initCatmullRom(c.z, u.z, f.z, h.z, this.tension));
    return n.set(
      Qa.calc(l),
      tl.calc(l),
      el.calc(l)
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
function ou(s, t, e, n, i) {
  const r = (n - t) * 0.5, o = (i - e) * 0.5, a = s * s, l = s * a;
  return (2 * e - 2 * n + r + o) * l + (-3 * e + 3 * n - 2 * r - o) * a + r * s + e;
}
function Kg(s, t) {
  const e = 1 - s;
  return e * e * t;
}
function Jg(s, t) {
  return 2 * (1 - s) * s * t;
}
function Qg(s, t) {
  return s * s * t;
}
function or(s, t, e, n) {
  return Kg(s, t) + Jg(s, e) + Qg(s, n);
}
function tv(s, t) {
  const e = 1 - s;
  return e * e * e * t;
}
function ev(s, t) {
  const e = 1 - s;
  return 3 * e * e * s * t;
}
function nv(s, t) {
  return 3 * (1 - s) * s * s * t;
}
function iv(s, t) {
  return s * s * s * t;
}
function ar(s, t, e, n, i) {
  return tv(s, t) + ev(s, e) + nv(s, n) + iv(s, i);
}
class Xu extends Bn {
  constructor(t = new it(), e = new it(), n = new it(), i = new it()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new it()) {
    const n = e, i = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(
      ar(t, i.x, r.x, o.x, a.x),
      ar(t, i.y, r.y, o.y, a.y)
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
class sv extends Bn {
  constructor(t = new b(), e = new b(), n = new b(), i = new b()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new b()) {
    const n = e, i = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(
      ar(t, i.x, r.x, o.x, a.x),
      ar(t, i.y, r.y, o.y, a.y),
      ar(t, i.z, r.z, o.z, a.z)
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
class qu extends Bn {
  constructor(t = new it(), e = new it()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new it()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new it()) {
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
class Yu extends Bn {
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
class $u extends Bn {
  constructor(t = new it(), e = new it(), n = new it()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new it()) {
    const n = e, i = this.v0, r = this.v1, o = this.v2;
    return n.set(
      or(t, i.x, r.x, o.x),
      or(t, i.y, r.y, o.y)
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
class Zu extends Bn {
  constructor(t = new b(), e = new b(), n = new b()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new b()) {
    const n = e, i = this.v0, r = this.v1, o = this.v2;
    return n.set(
      or(t, i.x, r.x, o.x),
      or(t, i.y, r.y, o.y),
      or(t, i.z, r.z, o.z)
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
class wl extends Bn {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new it()) {
    const n = e, i = this.points, r = (i.length - 1) * t, o = Math.floor(r), a = r - o, l = i[o === 0 ? o : o - 1], c = i[o], h = i[o > i.length - 2 ? i.length - 1 : o + 1], u = i[o > i.length - 3 ? i.length - 1 : o + 2];
    return n.set(
      ou(a, l.x, c.x, h.x, u.x),
      ou(a, l.y, c.y, h.y, u.y)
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
      this.points.push(new it().fromArray(i));
    }
    return this;
  }
}
var No = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: jg,
  CatmullRomCurve3: Pn,
  CubicBezierCurve: Xu,
  CubicBezierCurve3: sv,
  EllipseCurve: yl,
  LineCurve: qu,
  LineCurve3: Yu,
  QuadraticBezierCurve: $u,
  QuadraticBezierCurve3: Zu,
  SplineCurve: wl
});
class rv extends Bn {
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
      this.curves.push(new No[n](e, t));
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
        const o = i[r] - n, a = this.curves[r], l = a.getLength(), c = l === 0 ? 0 : 1 - o / l;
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
      const o = r[i], a = o.isEllipseCurve ? t * 2 : o.isLineCurve || o.isLineCurve3 ? 1 : o.isSplineCurve ? t * o.points.length : t, l = o.getPoints(a);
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
      this.curves.push(new No[i.type]().fromJSON(i));
    }
    return this;
  }
}
class Bo extends rv {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new it(), t && this.setFromPoints(t);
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
    const n = new qu(this.currentPoint.clone(), new it(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, i) {
    const r = new $u(
      this.currentPoint.clone(),
      new it(t, e),
      new it(n, i)
    );
    return this.curves.push(r), this.currentPoint.set(n, i), this;
  }
  bezierCurveTo(t, e, n, i, r, o) {
    const a = new Xu(
      this.currentPoint.clone(),
      new it(t, e),
      new it(n, i),
      new it(r, o)
    );
    return this.curves.push(a), this.currentPoint.set(r, o), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new wl(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, i, r, o) {
    const a = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(
      t + a,
      e + l,
      n,
      i,
      r,
      o
    ), this;
  }
  absarc(t, e, n, i, r, o) {
    return this.absellipse(t, e, n, n, i, r, o), this;
  }
  ellipse(t, e, n, i, r, o, a, l) {
    const c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + c, e + h, n, i, r, o, a, l), this;
  }
  absellipse(t, e, n, i, r, o, a, l) {
    const c = new yl(t, e, n, i, r, o, a, l);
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
class ko extends ge {
  constructor(t = [new it(0, -0.5), new it(0.5, 0), new it(0, 0.5)], e = 12, n = 0, i = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: i
    }, e = Math.floor(e), i = $e(i, 0, Math.PI * 2);
    const r = [], o = [], a = [], l = [], c = [], h = 1 / e, u = new b(), f = new it(), g = new b(), _ = new b(), m = new b();
    let p = 0, d = 0;
    for (let M = 0; M <= t.length - 1; M++)
      switch (M) {
        case 0:
          p = t[M + 1].x - t[M].x, d = t[M + 1].y - t[M].y, g.x = d * 1, g.y = -p, g.z = d * 0, m.copy(g), g.normalize(), l.push(g.x, g.y, g.z);
          break;
        case t.length - 1:
          l.push(m.x, m.y, m.z);
          break;
        default:
          p = t[M + 1].x - t[M].x, d = t[M + 1].y - t[M].y, g.x = d * 1, g.y = -p, g.z = d * 0, _.copy(g), g.x += m.x, g.y += m.y, g.z += m.z, g.normalize(), l.push(g.x, g.y, g.z), m.copy(_);
      }
    for (let M = 0; M <= e; M++) {
      const y = n + M * h * i, x = Math.sin(y), N = Math.cos(y);
      for (let R = 0; R <= t.length - 1; R++) {
        u.x = t[R].x * x, u.y = t[R].y, u.z = t[R].x * N, o.push(u.x, u.y, u.z), f.x = M / e, f.y = R / (t.length - 1), a.push(f.x, f.y);
        const L = l[3 * R + 0] * x, U = l[3 * R + 1], E = l[3 * R + 0] * N;
        c.push(L, U, E);
      }
    }
    for (let M = 0; M < e; M++)
      for (let y = 0; y < t.length - 1; y++) {
        const x = y + M * t.length, N = x, R = x + t.length, L = x + t.length + 1, U = x + 1;
        r.push(N, R, U), r.push(L, U, R);
      }
    this.setIndex(r), this.setAttribute("position", new he(o, 3)), this.setAttribute("uv", new he(a, 2)), this.setAttribute("normal", new he(c, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new ko(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class pi extends ko {
  constructor(t = 1, e = 1, n = 4, i = 8) {
    const r = new Bo();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), i), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: i
    };
  }
  static fromJSON(t) {
    return new pi(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class ln extends ge {
  constructor(t = 1, e = 32, n = 0, i = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = {
      radius: t,
      segments: e,
      thetaStart: n,
      thetaLength: i
    }, e = Math.max(3, e);
    const r = [], o = [], a = [], l = [], c = new b(), h = new it();
    o.push(0, 0, 0), a.push(0, 0, 1), l.push(0.5, 0.5);
    for (let u = 0, f = 3; u <= e; u++, f += 3) {
      const g = n + u / e * i;
      c.x = t * Math.cos(g), c.y = t * Math.sin(g), o.push(c.x, c.y, c.z), a.push(0, 0, 1), h.x = (o[f] / t + 1) / 2, h.y = (o[f + 1] / t + 1) / 2, l.push(h.x, h.y);
    }
    for (let u = 1; u <= e; u++)
      r.push(u, u + 1, 0);
    this.setIndex(r), this.setAttribute("position", new he(o, 3)), this.setAttribute("normal", new he(a, 3)), this.setAttribute("uv", new he(l, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new ln(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}
class ce extends ge {
  constructor(t = 1, e = 1, n = 1, i = 32, r = 1, o = !1, a = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: t,
      radiusBottom: e,
      height: n,
      radialSegments: i,
      heightSegments: r,
      openEnded: o,
      thetaStart: a,
      thetaLength: l
    };
    const c = this;
    i = Math.floor(i), r = Math.floor(r);
    const h = [], u = [], f = [], g = [];
    let _ = 0;
    const m = [], p = n / 2;
    let d = 0;
    M(), o === !1 && (t > 0 && y(!0), e > 0 && y(!1)), this.setIndex(h), this.setAttribute("position", new he(u, 3)), this.setAttribute("normal", new he(f, 3)), this.setAttribute("uv", new he(g, 2));
    function M() {
      const x = new b(), N = new b();
      let R = 0;
      const L = (e - t) / n;
      for (let U = 0; U <= r; U++) {
        const E = [], S = U / r, P = S * (e - t) + t;
        for (let G = 0; G <= i; G++) {
          const z = G / i, H = z * l + a, K = Math.sin(H), q = Math.cos(H);
          N.x = P * K, N.y = -S * n + p, N.z = P * q, u.push(N.x, N.y, N.z), x.set(K, L, q).normalize(), f.push(x.x, x.y, x.z), g.push(z, 1 - S), E.push(_++);
        }
        m.push(E);
      }
      for (let U = 0; U < i; U++)
        for (let E = 0; E < r; E++) {
          const S = m[E][U], P = m[E + 1][U], G = m[E + 1][U + 1], z = m[E][U + 1];
          (t > 0 || E !== 0) && (h.push(S, P, z), R += 3), (e > 0 || E !== r - 1) && (h.push(P, G, z), R += 3);
        }
      c.addGroup(d, R, 0), d += R;
    }
    function y(x) {
      const N = _, R = new it(), L = new b();
      let U = 0;
      const E = x === !0 ? t : e, S = x === !0 ? 1 : -1;
      for (let G = 1; G <= i; G++)
        u.push(0, p * S, 0), f.push(0, S, 0), g.push(0.5, 0.5), _++;
      const P = _;
      for (let G = 0; G <= i; G++) {
        const H = G / i * l + a, K = Math.cos(H), q = Math.sin(H);
        L.x = E * q, L.y = p * S, L.z = E * K, u.push(L.x, L.y, L.z), f.push(0, S, 0), R.x = K * 0.5 + 0.5, R.y = q * 0.5 * S + 0.5, g.push(R.x, R.y), _++;
      }
      for (let G = 0; G < i; G++) {
        const z = N + G, H = P + G;
        x === !0 ? h.push(H, H + 1, z) : h.push(H + 1, H, z), U += 3;
      }
      c.addGroup(d, U, x === !0 ? 1 : 2), d += U;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new ce(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class wn extends ce {
  constructor(t = 1, e = 1, n = 32, i = 1, r = !1, o = 0, a = Math.PI * 2) {
    super(0, t, e, n, i, r, o, a), this.type = "ConeGeometry", this.parameters = {
      radius: t,
      height: e,
      radialSegments: n,
      heightSegments: i,
      openEnded: r,
      thetaStart: o,
      thetaLength: a
    };
  }
  static fromJSON(t) {
    return new wn(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Go extends ge {
  constructor(t = [], e = [], n = 1, i = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = {
      vertices: t,
      indices: e,
      radius: n,
      detail: i
    };
    const r = [], o = [];
    a(i), c(n), h(), this.setAttribute("position", new he(r, 3)), this.setAttribute("normal", new he(r.slice(), 3)), this.setAttribute("uv", new he(o, 2)), i === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function a(M) {
      const y = new b(), x = new b(), N = new b();
      for (let R = 0; R < e.length; R += 3)
        g(e[R + 0], y), g(e[R + 1], x), g(e[R + 2], N), l(y, x, N, M);
    }
    function l(M, y, x, N) {
      const R = N + 1, L = [];
      for (let U = 0; U <= R; U++) {
        L[U] = [];
        const E = M.clone().lerp(x, U / R), S = y.clone().lerp(x, U / R), P = R - U;
        for (let G = 0; G <= P; G++)
          G === 0 && U === R ? L[U][G] = E : L[U][G] = E.clone().lerp(S, G / P);
      }
      for (let U = 0; U < R; U++)
        for (let E = 0; E < 2 * (R - U) - 1; E++) {
          const S = Math.floor(E / 2);
          E % 2 === 0 ? (f(L[U][S + 1]), f(L[U + 1][S]), f(L[U][S])) : (f(L[U][S + 1]), f(L[U + 1][S + 1]), f(L[U + 1][S]));
        }
    }
    function c(M) {
      const y = new b();
      for (let x = 0; x < r.length; x += 3)
        y.x = r[x + 0], y.y = r[x + 1], y.z = r[x + 2], y.normalize().multiplyScalar(M), r[x + 0] = y.x, r[x + 1] = y.y, r[x + 2] = y.z;
    }
    function h() {
      const M = new b();
      for (let y = 0; y < r.length; y += 3) {
        M.x = r[y + 0], M.y = r[y + 1], M.z = r[y + 2];
        const x = p(M) / 2 / Math.PI + 0.5, N = d(M) / Math.PI + 0.5;
        o.push(x, 1 - N);
      }
      _(), u();
    }
    function u() {
      for (let M = 0; M < o.length; M += 6) {
        const y = o[M + 0], x = o[M + 2], N = o[M + 4], R = Math.max(y, x, N), L = Math.min(y, x, N);
        R > 0.9 && L < 0.1 && (y < 0.2 && (o[M + 0] += 1), x < 0.2 && (o[M + 2] += 1), N < 0.2 && (o[M + 4] += 1));
      }
    }
    function f(M) {
      r.push(M.x, M.y, M.z);
    }
    function g(M, y) {
      const x = M * 3;
      y.x = t[x + 0], y.y = t[x + 1], y.z = t[x + 2];
    }
    function _() {
      const M = new b(), y = new b(), x = new b(), N = new b(), R = new it(), L = new it(), U = new it();
      for (let E = 0, S = 0; E < r.length; E += 9, S += 6) {
        M.set(r[E + 0], r[E + 1], r[E + 2]), y.set(r[E + 3], r[E + 4], r[E + 5]), x.set(r[E + 6], r[E + 7], r[E + 8]), R.set(o[S + 0], o[S + 1]), L.set(o[S + 2], o[S + 3]), U.set(o[S + 4], o[S + 5]), N.copy(M).add(y).add(x).divideScalar(3);
        const P = p(N);
        m(R, S + 0, M, P), m(L, S + 2, y, P), m(U, S + 4, x, P);
      }
    }
    function m(M, y, x, N) {
      N < 0 && M.x === 1 && (o[y] = M.x - 1), x.x === 0 && x.z === 0 && (o[y] = N / 2 / Math.PI + 0.5);
    }
    function p(M) {
      return Math.atan2(M.z, -M.x);
    }
    function d(M) {
      return Math.atan2(-M.y, Math.sqrt(M.x * M.x + M.z * M.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Go(t.vertices, t.indices, t.radius, t.details);
  }
}
class Sl extends Go {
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
    return new Sl(t.radius, t.detail);
  }
}
class bl extends Bo {
  constructor(t) {
    super(t), this.uuid = ti(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(t) {
    const e = [];
    for (let n = 0, i = this.holes.length; n < i; n++)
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
      const i = t.holes[e];
      this.holes.push(i.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.uuid = this.uuid, t.holes = [];
    for (let e = 0, n = this.holes.length; e < n; e++) {
      const i = this.holes[e];
      t.holes.push(i.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      const i = t.holes[e];
      this.holes.push(new Bo().fromJSON(i));
    }
    return this;
  }
}
const ov = {
  triangulate: function(s, t, e = 2) {
    const n = t && t.length, i = n ? t[0] * e : s.length;
    let r = ju(s, 0, i, e, !0);
    const o = [];
    if (!r || r.next === r.prev) return o;
    let a, l, c, h, u, f, g;
    if (n && (r = uv(s, t, r, e)), s.length > 80 * e) {
      a = c = s[0], l = h = s[1];
      for (let _ = e; _ < i; _ += e)
        u = s[_], f = s[_ + 1], u < a && (a = u), f < l && (l = f), u > c && (c = u), f > h && (h = f);
      g = Math.max(c - a, h - l), g = g !== 0 ? 32767 / g : 0;
    }
    return hr(r, o, e, a, l, g, 0), o;
  }
};
function ju(s, t, e, n, i) {
  let r, o;
  if (i === wv(s, t, e, n) > 0)
    for (r = t; r < e; r += n) o = au(r, s[r], s[r + 1], o);
  else
    for (r = e - n; r >= t; r -= n) o = au(r, s[r], s[r + 1], o);
  return o && Vo(o, o.next) && (dr(o), o = o.next), o;
}
function Ni(s, t) {
  if (!s) return s;
  t || (t = s);
  let e = s, n;
  do
    if (n = !1, !e.steiner && (Vo(e, e.next) || Ie(e.prev, e, e.next) === 0)) {
      if (dr(e), e = t = e.prev, e === e.next) break;
      n = !0;
    } else
      e = e.next;
  while (n || e !== t);
  return t;
}
function hr(s, t, e, n, i, r, o) {
  if (!s) return;
  !o && r && gv(s, n, i, r);
  let a = s, l, c;
  for (; s.prev !== s.next; ) {
    if (l = s.prev, c = s.next, r ? lv(s, n, i, r) : av(s)) {
      t.push(l.i / e | 0), t.push(s.i / e | 0), t.push(c.i / e | 0), dr(s), s = c.next, a = c.next;
      continue;
    }
    if (s = c, s === a) {
      o ? o === 1 ? (s = cv(Ni(s), t, e), hr(s, t, e, n, i, r, 2)) : o === 2 && hv(s, t, e, n, i, r) : hr(Ni(s), t, e, n, i, r, 1);
      break;
    }
  }
}
function av(s) {
  const t = s.prev, e = s, n = s.next;
  if (Ie(t, e, n) >= 0) return !1;
  const i = t.x, r = e.x, o = n.x, a = t.y, l = e.y, c = n.y, h = i < r ? i < o ? i : o : r < o ? r : o, u = a < l ? a < c ? a : c : l < c ? l : c, f = i > r ? i > o ? i : o : r > o ? r : o, g = a > l ? a > c ? a : c : l > c ? l : c;
  let _ = n.next;
  for (; _ !== t; ) {
    if (_.x >= h && _.x <= f && _.y >= u && _.y <= g && Ms(i, a, r, l, o, c, _.x, _.y) && Ie(_.prev, _, _.next) >= 0) return !1;
    _ = _.next;
  }
  return !0;
}
function lv(s, t, e, n) {
  const i = s.prev, r = s, o = s.next;
  if (Ie(i, r, o) >= 0) return !1;
  const a = i.x, l = r.x, c = o.x, h = i.y, u = r.y, f = o.y, g = a < l ? a < c ? a : c : l < c ? l : c, _ = h < u ? h < f ? h : f : u < f ? u : f, m = a > l ? a > c ? a : c : l > c ? l : c, p = h > u ? h > f ? h : f : u > f ? u : f, d = dl(g, _, t, e, n), M = dl(m, p, t, e, n);
  let y = s.prevZ, x = s.nextZ;
  for (; y && y.z >= d && x && x.z <= M; ) {
    if (y.x >= g && y.x <= m && y.y >= _ && y.y <= p && y !== i && y !== o && Ms(a, h, l, u, c, f, y.x, y.y) && Ie(y.prev, y, y.next) >= 0 || (y = y.prevZ, x.x >= g && x.x <= m && x.y >= _ && x.y <= p && x !== i && x !== o && Ms(a, h, l, u, c, f, x.x, x.y) && Ie(x.prev, x, x.next) >= 0)) return !1;
    x = x.nextZ;
  }
  for (; y && y.z >= d; ) {
    if (y.x >= g && y.x <= m && y.y >= _ && y.y <= p && y !== i && y !== o && Ms(a, h, l, u, c, f, y.x, y.y) && Ie(y.prev, y, y.next) >= 0) return !1;
    y = y.prevZ;
  }
  for (; x && x.z <= M; ) {
    if (x.x >= g && x.x <= m && x.y >= _ && x.y <= p && x !== i && x !== o && Ms(a, h, l, u, c, f, x.x, x.y) && Ie(x.prev, x, x.next) >= 0) return !1;
    x = x.nextZ;
  }
  return !0;
}
function cv(s, t, e) {
  let n = s;
  do {
    const i = n.prev, r = n.next.next;
    !Vo(i, r) && Ku(i, n, n.next, r) && ur(i, r) && ur(r, i) && (t.push(i.i / e | 0), t.push(n.i / e | 0), t.push(r.i / e | 0), dr(n), dr(n.next), n = s = r), n = n.next;
  } while (n !== s);
  return Ni(n);
}
function hv(s, t, e, n, i, r) {
  let o = s;
  do {
    let a = o.next.next;
    for (; a !== o.prev; ) {
      if (o.i !== a.i && xv(o, a)) {
        let l = Ju(o, a);
        o = Ni(o, o.next), l = Ni(l, l.next), hr(o, t, e, n, i, r, 0), hr(l, t, e, n, i, r, 0);
        return;
      }
      a = a.next;
    }
    o = o.next;
  } while (o !== s);
}
function uv(s, t, e, n) {
  const i = [];
  let r, o, a, l, c;
  for (r = 0, o = t.length; r < o; r++)
    a = t[r] * n, l = r < o - 1 ? t[r + 1] * n : s.length, c = ju(s, a, l, n, !1), c === c.next && (c.steiner = !0), i.push(_v(c));
  for (i.sort(dv), r = 0; r < i.length; r++)
    e = fv(i[r], e);
  return e;
}
function dv(s, t) {
  return s.x - t.x;
}
function fv(s, t) {
  const e = pv(s, t);
  if (!e)
    return t;
  const n = Ju(e, s);
  return Ni(n, n.next), Ni(e, e.next);
}
function pv(s, t) {
  let e = t, n = -1 / 0, i;
  const r = s.x, o = s.y;
  do {
    if (o <= e.y && o >= e.next.y && e.next.y !== e.y) {
      const f = e.x + (o - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (f <= r && f > n && (n = f, i = e.x < e.next.x ? e : e.next, f === r))
        return i;
    }
    e = e.next;
  } while (e !== t);
  if (!i) return null;
  const a = i, l = i.x, c = i.y;
  let h = 1 / 0, u;
  e = i;
  do
    r >= e.x && e.x >= l && r !== e.x && Ms(o < c ? r : n, o, l, c, o < c ? n : r, o, e.x, e.y) && (u = Math.abs(o - e.y) / (r - e.x), ur(e, s) && (u < h || u === h && (e.x > i.x || e.x === i.x && mv(i, e))) && (i = e, h = u)), e = e.next;
  while (e !== a);
  return i;
}
function mv(s, t) {
  return Ie(s.prev, s, t.prev) < 0 && Ie(t.next, s, s.next) < 0;
}
function gv(s, t, e, n) {
  let i = s;
  do
    i.z === 0 && (i.z = dl(i.x, i.y, t, e, n)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
  while (i !== s);
  i.prevZ.nextZ = null, i.prevZ = null, vv(i);
}
function vv(s) {
  let t, e, n, i, r, o, a, l, c = 1;
  do {
    for (e = s, s = null, r = null, o = 0; e; ) {
      for (o++, n = e, a = 0, t = 0; t < c && (a++, n = n.nextZ, !!n); t++)
        ;
      for (l = c; a > 0 || l > 0 && n; )
        a !== 0 && (l === 0 || !n || e.z <= n.z) ? (i = e, e = e.nextZ, a--) : (i = n, n = n.nextZ, l--), r ? r.nextZ = i : s = i, i.prevZ = r, r = i;
      e = n;
    }
    r.nextZ = null, c *= 2;
  } while (o > 1);
  return s;
}
function dl(s, t, e, n, i) {
  return s = (s - e) * i | 0, t = (t - n) * i | 0, s = (s | s << 8) & 16711935, s = (s | s << 4) & 252645135, s = (s | s << 2) & 858993459, s = (s | s << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, s | t << 1;
}
function _v(s) {
  let t = s, e = s;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== s);
  return e;
}
function Ms(s, t, e, n, i, r, o, a) {
  return (i - o) * (t - a) >= (s - o) * (r - a) && (s - o) * (n - a) >= (e - o) * (t - a) && (e - o) * (r - a) >= (i - o) * (n - a);
}
function xv(s, t) {
  return s.next.i !== t.i && s.prev.i !== t.i && !yv(s, t) && // dones't intersect other edges
  (ur(s, t) && ur(t, s) && Mv(s, t) && // locally visible
  (Ie(s.prev, s, t.prev) || Ie(s, t.prev, t)) || // does not create opposite-facing sectors
  Vo(s, t) && Ie(s.prev, s, s.next) > 0 && Ie(t.prev, t, t.next) > 0);
}
function Ie(s, t, e) {
  return (t.y - s.y) * (e.x - t.x) - (t.x - s.x) * (e.y - t.y);
}
function Vo(s, t) {
  return s.x === t.x && s.y === t.y;
}
function Ku(s, t, e, n) {
  const i = Eo(Ie(s, t, e)), r = Eo(Ie(s, t, n)), o = Eo(Ie(e, n, s)), a = Eo(Ie(e, n, t));
  return !!(i !== r && o !== a || i === 0 && bo(s, e, t) || r === 0 && bo(s, n, t) || o === 0 && bo(e, s, n) || a === 0 && bo(e, t, n));
}
function bo(s, t, e) {
  return t.x <= Math.max(s.x, e.x) && t.x >= Math.min(s.x, e.x) && t.y <= Math.max(s.y, e.y) && t.y >= Math.min(s.y, e.y);
}
function Eo(s) {
  return s > 0 ? 1 : s < 0 ? -1 : 0;
}
function yv(s, t) {
  let e = s;
  do {
    if (e.i !== s.i && e.next.i !== s.i && e.i !== t.i && e.next.i !== t.i && Ku(e, e.next, s, t)) return !0;
    e = e.next;
  } while (e !== s);
  return !1;
}
function ur(s, t) {
  return Ie(s.prev, s, s.next) < 0 ? Ie(s, t, s.next) >= 0 && Ie(s, s.prev, t) >= 0 : Ie(s, t, s.prev) < 0 || Ie(s, s.next, t) < 0;
}
function Mv(s, t) {
  let e = s, n = !1;
  const i = (s.x + t.x) / 2, r = (s.y + t.y) / 2;
  do
    e.y > r != e.next.y > r && e.next.y !== e.y && i < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next;
  while (e !== s);
  return n;
}
function Ju(s, t) {
  const e = new fl(s.i, s.x, s.y), n = new fl(t.i, t.x, t.y), i = s.next, r = t.prev;
  return s.next = t, t.prev = s, e.next = i, i.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n;
}
function au(s, t, e, n) {
  const i = new fl(s, t, e);
  return n ? (i.next = n.next, i.prev = n, n.next.prev = i, n.next = i) : (i.prev = i, i.next = i), i;
}
function dr(s) {
  s.next.prev = s.prev, s.prev.next = s.next, s.prevZ && (s.prevZ.nextZ = s.nextZ), s.nextZ && (s.nextZ.prevZ = s.prevZ);
}
function fl(s, t, e) {
  this.i = s, this.x = t, this.y = e, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = !1;
}
function wv(s, t, e, n) {
  let i = 0;
  for (let r = t, o = e - n; r < e; r += n)
    i += (s[o] - s[r]) * (s[r + 1] + s[o + 1]), o = r;
  return i;
}
class lr {
  // calculate area of the contour polygon
  static area(t) {
    const e = t.length;
    let n = 0;
    for (let i = e - 1, r = 0; r < e; i = r++)
      n += t[i].x * t[r].y - t[r].x * t[i].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return lr.area(t) < 0;
  }
  static triangulateShape(t, e) {
    const n = [], i = [], r = [];
    lu(t), cu(n, t);
    let o = t.length;
    e.forEach(lu);
    for (let l = 0; l < e.length; l++)
      i.push(o), o += e[l].length, cu(n, e[l]);
    const a = ov.triangulate(n, i);
    for (let l = 0; l < a.length; l += 3)
      r.push(a.slice(l, l + 3));
    return r;
  }
}
function lu(s) {
  const t = s.length;
  t > 2 && s[t - 1].equals(s[0]) && s.pop();
}
function cu(s, t) {
  for (let e = 0; e < t.length; e++)
    s.push(t[e].x), s.push(t[e].y);
}
class Ho extends ge {
  constructor(t = new bl([new it(0.5, 0.5), new it(-0.5, 0.5), new it(-0.5, -0.5), new it(0.5, -0.5)]), e = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = {
      shapes: t,
      options: e
    }, t = Array.isArray(t) ? t : [t];
    const n = this, i = [], r = [];
    for (let a = 0, l = t.length; a < l; a++) {
      const c = t[a];
      o(c);
    }
    this.setAttribute("position", new he(i, 3)), this.setAttribute("uv", new he(r, 2)), this.computeVertexNormals();
    function o(a) {
      const l = [], c = e.curveSegments !== void 0 ? e.curveSegments : 12, h = e.steps !== void 0 ? e.steps : 1, u = e.depth !== void 0 ? e.depth : 1;
      let f = e.bevelEnabled !== void 0 ? e.bevelEnabled : !0, g = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2, _ = e.bevelSize !== void 0 ? e.bevelSize : g - 0.1, m = e.bevelOffset !== void 0 ? e.bevelOffset : 0, p = e.bevelSegments !== void 0 ? e.bevelSegments : 3;
      const d = e.extrudePath, M = e.UVGenerator !== void 0 ? e.UVGenerator : Sv;
      let y, x = !1, N, R, L, U;
      d && (y = d.getSpacedPoints(h), x = !0, f = !1, N = d.computeFrenetFrames(h, !1), R = new b(), L = new b(), U = new b()), f || (p = 0, g = 0, _ = 0, m = 0);
      const E = a.extractPoints(c);
      let S = E.shape;
      const P = E.holes;
      if (!lr.isClockWise(S)) {
        S = S.reverse();
        for (let rt = 0, at = P.length; rt < at; rt++) {
          const D = P[rt];
          lr.isClockWise(D) && (P[rt] = D.reverse());
        }
      }
      const z = lr.triangulateShape(S, P), H = S;
      for (let rt = 0, at = P.length; rt < at; rt++) {
        const D = P[rt];
        S = S.concat(D);
      }
      function K(rt, at, D) {
        return at || console.error("THREE.ExtrudeGeometry: vec does not exist"), rt.clone().addScaledVector(at, D);
      }
      const q = S.length, st = z.length;
      function Z(rt, at, D) {
        let St, tt, Mt;
        const ht = rt.x - at.x, Ft = rt.y - at.y, Pt = D.x - rt.x, C = D.y - rt.y, w = ht * ht + Ft * Ft, W = ht * C - Ft * Pt;
        if (Math.abs(W) > Number.EPSILON) {
          const et = Math.sqrt(w), lt = Math.sqrt(Pt * Pt + C * C), Q = at.x - Ft / et, Bt = at.y + ht / et, wt = D.x - C / lt, Dt = D.y + Pt / lt, oe = ((wt - Q) * C - (Dt - Bt) * Pt) / (ht * C - Ft * Pt);
          St = Q + ht * oe - rt.x, tt = Bt + Ft * oe - rt.y;
          const ut = St * St + tt * tt;
          if (ut <= 2)
            return new it(St, tt);
          Mt = Math.sqrt(ut / 2);
        } else {
          let et = !1;
          ht > Number.EPSILON ? Pt > Number.EPSILON && (et = !0) : ht < -Number.EPSILON ? Pt < -Number.EPSILON && (et = !0) : Math.sign(Ft) === Math.sign(C) && (et = !0), et ? (St = -Ft, tt = ht, Mt = Math.sqrt(w)) : (St = ht, tt = Ft, Mt = Math.sqrt(w / 2));
        }
        return new it(St / Mt, tt / Mt);
      }
      const ct = [];
      for (let rt = 0, at = H.length, D = at - 1, St = rt + 1; rt < at; rt++, D++, St++)
        D === at && (D = 0), St === at && (St = 0), ct[rt] = Z(H[rt], H[D], H[St]);
      const gt = [];
      let Ct, qt = ct.concat();
      for (let rt = 0, at = P.length; rt < at; rt++) {
        const D = P[rt];
        Ct = [];
        for (let St = 0, tt = D.length, Mt = tt - 1, ht = St + 1; St < tt; St++, Mt++, ht++)
          Mt === tt && (Mt = 0), ht === tt && (ht = 0), Ct[St] = Z(D[St], D[Mt], D[ht]);
        gt.push(Ct), qt = qt.concat(Ct);
      }
      for (let rt = 0; rt < p; rt++) {
        const at = rt / p, D = g * Math.cos(at * Math.PI / 2), St = _ * Math.sin(at * Math.PI / 2) + m;
        for (let tt = 0, Mt = H.length; tt < Mt; tt++) {
          const ht = K(H[tt], ct[tt], St);
          vt(ht.x, ht.y, -D);
        }
        for (let tt = 0, Mt = P.length; tt < Mt; tt++) {
          const ht = P[tt];
          Ct = gt[tt];
          for (let Ft = 0, Pt = ht.length; Ft < Pt; Ft++) {
            const C = K(ht[Ft], Ct[Ft], St);
            vt(C.x, C.y, -D);
          }
        }
      }
      const re = _ + m;
      for (let rt = 0; rt < q; rt++) {
        const at = f ? K(S[rt], qt[rt], re) : S[rt];
        x ? (L.copy(N.normals[0]).multiplyScalar(at.x), R.copy(N.binormals[0]).multiplyScalar(at.y), U.copy(y[0]).add(L).add(R), vt(U.x, U.y, U.z)) : vt(at.x, at.y, 0);
      }
      for (let rt = 1; rt <= h; rt++)
        for (let at = 0; at < q; at++) {
          const D = f ? K(S[at], qt[at], re) : S[at];
          x ? (L.copy(N.normals[rt]).multiplyScalar(D.x), R.copy(N.binormals[rt]).multiplyScalar(D.y), U.copy(y[rt]).add(L).add(R), vt(U.x, U.y, U.z)) : vt(D.x, D.y, u / h * rt);
        }
      for (let rt = p - 1; rt >= 0; rt--) {
        const at = rt / p, D = g * Math.cos(at * Math.PI / 2), St = _ * Math.sin(at * Math.PI / 2) + m;
        for (let tt = 0, Mt = H.length; tt < Mt; tt++) {
          const ht = K(H[tt], ct[tt], St);
          vt(ht.x, ht.y, u + D);
        }
        for (let tt = 0, Mt = P.length; tt < Mt; tt++) {
          const ht = P[tt];
          Ct = gt[tt];
          for (let Ft = 0, Pt = ht.length; Ft < Pt; Ft++) {
            const C = K(ht[Ft], Ct[Ft], St);
            x ? vt(C.x, C.y + y[h - 1].y, y[h - 1].x + D) : vt(C.x, C.y, u + D);
          }
        }
      }
      nt(), ft();
      function nt() {
        const rt = i.length / 3;
        if (f) {
          let at = 0, D = q * at;
          for (let St = 0; St < st; St++) {
            const tt = z[St];
            pt(tt[2] + D, tt[1] + D, tt[0] + D);
          }
          at = h + p * 2, D = q * at;
          for (let St = 0; St < st; St++) {
            const tt = z[St];
            pt(tt[0] + D, tt[1] + D, tt[2] + D);
          }
        } else {
          for (let at = 0; at < st; at++) {
            const D = z[at];
            pt(D[2], D[1], D[0]);
          }
          for (let at = 0; at < st; at++) {
            const D = z[at];
            pt(D[0] + q * h, D[1] + q * h, D[2] + q * h);
          }
        }
        n.addGroup(rt, i.length / 3 - rt, 0);
      }
      function ft() {
        const rt = i.length / 3;
        let at = 0;
        Lt(H, at), at += H.length;
        for (let D = 0, St = P.length; D < St; D++) {
          const tt = P[D];
          Lt(tt, at), at += tt.length;
        }
        n.addGroup(rt, i.length / 3 - rt, 1);
      }
      function Lt(rt, at) {
        let D = rt.length;
        for (; --D >= 0; ) {
          const St = D;
          let tt = D - 1;
          tt < 0 && (tt = rt.length - 1);
          for (let Mt = 0, ht = h + p * 2; Mt < ht; Mt++) {
            const Ft = q * Mt, Pt = q * (Mt + 1), C = at + St + Ft, w = at + tt + Ft, W = at + tt + Pt, et = at + St + Pt;
            Wt(C, w, W, et);
          }
        }
      }
      function vt(rt, at, D) {
        l.push(rt), l.push(at), l.push(D);
      }
      function pt(rt, at, D) {
        Vt(rt), Vt(at), Vt(D);
        const St = i.length / 3, tt = M.generateTopUV(n, i, St - 3, St - 2, St - 1);
        ee(tt[0]), ee(tt[1]), ee(tt[2]);
      }
      function Wt(rt, at, D, St) {
        Vt(rt), Vt(at), Vt(St), Vt(at), Vt(D), Vt(St);
        const tt = i.length / 3, Mt = M.generateSideWallUV(n, i, tt - 6, tt - 3, tt - 2, tt - 1);
        ee(Mt[0]), ee(Mt[1]), ee(Mt[3]), ee(Mt[1]), ee(Mt[2]), ee(Mt[3]);
      }
      function Vt(rt) {
        i.push(l[rt * 3 + 0]), i.push(l[rt * 3 + 1]), i.push(l[rt * 3 + 2]);
      }
      function ee(rt) {
        r.push(rt.x), r.push(rt.y);
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    const t = super.toJSON(), e = this.parameters.shapes, n = this.parameters.options;
    return bv(e, n, t);
  }
  static fromJSON(t, e) {
    const n = [];
    for (let r = 0, o = t.shapes.length; r < o; r++) {
      const a = e[t.shapes[r]];
      n.push(a);
    }
    const i = t.options.extrudePath;
    return i !== void 0 && (t.options.extrudePath = new No[i.type]().fromJSON(i)), new Ho(n, t.options);
  }
}
const Sv = {
  generateTopUV: function(s, t, e, n, i) {
    const r = t[e * 3], o = t[e * 3 + 1], a = t[n * 3], l = t[n * 3 + 1], c = t[i * 3], h = t[i * 3 + 1];
    return [
      new it(r, o),
      new it(a, l),
      new it(c, h)
    ];
  },
  generateSideWallUV: function(s, t, e, n, i, r) {
    const o = t[e * 3], a = t[e * 3 + 1], l = t[e * 3 + 2], c = t[n * 3], h = t[n * 3 + 1], u = t[n * 3 + 2], f = t[i * 3], g = t[i * 3 + 1], _ = t[i * 3 + 2], m = t[r * 3], p = t[r * 3 + 1], d = t[r * 3 + 2];
    return Math.abs(a - h) < Math.abs(o - c) ? [
      new it(o, 1 - l),
      new it(c, 1 - u),
      new it(f, 1 - _),
      new it(m, 1 - d)
    ] : [
      new it(a, 1 - l),
      new it(h, 1 - u),
      new it(g, 1 - _),
      new it(p, 1 - d)
    ];
  }
};
function bv(s, t, e) {
  if (e.shapes = [], Array.isArray(s))
    for (let n = 0, i = s.length; n < i; n++) {
      const r = s[n];
      e.shapes.push(r.uuid);
    }
  else
    e.shapes.push(s.uuid);
  return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e;
}
class cn extends Go {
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
    return new cn(t.radius, t.detail);
  }
}
class El extends ge {
  constructor(t = 0.5, e = 1, n = 32, i = 1, r = 0, o = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = {
      innerRadius: t,
      outerRadius: e,
      thetaSegments: n,
      phiSegments: i,
      thetaStart: r,
      thetaLength: o
    }, n = Math.max(3, n), i = Math.max(1, i);
    const a = [], l = [], c = [], h = [];
    let u = t;
    const f = (e - t) / i, g = new b(), _ = new it();
    for (let m = 0; m <= i; m++) {
      for (let p = 0; p <= n; p++) {
        const d = r + p / n * o;
        g.x = u * Math.cos(d), g.y = u * Math.sin(d), l.push(g.x, g.y, g.z), c.push(0, 0, 1), _.x = (g.x / e + 1) / 2, _.y = (g.y / e + 1) / 2, h.push(_.x, _.y);
      }
      u += f;
    }
    for (let m = 0; m < i; m++) {
      const p = m * (n + 1);
      for (let d = 0; d < n; d++) {
        const M = d + p, y = M, x = M + n + 1, N = M + n + 2, R = M + 1;
        a.push(y, x, R), a.push(x, N, R);
      }
    }
    this.setIndex(a), this.setAttribute("position", new he(l, 3)), this.setAttribute("normal", new he(c, 3)), this.setAttribute("uv", new he(h, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new El(t.innerRadius, t.outerRadius, t.thetaSegments, t.phiSegments, t.thetaStart, t.thetaLength);
  }
}
class Oe extends ge {
  constructor(t = 1, e = 32, n = 16, i = 0, r = Math.PI * 2, o = 0, a = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = {
      radius: t,
      widthSegments: e,
      heightSegments: n,
      phiStart: i,
      phiLength: r,
      thetaStart: o,
      thetaLength: a
    }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    const l = Math.min(o + a, Math.PI);
    let c = 0;
    const h = [], u = new b(), f = new b(), g = [], _ = [], m = [], p = [];
    for (let d = 0; d <= n; d++) {
      const M = [], y = d / n;
      let x = 0;
      d === 0 && o === 0 ? x = 0.5 / e : d === n && l === Math.PI && (x = -0.5 / e);
      for (let N = 0; N <= e; N++) {
        const R = N / e;
        u.x = -t * Math.cos(i + R * r) * Math.sin(o + y * a), u.y = t * Math.cos(o + y * a), u.z = t * Math.sin(i + R * r) * Math.sin(o + y * a), _.push(u.x, u.y, u.z), f.copy(u).normalize(), m.push(f.x, f.y, f.z), p.push(R + x, 1 - y), M.push(c++);
      }
      h.push(M);
    }
    for (let d = 0; d < n; d++)
      for (let M = 0; M < e; M++) {
        const y = h[d][M + 1], x = h[d][M], N = h[d + 1][M], R = h[d + 1][M + 1];
        (d !== 0 || o > 0) && g.push(y, x, R), (d !== n - 1 || l < Math.PI) && g.push(x, N, R);
      }
    this.setIndex(g), this.setAttribute("position", new he(_, 3)), this.setAttribute("normal", new he(m, 3)), this.setAttribute("uv", new he(p, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Oe(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class Ae extends ge {
  constructor(t = 1, e = 0.4, n = 12, i = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = {
      radius: t,
      tube: e,
      radialSegments: n,
      tubularSegments: i,
      arc: r
    }, n = Math.floor(n), i = Math.floor(i);
    const o = [], a = [], l = [], c = [], h = new b(), u = new b(), f = new b();
    for (let g = 0; g <= n; g++)
      for (let _ = 0; _ <= i; _++) {
        const m = _ / i * r, p = g / n * Math.PI * 2;
        u.x = (t + e * Math.cos(p)) * Math.cos(m), u.y = (t + e * Math.cos(p)) * Math.sin(m), u.z = e * Math.sin(p), a.push(u.x, u.y, u.z), h.x = t * Math.cos(m), h.y = t * Math.sin(m), f.subVectors(u, h).normalize(), l.push(f.x, f.y, f.z), c.push(_ / i), c.push(g / n);
      }
    for (let g = 1; g <= n; g++)
      for (let _ = 1; _ <= i; _++) {
        const m = (i + 1) * g + _ - 1, p = (i + 1) * (g - 1) + _ - 1, d = (i + 1) * (g - 1) + _, M = (i + 1) * g + _;
        o.push(m, p, M), o.push(p, d, M);
      }
    this.setIndex(o), this.setAttribute("position", new he(a, 3)), this.setAttribute("normal", new he(l, 3)), this.setAttribute("uv", new he(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ae(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
}
class bs extends ge {
  constructor(t = new Zu(new b(-1, -1, 0), new b(-1, 1, 0), new b(1, 1, 0)), e = 64, n = 1, i = 8, r = !1) {
    super(), this.type = "TubeGeometry", this.parameters = {
      path: t,
      tubularSegments: e,
      radius: n,
      radialSegments: i,
      closed: r
    };
    const o = t.computeFrenetFrames(e, r);
    this.tangents = o.tangents, this.normals = o.normals, this.binormals = o.binormals;
    const a = new b(), l = new b(), c = new it();
    let h = new b();
    const u = [], f = [], g = [], _ = [];
    m(), this.setIndex(_), this.setAttribute("position", new he(u, 3)), this.setAttribute("normal", new he(f, 3)), this.setAttribute("uv", new he(g, 2));
    function m() {
      for (let y = 0; y < e; y++)
        p(y);
      p(r === !1 ? e : 0), M(), d();
    }
    function p(y) {
      h = t.getPointAt(y / e, h);
      const x = o.normals[y], N = o.binormals[y];
      for (let R = 0; R <= i; R++) {
        const L = R / i * Math.PI * 2, U = Math.sin(L), E = -Math.cos(L);
        l.x = E * x.x + U * N.x, l.y = E * x.y + U * N.y, l.z = E * x.z + U * N.z, l.normalize(), f.push(l.x, l.y, l.z), a.x = h.x + n * l.x, a.y = h.y + n * l.y, a.z = h.z + n * l.z, u.push(a.x, a.y, a.z);
      }
    }
    function d() {
      for (let y = 1; y <= e; y++)
        for (let x = 1; x <= i; x++) {
          const N = (i + 1) * (y - 1) + (x - 1), R = (i + 1) * y + (x - 1), L = (i + 1) * y + x, U = (i + 1) * (y - 1) + x;
          _.push(N, R, U), _.push(R, L, U);
        }
    }
    function M() {
      for (let y = 0; y <= e; y++)
        for (let x = 0; x <= i; x++)
          c.x = y / e, c.y = x / i, g.push(c.x, c.y);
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
    return new bs(
      new No[t.path.type]().fromJSON(t.path),
      t.tubularSegments,
      t.radius,
      t.radialSegments,
      t.closed
    );
  }
}
class te extends gi {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new dt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new dt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new it(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Nn(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class xs extends te {
  static get type() {
    return "MeshPhysicalMaterial";
  }
  constructor(t) {
    super(), this.isMeshPhysicalMaterial = !0, this.defines = {
      STANDARD: "",
      PHYSICAL: ""
    }, this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new it(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
      get: function() {
        return $e(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
      },
      set: function(e) {
        this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
      }
    }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new dt(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new dt(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new dt(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t);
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
const hu = {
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
class Ev {
  constructor(t, e, n) {
    const i = this;
    let r = !1, o = 0, a = 0, l;
    const c = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.itemStart = function(h) {
      a++, r === !1 && i.onStart !== void 0 && i.onStart(h, o, a), r = !0;
    }, this.itemEnd = function(h) {
      o++, i.onProgress !== void 0 && i.onProgress(h, o, a), o === a && (r = !1, i.onLoad !== void 0 && i.onLoad());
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
      for (let u = 0, f = c.length; u < f; u += 2) {
        const g = c[u], _ = c[u + 1];
        if (g.global && (g.lastIndex = 0), g.test(h))
          return _;
      }
      return null;
    };
  }
}
const Tv = /* @__PURE__ */ new Ev();
class Tl {
  constructor(t) {
    this.manager = t !== void 0 ? t : Tv, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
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
Tl.DEFAULT_MATERIAL_NAME = "__DEFAULT";
class Av extends Tl {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = this, o = hu.get(t);
    if (o !== void 0)
      return r.manager.itemStart(t), setTimeout(function() {
        e && e(o), r.manager.itemEnd(t);
      }, 0), o;
    const a = cr("img");
    function l() {
      h(), hu.add(t, this), e && e(this), r.manager.itemEnd(t);
    }
    function c(u) {
      h(), i && i(u), r.manager.itemError(t), r.manager.itemEnd(t);
    }
    function h() {
      a.removeEventListener("load", l, !1), a.removeEventListener("error", c, !1);
    }
    return a.addEventListener("load", l, !1), a.addEventListener("error", c, !1), t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (a.crossOrigin = this.crossOrigin), r.manager.itemStart(t), a.src = t, a;
  }
}
class Qu extends Tl {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    const r = new tn(), o = new Av(this.manager);
    return o.setCrossOrigin(this.crossOrigin), o.setPath(this.path), o.load(t, function(a) {
      r.image = a, r.needsUpdate = !0, e !== void 0 && e(r);
    }, n, i), r;
  }
}
class Al extends Ue {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new dt(t), this.intensity = e;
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
class td extends Al {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Ue.DEFAULT_UP), this.updateMatrix(), this.groundColor = new dt(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const nl = /* @__PURE__ */ new ve(), uu = /* @__PURE__ */ new b(), du = /* @__PURE__ */ new b();
class ed {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new it(512, 512), this.map = null, this.mapPass = null, this.matrix = new ve(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new gl(), this._frameExtents = new it(1, 1), this._viewportCount = 1, this._viewports = [
      new me(0, 0, 1, 1)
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
    uu.setFromMatrixPosition(t.matrixWorld), e.position.copy(uu), du.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(du), e.updateMatrixWorld(), nl.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(nl), n.set(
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
    ), n.multiply(nl);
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
const fu = /* @__PURE__ */ new ve(), nr = /* @__PURE__ */ new b(), il = /* @__PURE__ */ new b();
class Cv extends ed {
  constructor() {
    super(new vn(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new it(4, 2), this._viewportCount = 6, this._viewports = [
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
      new me(2, 1, 1, 1),
      // negative X
      new me(0, 1, 1, 1),
      // positive Z
      new me(3, 1, 1, 1),
      // negative Z
      new me(1, 1, 1, 1),
      // positive Y
      new me(3, 0, 1, 1),
      // negative Y
      new me(1, 0, 1, 1)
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
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), nr.setFromMatrixPosition(t.matrixWorld), n.position.copy(nr), il.copy(n.position), il.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(il), n.updateMatrixWorld(), i.makeTranslation(-nr.x, -nr.y, -nr.z), fu.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(fu);
  }
}
class Qe extends Al {
  constructor(t, e, n = 0, i = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new Cv();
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
class Rv extends ed {
  constructor() {
    super(new vl(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class pl extends Al {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Ue.DEFAULT_UP), this.updateMatrix(), this.target = new Ue(), this.shadow = new Rv();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class Pv {
  constructor(t = !0) {
    this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = !1;
  }
  start() {
    this.startTime = pu(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0;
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
      const e = pu();
      t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
    }
    return t;
  }
}
function pu() {
  return performance.now();
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "170"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "170");
const nd = {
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
class pr {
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
const Dv = new vl(-1, 1, 1, -1, 0, 1);
class Lv extends ge {
  constructor() {
    super(), this.setAttribute("position", new he([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new he([0, 2, 0, 0, 2, 0], 2));
  }
}
const Fv = new Lv();
class id {
  constructor(t) {
    this._mesh = new I(Fv, t);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(t) {
    t.render(this._mesh, Dv);
  }
  get material() {
    return this._mesh.material;
  }
  set material(t) {
    this._mesh.material = t;
  }
}
class Iv extends pr {
  constructor(t, e) {
    super(), this.textureID = e !== void 0 ? e : "tDiffuse", t instanceof Pe ? (this.uniforms = t.uniforms, this.material = t) : t && (this.uniforms = Lo.clone(t.uniforms), this.material = new Pe({
      name: t.name !== void 0 ? t.name : "unspecified",
      defines: Object.assign({}, t.defines),
      uniforms: this.uniforms,
      vertexShader: t.vertexShader,
      fragmentShader: t.fragmentShader
    })), this.fsQuad = new id(this.material);
  }
  render(t, e, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this.fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this.fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this.fsQuad.dispose();
  }
}
class mu extends pr {
  constructor(t, e) {
    super(), this.scene = t, this.camera = e, this.clear = !0, this.needsSwap = !1, this.inverse = !1;
  }
  render(t, e, n) {
    const i = t.getContext(), r = t.state;
    r.buffers.color.setMask(!1), r.buffers.depth.setMask(!1), r.buffers.color.setLocked(!0), r.buffers.depth.setLocked(!0);
    let o, a;
    this.inverse ? (o = 0, a = 1) : (o = 1, a = 0), r.buffers.stencil.setTest(!0), r.buffers.stencil.setOp(i.REPLACE, i.REPLACE, i.REPLACE), r.buffers.stencil.setFunc(i.ALWAYS, o, 4294967295), r.buffers.stencil.setClear(a), r.buffers.stencil.setLocked(!0), t.setRenderTarget(n), this.clear && t.clear(), t.render(this.scene, this.camera), t.setRenderTarget(e), this.clear && t.clear(), t.render(this.scene, this.camera), r.buffers.color.setLocked(!1), r.buffers.depth.setLocked(!1), r.buffers.color.setMask(!0), r.buffers.depth.setMask(!0), r.buffers.stencil.setLocked(!1), r.buffers.stencil.setFunc(i.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(i.KEEP, i.KEEP, i.KEEP), r.buffers.stencil.setLocked(!0);
  }
}
class Uv extends pr {
  constructor() {
    super(), this.needsSwap = !1;
  }
  render(t) {
    t.state.buffers.stencil.setLocked(!1), t.state.buffers.stencil.setTest(!1);
  }
}
class Nv {
  constructor(t, e) {
    if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
      const n = t.getSize(new it());
      this._width = n.width, this._height = n.height, e = new bn(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: 1016 }), e.texture.name = "EffectComposer.rt1";
    } else
      this._width = e.width, this._height = e.height;
    this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new Iv(nd), this.copyPass.material.blending = 0, this.clock = new Pv();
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
      const o = this.passes[i];
      if (o.enabled !== !1) {
        if (o.renderToScreen = this.renderToScreen && this.isLastEnabledPass(i), o.render(this.renderer, this.writeBuffer, this.readBuffer, t, n), o.needsSwap) {
          if (n) {
            const a = this.renderer.getContext(), l = this.renderer.state.buffers.stencil;
            l.setFunc(a.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, t), l.setFunc(a.EQUAL, 1, 4294967295);
          }
          this.swapBuffers();
        }
        mu !== void 0 && (o instanceof mu ? n = !0 : o instanceof Uv && (n = !1));
      }
    }
    this.renderer.setRenderTarget(e);
  }
  reset(t) {
    if (t === void 0) {
      const e = this.renderer.getSize(new it());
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
class Bv extends pr {
  constructor(t, e, n = null, i = null, r = null) {
    super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = i, this.clearAlpha = r, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new dt();
  }
  render(t, e, n) {
    const i = t.autoClear;
    t.autoClear = !1;
    let r, o;
    this.overrideMaterial !== null && (o = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (t.getClearColor(this._oldClearColor), t.setClearColor(this.clearColor, t.getClearAlpha())), this.clearAlpha !== null && (r = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)), this.clearDepth == !0 && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor), this.clearAlpha !== null && t.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = o), t.autoClear = i;
  }
}
const zv = {
  uniforms: {
    tDiffuse: { value: null },
    luminosityThreshold: { value: 1 },
    smoothWidth: { value: 1 },
    defaultColor: { value: new dt(0) },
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
class Es extends pr {
  constructor(t, e, n, i) {
    super(), this.strength = e !== void 0 ? e : 1, this.radius = n, this.threshold = i, this.resolution = t !== void 0 ? new it(t.x, t.y) : new it(256, 256), this.clearColor = new dt(0, 0, 0), this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new bn(r, o, { type: 1016 }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
    for (let u = 0; u < this.nMips; u++) {
      const f = new bn(r, o, { type: 1016 });
      f.texture.name = "UnrealBloomPass.h" + u, f.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(f);
      const g = new bn(r, o, { type: 1016 });
      g.texture.name = "UnrealBloomPass.v" + u, g.texture.generateMipmaps = !1, this.renderTargetsVertical.push(g), r = Math.round(r / 2), o = Math.round(o / 2);
    }
    const a = zv;
    this.highPassUniforms = Lo.clone(a.uniforms), this.highPassUniforms.luminosityThreshold.value = i, this.highPassUniforms.smoothWidth.value = 0.01, this.materialHighPassFilter = new Pe({
      uniforms: this.highPassUniforms,
      vertexShader: a.vertexShader,
      fragmentShader: a.fragmentShader
    }), this.separableBlurMaterials = [];
    const l = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
    for (let u = 0; u < this.nMips; u++)
      this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])), this.separableBlurMaterials[u].uniforms.invSize.value = new it(1 / r, 1 / o), r = Math.round(r / 2), o = Math.round(o / 2);
    this.compositeMaterial = this.getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, this.compositeMaterial.uniforms.bloomStrength.value = e, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    const c = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [new b(1, 1, 1), new b(1, 1, 1), new b(1, 1, 1), new b(1, 1, 1), new b(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors;
    const h = nd;
    this.copyUniforms = Lo.clone(h.uniforms), this.blendMaterial = new Pe({
      uniforms: this.copyUniforms,
      vertexShader: h.vertexShader,
      fragmentShader: h.fragmentShader,
      blending: 2,
      depthTest: !1,
      depthWrite: !1,
      transparent: !0
    }), this.enabled = !0, this.needsSwap = !1, this._oldClearColor = new dt(), this.oldClearAlpha = 1, this.basic = new Ht(), this.fsQuad = new id(null);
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
      this.renderTargetsHorizontal[r].setSize(n, i), this.renderTargetsVertical[r].setSize(n, i), this.separableBlurMaterials[r].uniforms.invSize.value = new it(1 / n, 1 / i), n = Math.round(n / 2), i = Math.round(i / 2);
  }
  render(t, e, n, i, r) {
    t.getClearColor(this._oldClearColor), this.oldClearAlpha = t.getClearAlpha();
    const o = t.autoClear;
    t.autoClear = !1, t.setClearColor(this.clearColor, 0), r && t.state.buffers.stencil.setTest(!1), this.renderToScreen && (this.fsQuad.material = this.basic, this.basic.map = n.texture, t.setRenderTarget(null), t.clear(), this.fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = n.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this.fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright), t.clear(), this.fsQuad.render(t);
    let a = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++)
      this.fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = a.texture, this.separableBlurMaterials[l].uniforms.direction.value = Es.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[l]), t.clear(), this.fsQuad.render(t), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = Es.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[l]), t.clear(), this.fsQuad.render(t), a = this.renderTargetsVertical[l];
    this.fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this.fsQuad.render(t), this.fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, r && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(n), this.fsQuad.render(t)), t.setClearColor(this._oldClearColor, this.oldClearAlpha), t.autoClear = o;
  }
  getSeperableBlurMaterial(t) {
    const e = [];
    for (let n = 0; n < t; n++)
      e.push(0.39894 * Math.exp(-0.5 * n * n / (t * t)) / t);
    return new Pe({
      defines: {
        KERNEL_RADIUS: t
      },
      uniforms: {
        colorTexture: { value: null },
        invSize: { value: new it(0.5, 0.5) },
        // inverse texture size
        direction: { value: new it(0.5, 0.5) },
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
    return new Pe({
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
Es.BlurDirectionX = new it(1, 0);
Es.BlurDirectionY = new it(0, 1);
class Ov {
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
    const n = t.sampleRate * e, i = t.createBuffer(1, n, t.sampleRate), r = i.getChannelData(0);
    let o = 0, a = 0, l = 0, c = 0, h = 0, u = 0, f = 0;
    for (let g = 0; g < n; g++) {
      const _ = Math.random() * 2 - 1;
      o = 0.99886 * o + _ * 0.0555179, a = 0.99332 * a + _ * 0.0750759, l = 0.969 * l + _ * 0.153852, c = 0.8665 * c + _ * 0.3104856, h = 0.55 * h + _ * 0.5329522, u = -0.7616 * u - _ * 0.016898, r[g] = (o + a + l + c + h + u + f + _ * 0.5362) * 0.04, f = _ * 0.115926;
    }
    return i;
  }
  buildDreamPad(t, e) {
    const n = [110, 164.81, 220, 277.18, 329.63, 415.3], i = t.createBiquadFilter();
    i.type = "lowpass", i.frequency.value = 540, i.Q.value = 1.4;
    const r = t.createOscillator();
    r.type = "sine", r.frequency.value = 0.07;
    const o = t.createGain();
    o.gain.value = 260, r.connect(o).connect(i.frequency), r.start(), this.oscillators.push(r);
    const a = t.createGain();
    a.gain.value = 0.14, i.connect(a).connect(e), n.forEach((l, c) => {
      const h = t.createOscillator();
      h.type = c % 2 === 0 ? "sine" : "triangle", h.frequency.value = l, h.detune.value = (c - 2.5) * 4.5;
      const u = t.createGain();
      u.gain.value = c < 2 ? 0.24 : 0.095, h.connect(u).connect(i), h.start(), this.oscillators.push(h), this.ambientNodes.push(u);
    }), this.ambientNodes.push(i, a, o);
  }
  buildWindLayer(t, e) {
    const n = t.createBufferSource();
    n.buffer = this.createPinkNoiseBuffer(t, 5), n.loop = !0;
    const i = t.createBiquadFilter();
    i.type = "bandpass", i.frequency.value = 340, i.Q.value = 1.8;
    const r = t.createOscillator();
    r.frequency.value = 0.11;
    const o = t.createGain();
    o.gain.value = 170, r.connect(o).connect(i.frequency), r.start(), this.oscillators.push(r);
    const a = t.createGain();
    a.gain.value = 0.2, n.connect(i).connect(a).connect(e), n.start(), this.sources.push(n), this.ambientNodes.push(i, a, o);
  }
  buildWaterfallSpatial(t, e) {
    const n = t.createBufferSource();
    n.buffer = this.createPinkNoiseBuffer(t, 4), n.loop = !0;
    const i = t.createBiquadFilter();
    i.type = "lowpass", i.frequency.value = 1250;
    const r = t.createGain();
    r.gain.value = 0.42;
    try {
      const o = t.createPanner();
      o.panningModel = "HRTF", o.distanceModel = "inverse", o.refDistance = 9, o.maxDistance = 68, o.rolloffFactor = 1.25, o.positionX.value = -24, o.positionY.value = 1.5, o.positionZ.value = -50, n.connect(i).connect(r).connect(o).connect(e), this.waterfallPanner = o;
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
          const o = e.createGain();
          o.gain.setValueAtTime(1e-4, n), o.gain.linearRampToValueAtTime(0.06, n + 0.5), o.gain.exponentialRampToValueAtTime(1e-4, n + 1.65);
          const a = e.createStereoPanner?.();
          a ? (a.pan.value = Math.random() * 1.6 - 0.8, i.connect(r).connect(o).connect(a).connect(this.masterGain)) : i.connect(r).connect(o).connect(this.masterGain), i.start(n), i.stop(n + 1.75);
        } catch {
        }
        t();
      }, 9e3 + Math.random() * 12e3);
    };
    t();
  }
  updateListener(t, e, n, i, r) {
    if (!this.ctx || !this.initialized) return;
    const o = this.ctx.listener;
    try {
      if (o.positionX && (o.positionX.value = t, o.positionY.value = e, o.positionZ.value = n, o.forwardX.value = i, o.forwardY.value = 0, o.forwardZ.value = r, o.upX.value = 0, o.upY.value = 1, o.upZ.value = 0), this.waterfallPanner && this.waterfallGain) {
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
        const o = e.createGain();
        o.gain.setValueAtTime(1e-3, n), o.gain.linearRampToValueAtTime(0.32, n + i * 0.3), o.gain.exponentialRampToValueAtTime(1e-4, n + i), r.connect(o).connect(this.masterGain), r.start(n), r.stop(n + i + 0.05);
        const a = e.createBufferSource();
        a.buffer = this.createPinkNoiseBuffer(e, i);
        const l = e.createBiquadFilter();
        l.type = "bandpass", l.Q.value = 3, l.frequency.setValueAtTime(t ? 1800 : 180, n), l.frequency.exponentialRampToValueAtTime(t ? 240 : 2100, n + i * 0.85);
        const c = e.createGain();
        c.gain.setValueAtTime(1e-3, n), c.gain.linearRampToValueAtTime(0.38, n + i * 0.45), c.gain.exponentialRampToValueAtTime(1e-4, n + i), a.connect(l).connect(c).connect(this.masterGain), a.start(n), a.stop(n + i + 0.05);
      } catch {
      }
  }
  playChime(t = [523.25, 659.25, 783.99, 1046.5]) {
    if (!(!this.ctx || !this.masterGain || this.muted))
      try {
        const e = this.ctx, n = e.currentTime;
        t.forEach((i, r) => {
          const o = n + r * 0.085, a = e.createOscillator();
          a.type = "triangle", a.frequency.setValueAtTime(i, o);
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
  playLumiChime() {
    this.playChime([783.99, 1046.5, 1318.5]);
  }
  playEventCue(t) {
    !this.ctx || !this.masterGain || this.muted || (t === "the-eclipse" || t === "sleeping-giant" ? this.playPortalWhoosh(!1) : t === "meteor-shower" || t === "cosmic-bloom" ? this.playChime([523.25, 659.25, 783.99, 1174.66]) : t === "frozen-time" && this.playChime([659.25, 493.88, 392]));
  }
  setParallelMode(t) {
    if (!this.ctx) return;
    const e = t ? -280 : 0, n = this.ctx.currentTime;
    this.oscillators.forEach((i, r) => {
      try {
        i.detune.setTargetAtTime(e + (r - 2.5) * (t ? -6 : 4.5), n, 0.65);
      } catch {
      }
    });
  }
  setUnderwaterFilter(t) {
    this.ambientNodes.forEach((e) => {
      if (e instanceof BiquadFilterNode && e.type === "lowpass" && this.ctx)
        try {
          e.frequency.setTargetAtTime(t ? 260 : 540, this.ctx.currentTime, 0.35);
        } catch {
        }
    });
  }
  schedulePiano() {
    const t = [220, 277.18, 329.63, 369.99, 440, 493.88, 554.37, 659.25], e = () => {
      this.pianoTimer = window.setTimeout(() => {
        if (!this.ctx || !this.masterGain || this.muted) {
          e();
          return;
        }
        try {
          const n = this.ctx, i = n.currentTime, r = Math.random() < 0.35 ? 2 : 1;
          for (let o = 0; o < r; o++) {
            const a = t[Math.floor(Math.random() * t.length)], l = i + o * 0.42, c = n.createOscillator();
            c.type = "triangle", c.frequency.setValueAtTime(a, l);
            const h = n.createOscillator();
            h.type = "sine", h.frequency.setValueAtTime(a * 0.5, l);
            const u = n.createBiquadFilter();
            u.type = "lowpass", u.frequency.setValueAtTime(1150, l), u.frequency.exponentialRampToValueAtTime(320, l + 3.8);
            const f = n.createGain();
            f.gain.setValueAtTime(1e-4, l), f.gain.linearRampToValueAtTime(0.055, l + 0.04), f.gain.exponentialRampToValueAtTime(1e-4, l + 4.4), c.connect(u), h.connect(u), u.connect(f).connect(this.masterGain), c.start(l), h.start(l), c.stop(l + 4.5), h.stop(l + 4.5);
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
const sd = "pixelhaus_beyond_the_iris_v1", ir = {
  cloudIsland: { id: "cloud-island", label: "Aether Cloud Isle", subtitle: "Hidden Inside the Mist", x: -28, y: 16.5, z: -84, radius: 5.2, color: "#E4F5FF" }
}, hn = [
  "frag-origin",
  "frag-archive",
  "frag-waterfall",
  "frag-workshop",
  "frag-astronaut"
], Cl = [
  {
    id: "frag-origin",
    name: "Iris of Memory",
    clue: "Nestled among the glowing roots of the Great Ancient Tree at The Origin.",
    x: -3.4,
    y: 1.9,
    z: -3.8,
    hex: "#3DE0A8",
    islandId: "origin"
  },
  {
    id: "frag-archive",
    name: "Iris of Creation",
    clue: "Atop the high fractured pedestal behind The Archive’s glowing portals.",
    x: -55.5,
    y: 9.2,
    z: -34,
    hex: "#78DCE8",
    islandId: "archive-spire"
  },
  {
    id: "frag-waterfall",
    name: "Iris of Tides",
    clue: "Step straight through the luminous waterfall curtain to find the hidden grotto.",
    x: -24,
    y: 4.15,
    z: -57.5,
    hex: "#5AE8F5",
    islandId: "hidden-grotto"
  },
  {
    id: "frag-workshop",
    name: "Iris of Craft",
    clue: "Resting beside the Clock Spire where brass gears turn backwards.",
    x: 58.6,
    y: 5.55,
    z: -25.4,
    hex: "#FFE6A3",
    islandId: "workshop-spire"
  },
  {
    id: "frag-astronaut",
    name: "Iris of Wonder",
    clue: "Drifting near the lone astronaut on the far eastern mist ledge.",
    x: 48.2,
    y: 6,
    z: -1.4,
    hex: "#3DE0A8",
    islandId: "astronaut-ledge"
  }
], sl = Object.fromEntries(
  Cl.map((s) => [s.id, { name: s.name, clue: s.clue }])
), Ro = ["origin", "archive", "workshop", "wishing-well", "unknown"], gu = [
  { id: "first-awakening", title: "First Awakening", desc: "Stepped beyond the iris for the first time." },
  { id: "wanderer", title: "The Wanderer", desc: "Discovered all five core floating islands." },
  { id: "stargazer", title: "Stargazer", desc: "Paused by the Origin bench or wished into the sky." },
  { id: "time-traveller", title: "Time Traveller", desc: "Observed the Chrono-Reverse Dial or slowed time." },
  { id: "observer", title: "The Observer", desc: "Entered an interactive Archive project universe." },
  { id: "beyond-reality", title: "Beyond Reality", desc: "Stepped through the mirror to The Other Side." },
  { id: "collector", title: "The Collector", desc: "Gathered all five Iris Fragments." },
  { id: "lucid-dreamer", title: "Lucid Dreamer", desc: "Unlocked and activated Lucid Dream mode." },
  { id: "awakened", title: "The Awakened", desc: "Witnessed The Hidden Truth behind the eye." },
  { id: "memory-keeper", title: "Keeper of Memories", desc: "Uncovered 6 or more hidden memories." }
], vu = [
  { id: "mem-tree", title: "First Curiosity", text: "Every creation begins somewhere. Mine began with curiosity — and refusing generic templates." },
  { id: "mem-bench", title: "Overlook Bench", text: "Sometimes the quietest angle reveals how far a single idea can float." },
  { id: "mem-cabin", title: "Abandoned Cabin", text: "Draft notes, wireframes, and late-night experiments left warmly glowing beside the roots." },
  { id: "mem-portal-novawave", title: "Blue Ocean City", text: "NovaWave proved dense community features stay calm when layout structure comes first." },
  { id: "mem-portal-kairo", title: "Emerald Race Hall", text: "Kairo traded flat boxes for an illustrated centerpiece and tactile 3D perspective." },
  { id: "mem-portal-lowstack", title: "Ultraviolet Vault", text: "Vexen Lowstack united points, store stock, raffles, and bounties into one synced world." },
  { id: "mem-portal-clashframe", title: "Championship Arena", text: "CLASHFRAME turned community clips into reconciled brackets, 3D trophies, and broadcast overlays." },
  { id: "mem-builder", title: "Blueprint Draft", text: "A bespoke tool in The Workshop turning raw sparks into structured project briefs." },
  { id: "mem-clock", title: "Backwards Hour", text: "Reversing time reveals which tiny craft details actually endure." },
  { id: "mem-astro", title: "Quiet Orbit", text: "Floating headphones still hum ambient melodies far above the cloud line." },
  { id: "mem-other-side", title: "Mirror Inversion", text: "Behind every luminous dream sleeps its quiet reflection." },
  { id: "mem-infinite", title: "Tiny Eye Inside", text: "A miniature homepage floating in the Workshop — peering back inside itself." }
], kv = {
  novawave: {
    title: "NovaWave",
    subtitle: "Digital Ocean City",
    primary: "#2077F8",
    secondary: "#60A5FA",
    bg: "#040B1A",
    fog: "#071630",
    skyTop: "#030816"
  },
  kairo: {
    title: "Kairo",
    subtitle: "Emerald & Gold Kingdom",
    primary: "#53FC18",
    secondary: "#EDCF77",
    bg: "#030D0B",
    fog: "#07221B",
    skyTop: "#020A08"
  },
  lowstack: {
    title: "Vexen Lowstack",
    subtitle: "Ultraviolet Crystal Realm",
    primary: "#8B5CF6",
    secondary: "#EC4899",
    bg: "#0B0416",
    fog: "#1A0B2E",
    skyTop: "#070210"
  },
  clashframe: {
    title: "CLASHFRAME",
    subtitle: "Championship Arena",
    primary: "#FF5722",
    secondary: "#00D9FF",
    bg: "#09090B",
    fog: "#161318",
    skyTop: "#060608"
  }
}, Qn = {
  midnight: {
    id: "midnight",
    label: "Midnight",
    skyDeep: "#040912",
    skyMid: "#0D2038",
    skyHorizon: "#195443",
    fog: "#0A1826",
    fogDensity: 72e-4,
    moonLight: "#D2EEFF",
    moonIntensity: 1.95,
    hemiSky: "#8DC7E2",
    hemiGround: "#1B4638",
    exposure: 1.24
  },
  morning: {
    id: "morning",
    label: "Morning",
    skyDeep: "#102438",
    skyMid: "#2D5875",
    skyHorizon: "#E8B87D",
    fog: "#324B5C",
    fogDensity: 62e-4,
    moonLight: "#FFE6B8",
    moonIntensity: 2.35,
    hemiSky: "#B8DCF0",
    hemiGround: "#2C5A46",
    exposure: 1.32
  },
  afternoon: {
    id: "afternoon",
    label: "Afternoon",
    skyDeep: "#0E2D4D",
    skyMid: "#2B6E94",
    skyHorizon: "#8CCFB8",
    fog: "#23526A",
    fogDensity: 52e-4,
    moonLight: "#F4FAFF",
    moonIntensity: 2.45,
    hemiSky: "#C4ECFF",
    hemiGround: "#235A45",
    exposure: 1.3
  },
  evening: {
    id: "evening",
    label: "Evening",
    skyDeep: "#110C22",
    skyMid: "#3C2348",
    skyHorizon: "#C77A8D",
    fog: "#261830",
    fogDensity: 68e-4,
    moonLight: "#FFD3B8",
    moonIntensity: 1.9,
    hemiSky: "#D2A6C4",
    hemiGround: "#1C2F28",
    exposure: 1.22
  },
  "3am": {
    id: "3am",
    label: "3 AM",
    skyDeep: "#020408",
    skyMid: "#071222",
    skyHorizon: "#0C2D2B",
    fog: "#050C14",
    fogDensity: 86e-4,
    moonLight: "#8ED8F0",
    moonIntensity: 1.45,
    hemiSky: "#4B7D96",
    hemiGround: "#0E2420",
    exposure: 1.12
  }
};
function _u() {
  const s = (/* @__PURE__ */ new Date()).getHours();
  return s >= 2 && s < 5 ? "3am" : s >= 5 && s < 10 ? "morning" : s >= 10 && s < 16 ? "afternoon" : s >= 16 && s < 20 ? "evening" : "midnight";
}
const Gv = [
  { label: "Craft Foundation", detail: "Custom responsive websites, typography hierarchy, and interactive UI built from scratch." },
  { label: "NovaWave", detail: "Multi-view creator rewards hub concept with leaderboards, loyalty tiers, and 10 arcade modules." },
  { label: "Kairo", detail: "Streaming & race hub concept pairing noir-emerald direction with pointer-reactive 3D UI." },
  { label: "Vexen Lowstack", detail: "Six-view creator hub uniting points wallets, store inventory, raffles, and bounties." },
  { label: "CLASHFRAME", detail: "Esports clip battle arena featuring animated 3D trophy, 12 procedural clips, and bracket engine." },
  { label: "Beyond the Iris", detail: "This hidden real-time WebGL2 & 2.5D subconscious universe living behind the homepage eye." }
], Po = {
  "celestial-migration": "Celestial Migration",
  "meteor-shower": "Meteor Shower",
  "gravity-reversal": "Gravity Reversal",
  "the-eclipse": "The Eclipse",
  "frozen-time": "Frozen Time",
  "memory-rain": "Memory Rain",
  "sleeping-giant": "The Sleeping Giant Stirs",
  "cosmic-bloom": "Cosmic Bloom"
}, xu = {
  "celestial-migration": 16,
  "meteor-shower": 12,
  "gravity-reversal": 9,
  "the-eclipse": 14,
  "frozen-time": 8,
  "memory-rain": 12,
  "sleeping-giant": 11,
  "cosmic-bloom": 10
}, Vv = Object.keys(Po);
class Hv {
  activeId = null;
  elapsed = 0;
  cooldown = 26;
  lastId = null;
  reducedMotion;
  onAnnounce;
  constructor(t, e) {
    this.reducedMotion = t, this.onAnnounce = e;
  }
  trigger(t) {
    this.activeId = t, this.elapsed = 0, this.lastId = t, this.cooldown = 36 + Math.random() * 24, this.onAnnounce?.(t, Po[t]);
  }
  tick(t) {
    if (this.reducedMotion && !this.activeId)
      return { id: null, progress: 0, label: "" };
    if (this.activeId) {
      const e = xu[this.activeId];
      return this.elapsed += t, this.elapsed >= e ? (this.activeId = null, this.elapsed = 0, { id: null, progress: 0, label: "" }) : {
        id: this.activeId,
        progress: Math.max(0, Math.min(1, this.elapsed / e)),
        label: Po[this.activeId]
      };
    }
    if (this.cooldown -= t, this.cooldown <= 0 && !this.reducedMotion) {
      const e = Vv.filter((i) => i !== this.lastId), n = e[Math.floor(Math.random() * e.length)];
      this.trigger(n);
    }
    return { id: null, progress: 0, label: "" };
  }
  getCurrent() {
    return this.activeId ? {
      id: this.activeId,
      progress: Math.max(0, Math.min(1, this.elapsed / xu[this.activeId])),
      label: Po[this.activeId]
    } : { id: null, progress: 0, label: "" };
  }
}
const Do = 1.72, Wv = 0.48, _s = { x: 0, y: 0.4, z: 16.5 };
class Xv {
  islands = [];
  slabs = [];
  colliders = [];
  getIslandSurfaceY(t, e, n) {
    const i = e - t.x, r = n - t.z, o = Math.hypot(i, r);
    if (o > t.radius + 0.35) return null;
    const a = Math.min(1, o / t.radius), l = Math.cos(a * Math.PI * 0.5) * 0.35, c = t.heightOffset ? t.heightOffset(i, r, a) : 0;
    return t.y + l + c;
  }
  getSlabSurfaceY(t, e, n) {
    if (!t.active) return null;
    const i = e - t.cx, r = n - t.cz, o = Math.cos(-t.yaw), a = Math.sin(-t.yaw), l = i * o - r * a, c = i * a + r * o;
    if (Math.abs(l) > t.halfW + 0.32 || Math.abs(c) > t.halfL + 0.32) return null;
    const h = Math.max(0, Math.min(1, (t.halfL - c) / (t.halfL * 2)));
    return t.yStart + (t.yEnd - t.yStart) * h;
  }
  getGroundHeightAt(t, e, n) {
    let i = null;
    const r = 1.65;
    for (const o of this.islands) {
      const a = this.getIslandSurfaceY(o, t, e);
      a !== null && a <= n + r && (i === null || a > i) && (i = a);
    }
    for (const o of this.slabs) {
      const a = this.getSlabSurfaceY(o, t, e);
      a !== null && a <= n + r && (i === null || a > i) && (i = a);
    }
    return i;
  }
  step(t, e, n, i) {
    const r = Math.min(n, 0.05), l = e.sprint ? 10.6 : 6.2, c = Math.sin(t.yaw), h = Math.cos(t.yaw), u = -c, f = -h, g = h, _ = -c;
    let m = u * e.forward + g * e.right, p = f * e.forward + _ * e.right;
    const d = Math.hypot(m, p);
    d > 1 && (m /= d, p /= d);
    const M = t.grounded ? 13.5 : 5.2, y = t.grounded ? 10.2 : 1.6;
    d > 0.01 ? (t.vx += (m * l - t.vx) * Math.min(1, M * r), t.vz += (p * l - t.vz) * Math.min(1, M * r)) : (t.vx -= t.vx * Math.min(1, y * r), t.vz -= t.vz * Math.min(1, y * r), Math.abs(t.vx) < 0.02 && (t.vx = 0), Math.abs(t.vz) < 0.02 && (t.vz = 0)), e.jumpPressed ? t.jumpBufferTimer = 0.14 : t.jumpBufferTimer = Math.max(0, t.jumpBufferTimer - r), t.grounded ? t.coyoteTimer = 0.15 : t.coyoteTimer = Math.max(0, t.coyoteTimer - r), t.jumpBufferTimer > 0 && t.coyoteTimer > 0 && (t.vy = 7.4, t.grounded = !1, t.coyoteTimer = 0, t.jumpBufferTimer = 0);
    const x = t.vy > 0 ? 11.2 : 10;
    t.vy = Math.max(-24, t.vy - x * r);
    let N = t.x + t.vx * r, R = t.z + t.vz * r, L = t.y + t.vy * r;
    for (const E of this.colliders) {
      if (L + Do < E.minY || L > E.maxY) continue;
      const S = N - E.x, P = R - E.z, G = Math.hypot(S, P), z = E.radius + Wv;
      if (G < z)
        if (G > 1e-4) {
          const H = S / G, K = P / G;
          N = E.x + H * z, R = E.z + K * z;
        } else
          N = E.x + z;
    }
    const U = this.getGroundHeightAt(N, R, t.y);
    U !== null && L <= U + 0.08 && t.vy <= 0.1 ? (L = U, t.vy = 0, t.grounded = !0) : U !== null && t.grounded && L - U < 0.65 && t.vy <= 0 ? (L = U, t.vy = 0) : t.grounded = !1, t.x = N, t.y = L, t.z = R, t.movingSpeed = Math.hypot(t.vx, t.vz), t.grounded && t.movingSpeed > 0.5 && (t.bobPhase += r * (e.sprint ? 11.5 : 7.8)), t.y < -14 && !t.respawning && (t.respawning = !0, i());
  }
}
function qv(s, t = "./") {
  const e = s.id === "novawave" || s.id === "kairo" || s.id === "lowstack" || s.id === "clashframe" ? s.id : "novawave", n = kv[e], i = new xl();
  i.background = new dt(n.bg), i.fog = new Kn(n.fog, 0.018);
  const r = [], o = [], a = [], l = (P) => (r.push(P), P), c = (P) => (o.push(P), P);
  i.add(new td(n.secondary, n.bg, 1.35));
  const h = new pl("#F4F8FF", 1.8);
  h.position.set(12, 22, 16), i.add(h);
  const u = new Qe(n.primary, 4.5, 42, 1.3);
  u.position.set(-10, 6, -8);
  const f = new Qe(n.secondary, 4.2, 42, 1.3);
  f.position.set(10, 6, -8), i.add(u, f);
  const g = new I(
    l(new ln(48, 64)),
    c(new te({ color: "#0B121D", roughness: 0.24, metalness: 0.65 }))
  );
  g.rotation.x = -Math.PI / 2, i.add(g);
  const _ = new I(
    l(new Ae(9.6, 0.08, 12, 72)),
    c(new Ht({ color: n.primary }))
  );
  _.rotation.x = Math.PI / 2, _.position.y = 0.05, i.add(_);
  const m = new I(
    l(new zt(8.6, 5.2, 0.22)),
    c(new te({ color: "#141B26", roughness: 0.28, metalness: 0.85 }))
  );
  m.position.set(0, 4.4, -10.5), i.add(m);
  const p = new I(
    l(new zt(8.9, 5.5, 0.14)),
    c(new Ht({ color: n.primary, transparent: !0, opacity: 0.65 }))
  );
  p.position.set(0, 4.4, -10.65), i.add(p);
  const d = c(new Ht({ color: "#121826" })), M = s.desktopWebp || s.desktopFallback;
  M && new Qu().load(
    M.startsWith("http") ? M : `${t}${M}`,
    (P) => {
      P.colorSpace = Le, d.map = P, d.color.set("#FFFFFF"), d.needsUpdate = !0, a.push(P);
    },
    void 0,
    () => {
    }
  );
  const y = new I(l(new Te(8.2, 4.8)), d);
  y.position.set(0, 4.4, -10.36), i.add(y);
  const x = [];
  if (e === "novawave") {
    const P = c(new te({ color: "#0A1A36", emissive: "#103B8A", emissiveIntensity: 0.42, roughness: 0.3, metalness: 0.7 }));
    for (let G = 0; G < 18; G++) {
      const z = G / 18 * Math.PI * 2, H = 16 + G % 3 * 6, K = 5 + G % 5 * 4.2, q = new I(l(new zt(1.9, K, 1.9)), P);
      q.position.set(Math.cos(z) * H, K * 0.5, Math.sin(z) * H - 6), i.add(q);
    }
    for (let G = 0; G < 6; G++) {
      const z = G < 3 ? -1 : 1, H = G % 3, K = new I(
        l(new cn(0.55, 0)),
        c(new te({ color: "#60A5FA", emissive: "#2077F8", emissiveIntensity: 0.85, roughness: 0.2 }))
      );
      K.position.set(z * (6.2 + H * 1.4), 2.1 + H * 1.35, -7.8 - H * 0.6), i.add(K), x.push(K);
    }
  } else if (e === "kairo") {
    const P = c(new te({ color: "#EDCF77", emissive: "#624E1E", emissiveIntensity: 0.28, roughness: 0.24, metalness: 0.92 })), G = c(new te({ color: "#082E24", emissive: "#0F6248", emissiveIntensity: 0.36, roughness: 0.38 }));
    for (let z = -2; z <= 2; z++) {
      const H = new I(l(new Ae(6.8, 0.28, 12, 48, Math.PI)), P);
      H.position.set(z * 4.5, 0, -14 - Math.abs(z) * 2.5), i.add(H);
    }
    [-5.5, 5.5].forEach((z) => {
      const H = new I(l(new ce(0.9, 1.2, 2.6, 8)), G);
      H.position.set(z, 1.3, -7.2);
      const K = new I(l(new ce(0.85, 0.3, 1.4, 16)), P);
      K.position.set(z, 3.6, -7.2), i.add(H, K), x.push(K);
    });
  } else if (e === "lowstack") {
    const P = c(new xs({ color: "#C4B5FD", emissive: "#7C3AED", emissiveIntensity: 0.65, roughness: 0.14, clearcoat: 1 }));
    for (let z = 0; z < 14; z++) {
      const H = z / 14 * Math.PI * 2, K = 12 + z % 3 * 4, q = 2.6 + z % 4 * 1.4, st = new I(l(new cn(0.85, 0)), P);
      st.scale.set(0.65, q * 0.55, 0.65), st.position.set(Math.cos(H) * K, 1.8 + z % 3 * 1.6, Math.sin(H) * K - 8), i.add(st), x.push(st);
    }
    const G = new I(l(new Ae(6.2, 0.08, 10, 64)), c(new Ht({ color: "#EC4899" })));
    G.position.set(0, 4.4, -10.5), i.add(G), x.push(G);
  } else {
    const P = c(new Ht({ color: "#FF5722" })), G = c(new Ht({ color: "#00D9FF" })), z = c(new te({ color: "#FFD466", emissive: "#6E4C14", emissiveIntensity: 0.35, roughness: 0.2, metalness: 0.94 }));
    [-1, 1].forEach((qt) => {
      const re = new I(
        l(new wn(2.6, 20, 24, 1, !0)),
        c(new Ht({ color: qt < 0 ? "#FF5722" : "#00D9FF", transparent: !0, opacity: 0.08, side: 2, depthWrite: !1, blending: 2 }))
      );
      re.position.set(qt * 10.5, 10, -10), re.rotation.z = qt * 0.28, i.add(re);
      const nt = new I(l(new zt(0.32, 9, 0.32)), qt < 0 ? P : G);
      nt.position.set(qt * 7.8, 4.5, -10.6), i.add(nt);
    });
    const H = new le();
    H.position.set(0, 0.05, -5.2);
    const K = new I(l(new ce(0.95, 1.15, 0.35, 16)), c(new te({ color: "#14171D", roughness: 0.3, metalness: 0.85 })));
    K.position.y = 0.18;
    const q = new I(l(new ce(0.24, 0.42, 0.72, 16)), z);
    q.position.y = 0.7;
    const st = new I(l(new ce(0.84, 0.3, 0.92, 24)), z);
    st.position.y = 1.45;
    const Z = new I(l(new Ae(0.84, 0.07, 10, 32)), z);
    Z.rotation.x = Math.PI / 2, Z.position.y = 1.91;
    const ct = new I(l(new Ae(0.42, 0.06, 8, 24, Math.PI * 1.15)), z);
    ct.position.set(-0.78, 1.5, 0), ct.rotation.z = Math.PI * 0.44;
    const gt = ct.clone();
    gt.position.x = 0.78, gt.rotation.z = -Math.PI * 0.44;
    const Ct = new I(l(new cn(0.32, 0)), c(new Ht({ color: "#FFE6A3" })));
    Ct.position.y = 2.15, H.add(K, q, st, Z, ct, gt, Ct), i.add(H), x.push(H);
  }
  const N = 180, R = new Float32Array(N * 3);
  for (let P = 0; P < N; P++) {
    const G = Math.random() * Math.PI * 2, z = 4 + Math.random() * 24;
    R[P * 3] = Math.cos(G) * z, R[P * 3 + 1] = 0.5 + Math.random() * 12, R[P * 3 + 2] = Math.sin(G) * z - 8;
  }
  const L = l(new ge());
  L.setAttribute("position", new Ce(R, 3));
  const U = new jn(L, c(new Jn({ color: n.secondary, size: 0.16, transparent: !0, opacity: 0.72, depthWrite: !1, blending: 2 })));
  return i.add(U), { scene: i, themeId: e, update: (P) => {
    U.rotation.y = P * 0.04, x.forEach((G, z) => {
      G.rotation.y = P * (0.45 + z % 3 * 0.2), e !== "kairo" && G.position.y > 0.5 && (G.position.y += Math.sin(P * 1.4 + z) * 25e-4);
    }), _.scale.setScalar(1 + Math.sin(P * 1.2) * 0.015);
  }, dispose: () => {
    r.forEach((P) => P.dispose()), o.forEach((P) => P.dispose()), a.forEach((P) => P.dispose());
  } };
}
function Ui(s, t, e, n) {
  const i = (s % e + e) % e, r = (t % e + e) % e, o = Math.sin(i * 127.1 + r * 311.7 + n * 74.7) * 43758.5453123;
  return o - Math.floor(o);
}
function Rl(s, t, e, n) {
  const i = s * e, r = t * e, o = Math.floor(i), a = Math.floor(r), l = i - o, c = r - a, h = l * l * (3 - 2 * l), u = c * c * (3 - 2 * c), f = Ui(o, a, e, n), g = Ui(o + 1, a, e, n), _ = Ui(o, a + 1, e, n), m = Ui(o + 1, a + 1, e, n);
  return (f * (1 - h) + g * h) * (1 - u) + (_ * (1 - h) + m * h) * u;
}
function dn(s, t, e, n, i) {
  let r = 0, o = 0.5, a = 0, l = e;
  for (let c = 0; c < n; c++)
    r += o * Rl(s, t, l, i + c * 19.3), a += o, o *= 0.5, l *= 2;
  return r / Math.max(a, 1e-4);
}
function Rs(s, t, e, n) {
  const i = document.createElement("canvas");
  i.width = t, i.height = e;
  const r = i.getContext("2d"), o = r.createImageData(t, e), a = o.data, l = (h, u) => s[(u + e) % e * t + (h + t) % t];
  for (let h = 0; h < e; h++)
    for (let u = 0; u < t; u++) {
      const f = (l(u + 1, h) - l(u - 1, h)) * n, g = (l(u, h + 1) - l(u, h - 1)) * n, _ = 1 / Math.hypot(f, g, 1), m = (h * t + u) * 4;
      a[m] = Math.round((-f * _ * 0.5 + 0.5) * 255), a[m + 1] = Math.round((-g * _ * 0.5 + 0.5) * 255), a[m + 2] = Math.round((_ * 0.5 + 0.5) * 255), a[m + 3] = 255;
    }
  r.putImageData(o, 0, 0);
  const c = new Ze(i);
  return c.wrapS = c.wrapT = 1e3, c.anisotropy = 4, c.needsUpdate = !0, c;
}
function Yv() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let f = 0; f < 256; f++) {
      const g = f / 256, _ = u / 256, m = g + (dn(g, _, 4, 3, 1.3) - 0.5) * 0.12, p = _ + (dn(g, _, 6, 3, 7.1) - 0.5) * 0.09, d = dn(m * 0.5, p * 2.2, 6, 4, 2.7), M = Math.abs(Rl(m, p * 3, 8, 11.2) - 0.5) * 2, y = Math.max(0, Math.min(1, d * 0.72 + Math.pow(M, 0.75) * 0.32 - 0.08));
      a[u * 256 + f] = y;
      const x = Math.max(0, dn(g, _, 5, 3, 33.4) - 0.56) * 2.2, N = (u * 256 + f) * 4;
      n.data[N] = Math.round(44 + y * 46 - x * 12), n.data[N + 1] = Math.round(46 + y * 48 + x * 42), n.data[N + 2] = Math.round(40 + y * 36 + x * 20), n.data[N + 3] = 255;
      const R = Math.round(218 + (1 - y) * 34);
      o.data[N] = o.data[N + 1] = o.data[N + 2] = R, o.data[N + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new Ze(t);
  l.colorSpace = Le, l.wrapS = l.wrapT = 1e3, l.repeat.set(2, 2), l.anisotropy = 4;
  const c = new Ze(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(2, 2);
  const h = Rs(a, 256, 256, 1.8);
  return h.repeat.set(2, 2), { map: l, normalMap: h, roughnessMap: c };
}
function $v() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let f = 0; f < 256; f++) {
      const g = f / 256, _ = u / 256, m = dn(g, _, 4, 4, 14.5), p = dn(g, _, 16, 2, 41.2), d = Math.max(0, dn(g, _, 6, 3, 21.8) - 0.62) * 1.9, M = Math.max(0, Math.min(1, m * 0.72 + p * 0.28));
      a[u * 256 + f] = M;
      const y = (u * 256 + f) * 4;
      n.data[y] = Math.round(52 + M * 46 - d * 10), n.data[y + 1] = Math.round(60 + M * 50 + d * 28), n.data[y + 2] = Math.round(70 + M * 56 + d * 16), n.data[y + 3] = 255;
      const x = Math.round(212 + (1 - M) * 38);
      o.data[y] = o.data[y + 1] = o.data[y + 2] = x, o.data[y + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new Ze(t);
  l.colorSpace = Le, l.wrapS = l.wrapT = 1e3, l.repeat.set(1, 1), l.anisotropy = 4;
  const c = new Ze(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(1, 1);
  const h = Rs(a, 256, 256, 0.9);
  return h.repeat.set(1, 1), { map: l, normalMap: h, roughnessMap: c };
}
function Zv() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let f = 0; f < 256; f++) {
      const g = f / 256, _ = u / 256, m = dn(g, _, 3, 4, 52.1), p = Rl(g, _, 32, 9.4) * 0.08, d = Math.min(1, Math.hypot(g - 0.5, _ - 0.5) * 2), M = Math.max(0, (d - 0.58) * 1.4) * dn(g, _, 6, 2, 18.7), y = Math.max(0, Math.min(1, m * 0.85 + p));
      a[u * 256 + f] = y;
      const x = (u * 256 + f) * 4;
      n.data[x] = Math.round(58 + y * 42 - M * 22), n.data[x + 1] = Math.round(70 + y * 46 + M * 18), n.data[x + 2] = Math.round(82 + y * 48 - M * 14), n.data[x + 3] = 255;
      const N = Math.round(220 + (1 - y) * 30);
      o.data[x] = o.data[x + 1] = o.data[x + 2] = N, o.data[x + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new Ze(t);
  l.colorSpace = Le, l.wrapS = l.wrapT = 1e3, l.anisotropy = 4;
  const c = new Ze(i);
  c.wrapS = c.wrapT = 1e3;
  const h = Rs(a, 256, 256, 0.55);
  return { map: l, normalMap: h, roughnessMap: c };
}
function jv() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let f = 0; f < 256; f++) {
      const g = f / 256, _ = u / 256, m = dn(g, _, 5, 4, 3.3), p = 1 - Math.abs(dn(g, _, 9, 3, 27.6) * 2 - 1), d = Math.max(0, Math.min(1, m * 0.68 + p * 0.32));
      a[u * 256 + f] = d;
      const M = (u * 256 + f) * 4;
      n.data[M] = Math.round(34 + d * 36), n.data[M + 1] = Math.round(44 + d * 42), n.data[M + 2] = Math.round(54 + d * 46), n.data[M + 3] = 255;
      const y = Math.round(168 + (1 - d) * 74);
      o.data[M] = o.data[M + 1] = o.data[M + 2] = y, o.data[M + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new Ze(t);
  l.colorSpace = Le, l.wrapS = l.wrapT = 1e3, l.repeat.set(2, 2), l.anisotropy = 4;
  const c = new Ze(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(2, 2);
  const h = Rs(a, 256, 256, 1.3);
  return h.repeat.set(2, 2), { map: l, normalMap: h, roughnessMap: c };
}
function Kv() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let f = 0; f < 256; f++) {
      const g = f / 256, _ = u / 256, m = dn(g, _, 3, 4, 88.2), p = dn(g, _, 8, 3, 19.9), d = Math.max(0, Math.min(1, m * 0.65 + p * 0.35));
      a[u * 256 + f] = d;
      const M = (u * 256 + f) * 4;
      n.data[M] = Math.round(12 + d * 24), n.data[M + 1] = Math.round(30 + d * 48), n.data[M + 2] = Math.round(24 + d * 34), n.data[M + 3] = 255;
      const y = Math.round(236 + (1 - d) * 18);
      o.data[M] = o.data[M + 1] = o.data[M + 2] = y, o.data[M + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new Ze(t);
  l.colorSpace = Le, l.wrapS = l.wrapT = 1e3, l.repeat.set(3, 3), l.anisotropy = 4;
  const c = new Ze(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(3, 3);
  const h = Rs(a, 256, 256, 0.45);
  return h.repeat.set(3, 3), { map: l, normalMap: h, roughnessMap: c };
}
function Jv() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256), l = Array.from({ length: 14 }, (f, g) => ({
    x: Ui(g, 1, 99, 3.1),
    y: Ui(g, 2, 99, 7.3),
    r: 0.04 + Ui(g, 3, 99, 11.7) * 0.09
  }));
  for (let f = 0; f < 256; f++)
    for (let g = 0; g < 256; g++) {
      const _ = g / 256, m = f / 256;
      let p = dn(_, m, 5, 3, 62.4) * 0.6 + 0.25;
      for (const y of l) {
        const x = Math.min(Math.abs(_ - y.x), 1 - Math.abs(_ - y.x)), N = Math.min(Math.abs(m - y.y), 1 - Math.abs(m - y.y)), R = Math.hypot(x, N) / y.r;
        R < 1.25 && (p += R < 0.8 ? -0.18 * (1 - R * R) : Math.exp(-Math.pow((R - 0.96) * 6.5, 2)) * 0.14);
      }
      p = Math.max(0, Math.min(1, p)), a[f * 256 + g] = p;
      const d = (f * 256 + g) * 4;
      n.data[d] = Math.round(52 + p * 54), n.data[d + 1] = Math.round(62 + p * 56), n.data[d + 2] = Math.round(74 + p * 58), n.data[d + 3] = 255;
      const M = Math.round(230 + (1 - p) * 24);
      o.data[d] = o.data[d + 1] = o.data[d + 2] = M, o.data[d + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const c = new Ze(t);
  c.colorSpace = Le, c.wrapS = c.wrapT = 1e3, c.anisotropy = 4;
  const h = new Ze(i);
  h.wrapS = h.wrapT = 1e3;
  const u = Rs(a, 256, 256, 0.9);
  return { map: c, normalMap: u, roughnessMap: h };
}
function Qv() {
  const s = document.createElement("canvas");
  s.width = s.height = 256;
  const t = s.getContext("2d");
  t.clearRect(0, 0, 256, 256), t.strokeStyle = "rgba(26, 52, 42, 0.72)", t.lineWidth = 2.4;
  for (let i = 0; i < 7; i++) {
    const r = i / 7 * Math.PI * 2;
    t.beginPath(), t.moveTo(128, 128), t.quadraticCurveTo(128 + Math.cos(r + 0.25) * 45, 128 + Math.sin(r + 0.25) * 45, 128 + Math.cos(r) * 90, 128 + Math.sin(r) * 90), t.stroke();
  }
  const e = 48;
  for (let i = 0; i < e; i++) {
    const r = i / e * Math.PI * 2 + (Math.random() - 0.5) * 0.4, o = 14 + Math.random() * 82, a = 128 + Math.cos(r) * o, l = 128 + Math.sin(r) * o, c = 18 + Math.random() * 20, h = 8 + Math.random() * 9;
    t.save(), t.translate(a, l), t.rotate(r + (Math.random() - 0.5) * 0.5), t.fillStyle = i % 5 === 0 ? "#4AA68B" : i % 3 === 0 ? "#277059" : i % 2 === 0 ? "#184F3E" : "#10362B", t.beginPath(), t.moveTo(-c * 0.45, 0), t.quadraticCurveTo(0, -h, c, 0), t.quadraticCurveTo(0, h, -c * 0.45, 0), t.fill(), t.restore();
  }
  const n = new Ze(s);
  return n.colorSpace = Le, n.needsUpdate = !0, n;
}
function t_() {
  const s = document.createElement("canvas");
  s.width = 128, s.height = 128;
  const t = s.getContext("2d");
  t.clearRect(0, 0, 128, 128);
  const e = t.createLinearGradient(8, 64, 120, 20);
  e.addColorStop(0, "rgba(255, 230, 163, 0.94)"), e.addColorStop(0.45, "rgba(120, 220, 232, 0.85)"), e.addColorStop(1, "rgba(61, 224, 168, 0.68)"), t.fillStyle = e, t.beginPath(), t.moveTo(8, 66), t.bezierCurveTo(20, 12, 108, 4, 118, 40), t.bezierCurveTo(124, 62, 74, 70, 54, 72), t.bezierCurveTo(96, 86, 84, 122, 42, 108), t.bezierCurveTo(18, 98, 12, 82, 8, 66), t.fill(), t.strokeStyle = "rgba(10, 28, 34, 0.55)", t.lineWidth = 2, t.stroke(), t.strokeStyle = "rgba(228, 245, 255, 0.65)", t.lineWidth = 1.4, t.beginPath(), t.moveTo(10, 66), t.quadraticCurveTo(64, 34, 108, 40), t.moveTo(12, 68), t.quadraticCurveTo(56, 56, 94, 58), t.moveTo(14, 70), t.quadraticCurveTo(46, 88, 66, 102), t.stroke();
  const n = new Ze(s);
  return n.colorSpace = Le, n.needsUpdate = !0, n;
}
function e_(s) {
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
  e.font = '500 18px "JetBrains Mono", monospace', i[s % 3].forEach((o, a) => {
    const l = 84 + a * 30;
    e.fillStyle = "rgba(228,245,255,0.22)", e.fillText(String(a + 1).padStart(2, " "), 8, l);
    let c = 46;
    for (let h = 0; h < o.length; h += 2)
      e.fillStyle = o[h + 1] || "#E4F5FF", e.fillText(o[h], c, l), c += e.measureText(o[h]).width;
  }), e.strokeStyle = "rgba(61, 224, 168, 0.45)", e.lineWidth = 3, e.strokeRect(2, 2, 636, 396);
  const r = new Ze(t);
  return r.colorSpace = Le, r.needsUpdate = !0, r;
}
function n_() {
  const s = new xl();
  s.background = new dt("#0C1E2E"), s.add(new I(new Oe(20, 16, 12), new Ht({ color: "#143044", side: 1 })));
  const t = new I(new Te(18, 18), new Ht({ color: "#9BD6EE", side: 2 }));
  t.position.set(0, 11, -8), t.rotation.x = Math.PI * 0.4, s.add(t);
  const e = new I(new Te(24, 24), new Ht({ color: "#1D6450", side: 2 }));
  e.position.set(0, -10, 0), e.rotation.x = -Math.PI * 0.5, s.add(e);
  const n = new I(new Oe(3.2, 10, 10), new Ht({ color: "#FFE6A3" }));
  n.position.set(10, 5, 8), s.add(n);
  const i = new I(new Oe(2.6, 10, 10), new Ht({ color: "#78DCE8" }));
  return i.position.set(-10, 4, -6), s.add(i), s;
}
function i_(s) {
  return new Pe({
    side: 1,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: s.clone().normalize() },
      uDeepSpace: { value: new dt("#040912") },
      uMidnight: { value: new dt("#0D2038") },
      uEmerald: { value: new dt("#195443") },
      uMoonlight: { value: new dt("#E4F5FF") },
      uCyan: { value: new dt("#78DCE8") },
      uJade: { value: new dt("#3DE0A8") },
      uGold: { value: new dt("#FFE6A3") },
      uSapphire: { value: new dt("#2E5EAA") },
      uAmber: { value: new dt("#D98F4E") },
      uFragmentRatio: { value: 0 },
      uDesaturate: { value: 0 },
      uParallel: { value: 0 }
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
      uniform float uTime, uFragmentRatio, uDesaturate, uParallel;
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

        // Parallel universe ("The Other Side") crimson-obsidian atmospheric tint
        if (uParallel > 0.01) {
          vec3 crimson = vec3(0.42, 0.05, 0.12);
          col = mix(col, mix(vec3(0.03, 0.01, 0.03), crimson, horizon * 0.8 + nDust * bandMask * 0.6), uParallel);
        }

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
function s_() {
  return new Pe({
    transparent: !0,
    depthWrite: !1,
    fog: !1,
    uniforms: {
      uLightDir: { value: new b(0.68, 0.32, 0.65).normalize() },
      uLitColor: { value: new dt("#E4F5FF") },
      uAtmoColor: { value: new dt("#78DCE8") },
      uGoldTint: { value: new dt("#FFE6A3") },
      uFragmentRatio: { value: 0 },
      uDesaturate: { value: 0 },
      uPupilMorph: { value: 0 },
      uParallel: { value: 0 }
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
      uniform float uFragmentRatio, uDesaturate, uPupilMorph, uParallel;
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

        // Parallel universe crimson eclipse moon
        if (uParallel > 0.01) {
          vec3 darkCore = vec3(0.04, 0.005, 0.015);
          vec3 ring = vec3(0.95, 0.16, 0.24) * rim * 1.45;
          col = mix(col, darkCore + ring, uParallel);
        }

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
function r_() {
  return new Pe({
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
function o_() {
  return new Pe({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new dt("#B5EFE8") },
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
function a_() {
  return new Pe({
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
function l_() {
  return new Pe({
    transparent: !0,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new dt("#78DCE8") },
      uMoon: { value: new dt("#E4F5FF") }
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
function c_(s) {
  const t = [
    new me(0, 0, -100, 0),
    new me(0, 0, -100, 0),
    new me(0, 0, -100, 0),
    new me(0, 0, -100, 0)
  ];
  return new Pe({
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: s.clone().normalize() },
      uDeep: { value: new dt("#040A14") },
      uShallow: { value: new dt("#0D2733") },
      uCyan: { value: new dt("#78DCE8") },
      uMoon: { value: new dt("#E4F5FF") },
      uGold: { value: new dt("#FFE6A3") },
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
function h_() {
  return new Pe({
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new b(0, 0, 0) },
      uBaseColor: { value: new dt("#091B15") },
      uMidColor: { value: new dt("#195240") },
      uTipColor: { value: new dt("#42947E") },
      uMoonTip: { value: new dt("#B5EAD4") },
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
function u_() {
  return new Pe({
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
      uAscend: { value: 0 },
      uBloomWave: { value: 0 },
      uParallel: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime, uPixelRatio, uMaxPx, uCollapse, uAscend, uBloomWave, uParallel;
      uniform vec3 uPlayerPos;
      attribute vec3 aColor; attribute float aSeed, aSize;
      varying vec3 vColor; varying float vGlow; varying float vNearFade;
      void main() {
        vColor = mix(aColor, vec3(0.95, 0.18, 0.34), uParallel * 0.85);
        vec3 wp = position;
        float d = length(wp.xz - uPlayerPos.xz);
        float stepGlow = smoothstep(4.8, 0.9, d) * step(abs(wp.y - uPlayerPos.y), 2.8);
        float twinkle = 0.55 + 0.45 * sin(uTime * 1.9 + aSeed * 23.0);
        float waveDist = abs(length(wp.xz) - uBloomWave * 140.0);
        float bloom = exp(-waveDist * waveDist * 0.008) * step(0.01, uBloomWave) * 1.5;
        vGlow = 0.48 + twinkle * 0.42 + stepGlow * 0.9 + uAscend * 0.85 + bloom;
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
function d_() {
  return new Pe({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uFreeze: { value: 0 },
      uFrozenTime: { value: 0 },
      uReverse: { value: 0 },
      uCyan: { value: new dt("#78DCE8") },
      uMoon: { value: new dt("#E4F5FF") },
      uDeep: { value: new dt("#0E2F42") },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime, uFreeze, uFrozenTime, uReverse; varying vec2 vUv;
      void main() {
        vUv = uv;
        float wt = mix(uTime, uFrozenTime, uFreeze) * (1.0 - 2.0 * uReverse);
        vec3 p = position;
        p.z += sin(vUv.y * 8.0 + wt * 2.8) * 0.08 * (1.0 - vUv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime, uFreeze, uFrozenTime, uReverse, uDesaturate; uniform vec3 uCyan, uMoon, uDeep; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        float wt = mix(uTime, uFrozenTime, uFreeze) * (1.0 - 2.0 * uReverse);
        vec2 s1 = vec2(vUv.x * 7.5, vUv.y * 2.2 + wt * 1.45);
        vec2 s2 = vec2(vUv.x * 16.0 + 2.1, vUv.y * 4.4 + wt * 2.35);
        float streak = noise(s1) * 0.6 + noise(s2) * 0.4;
        float foamTop = smoothstep(0.84, 1.0, vUv.y);
        float foamBot = smoothstep(0.24, 0.0, vUv.y);
        float edgeFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
        vec3 baseCyan = mix(uCyan, vec3(0.95, 0.22, 0.34), uReverse * 0.68);
        vec3 col = mix(uDeep, baseCyan * 0.9, smoothstep(0.18, 0.82, streak));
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
function f_() {
  return new Pe({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    fog: !1,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uEmerald: { value: new dt("#28D89E") },
      uCyan: { value: new dt("#78DCE8") },
      uGold: { value: new dt("#FFE6A3") },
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
function To(s = "#E4F5FF", t = "rgba(120,220,232,0)") {
  const e = document.createElement("canvas");
  e.width = e.height = 128;
  const n = e.getContext("2d"), i = n.createRadialGradient(64, 64, 2, 64, 64, 64);
  i.addColorStop(0, s), i.addColorStop(0.26, s + "AA"), i.addColorStop(0.58, t), i.addColorStop(1, "rgba(0,0,0,0)"), n.fillStyle = i, n.fillRect(0, 0, 128, 128);
  const r = new Ze(e);
  return r.needsUpdate = !0, r;
}
function p_() {
  if (typeof window > "u") return "medium";
  const s = window.matchMedia?.("(pointer: coarse)").matches ?? !1, t = navigator.deviceMemory ?? 8, e = navigator.hardwareConcurrency ?? 4;
  return s || t <= 4 || e <= 4 ? "medium" : "high";
}
function m_() {
  return `#${1e4 + Math.floor(Math.random() * 89999)}`;
}
function g_() {
  const s = {
    travellerId: m_(),
    visits: 1,
    fragments: [],
    discoveredIslands: ["origin"],
    memories: [],
    achievements: ["first-awakening"],
    realityShifts: 0,
    echoCrystals: [],
    secretUnlocked: !1,
    secretSeen: !1,
    lucidUnlocked: !1,
    infiniteLoopSeen: !1,
    lumiEnabled: !0,
    atmosphere: "midnight",
    atmosphereAuto: !1,
    quality: p_(),
    muted: !1,
    wishesSent: 0,
    lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  try {
    const t = window.localStorage.getItem(sd);
    if (!t)
      return Je(s), s;
    const e = JSON.parse(t), n = Array.isArray(e.fragments) ? Array.from(new Set(e.fragments.filter((l) => hn.includes(l)))) : [], i = e.quality === "low" || e.quality === "medium" || e.quality === "high" ? e.quality : s.quality, r = e.atmosphere === "midnight" || e.atmosphere === "morning" || e.atmosphere === "afternoon" || e.atmosphere === "evening" || e.atmosphere === "3am" ? e.atmosphere : "midnight", o = Array.isArray(e.achievements) ? Array.from(/* @__PURE__ */ new Set([...e.achievements, "first-awakening"])) : ["first-awakening"], a = {
      travellerId: typeof e.travellerId == "string" && e.travellerId ? e.travellerId : s.travellerId,
      visits: typeof e.visits == "number" && e.visits >= 0 ? e.visits + 1 : 1,
      fragments: n,
      discoveredIslands: Array.isArray(e.discoveredIslands) && e.discoveredIslands.length ? Array.from(/* @__PURE__ */ new Set(["origin", ...e.discoveredIslands])) : ["origin"],
      memories: Array.isArray(e.memories) ? Array.from(new Set(e.memories)) : [],
      achievements: o,
      realityShifts: typeof e.realityShifts == "number" && e.realityShifts >= 0 ? e.realityShifts : 0,
      echoCrystals: Array.isArray(e.echoCrystals) ? Array.from(new Set(e.echoCrystals)) : [],
      secretUnlocked: !!(e.secretUnlocked || n.length >= hn.length),
      secretSeen: !!e.secretSeen,
      lucidUnlocked: !!(e.lucidUnlocked || n.length >= hn.length),
      infiniteLoopSeen: !!e.infiniteLoopSeen,
      lumiEnabled: typeof e.lumiEnabled == "boolean" ? e.lumiEnabled : !0,
      atmosphere: r,
      atmosphereAuto: !!e.atmosphereAuto,
      quality: i,
      muted: !!e.muted,
      wishesSent: typeof e.wishesSent == "number" && e.wishesSent >= 0 ? e.wishesSent : 0,
      lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    return Je(a), a;
  } catch {
    return s;
  }
}
function Je(s) {
  try {
    s.lastPlayedAt = (/* @__PURE__ */ new Date()).toISOString(), window.localStorage.setItem(sd, JSON.stringify(s));
  } catch {
  }
}
function Ve(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const yu = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>', Mu = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>', v_ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>', __ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="#080F21"/><circle cx="15" cy="17" r="2.2" fill="#080F21"/></svg>', x_ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8.5 16h7"/></svg>', y_ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>', wu = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
function Su(s) {
  const n = 2 * Math.PI * 8.5, i = n / 5, r = 2.6;
  return `<svg class="bti-iris-ring" viewBox="0 0 24 24" aria-hidden="true">${Array.from({ length: 5 }, (a, l) => {
    const c = l < s, h = -l * i;
    return `<circle cx="12" cy="12" r="${8.5}" fill="none" stroke="${c ? "#78DCE8" : "rgba(228,245,255,0.22)"}" stroke-width="${c ? "2.2" : "1.4"}" stroke-dasharray="${(i - r).toFixed(2)} ${n.toFixed(2)}" stroke-dashoffset="${h.toFixed(2)}" stroke-linecap="round"/>`;
  }).join("")}<circle cx="12" cy="12" r="2.2" fill="${s >= 5 ? "#FFE6A3" : "#E4F5FF"}"/></svg>`;
}
class M_ {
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
  portalBar;
  photoBar;
  lucidBar;
  toastTimer = null;
  zoneTimer = null;
  arrivalRaf = 0;
  lastZoneId = "";
  modalOpen = !1;
  isTouch = !1;
  currentQuality;
  currentMuted;
  callbacks;
  constructor(t, e, n, i, r, o, a) {
    this.callbacks = a, this.currentQuality = n, this.currentMuted = i, this.isTouch = (window.matchMedia?.("(pointer: coarse)").matches ?? !1) || window.innerWidth <= 768;
    const l = document.createElement("div");
    l.className = "bti-root", l.setAttribute("role", "region"), l.setAttribute("aria-label", "Beyond the Iris — 3D Dream World");
    const c = e.filter(
      (d) => ["origin", "archive", "workshop", "wishing-well", "unknown", "hidden-grotto"].includes(d.id)
    ), h = a.getSave();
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
          <button type="button" class="bti-pill bti-pill--icon" data-act="mute" title="${i ? "Unmute Audio" : "Mute Audio"}" aria-label="${i ? "Unmute audio" : "Mute audio"}">${i ? Mu : yu}</button>
          <button type="button" class="bti-pill bti-pill--iris" data-act="fragments" title="Iris Fragments" aria-label="Iris fragments collected (${r} of ${hn.length})">
            ${Su(r)}
            <span class="bti-frag-count">${r}/${hn.length}</span>
          </button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="passport" title="Dream Passport" aria-label="Open Dream Passport">${x_}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="map" title="Map & Fast Travel (M)" aria-label="Toggle celestial constellation map">${v_}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="photo" title="Photo Mode (P)" aria-label="Open Photo Mode">${y_}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="settings" title="Atmosphere Settings" aria-label="Open dream world settings">${__}</button>
        </div>
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--wake" data-act="wake">
            <span>Wake Up</span>
            ${wu}
          </button>
        </div>
      </div>

      <div class="bti-settings" hidden>
        <div class="bti-settings__title">Dream Controls</div>
        <div class="bti-settings__row">
          <span>Graphics</span>
          <div class="bti-seg">
            <button type="button" data-q="low" class="${n === "low" ? "is-on" : ""}">Low</button>
            <button type="button" data-q="medium" class="${n === "medium" ? "is-on" : ""}">Med</button>
            <button type="button" data-q="high" class="${n === "high" ? "is-on" : ""}">High</button>
          </div>
        </div>
        <div class="bti-settings__row">
          <span>Sky Time</span>
          <select class="bti-select" data-act="atmo-select" aria-label="Atmosphere time preset">
            <option value="midnight" ${!h.atmosphereAuto && h.atmosphere === "midnight" ? "selected" : ""}>Midnight</option>
            <option value="morning" ${!h.atmosphereAuto && h.atmosphere === "morning" ? "selected" : ""}>Morning</option>
            <option value="afternoon" ${!h.atmosphereAuto && h.atmosphere === "afternoon" ? "selected" : ""}>Afternoon</option>
            <option value="evening" ${!h.atmosphereAuto && h.atmosphere === "evening" ? "selected" : ""}>Evening</option>
            <option value="3am" ${!h.atmosphereAuto && h.atmosphere === "3am" ? "selected" : ""}>3 AM</option>
            <option value="auto" ${h.atmosphereAuto ? "selected" : ""}>Local Time</option>
          </select>
        </div>
        <div class="bti-settings__row">
          <span>Lumi Guide</span>
          <button type="button" class="bti-settings__toggle" data-act="lumi-toggle">${h.lumiEnabled ? "On" : "Off"}</button>
        </div>
        <div class="bti-settings__row">
          <span>Sound</span>
          <button type="button" class="bti-settings__toggle" data-act="mute-mirror">${i ? "Muted" : "Enabled"}</button>
        </div>
        <button type="button" class="bti-settings__reset" data-act="reset-prog">Reset Dream Progress</button>
      </div>

      <div class="bti-lucid-bar" hidden aria-label="Lucid Dream abilities">
        <button type="button" class="bti-pill bti-lucid-btn" data-lucid="flight">Flight (F)</button>
        <button type="button" class="bti-pill bti-lucid-btn" data-lucid="slow">Slow Time (T)</button>
        <button type="button" class="bti-pill bti-lucid-btn" data-lucid="gravity">Gravity (G)</button>
        <button type="button" class="bti-pill bti-lucid-btn" data-lucid="vision">Vision (V)</button>
      </div>

      <div class="bti-portal-bar" hidden></div>

      <div class="bti-photo-bar" hidden>
        <label class="bti-photo-ctrl">FOV <input type="range" min="40" max="95" value="68" id="bti-photo-fov"></label>
        <select class="bti-select" id="bti-photo-grade" aria-label="Color grading">
          <option value="none">Midnight</option>
          <option value="contrast(1.18) saturate(0.85) hue-rotate(-14deg)">Eclipse</option>
          <option value="sepia(0.28) brightness(1.06) contrast(1.05)">Gold</option>
          <option value="grayscale(1) contrast(1.2)">Mono</option>
        </select>
        <button type="button" class="bti-btn bti-btn--primary" id="bti-photo-snap">Save PNG</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-photo-exit">Exit</button>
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
        <span><strong>E</strong> Interact</span>
        <span><strong>L</strong> Lumi</span>
        <span><strong>M</strong> Map</span>
        <span><strong>P</strong> Photo</span>
      </div>

      <div class="bti-toast" role="status" aria-live="polite"></div>

      <div class="bti-map" hidden>
        <div class="bti-map__head"><span>Celestial Chart · Click Island</span><span>N</span></div>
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
            <g class="bti-map-node" data-travel="${d.id}" style="cursor:pointer">
              <circle cx="${d.x}" cy="${d.z}" r="${d.id === "hidden-grotto" ? 2.6 : 4.8}" fill="#080F21" stroke="${d.color}" stroke-width="1.3"/>
              <circle cx="${d.x}" cy="${d.z}" r="1.5" fill="#E4F5FF"/>
              ${d.id !== "hidden-grotto" ? `<text x="${d.x}" y="${d.z + 11.5}" fill="rgba(228,245,255,0.82)" font-size="6.1" font-family="Inter, sans-serif" text-anchor="middle">${Ve(d.label.replace("The ", ""))}</text>` : ""}
            </g>`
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
          <button type="button" class="bti-modal__close" aria-label="Close overlay">${wu}</button>
          <div class="bti-modal__body"></div>
        </div>
      </div>

      <div class="bti-curtain"></div>
    `, t.appendChild(l), this.el = l, this.canvas = l.querySelector(".bti-canvas"), this.curtain = l.querySelector(".bti-curtain"), this.hudTop = l.querySelector(".bti-hud-top"), this.reticle = l.querySelector(".bti-reticle"), this.promptBtn = l.querySelector(".bti-prompt"), this.promptText = l.querySelector(".bti-prompt__text"), this.controlsHint = l.querySelector(".bti-controls-hint"), this.lookHint = document.createElement("button"), this.lookHint.hidden = !0, this.zoneLabel = l.querySelector(".bti-zone-label"), this.zoneTitle = l.querySelector(".bti-zone-label__title"), this.zoneSub = l.querySelector(".bti-zone-label__sub"), this.toastEl = l.querySelector(".bti-toast"), this.muteBtn = l.querySelector('[data-act="mute"]'), this.fragBtn = l.querySelector('[data-act="fragments"]'), this.settingsEl = l.querySelector(".bti-settings"), this.mapEl = l.querySelector(".bti-map"), this.mapPlayer = l.querySelector(".bti-map-player"), this.mapCone = l.querySelector(".bti-map-cone"), this.mapFragsGroup = l.querySelector(".bti-map-frags"), this.touchLayer = l.querySelector(".bti-touch"), this.joystick = l.querySelector(".bti-joystick"), this.joystickKnob = l.querySelector(".bti-joystick__knob"), this.modalWrap = l.querySelector(".bti-modal-wrap"), this.modalBody = l.querySelector(".bti-modal__body"), this.arrivalLayer = l.querySelector(".bti-arrival"), this.arrivalText = l.querySelector(".bti-arrival__text"), this.arrivalCanvas = l.querySelector(".bti-arrival__canvas"), this.portalBar = l.querySelector(".bti-portal-bar"), this.photoBar = l.querySelector(".bti-photo-bar"), this.lucidBar = l.querySelector(".bti-lucid-bar"), l.querySelector('[data-act="wake"]').addEventListener("click", () => this.callbacks.onWakeUp()), this.muteBtn.addEventListener("click", () => this.callbacks.onToggleMute()), l.querySelector('[data-act="mute-mirror"]')?.addEventListener("click", () => this.callbacks.onToggleMute()), l.querySelector('[data-act="map"]').addEventListener("click", () => this.toggleMap()), l.querySelector('[data-act="passport"]').addEventListener("click", () => this.showPassportModal(this.callbacks.getSave())), l.querySelector('[data-act="photo"]').addEventListener("click", () => this.setPhotoMode(!0)), l.querySelector('[data-act="settings"]').addEventListener("click", () => this.toggleSettings());
    const u = l.querySelector('[data-act="lumi-toggle"]');
    u?.addEventListener("click", () => {
      const d = !this.callbacks.getSave().lumiEnabled;
      this.callbacks.onSetLumi(d), u.textContent = d ? "On" : "Off";
    }), l.querySelector('[data-act="atmo-select"]')?.addEventListener("change", (d) => {
      const M = d.currentTarget.value;
      this.callbacks.onSetAtmosphere(M);
    }), l.querySelectorAll("[data-q]").forEach((d) => {
      d.addEventListener("click", () => {
        this.callbacks.onSetQuality(d.getAttribute("data-q"));
      });
    }), l.querySelectorAll("[data-lucid]").forEach((d) => {
      d.addEventListener("click", () => {
        const M = d.getAttribute("data-lucid");
        this.callbacks.onToggleLucid(M);
      });
    }), l.querySelectorAll("[data-travel]").forEach((d) => {
      d.addEventListener("click", () => {
        const M = d.getAttribute("data-travel");
        M && (this.mapEl.hidden = !0, this.callbacks.onFastTravel(M));
      });
    });
    const f = l.querySelector("#bti-photo-fov"), g = l.querySelector("#bti-photo-grade"), _ = () => this.callbacks.onPhotoChange(Number(f.value), g.value);
    f?.addEventListener("input", _), g?.addEventListener("change", _), l.querySelector("#bti-photo-snap")?.addEventListener("click", () => this.callbacks.onPhotoCapture()), l.querySelector("#bti-photo-exit")?.addEventListener("click", () => {
      this.setPhotoMode(!1), this.callbacks.onPhotoClose();
    });
    let m = !1;
    const p = l.querySelector('[data-act="reset-prog"]');
    p?.addEventListener("click", () => {
      if (!m) {
        m = !0, p.textContent = "Click again to confirm reset", window.setTimeout(() => {
          m = !1, p.isConnected && (p.textContent = "Reset Dream Progress");
        }, 3500);
        return;
      }
      m = !1, p.textContent = "Reset Dream Progress", this.callbacks.onResetProgress(), this.settingsEl.hidden = !0;
    }), this.promptBtn.addEventListener("click", () => this.callbacks.onInteract()), l.querySelector(".bti-modal__close").addEventListener("click", () => this.closeModal()), this.modalWrap.addEventListener("click", (d) => {
      d.target === this.modalWrap && this.closeModal();
    }), this.modalWrap.addEventListener("keydown", (d) => {
      if (d.key !== "Tab" || !this.modalOpen) return;
      const M = Array.from(this.modalWrap.querySelectorAll('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])')).filter(
        (N) => !N.hasAttribute("disabled") && N.offsetParent !== null
      );
      if (!M.length) return;
      const y = M[0], x = M[M.length - 1];
      d.shiftKey && document.activeElement === y ? (d.preventDefault(), x.focus()) : !d.shiftKey && document.activeElement === x && (d.preventDefault(), y.focus());
    }), this.updateResponsiveUI();
  }
  setLucidVisible(t, e) {
    this.lucidBar.hidden = !t, Object.entries(e).forEach(([n, i]) => {
      this.lucidBar.querySelector(`[data-lucid="${n}"]`)?.classList.toggle("is-on", i);
    });
  }
  setPhotoMode(t) {
    this.photoBar.hidden = !t, this.hudTop.classList.toggle("is-arrival-hidden", t), this.reticle.classList.toggle("is-arrival-hidden", t), this.controlsHint.classList.toggle("is-visible", !1), this.closePopovers(), t || (this.canvas.style.filter = "");
  }
  showProjectPortalBar(t, e) {
    if (!t) {
      this.portalBar.hidden = !0;
      return;
    }
    const n = e?.contact?.email ?? "dakshitunoffical@gmail.com";
    this.portalBar.innerHTML = `
      <div class="bti-portal-bar__meta">
        <span class="bti-portal-bar__kicker" style="color:${Ve(t.accentText || t.accent)}">${Ve(t.category)} · Concept Project</span>
        <strong>${Ve(t.title)}</strong>
      </div>
      <div class="bti-portal-bar__actions">
        <a class="bti-btn bti-btn--primary" href="${Ve(t.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Demo ↗</a>
        <a class="bti-btn bti-btn--ghost" href="mailto:${Ve(n)}?subject=${encodeURIComponent(`Build Something Similar to ${t.title}`)}">Build Similar</a>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-portal-return">Return to Archive</button>
      </div>
    `, this.portalBar.hidden = !1, this.portalBar.querySelector("#bti-portal-return")?.addEventListener("click", () => this.callbacks.onExitPortal());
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
    requestAnimationFrame(() => this.curtain.classList.add("is-clear"));
  }
  fadeToDark() {
    this.curtain.classList.remove("is-clear");
  }
  setArrivalHidden(t) {
    this.hudTop.classList.toggle("is-arrival-hidden", t), this.reticle.classList.toggle("is-arrival-hidden", t), t && this.closePopovers();
  }
  playArrivalTitle(t, e) {
    if (this.arrivalText.textContent = t, this.arrivalLayer.hidden = !1, this.arrivalText.classList.remove("is-dissolve"), window.requestAnimationFrame(() => this.arrivalText.classList.add("is-shown")), e) {
      window.setTimeout(() => {
        this.arrivalText.classList.remove("is-shown"), this.arrivalLayer.hidden = !0;
      }, 1400);
      return;
    }
    window.setTimeout(() => {
      const n = this.arrivalText.getBoundingClientRect();
      this.arrivalText.classList.add("is-dissolve");
      const i = this.arrivalCanvas.width = window.innerWidth, r = this.arrivalCanvas.height = window.innerHeight, o = this.arrivalCanvas.getContext("2d");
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
        l = h, o.clearRect(0, 0, i, r);
        let f = 0;
        for (const g of a)
          g.age += u, !(g.age >= g.life) && (f++, g.x += g.vx * u, g.y += g.vy * u, g.vy -= 12 * u, o.globalAlpha = (1 - g.age / g.life) * 0.9, o.fillStyle = g.c, o.beginPath(), o.arc(g.x, g.y, g.r, 0, Math.PI * 2), o.fill());
        o.globalAlpha = 1, f > 0 ? this.arrivalRaf = window.requestAnimationFrame(c) : this.arrivalLayer.hidden = !0;
      };
      this.arrivalRaf = window.requestAnimationFrame(c);
    }, 2800);
  }
  showSpawnControlsHint(t) {
    this.controlsHint.classList.toggle("is-visible", t && !this.isTouch);
  }
  setMuted(t) {
    this.currentMuted = t, this.muteBtn.innerHTML = t ? Mu : yu, this.muteBtn.setAttribute("aria-label", t ? "Unmute audio" : "Mute audio");
    const e = this.el.querySelector('[data-act="mute-mirror"]');
    e && (e.textContent = t ? "Muted" : "Enabled");
  }
  setQuality(t) {
    this.currentQuality = t, this.el.querySelectorAll("[data-q]").forEach((e) => e.classList.toggle("is-on", e.getAttribute("data-q") === t));
  }
  setFragmentCount(t, e) {
    this.fragBtn.innerHTML = `${Su(t)}<span class="bti-frag-count">${t}/${hn.length}</span>`, this.fragBtn.setAttribute("aria-label", `Iris fragments collected (${t} of ${hn.length})`), this.fragBtn.onclick = () => this.showFragmentLog(e), this.mapFragsGroup.innerHTML = Cl.filter((n) => !e.includes(n.id)).map((n) => `<circle cx="${n.x}" cy="${n.z}" r="2.1" fill="#FFE6A3" opacity="0.92"/>`).join("");
  }
  setTargetInteractable(t) {
    const e = !!(t && !this.modalOpen);
    this.reticle.classList.toggle("is-active", e), this.promptBtn.hidden = !e, this.promptBtn.classList.toggle("is-visible", e);
    const n = this.el.querySelector('[data-touch="interact"]');
    n && (n.classList.toggle("is-idle", !e), n.disabled = !e), e && t && (this.promptText.textContent = t.prompt);
  }
  showZoneBanner(t) {
    !t || t.id === this.lastZoneId || (this.lastZoneId = t.id, this.zoneTitle.textContent = t.label, this.zoneSub.textContent = t.subtitle, this.zoneLabel.classList.add("is-visible"), this.zoneLabel.classList.remove("is-settled"), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.zoneTimer = window.setTimeout(() => this.zoneLabel.classList.add("is-settled"), 3400));
  }
  updateMap(t, e, n) {
    this.mapPlayer.setAttribute("cx", t.toFixed(1)), this.mapPlayer.setAttribute("cy", e.toFixed(1));
    const i = 0.52, r = 14, o = t + -Math.sin(n + i) * r, a = e + -Math.cos(n + i) * r, l = t + -Math.sin(n - i) * r, c = e + -Math.cos(n - i) * r;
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
    this.toastEl.textContent = t, this.toastEl.classList.add("is-visible"), this.toastTimer !== null && window.clearTimeout(this.toastTimer), this.toastTimer = window.setTimeout(() => this.toastEl.classList.remove("is-visible"), e);
  }
  isModalOpen() {
    return this.modalOpen;
  }
  openModal(t) {
    this.closePopovers(), this.modalBody.innerHTML = t, this.modalWrap.hidden = !1, this.modalOpen = !0, this.setTargetInteractable(null), this.callbacks.onModalToggle(!0), window.setTimeout(() => this.modalWrap.querySelector(".bti-modal__close")?.focus(), 30);
  }
  closeModal() {
    this.modalOpen && (this.modalWrap.hidden = !0, this.modalOpen = !1, this.callbacks.onModalToggle(!1));
  }
  showFragmentLog(t) {
    const e = hn.map((n) => {
      const i = sl[n], r = t.includes(n);
      return `<div class="bti-list-item ${r ? "is-found" : ""}"><strong>${Ve(i.name)} ${r ? "— Restored" : ""}</strong><span>${r ? "Resonating inside The Unknown." : Ve(i.clue)}</span></div>`;
    }).join("");
    this.openModal(`
      <div class="bti-modal__eyebrow">Iris Seal · ${t.length} of ${hn.length}</div>
      <h2>Fragments of the Iris</h2>
      <p>Each fragment restores a layer of <strong>The Unknown</strong> — illuminating runes, aligning ruins, parting the fog, opening statue eyes, and unlocking the Sanctuary.</p>
      <div class="bti-list">${e}</div>
    `);
  }
  showOriginModal(t) {
    const e = t?.brand?.owner ?? "Dakshit Bhandari", n = t?.brand?.name ?? "PixelhausGoat";
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 01 · The Origin</div>
      <h2>${Ve(e)} — ${Ve(n)}</h2>
      <p style="color:#FFE6A3;font-size:15px"><em>&ldquo;Every creation begins somewhere. Mine began with curiosity.&rdquo;</em></p>
      <p>I design and engineer custom websites, interactive leaderboards, and creator platforms where atmosphere meets crisp functionality.</p>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Keep Exploring</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  showOriginCabinModal() {
    const t = Gv.map(
      (e) => `<div class="bti-list-item"><strong>${Ve(e.label)}</strong><span>${Ve(e.detail)}</span></div>`
    ).join("");
    this.openModal(`
      <div class="bti-modal__eyebrow">Origin Cabin · Creator Journal</div>
      <h2>Verified Journey &amp; Builds</h2>
      <p>Real milestones built and shipped inside this portfolio — zero fabricated history.</p>
      <div class="bti-list">${t}</div>
    `);
  }
  showWorkshopBuilderModal(t) {
    const e = t?.contact?.email ?? "dakshitunoffical@gmail.com";
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 03 · Interactive Studio</div>
      <h2>Build Your Dream Website</h2>
      <div class="bti-builder-grid">
        <div class="bti-builder-form">
          <div class="bti-field"><label for="wb-brand">Creator / Brand Name</label><input id="wb-brand" value="My Creator Hub"></div>
          <div class="bti-field"><label for="wb-cat">Category</label>
            <select id="wb-cat" class="bti-select bti-select--full">
              <option>Creator Rewards Platform</option>
              <option>Streaming &amp; Race Hub</option>
              <option>Esports Battle Arena</option>
              <option>Custom Interactive Portfolio</option>
            </select>
          </div>
          <div class="bti-field"><label for="wb-pal">Palette</label>
            <select id="wb-pal" class="bti-select bti-select--full">
              <option value="#3DE0A8">Emerald Night</option>
              <option value="#2077F8">Electric Blue</option>
              <option value="#8B5CF6">Ultraviolet</option>
              <option value="#FF5722">Arena Orange</option>
              <option value="#FFE6A3">Champagne Gold</option>
            </select>
          </div>
          <div class="bti-field"><label for="wb-lb">Leaderboard Style</label>
            <select id="wb-lb" class="bti-select bti-select--full">
              <option>Podium + Tabular Race</option>
              <option>Minimal Live Ticker</option>
              <option>Bracket Elimination Tree</option>
            </select>
          </div>
        </div>
        <div class="bti-builder-preview" id="wb-preview">
          <div class="bti-preview-bar"><span id="wb-p-dot"></span><strong id="wb-p-name">My Creator Hub</strong></div>
          <div class="bti-preview-hero">
            <span id="wb-p-cat">Creator Rewards Platform</span>
            <div class="bti-preview-lb" id="wb-p-lb">Podium + Tabular Race</div>
          </div>
        </div>
      </div>
      <div class="bti-field" style="margin-top:10px">
        <label for="wb-brief">Editable Project Brief</label>
        <textarea id="wb-brief" rows="4"></textarea>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" id="wb-mail">Open Email Draft</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="wb-copy">Copy Brief</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="wb-dl">Download .md</button>
      </div>
    `);
    const n = this.modalBody.querySelector("#wb-brand"), i = this.modalBody.querySelector("#wb-cat"), r = this.modalBody.querySelector("#wb-pal"), o = this.modalBody.querySelector("#wb-lb"), a = this.modalBody.querySelector("#wb-brief"), l = this.modalBody.querySelector("#wb-preview"), c = this.modalBody.querySelector("#wb-p-dot"), h = this.modalBody.querySelector("#wb-p-name"), u = this.modalBody.querySelector("#wb-p-cat"), f = this.modalBody.querySelector("#wb-p-lb"), g = () => {
      const _ = r.value;
      l.style.borderColor = _, c.style.background = _, h.textContent = n.value || "My Creator Hub", u.textContent = i.value, f.textContent = o.value, f.style.borderColor = _, a.value = `Project Brief — ${n.value || "Creator Hub"}
Category: ${i.value}
Accent Palette: ${_}
Leaderboard Design: ${o.value}

Notes: Custom interactive build inspired by dakshit.xyz.`;
    };
    [n, i, r, o].forEach((_) => _.addEventListener("input", g)), g(), this.modalBody.querySelector("#wb-copy")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(a.value).catch(() => {
      }), this.showToast("Project brief copied to clipboard.");
    }), this.modalBody.querySelector("#wb-dl")?.addEventListener("click", () => {
      const _ = new Blob([a.value], { type: "text/markdown" }), m = document.createElement("a");
      m.href = URL.createObjectURL(_), m.download = "pixelhausgoat-project-brief.md", m.click(), URL.revokeObjectURL(m.href), this.showToast("Downloaded pixelhausgoat-project-brief.md");
    }), this.modalBody.querySelector("#wb-mail")?.addEventListener("click", () => {
      window.location.href = `mailto:${e}?subject=${encodeURIComponent(`Dream Website Brief — ${n.value || "Enquiry"}`)}&body=${encodeURIComponent(a.value)}`, this.showToast(`Email draft opened for ${e}`);
    });
  }
  showPassportModal(t) {
    const e = t.discoveredIslands.filter((r) => Ro.includes(r)).length, n = t.secretSeen ? "Awakened" : t.lucidUnlocked ? "Lucid Dreaming" : "Exploring", i = gu.map((r) => {
      const o = t.achievements.includes(r.id);
      return `<div class="bti-ach ${o ? "is-got" : ""}"><strong>${o ? "✦" : "○"} ${Ve(r.title)}</strong><span>${Ve(r.desc)}</span></div>`;
    }).join("");
    this.openModal(`
      <div class="bti-modal__eyebrow">Dream Traveller Passport</div>
      <h2>Traveller ${Ve(t.travellerId)}</h2>
      <div class="bti-passport-stats">
        <div><strong>${e}/5</strong><span>Islands</span></div>
        <div><strong>${t.fragments.length}/5</strong><span>Fragments</span></div>
        <div><strong>${t.memories.length}/${vu.length}</strong><span>Memories</span></div>
        <div><strong>${t.realityShifts}</strong><span>Shifts</span></div>
        <div><strong>${t.visits}</strong><span>Visits</span></div>
      </div>
      <p style="font-size:12.5px;color:#FFE6A3">State: <strong>${n}</strong> · Stored privately in localStorage (no account required).</p>
      <div class="bti-ach-grid">${i}</div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" id="bti-pass-dl">Download Passport PNG</button>
        <button type="button" class="bti-btn bti-btn--ghost" data-mclose>Close</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal()), this.modalBody.querySelector("#bti-pass-dl")?.addEventListener("click", () => {
      const r = document.createElement("canvas");
      r.width = 960, r.height = 540;
      const o = r.getContext("2d"), a = o.createLinearGradient(0, 0, 960, 540);
      a.addColorStop(0, "#040912"), a.addColorStop(0.55, "#0B241E"), a.addColorStop(1, "#080F21"), o.fillStyle = a, o.fillRect(0, 0, 960, 540), o.strokeStyle = "rgba(120,220,232,0.55)", o.lineWidth = 4, o.strokeRect(28, 28, 904, 484), o.fillStyle = "#78DCE8", o.font = "600 18px monospace", o.fillText("BEYOND THE IRIS · DREAM PASSPORT", 64, 92), o.fillStyle = "#E4F5FF", o.font = "700 44px sans-serif", o.fillText(`TRAVELLER ${t.travellerId}`, 64, 158), o.fillStyle = "#FFE6A3", o.font = "500 22px sans-serif", o.fillText(`Status: ${n}`, 64, 204);
      const l = [
        `Islands Discovered: ${e}/5`,
        `Iris Fragments: ${t.fragments.length}/5`,
        `Memories Found: ${t.memories.length}/${vu.length}`,
        `Reality Shifts: ${t.realityShifts}`,
        `Achievements: ${t.achievements.length}/${gu.length}`
      ];
      o.fillStyle = "#E4F5FF", o.font = "500 20px monospace", l.forEach((h, u) => o.fillText(h, 64, 282 + u * 38)), o.fillStyle = "rgba(228,245,255,0.5)", o.font = "16px sans-serif", o.fillText("dakshit.xyz — A universe hidden in a single glance.", 64, 478);
      const c = document.createElement("a");
      c.href = r.toDataURL("image/png"), c.download = `dream-passport-${t.travellerId.replace("#", "")}.png`, c.click(), this.showToast("Passport PNG downloaded.");
    });
  }
  showWishingWellModal(t) {
    const e = t?.contact?.email ?? "dakshitunoffical@gmail.com", n = t?.contact?.instagram ?? "https://www.instagram.com/pixelhausgoat/", i = t?.contact?.instagramHandle ?? "@pixelhausgoat";
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 04 · The Wishing Well</div>
      <h2>Leave a Wish</h2>
      <p style="color:#FFE6A3"><em>&ldquo;Some wishes become stars. Others become extraordinary projects. Leave yours here.&rdquo;</em></p>
      <div class="bti-note"><strong>Direct Delivery:</strong> Opening your email draft or copying it releases a glowing lantern upward into the sky. No fake server stores wishes (<strong>${Ve(e)}</strong>).</div>
      <div class="bti-field"><label for="bti-wish-name">Your Name / Brand</label><input id="bti-wish-name" type="text" placeholder="e.g. Alex / Streamer"></div>
      <div class="bti-field"><label for="bti-wish-msg">Message or Project Idea</label><textarea id="bti-wish-msg" rows="3" placeholder="Tell me what you'd like to build or leave a quiet wish..."></textarea></div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" id="bti-wish-mail">Open Email &amp; Release Lantern</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-wish-copy">Copy &amp; Release Lantern</button>
      </div>
      <p style="font-size:12px;margin-top:12px;">Or message <a href="${Ve(n)}" target="_blank" rel="noopener noreferrer" style="color:#78DCE8">${Ve(i)}</a>.</p>
    `);
    const r = () => ({
      name: this.modalBody.querySelector("#bti-wish-name").value.trim() || "Dreamer",
      msg: this.modalBody.querySelector("#bti-wish-msg").value.trim()
    });
    this.modalBody.querySelector("#bti-wish-mail")?.addEventListener("click", () => {
      const { name: o, msg: a } = r();
      if (a.length < 4) {
        this.showToast("Write a brief line before releasing your lantern.");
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
  showInfiniteLoopModal() {
    this.openModal(`
      <div class="bti-modal__eyebrow">Secret Ending 04 · The Infinite Loop</div>
      <h2>A Dream Inside a Dream</h2>
      <p>Inside the miniature screen of The Workshop rests another emerald eye — looking straight back at you inside the same night sky.</p>
      <div class="bti-loop-frame">
        <div class="bti-loop-eye"></div>
        <span>dakshit.xyz — Recursion paused cleanly to protect your device.</span>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Stay Here</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-loop-wake">Wake Up to Homepage</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal()), this.modalBody.querySelector("#bti-loop-wake")?.addEventListener("click", () => {
      this.closeModal(), this.callbacks.onInfiniteLoopWake();
    });
  }
  showUnknownDoorModal(t) {
    const e = hn.filter((n) => !t.includes(n));
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 05 · The Forgotten Realm</div>
      <h2>The Five-Socket Iris Seal</h2>
      <p>${t.length} of ${hn.length} segments burn. Each fragment restores another piece of this realm.</p>
      <div class="bti-list">
        ${e.map((n) => `<div class="bti-list-item"><strong>${Ve(sl[n].name)}</strong><span>${Ve(sl[n].clue)}</span></div>`).join("")}
      </div>
    `);
  }
  showAtmosphereLabel(t) {
    const e = Qn[t]?.label || "Midnight";
    this.showToast(`Atmosphere: ${e}`);
  }
  dispose() {
    window.cancelAnimationFrame(this.arrivalRaf), this.toastTimer !== null && window.clearTimeout(this.toastTimer), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.el.remove();
  }
}
function w_(s, t, e = !0) {
  const n = new le(), i = new Ht({ color: "#0A1A22" }), r = new Ht({
    map: s,
    color: "#FFE6A3",
    side: 2,
    transparent: !0,
    opacity: 0.96,
    depthWrite: !1,
    blending: 2
  }), o = new Zn({
    map: t,
    color: "#FFE6A3",
    transparent: !0,
    opacity: 0.45,
    depthWrite: !1,
    blending: 2
  }), a = new pi(0.018, 0.14, 4, 6);
  a.rotateX(Math.PI / 2);
  const l = new I(a, i), c = new Te(0.32, 0.34);
  c.translate(0.16, 0, 0);
  const h = new I(c, r), u = new I(c, r);
  u.scale.x = -1;
  const f = new fi(o);
  f.scale.set(0.95, 0.95, 1);
  const g = new Qe("#FFE6A3", 0.9, 6.5, 1.8);
  n.add(l, u, h, f, g), n.position.set(0.6, 2.3, 12.2), n.visible = e;
  const _ = 36, m = new Float32Array(_ * 3);
  for (let pt = 0; pt < _; pt++)
    m[pt * 3] = 0.6, m[pt * 3 + 1] = 2.3, m[pt * 3 + 2] = 12.2;
  const p = new ge();
  p.setAttribute("position", new Ce(m, 3));
  const d = new Jn({
    size: 0.14,
    map: t,
    color: "#FFE6A3",
    transparent: !0,
    opacity: 0.62,
    depthWrite: !1,
    blending: 2
  }), M = new jn(p, d);
  M.visible = e;
  let y = e, x = "Guiding", N = !1, R = 0, L = 0, U = 0, E = 0;
  const S = new dt("#FFE6A3"), P = new dt("#FFE6A3"), G = new b(0.6, 2.3, 12.2);
  let H = null, K = null;
  const q = new b(), st = new b(), Z = new b(), ct = new b();
  return {
    group: n,
    trailPoints: M,
    getState: () => x,
    setEnabled: (pt) => {
      y = pt, n.visible = pt, M.visible = pt;
    },
    setParallelMode: (pt) => {
      N = pt, pt ? (S.set("#FF4563"), r.blending = 1, r.opacity = 0.88, i.color.set("#050206")) : (r.blending = 2, r.opacity = 0.96, i.color.set("#0A1A22"));
    },
    setIslandColor: (pt) => {
      N || S.set(pt);
    },
    summon: (pt, Wt) => {
      y && (x = "Returning", U = 2.6, H = null, Z.set(-Math.sin(Wt), 0, -Math.cos(Wt)), G.copy(pt).addScaledVector(Z, 3.2), G.y += 2.05);
    },
    guideTo: (pt) => {
      H = pt ? pt.clone() : null, H && (x = "Discovering", U = 7);
    },
    flyToEye: (pt) => {
      K = pt.clone(), x = "Returning", U = 6;
    },
    update: (pt, Wt, Vt, ee, rt, at, D) => {
      if (!y) return;
      const St = Math.min(Wt, 0.05);
      if (U = Math.max(0, U - St), E = Math.max(0, E - St), P.lerp(S, Math.min(1, St * 2.2)), r.color.copy(P), o.color.copy(P), d.color.copy(P), g.color.copy(P), Z.set(-Math.sin(ee), 0, -Math.cos(ee)), ct.set(Math.cos(ee), 0, -Math.sin(ee)), K)
        x = "Returning", st.copy(K);
      else if (H)
        n.position.distanceTo(Vt) > 14 ? (x = "Waiting", st.copy(n.position).setY(n.position.y + Math.sin(pt * 1.4) * 0.12)) : (x = n.position.distanceTo(H) < 1.6 ? "Landing" : "Discovering", st.copy(H).setY(H.y + (x === "Landing" ? 0.45 : 0.9 + Math.sin(pt * 2.2) * 0.35))), x === "Landing" && U <= 0 && (H = null);
      else if (at > 4.2 && rt < 0.35) {
        x = "Playing";
        const w = pt * 0.72;
        st.copy(Vt).addScaledVector(Z, 3.1 + Math.sin(w) * 0.9).addScaledVector(ct, Math.cos(w) * 1.9), st.y = Vt.y + 1.95 + Math.sin(pt * 1.8) * 0.38;
      } else rt > 1.2 ? (x = "Following", st.copy(Vt).addScaledVector(Z, 3.4).addScaledVector(ct, 1.45 + Math.sin(pt * 0.9) * 0.35), st.y = Vt.y + 2 + Math.sin(pt * 2.4) * 0.25) : x === "Returning" && U > 0 ? (st.copy(G), n.position.distanceTo(G) < 1 && E <= 0 && (D?.(), E = 8, x = "Idle")) : (x = pt < 11 ? "Guiding" : "Idle", st.copy(Vt).addScaledVector(Z, 3.8 + Math.sin(pt * 0.5) * 0.6).addScaledVector(ct, 1.25 + Math.sin(pt * 0.85) * 0.65), st.y = Vt.y + 2 + Math.sin(pt * 1.9) * 0.3);
      const tt = n.position.distanceTo(Vt);
      !K && tt < 2.2 && tt > 0.01 && st.addScaledVector(Z, 1.6);
      const Mt = st.sub(n.position), ht = K ? 18 : x === "Following" ? 9.5 : x === "Landing" ? 4.2 : 6.4;
      if (q.addScaledVector(Mt, Math.min(ht, Mt.length() * 2.8) * St), q.multiplyScalar(Math.pow(0.18, St)), n.position.addScaledVector(q, St), q.lengthSq() > 0.04) {
        const w = Math.atan2(q.x, q.z);
        n.rotation.y += (w - n.rotation.y) * Math.min(1, St * 5);
      }
      const Ft = x === "Landing" ? 4.2 : x === "Playing" ? 18.5 : 14.5, Pt = x === "Landing" ? 0.35 : 0.92, C = Math.sin(pt * Ft) * Pt;
      if (u.rotation.y = -C, h.rotation.y = C, f.material.opacity = x === "Discovering" ? 0.62 : 0.4, L += St, L >= 0.055) {
        L = 0;
        const w = p.attributes.position;
        w.setXYZ(R, n.position.x, n.position.y, n.position.z), w.needsUpdate = !0, R = (R + 1) % _;
      }
    },
    dispose: () => {
      a.dispose(), c.dispose(), p.dispose(), i.dispose(), r.dispose(), o.dispose(), d.dispose();
    }
  };
}
function $n(s, t, e) {
  const n = document.createElement("canvas");
  n.width = s, n.height = t;
  const i = n.getContext("2d");
  e(i, s, t);
  const r = new Ze(n);
  return r.colorSpace = Le, r.needsUpdate = !0, r;
}
function mi(s, t, e, n, i = 10) {
  const r = new bs(s, t, 1, i, !1), o = r.attributes.position, a = new b(), l = new b();
  for (let c = 0; c <= t; c++) {
    const h = c / t, u = e + (n - e) * Math.pow(h, 0.85) + (h < 0.14 ? (1 - h / 0.14) * e * 0.35 : 0);
    s.getPointAt(h, l);
    for (let f = 0; f <= i; f++) {
      const g = c * (i + 1) + f;
      a.fromBufferAttribute(o, g).sub(l).normalize().multiplyScalar(u).add(l), o.setXYZ(g, a.x, a.y, a.z);
    }
  }
  return r.computeVertexNormals(), r;
}
function bu(s, t) {
  const e = new ce(s, s * 0.85, 1.5, 48, 3);
  e.translate(0, -0.75, 0);
  const n = e.attributes.position;
  for (let i = 0; i < n.count; i++) {
    const r = n.getX(i), o = n.getY(i), a = n.getZ(i), l = Math.atan2(a, r), c = Math.hypot(r, a), h = Math.sin(l * 5 + t) * 0.068 + Math.cos(l * 9 - t * 1.4) * 0.036 + Math.sin(l * 13 + t * 0.7) * 0.016;
    if (c > 0.2 && (n.setX(i, r * (1 + h)), n.setZ(i, a * (1 + h))), o > -0.1) {
      const u = Math.min(1, c / s);
      n.setY(i, Math.cos(u * Math.PI * 0.5) * 0.35 + Math.sin(r * 0.2 + a * 0.16 + t) * 0.05 * u);
    }
  }
  return e.computeVertexNormals(), e;
}
function Eu(s, t, e) {
  const n = new wn(s * 0.88, t, 32, 8);
  n.rotateX(Math.PI), n.translate(0, -1.4 - t * 0.5, 0);
  const i = n.attributes.position;
  for (let r = 0; r < i.count; r++) {
    const o = i.getX(r), a = i.getY(r), l = i.getZ(r), c = Math.max(0, Math.min(1, (-a - 1.4) / t)), h = Math.atan2(l, o), u = (Math.sin(h * 4 + a * 0.3 + e) * 0.2 + Math.cos(h * 7 - a * 0.26 + e * 2.1) * 0.1 + Math.sin(h * 11 + e) * 0.04) * (1 - c * 0.58);
    i.setX(r, o * (1 + u)), i.setZ(r, l * (1 + u)), i.setY(r, a + Math.sin(c * Math.PI * 4 + e) * 0.42 * (1 - c));
  }
  return n.computeVertexNormals(), n;
}
function Tu(s, t, e) {
  const i = new ce(s, s * 1.02, t, 128, 1, !0), r = i.attributes.position;
  for (let o = 0; o < r.count; o++) {
    const a = r.getY(o);
    if (a > 0) {
      const l = r.getX(o), c = r.getZ(o), h = Math.atan2(c, l), u = Math.sin(h * 5 + e) * 14 + Math.cos(h * 11 - e * 1.4) * 9 + Math.sin(h * 23 + e * 0.8) * 5.2 + Math.cos(h * 37 + e) * 2.6;
      r.setY(o, a + u);
    }
  }
  return i.computeVertexNormals(), i;
}
function rl(s, t, e = 3) {
  const n = e >= 3 ? 24 : 16, i = e >= 3 ? 18 : 12, r = new Oe(s, n, i), o = r.attributes.position;
  for (let a = 0; a < o.count; a++) {
    const l = o.getX(a), c = o.getY(a), h = o.getZ(a), u = 1 + Math.sin(l * 1.4 + t) * 0.14 + Math.cos(c * 1.8 - t) * 0.1 + Math.sin(h * 1.5 + t * 2) * 0.12;
    o.setXYZ(a, l * u, c * u * 0.8, h * u);
  }
  return r.computeVertexNormals(), r;
}
function Ao(s, t, e, n = 0.06) {
  const i = new bl(), r = s * 0.8, o = Math.PI * 2 / t;
  for (let c = 0; c < t; c++) {
    const h = c * o, u = h + o * 0.18, f = h + o * 0.34, g = h + o * 0.66, _ = h + o * 0.82, m = Math.cos(h) * r, p = Math.sin(h) * r;
    c === 0 ? i.moveTo(m, p) : i.lineTo(m, p), i.lineTo(Math.cos(u) * r, Math.sin(u) * r), i.lineTo(Math.cos(f) * s, Math.sin(f) * s), i.lineTo(Math.cos(g) * s, Math.sin(g) * s), i.lineTo(Math.cos(_) * r, Math.sin(_) * r);
  }
  i.closePath();
  const a = new Bo();
  a.absarc(0, 0, e, 0, Math.PI * 2, !0), i.holes.push(a);
  const l = new Ho(i, { depth: n, bevelEnabled: !0, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 2 });
  return l.center(), l;
}
function S_(s, t) {
  const e = new le(), n = t(new te({ color: "#4E6275", emissive: "#0E2428", emissiveIntensity: 0.35, roughness: 0.26, metalness: 0.86 })), i = t(new te({ color: "#DCE9F2", emissive: "#162832", emissiveIntensity: 0.22, roughness: 0.16, metalness: 0.96 })), r = t(new te({ color: "#1B2229", roughness: 0.86, metalness: 0.08 })), o = t(new te({ color: "#5A3A28", roughness: 0.8 })), a = s(new Ae(0.42, 0.038, 12, 36)), l = s(new Ae(0.382, 0.016, 10, 36)), c = s(new ce(0.04, 0.04, 0.1, 10));
  c.rotateX(Math.PI / 2), [-0.58, 0.58].forEach((N) => {
    const R = new le();
    R.position.set(N, 0.42, 0), R.add(new I(a, r)), R.add(new I(l, i)), R.add(new I(c, i));
    for (let L = 0; L < 8; L++) {
      const U = new I(s(new ce(8e-3, 8e-3, 0.76, 5)), i);
      U.rotation.z = L / 8 * Math.PI, R.add(U);
    }
    e.add(R);
  });
  const h = (N, R, L = 0.025, U = n) => {
    e.add(new I(s(new bs(new Yu(N, R), 2, L, 8, !1)), U));
  }, u = new b(-0.58, 0.42, 0), f = new b(0.58, 0.42, 0), g = new b(-0.1, 0.34, 0), _ = new b(-0.26, 0.94, 0), m = new b(0.38, 0.96, 0), p = new b(0.43, 0.82, 0);
  h(u, g, 0.02), h(u, _, 0.018), h(g, _, 0.026), h(g, p, 0.028), h(_, m, 0.024), h(p, m, 0.028), h(p, f, 0.02, i);
  const d = new b(0.41, 1.12, 0);
  h(m, d, 0.02, i);
  const M = new Pn([
    new b(0.35, 1.11, -0.26),
    new b(0.42, 1.13, -0.14),
    d,
    new b(0.42, 1.13, 0.14),
    new b(0.35, 1.11, 0.26)
  ]);
  e.add(new I(s(new bs(M, 14, 0.018, 8, !1)), i)), h(_, new b(-0.29, 1.06, 0), 0.018, i);
  const y = new I(s(new zt(0.24, 0.048, 0.13)), o);
  y.position.set(-0.31, 1.07, 0), e.add(y);
  const x = new I(s(new Oe(0.056, 12, 10)), t(new Ht({ color: "#FFE6A3" })));
  return x.position.set(0.48, 0.99, 0), e.add(x), e;
}
function rd(s, t, e, n, i, r, o) {
  const a = new hl(r, o, i), l = new Ue(), c = new dt(), h = ["#194E3E", "#266D57", "#388570", "#63A896"];
  for (let u = 0; u < i; u++) {
    const f = Math.random() * Math.PI * 2, g = Math.pow(Math.random(), 0.65) * e, _ = t + Math.cos(g / Math.max(0.1, e) * Math.PI * 0.5) * n + (Math.random() - 0.5) * 1.8;
    l.position.set(Math.cos(f) * g, _, Math.sin(f) * g), l.rotation.set((Math.random() - 0.5) * 1.15, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.75);
    const m = 0.85 + Math.random() * 0.95;
    l.scale.set(m * 1.15, m, m), l.updateMatrix(), a.setMatrixAt(u, l.matrix), c.set(h[u % h.length]), a.setColorAt(u, c);
  }
  return a.instanceMatrix.needsUpdate = !0, a.instanceColor && (a.instanceColor.needsUpdate = !0), s.add(a), a;
}
function b_(s, t, e, n, i, r, o) {
  const a = new le(), l = new Pn([
    new b(0, -0.35, 0),
    new b(Math.sin(t) * 0.44, s * 0.34, Math.cos(t) * 0.3),
    new b(-Math.cos(t) * 0.46, s * 0.68, Math.sin(t * 2) * 0.34),
    new b(Math.sin(t * 1.4) * 0.22, s * 0.9, -Math.cos(t) * 0.16)
  ]);
  a.add(new I(r(mi(l, 16, 0.46, 0.15, 10)), e));
  for (let c = 0; c < 5; c++) {
    const h = c / 5 * Math.PI * 2 + t, u = new Pn([
      new b(Math.cos(h) * 0.08, 1, Math.sin(h) * 0.08),
      new b(Math.cos(h) * 0.62, 0.28, Math.sin(h) * 0.62),
      new b(Math.cos(h) * 1.38, -0.18, Math.sin(h) * 1.38)
    ]);
    a.add(new I(r(mi(u, 8, 0.22, 0.04, 7)), e));
  }
  for (let c = 0; c < 4; c++) {
    const h = c / 4 * Math.PI * 2 + t * 1.3, u = new b(Math.cos(h) * (1.85 + c % 2 * 0.6), s * (0.82 + c % 2 * 0.08), Math.sin(h) * (1.85 + c % 2 * 0.5)), f = new Pn([
      new b(Math.sin(t) * 0.1, s * 0.62, Math.cos(t) * 0.08),
      u.clone().multiplyScalar(0.55).setY(s * 0.77),
      u
    ]);
    a.add(new I(r(mi(f, 8, 0.16, 0.03, 7)), e));
  }
  return rd(a, s * 0.85, 3.2, 1.8, o === "low" ? 18 : 30, n, i), a;
}
function E_(s, t, e, n, i = "./") {
  const r = new le(), o = [], a = [], l = [], c = [], h = [], u = [], f = [], g = [], _ = (v) => (u.push(v), v), m = (v) => (f.push(v), v), p = (v) => (g.push(v), v), d = Yv(), M = jv(), y = $v(), x = Zv(), N = Kv(), R = Jv();
  [d, M, y, x, N, R].forEach((v) => {
    _(v.map), _(v.normalMap), _(v.roughnessMap);
  });
  const L = _(Qv()), U = _(t_()), E = _(To("#E4F5FF", "rgba(120,220,232,0)")), S = _(To("#FFE6A3", "rgba(255,230,163,0)")), P = _(To("#78DCE8", "rgba(120,220,232,0)")), G = _(To("#3DE0A8", "rgba(61,224,168,0)")), z = _(
    $n(128, 128, (v, A, F) => {
      const V = v.createRadialGradient(A / 2, F / 2, 4, A / 2, F / 2, A / 2);
      V.addColorStop(0, "rgba(2, 5, 8, 0.72)"), V.addColorStop(0.55, "rgba(2, 5, 8, 0.34)"), V.addColorStop(1, "rgba(2, 5, 8, 0)"), v.fillStyle = V, v.fillRect(0, 0, A, F);
    })
  ), H = new b(0.32, 0.34, -0.88).normalize(), K = p(i_(H)), q = p(s_()), st = p(c_(H)), Z = p(h_()), ct = p(u_()), gt = p(d_()), Ct = p(l_()), qt = p(o_()), re = p(a_()), nt = p(r_()), ft = p(f_()), Lt = p(new te({
    color: "#D2DCE4",
    map: M.map,
    normalMap: M.normalMap,
    normalScale: new it(0.75, 0.75),
    roughnessMap: M.roughnessMap,
    roughness: 0.78,
    metalness: 0.04,
    flatShading: !1
  })), vt = p(new te({
    color: "#95B5A9",
    map: N.map,
    normalMap: N.normalMap,
    normalScale: new it(0.28, 0.28),
    roughnessMap: N.roughnessMap,
    roughness: 0.98,
    metalness: 0
  })), pt = p(new te({
    color: "#CBD4DF",
    map: R.map,
    normalMap: R.normalMap,
    normalScale: new it(0.55, 0.55),
    roughnessMap: R.roughnessMap,
    roughness: 0.95,
    metalness: 0
  })), Wt = p(new te({
    color: "#B5B0A4",
    emissive: "#10241E",
    emissiveIntensity: 0.22,
    map: d.map,
    normalMap: d.normalMap,
    normalScale: new it(0.85, 0.85),
    roughnessMap: d.roughnessMap,
    roughness: 0.94,
    metalness: 0.02
  })), Vt = m(new Te(3.4, 3)), ee = p(new te({
    map: L,
    alphaTest: 0.28,
    side: 2,
    emissive: "#143D30",
    emissiveIntensity: 0.42,
    roughness: 0.88,
    metalness: 0
  })), rt = p(new te({
    color: "#CBD6DF",
    map: x.map,
    normalMap: x.normalMap,
    normalScale: new it(0.24, 0.24),
    roughnessMap: x.roughnessMap,
    roughness: 0.92,
    metalness: 0.04
  })), at = p(new te({
    color: "#CCD6DF",
    map: y.map,
    normalMap: y.normalMap,
    normalScale: new it(0.42, 0.42),
    roughnessMap: y.roughnessMap,
    roughness: 0.88,
    metalness: 0.05
  })), D = p(new te({ color: "#293542", roughness: 0.32, metalness: 0.86 })), St = p(new te({ color: "#3E3228", roughness: 0.9, metalness: 0.04 })), tt = p(new te({
    color: "#EBD395",
    emissive: "#62502A",
    emissiveIntensity: 0.28,
    roughness: 0.26,
    metalness: 0.92
  })), Mt = p(new te({ color: "#78DCE8", emissive: "#78DCE8", emissiveIntensity: 1.05, roughness: 0.22 })), ht = (v, A, F, V, j = V, yt = 0.65) => {
    const _t = new I(
      m(new Te(V * 2, j * 2)),
      p(new Ht({ map: z, transparent: !0, opacity: yt, depthWrite: !1 }))
    );
    _t.rotation.x = -Math.PI / 2, _t.position.set(v, A + 0.04, F), r.add(_t);
  };
  r.add(new td("#8DC7E2", "#1B4638", 1.18));
  const Ft = new pl("#D2EEFF", 1.95);
  Ft.position.set(42, 68, -110), t === "high" && (Ft.castShadow = !0, Ft.shadow.mapSize.set(2048, 2048), Ft.shadow.camera.near = 20, Ft.shadow.camera.far = 260, Ft.shadow.camera.left = -80, Ft.shadow.camera.right = 80, Ft.shadow.camera.top = 80, Ft.shadow.camera.bottom = -80, Ft.shadow.bias = -5e-4, Ft.shadow.normalBias = 0.04), r.add(Ft);
  const Pt = new pl("#84C2D4", 0.56);
  Pt.position.set(-28, 32, 80), r.add(Pt), r.add(new I(m(new Oe(360, 48, 32)), K));
  const C = new I(m(new Oe(36, 48, 36)), q);
  C.position.copy(H.clone().multiplyScalar(252)).add(new b(-4, 28, 0)), C.renderOrder = -2, r.add(C);
  const w = new fi(
    p(new Zn({ map: E, color: "#78DCE8", transparent: !0, opacity: 0.16, depthWrite: !1, fog: !1, blending: 2 }))
  );
  w.position.copy(C.position), w.scale.set(164, 164, 1), r.add(w);
  const W = w_(U, S, !0);
  r.add(W.group, W.trailPoints), [
    { x: -12, y: 74, z: -186, w: 290, h: 46, ry: 0.12, rz: -0.05 },
    { x: 26, y: 84, z: -198, w: 240, h: 38, ry: -0.18, rz: 0.04 }
  ].forEach((v) => {
    const A = new I(m(new Te(v.w, v.h, 64, 4)), ft);
    A.position.set(v.x, v.y, v.z), A.rotation.set(0.18, v.ry, v.rz), r.add(A);
  });
  const et = t === "low" ? 1100 : t === "medium" ? 1850 : 2800, lt = new Float32Array(et * 3), Q = new Float32Array(et * 3), Bt = new Float32Array(et * 3), wt = [new dt("#E4F5FF"), new dt("#FFE6A3"), new dt("#78DCE8"), new dt("#3DE0A8")];
  for (let v = 0; v < et; v++) {
    const A = Math.random() * Math.PI * 2, F = Math.acos(Math.random() * 0.88 + 0.08), V = 235 + Math.random() * 92, j = V * Math.sin(F) * Math.cos(A), yt = V * Math.cos(F) + 12, _t = V * Math.sin(F) * Math.sin(A);
    lt[v * 3] = Q[v * 3] = j, lt[v * 3 + 1] = Q[v * 3 + 1] = yt, lt[v * 3 + 2] = Q[v * 3 + 2] = _t;
    const xt = wt[v % wt.length];
    Bt[v * 3] = xt.r, Bt[v * 3 + 1] = xt.g, Bt[v * 3 + 2] = xt.b;
  }
  const Dt = m(new ge());
  Dt.setAttribute("position", new Ce(lt, 3)), Dt.setAttribute("color", new Ce(Bt, 3));
  const oe = new jn(
    Dt,
    p(new Jn({ size: 1.4, map: E, vertexColors: !0, transparent: !0, opacity: 0.92, depthWrite: !1, fog: !1, blending: 2 }))
  );
  r.add(oe);
  const ut = new le();
  ut.position.set(18, 88, -68), ut.rotation.x = 0.72;
  const Ut = [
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
  ], Yt = p(new Wu({ color: "#78DCE8", transparent: !0, opacity: 0.25, fog: !1 }));
  ut.add(new Zg(m(new ge().setFromPoints(Ut)), Yt)), ut.add(new jn(m(new ge().setFromPoints(Ut)), p(new Jn({ size: 1.9, map: P, color: "#E4F5FF", transparent: !0, opacity: 0.85, depthWrite: !1, fog: !1, blending: 2 })))), r.add(ut);
  const Zt = [];
  for (let v = 0; v < 3; v++) {
    const A = new I(
      m(new ce(0.02, 0.2, 16, 6)),
      p(new Ht({ color: v === 1 ? "#FFE6A3" : "#E4F5FF", transparent: !0, opacity: 0, depthWrite: !1, fog: !1, blending: 2 }))
    );
    A.rotation.z = Math.PI * 0.36, r.add(A), Zt.push({ mesh: A, vel: new b(-44, -14, -10), timer: -1, delay: 4.5 + v * 6.5 });
  }
  const It = new b(0, 32, -212), Kt = new le();
  Kt.position.copy(It);
  const jt = p(new Ht({ color: "#C2E4F0", transparent: !0, opacity: 0, fog: !0, depthWrite: !1 }));
  Kt.add(new I(m(new Oe(32, 48, 32)), jt));
  const _e = _(
    $n(512, 512, (v, A, F) => {
      const V = A / 2, j = F / 2, yt = v.createRadialGradient(V, j, 18, V, j, 248);
      yt.addColorStop(0, "rgba(3,6,9,0.96)"), yt.addColorStop(0.24, "rgba(5,20,16,0.9)"), yt.addColorStop(0.42, "rgba(42,188,142,0.72)"), yt.addColorStop(0.68, "rgba(18,75,58,0.42)"), yt.addColorStop(0.9, "rgba(8,25,38,0.1)"), yt.addColorStop(1, "rgba(3,6,9,0)"), v.fillStyle = yt, v.fillRect(0, 0, A, F);
    })
  ), B = p(new Ht({ map: _e, transparent: !0, opacity: 0, fog: !0, depthWrite: !1 })), bt = new I(m(new ln(21, 96)), B);
  bt.position.z = 31.2, Kt.add(bt), Kt.visible = !1, r.add(Kt);
  const J = new I(m(new Te(760, 760, 72, 72)), st);
  J.rotation.x = -Math.PI / 2, J.position.y = -24, r.add(J);
  const ot = new I(m(Tu(265, 58, 2.3)), p(new Ht({ color: "#091826", side: 1, transparent: !0, opacity: 0.85 })));
  ot.position.y = -6;
  const Rt = new I(m(Tu(225, 38, 7.1)), p(new Ht({ color: "#0D262D", side: 1, transparent: !0, opacity: 0.65 })));
  Rt.position.y = -12, r.add(ot, Rt), [
    { x: -112, y: 18, z: -148, s: 1.45 },
    { x: 118, y: 22, z: -158, s: 1.25 }
  ].forEach((v, A) => {
    const F = new le();
    F.position.set(v.x, v.y, v.z), F.add(new I(m(bu(14 * v.s, A + 12)), vt)), F.add(new I(m(Eu(14 * v.s, 28 * v.s, A + 19)), Lt));
    const V = new I(m(new Te(3.6 * v.s, 42)), gt);
    V.position.set(0, -21, 11.5 * v.s), V.lookAt(0, -21, 0), F.add(V), r.add(F);
  });
  const At = _(
    $n(256, 256, (v, A, F) => {
      const V = v.createRadialGradient(A / 2, F / 2, 16, A / 2, F / 2, A / 2);
      V.addColorStop(0, "rgba(136,184,204,0.28)"), V.addColorStop(0.5, "rgba(24,54,68,0.18)"), V.addColorStop(1, "rgba(4,9,18,0)"), v.fillStyle = V, v.fillRect(0, 0, A, F);
    })
  ), Jt = [], De = t === "low" ? 28 : t === "medium" ? 50 : 72;
  for (let v = 0; v < De; v++) {
    const A = new fi(p(new Zn({ map: At, color: v % 3 === 0 ? "#78DCE8" : "#A9CADB", transparent: !0, opacity: 0.22 + Math.random() * 0.14, depthWrite: !1 }))), F = (Math.random() - 0.5) * 260, V = 36 + Math.random() * 44;
    A.position.set(F, -11.5 - Math.random() * 10, -30 + (Math.random() - 0.5) * 260), A.scale.set(V * 1.45, V * 0.48, 1), r.add(A), Jt.push({ sprite: A, baseX: F, speed: 0.4 + Math.random() * 0.8, phase: Math.random() * 6.28 });
  }
  const Fe = new le();
  Fe.position.set(-72, -16.5, -88), Fe.rotation.set(-0.22, 0.55, 0.08);
  const de = p(new te({ color: "#1F3142", roughness: 0.94, metalness: 0.02 })), un = new I(m(new Oe(11, 24, 18)), de);
  un.scale.set(1, 0.65, 1.35);
  const fn = new I(m(new wn(2.6, 8, 8)), de);
  fn.position.set(0, 6.2, 1.5), fn.rotation.x = 0.2;
  const Ps = new I(m(new zt(11, 2.2, 2.8)), de);
  Ps.position.set(0, 4.8, -3.5);
  const Oi = new I(m(new Oe(17, 18, 14)), de);
  Oi.scale.set(1.5, 0.45, 0.95), Oi.position.set(0, -3.5, -18), Fe.add(un, fn, Ps, Oi), r.add(Fe);
  const He = new le(), Ds = p(new te({
    vertexColors: !0,
    emissive: "#123846",
    emissiveIntensity: 0.34,
    roughness: 0.76,
    metalness: 0.08
  })), mr = new wl([
    new it(0.05, -8.4),
    new it(0.36, -6.6),
    new it(0.88, -3.9),
    new it(1.66, -0.8),
    new it(2.38, 2.4),
    new it(2.74, 4.9),
    new it(2.32, 6.8),
    new it(1.36, 8),
    new it(0.38, 8.55),
    new it(0.05, 8.68)
  ]), vi = m(new ko(mr.getPoints(32), 36));
  vi.rotateZ(-Math.PI / 2);
  const ni = vi.attributes.position, _i = new Float32Array(ni.count * 3), ki = new dt("#1B3B54"), gr = new dt("#6FAEC2"), xi = new dt();
  for (let v = 0; v < ni.count; v++) {
    const A = Math.max(0, Math.min(1, (ni.getY(v) + 2.4) / 4.8));
    xi.copy(gr).lerp(ki, Math.pow(A, 0.7)), _i[v * 3] = xi.r, _i[v * 3 + 1] = xi.g, _i[v * 3 + 2] = xi.b;
  }
  vi.setAttribute("color", new Ce(_i, 3));
  const vr = new I(vi, Ds);
  vr.scale.set(1, 0.88, 0.72), He.add(vr);
  const Ls = p(new te({
    color: "#20445E",
    emissive: "#103240",
    emissiveIntensity: 0.3,
    roughness: 0.76,
    metalness: 0.08
  })), Fs = m(new wn(1.15, 5.4, 14));
  Fs.scale(1, 1, 0.16);
  const T = new I(Fs, Ls);
  T.position.set(3.2, -0.7, 2.3), T.rotation.set(1.18, 0.32, 0.52);
  const O = new I(Fs, Ls);
  O.position.set(3.2, -0.7, -2.3), O.rotation.set(-1.18, -0.32, 0.52), He.add(T, O);
  const $ = new le();
  $.position.set(-7.9, 0.15, 0);
  const Y = new bl();
  Y.moveTo(0, 0), Y.quadraticCurveTo(-1.2, 2.6, -2.4, 3.8), Y.quadraticCurveTo(-1.1, 1.5, -1.2, 0), Y.quadraticCurveTo(-1.1, -1.5, -2.4, -3.8), Y.quadraticCurveTo(-1.2, -2.6, 0, 0);
  const k = m(new Ho(Y, { depth: 0.22, bevelEnabled: !0, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 2 }));
  k.rotateX(Math.PI / 2);
  const mt = new I(k, Ls);
  $.add(mt), He.add($);
  const Et = new Float32Array(84);
  for (let v = 0; v < 28; v++) {
    const A = v / 27;
    Et[v * 3] = -5.4 + A * 11.8, Et[v * 3 + 1] = (Math.random() - 0.3) * 1.4, Et[v * 3 + 2] = (v % 2 ? 1 : -1) * (1.25 + Math.sin(A * Math.PI) * 0.6);
  }
  const Ot = m(new ge());
  Ot.setAttribute("position", new Ce(Et, 3)), He.add(new jn(Ot, p(new Jn({ size: 0.42, map: P, color: "#A9F0E2", transparent: !0, opacity: 0.85, depthWrite: !1, blending: 2 })))), He.scale.setScalar(1.45), He.position.set(42, 16.5, -108), r.add(He);
  const Nt = He.clone();
  Nt.scale.setScalar(0.82), Nt.visible = !1, r.add(Nt);
  const $t = new le(), Qt = p(new te({ color: "#142230", emissive: "#0B1A26", roughness: 0.45, metalness: 0.72 })), Gt = p(new Ht({ color: "#FFE6A3" }));
  for (let v = 0; v < 6; v++) {
    const A = new le();
    A.position.x = -v * 4.9, A.add(new I(m(new zt(4.2, 1.35, 1.25)), Qt));
    for (let F = -1.4; F <= 1.4; F += 0.92) {
      const V = new I(m(new Te(0.54, 0.42)), Gt);
      V.position.set(F, 0.12, 0.64);
      const j = V.clone();
      j.position.z = -0.64, j.rotation.y = Math.PI, A.add(V, j);
    }
    $t.add(A);
  }
  $t.position.set(-140, 26, -155), r.add($t);
  const ae = new le();
  ae.position.set(22, -26.5, -42);
  const xe = p(new te({ color: "#143846", emissive: "#0C4652", emissiveIntensity: 0.65, roughness: 0.65 }));
  ae.add(new I(m(new ce(8.5, 9.6, 2.2, 8)), xe));
  for (let v = 0; v < 6; v++) {
    const A = v / 6 * Math.PI * 2, F = new I(m(new ce(0.5, 0.6, 5.2, 8)), xe);
    F.position.set(Math.cos(A) * 6.2, 3.2, Math.sin(A) * 6.2), ae.add(F);
  }
  const ye = new I(m(new Ae(6.2, 0.45, 8, 24)), p(new Ht({ color: "#3DE0A8", transparent: !0, opacity: 0.42 })));
  ye.rotation.x = Math.PI / 2, ye.position.y = 5.8, ae.add(ye), r.add(ae);
  const Re = (v, A, F, V = vt) => {
    o.push(v);
    const j = new le();
    j.position.set(v.x, v.y, v.z);
    const yt = new I(m(bu(v.radius, F)), V);
    yt.receiveShadow = t === "high", j.add(yt), j.add(new I(m(Eu(v.radius, A, F)), Lt));
    const _t = Math.max(4, Math.min(8, Math.floor(v.radius * 0.4)));
    for (let Xt = 0; Xt < _t; Xt++) {
      const ie = Xt / _t * Math.PI * 2 + F * 1.3, Me = v.radius * (0.62 + Math.random() * 0.24), We = 2.6 + Math.random() * 4.8, ze = new Pn([
        new b(Math.cos(ie) * Me, -1.1, Math.sin(ie) * Me),
        new b(Math.cos(ie) * (Me * 0.92), -1.1 - We * 0.5, Math.sin(ie) * (Me * 0.92)),
        new b(Math.cos(ie + 0.08) * (Me * 0.85), -1.1 - We, Math.sin(ie + 0.08) * (Me * 0.85))
      ]);
      j.add(new I(m(mi(ze, 6, 0.09, 0.025, 5)), Wt));
    }
    r.add(j);
    const xt = new b(v.x, 0, v.z);
    return xt.lengthSq() > 0.1 && xt.normalize(), a.push({ group: j, base: new b(v.x, v.y, v.z), dir: xt }), j;
  };
  Re(ir.cloudIsland, 9, 13.7);
  const ue = new I(
    m(new cn(0.9, 0)),
    p(new te({ color: "#E4F5FF", emissive: "#78DCE8", emissiveIntensity: 1, roughness: 0.14 }))
  );
  ue.position.set(ir.cloudIsland.x, ir.cloudIsland.y + 1.8, ir.cloudIsland.z), r.add(ue);
  const kt = (v, A, F, V, j, yt, _t, xt = 3.2, Xt = !0, ie = "#2A3B48") => {
    const Me = j - A, We = _t - V, ze = Math.hypot(Me, We), bi = (A + j) * 0.5, Ei = (V + _t) * 0.5, Qi = (F + yt) * 0.5, Ne = Math.atan2(-Me, -We), Be = { id: v, cx: bi, cz: Ei, halfW: xt * 0.5, halfL: ze * 0.5, yaw: Ne, yStart: F, yEnd: yt, active: Xt };
    l.push(Be);
    const Vn = p(new te({ color: ie, map: x.map, emissive: "#14333C", emissiveIntensity: 0.24, roughness: 0.8, metalness: 0.12, transparent: !Xt, opacity: Xt ? 1 : 0 })), X = new I(m(new zt(xt, 0.42, ze + 0.35)), Vn);
    X.position.set(bi, Qi - 0.21, Ei), X.rotation.order = "YXZ", X.rotation.y = Ne, X.rotation.x = Math.atan2(yt - F, ze);
    const Ee = new I(m(new zt(xt + 0.05, 0.04, ze * 0.86)), p(new Ht({ color: "#78DCE8", transparent: !0, opacity: Xt ? 0.38 : 0.06 })));
    return Ee.position.y = 0.22, X.add(Ee), r.add(X), { mesh: X, slab: Be };
  }, je = (v, A, F, V, j, yt, _t, xt, Xt = 3.2) => {
    for (let ie = 0; ie < xt; ie++) {
      const Me = ie / xt, We = (ie + 0.86) / xt;
      kt(`${v}-${ie}`, A + (j - A) * Me, F + (yt - F) * Me, V + (_t - V) * Me, A + (j - A) * We, F + (yt - F) * We, V + (_t - V) * We, Xt);
    }
  }, fe = (v, A, F, V = !1) => {
    const j = V ? "#FFE6A3" : "#A9F0E2", yt = new I(m(new ce(0.032, 0.052, 0.78, 8)), D);
    yt.position.set(v, A + 0.39, F);
    const _t = new I(m(new wn(0.18, 0.14, 6)), D);
    _t.position.set(v, A + 0.98, F);
    const xt = new I(m(new Oe(0.088, 12, 10)), p(new Ht({ color: j })));
    xt.position.set(v, A + 0.82, F);
    const Xt = new fi(p(new Zn({ map: V ? S : G, transparent: !0, opacity: 0.56, depthWrite: !1, blending: 2 })));
    Xt.position.set(v, A + 0.82, F), Xt.scale.set(0.8, 0.8, 1);
    const ie = new I(m(new ln(1.4, 24)), p(new Ht({ map: V ? S : G, transparent: !0, opacity: 0.24, depthWrite: !1, blending: 2 })));
    ie.rotation.x = -Math.PI / 2, ie.position.set(v, A + 0.05, F), ht(v, A, F, 0.38, 0.38, 0.58), r.add(yt, _t, xt, Xt, ie);
  }, pn = (v, A, F = 1) => {
    const V = new le(), j = v === "frag-workshop" ? new Sl(0.4 * F, 0) : new cn(0.42 * F, 0), yt = new I(
      m(j),
      p(new xs({ color: "#E4F5FF", emissive: A, emissiveIntensity: 0.48, roughness: 0.08, metalness: 0.25, clearcoat: 1, transparent: !0, opacity: 0.9 }))
    );
    yt.scale.set(0.66, 1.48, 0.66), v === "frag-waterfall" && [-1, 1].forEach((We) => {
      const ze = new I(
        m(new cn(0.24 * F, 0)),
        p(new xs({ color: "#CFEFF5", emissive: A, emissiveIntensity: 0.42, roughness: 0.1, clearcoat: 1, transparent: !0, opacity: 0.84 }))
      );
      ze.scale.set(0.62, 1.5, 0.62), ze.position.set(We * 0.26 * F, -0.14 * F, 0.06), ze.rotation.z = We * -0.4, V.add(ze);
    });
    const _t = new I(m(new cn(0.18 * F, 0)), p(new Ht({ color: A }))), xt = v === "frag-waterfall" ? Mt : tt, Xt = new I(m(new Ae(0.76 * F, 0.022 * F, 10, 48)), xt), ie = new I(m(new Ae(0.95 * F, 0.015 * F, 10, 48)), v === "frag-workshop" ? tt : Mt);
    ie.rotation.x = v === "frag-astronaut" ? Math.PI * 0.25 : Math.PI * 0.44, v === "frag-workshop" && Xt.add(new I(m(Ao(0.76 * F, 14, 0.62 * F, 0.03)), tt));
    const Me = new fi(p(new Zn({ map: v === "frag-workshop" ? S : v === "frag-origin" ? G : P, transparent: !0, opacity: 0.42, depthWrite: !1, blending: 2 })));
    return Me.scale.set(2.2 * F, 2.2 * F, 1), V.add(yt, _t, Xt, ie, Me), { group: V, ringA: Xt, ringB: ie };
  };
  Re({ id: "origin", label: "The Origin", subtitle: "Identity & Ancient Tree", x: 0, y: 0, z: 0, radius: 22, color: "#3DE0A8" }, 18, 1.1);
  const zn = [];
  for (let v = 0; v < 8; v++) {
    const A = 15 - v * 1.92, F = Math.sin(v * 0.58) * 0.48;
    zn.push({ x: F, z: A });
    const V = new I(m(new ce(0.82 + v % 2 * 0.14, 0.96 + v % 2 * 0.14, 0.14, 14)), rt);
    V.scale.set(1.06 + v % 3 * 0.06, 1, 0.86 + (v + 1) % 3 * 0.07), V.rotation.y = v * 1.1 % Math.PI, V.position.set(F, 0.34, A), V.receiveShadow = t === "high", r.add(V), ht(F, 0.27, A, 1.05, 0.92, 0.48), (v === 1 || v === 4 || v === 6) && fe(F + (v === 4 ? -2.45 : 2.45), 0.28, A, v === 4);
  }
  [
    { x: -6.2, z: 12, h: 7.4, s: 1.2 },
    { x: 6.2, z: 11.2, h: 7.8, s: 2.5 },
    { x: -8.6, z: 6.4, h: 8.2, s: 3.1 },
    { x: 8.4, z: 5.8, h: 8, s: 4.4 },
    { x: -13.2, z: 10.6, h: 6.5, s: 5 },
    { x: 13.8, z: 8.4, h: 6.8, s: 6.2 }
  ].forEach((v) => {
    const A = b_(v.h, v.s, Wt, Vt, ee, m, t);
    A.position.set(v.x, 0.24, v.z), ht(v.x, 0.28, v.z, 2.2, 2.2, 0.56), r.add(A);
  });
  const Ke = S_(m, p);
  Ke.position.set(-3.15, 0.3, 11.4), Ke.rotation.set(0.14, 0.54, -0.04), r.add(Ke), ht(-3.15, 0.28, 11.4, 1.15, 0.55, 0.72);
  const ii = new Qe("#FFE6A3", 2.4, 9, 1.5);
  ii.position.set(-2.3, 1.65, 12.1), r.add(ii);
  const we = new Qe("#78DCE8", 1.2, 7, 1.5);
  we.position.set(-4.2, 1.4, 10.4), r.add(we);
  const _n = _(
    $n(512, 200, (v, A, F) => {
      v.clearRect(0, 0, A, F);
      const V = v.createLinearGradient(0, 0, 0, F);
      V.addColorStop(0, "rgba(10, 22, 28, 0.92)"), V.addColorStop(1, "rgba(5, 14, 18, 0.96)"), v.fillStyle = V, v.beginPath(), v.roundRect(10, 10, A - 20, F - 20, 10), v.fill(), v.strokeStyle = "rgba(120, 220, 232, 0.42)", v.lineWidth = 2, v.strokeRect(10, 10, A - 20, F - 20), v.strokeStyle = "rgba(255, 230, 163, 0.24)", v.lineWidth = 1, v.strokeRect(18, 18, A - 36, F - 36), v.fillStyle = "#E4F5FF", v.font = '500 22px "Space Grotesk", sans-serif', v.textAlign = "center", v.fillText("WELCOME TO THE WORLD", A / 2, 86), v.fillStyle = "#FFE6A3", v.font = '500 23px "Space Grotesk", sans-serif', v.fillText("BEHIND MY EYES", A / 2, 128);
    })
  ), Dn = new le();
  Dn.position.set(2.85, 0.3, 10.9), Dn.rotation.y = -0.34;
  const rn = new I(m(new zt(2.3, 0.9, 0.08)), D);
  rn.position.y = 1.48;
  const En = new I(m(new Te(2.22, 0.84)), p(new Ht({ map: _n, transparent: !0 })));
  En.position.set(0, 1.48, 0.05);
  const xn = new I(m(new ce(0.036, 0.045, 1.45, 8)), D);
  xn.position.set(-0.92, 0.72, 0);
  const Is = xn.clone();
  Is.position.x = 0.92, Dn.add(rn, En, xn, Is), ht(2.85, 0.28, 10.9, 1.25, 0.55, 0.55), r.add(Dn);
  const On = new le();
  On.position.set(0, 0.22, -2.5);
  const od = new Pn([
    new b(0, -0.55, 0),
    new b(0.38, 2.8, 0.24),
    new b(-0.28, 6.6, -0.18),
    new b(0.16, 9.4, 0.08)
  ]), Pl = new I(m(mi(od, 24, 1.85, 0.72, 16)), Wt);
  Pl.castShadow = t === "high", On.add(Pl), ht(0, 0.14, -2.5, 5.2, 5.2, 0.68), c.push({ x: 0, z: -2.5, radius: 1.85, minY: 0, maxY: 13 });
  for (let v = 0; v < 7; v++) {
    const A = v / 7 * Math.PI * 2, F = new Pn([
      new b(Math.cos(A) * 0.55, 1.85, Math.sin(A) * 0.55),
      new b(Math.cos(A) * 2.8, 0.52, Math.sin(A) * 2.8),
      new b(Math.cos(A) * 5.2, -0.32, Math.sin(A) * 5.2)
    ]);
    On.add(new I(m(mi(F, 12, 0.56, 0.09, 9)), Wt));
    const V = new Pn([
      new b(Math.cos(A) * 0.22, 6.8, Math.sin(A) * 0.22),
      new b(Math.cos(A) * 2.6, 8.9 + v % 2 * 0.8, Math.sin(A) * 2.6),
      new b(Math.cos(A) * 4.8, 10.6 + v % 3 * 0.5, Math.sin(A) * 4.8)
    ]);
    On.add(new I(m(mi(V, 12, 0.44, 0.08, 8)), Wt));
  }
  rd(On, 9.2, 8.8, 4.4, t === "low" ? 75 : t === "medium" ? 120 : 175, Vt, ee);
  for (let v = 0; v < 3; v++) {
    const A = new I(m(new Te(5.5 + v * 2, 24)), qt);
    A.position.set(-4 + v * 4.2, 8.5, -1.5 + v * 1.4), A.rotation.set(0.18, 0.35 - v * 0.25, -0.34), On.add(A);
  }
  const Wo = t === "low" ? 120 : t === "medium" ? 240 : 380, _r = new Float32Array(Wo * 3), xr = new Float32Array(Wo * 3), ad = [new dt("#FFE6A3"), new dt("#3DE0A8"), new dt("#E4F5FF")];
  for (let v = 0; v < Wo; v++) {
    const A = Math.random() * Math.PI * 2, F = 1.6 + Math.random() * 8.4;
    _r[v * 3] = Math.cos(A) * F, _r[v * 3 + 1] = 4.6 + Math.random() * 8.6, _r[v * 3 + 2] = Math.sin(A) * F;
    const V = ad[v % 3];
    xr[v * 3] = V.r, xr[v * 3 + 1] = V.g, xr[v * 3 + 2] = V.b;
  }
  const Xo = m(new ge());
  Xo.setAttribute("position", new Ce(_r, 3)), Xo.setAttribute("color", new Ce(xr, 3));
  const Dl = new jn(Xo, p(new Jn({ size: 0.24, map: S, vertexColors: !0, transparent: !0, opacity: 0.85, depthWrite: !1, blending: 2 })));
  On.add(Dl);
  const yi = new Qe("#3DE0A8", 2.9, 30, 1.4);
  yi.position.set(0, 6.2, 2.2), On.add(yi), r.add(On), h.push({ id: "origin-tree", label: "The Ancient Tree", prompt: "Commune with The Origin", x: 0, y: 1.8, z: 1.5, radius: 6.2, type: "origin-tree", active: !0 });
  const Gi = new b(7.4, 0.3, -9.8), Us = new le();
  Us.position.copy(Gi), Us.rotation.y = -0.32;
  const Ll = new I(m(new zt(2.5, 0.12, 0.65)), St);
  Ll.position.y = 0.52;
  const qo = new I(m(new zt(2.5, 0.62, 0.1)), St);
  qo.position.set(0, 0.92, -0.28), qo.rotation.x = -0.14, [-1.05, 1.05].forEach((v) => {
    const A = new I(m(new zt(0.12, 0.52, 0.56)), D);
    A.position.set(v, 0.26, 0), Us.add(A);
  }), Us.add(Ll, qo), ht(Gi.x, 0.26, Gi.z, 1.5, 0.65, 0.55), r.add(Us), h.push({ id: "origin-bench", label: "Overlook Bench", prompt: "Sit & overlook the universe", x: Gi.x, y: 0.9, z: Gi.z, radius: 3.8, type: "origin-bench", active: !0 });
  const Mi = new b(-12.2, 0.28, 7.6), yr = new le();
  yr.position.copy(Mi), yr.rotation.y = 1.08;
  const Fl = new I(m(new zt(3.8, 2.5, 3)), St);
  Fl.position.y = 1.25;
  const Yo = new I(m(new wn(3.1, 1.45, 4)), at);
  Yo.rotation.y = Math.PI / 4, Yo.position.y = 3.2;
  const Il = new I(m(new Te(0.9, 0.72)), p(new Ht({ color: "#FFE6A3" })));
  Il.position.set(0, 1.38, 1.52);
  const Ul = new Qe("#FFE6A3", 2.4, 11, 1.6);
  Ul.position.set(0, 1.6, 2.3), yr.add(Fl, Yo, Il, Ul), ht(Mi.x, 0.24, Mi.z, 2.6, 2.3, 0.62), r.add(yr), c.push({ x: Mi.x, z: Mi.z, radius: 2.1, minY: 0, maxY: 4.5 }), h.push({ id: "origin-cabin", label: "Abandoned Cabin", prompt: "Open Creator Journal & Timeline", x: Mi.x + 1.8, y: 1.5, z: Mi.z - 0.8, radius: 4.5, type: "origin-cabin", active: !0 });
  const $o = new I(m(new ln(3.2, 32)), Ct);
  $o.rotation.x = -Math.PI / 2, $o.position.set(6.4, 0.36, 2.6), r.add($o);
  const Vi = new le();
  Vi.position.set(-11.4, 2.6, -2), Vi.rotation.y = 0.85, Vi.add(new I(m(new Ae(2.15, 0.16, 14, 56)), D)), Vi.add(new I(m(new Ae(2.02, 0.045, 10, 56)), tt)), Vi.add(new I(m(new ln(1.98, 56)), nt)), ht(-10.4, 0.28, -1.6, 2, 1, 0.52), r.add(Vi), h.push({ id: "alt-mirror", label: "The Memory Window", prompt: "Peer into the other dusk", x: -10.4, y: 1.8, z: -1.6, radius: 4.6, type: "mirror", active: !0 }), Re({ id: "archive", label: "The Archive", subtitle: "Projects & Portals", x: -42, y: 3.5, z: -24, radius: 16.5, color: "#78DCE8" }, 15, 2.4), je("br-origin-archive", -19.2, 0.25, -8.8, -28.5, 3.7, -18.5, 4, 3.6);
  const Nl = s?.projects ?? [], ld = new Qu(), Bl = [];
  Nl.forEach((v, A) => {
    const F = Math.max(Nl.length - 1, 1), V = Math.PI * 0.14 + A / F * Math.PI * 0.72, j = -42 - Math.cos(V) * 10.6, yt = -24 - Math.sin(V) * 9.8;
    Bl.push({ x: j, z: yt });
    const _t = 6.08 + A % 2 * 0.22, xt = new le();
    xt.position.set(j, _t, yt), xt.lookAt(-38, _t, -18);
    const Xt = v.accent || "#78DCE8";
    xt.add(new I(m(new zt(5.12, 3.2, 0.16)), D)), xt.add(new I(m(new zt(5, 3.08, 0.18)), p(new Ht({ color: Xt, transparent: !0, opacity: 0.45 }))));
    const ie = p(new Ht({ color: "#101829" })), Me = v.desktopWebp || v.desktopFallback;
    Me && ld.load(Me.startsWith("http") ? Me : `${i}${Me}`, (Be) => {
      Be.colorSpace = Le, Be.anisotropy = 4, ie.map = Be, ie.color.set("#FFFFFF"), ie.needsUpdate = !0, u.push(Be);
    }, void 0, () => {
    });
    const We = new I(m(new Te(4.86, 2.94)), ie);
    We.position.z = 0.1, xt.add(We);
    const ze = _($n(512, 80, (Be, Vn, X) => {
      Be.fillStyle = "rgba(8,18,26,0.94)", Be.fillRect(0, 0, Vn, X), Be.strokeStyle = Xt, Be.lineWidth = 3, Be.strokeRect(2, 2, Vn - 4, X - 4), Be.fillStyle = "#E4F5FF", Be.font = '600 28px "Space Grotesk", sans-serif', Be.textAlign = "center", Be.fillText(v.title, Vn / 2, 50);
    }));
    ze.anisotropy = 8;
    const bi = new I(m(new Te(3.2, 0.52)), p(new Ht({ map: ze })));
    bi.position.set(0, -1.86, 0.14), xt.add(bi);
    const Ei = new I(m(new ce(0.26, 0.58, 1.5, 14)), at);
    Ei.position.set(0, -2.4, -0.2), xt.add(Ei);
    const Qi = new I(m(new zt(2.1, 0.14, 0.18)), D);
    Qi.position.set(0, -1.66, -0.14), xt.add(Qi), r.add(xt), ht(j, 3.85, yt, 2.2, 1.2, 0.6);
    const Ne = new I(m(new ln(3.2, 24)), p(new Ht({ map: E, color: Xt, transparent: !0, opacity: 0.2, depthWrite: !1, blending: 2 })));
    Ne.rotation.x = -Math.PI / 2, Ne.position.set(j, 3.9, yt), r.add(Ne), h.push({ id: `proj-${v.id}`, label: v.title, prompt: `Inspect ${v.title}`, x: j, y: 4.5, z: yt, radius: 4.8, type: "project", payload: { project: v }, active: !0 });
  }), Re({ id: "archive-spire", label: "Archive Spire", subtitle: "High Pedestal", x: -55.5, y: 7.4, z: -34, radius: 3.4, color: "#FFE6A3" }, 9, 4.1), je("br-archive-spire", -49.5, 3.8, -29.5, -53.8, 7.5, -32.8, 3, 2.4), Re({ id: "workshop", label: "The Workshop", subtitle: "Creative Laboratory", x: 40, y: 2.5, z: -22, radius: 16, color: "#3DE0A8" }, 15, 3.7), je("br-origin-workshop", 19.2, 0.25, -8.8, 27.5, 2.7, -17.5, 4, 3.6), [-4.5, 0, 4.5].forEach((v, A) => {
    const F = _(e_(A)), V = new I(m(new zt(3.85, 2.4, 0.1)), D);
    V.position.set(40 + v, 5.2 + (A === 1 ? 0.25 : 0), -25.6 + Math.abs(v) * 0.25), V.rotation.y = -v * 0.09;
    const j = new I(m(new Te(3.68, 2.24)), p(new Ht({ map: F })));
    j.position.z = 0.06, V.add(j), r.add(V);
  });
  const zl = new I(m(new zt(6.6, 0.16, 2.5)), p(new xs({ color: "#1B3440", roughness: 0.16, metalness: 0.58, transparent: !0, opacity: 0.88 })));
  zl.position.set(40, 3.7, -21.8), r.add(zl), [-2.35, 2.35].forEach((v) => {
    const A = new I(m(new zt(0.18, 1.15, 1.55)), D);
    A.position.set(40 + v, 3.1, -21.8), r.add(A);
    const F = new I(m(new zt(0.32, 0.1, 1.9)), at);
    F.position.set(40 + v, 2.56, -21.8), r.add(F);
  });
  const Ol = new I(m(new zt(4.6, 0.1, 0.12)), tt);
  Ol.position.set(40, 2.95, -21.8), r.add(Ol), ht(40, 2.84, -21.8, 3.3, 1.4, 0.62), [-4.5, 0, 4.5].forEach((v) => {
    const A = new I(m(new ce(0.03, 0.08, 1.85, 8)), p(new Ht({ color: "#3DE0A8", transparent: !0, opacity: 0.24, depthWrite: !1 })));
    A.position.set(40 + v, 4.55, -25.4 + Math.abs(v) * 0.25), r.add(A);
  });
  const kl = _($n(512, 192, (v, A, F) => {
    v.fillStyle = "#0D1724", v.fillRect(0, 0, A, F);
    for (let V = 0; V < 5; V++) for (let j = 0; j < 14; j++)
      v.fillStyle = (V + j) % 7 === 0 ? "#3DE0A8" : (V + j) % 5 === 0 ? "#FFE6A3" : "#263848", v.fillRect(20 + j * 34, 22 + V * 30, 26, 22);
  })), Gl = new I(m(new zt(4.6, 0.12, 1.75)), p(new te({ map: kl, emissive: "#183C42", emissiveMap: kl, emissiveIntensity: 0.55, roughness: 0.42 })));
  Gl.position.set(40, 3.85, -21.8), r.add(Gl);
  const Vl = (s?.techStack ?? [
    { id: "react", name: "React", role: "UI" },
    { id: "ts", name: "TS", role: "Types" },
    { id: "css", name: "CSS3", role: "Motion" },
    { id: "js", name: "JS", role: "Core" },
    { id: "vite", name: "Vite", role: "Build" },
    { id: "git", name: "Git", role: "Ship" }
  ]).slice(0, 6);
  Vl.forEach((v, A) => {
    const F = (A - (Vl.length - 1) * 0.5) * 2.15, V = _($n(220, 72, (Xt, ie, Me) => {
      Xt.fillStyle = "rgba(8, 20, 30, 0.9)", Xt.beginPath(), Xt.roundRect(4, 4, ie - 8, Me - 8, 12), Xt.fill(), Xt.strokeStyle = A % 2 ? "rgba(255,230,163,0.58)" : "rgba(61,224,168,0.58)", Xt.lineWidth = 2.5, Xt.stroke(), Xt.fillStyle = "#E4F5FF", Xt.font = '600 24px "Space Grotesk", sans-serif', Xt.textAlign = "center", Xt.fillText(v.name, ie / 2, 44);
    })), j = 7.2, yt = -25.7, _t = new I(m(new Te(1.78, 0.58)), p(new Ht({ map: V, transparent: !0, side: 2 })));
    _t.position.set(40 + F, j, yt), r.add(_t);
    const xt = new I(
      m(new ce(0.012, 0.042, j - 6.45, 6)),
      p(new Ht({ color: A % 2 ? "#FFE6A3" : "#3DE0A8", transparent: !0, opacity: 0.22, depthWrite: !1 }))
    );
    xt.position.set(40 + F, 6.45 + (j - 6.45) * 0.5, yt), r.add(xt);
  }), h.push({ id: "workshop-console", label: "The Workshop", prompt: "Build Your Dream Website", x: 40, y: 3.4, z: -21.8, radius: 5.5, type: "workshop-builder", active: !0 });
  const Mr = new le();
  Mr.position.set(34.6, 2.8, -23.4), Mr.add(new I(m(new ce(0.42, 0.55, 0.9, 10)), D));
  const wr = new I(m(new zt(0.24, 2.6, 0.24)), tt);
  wr.position.set(0, 1.55, 0), wr.rotation.z = -0.35;
  const Sr = new I(m(new zt(0.18, 2.1, 0.18)), Mt);
  Sr.position.set(0.9, 2.85, 0), Sr.rotation.z = 0.72, Mr.add(wr, Sr), r.add(Mr);
  const Hi = new le();
  Hi.position.set(36.2, 4.9, -18.2), Hi.rotation.y = 0.4, Hi.add(new I(m(new zt(1.72, 1.04, 0.08)), D));
  const Hl = new I(m(new Te(1.58, 0.9)), p(new Ht({ map: _e, color: "#63FF28", transparent: !0, opacity: 0.95 })));
  Hl.position.z = 0.05, Hi.add(Hl), r.add(Hi), h.push({ id: "workshop-mini-eye", label: "Miniature Homepage", prompt: "Look into the tiny eye (Loop)", x: 36.2, y: 4.5, z: -18.2, radius: 4.2, type: "workshop-mini-eye", active: !0 });
  const br = new I(m(new zt(0.95, 0.78, 0.7)), at);
  br.position.set(44.8, 3.2, -18.8), br.rotation.y = -0.65;
  const Wl = new I(m(new Te(0.72, 0.46)), p(new Ht({ color: "#3DE0A8" })));
  Wl.position.set(0, 0.08, 0.36), br.add(Wl), r.add(br), h.push({ id: "abandoned-pc", label: "Old CRT Terminal", prompt: "Inspect abandoned note", x: 44.8, y: 3.3, z: -18.8, radius: 3.8, type: "abandoned-pc", active: !0 });
  const yn = new le();
  yn.position.set(56.5, 7.55, -26.5), yn.rotation.y = -0.9;
  const cd = _($n(512, 512, (v, A, F) => {
    const V = A / 2, j = F / 2, yt = v.createRadialGradient(V, j, 40, V, j, 244);
    yt.addColorStop(0, "#0C1826"), yt.addColorStop(1, "#060D16"), v.fillStyle = yt, v.beginPath(), v.arc(V, j, 242, 0, Math.PI * 2), v.fill(), v.strokeStyle = "rgba(235,211,149,0.52)", v.lineWidth = 3, v.beginPath(), v.arc(V, j, 212, 0, Math.PI * 2), v.stroke(), v.beginPath(), v.arc(V, j, 148, 0, Math.PI * 2), v.stroke();
    for (let _t = 0; _t < 60; _t++) {
      const xt = _t / 60 * Math.PI * 2, Xt = _t % 5 === 0 ? 196 : 204;
      v.strokeStyle = _t % 5 === 0 ? "#FFE6A3" : "rgba(228,245,255,0.45)", v.lineWidth = _t % 5 === 0 ? 3.5 : 1.5, v.beginPath(), v.moveTo(V + Math.cos(xt) * Xt, j + Math.sin(xt) * Xt), v.lineTo(V + Math.cos(xt) * 212, j + Math.sin(xt) * 212), v.stroke();
    }
    v.fillStyle = "#E4F5FF", v.font = "700 30px Georgia, serif", v.textAlign = "center", v.textBaseline = "middle", ["XII", "XI", "X", "IX", "VIII", "VII", "VI", "V", "IV", "III", "II", "I"].forEach((_t, xt) => {
      const Xt = xt / 12 * Math.PI * 2 - Math.PI / 2;
      v.fillText(_t, V + Math.cos(Xt) * 173, j + Math.sin(Xt) * 173);
    });
  }));
  yn.add(new I(m(new ln(2.38, 48)), p(new Ht({ map: cd, side: 2 })))), yn.add(new I(m(new Ae(2.44, 0.14, 14, 56)), tt)), yn.add(new I(m(new Ae(2.6, 0.06, 10, 56)), D));
  const Xl = new I(m(new Ae(2.92, 0.032, 8, 56)), Mt);
  yn.add(Xl);
  const hd = p(new te({ color: "#C48A5A", emissive: "#3D2714", emissiveIntensity: 0.22, roughness: 0.28, metalness: 0.9 })), Zo = new I(m(Ao(0.72, 16, 0.34, 0.06)), tt);
  Zo.position.set(-0.56, -0.34, 0.05);
  const jo = new I(m(Ao(0.5, 12, 0.22, 0.06)), hd);
  jo.position.set(0.52, 0.42, 0.05);
  const Ko = new I(m(Ao(0.36, 10, 0.14, 0.06)), tt);
  Ko.position.set(0.68, -0.44, 0.05), yn.add(Zo, jo, Ko);
  const Er = new I(m(new zt(0.085, 1.56, 0.05)), p(new Ht({ color: "#FFE6A3" })));
  Er.geometry.translate(0, 0.68, 0), Er.position.z = 0.12;
  const Tr = new I(m(new zt(0.115, 1.04, 0.05)), Mt);
  Tr.geometry.translate(0, 0.44, 0), Tr.position.z = 0.16;
  const Ar = new I(m(new zt(0.032, 1.82, 0.03)), p(new Ht({ color: "#FFBE6B" })));
  Ar.geometry.translate(0, 0.72, 0), Ar.position.z = 0.19, yn.add(Er, Tr, Ar), yn.add(new I(m(new ce(0.11, 0.11, 0.24, 14)).rotateX(Math.PI / 2), tt));
  const ql = new I(m(new ln(2.38, 48)), p(new xs({ color: "#D2EEFF", roughness: 0.08, metalness: 0.1, transparent: !0, opacity: 0.1, clearcoat: 1 })));
  ql.position.z = 0.22, yn.add(ql);
  const Yl = new Qe("#FFE6A3", 2.1, 15, 1.5);
  Yl.position.set(0, 0, 2.2), yn.add(Yl), r.add(yn), h.push({ id: "backwards-clock", label: "Chrono-Reverse Dial", prompt: "Observe the backwards clock", x: 56.5, y: 5, z: -26.5, radius: 7.4, type: "clock", active: !0 }), Re({ id: "workshop-spire", label: "Clock Spire", subtitle: "Floating Shard", x: 56.5, y: 4, z: -26.5, radius: 3.8, color: "#FFE6A3" }, 8, 5.2), kt("br-workshop-spire", 49.4, 2.86, -24.1, 52.85, 4.46, -25.45, 2.8, !0);
  const Jo = new I(m(new zt(3.2, 0.45, 1.2)), at);
  Jo.position.set(53.05, 4.35, -25.5), Jo.rotation.y = -0.35, r.add(Jo), Re({ id: "wishing-well", label: "The Wishing Well", subtitle: "Send a Message to the Sky", x: 0, y: 1.5, z: -56, radius: 14, color: "#FFE6A3" }, 14, 6.3), je("br-origin-well", 0, 0.25, -20.8, 0, 1.7, -43, 5, 3.6);
  const si = new le();
  si.position.set(0, 1.85, -56);
  const $l = new I(m(new ce(2.55, 2.75, 1.55, 24)), at);
  $l.position.y = 0.78;
  const ud = m(new zt(0.68, 0.38, 0.42)), Qo = new hl(ud, at, 48), Cr = new Ue();
  let dd = 0;
  for (let v = 0; v < 2; v++)
    for (let F = 0; F < 24; F++) {
      const V = F / 24 * Math.PI * 2 + v * (Math.PI / 24);
      Cr.position.set(Math.cos(V) * 2.74, 0.3 + v * 0.44, Math.sin(V) * 2.74), Cr.rotation.set(0, -V + Math.PI / 2, 0), Cr.updateMatrix(), Qo.setMatrixAt(dd++, Cr.matrix);
    }
  Qo.instanceMatrix.needsUpdate = !0;
  const ta = new I(m(new Ae(2.68, 0.28, 12, 36)), rt);
  ta.rotation.x = Math.PI / 2, ta.position.y = 1.58;
  const ea = new I(m(new ln(2.5, 32)), Ct);
  ea.rotation.x = -Math.PI / 2, ea.position.y = 1.48;
  const na = new I(m(new ce(0.08, 0.08, 5.2, 8)), St);
  na.rotation.z = Math.PI / 2, na.position.y = 4.55;
  const Zl = new I(m(new ce(0.025, 0.025, 2, 6)), tt);
  Zl.position.y = 3.55;
  const jl = new I(m(new ce(0.32, 0.24, 0.48, 10)), St);
  jl.position.y = 2.4;
  const Kl = new I(m(new ce(0.015, 0.015, 0.65, 6)), D);
  Kl.position.set(0, 4.18, 0.9);
  const Jl = new I(m(new cn(0.18, 0)), p(new Ht({ color: "#FFE6A3" })));
  Jl.position.set(0, 3.82, 0.9);
  const Ql = new I(m(new wn(0.24, 0.16, 6)), D);
  Ql.position.set(0, 3.98, 0.9), si.add($l, Qo, ta, ea, na, Zl, jl, Kl, Jl, Ql), [-2.5, 2.5].forEach((v) => {
    const A = new I(m(new zt(0.36, 3.7, 0.36)), St);
    A.position.set(v, 3.25, 0), si.add(A);
    const F = new I(m(new zt(0.18, 1.1, 0.18)), St);
    F.position.set(v * 0.85, 4.25, 0), F.rotation.z = v > 0 ? 0.68 : -0.68, si.add(F);
  });
  const tc = new I(m(new wn(4.05, 1.85, 6)), St);
  tc.position.y = 5.45;
  const Rr = new I(m(new Ae(3.88, 0.07, 6, 6)), tt);
  Rr.rotation.x = Math.PI / 2, Rr.rotation.z = Math.PI / 6, Rr.position.y = 4.58, si.add(tc, Rr);
  const ec = new Qe("#78DCE8", 2.8, 18, 1.4);
  ec.position.y = 2.4, si.add(ec);
  const nc = new Qe("#FFE6A3", 3.4, 22, 1.3);
  nc.position.set(0, 3.7, 1.2), si.add(nc), ht(0, 1.84, -56, 4.2, 4.2, 0.68), r.add(si);
  const fd = _($n(128, 128, (v, A, F) => {
    const V = v.createLinearGradient(0, F, 0, 0);
    V.addColorStop(0, "#FFAE42"), V.addColorStop(0.35, "#FFE08A"), V.addColorStop(1, "#FFF4CE"), v.fillStyle = V, v.fillRect(0, 0, A, F), v.strokeStyle = "rgba(130, 72, 24, 0.28)", v.lineWidth = 3;
    for (let j = 22; j < F; j += 22)
      v.beginPath(), v.moveTo(0, j), v.lineTo(A, j), v.stroke();
  })), ic = [];
  for (let v = 0; v < 22; v++) {
    const A = new I(m(new ce(0.17, 0.12, 0.3, 12)), p(new Ht({ map: fd, transparent: !0, opacity: 0.9 }))), F = v / 22 * Math.PI * 2, V = 5.6 + v % 4 * 3.2, j = Math.cos(F) * V, yt = -56 + Math.sin(F) * V;
    A.position.set(j, 3.8 + v % 6 * 2.4, yt), r.add(A), ic.push({ mesh: A, baseX: j, baseZ: yt, offset: v * 1.15, speed: 0.42 + Math.random() * 0.45 });
  }
  const sc = [];
  for (let v = 0; v < 7; v++) {
    const A = v / 7 * Math.PI * 2 + 0.3, F = new I(m(new ln(0.55 + v % 2 * 0.2, 14, 0.25, Math.PI * 1.85)), p(new te({ color: "#1F5C4A", emissive: "#113A2F", emissiveIntensity: 0.45, roughness: 0.72 })));
    F.rotation.x = -Math.PI / 2, F.position.set(Math.cos(A) * 5.2, 1.86, -56 + Math.sin(A) * 5.2), r.add(F);
  }
  const ia = new I(m(new El(2.8, 7.6, 48)), Ct);
  ia.rotation.x = -Math.PI / 2, ia.position.set(0, 1.84, -56), r.add(ia);
  for (let v = 0; v < 5; v++) {
    const A = new I(m(new pi(0.1, 0.34, 4, 8)).rotateX(Math.PI / 2), p(new Ht({ color: v % 2 ? "#FFE6A3" : "#78DCE8" })));
    r.add(A), sc.push({ mesh: A, ang: v / 5 * Math.PI * 2, rad: 4.3 + v % 3 * 0.9, spd: 0.32 + v % 2 * 0.14 });
  }
  c.push({ x: 0, z: -56, radius: 2.9, minY: 1, maxY: 6 }), h.push({ id: "wishing-well", label: "The Wishing Well", prompt: "Leave a wish (Star Lantern)", x: 0, y: 2.8, z: -56, radius: 5.5, type: "wishing-well", active: !0 }), Re({ id: "waterfall-ledge", label: "Misty Waterfall", subtitle: "Something Hides Behind It", x: -24, y: 2, z: -48, radius: 9.2, color: "#78DCE8" }, 12, 7.8), je("br-origin-wf", -14.5, 0.3, -17.5, -21, 2.2, -40.5, 6, 3);
  const sa = new I(m(new Ae(5.1, 1.35, 18, 36, Math.PI)), Lt);
  sa.position.set(-24, 2.1, -52.2), sa.scale.set(1.12, 1.08, 1.65), r.add(sa), [-30.2, -17.8].forEach((v, A) => {
    const F = new I(m(rl(2.6, 5.2 + A * 2.1, 3)), Lt);
    F.scale.set(1.15, 1.35, 1.4), F.position.set(v, 3.6, -52.2), r.add(F);
  }), [-27.2, -24, -20.8].forEach((v, A) => {
    const F = new I(m(rl(2.1 + (A === 1 ? 0.5 : 0), 8.2 + A * 2.3, 3)), Lt);
    F.scale.set(1.25, 0.58, 1.05), F.position.set(v, 7.6 + (A === 1 ? 0.35 : 0), -52.4), r.add(F);
  });
  const rc = t === "low" ? 60 : 120, Pr = new Float32Array(rc * 3);
  for (let v = 0; v < rc; v++)
    Pr[v * 3] = -24 + (Math.random() - 0.5) * 9, Pr[v * 3 + 1] = 2.2 + Math.random() * 5.2, Pr[v * 3 + 2] = -49.5 + (Math.random() - 0.5) * 1.6;
  const oc = m(new ge());
  oc.setAttribute("position", new Ce(Pr, 3)), r.add(new jn(oc, p(new Jn({ size: 0.28, map: P, color: "#E4F5FF", transparent: !0, opacity: 0.55, depthWrite: !1, blending: 2 }))));
  const ac = new I(m(new Te(9.6, 16.5, 8, 16)), gt);
  ac.position.set(-24, -0.8, -50.1);
  const ra = new I(m(new Te(7.2, 8.2, 6, 12)), gt);
  ra.position.set(-24, 3.6, -49.7), ra.rotation.y = 0.04;
  for (let v = 0; v < 4; v++) {
    const A = new fi(p(new Zn({ map: P, transparent: !0, opacity: 0.36, depthWrite: !1, blending: 2 })));
    A.position.set(-26.8 + v * 1.85, 2.6 + v % 2 * 0.45, -49.4), A.scale.set(5.4, 3.4, 1), r.add(A);
  }
  const oa = new I(m(new ln(5.6, 40)), Ct);
  oa.rotation.x = -Math.PI / 2, oa.position.set(-24, 2.38, -46.8), r.add(ac, ra, oa), Re({ id: "hidden-grotto", label: "Hidden Grotto", subtitle: "Behind the Waterfall", x: -24, y: 2.1, z: -57.5, radius: 5.8, color: "#FFE6A3" }, 10, 8.5, Lt), kt("wf-pass", -24, 2.2, -48.5, -24, 2.3, -53.8, 4.6, !0, "#253642");
  const lc = new Qe("#3DE0A8", 5.2, 24, 1.25);
  lc.position.set(-24, 4.9, -56.2), r.add(lc);
  const cc = new Qe("#78DCE8", 2.6, 16, 1.3);
  cc.position.set(-27.2, 4.2, -57.2), r.add(cc);
  const hc = new Qe("#3DE0A8", 2.4, 16, 1.3);
  hc.position.set(-20.8, 4.2, -57.2), r.add(hc);
  const aa = new I(
    m(new Oe(6.6, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56)),
    p(new te({ color: "#335B6A", emissive: "#143C4A", emissiveIntensity: 0.78, map: M.map, normalMap: M.normalMap, roughness: 0.62, side: 1 }))
  );
  aa.position.set(-24, 2, -57.5), aa.rotation.y = Math.PI * 0.5;
  for (let v = 0; v < 7; v++) {
    const A = v / 7 * Math.PI * 2, F = 3.1, V = 2 + Math.sqrt(Math.max(0.5, 6.6 * 6.6 - F * F)), j = 0.95 + v % 3 * 0.35, yt = new I(m(new wn(0.28 + v % 2 * 0.12, j, 8)), Lt);
    yt.rotation.x = Math.PI, yt.position.set(-24 + Math.cos(A) * F, V - j * 0.42, -57.5 + Math.sin(A) * F), r.add(yt);
  }
  r.add(aa);
  const uc = new I(m(new ce(0.85, 1.15, 0.55, 16)), at);
  uc.position.set(-24, 2.58, -57.5), r.add(uc), [
    { x: -26.4, z: -56.4, h: 0.65, r: 0.28, c: "#3DE0A8", tilt: 0.14 },
    { x: -26, z: -56.7, h: 0.38, r: 0.16, c: "#78DCE8", tilt: -0.18 },
    { x: -21.6, z: -56.6, h: 0.58, r: 0.24, c: "#78DCE8", tilt: -0.12 },
    { x: -22.1, z: -56.9, h: 0.34, r: 0.14, c: "#3DE0A8", tilt: 0.22 }
  ].forEach((v) => {
    const A = new Pn([
      new b(0, 0, 0),
      new b(Math.sin(v.tilt) * v.h * 0.4, v.h * 0.5, 0),
      new b(Math.sin(v.tilt) * v.h * 0.85, v.h, 0)
    ]), F = new le();
    F.position.set(v.x, 2.32, v.z), F.add(new I(m(mi(A, 6, v.r * 0.22, v.r * 0.12, 7)), p(new te({ color: "#B4CFD8", roughness: 0.7 }))));
    const V = new I(m(new wn(v.r, v.r * 0.58, 12, 1, !0)), p(new te({ color: v.c, emissive: v.c, emissiveIntensity: 0.55, roughness: 0.4, side: 2 })));
    V.position.set(Math.sin(v.tilt) * v.h * 0.85, v.h + v.r * 0.18, 0), V.rotation.z = -v.tilt * 0.6;
    const j = new I(m(new ln(v.r * 0.94, 12)), p(new Ht({ color: "#E4F5FF", transparent: !0, opacity: 0.5 })));
    j.rotation.x = Math.PI / 2, j.position.set(V.position.x, v.h + 0.04, 0), F.add(V, j), r.add(F), ht(v.x, 2.28, v.z, v.r * 1.4, v.r * 1.4, 0.5);
  }), Re({ id: "unknown", label: "The Unknown", subtitle: "Sanctuary Behind the Mist", x: 0, y: 9.5, z: -108, radius: 17, color: "#78DCE8" }, 20, 9.2), je("br-well-unknown", 0, 1.85, -69.5, 0, 9.7, -92.5, 8, 3.8);
  const Dr = [];
  for (let v = 0; v < 6; v++) {
    const A = v / 6, F = (v + 0.85) / 6;
    Dr.push({ ...kt(`quantum-${v}`, -46 + 12 * A, 4 + 5.7 * A, -38 - 58 * A, -46 + 12 * F, 4 + 5.7 * F, -38 - 58 * F, 3, !1, "#2E4354"), visibleAlpha: 0 });
  }
  const Tn = new le();
  Tn.position.set(0, 9.8, -108.5);
  const dc = new I(m(new zt(11.8, 0.32, 5.2)), at);
  dc.position.set(0, 0.16, 1.1);
  const fc = new I(m(new zt(10.6, 0.32, 4)), rt);
  fc.position.set(0, 0.48, 0.6);
  const la = new I(m(new zt(1.65, 8.6, 1.65)), at);
  la.position.set(-3.55, 4.5, 0);
  const pc = la.clone();
  pc.position.x = 3.55;
  const ca = new I(m(new zt(0.42, 8, 1.95)), D);
  ca.position.set(-3.55, 4.5, 0.08);
  const mc = ca.clone();
  mc.position.x = 3.55;
  const gc = new I(m(new zt(10.2, 1.65, 2)), at);
  gc.position.set(0, 8.65, 0);
  const vc = new I(m(new zt(11, 0.32, 2.55)), D);
  vc.position.set(0, 9.55, 0.05);
  const _c = new I(m(new zt(9.8, 0.12, 2.1)), tt);
  _c.position.set(0, 7.82, 0.05);
  const ha = new I(m(new zt(0.1, 7.6, 0.1)), Mt);
  ha.position.set(-2.74, 4.2, 0.88);
  const xc = ha.clone();
  xc.position.x = 2.74;
  const Lr = new I(m(new zt(0.24, 7.4, 0.55)), tt);
  Lr.position.set(0, 4.1, 0.12), Tn.add(dc, fc, la, pc, ca, mc, gc, vc, _c, ha, xc, Lr), [-5.6, 5.6].forEach((v) => fe(v, 9.8, -105.8, !0));
  const yc = p(new te({ color: "#1B2C3E", emissive: "#0E2034", emissiveIntensity: 0.35, roughness: 0.5, metalness: 0.54 })), Wi = new I(m(new zt(2.78, 7.6, 0.52)), yc);
  Wi.position.set(-1.39, 4.1, 0);
  const Xi = new I(m(new zt(2.78, 7.6, 0.52)), yc);
  Xi.position.set(1.39, 4.1, 0), Tn.add(Wi, Xi);
  const ua = [];
  for (let v = 0; v < 5; v++) {
    const A = (v - 2) * 1.48, F = new I(m(new Ae(0.36, 0.05, 8, 24)), tt);
    F.position.set(A, 8.65, 1.02), Tn.add(F);
    const V = e.length > v, j = new I(
      m(new cn(0.28, 1)),
      p(new te({
        color: V ? "#3DE0A8" : "#0A1014",
        emissive: V ? "#3DE0A8" : "#000000",
        emissiveIntensity: V ? 2 : 0,
        roughness: V ? 0.16 : 0.9,
        metalness: V ? 0.2 : 0.04
      }))
    );
    j.position.set(A, 8.65, 1.06), Tn.add(j), ua.push(j);
  }
  const Ns = new Qe("#78DCE8", n ? 4.2 : 2.6, 32, 1.3);
  Ns.position.set(0, 4.8, 4.2), Tn.add(Ns);
  const Mc = [], wc = [], Sc = [];
  [-7.2, 7.2].forEach((v, A) => {
    const F = new le();
    F.position.set(v, 0.2, 1.2), F.rotation.y = A === 0 ? 0.34 : -0.34;
    const V = new I(m(new zt(2.6, 2.2, 2.2)), at);
    V.position.y = 1.1;
    const j = new I(m(new zt(1.9, 3.6, 1.5)), at);
    j.position.y = 4;
    const yt = new I(m(new Oe(0.95, 16, 12)), at);
    yt.scale.set(0.86, 1.18, 0.92), yt.position.y = 6.7;
    const _t = p(new Ht({ color: e.length >= 4 ? "#3DE0A8" : "#0A1014" }));
    Mc.push(_t), [-0.3, 0.3].forEach((We) => {
      const ze = new I(m(new Oe(0.14, 10, 8)), _t);
      ze.scale.set(1.2, 0.45, 0.5), ze.position.set(We, 6.78, 0.8), F.add(ze);
    }), F.add(V, j, yt), Tn.add(F);
    const xt = new I(m(new cn(0.45, 0)), p(new Ht({ color: "#78DCE8", transparent: !0, opacity: e.length >= 1 ? 0.9 : 0.14 })));
    xt.position.set(v * 0.65, 3.2, 4.2), Tn.add(xt), wc.push(xt);
    const Xt = new I(m(new zt(1, 2.6, 1)), at), ie = new b(v * 1.25, 1.4, -2.6), Me = new b(v * 1.45, 4.8 + A * 1.2, -4.4);
    Xt.position.copy(e.length >= 2 ? ie : Me), Xt.rotation.z = e.length >= 2 ? 0 : A === 0 ? 0.42 : -0.36, Tn.add(Xt), Sc.push({ mesh: Xt, basePos: Me, alignedPos: ie });
  });
  for (let v = 0; v < 4; v++) {
    const A = new fi(p(new Zn({ map: At, color: "#78DCE8", transparent: !0, opacity: 0.34, depthWrite: !1 })));
    A.position.set((v - 1.5) * 4.2, 1.3, 2.5 + v % 2 * 1.2), A.scale.set(10, 4, 1), Tn.add(A);
  }
  r.add(Tn);
  const bc = { x: 0, z: -108.5, radius: 3.1, minY: 9, maxY: 19 };
  n ? Lr.visible = !1 : c.push(bc), h.push({ id: "unknown-door", label: "The Locked Iris Gate", prompt: "Inspect the 5-Socket Seal", x: 0, y: 11.2, z: -106.5, radius: 5.5, type: "unknown-door", active: !n });
  const Ln = new le();
  Ln.position.set(0, 9.8, -118);
  const Ec = new I(m(new ce(5.2, 5.6, 0.45, 40)), at);
  Ec.position.y = 0.22;
  const Tc = new I(m(new ce(3.8, 4.2, 0.45, 40)), rt);
  Tc.position.y = 0.65;
  const qi = 4.55;
  [-2.62, 2.62].forEach((v) => {
    const A = new I(m(new zt(0.28, 3.8, 0.38)), D);
    A.position.set(v, 2.75, 0);
    const F = new I(m(new zt(0.1, 3.4, 0.42)), tt);
    F.position.set(v, 2.75, 0);
    const V = new I(m(new ce(0.32, 0.44, 0.36, 10)), tt);
    V.position.set(v, 1, 0);
    const j = new I(m(new ce(0.24, 0.24, 0.32, 12)).rotateZ(Math.PI / 2), tt);
    j.position.set(v * 0.94, qi, 0), Ln.add(A, F, V, j);
  });
  const Ac = new I(m(new ln(2.15, 64)), re);
  Ac.position.y = qi;
  const da = new I(m(new Ae(2.18, 0.075, 12, 64)), tt);
  da.position.y = qi;
  const Fr = new I(m(new Ae(2.44, 0.048, 12, 64)), Mt);
  Fr.position.y = qi, Fr.rotation.x = Math.PI * 0.42;
  const Ir = new I(m(new Ae(2.7, 0.036, 10, 64)), tt);
  Ir.position.y = qi, Ir.rotation.y = Math.PI * 0.35;
  const Cc = new Qe("#3DE0A8", 2.8, 24, 1.4);
  Cc.position.y = qi;
  const Rc = new Qe("#3DE0A8", 2.8, 14, 1.3);
  Rc.position.set(0, 2.1, 0.4), Ln.add(Rc);
  for (let v = 0; v < 4; v++) {
    const A = v * (Math.PI * 0.5) + Math.PI * 0.25, F = Math.cos(A) * 5.9, V = Math.sin(A) * 5.9, j = 2.6 + v % 2 * 0.8, yt = new I(m(new zt(0.55, j, 0.55)), at);
    yt.position.set(F, j * 0.5, V);
    const _t = new I(m(new zt(0.72, 0.14, 0.72)), tt);
    _t.position.set(F, j + 0.07, V);
    const xt = new I(m(new ce(0.035, 0.06, 0.36, 8)), tt);
    xt.position.set(F, j + 0.3, V);
    const Xt = new I(m(new cn(0.18, 0)), p(new te({ color: v % 2 ? "#FFE6A3" : "#3DE0A8", emissive: v % 2 ? "#FFE6A3" : "#3DE0A8", emissiveIntensity: 0.95, roughness: 0.12 })));
    Xt.scale.set(0.75, 1.35, 0.75), Xt.position.set(F, j + 0.56, V);
    const ie = new I(m(new zt(0.08, 0.03, 1.15)), Mt);
    ie.position.set(Math.cos(A) * 4.32, 0.46, Math.sin(A) * 4.32), ie.rotation.y = -A + Math.PI / 2, Ln.add(yt, _t, xt, Xt, ie);
  }
  Ln.add(Ec, Tc, Ac, da, Fr, Ir, Cc), Ln.visible = n, r.add(Ln), h.push({ id: "sanctuary-core", label: "Heart of the Iris", prompt: "Awaken the Universe (Secret Ending)", x: 0, y: 11.4, z: -115.5, radius: 5.5, type: "sanctuary-core", active: n }), Re({ id: "astronaut-ledge", label: "Outer Drift Ledge", subtitle: "Quiet Orbit", x: 46, y: 4.5, z: -2, radius: 5.4, color: "#78DCE8" }, 10, 10.4, pt), je("br-workshop-astro", 42.5, 2.7, -9.5, 45.2, 4.7, -3.5, 3, 2.4);
  const kn = new le();
  kn.position.set(46.2, 7.6, -2);
  const Bs = p(new te({ color: "#DAE4EE", roughness: 0.62, metalness: 0.14 })), Ur = p(new te({ color: "#394654", roughness: 0.55, metalness: 0.45 })), pd = new I(m(new ce(0.46, 0.42, 1.05, 16)), Bs), Pc = new I(m(new zt(0.56, 0.42, 0.16)), D);
  Pc.position.set(0, 0.16, 0.42), ["#3DE0A8", "#FFE6A3", "#78DCE8"].forEach((v, A) => {
    const F = new I(m(new zt(0.08, 0.08, 0.04)), p(new Ht({ color: v })));
    F.position.set((A - 1) * 0.14, 0.22, 0.52), kn.add(F);
  });
  const Dc = new I(m(new Oe(0.48, 24, 20)), Bs);
  Dc.position.y = 0.96;
  const fa = new I(m(new Ae(0.43, 0.06, 10, 24)), tt);
  fa.rotation.x = Math.PI / 2, fa.position.y = 0.56;
  const pa = new I(m(new Oe(0.39, 24, 18)), p(new xs({ color: "#0A2230", roughness: 0.04, metalness: 0.96, clearcoat: 1, envMapIntensity: 2.2 })));
  pa.position.set(0, 0.98, 0.24), pa.scale.set(0.95, 0.78, 0.76);
  const Lc = new I(m(new zt(0.76, 0.96, 0.46)), Bs);
  Lc.position.set(0, 0.1, -0.52);
  const Fc = new I(m(new zt(0.62, 0.36, 0.5)), D);
  Fc.position.set(0, 0.28, -0.54);
  const Ic = new I(m(new ce(0.015, 0.015, 0.92, 6)), D);
  Ic.position.set(-0.28, 0.98, -0.52);
  const Uc = new I(m(new Oe(0.07, 8, 8)), p(new Ht({ color: "#FFE6A3" })));
  Uc.position.set(-0.28, 1.44, -0.52), [-1, 1].forEach((v) => {
    const A = new I(m(new Oe(0.19, 14, 12)), Ur);
    A.position.set(v * 0.52, 0.38, 0);
    const F = new I(m(new pi(0.115, 0.44, 6, 10)), Bs);
    F.position.set(v * 0.65, 0.14, 0.14), F.rotation.set(0.3, 0, v * -0.34);
    const V = new I(m(new Ae(0.11, 0.025, 8, 14)), tt);
    V.position.set(v * 0.74, -0.06, 0.22), V.rotation.x = Math.PI / 2;
    const j = new I(m(new Oe(0.12, 12, 10)), Ur);
    j.position.set(v * 0.75, -0.08, 0.23), kn.add(V);
    const yt = new I(m(new pi(0.145, 0.5, 6, 10)), Bs);
    yt.position.set(v * 0.23, -0.82, 0.08 * v), yt.rotation.x = v * 0.16;
    const _t = new I(m(new Ae(0.15, 0.03, 8, 18)), Ur);
    _t.position.set(v * 0.23, -0.82, 0.08 * v), _t.rotation.x = Math.PI / 2;
    const xt = new I(m(new pi(0.13, 0.18, 6, 10)).rotateX(Math.PI / 2), Ur);
    xt.position.set(v * 0.23, -1.22, 0.14 + 0.08 * v), kn.add(A, F, j, yt, _t, xt);
  });
  const Nc = new I(m(new ce(0.08, 0.14, 0.48, 8)), D);
  Nc.position.set(44.1, 4.98, -1.35), r.add(Nc);
  const md = new I(m(new bs(new Pn([
    new b(-0.3, -0.1, -0.35),
    new b(-1.05, -1.55, 0.18),
    new b(-1.65, -2.18, 0.48),
    new b(-2.1, -2.38, 0.65)
  ]), 18, 0.022, 6, !1)), tt), ma = new fi(p(new Zn({ map: S, transparent: !0, opacity: 0.72, depthWrite: !1, blending: 2 })));
  ma.position.set(-0.28, 1.44, -0.52), ma.scale.set(0.65, 0.65, 1);
  const Bc = new Qe("#78DCE8", 2.8, 14, 1.4);
  Bc.position.set(0.8, 1.4, 2.2), kn.rotation.z = 0.08, kn.add(pd, Pc, Dc, fa, pa, Lc, Fc, Ic, Uc, ma, md, Bc), r.add(kn), ht(46.2, 4.82, -2, 1.25, 1.25, 0.45), h.push({ id: "floating-astronaut", label: "The Drifting Astronaut", prompt: "Listen to the radio signal", x: 46.2, y: 6.2, z: -2, radius: 6.2, type: "astronaut", active: !0 });
  const Gn = [new b(14.2, 0.35, 6.2), new b(-15.5, 0.35, 7.4), new b(31, 2.8, -14.5)], ri = new le();
  ri.position.copy(Gn[0]), ri.rotation.y = -0.85;
  const zc = new I(m(new zt(2.35, 3.8, 0.24)), tt);
  zc.position.y = 1.9;
  const Oc = new I(m(new zt(1.75, 3.3, 0.28)), D);
  Oc.position.y = 1.85, ri.add(zc, Oc), r.add(ri);
  const zs = { id: "shifting-door", label: "The Restless Door", prompt: "Step closer to the shifting door", x: Gn[0].x, y: Gn[0].y + 1.5, z: Gn[0].z, radius: 4, type: "shifting-door", active: !0 };
  h.push(zs);
  const Os = /* @__PURE__ */ new Map();
  Cl.forEach((v) => {
    const A = e.includes(v.id), F = pn(v.id, v.hex, 0.88);
    F.group.position.set(v.x, v.y, v.z), F.group.visible = !A, r.add(F.group), Os.set(v.id, { id: v.id, group: F.group, ringA: F.ringA, ringB: F.ringB, baseY: v.y, collected: A }), h.push({ id: v.id, label: v.name, prompt: `Collect ${v.name}`, x: v.x, y: v.y, z: v.z, radius: 3.6, type: "fragment", payload: { fragmentId: v.id }, active: !A });
  });
  const Nr = /* @__PURE__ */ new Map();
  [
    { id: "echo-1", x: -12, y: 2.2, z: -20 },
    { id: "echo-2", x: 18, y: 2.4, z: -18 },
    { id: "echo-3", x: 0, y: 3.6, z: -42 }
  ].forEach((v) => {
    const A = new I(
      m(new cn(0.55, 0)),
      p(new Ht({ color: "#FF4563" }))
    );
    A.position.set(v.x, v.y, v.z), A.visible = !1, r.add(A), Nr.set(v.id, A), h.push({ id: v.id, label: "Echo Crystal", prompt: "Absorb Crimson Echo", x: v.x, y: v.y, z: v.z, radius: 4, type: "echo-crystal", payload: { echoId: v.id }, active: !1 });
  });
  const kc = [];
  for (let v = 0; v < 24; v++) {
    const A = v / 24 * Math.PI * 2 + v * 0.45, F = 56 + Math.random() * 82;
    let V = Math.cos(A) * F, j = -36 + Math.sin(A) * F;
    Math.abs(V + 24) < 15 && j > -64 && j < -28 && (V += 22);
    const yt = -6 + Math.random() * 28, _t = new I(m(rl(0.9 + Math.random() * 1.7, v * 1.7, 3)), Lt);
    _t.position.set(V, yt, j), _t.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), r.add(_t), kc.push({ mesh: _t, baseY: yt, phase: Math.random() * 6.28 });
  }
  const ks = t === "low" ? 2400 : t === "medium" ? 4800 : 8400, Br = m(new Te(0.11, 0.54, 1, 3));
  Br.translate(0, 0.27, 0);
  const zr = Br.attributes.position;
  for (let v = 0; v < zr.count; v++) zr.setX(v, zr.getX(v) * (1 - zr.getY(v) / 0.54 * 0.85));
  const Gc = new Float32Array(ks);
  for (let v = 0; v < ks; v++) Gc[v] = Math.random();
  Br.setAttribute("aSeed", new cl(Gc, 1));
  const Or = new hl(Br, Z, ks), Gs = new Ue(), kr = new dt();
  let ga = 0;
  const Gr = o.filter((v) => ["origin", "archive", "workshop", "wishing-well", "unknown"].includes(v.id)), gd = Math.floor(ks / Gr.length), vd = (v, A) => {
    for (const F of zn) if (Math.hypot(v - F.x, A - F.z) < 1.25) return !0;
    for (const F of Bl) if (Math.hypot(v - F.x, A - F.z) < 4.5) return !0;
    return Math.hypot(v - 40, A + 21.8) < 3.8 || Math.hypot(v - 0, A + 56) < 3.6 || Math.hypot(v - 0, A + 118) < 6.4 || Math.abs(v) < 5.2 && A < -105.5 && A > -110.8 || Math.hypot(v - 0, A - 18.8) < 3.2 || Math.hypot(v - 56.5, A + 26.5) < 2.8;
  };
  Gr.forEach((v) => {
    for (let A = 0; A < gd && ga < ks; A++) {
      const F = Math.random() * Math.PI * 2, V = Math.sqrt(Math.random()) * (v.radius - 1.3), j = v.x + Math.cos(F) * V, yt = v.z + Math.sin(F) * V;
      if (vd(j, yt)) continue;
      Gs.position.set(j, v.y + Math.cos(V / v.radius * Math.PI * 0.5) * 0.35, yt), Gs.rotation.set(0, Math.random() * Math.PI, 0);
      const _t = 0.65 + Math.random() * 0.72;
      Gs.scale.set(_t, _t, _t), Gs.updateMatrix(), Or.setMatrixAt(ga++, Gs.matrix);
    }
  }), Or.count = ga, Or.instanceMatrix.needsUpdate = !0, r.add(Or);
  const oi = t === "low" ? 1100 : t === "medium" ? 2400 : 3800, Vr = new Float32Array(oi * 3), Hr = new Float32Array(oi * 3), Vc = new Float32Array(oi), Hc = new Float32Array(oi), Wc = ["#FFE6A3", "#3DE0A8", "#78DCE8", "#E4F5FF"];
  let en = 0;
  const Xc = (v, A, F, V, j) => {
    Vr[en * 3] = v, Vr[en * 3 + 1] = A, Vr[en * 3 + 2] = F, kr.set(V), Hr[en * 3] = kr.r, Hr[en * 3 + 1] = kr.g, Hr[en * 3 + 2] = kr.b, Vc[en] = Math.random(), Hc[en] = j, en++;
  }, qc = Math.floor(oi * 0.48);
  for (let v = 0; v < qc && en < oi; v++) {
    const A = 18 - Math.random() * 24, V = (Math.random() < 0.5 ? -1 : 1) * (1.2 + Math.pow(Math.random(), 0.75) * 10.5), j = Math.min(1, Math.hypot(V, A) / 22);
    Xc(V, Math.cos(j * Math.PI * 0.5) * 0.35 + 0.14 + Math.random() * 0.16, A, Wc[v % 4], 0.34 + Math.random() * 0.4);
  }
  Gr.forEach((v) => {
    const A = Math.floor((oi - qc) / Gr.length);
    for (let F = 0; F < A && en < oi; F++) {
      const V = Math.random() * Math.PI * 2, j = 1.6 + Math.sqrt(Math.random()) * (v.radius - 2.2);
      Xc(v.x + Math.cos(V) * j, v.y + Math.cos(j / v.radius * Math.PI * 0.5) * 0.35 + 0.16 + Math.random() * 0.16, v.z + Math.sin(V) * j, Wc[(F + en) % 4], 0.34 + Math.random() * 0.38);
    }
  });
  const Vs = m(new ge());
  Vs.setAttribute("position", new Ce(Vr.subarray(0, en * 3), 3)), Vs.setAttribute("aColor", new Ce(Hr.subarray(0, en * 3), 3)), Vs.setAttribute("aSeed", new Ce(Vc.subarray(0, en), 1)), Vs.setAttribute("aSize", new Ce(Hc.subarray(0, en), 1)), r.add(new jn(Vs, ct));
  const va = m(new Te(0.28, 0.28));
  va.translate(0.14, 0, 0);
  const Yc = [], $c = t === "low" ? 12 : 20;
  for (let v = 0; v < $c; v++) {
    const A = new le(), F = new I(m(new pi(0.015, 0.12, 4, 6)).rotateX(Math.PI / 2), D), V = p(new Ht({ map: U, color: v % 2 ? "#78DCE8" : "#3DE0A8", side: 2, transparent: !0, opacity: 0.78, depthWrite: !1 })), j = new I(va, V), yt = new I(va, V);
    yt.scale.x = -1, A.add(F, yt, j);
    const _t = v > $c * 0.65 ? new b((Math.random() - 0.5) * 14, 3.2 + Math.random() * 2.5, -56 + (Math.random() - 0.5) * 14) : new b((Math.random() - 0.5) * 26, 1.6 + Math.random() * 4.2, 1 + (Math.random() - 0.5) * 24);
    A.position.copy(_t), r.add(A), Yc.push({ group: A, leftWing: yt, rightWing: j, origin: _t, pos: _t.clone(), scatterVel: new b(), phase: Math.random() * 6.28, speed: 0.36 + Math.random() * 0.45, radius: 1.8 + Math.random() * 3.8, isGuide: !1 });
  }
  const Hs = t === "low" ? 75 : t === "medium" ? 140 : 210, Wr = new Float32Array(Hs * 3), Yi = new Float32Array(Hs * 3), Xr = new Float32Array(Hs * 3);
  for (let v = 0; v < Hs; v++) {
    const A = (Math.random() - 0.5) * 110, F = 0.9 + Math.random() * 14, V = -34 + (Math.random() - 0.5) * 120;
    Wr[v * 3] = Yi[v * 3] = A, Wr[v * 3 + 1] = Yi[v * 3 + 1] = F, Wr[v * 3 + 2] = Yi[v * 3 + 2] = V;
    const j = v % 2 === 0 ? new dt("#FFE6A3") : new dt("#3DE0A8");
    Xr[v * 3] = j.r, Xr[v * 3 + 1] = j.g, Xr[v * 3 + 2] = j.b;
  }
  const qr = m(new ge());
  qr.setAttribute("position", new Ce(Wr, 3)), qr.setAttribute("color", new Ce(Xr, 3)), r.add(new jn(qr, p(new Jn({ size: 0.24, map: S, vertexColors: !0, transparent: !0, opacity: 0.78, depthWrite: !1, blending: 2 }))));
  const Zc = [], _d = (v = 1) => {
    for (let A = 0; A < Math.min(3, Math.max(1, v)); A++) {
      const F = new I(m(new cn(0.36, 1)), p(new Ht({ color: A % 2 ? "#FFE6A3" : "#E4F5FF" }))), V = new b(0, 3.6, -56), j = new b((Math.random() - 0.5) * 160, 75 + Math.random() * 65, -100 - Math.random() * 90);
      F.position.copy(V), r.add(F), Zc.push({ mesh: F, startPos: V, targetPos: j, progress: -A * 0.12, settled: !1 });
    }
  };
  let $i = n ? 1 : 0, jc = !1, wi = 0, _a = 0, Yr = 0, Si = e.length / 5, Zi = 0, ke = 0, Kc = !1, Jc = !1, xa = !1, ji = null, Qc = 0, th = 0, eh = 0;
  const xd = (v) => {
    const A = Qn[v] || Qn.midnight;
    K.uniforms.uDeepSpace.value.set(A.skyDeep), K.uniforms.uMidnight.value.set(A.skyMid), K.uniforms.uEmerald.value.set(A.skyHorizon), Ft.color.set(A.moonLight), Ft.intensity = A.moonIntensity;
  }, yd = (v) => {
    wc.forEach((A) => {
      A.material.opacity = v >= 1 ? 0.95 : 0.14;
    }), Sc.forEach((A, F) => {
      v >= 2 ? (A.mesh.position.copy(A.alignedPos), A.mesh.rotation.z = 0) : (A.mesh.position.copy(A.basePos), A.mesh.rotation.z = F === 0 ? 0.42 : -0.36);
    }), Mc.forEach((A) => A.color.set(v >= 4 ? "#3DE0A8" : "#0A1014"));
  }, Md = (v, A = []) => {
    Kc = v, K.uniforms.uParallel.value = v ? 1 : 0, q.uniforms.uParallel.value = v ? 1 : 0, ct.uniforms.uParallel.value = v ? 1 : 0, gt.uniforms.uReverse.value = v ? 1 : 0, W.setParallelMode(v), Kt.visible = v || ke > 0.01, v ? (jt.opacity = 0.25, B.opacity = 0.35) : ke <= 0.01 && (jt.opacity = 0, B.opacity = 0), Nr.forEach((F, V) => {
      const j = A.includes(V);
      F.visible = v && !j;
      const yt = h.find((_t) => _t.id === V);
      yt && (yt.active = v && !j);
    });
  }, wd = (v) => {
    const A = Nr.get(v);
    A && (A.visible = !1);
    const F = h.find((V) => V.id === v);
    F && (F.active = !1);
  }, Sd = (v, A) => {
    v === "frozen-time" && ji !== "frozen-time" && (th = Yr), ji = v, Qc = A, Nt.visible = v === "celestial-migration", gt.uniforms.uReverse.value = v === "gravity-reversal" || Kc ? 1 : 0, gt.uniforms.uFreeze.value = v === "frozen-time" || ke > 0.05 ? 1 : 0, v === "frozen-time" && (gt.uniforms.uFrozenTime.value = th), ct.uniforms.uBloomWave.value = v === "cosmic-bloom" ? A : 0, v === "the-eclipse" ? q.uniforms.uPupilMorph.value = Math.sin(A * Math.PI) : ke <= 0.01 && (q.uniforms.uPupilMorph.value = 0);
  }, bd = (v) => {
    Jc = v, Dr.forEach((A) => {
      v && (A.mesh.visible = !0, A.mesh.material.opacity = 0.72, A.slab.active = !0);
    });
  }, Ed = (v, A) => {
    xa = A;
  }, ya = (v) => {
    Si = Math.max(0, Math.min(1, v)), K.uniforms.uFragmentRatio.value = Si, q.uniforms.uFragmentRatio.value = Si, w.material.opacity = 0.14 + Si * 0.16;
  };
  ya(Si);
  const Td = (v) => {
    const A = Os.get(v);
    A && (A.collected = !0, A.group.visible = !1);
    const F = h.find((j) => j.id === v);
    F && (F.active = !1);
    const V = Array.from(Os.values()).filter((j) => j.collected).length;
    ya(V / 5), Zi = 1, ua.forEach((j, yt) => {
      const _t = yt < V, xt = j.material;
      xt.emissiveIntensity = _t ? 2 : 0, xt.emissive.set(_t ? "#3DE0A8" : "#000000"), xt.color.set(_t ? "#3DE0A8" : "#0A1014"), xt.roughness = _t ? 0.16 : 0.9;
    });
  }, Ad = (v, A, F = 1) => {
    st.uniforms.uRipples.value[_a].set(v, A, Yr, F), _a = (_a + 1) % 4;
  }, Cd = (v) => {
    const A = Math.max(0, Math.min(1, v));
    [K, q, st, Z, gt, ct, re, nt, ft].forEach((j) => {
      j.uniforms.uDesaturate && (j.uniforms.uDesaturate.value = A);
    }), ct.uniforms.uCollapse.value = A;
    const F = Dt.attributes.position, V = A * A;
    for (let j = 0; j < et; j++)
      F.setXYZ(j, Q[j * 3] * (1 - V), Q[j * 3 + 1] + (14 - Q[j * 3 + 1]) * V, Q[j * 3 + 2] + (-45 - Q[j * 3 + 2]) * V);
    F.needsUpdate = !0;
  };
  let nh = !1;
  const Rd = (v) => {
    ke = Math.max(0, Math.min(1, v)), !nh && ke > 0.01 && (nh = !0, gt.uniforms.uFrozenTime.value = Yr), gt.uniforms.uFreeze.value = Math.min(1, ke * 2.4), q.uniforms.uPupilMorph.value = ke, ct.uniforms.uAscend.value = ke, Kt.visible = ke > 0.01;
    const A = Math.max(1, a.length - 1);
    a.forEach((F, V) => {
      if (V === 0) return;
      const j = (V - 1) / A * Math.PI * 2 + ke * 0.45, yt = 54, _t = Math.cos(j) * yt, xt = -52 + Math.sin(j) * yt;
      F.group.position.set(
        F.base.x + (_t - F.base.x) * ke * 0.55,
        F.base.y + Math.sin(ke * Math.PI * 0.5 + V) * ke * 10,
        F.base.z + (xt - F.base.z) * ke * 0.55
      );
    }), jt.opacity = ke * 0.92, B.opacity = ke * 0.96, Kt.scale.setScalar(1 + ke * 1.45), ke > 0.1 && W.flyToEye(It);
  }, Pd = (v = !0) => {
    jc = !0, Ln.visible = !0, Lr.visible = !1;
    const A = c.indexOf(bc);
    A >= 0 && c.splice(A, 1);
    const F = h.find((j) => j.id === "unknown-door");
    F && (F.active = !1);
    const V = h.find((j) => j.id === "sanctuary-core");
    V && (V.active = !0), v || ($i = 1, Wi.visible = !1, Xi.visible = !1), Ns.intensity = 4.2, Ns.color.set("#3DE0A8");
  }, Ki = { group: ri, interactable: zs, spotIdx: 0, cooldown: 0 }, Ma = new b(), Ji = new b();
  return {
    root: r,
    islands: o,
    slabs: l,
    colliders: c,
    interactables: h,
    grassMat: Z,
    skyMat: K,
    oceanMat: st,
    waterfallMat: gt,
    flowerMat: ct,
    fragments: Os,
    doorSockets: ua,
    doorLeft: Wi,
    doorRight: Xi,
    sanctuaryGroup: Ln,
    quantumSteps: Dr,
    shiftingDoor: Ki,
    unknownGateLight: Ns,
    giantEyeWorldPos: It,
    lumi: W,
    benchWorldPos: Gi,
    applyAtmosphere: xd,
    setParallelMode: Md,
    setEchoCollected: wd,
    applyUnknownRestoration: yd,
    setEventState: Sd,
    setDreamVision: bd,
    pulseGravity: Ed,
    update: (v, A, F, V, j = 0, yt = 1) => {
      Yr = v;
      const _t = ji === "frozen-time" ? 0 : A * yt;
      eh += _t;
      const xt = eh;
      if ([K, st, gt, Z, ct, qt, re, Ct, nt, ft].forEach((X) => {
        X.uniforms.uTime && (X.uniforms.uTime.value = xt);
      }), Z.uniforms.uPlayerPos.value.copy(F), ct.uniforms.uPlayerPos.value.copy(F), W.update(xt, A, F, V, Math.abs(_t) > 1e-3 ? 1.5 : 0, j), $t.position.x = -145 + xt * 5.2 % 290, wr.rotation.z = -0.35 + Math.sin(xt * 0.9) * 0.28, Sr.rotation.z = 0.72 + Math.cos(xt * 1.3) * 0.35, Hi.rotation.y = 0.4 + Math.sin(xt * 0.6) * 0.22, ue.rotation.y = xt * 0.75, ue.position.y = ir.cloudIsland.y + 1.8 + Math.sin(xt * 1.6) * 0.3, sc.forEach((X) => {
        X.ang += _t * X.spd, X.mesh.position.set(Math.cos(X.ang) * X.rad, 1.72, -56 + Math.sin(X.ang) * X.rad), X.mesh.rotation.y = -X.ang;
      }), Nr.forEach((X) => {
        X.visible && (X.rotation.y = xt * 1.4, X.position.y += Math.sin(xt * 2.2) * 2e-3);
      }), Nt.visible) {
        const X = xt * 0.045 + 0.12;
        Nt.position.set(Math.cos(X) * 94, 21 + Math.sin(xt * 0.28) * 2.5, -110 + Math.sin(X) * 44), Nt.rotation.y = Math.atan2(-(Math.sin(X + 0.05) - Math.sin(X)) * 44, (Math.cos(X + 0.05) - Math.cos(X)) * 94);
      }
      ji === "sleeping-giant" ? Fe.position.y = -16.5 + Math.sin(Qc * Math.PI) * 5.2 : Fe.position.y = -16.5;
      const Xt = xt * 0.045 + 0.55, ie = Math.cos(Xt) * 86, Me = -104 + Math.sin(Xt) * 42, We = 16.5 + Math.sin(xt * 0.24) * 3, ze = Xt + 0.05, bi = Math.cos(ze) * 86, Ei = -104 + Math.sin(ze) * 42;
      He.position.set(ie, We, Me), He.rotation.y = Math.atan2(-(Ei - Me), bi - ie), He.rotation.z = Math.cos(xt * 0.24) * 0.08, $.rotation.z = Math.sin(xt * 1.35) * 0.24, T.rotation.x = 1.18 + Math.sin(xt * 1.1) * 0.12, O.rotation.x = -1.18 - Math.sin(xt * 1.1) * 0.12, Zi > 0 ? (Zi = Math.max(0, Zi - A * 0.55), yi.intensity = 2.9 + Zi * 3.8, Ft.intensity = 1.95 + Zi * 0.85) : Si >= 1 ? (yi.color.set("#A8FFE0"), yi.intensity = 4.2 + Math.sin(v * 1.1) * 0.45, Ft.intensity = 2.3) : (yi.color.set("#3DE0A8"), yi.intensity = 2.9 + Math.sin(v * 0.8) * 0.25, Ft.intensity = 1.95 + Si * 0.35), oe.rotation.y = v * 5e-3, Yt.opacity = 0.2 + Math.sin(v * 0.7) * 0.1, ke > 0.01 && Kt.lookAt(F.x, Math.max(8, F.y), F.z);
      for (const X of Jt) X.sprite.position.x = X.baseX + Math.sin(v * 0.036 * X.speed + X.phase) * 14;
      for (const X of ic) {
        const Ee = (v * X.speed + X.offset) % 18;
        X.mesh.position.set(X.baseX + Math.sin(v * 0.65 + X.offset) * 0.7, 3 + Ee, X.baseZ + Math.cos(v * 0.55 + X.offset) * 0.7);
      }
      for (const X of Zt) {
        X.delay -= A;
        const Ee = ji === "meteor-shower";
        X.delay <= 0 && X.timer < 0 && (X.timer = Ee ? 0.9 : 1.5, X.mesh.position.set(110 + Math.random() * 40, 76 + Math.random() * 38, -135 + Math.random() * 35)), X.timer >= 0 && (X.timer -= A, X.mesh.position.addScaledVector(X.vel, _t * (Ee ? 1.8 : 1)), X.mesh.material.opacity = Math.sin(X.timer / (Ee ? 0.9 : 1.5) * Math.PI) * 0.9, X.timer < 0 && (X.mesh.material.opacity = 0, X.delay = Ee ? 0.4 + Math.random() * 1.2 : 7 + Math.random() * 11));
      }
      for (const X of kc) {
        const Ee = xa || ji === "gravity-reversal" ? 4.5 : 0;
        X.mesh.position.y += (X.baseY + Ee + Math.sin(xt * 0.48 + X.phase) * 0.65 - X.mesh.position.y) * Math.min(1, A * 1.8), X.mesh.rotation.y += _t * (xa ? 0.42 : 0.04);
      }
      Er.rotation.z = v * 0.58, Tr.rotation.z = v * 0.075, Ar.rotation.z = v * 1.45, Xl.rotation.z = -v * 0.18, Zo.rotation.z = v * 0.55, jo.rotation.z = -v * 0.85, Ko.rotation.z = v * 1.1, kn.position.y = 7.45 + Math.sin(v * 0.72) * 0.45, kn.rotation.y = -0.85 + Math.sin(v * 0.24) * 0.26, Ln.visible && (da.rotation.z = v * 0.42, Fr.rotation.y = -v * 0.35, Ir.rotation.x = v * 0.26);
      let Qi = 0;
      Os.forEach((X) => {
        X.collected || (X.group.position.y = X.baseY + Math.sin(v * 2 + Qi++) * 0.2, X.group.rotation.y = v * 0.88, X.ringA.rotation.x = v * 1.35, X.ringB.rotation.z = -v * 1.05);
      });
      for (const X of Yc) {
        const Ee = xt * X.speed + X.phase, Fn = X.pos.x - F.x, Ws = X.pos.z - F.z, Xs = Math.hypot(Fn, Ws);
        if (Xs < 4.2 && Xs > 0.05) {
          const sh = (1 - Xs / 4.2) * 14 * _t;
          X.scatterVel.x += Fn / Xs * sh, X.scatterVel.z += Ws / Xs * sh, X.scatterVel.y += 4.2 * _t;
        }
        X.scatterVel.multiplyScalar(Math.pow(0.25, _t)), X.pos.x += (X.origin.x + Math.cos(Ee) * X.radius - X.pos.x) * Math.min(1, _t * 1.6) + X.scatterVel.x * _t, X.pos.y += (X.origin.y + Math.sin(Ee * 1.8) * 0.7 - X.pos.y) * Math.min(1, _t * 1.6) + X.scatterVel.y * _t, X.pos.z += (X.origin.z + Math.sin(Ee * 0.7) * X.radius - X.pos.z) * Math.min(1, _t * 1.6) + X.scatterVel.z * _t, X.group.position.copy(X.pos), X.group.rotation.y = -Ee;
        const ih = Math.sin(xt * 15 + X.phase) * 0.9;
        X.leftWing.rotation.y = ih, X.rightWing.rotation.y = -ih;
      }
      const Ne = qr.attributes.position, Be = Math.max(0, Math.min(1, (j - 1.2) / 3.5));
      for (let X = 0; X < Hs; X++) {
        const Ee = X * 3;
        if (X < 24 && Be > 0.01) {
          const Fn = v * 0.55 + X * 2.39, Ws = 2 + X % 5 * 0.65;
          Ne.setXYZ(X, Ne.getX(X) + (F.x + Math.cos(Fn) * Ws - Ne.getX(X)) * A * 1.5 * Be, Ne.getY(X) + (F.y + 1.1 + Math.sin(v * 1.4 + X) * 0.85 - Ne.getY(X)) * A * 1.5 * Be, Ne.getZ(X) + (F.z + Math.sin(Fn) * Ws - Ne.getZ(X)) * A * 1.5 * Be);
        } else
          Ne.setXYZ(X, Ne.getX(X) + (Yi[Ee] + Math.sin(v * 0.25 + X) * 1.6 - Ne.getX(X)) * A * 0.6, Ne.getY(X) + (Yi[Ee + 1] + Math.sin(v * 0.4 + X * 1.7) * 0.7 - Ne.getY(X)) * A * 0.6, Ne.getZ(X) + (Yi[Ee + 2] + Math.cos(v * 0.22 + X * 0.9) * 1.6 - Ne.getZ(X)) * A * 0.6);
      }
      Ne.needsUpdate = !0, Dl.rotation.y = v * 0.025, Ma.set(-Math.sin(V), 0, -Math.cos(V)).normalize();
      for (const X of Dr) {
        Ji.set(X.slab.cx - F.x, 0, X.slab.cz - F.z).normalize();
        const Ee = Jc || Ma.dot(Ji) < 0.35 || Math.hypot(X.slab.cx - F.x, X.slab.cz - F.z) < 10;
        X.visibleAlpha += ((Ee ? 1 : 0) - X.visibleAlpha) * Math.min(1, A * 4.5), X.slab.active = X.visibleAlpha > 0.3;
        const Fn = X.mesh.material;
        Fn.opacity = X.visibleAlpha, Fn.transparent = X.visibleAlpha < 0.99, X.mesh.visible = X.visibleAlpha > 0.03;
      }
      Ki.cooldown = Math.max(0, Ki.cooldown - A), Ji.set(ri.position.x - F.x, 0, ri.position.z - F.z);
      const Vn = Ji.length();
      if (Vn > 1 && (Ji.divideScalar(Vn), Ma.dot(Ji) < -0.35 && Ki.cooldown <= 0 && Vn < 42 && (wi = (wi + 1) % Gn.length, ri.position.copy(Gn[wi]), zs.x = Gn[wi].x, zs.y = Gn[wi].y + 1.5, zs.z = Gn[wi].z, Ki.spotIdx = wi, Ki.cooldown = 8)), jc && $i < 1) {
        $i = Math.min(1, $i + A * 0.42);
        const X = 1 - Math.pow(1 - $i, 3);
        Wi.position.x = -1.39 - X * 3.1, Xi.position.x = 1.39 + X * 3.1, $i >= 1 && (Wi.visible = !1, Xi.visible = !1);
      }
      for (const X of Zc) {
        if (X.settled) {
          X.mesh.scale.setScalar(0.7 + Math.sin(v * 2.5 + X.targetPos.x) * 0.25);
          continue;
        }
        if (X.progress += A * 0.24, X.progress < 0) continue;
        const Ee = Math.min(1, X.progress), Fn = 1 - Math.pow(1 - Ee, 2.2);
        X.mesh.position.lerpVectors(X.startPos, X.targetPos, Fn), X.mesh.position.x += Math.sin(Ee * Math.PI * 3) * (1 - Ee) * 2.8, Ee >= 1 && (X.settled = !0);
      }
    },
    setFragmentCollected: Td,
    setFragmentRatio: ya,
    triggerRipple: Ad,
    setWakeProgress: Cd,
    setEndingProgress: Rd,
    unlockUnknownDoor: Pd,
    launchWishStar: _d,
    dispose: () => {
      W.dispose(), f.forEach((v) => v.dispose()), g.forEach((v) => v.dispose()), u.forEach((v) => v.dispose());
    }
  };
}
class T_ {
  opts;
  save;
  ui;
  audio;
  physics;
  events;
  renderer;
  scene;
  envRT = null;
  camera;
  composer = null;
  bloomPass = null;
  world;
  activePortal = null;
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
  otherSide = !1;
  seatedBench = !1;
  photoMode = !1;
  flightMode = !1;
  slowTime = !1;
  gravityPulse = !1;
  dreamVision = !1;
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
    this.opts = t, this.save = g_(), typeof t.initialMuted == "boolean" && (this.save.muted = t.initialMuted), this.physics = new Xv(), this.audio = new Ov(this.save.muted), this.events = new Hv(!!t.reducedMotion, (l, c) => {
      this.presented && !this.activePortal && !this.secretEnding && (this.audio.playEventCue(l), this.ui.showToast(`World Event — ${c}`, 3800));
    }), t.silentMount || (this.audio.init(), this.audio.playPortalWhoosh(!1)), this.player = {
      x: _s.x,
      y: _s.y,
      z: _s.z,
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
    }, this.scene = new xl();
    const e = this.save.atmosphereAuto ? _u() : this.save.atmosphere, n = Qn[e] || Qn.midnight;
    this.scene.fog = new Kn(n.fog, this.computeFogDensity(n.fogDensity)), this.camera = new vn(68, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 480), this.camera.rotation.order = "YXZ", this.world = E_(
      t.config,
      this.save.quality,
      this.save.fragments,
      this.save.secretUnlocked,
      t.assetBase ?? "./"
    ), this.world.applyAtmosphere(e), this.world.applyUnknownRestoration(this.save.fragments.length), this.world.lumi.setEnabled(this.save.lumiEnabled), this.scene.add(this.world.root), this.physics.islands = this.world.islands, this.physics.slabs = this.world.slabs, this.physics.colliders = this.world.colliders, this.ui = new M_(
      document.body,
      this.world.islands,
      this.save.quality,
      this.save.muted,
      this.save.fragments.length,
      t.assetBase ?? "./",
      {
        onWakeUp: () => this.wakeUp(),
        onToggleMute: () => this.toggleMute(),
        onSetQuality: (l) => this.setQuality(l),
        onSetLumi: (l) => {
          this.save.lumiEnabled = l, this.world.lumi.setEnabled(l), Je(this.save), this.ui.showToast(l ? "Lumi returned." : "Lumi resting quietly.");
        },
        onSetAtmosphere: (l) => this.setAtmosphere(l),
        onToggleLucid: (l) => this.toggleLucidAbility(l),
        onFastTravel: (l) => this.fastTravel(l),
        onResetProgress: () => this.resetProgress(),
        onInteract: () => this.triggerInteract(),
        onWishAction: (l, c, h) => this.handleWishAction(l, c, h),
        onModalToggle: (l) => {
          l && document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.();
        },
        onRequestLook: () => this.requestPointerLook(),
        onExitPortal: () => this.exitProjectUniverse(),
        onPhotoChange: (l, c) => {
          this.camera.fov = l, this.camera.updateProjectionMatrix(), this.ui.canvas.style.filter = c === "none" ? "" : c;
        },
        onPhotoCapture: () => {
          try {
            const l = this.ui.canvas.toDataURL("image/png"), c = document.createElement("a");
            c.href = l, c.download = `beyond-the-iris-${Date.now()}.png`, c.click(), this.ui.showToast("Snapshot saved.");
          } catch {
            this.ui.showToast("Snapshot blocked by browser.");
          }
        },
        onPhotoClose: () => {
          this.photoMode = !1, this.camera.fov = this.baseFov, this.camera.updateProjectionMatrix();
        },
        onInfiniteLoopWake: () => this.wakeUp("infinite-loop"),
        getSave: () => this.save
      }
    ), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments), this.syncLucidUI(), t.silentMount && this.ui.el.classList.add("is-silent-prep");
    try {
      this.renderer = new Wg({
        canvas: this.ui.canvas,
        antialias: this.save.quality !== "low",
        powerPreference: "high-performance",
        preserveDrawingBuffer: !0
        // required for Photo Mode PNG capture!
      });
    } catch (l) {
      throw this.world.dispose(), this.audio.dispose(), this.ui.dispose(), l;
    }
    this.ui.canvas.addEventListener("webglcontextlost", this.boundContextLost, !1), this.renderer.toneMapping = 4, this.renderer.toneMappingExposure = n.exposure;
    const i = this.renderer.getContext(), r = i.getExtension("WEBGL_debug_renderer_info"), o = r ? String(i.getParameter(r.UNMASKED_RENDERER_WEBGL) || "") : "", a = /swiftshader|llvmpipe|software/i.test(o);
    try {
      const l = new al(this.renderer), c = n_();
      this.envRT = l.fromScene(c, 0.04), this.scene.environment = this.envRT.texture, this.scene.environmentIntensity = 0.85, l.dispose();
    } catch {
    }
    this.save.quality === "high" && !a && (this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = 2), a || this.setupPostProcessing(), this.onResize(), this.bindEvents();
    try {
      this.renderer.compile(this.scene, this.camera);
    } catch {
    }
    this.camera.position.set(this.player.x, this.player.y + Do, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch, this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(0, 0.016, this.tmpPos, this.player.yaw, 0, 1), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), t.silentMount || this.presentWorld(), window.__IRIS_WORLD__ = {
      getState: () => ({
        x: this.player.x,
        y: this.player.y,
        z: this.player.z,
        yaw: this.player.yaw,
        pitch: this.player.pitch,
        fragments: [...this.save.fragments],
        memories: [...this.save.memories],
        achievements: [...this.save.achievements],
        discoveredIslands: [...this.save.discoveredIslands],
        otherSide: this.otherSide,
        inPortal: this.activePortal?.themeId ?? null,
        lumiState: this.world.lumi.getState(),
        lucidUnlocked: this.save.lucidUnlocked,
        flightMode: this.flightMode,
        slowTime: this.slowTime,
        gravityPulse: this.gravityPulse,
        dreamVision: this.dreamVision,
        secretUnlocked: this.save.secretUnlocked,
        secretSeen: this.save.secretSeen,
        quality: this.save.quality,
        muted: this.save.muted,
        presented: this.presented,
        ending: this.secretEnding,
        interactable: this.activeInteractable?.id ?? null
      }),
      teleport: (l, c, h, u = 0, f = 0) => {
        this.seatedBench = !1, this.player.x = l, this.player.y = c, this.player.z = h, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.yaw = u, this.player.pitch = f;
      },
      collectAll: () => hn.forEach((l) => this.collectFragment(l)),
      toggleOtherSide: () => this.toggleOtherSide(),
      enterPortal: (l) => {
        const c = (this.opts.config?.projects ?? []).find((h) => h.id === l);
        c && this.enterProjectUniverse(c);
      },
      exitPortal: () => this.exitProjectUniverse(),
      triggerEvent: (l) => this.events.trigger(l),
      openPassport: () => this.ui.showPassportModal(this.save),
      openBuilder: () => this.ui.showWorkshopBuilderModal(this.opts.config),
      triggerSecretEnding: () => this.startSecretEnding()
    }, this.lastFrameTime = performance.now(), this.rafId = window.requestAnimationFrame((l) => this.loop(l));
  }
  computeFogDensity(t) {
    return this.save.fragments.length >= 3 ? t * 0.72 : t;
  }
  awardAchievement(t, e) {
    this.save.achievements.includes(t) || (this.save.achievements.push(t), Je(this.save), e && this.ui.showToast(`Achievement — ${e}`, 3400));
  }
  recordMemory(t) {
    this.save.memories.includes(t) || (this.save.memories.push(t), this.save.memories.length >= 6 && this.awardAchievement("memory-keeper", "Keeper of Memories"), Je(this.save));
  }
  syncLucidUI() {
    this.ui.setLucidVisible(this.save.lucidUnlocked, {
      flight: this.flightMode,
      slow: this.slowTime,
      gravity: this.gravityPulse,
      vision: this.dreamVision
    });
  }
  setAtmosphere(t) {
    if (t === "auto") {
      this.save.atmosphereAuto = !0;
      const e = _u();
      this.save.atmosphere = e, this.world.applyAtmosphere(e);
      const n = Qn[e];
      this.scene.fog instanceof Kn && (this.scene.fog.color.set(n.fog), this.scene.fog.density = this.computeFogDensity(n.fogDensity)), this.renderer.toneMappingExposure = n.exposure, this.ui.showAtmosphereLabel(e);
    } else {
      this.save.atmosphereAuto = !1, this.save.atmosphere = t;
      const e = Qn[t];
      this.world.applyAtmosphere(t), this.scene.fog instanceof Kn && (this.scene.fog.color.set(e.fog), this.scene.fog.density = this.computeFogDensity(e.fogDensity)), this.renderer.toneMappingExposure = e.exposure, this.ui.showAtmosphereLabel(t);
    }
    Je(this.save);
  }
  toggleLucidAbility(t) {
    if (!this.save.lucidUnlocked) {
      this.ui.showToast("Gather all 5 Iris Fragments to unlock Lucid Mode.");
      return;
    }
    this.awardAchievement("lucid-dreamer", "Lucid Dreamer"), t === "flight" ? (this.flightMode = !this.flightMode, this.ui.showToast(this.flightMode ? "Flight ON — Space up, Shift down" : "Flight OFF")) : t === "slow" ? (this.slowTime = !this.slowTime, this.slowTime && this.awardAchievement("time-traveller", "Time Traveller"), this.ui.showToast(this.slowTime ? "Time slowed (0.25×)" : "Normal time restored")) : t === "gravity" ? (this.gravityPulse = !this.gravityPulse, this.world.pulseGravity(this.tmpPos, this.gravityPulse), this.ui.showToast(this.gravityPulse ? "Gravity inverted around rocks" : "Gravity settled")) : (this.dreamVision = !this.dreamVision, this.world.setDreamVision(this.dreamVision), this.ui.showToast(this.dreamVision ? "Dream Vision ON — hidden paths revealed" : "Dream Vision OFF")), this.syncLucidUI();
  }
  toggleOtherSide() {
    if (this.otherSide = !this.otherSide, this.world.setParallelMode(this.otherSide, this.save.echoCrystals), this.audio.setParallelMode(this.otherSide), this.otherSide)
      this.save.realityShifts += 1, this.recordMemory("mem-other-side"), this.awardAchievement("beyond-reality", "Beyond Reality"), Je(this.save), this.scene.fog instanceof Kn && this.scene.fog.color.set("#1C060E"), this.ui.showToast("THE OTHER SIDE — Find the 3 Crimson Echoes", 4400);
    else {
      const t = Qn[this.save.atmosphere];
      this.scene.fog instanceof Kn && this.scene.fog.color.set(t.fog), this.ui.showToast("Returned through the mirror.");
    }
  }
  enterProjectUniverse(t) {
    this.activePortal && this.exitProjectUniverse(), this.activePortal = qv(t, this.opts.assetBase ?? "./"), this.awardAchievement("observer", "The Observer"), this.recordMemory(`mem-portal-${t.id}`), this.ui.showZoneBanner({ id: `portal-${t.id}`, label: t.title, subtitle: t.category, x: 0, y: 0, z: 0, radius: 1, color: t.accent }), this.ui.showProjectPortalBar(t, this.opts.config), this.ui.setTargetInteractable(null), this.audio.playChime([523.25, 659.25, 987.77]);
  }
  exitProjectUniverse() {
    this.activePortal && (this.activePortal.dispose(), this.activePortal = null, this.ui.showProjectPortalBar(null), this.ui.showZoneBanner(this.world.islands.find((t) => t.id === "archive") ?? null));
  }
  fastTravel(t) {
    const e = this.world.islands.find((n) => n.id === t);
    e && (this.exitProjectUniverse(), this.seatedBench = !1, this.player.x = e.x, this.player.y = e.y + 0.45, this.player.z = e.z + (e.id === "origin" ? 14 : Math.min(8, e.radius * 0.45)), this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.ui.showToast(`Drifted to ${e.label}`));
  }
  presentWorld() {
    if (!(this.presented || this.disposed)) {
      if (this.presented = !0, this.ui.el.classList.remove("is-silent-prep"), this.audio.init(), this.ui.revealScene(), this.ui.setArrivalHidden(!0), this.opts.reducedMotion) {
        this.ui.playArrivalTitle("You've finally arrived.", !0), this.arrivalTimer = window.setTimeout(() => {
          this.disposed || (this.ui.setArrivalHidden(!1), this.ui.showZoneBanner(this.world.islands.find((t) => t.id === "origin") ?? this.world.islands[0] ?? null));
        }, 900);
        return;
      }
      this.arrivalTitleTimer = window.setTimeout(() => {
        this.disposed || this.hasMoved || this.ui.playArrivalTitle("You've finally arrived.", !1);
      }, 5800), this.arrivalTimer = window.setTimeout(() => {
        this.disposed || this.hasMoved || (this.ui.setArrivalHidden(!1), this.ui.showZoneBanner(this.world.islands.find((t) => t.id === "origin") ?? this.world.islands[0] ?? null));
      }, 9200), this.clockHintTimer = window.setTimeout(() => {
        !this.hasMoved && !this.disposed && this.ui.showSpawnControlsHint(!0);
      }, 9800);
    }
  }
  setMuted(t) {
    this.save.muted = !!t, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), Je(this.save);
  }
  startSecretEnding() {
    this.disposed || this.secretEnding || this.wakingUp || (this.exitProjectUniverse(), this.secretEnding = !0, this.endingStart = performance.now(), this.save.secretSeen = !0, this.awardAchievement("awakened", "The Awakened"), Je(this.save), window.__IRIS_MARK_AWAKENED__?.(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.showSpawnControlsHint(!1), this.audio.fadeToSilence(4.5), this.ui.playArrivalTitle("You were never inside my dream.", !!this.opts.reducedMotion));
  }
  setupPostProcessing() {
    if (this.composer && (this.composer.dispose(), this.composer = null, this.bloomPass = null), this.save.quality === "low" || this.opts.reducedMotion) return;
    const t = new bn(window.innerWidth, window.innerHeight, { type: 1016 }), e = new Nv(this.renderer, t);
    e.addPass(new Bv(this.scene, this.camera));
    const n = new Es(
      new it(window.innerWidth, window.innerHeight),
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
    const i = Math.max(0.7, this.getMaxDpr() * this.dprScale);
    this.renderer.setPixelRatio(i), this.renderer.setSize(t, e, !1), this.composer?.setSize(t, e), this.bloomPass?.setSize(t, e), this.world.flowerMat.uniforms.uPixelRatio && (this.world.flowerMat.uniforms.uPixelRatio.value = Math.min(i, 2)), this.world.flowerMat.uniforms.uMaxPx && (this.world.flowerMat.uniforms.uMaxPx.value = t <= 640 ? 8 : 11.5), this.ui.updateResponsiveUI();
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
    let o = null, a = { x: 0, y: 0 };
    this.ui.joystick.addEventListener("touchstart", (c) => {
      this.audio.init();
      const h = this.ui.joystick.getBoundingClientRect();
      a = { x: h.left + h.width / 2, y: h.top + h.height / 2 }, o = c.changedTouches[0]?.identifier ?? null;
    }, { passive: !0 }), this.ui.joystick.addEventListener("touchmove", (c) => {
      for (let h = 0; h < c.changedTouches.length; h++) {
        const u = c.changedTouches[h];
        if (u.identifier === o) {
          const f = Math.max(-40, Math.min(40, u.clientX - a.x)), g = Math.max(-40, Math.min(40, u.clientY - a.y));
          this.ui.joystickKnob.style.transform = `translate(${f}px, ${g}px)`, this.joyVec.x = f / 40, this.joyVec.y = -g / 40, this.markMoved();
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
    if (!(this.ui.isModalOpen() || !this.presented || this.secretEnding || this.seatedBench)) {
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
      if (this.photoMode) {
        this.photoMode = !1, this.ui.setPhotoMode(!1);
        return;
      }
      if (this.activePortal) {
        this.exitProjectUniverse();
        return;
      }
      this.ui.isModalOpen() ? this.ui.closeModal() : this.ui.closePopovers();
      return;
    }
    n && ["INPUT", "TEXTAREA", "SELECT"].includes(n.tagName) || !this.presented || this.secretEnding || (this.keys.add(e), ["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e) && (this.seatedBench = !1, this.markMoved()), e === "KeyE" ? this.triggerInteract() : e === "KeyM" ? this.ui.toggleMap() : e === "KeyL" ? (this.world.lumi.summon(this.tmpPos, this.player.yaw), this.audio.playLumiChime()) : e === "KeyP" ? (this.photoMode = !this.photoMode, this.ui.setPhotoMode(this.photoMode)) : e === "KeyF" ? this.toggleLucidAbility("flight") : e === "KeyT" ? this.toggleLucidAbility("slow") : e === "KeyG" ? this.toggleLucidAbility("gravity") : e === "KeyV" && this.toggleLucidAbility("vision"));
  }
  onKeyUp(t) {
    this.keys.delete(t.code);
  }
  markMoved() {
    this.hasMoved || (this.hasMoved = !0, this.arrivalTitleTimer !== null && (window.clearTimeout(this.arrivalTitleTimer), this.arrivalTitleTimer = null), this.arrivalTimer !== null && (window.clearTimeout(this.arrivalTimer), this.arrivalTimer = null), this.ui.setArrivalHidden(!1), this.ui.dimControlsHint(), this.audio.init());
  }
  toggleMute() {
    this.save.muted = !this.save.muted, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), Je(this.save), this.opts.onMuteChange?.(this.save.muted);
  }
  setQuality(t) {
    this.save.quality = t, this.dprScale = 1, this.ui.setQuality(t), this.setupPostProcessing(), this.onResize(), Je(this.save), this.ui.showToast(`Graphics: ${t.toUpperCase()}`);
  }
  resetProgress() {
    this.save.fragments = [], this.save.memories = [], this.save.echoCrystals = [], this.save.realityShifts = 0, this.save.secretUnlocked = !1, this.save.secretSeen = !1, this.save.lucidUnlocked = !1, this.save.wishesSent = 0, this.save.achievements = ["first-awakening"], this.flightMode = !1, this.slowTime = !1, this.gravityPulse = !1, this.dreamVision = !1, Je(this.save), this.world.applyUnknownRestoration(0), this.ui.setFragmentCount(0, []), this.syncLucidUI(), this.ui.showToast("Dream progress reset cleanly.");
  }
  collectFragment(t) {
    if (this.save.fragments.includes(t)) return;
    this.save.fragments.push(t), this.world.setFragmentCollected(t), this.world.applyUnknownRestoration(this.save.fragments.length), this.world.triggerRipple(this.player.x, this.player.z, 1.4), this.audio.playFragmentUnlock(), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments);
    const e = this.save.fragments.length;
    if (this.scene.fog instanceof Kn && e >= 3) {
      const n = Qn[this.save.atmosphere];
      this.scene.fog.density = this.computeFogDensity(n.fogDensity);
    }
    e === 1 ? this.ui.showToast("1/5 — Ancient symbols awaken inside The Unknown.", 4200) : e === 2 ? this.ui.showToast("2/5 — Floating ruins begin reassembling.", 4200) : e === 3 ? this.ui.showToast("3/5 — The dense mist begins to part.", 4200) : e === 4 ? this.ui.showToast("4/5 — The giant statues open their eyes.", 4200) : e >= hn.length && (this.save.secretUnlocked = !0, this.save.lucidUnlocked = !0, this.awardAchievement("collector", "The Collector"), this.world.unlockUnknownDoor(!0), this.syncLucidUI(), this.ui.showToast("5/5 — The Unknown Gate opens & Lucid Mode unlocked!", 4800)), Je(this.save);
  }
  handleWishAction(t, e, n) {
    const i = this.opts.config?.contact?.email ?? "dakshitunoffical@gmail.com", r = `Wish / Enquiry from ${e} (Beyond the Iris)`, o = `Hi Dakshit,

Name: ${e}
Message:
${n}

— Sent from Beyond the Iris (dakshit.xyz)`;
    t === "mailto" ? (window.location.href = `mailto:${i}?subject=${encodeURIComponent(r)}&body=${encodeURIComponent(o)}`, this.ui.showToast("Email draft opened — lantern released into the stars.")) : (navigator.clipboard?.writeText(`To: ${i}
Subject: ${r}

${o}`).catch(() => {
    }), this.ui.showToast(`Copied for ${i} — lantern released into the stars.`)), this.save.wishesSent += 1, this.awardAchievement("stargazer", "Stargazer"), Je(this.save), this.audio.playWishRise(), this.world.launchWishStar(1), this.world.triggerRipple(0, -56, 1.2), this.ui.closeModal();
  }
  triggerInteract() {
    if (this.ui.isModalOpen() || !this.activeInteractable) return;
    const t = this.activeInteractable;
    switch (this.audio.init(), t.type) {
      case "origin-tree":
        this.recordMemory("mem-tree"), this.audio.playChime(), this.ui.showOriginModal(this.opts.config);
        break;
      case "origin-bench":
        this.seatedBench = !this.seatedBench, this.recordMemory("mem-bench"), this.awardAchievement("stargazer", "Stargazer"), this.ui.showToast(this.seatedBench ? "Sitting quietly — press any move key to stand." : "Stood up.");
        break;
      case "origin-cabin":
        this.recordMemory("mem-cabin"), this.audio.playChime(), this.ui.showOriginCabinModal();
        break;
      case "project":
        this.enterProjectUniverse(t.payload.project);
        break;
      case "workshop":
      case "workshop-builder":
        this.recordMemory("mem-builder"), this.audio.playChime(), this.ui.showWorkshopBuilderModal(this.opts.config);
        break;
      case "workshop-mini-eye":
        this.recordMemory("mem-infinite"), this.save.infiniteLoopSeen = !0, Je(this.save), this.audio.playChime([392, 523.25, 659.25]), this.ui.showInfiniteLoopModal();
        break;
      case "abandoned-pc":
        this.audio.playChime([293.66, 440]), this.ui.showToast('Terminal note: "Click the eye twice if you forget how far curiosity goes."', 4600);
        break;
      case "wishing-well":
        this.audio.playChime([440, 554.37, 659.25]), this.world.triggerRipple(0, -56, 1), this.ui.showWishingWellModal(this.opts.config);
        break;
      case "fragment":
        this.collectFragment(String(t.payload?.fragmentId ?? t.id));
        break;
      case "echo-crystal": {
        const e = String(t.payload?.echoId ?? t.id);
        this.save.echoCrystals.includes(e) || (this.save.echoCrystals.push(e), this.world.setEchoCollected(e), this.audio.playFragmentUnlock(), Je(this.save), this.ui.showToast(`Crimson Echo absorbed (${this.save.echoCrystals.length}/3)`));
        break;
      }
      case "unknown-door":
        this.audio.playChime([220, 261.63, 329.63]), this.ui.showUnknownDoorModal(this.save.fragments);
        break;
      case "sanctuary-core":
        this.audio.playFragmentUnlock(), this.startSecretEnding();
        break;
      case "clock":
        this.recordMemory("mem-clock"), this.awardAchievement("time-traveller", "Time Traveller"), this.ui.showToast("Time flows backwards beside The Workshop.");
        break;
      case "mirror":
        this.toggleOtherSide();
        break;
      case "astronaut":
        this.recordMemory("mem-astro"), this.audio.playChime([392, 523.25]), this.ui.showToast('Static crackles: "Look below the clouds. Something sleeps."', 4600);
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
    if (this.activePortal) {
      this.activePortal.update(n), this.camera.position.set(Math.sin(n * 0.25) * 2.2, 3.6 + Math.sin(n * 0.4) * 0.18, 5.2), this.camera.lookAt(0, 4, -10.5), this.renderer.render(this.activePortal.scene, this.camera), this.rafId = window.requestAnimationFrame((r) => this.loop(r));
      return;
    }
    if (this.secretEnding) {
      const r = this.opts.reducedMotion ? 900 : 5400, o = Math.min(1, (t - this.endingStart) / r), a = 1 - Math.pow(1 - o, 2.4);
      if (this.world.setEndingProgress(a), this.camera.position.set(0, 12 + a * 34, -92 + a * 212), this.camera.lookAt(0, 12 + a * 10, -140), this.camera.fov = this.baseFov + a * 18, this.camera.updateProjectionMatrix(), this.tmpPos.copy(this.camera.position), this.world.update(n, e, this.tmpPos, 0, 0, 1), o > 0.82 && this.ui.fadeToDark(), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), o >= 1) {
        const l = this.save.muted;
        this.dispose(), this.opts.onWakeUp?.({ muted: l, secretSeen: !0, ending: "hidden-truth" });
        return;
      }
      this.rafId = window.requestAnimationFrame((l) => this.loop(l));
      return;
    }
    if (this.wakingUp) {
      const r = Math.min(1, (t - this.wakeStart) / (this.opts.reducedMotion ? 320 : 980));
      if (this.world.setWakeProgress(r), this.camera.fov = this.baseFov + r * 22, this.camera.updateProjectionMatrix(), this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw, 0, 1), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), r >= 1) {
        const o = this.save.muted;
        this.dispose(), this.opts.onWakeUp?.({ muted: o, secretSeen: !1, ending: "awakening" });
        return;
      }
      this.rafId = window.requestAnimationFrame((o) => this.loop(o));
      return;
    }
    const i = this.events.tick(e);
    if (this.world.setEventState(i.id, i.progress), this.fpsSamples.push(e), this.fpsSamples.length >= 60) {
      const r = this.fpsSamples.reduce((o, a) => o + a, 0) / this.fpsSamples.length;
      this.fpsSamples = [], r > 0.036 && this.dprScale > 0.72 && (this.dprScale = Math.max(0.72, this.dprScale - 0.14), this.onResize());
    }
    if (this.presented && !this.ui.isModalOpen() && !this.seatedBench) {
      const r = (this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0) - (this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0) + this.joyVec.y, o = (this.keys.has("KeyD") || this.keys.has("ArrowRight") ? 1 : 0) - (this.keys.has("KeyA") || this.keys.has("ArrowLeft") ? 1 : 0) + this.joyVec.x;
      if (this.flightMode) {
        const a = this.keys.has("ShiftLeft") ? 18 : 11;
        this.player.x += (-Math.sin(this.player.yaw) * r + Math.cos(this.player.yaw) * o) * a * e, this.player.z += (-Math.cos(this.player.yaw) * r - Math.sin(this.player.yaw) * o) * a * e, this.keys.has("Space") && (this.player.y += 9 * e), this.keys.has("KeyC") && (this.player.y -= 9 * e), this.player.y = Math.max(-10, Math.min(48, this.player.y)), this.player.movingSpeed = Math.hypot(r, o) * a;
      } else
        this.physics.step(this.player, {
          forward: Math.max(-1, Math.min(1, r)),
          right: Math.max(-1, Math.min(1, o)),
          sprint: this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touchSprint,
          jumpPressed: this.keys.has("Space") || this.touchJump
        }, e, () => {
          this.ui.fadeToDark(), this.ui.showToast("You drifted into the clouds — waking back at The Origin."), window.setTimeout(() => {
            this.player.x = _s.x, this.player.y = _s.y, this.player.z = _s.z, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.respawning = !1, this.ui.revealScene();
          }, 520);
        });
    }
    if (this.stillSeconds = this.player.movingSpeed < 0.25 && this.presented ? this.stillSeconds + e : 0, this.rippleTimer += e, this.rippleTimer > 1.8 && this.player.movingSpeed > 1 && !this.flightMode && (this.rippleTimer = 0, this.world.triggerRipple(this.player.x, this.player.z, 0.72)), this.seatedBench)
      this.camera.position.lerp(new b(this.world.benchWorldPos.x, this.world.benchWorldPos.y + 1.4, this.world.benchWorldPos.z), Math.min(1, e * 3)), this.camera.lookAt(0, 6.2, -78);
    else {
      const r = !this.flightMode && this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion ? Math.sin(this.player.bobPhase) * 0.055 : Math.sin(n * 1.1) * 0.02;
      this.camera.position.set(this.player.x, this.player.y + Do + r, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch;
    }
    if (this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw, this.stillSeconds, this.slowTime ? 0.25 : 1), this.presented) {
      this.audio.updateListener(this.player.x, this.player.y + Do, this.player.z, -Math.sin(this.player.yaw), -Math.cos(this.player.yaw)), this.audio.tickFootsteps(e, this.flightMode ? 0 : this.player.movingSpeed, this.player.grounded);
      let r = null, o = 1 / 0;
      for (const c of this.world.islands) {
        const h = Math.hypot(this.player.x - c.x, this.player.z - c.z);
        h <= c.radius + 2.5 && h < o && (o = h, r = c);
      }
      r && (this.ui.showZoneBanner(r), this.world.lumi.setIslandColor(r.color), Ro.includes(r.id) && !this.save.discoveredIslands.includes(r.id) && (this.save.discoveredIslands.push(r.id), this.save.discoveredIslands.filter((h) => Ro.includes(h)).length >= Ro.length && this.awardAchievement("wanderer", "The Wanderer"), Je(this.save))), this.ui.updateMap(this.player.x, this.player.z, this.player.yaw), this.lookFwd.set(-Math.sin(this.player.yaw), 0, -Math.cos(this.player.yaw)).normalize();
      let a = null, l = 1 / 0;
      for (const c of this.world.interactables) {
        if (!c.active) continue;
        const h = Math.hypot(this.player.x - c.x, this.player.y + 1.2 - c.y, this.player.z - c.z);
        if (h > c.radius) continue;
        this.toItem.set(c.x - this.player.x, 0, c.z - this.player.z);
        const u = this.toItem.length(), f = u > 0.3 ? this.toItem.divideScalar(u).dot(this.lookFwd) : 1;
        if (f < 0.05 && h > 1.8) continue;
        const g = h * (1.25 - f * 0.45);
        g < l && (l = g, a = c);
      }
      if (a?.id === "unknown-door") {
        const c = Math.max(0, hn.length - this.save.fragments.length);
        a = { ...a, prompt: `Collect ${c} more Iris fragment${c === 1 ? "" : "s"} (${this.save.fragments.length}/${hn.length})` };
      }
      this.activeInteractable = a, this.ui.setTargetInteractable(a);
    }
    this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), this.readyFired || (this.readyFired = !0, this.opts.onReady?.()), this.rafId = window.requestAnimationFrame((r) => this.loop(r));
  }
  wakeUp(t = "awakening") {
    this.disposed || this.wakingUp || this.secretEnding || (this.exitProjectUniverse(), this.wakingUp = !0, this.wakeStart = performance.now(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.audio.playPortalWhoosh(!0), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.fadeToDark());
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.exitProjectUniverse(), window.cancelAnimationFrame(this.rafId), this.clockHintTimer !== null && window.clearTimeout(this.clockHintTimer), this.arrivalTimer !== null && window.clearTimeout(this.arrivalTimer), this.arrivalTitleTimer !== null && window.clearTimeout(this.arrivalTitleTimer), window.removeEventListener("keydown", this.boundKeyDown), window.removeEventListener("keyup", this.boundKeyUp), window.removeEventListener("resize", this.boundResize), document.removeEventListener("pointerlockchange", this.boundPointerLockChange), document.removeEventListener("mousemove", this.boundMouseMove), window.removeEventListener("mouseup", this.boundMouseUp), this.ui.canvas.removeEventListener("webglcontextlost", this.boundContextLost), this.envRT?.dispose(), this.world.dispose(), this.audio.dispose(), this.composer?.dispose(), this.renderer.dispose(), this.ui.dispose(), delete window.__IRIS_WORLD__);
  }
}
function A_() {
  if (typeof window > "u" || typeof document > "u") return !1;
  try {
    const t = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: !1 });
    return !!(t && typeof WebGL2RenderingContext < "u" && t instanceof WebGL2RenderingContext);
  } catch {
    return !1;
  }
}
function L_() {
  return A_();
}
function F_(s) {
  return new T_(s);
}
export {
  A_ as isWebGL2Available,
  L_ as isWebGLAvailable,
  F_ as launchDreamWorld
};
