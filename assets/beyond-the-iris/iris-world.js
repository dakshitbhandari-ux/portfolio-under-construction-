/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Be = "srgb", si = "srgb-linear", Zs = "linear", ue = "srgb";
const ta = "300 es";
class Ii {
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
const ke = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], er = Math.PI / 180, Xs = 180 / Math.PI;
function zn() {
  const s = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (ke[s & 255] + ke[s >> 8 & 255] + ke[s >> 16 & 255] + ke[s >> 24 & 255] + "-" + ke[t & 255] + ke[t >> 8 & 255] + "-" + ke[t >> 16 & 15 | 64] + ke[t >> 24 & 255] + "-" + ke[e & 63 | 128] + ke[e >> 8 & 255] + "-" + ke[e >> 16 & 255] + ke[e >> 24 & 255] + ke[n & 255] + ke[n >> 8 & 255] + ke[n >> 16 & 255] + ke[n >> 24 & 255]).toLowerCase();
}
function Re(s, t, e) {
  return Math.max(t, Math.min(e, s));
}
function Wo(s, t) {
  return (s % t + t) % t;
}
function nr(s, t, e) {
  return (1 - e) * s + e * t;
}
function vn(s, t) {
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
class ct {
  constructor(t = 0, e = 0) {
    ct.prototype.isVector2 = !0, this.x = t, this.y = e;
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
    return Math.acos(Re(n, -1, 1));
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
class $t {
  constructor(t, e, n, i, r, a, o, c, l) {
    $t.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, i, r, a, o, c, l);
  }
  set(t, e, n, i, r, a, o, c, l) {
    const h = this.elements;
    return h[0] = t, h[1] = i, h[2] = o, h[3] = e, h[4] = r, h[5] = c, h[6] = n, h[7] = a, h[8] = l, this;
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
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[3], c = n[6], l = n[1], h = n[4], u = n[7], p = n[2], f = n[5], g = n[8], M = i[0], m = i[3], d = i[6], S = i[1], w = i[4], _ = i[7], D = i[2], A = i[5], P = i[8];
    return r[0] = a * M + o * S + c * D, r[3] = a * m + o * w + c * A, r[6] = a * d + o * _ + c * P, r[1] = l * M + h * S + u * D, r[4] = l * m + h * w + u * A, r[7] = l * d + h * _ + u * P, r[2] = p * M + f * S + g * D, r[5] = p * m + f * w + g * A, r[8] = p * d + f * _ + g * P, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8];
    return e * a * h - e * o * l - n * r * h + n * o * c + i * r * l - i * a * c;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8], u = h * a - o * l, p = o * c - h * r, f = l * r - a * c, g = e * u + n * p + i * f;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const M = 1 / g;
    return t[0] = u * M, t[1] = (i * l - h * n) * M, t[2] = (o * n - i * a) * M, t[3] = p * M, t[4] = (h * e - i * c) * M, t[5] = (i * r - o * e) * M, t[6] = f * M, t[7] = (n * c - l * e) * M, t[8] = (a * e - n * r) * M, this;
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
    const c = Math.cos(r), l = Math.sin(r);
    return this.set(
      n * c,
      n * l,
      -n * (c * a + l * o) + a + t,
      -i * l,
      i * c,
      -i * (-l * a + c * o) + o + e,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, e) {
    return this.premultiply(ir.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(ir.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(ir.makeTranslation(t, e)), this;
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
const ir = /* @__PURE__ */ new $t();
function uo(s) {
  for (let t = s.length - 1; t >= 0; --t)
    if (s[t] >= 65535) return !0;
  return !1;
}
function is(s) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s);
}
function Xo() {
  const s = is("canvas");
  return s.style.display = "block", s;
}
const ea = {};
function Ki(s) {
  s in ea || (ea[s] = !0, console.warn(s));
}
function qo(s, t, e) {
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
function Yo(s) {
  const t = s.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function $o(s) {
  const t = s.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const ie = {
  enabled: !0,
  workingColorSpace: si,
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
    return this.enabled === !1 || t === e || !t || !e || (this.spaces[t].transfer === ue && (s.r = Pn(s.r), s.g = Pn(s.g), s.b = Pn(s.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (s.applyMatrix3(this.spaces[t].toXYZ), s.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === ue && (s.r = Ri(s.r), s.g = Ri(s.g), s.b = Ri(s.b))), s;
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
    return s === "" ? Zs : this.spaces[s].transfer;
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
function Pn(s) {
  return s < 0.04045 ? s * 0.0773993808 : Math.pow(s * 0.9478672986 + 0.0521327014, 2.4);
}
function Ri(s) {
  return s < 31308e-7 ? s * 12.92 : 1.055 * Math.pow(s, 0.41666) - 0.055;
}
const na = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], ia = [0.2126, 0.7152, 0.0722], sa = [0.3127, 0.329], ra = /* @__PURE__ */ new $t().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), aa = /* @__PURE__ */ new $t().set(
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
  [si]: {
    primaries: na,
    whitePoint: sa,
    transfer: Zs,
    toXYZ: ra,
    fromXYZ: aa,
    luminanceCoefficients: ia,
    workingColorSpaceConfig: { unpackColorSpace: Be },
    outputColorSpaceConfig: { drawingBufferColorSpace: Be }
  },
  [Be]: {
    primaries: na,
    whitePoint: sa,
    transfer: ue,
    toXYZ: ra,
    fromXYZ: aa,
    luminanceCoefficients: ia,
    outputColorSpaceConfig: { drawingBufferColorSpace: Be }
  }
});
let ci;
class jo {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      ci === void 0 && (ci = is("canvas")), ci.width = t.width, ci.height = t.height;
      const n = ci.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = ci;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = is("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const i = n.getImageData(0, 0, t.width, t.height), r = i.data;
      for (let a = 0; a < r.length; a++)
        r[a] = Pn(r[a] / 255) * 255;
      return n.putImageData(i, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(Pn(e[n] / 255) * 255) : e[n] = Pn(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let Ko = 0;
class fo {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Ko++ }), this.uuid = zn(), this.data = t, this.dataReady = !0, this.version = 0;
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
          i[a].isDataTexture ? r.push(sr(i[a].image)) : r.push(sr(i[a]));
      } else
        r = sr(i);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function sr(s) {
  return typeof HTMLImageElement < "u" && s instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s instanceof ImageBitmap ? jo.getDataURL(s) : s.data ? {
    data: Array.from(s.data),
    width: s.width,
    height: s.height,
    type: s.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Zo = 0;
class Oe extends Ii {
  constructor(t = Oe.DEFAULT_IMAGE, e = Oe.DEFAULT_MAPPING, n = 1001, i = 1001, r = 1006, a = 1008, o = 1023, c = 1009, l = Oe.DEFAULT_ANISOTROPY, h = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Zo++ }), this.uuid = zn(), this.name = "", this.source = new fo(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = a, this.anisotropy = l, this.format = o, this.internalFormat = null, this.type = c, this.offset = new ct(0, 0), this.repeat = new ct(1, 1), this.center = new ct(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new $t(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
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
Oe.DEFAULT_IMAGE = null;
Oe.DEFAULT_MAPPING = 300;
Oe.DEFAULT_ANISOTROPY = 1;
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
    const c = t.elements, l = c[0], h = c[4], u = c[8], p = c[1], f = c[5], g = c[9], M = c[2], m = c[6], d = c[10];
    if (Math.abs(h - p) < 0.01 && Math.abs(u - M) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + p) < 0.1 && Math.abs(u + M) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(l + f + d - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const w = (l + 1) / 2, _ = (f + 1) / 2, D = (d + 1) / 2, A = (h + p) / 4, P = (u + M) / 4, T = (g + m) / 4;
      return w > _ && w > D ? w < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(w), i = A / n, r = P / n) : _ > D ? _ < 0.01 ? (n = 0.707106781, i = 0, r = 0.707106781) : (i = Math.sqrt(_), n = A / i, r = T / i) : D < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(D), n = P / r, i = T / r), this.set(n, i, r, e), this;
    }
    let S = Math.sqrt((m - g) * (m - g) + (u - M) * (u - M) + (p - h) * (p - h));
    return Math.abs(S) < 1e-3 && (S = 1), this.x = (m - g) / S, this.y = (u - M) / S, this.z = (p - h) / S, this.w = Math.acos((l + f + d - 1) / 2), this;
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
class Jo extends Ii {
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
    const r = new Oe(i, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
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
    return this.texture.source = new fo(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class sn extends Jo {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class po extends Oe {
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
class Qo extends Oe {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class as {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = i;
  }
  static slerpFlat(t, e, n, i, r, a, o) {
    let c = n[i + 0], l = n[i + 1], h = n[i + 2], u = n[i + 3];
    const p = r[a + 0], f = r[a + 1], g = r[a + 2], M = r[a + 3];
    if (o === 0) {
      t[e + 0] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (o === 1) {
      t[e + 0] = p, t[e + 1] = f, t[e + 2] = g, t[e + 3] = M;
      return;
    }
    if (u !== M || c !== p || l !== f || h !== g) {
      let m = 1 - o;
      const d = c * p + l * f + h * g + u * M, S = d >= 0 ? 1 : -1, w = 1 - d * d;
      if (w > Number.EPSILON) {
        const D = Math.sqrt(w), A = Math.atan2(D, d * S);
        m = Math.sin(m * A) / D, o = Math.sin(o * A) / D;
      }
      const _ = o * S;
      if (c = c * m + p * _, l = l * m + f * _, h = h * m + g * _, u = u * m + M * _, m === 1 - o) {
        const D = 1 / Math.sqrt(c * c + l * l + h * h + u * u);
        c *= D, l *= D, h *= D, u *= D;
      }
    }
    t[e] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, i, r, a) {
    const o = n[i], c = n[i + 1], l = n[i + 2], h = n[i + 3], u = r[a], p = r[a + 1], f = r[a + 2], g = r[a + 3];
    return t[e] = o * g + h * u + c * f - l * p, t[e + 1] = c * g + h * p + l * u - o * f, t[e + 2] = l * g + h * f + o * p - c * u, t[e + 3] = h * g - o * u - c * p - l * f, t;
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
    const n = t._x, i = t._y, r = t._z, a = t._order, o = Math.cos, c = Math.sin, l = o(n / 2), h = o(i / 2), u = o(r / 2), p = c(n / 2), f = c(i / 2), g = c(r / 2);
    switch (a) {
      case "XYZ":
        this._x = p * h * u + l * f * g, this._y = l * f * u - p * h * g, this._z = l * h * g + p * f * u, this._w = l * h * u - p * f * g;
        break;
      case "YXZ":
        this._x = p * h * u + l * f * g, this._y = l * f * u - p * h * g, this._z = l * h * g - p * f * u, this._w = l * h * u + p * f * g;
        break;
      case "ZXY":
        this._x = p * h * u - l * f * g, this._y = l * f * u + p * h * g, this._z = l * h * g + p * f * u, this._w = l * h * u - p * f * g;
        break;
      case "ZYX":
        this._x = p * h * u - l * f * g, this._y = l * f * u + p * h * g, this._z = l * h * g - p * f * u, this._w = l * h * u + p * f * g;
        break;
      case "YZX":
        this._x = p * h * u + l * f * g, this._y = l * f * u + p * h * g, this._z = l * h * g - p * f * u, this._w = l * h * u - p * f * g;
        break;
      case "XZY":
        this._x = p * h * u - l * f * g, this._y = l * f * u - p * h * g, this._z = l * h * g + p * f * u, this._w = l * h * u + p * f * g;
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
    const e = t.elements, n = e[0], i = e[4], r = e[8], a = e[1], o = e[5], c = e[9], l = e[2], h = e[6], u = e[10], p = n + o + u;
    if (p > 0) {
      const f = 0.5 / Math.sqrt(p + 1);
      this._w = 0.25 / f, this._x = (h - c) * f, this._y = (r - l) * f, this._z = (a - i) * f;
    } else if (n > o && n > u) {
      const f = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - c) / f, this._x = 0.25 * f, this._y = (i + a) / f, this._z = (r + l) / f;
    } else if (o > u) {
      const f = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - l) / f, this._x = (i + a) / f, this._y = 0.25 * f, this._z = (c + h) / f;
    } else {
      const f = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - i) / f, this._x = (r + l) / f, this._y = (c + h) / f, this._z = 0.25 * f;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Re(this.dot(t), -1, 1)));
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
    const n = t._x, i = t._y, r = t._z, a = t._w, o = e._x, c = e._y, l = e._z, h = e._w;
    return this._x = n * h + a * o + i * l - r * c, this._y = i * h + a * c + r * o - n * l, this._z = r * h + a * l + n * c - i * o, this._w = a * h - n * o - i * c - r * l, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, i = this._y, r = this._z, a = this._w;
    let o = a * t._w + n * t._x + i * t._y + r * t._z;
    if (o < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, o = -o) : this.copy(t), o >= 1)
      return this._w = a, this._x = n, this._y = i, this._z = r, this;
    const c = 1 - o * o;
    if (c <= Number.EPSILON) {
      const f = 1 - e;
      return this._w = f * a + e * this._w, this._x = f * n + e * this._x, this._y = f * i + e * this._y, this._z = f * r + e * this._z, this.normalize(), this;
    }
    const l = Math.sqrt(c), h = Math.atan2(l, o), u = Math.sin((1 - e) * h) / l, p = Math.sin(e * h) / l;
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
class C {
  constructor(t = 0, e = 0, n = 0) {
    C.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n;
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
    return this.applyQuaternion(oa.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(oa.setFromAxisAngle(t, e));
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
    const e = this.x, n = this.y, i = this.z, r = t.x, a = t.y, o = t.z, c = t.w, l = 2 * (a * i - o * n), h = 2 * (o * e - r * i), u = 2 * (r * n - a * e);
    return this.x = e + c * l + a * u - o * h, this.y = n + c * h + o * l - r * u, this.z = i + c * u + r * h - a * l, this;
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
    const n = t.x, i = t.y, r = t.z, a = e.x, o = e.y, c = e.z;
    return this.x = i * c - r * o, this.y = r * a - n * c, this.z = n * o - i * a, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return rr.copy(this).projectOnVector(t), this.sub(rr);
  }
  reflect(t) {
    return this.sub(rr.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Re(n, -1, 1));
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
const rr = /* @__PURE__ */ new C(), oa = /* @__PURE__ */ new as();
class ri {
  constructor(t = new C(1 / 0, 1 / 0, 1 / 0), e = new C(-1 / 0, -1 / 0, -1 / 0)) {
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
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), hs.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), hs.copy(n.boundingBox)), hs.applyMatrix4(t.matrixWorld), this.union(hs);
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
    this.getCenter(ki), us.subVectors(this.max, ki), hi.subVectors(t.a, ki), ui.subVectors(t.b, ki), di.subVectors(t.c, ki), In.subVectors(ui, hi), Fn.subVectors(di, ui), qn.subVectors(hi, di);
    let e = [
      0,
      -In.z,
      In.y,
      0,
      -Fn.z,
      Fn.y,
      0,
      -qn.z,
      qn.y,
      In.z,
      0,
      -In.x,
      Fn.z,
      0,
      -Fn.x,
      qn.z,
      0,
      -qn.x,
      -In.y,
      In.x,
      0,
      -Fn.y,
      Fn.x,
      0,
      -qn.y,
      qn.x,
      0
    ];
    return !ar(e, hi, ui, di, us) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !ar(e, hi, ui, di, us)) ? !1 : (ds.crossVectors(In, Fn), e = [ds.x, ds.y, ds.z], ar(e, hi, ui, di, us));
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
    return this.isEmpty() ? this : (bn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), bn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), bn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), bn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), bn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), bn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), bn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), bn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(bn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const bn = [
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C()
], an = /* @__PURE__ */ new C(), hs = /* @__PURE__ */ new ri(), hi = /* @__PURE__ */ new C(), ui = /* @__PURE__ */ new C(), di = /* @__PURE__ */ new C(), In = /* @__PURE__ */ new C(), Fn = /* @__PURE__ */ new C(), qn = /* @__PURE__ */ new C(), ki = /* @__PURE__ */ new C(), us = /* @__PURE__ */ new C(), ds = /* @__PURE__ */ new C(), Yn = /* @__PURE__ */ new C();
function ar(s, t, e, n, i) {
  for (let r = 0, a = s.length - 3; r <= a; r += 3) {
    Yn.fromArray(s, r);
    const o = i.x * Math.abs(Yn.x) + i.y * Math.abs(Yn.y) + i.z * Math.abs(Yn.z), c = t.dot(Yn), l = e.dot(Yn), h = n.dot(Yn);
    if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > o)
      return !1;
  }
  return !0;
}
const tl = /* @__PURE__ */ new ri(), zi = /* @__PURE__ */ new C(), or = /* @__PURE__ */ new C();
class Fi {
  constructor(t = new C(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : tl.setFromPoints(t).getCenter(n);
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
    zi.subVectors(t, this.center);
    const e = zi.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), i = (n - this.radius) * 0.5;
      this.center.addScaledVector(zi, i / n), this.radius += i;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (or.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(zi.copy(t.center).add(or)), this.expandByPoint(zi.copy(t.center).sub(or))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const wn = /* @__PURE__ */ new C(), lr = /* @__PURE__ */ new C(), fs = /* @__PURE__ */ new C(), Un = /* @__PURE__ */ new C(), cr = /* @__PURE__ */ new C(), ps = /* @__PURE__ */ new C(), hr = /* @__PURE__ */ new C();
class mo {
  constructor(t = new C(), e = new C(0, 0, -1)) {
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
    return this.origin.copy(this.at(t, wn)), this;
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
    const e = wn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (wn.copy(this.origin).addScaledVector(this.direction, e), wn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, i) {
    lr.copy(t).add(e).multiplyScalar(0.5), fs.copy(e).sub(t).normalize(), Un.copy(this.origin).sub(lr);
    const r = t.distanceTo(e) * 0.5, a = -this.direction.dot(fs), o = Un.dot(this.direction), c = -Un.dot(fs), l = Un.lengthSq(), h = Math.abs(1 - a * a);
    let u, p, f, g;
    if (h > 0)
      if (u = a * c - o, p = a * o - c, g = r * h, u >= 0)
        if (p >= -g)
          if (p <= g) {
            const M = 1 / h;
            u *= M, p *= M, f = u * (u + a * p + 2 * o) + p * (a * u + p + 2 * c) + l;
          } else
            p = r, u = Math.max(0, -(a * p + o)), f = -u * u + p * (p + 2 * c) + l;
        else
          p = -r, u = Math.max(0, -(a * p + o)), f = -u * u + p * (p + 2 * c) + l;
      else
        p <= -g ? (u = Math.max(0, -(-a * r + o)), p = u > 0 ? -r : Math.min(Math.max(-r, -c), r), f = -u * u + p * (p + 2 * c) + l) : p <= g ? (u = 0, p = Math.min(Math.max(-r, -c), r), f = p * (p + 2 * c) + l) : (u = Math.max(0, -(a * r + o)), p = u > 0 ? r : Math.min(Math.max(-r, -c), r), f = -u * u + p * (p + 2 * c) + l);
    else
      p = a > 0 ? -r : r, u = Math.max(0, -(a * p + o)), f = -u * u + p * (p + 2 * c) + l;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(lr).addScaledVector(fs, p), f;
  }
  intersectSphere(t, e) {
    wn.subVectors(t.center, this.origin);
    const n = wn.dot(this.direction), i = wn.dot(wn) - n * n, r = t.radius * t.radius;
    if (i > r) return null;
    const a = Math.sqrt(r - i), o = n - a, c = n + a;
    return c < 0 ? null : o < 0 ? this.at(c, e) : this.at(o, e);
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
    let n, i, r, a, o, c;
    const l = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, p = this.origin;
    return l >= 0 ? (n = (t.min.x - p.x) * l, i = (t.max.x - p.x) * l) : (n = (t.max.x - p.x) * l, i = (t.min.x - p.x) * l), h >= 0 ? (r = (t.min.y - p.y) * h, a = (t.max.y - p.y) * h) : (r = (t.max.y - p.y) * h, a = (t.min.y - p.y) * h), n > a || r > i || ((r > n || isNaN(n)) && (n = r), (a < i || isNaN(i)) && (i = a), u >= 0 ? (o = (t.min.z - p.z) * u, c = (t.max.z - p.z) * u) : (o = (t.max.z - p.z) * u, c = (t.min.z - p.z) * u), n > c || o > i) || ((o > n || n !== n) && (n = o), (c < i || i !== i) && (i = c), i < 0) ? null : this.at(n >= 0 ? n : i, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, wn) !== null;
  }
  intersectTriangle(t, e, n, i, r) {
    cr.subVectors(e, t), ps.subVectors(n, t), hr.crossVectors(cr, ps);
    let a = this.direction.dot(hr), o;
    if (a > 0) {
      if (i) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    Un.subVectors(this.origin, t);
    const c = o * this.direction.dot(ps.crossVectors(Un, ps));
    if (c < 0)
      return null;
    const l = o * this.direction.dot(cr.cross(Un));
    if (l < 0 || c + l > a)
      return null;
    const h = -o * Un.dot(hr);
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
  constructor(t, e, n, i, r, a, o, c, l, h, u, p, f, g, M, m) {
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
    ], t !== void 0 && this.set(t, e, n, i, r, a, o, c, l, h, u, p, f, g, M, m);
  }
  set(t, e, n, i, r, a, o, c, l, h, u, p, f, g, M, m) {
    const d = this.elements;
    return d[0] = t, d[4] = e, d[8] = n, d[12] = i, d[1] = r, d[5] = a, d[9] = o, d[13] = c, d[2] = l, d[6] = h, d[10] = u, d[14] = p, d[3] = f, d[7] = g, d[11] = M, d[15] = m, this;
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
    const e = this.elements, n = t.elements, i = 1 / fi.setFromMatrixColumn(t, 0).length(), r = 1 / fi.setFromMatrixColumn(t, 1).length(), a = 1 / fi.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, i = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), c = Math.cos(i), l = Math.sin(i), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const p = a * h, f = a * u, g = o * h, M = o * u;
      e[0] = c * h, e[4] = -c * u, e[8] = l, e[1] = f + g * l, e[5] = p - M * l, e[9] = -o * c, e[2] = M - p * l, e[6] = g + f * l, e[10] = a * c;
    } else if (t.order === "YXZ") {
      const p = c * h, f = c * u, g = l * h, M = l * u;
      e[0] = p + M * o, e[4] = g * o - f, e[8] = a * l, e[1] = a * u, e[5] = a * h, e[9] = -o, e[2] = f * o - g, e[6] = M + p * o, e[10] = a * c;
    } else if (t.order === "ZXY") {
      const p = c * h, f = c * u, g = l * h, M = l * u;
      e[0] = p - M * o, e[4] = -a * u, e[8] = g + f * o, e[1] = f + g * o, e[5] = a * h, e[9] = M - p * o, e[2] = -a * l, e[6] = o, e[10] = a * c;
    } else if (t.order === "ZYX") {
      const p = a * h, f = a * u, g = o * h, M = o * u;
      e[0] = c * h, e[4] = g * l - f, e[8] = p * l + M, e[1] = c * u, e[5] = M * l + p, e[9] = f * l - g, e[2] = -l, e[6] = o * c, e[10] = a * c;
    } else if (t.order === "YZX") {
      const p = a * c, f = a * l, g = o * c, M = o * l;
      e[0] = c * h, e[4] = M - p * u, e[8] = g * u + f, e[1] = u, e[5] = a * h, e[9] = -o * h, e[2] = -l * h, e[6] = f * u + g, e[10] = p - M * u;
    } else if (t.order === "XZY") {
      const p = a * c, f = a * l, g = o * c, M = o * l;
      e[0] = c * h, e[4] = -u, e[8] = l * h, e[1] = p * u + M, e[5] = a * h, e[9] = f * u - g, e[2] = g * u - f, e[6] = o * h, e[10] = M * u + p;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(el, t, nl);
  }
  lookAt(t, e, n) {
    const i = this.elements;
    return Ke.subVectors(t, e), Ke.lengthSq() === 0 && (Ke.z = 1), Ke.normalize(), Nn.crossVectors(n, Ke), Nn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ke.x += 1e-4 : Ke.z += 1e-4, Ke.normalize(), Nn.crossVectors(n, Ke)), Nn.normalize(), ms.crossVectors(Ke, Nn), i[0] = Nn.x, i[4] = ms.x, i[8] = Ke.x, i[1] = Nn.y, i[5] = ms.y, i[9] = Ke.y, i[2] = Nn.z, i[6] = ms.z, i[10] = Ke.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[4], c = n[8], l = n[12], h = n[1], u = n[5], p = n[9], f = n[13], g = n[2], M = n[6], m = n[10], d = n[14], S = n[3], w = n[7], _ = n[11], D = n[15], A = i[0], P = i[4], T = i[8], y = i[12], x = i[1], R = i[5], U = i[9], L = i[13], I = i[2], V = i[6], G = i[10], $ = i[14], W = i[3], nt = i[7], ot = i[11], Tt = i[15];
    return r[0] = a * A + o * x + c * I + l * W, r[4] = a * P + o * R + c * V + l * nt, r[8] = a * T + o * U + c * G + l * ot, r[12] = a * y + o * L + c * $ + l * Tt, r[1] = h * A + u * x + p * I + f * W, r[5] = h * P + u * R + p * V + f * nt, r[9] = h * T + u * U + p * G + f * ot, r[13] = h * y + u * L + p * $ + f * Tt, r[2] = g * A + M * x + m * I + d * W, r[6] = g * P + M * R + m * V + d * nt, r[10] = g * T + M * U + m * G + d * ot, r[14] = g * y + M * L + m * $ + d * Tt, r[3] = S * A + w * x + _ * I + D * W, r[7] = S * P + w * R + _ * V + D * nt, r[11] = S * T + w * U + _ * G + D * ot, r[15] = S * y + w * L + _ * $ + D * Tt, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], i = t[8], r = t[12], a = t[1], o = t[5], c = t[9], l = t[13], h = t[2], u = t[6], p = t[10], f = t[14], g = t[3], M = t[7], m = t[11], d = t[15];
    return g * (+r * c * u - i * l * u - r * o * p + n * l * p + i * o * f - n * c * f) + M * (+e * c * f - e * l * p + r * a * p - i * a * f + i * l * h - r * c * h) + m * (+e * l * u - e * o * f - r * a * u + n * a * f + r * o * h - n * l * h) + d * (-i * o * h - e * c * u + e * o * p + i * a * u - n * a * p + n * c * h);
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
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8], u = t[9], p = t[10], f = t[11], g = t[12], M = t[13], m = t[14], d = t[15], S = u * m * l - M * p * l + M * c * f - o * m * f - u * c * d + o * p * d, w = g * p * l - h * m * l - g * c * f + a * m * f + h * c * d - a * p * d, _ = h * M * l - g * u * l + g * o * f - a * M * f - h * o * d + a * u * d, D = g * u * c - h * M * c - g * o * p + a * M * p + h * o * m - a * u * m, A = e * S + n * w + i * _ + r * D;
    if (A === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const P = 1 / A;
    return t[0] = S * P, t[1] = (M * p * r - u * m * r - M * i * f + n * m * f + u * i * d - n * p * d) * P, t[2] = (o * m * r - M * c * r + M * i * l - n * m * l - o * i * d + n * c * d) * P, t[3] = (u * c * r - o * p * r - u * i * l + n * p * l + o * i * f - n * c * f) * P, t[4] = w * P, t[5] = (h * m * r - g * p * r + g * i * f - e * m * f - h * i * d + e * p * d) * P, t[6] = (g * c * r - a * m * r - g * i * l + e * m * l + a * i * d - e * c * d) * P, t[7] = (a * p * r - h * c * r + h * i * l - e * p * l - a * i * f + e * c * f) * P, t[8] = _ * P, t[9] = (g * u * r - h * M * r - g * n * f + e * M * f + h * n * d - e * u * d) * P, t[10] = (a * M * r - g * o * r + g * n * l - e * M * l - a * n * d + e * o * d) * P, t[11] = (h * o * r - a * u * r - h * n * l + e * u * l + a * n * f - e * o * f) * P, t[12] = D * P, t[13] = (h * M * i - g * u * i + g * n * p - e * M * p - h * n * m + e * u * m) * P, t[14] = (g * o * i - a * M * i - g * n * c + e * M * c + a * n * m - e * o * m) * P, t[15] = (a * u * i - h * o * i + h * n * c - e * u * c - a * n * p + e * o * p) * P, this;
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
    const n = Math.cos(e), i = Math.sin(e), r = 1 - n, a = t.x, o = t.y, c = t.z, l = r * a, h = r * o;
    return this.set(
      l * a + n,
      l * o - i * c,
      l * c + i * o,
      0,
      l * o + i * c,
      h * o + n,
      h * c - i * a,
      0,
      l * c - i * o,
      h * c + i * a,
      r * c * c + n,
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
    const i = this.elements, r = e._x, a = e._y, o = e._z, c = e._w, l = r + r, h = a + a, u = o + o, p = r * l, f = r * h, g = r * u, M = a * h, m = a * u, d = o * u, S = c * l, w = c * h, _ = c * u, D = n.x, A = n.y, P = n.z;
    return i[0] = (1 - (M + d)) * D, i[1] = (f + _) * D, i[2] = (g - w) * D, i[3] = 0, i[4] = (f - _) * A, i[5] = (1 - (p + d)) * A, i[6] = (m + S) * A, i[7] = 0, i[8] = (g + w) * P, i[9] = (m - S) * P, i[10] = (1 - (p + M)) * P, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
  }
  decompose(t, e, n) {
    const i = this.elements;
    let r = fi.set(i[0], i[1], i[2]).length();
    const a = fi.set(i[4], i[5], i[6]).length(), o = fi.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (r = -r), t.x = i[12], t.y = i[13], t.z = i[14], on.copy(this);
    const l = 1 / r, h = 1 / a, u = 1 / o;
    return on.elements[0] *= l, on.elements[1] *= l, on.elements[2] *= l, on.elements[4] *= h, on.elements[5] *= h, on.elements[6] *= h, on.elements[8] *= u, on.elements[9] *= u, on.elements[10] *= u, e.setFromRotationMatrix(on), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, i, r, a, o = 2e3) {
    const c = this.elements, l = 2 * r / (e - t), h = 2 * r / (n - i), u = (e + t) / (e - t), p = (n + i) / (n - i);
    let f, g;
    if (o === 2e3)
      f = -(a + r) / (a - r), g = -2 * a * r / (a - r);
    else if (o === 2001)
      f = -a / (a - r), g = -a * r / (a - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return c[0] = l, c[4] = 0, c[8] = u, c[12] = 0, c[1] = 0, c[5] = h, c[9] = p, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = f, c[14] = g, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(t, e, n, i, r, a, o = 2e3) {
    const c = this.elements, l = 1 / (e - t), h = 1 / (n - i), u = 1 / (a - r), p = (e + t) * l, f = (n + i) * h;
    let g, M;
    if (o === 2e3)
      g = (a + r) * u, M = -2 * u;
    else if (o === 2001)
      g = r * u, M = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return c[0] = 2 * l, c[4] = 0, c[8] = 0, c[12] = -p, c[1] = 0, c[5] = 2 * h, c[9] = 0, c[13] = -f, c[2] = 0, c[6] = 0, c[10] = M, c[14] = -g, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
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
const fi = /* @__PURE__ */ new C(), on = /* @__PURE__ */ new ce(), el = /* @__PURE__ */ new C(0, 0, 0), nl = /* @__PURE__ */ new C(1, 1, 1), Nn = /* @__PURE__ */ new C(), ms = /* @__PURE__ */ new C(), Ke = /* @__PURE__ */ new C(), la = /* @__PURE__ */ new ce(), ca = /* @__PURE__ */ new as();
class _n {
  constructor(t = 0, e = 0, n = 0, i = _n.DEFAULT_ORDER) {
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
    const i = t.elements, r = i[0], a = i[4], o = i[8], c = i[1], l = i[5], h = i[9], u = i[2], p = i[6], f = i[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Re(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(p, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Re(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Re(p, -1, 1)), Math.abs(p) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, l)) : (this._y = 0, this._z = Math.atan2(c, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Re(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(p, f), this._z = Math.atan2(c, r)) : (this._x = 0, this._z = Math.atan2(-a, l));
        break;
      case "YZX":
        this._z = Math.asin(Re(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-h, l), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, f));
        break;
      case "XZY":
        this._z = Math.asin(-Re(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(p, l), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return la.makeRotationFromQuaternion(t), this.setFromRotationMatrix(la, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return ca.setFromEuler(this), this.setFromQuaternion(ca, t);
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
_n.DEFAULT_ORDER = "XYZ";
class go {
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
let il = 0;
const ha = /* @__PURE__ */ new C(), pi = /* @__PURE__ */ new as(), En = /* @__PURE__ */ new ce(), gs = /* @__PURE__ */ new C(), Gi = /* @__PURE__ */ new C(), sl = /* @__PURE__ */ new C(), rl = /* @__PURE__ */ new as(), ua = /* @__PURE__ */ new C(1, 0, 0), da = /* @__PURE__ */ new C(0, 1, 0), fa = /* @__PURE__ */ new C(0, 0, 1), pa = { type: "added" }, al = { type: "removed" }, mi = { type: "childadded", child: null }, ur = { type: "childremoved", child: null };
class _e extends Ii {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: il++ }), this.uuid = zn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = _e.DEFAULT_UP.clone();
    const t = new C(), e = new _n(), n = new as(), i = new C(1, 1, 1);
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
        value: new ce()
      },
      normalMatrix: {
        value: new $t()
      }
    }), this.matrix = new ce(), this.matrixWorld = new ce(), this.matrixAutoUpdate = _e.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = _e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new go(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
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
    return pi.setFromAxisAngle(t, e), this.quaternion.multiply(pi), this;
  }
  rotateOnWorldAxis(t, e) {
    return pi.setFromAxisAngle(t, e), this.quaternion.premultiply(pi), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(ua, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(da, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(fa, t);
  }
  translateOnAxis(t, e) {
    return ha.copy(t).applyQuaternion(this.quaternion), this.position.add(ha.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(ua, t);
  }
  translateY(t) {
    return this.translateOnAxis(da, t);
  }
  translateZ(t) {
    return this.translateOnAxis(fa, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(En.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? gs.copy(t) : gs.set(t, e, n);
    const i = this.parent;
    this.updateWorldMatrix(!0, !1), Gi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? En.lookAt(Gi, gs, this.up) : En.lookAt(gs, Gi, this.up), this.quaternion.setFromRotationMatrix(En), i && (En.extractRotation(i.matrixWorld), pi.setFromRotationMatrix(En), this.quaternion.premultiply(pi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(pa), mi.child = t, this.dispatchEvent(mi), mi.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(al), ur.child = t, this.dispatchEvent(ur), ur.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), En.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), En.multiply(t.parent.matrixWorld)), t.applyMatrix4(En), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(pa), mi.child = t, this.dispatchEvent(mi), mi.child = null, this;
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
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Gi, t, sl), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Gi, rl, t), t;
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
    function r(o, c) {
      return o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(t)), c.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (i.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      i.geometry = r(t.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const c = o.shapes;
        if (Array.isArray(c))
          for (let l = 0, h = c.length; l < h; l++) {
            const u = c[l];
            r(t.shapes, u);
          }
        else
          r(t.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const o = [];
        for (let c = 0, l = this.material.length; c < l; c++)
          o.push(r(t.materials, this.material[c]));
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
        const c = this.animations[o];
        i.animations.push(r(t.animations, c));
      }
    }
    if (e) {
      const o = a(t.geometries), c = a(t.materials), l = a(t.textures), h = a(t.images), u = a(t.shapes), p = a(t.skeletons), f = a(t.animations), g = a(t.nodes);
      o.length > 0 && (n.geometries = o), c.length > 0 && (n.materials = c), l.length > 0 && (n.textures = l), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), p.length > 0 && (n.skeletons = p), f.length > 0 && (n.animations = f), g.length > 0 && (n.nodes = g);
    }
    return n.object = i, n;
    function a(o) {
      const c = [];
      for (const l in o) {
        const h = o[l];
        delete h.metadata, c.push(h);
      }
      return c;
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
_e.DEFAULT_UP = /* @__PURE__ */ new C(0, 1, 0);
_e.DEFAULT_MATRIX_AUTO_UPDATE = !0;
_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const ln = /* @__PURE__ */ new C(), Tn = /* @__PURE__ */ new C(), dr = /* @__PURE__ */ new C(), An = /* @__PURE__ */ new C(), gi = /* @__PURE__ */ new C(), vi = /* @__PURE__ */ new C(), ma = /* @__PURE__ */ new C(), fr = /* @__PURE__ */ new C(), pr = /* @__PURE__ */ new C(), mr = /* @__PURE__ */ new C(), gr = /* @__PURE__ */ new fe(), vr = /* @__PURE__ */ new fe(), _r = /* @__PURE__ */ new fe();
class nn {
  constructor(t = new C(), e = new C(), n = new C()) {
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
    ln.subVectors(i, e), Tn.subVectors(n, e), dr.subVectors(t, e);
    const a = ln.dot(ln), o = ln.dot(Tn), c = ln.dot(dr), l = Tn.dot(Tn), h = Tn.dot(dr), u = a * l - o * o;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const p = 1 / u, f = (l * c - o * h) * p, g = (a * h - o * c) * p;
    return r.set(1 - f - g, g, f);
  }
  static containsPoint(t, e, n, i) {
    return this.getBarycoord(t, e, n, i, An) === null ? !1 : An.x >= 0 && An.y >= 0 && An.x + An.y <= 1;
  }
  static getInterpolation(t, e, n, i, r, a, o, c) {
    return this.getBarycoord(t, e, n, i, An) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(r, An.x), c.addScaledVector(a, An.y), c.addScaledVector(o, An.z), c);
  }
  static getInterpolatedAttribute(t, e, n, i, r, a) {
    return gr.setScalar(0), vr.setScalar(0), _r.setScalar(0), gr.fromBufferAttribute(t, e), vr.fromBufferAttribute(t, n), _r.fromBufferAttribute(t, i), a.setScalar(0), a.addScaledVector(gr, r.x), a.addScaledVector(vr, r.y), a.addScaledVector(_r, r.z), a;
  }
  static isFrontFacing(t, e, n, i) {
    return ln.subVectors(n, e), Tn.subVectors(t, e), ln.cross(Tn).dot(i) < 0;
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
    return ln.subVectors(this.c, this.b), Tn.subVectors(this.a, this.b), ln.cross(Tn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return nn.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return nn.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, i, r) {
    return nn.getInterpolation(t, this.a, this.b, this.c, e, n, i, r);
  }
  containsPoint(t) {
    return nn.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return nn.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, i = this.b, r = this.c;
    let a, o;
    gi.subVectors(i, n), vi.subVectors(r, n), fr.subVectors(t, n);
    const c = gi.dot(fr), l = vi.dot(fr);
    if (c <= 0 && l <= 0)
      return e.copy(n);
    pr.subVectors(t, i);
    const h = gi.dot(pr), u = vi.dot(pr);
    if (h >= 0 && u <= h)
      return e.copy(i);
    const p = c * u - h * l;
    if (p <= 0 && c >= 0 && h <= 0)
      return a = c / (c - h), e.copy(n).addScaledVector(gi, a);
    mr.subVectors(t, r);
    const f = gi.dot(mr), g = vi.dot(mr);
    if (g >= 0 && f <= g)
      return e.copy(r);
    const M = f * l - c * g;
    if (M <= 0 && l >= 0 && g <= 0)
      return o = l / (l - g), e.copy(n).addScaledVector(vi, o);
    const m = h * g - f * u;
    if (m <= 0 && u - h >= 0 && f - g >= 0)
      return ma.subVectors(r, i), o = (u - h) / (u - h + (f - g)), e.copy(i).addScaledVector(ma, o);
    const d = 1 / (m + M + p);
    return a = M * d, o = p * d, e.copy(n).addScaledVector(gi, a).addScaledVector(vi, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const vo = {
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
}, Bn = { h: 0, s: 0, l: 0 }, vs = { h: 0, s: 0, l: 0 };
function xr(s, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? s + (t - s) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? s + (t - s) * 6 * (2 / 3 - e) : s;
}
class kt {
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
  setHex(t, e = Be) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, ie.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, i = ie.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, ie.toWorkingColorSpace(this, i), this;
  }
  setHSL(t, e, n, i = ie.workingColorSpace) {
    if (t = Wo(t, 1), e = Re(e, 0, 1), n = Re(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = xr(a, r, t + 1 / 3), this.g = xr(a, r, t), this.b = xr(a, r, t - 1 / 3);
    }
    return ie.toWorkingColorSpace(this, i), this;
  }
  setStyle(t, e = Be) {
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
  setColorName(t, e = Be) {
    const n = vo[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Pn(t.r), this.g = Pn(t.g), this.b = Pn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = Ri(t.r), this.g = Ri(t.g), this.b = Ri(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Be) {
    return ie.fromWorkingColorSpace(ze.copy(this), t), Math.round(Re(ze.r * 255, 0, 255)) * 65536 + Math.round(Re(ze.g * 255, 0, 255)) * 256 + Math.round(Re(ze.b * 255, 0, 255));
  }
  getHexString(t = Be) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = ie.workingColorSpace) {
    ie.fromWorkingColorSpace(ze.copy(this), e);
    const n = ze.r, i = ze.g, r = ze.b, a = Math.max(n, i, r), o = Math.min(n, i, r);
    let c, l;
    const h = (o + a) / 2;
    if (o === a)
      c = 0, l = 0;
    else {
      const u = a - o;
      switch (l = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
        case n:
          c = (i - r) / u + (i < r ? 6 : 0);
          break;
        case i:
          c = (r - n) / u + 2;
          break;
        case r:
          c = (n - i) / u + 4;
          break;
      }
      c /= 6;
    }
    return t.h = c, t.s = l, t.l = h, t;
  }
  getRGB(t, e = ie.workingColorSpace) {
    return ie.fromWorkingColorSpace(ze.copy(this), e), t.r = ze.r, t.g = ze.g, t.b = ze.b, t;
  }
  getStyle(t = Be) {
    ie.fromWorkingColorSpace(ze.copy(this), t);
    const e = ze.r, n = ze.g, i = ze.b;
    return t !== Be ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(Bn), this.setHSL(Bn.h + t, Bn.s + e, Bn.l + n);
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
    this.getHSL(Bn), t.getHSL(vs);
    const n = nr(Bn.h, vs.h, e), i = nr(Bn.s, vs.s, e), r = nr(Bn.l, vs.l, e);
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
const ze = /* @__PURE__ */ new kt();
kt.NAMES = vo;
let ol = 0;
class ai extends Ii {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: ol++ }), this.uuid = zn(), this.name = "", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new kt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
        const c = r[o];
        delete c.metadata, a.push(c);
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
class Ie extends ai {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.color = new kt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new _n(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const Rn = /* @__PURE__ */ ll();
function ll() {
  const s = new ArrayBuffer(4), t = new Float32Array(s), e = new Uint32Array(s), n = new Uint32Array(512), i = new Uint32Array(512);
  for (let c = 0; c < 256; ++c) {
    const l = c - 127;
    l < -27 ? (n[c] = 0, n[c | 256] = 32768, i[c] = 24, i[c | 256] = 24) : l < -14 ? (n[c] = 1024 >> -l - 14, n[c | 256] = 1024 >> -l - 14 | 32768, i[c] = -l - 1, i[c | 256] = -l - 1) : l <= 15 ? (n[c] = l + 15 << 10, n[c | 256] = l + 15 << 10 | 32768, i[c] = 13, i[c | 256] = 13) : l < 128 ? (n[c] = 31744, n[c | 256] = 64512, i[c] = 24, i[c | 256] = 24) : (n[c] = 31744, n[c | 256] = 64512, i[c] = 13, i[c | 256] = 13);
  }
  const r = new Uint32Array(2048), a = new Uint32Array(64), o = new Uint32Array(64);
  for (let c = 1; c < 1024; ++c) {
    let l = c << 13, h = 0;
    for (; (l & 8388608) === 0; )
      l <<= 1, h -= 8388608;
    l &= -8388609, h += 947912704, r[c] = l | h;
  }
  for (let c = 1024; c < 2048; ++c)
    r[c] = 939524096 + (c - 1024 << 13);
  for (let c = 1; c < 31; ++c)
    a[c] = c << 23;
  a[31] = 1199570944, a[32] = 2147483648;
  for (let c = 33; c < 63; ++c)
    a[c] = 2147483648 + (c - 32 << 23);
  a[63] = 3347054592;
  for (let c = 1; c < 64; ++c)
    c !== 32 && (o[c] = 1024);
  return {
    floatView: t,
    uint32View: e,
    baseTable: n,
    shiftTable: i,
    mantissaTable: r,
    exponentTable: a,
    offsetTable: o
  };
}
function cl(s) {
  Math.abs(s) > 65504 && console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."), s = Re(s, -65504, 65504), Rn.floatView[0] = s;
  const t = Rn.uint32View[0], e = t >> 23 & 511;
  return Rn.baseTable[e] + ((t & 8388607) >> Rn.shiftTable[e]);
}
function hl(s) {
  const t = s >> 10;
  return Rn.uint32View[0] = Rn.mantissaTable[Rn.offsetTable[t] + (s & 1023)] + Rn.exponentTable[t], Rn.floatView[0];
}
const _s = {
  toHalfFloat: cl,
  fromHalfFloat: hl
}, Ee = /* @__PURE__ */ new C(), xs = /* @__PURE__ */ new ct();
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
        xs.fromBufferAttribute(this, e), xs.applyMatrix3(t), this.setXY(e, xs.x, xs.y);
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
    return this.normalized && (n = vn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = de(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = vn(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = de(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = vn(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = de(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = vn(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = de(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = vn(e, this.array)), e;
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
class _o extends be {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class xo extends be {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class te extends be {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let ul = 0;
const en = /* @__PURE__ */ new ce(), yr = /* @__PURE__ */ new _e(), _i = /* @__PURE__ */ new C(), Ze = /* @__PURE__ */ new ri(), Vi = /* @__PURE__ */ new ri(), De = /* @__PURE__ */ new C();
class ve extends Ii {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: ul++ }), this.uuid = zn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (uo(t) ? xo : _o)(t, 1) : this.index = t, this;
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
      const r = new $t().getNormalMatrix(t);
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
    return yr.lookAt(t), yr.updateMatrix(), this.applyMatrix4(yr.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(_i).negate(), this.translate(_i.x, _i.y, _i.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let i = 0, r = t.length; i < r; i++) {
        const a = t[i];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new te(n, 3));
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
        new C(-1 / 0, -1 / 0, -1 / 0),
        new C(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let n = 0, i = e.length; n < i; n++) {
          const r = e[n];
          Ze.setFromBufferAttribute(r), this.morphTargetsRelative ? (De.addVectors(this.boundingBox.min, Ze.min), this.boundingBox.expandByPoint(De), De.addVectors(this.boundingBox.max, Ze.max), this.boundingBox.expandByPoint(De)) : (this.boundingBox.expandByPoint(Ze.min), this.boundingBox.expandByPoint(Ze.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Fi());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new C(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (Ze.setFromBufferAttribute(t), e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r];
          Vi.setFromBufferAttribute(o), this.morphTargetsRelative ? (De.addVectors(Ze.min, Vi.min), Ze.expandByPoint(De), De.addVectors(Ze.max, Vi.max), Ze.expandByPoint(De)) : (Ze.expandByPoint(Vi.min), Ze.expandByPoint(Vi.max));
        }
      Ze.getCenter(n);
      let i = 0;
      for (let r = 0, a = t.count; r < a; r++)
        De.fromBufferAttribute(t, r), i = Math.max(i, n.distanceToSquared(De));
      if (e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r], c = this.morphTargetsRelative;
          for (let l = 0, h = o.count; l < h; l++)
            De.fromBufferAttribute(o, l), c && (_i.fromBufferAttribute(t, l), De.add(_i)), i = Math.max(i, n.distanceToSquared(De));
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
    const a = this.getAttribute("tangent"), o = [], c = [];
    for (let T = 0; T < n.count; T++)
      o[T] = new C(), c[T] = new C();
    const l = new C(), h = new C(), u = new C(), p = new ct(), f = new ct(), g = new ct(), M = new C(), m = new C();
    function d(T, y, x) {
      l.fromBufferAttribute(n, T), h.fromBufferAttribute(n, y), u.fromBufferAttribute(n, x), p.fromBufferAttribute(r, T), f.fromBufferAttribute(r, y), g.fromBufferAttribute(r, x), h.sub(l), u.sub(l), f.sub(p), g.sub(p);
      const R = 1 / (f.x * g.y - g.x * f.y);
      isFinite(R) && (M.copy(h).multiplyScalar(g.y).addScaledVector(u, -f.y).multiplyScalar(R), m.copy(u).multiplyScalar(f.x).addScaledVector(h, -g.x).multiplyScalar(R), o[T].add(M), o[y].add(M), o[x].add(M), c[T].add(m), c[y].add(m), c[x].add(m));
    }
    let S = this.groups;
    S.length === 0 && (S = [{
      start: 0,
      count: t.count
    }]);
    for (let T = 0, y = S.length; T < y; ++T) {
      const x = S[T], R = x.start, U = x.count;
      for (let L = R, I = R + U; L < I; L += 3)
        d(
          t.getX(L + 0),
          t.getX(L + 1),
          t.getX(L + 2)
        );
    }
    const w = new C(), _ = new C(), D = new C(), A = new C();
    function P(T) {
      D.fromBufferAttribute(i, T), A.copy(D);
      const y = o[T];
      w.copy(y), w.sub(D.multiplyScalar(D.dot(y))).normalize(), _.crossVectors(A, y);
      const R = _.dot(c[T]) < 0 ? -1 : 1;
      a.setXYZW(T, w.x, w.y, w.z, R);
    }
    for (let T = 0, y = S.length; T < y; ++T) {
      const x = S[T], R = x.start, U = x.count;
      for (let L = R, I = R + U; L < I; L += 3)
        P(t.getX(L + 0)), P(t.getX(L + 1)), P(t.getX(L + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new be(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let p = 0, f = n.count; p < f; p++)
          n.setXYZ(p, 0, 0, 0);
      const i = new C(), r = new C(), a = new C(), o = new C(), c = new C(), l = new C(), h = new C(), u = new C();
      if (t)
        for (let p = 0, f = t.count; p < f; p += 3) {
          const g = t.getX(p + 0), M = t.getX(p + 1), m = t.getX(p + 2);
          i.fromBufferAttribute(e, g), r.fromBufferAttribute(e, M), a.fromBufferAttribute(e, m), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), o.fromBufferAttribute(n, g), c.fromBufferAttribute(n, M), l.fromBufferAttribute(n, m), o.add(h), c.add(h), l.add(h), n.setXYZ(g, o.x, o.y, o.z), n.setXYZ(M, c.x, c.y, c.z), n.setXYZ(m, l.x, l.y, l.z);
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
      De.fromBufferAttribute(t, e), De.normalize(), t.setXYZ(e, De.x, De.y, De.z);
  }
  toNonIndexed() {
    function t(o, c) {
      const l = o.array, h = o.itemSize, u = o.normalized, p = new l.constructor(c.length * h);
      let f = 0, g = 0;
      for (let M = 0, m = c.length; M < m; M++) {
        o.isInterleavedBufferAttribute ? f = c[M] * o.data.stride + o.offset : f = c[M] * h;
        for (let d = 0; d < h; d++)
          p[g++] = l[f++];
      }
      return new be(p, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new ve(), n = this.index.array, i = this.attributes;
    for (const o in i) {
      const c = i[o], l = t(c, n);
      e.setAttribute(o, l);
    }
    const r = this.morphAttributes;
    for (const o in r) {
      const c = [], l = r[o];
      for (let h = 0, u = l.length; h < u; h++) {
        const p = l[h], f = t(p, n);
        c.push(f);
      }
      e.morphAttributes[o] = c;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let o = 0, c = a.length; o < c; o++) {
      const l = a[o];
      e.addGroup(l.start, l.count, l.materialIndex);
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
      const c = this.parameters;
      for (const l in c)
        c[l] !== void 0 && (t[l] = c[l]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null && (t.data.index = {
      type: e.array.constructor.name,
      array: Array.prototype.slice.call(e.array)
    });
    const n = this.attributes;
    for (const c in n) {
      const l = n[c];
      t.data.attributes[c] = l.toJSON(t.data);
    }
    const i = {};
    let r = !1;
    for (const c in this.morphAttributes) {
      const l = this.morphAttributes[c], h = [];
      for (let u = 0, p = l.length; u < p; u++) {
        const f = l[u];
        h.push(f.toJSON(t.data));
      }
      h.length > 0 && (i[c] = h, r = !0);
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
    for (const l in i) {
      const h = i[l];
      this.setAttribute(l, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const l in r) {
      const h = [], u = r[l];
      for (let p = 0, f = u.length; p < f; p++)
        h.push(u[p].clone(e));
      this.morphAttributes[l] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const a = t.groups;
    for (let l = 0, h = a.length; l < h; l++) {
      const u = a[l];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const o = t.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const c = t.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const ga = /* @__PURE__ */ new ce(), $n = /* @__PURE__ */ new mo(), ys = /* @__PURE__ */ new Fi(), va = /* @__PURE__ */ new C(), Ms = /* @__PURE__ */ new C(), Ss = /* @__PURE__ */ new C(), bs = /* @__PURE__ */ new C(), Mr = /* @__PURE__ */ new C(), ws = /* @__PURE__ */ new C(), _a = /* @__PURE__ */ new C(), Es = /* @__PURE__ */ new C();
class tt extends _e {
  constructor(t = new ve(), e = new Ie()) {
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
      ws.set(0, 0, 0);
      for (let c = 0, l = r.length; c < l; c++) {
        const h = o[c], u = r[c];
        h !== 0 && (Mr.fromBufferAttribute(u, t), a ? ws.addScaledVector(Mr, h) : ws.addScaledVector(Mr.sub(e), h));
      }
      e.add(ws);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.material, r = this.matrixWorld;
    i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), ys.copy(n.boundingSphere), ys.applyMatrix4(r), $n.copy(t.ray).recast(t.near), !(ys.containsPoint($n.origin) === !1 && ($n.intersectSphere(ys, va) === null || $n.origin.distanceToSquared(va) > (t.far - t.near) ** 2)) && (ga.copy(r).invert(), $n.copy(t.ray).applyMatrix4(ga), !(n.boundingBox !== null && $n.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, $n)));
  }
  _computeIntersections(t, e, n) {
    let i;
    const r = this.geometry, a = this.material, o = r.index, c = r.attributes.position, l = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, p = r.groups, f = r.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let g = 0, M = p.length; g < M; g++) {
          const m = p[g], d = a[m.materialIndex], S = Math.max(m.start, f.start), w = Math.min(o.count, Math.min(m.start + m.count, f.start + f.count));
          for (let _ = S, D = w; _ < D; _ += 3) {
            const A = o.getX(_), P = o.getX(_ + 1), T = o.getX(_ + 2);
            i = Ts(this, d, t, n, l, h, u, A, P, T), i && (i.faceIndex = Math.floor(_ / 3), i.face.materialIndex = m.materialIndex, e.push(i));
          }
        }
      else {
        const g = Math.max(0, f.start), M = Math.min(o.count, f.start + f.count);
        for (let m = g, d = M; m < d; m += 3) {
          const S = o.getX(m), w = o.getX(m + 1), _ = o.getX(m + 2);
          i = Ts(this, a, t, n, l, h, u, S, w, _), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
        }
      }
    else if (c !== void 0)
      if (Array.isArray(a))
        for (let g = 0, M = p.length; g < M; g++) {
          const m = p[g], d = a[m.materialIndex], S = Math.max(m.start, f.start), w = Math.min(c.count, Math.min(m.start + m.count, f.start + f.count));
          for (let _ = S, D = w; _ < D; _ += 3) {
            const A = _, P = _ + 1, T = _ + 2;
            i = Ts(this, d, t, n, l, h, u, A, P, T), i && (i.faceIndex = Math.floor(_ / 3), i.face.materialIndex = m.materialIndex, e.push(i));
          }
        }
      else {
        const g = Math.max(0, f.start), M = Math.min(c.count, f.start + f.count);
        for (let m = g, d = M; m < d; m += 3) {
          const S = m, w = m + 1, _ = m + 2;
          i = Ts(this, a, t, n, l, h, u, S, w, _), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
        }
      }
  }
}
function dl(s, t, e, n, i, r, a, o) {
  let c;
  if (t.side === 1 ? c = n.intersectTriangle(a, r, i, !0, o) : c = n.intersectTriangle(i, r, a, t.side === 0, o), c === null) return null;
  Es.copy(o), Es.applyMatrix4(s.matrixWorld);
  const l = e.ray.origin.distanceTo(Es);
  return l < e.near || l > e.far ? null : {
    distance: l,
    point: Es.clone(),
    object: s
  };
}
function Ts(s, t, e, n, i, r, a, o, c, l) {
  s.getVertexPosition(o, Ms), s.getVertexPosition(c, Ss), s.getVertexPosition(l, bs);
  const h = dl(s, t, e, n, Ms, Ss, bs, _a);
  if (h) {
    const u = new C();
    nn.getBarycoord(_a, Ms, Ss, bs, u), i && (h.uv = nn.getInterpolatedAttribute(i, o, c, l, u, new ct())), r && (h.uv1 = nn.getInterpolatedAttribute(r, o, c, l, u, new ct())), a && (h.normal = nn.getInterpolatedAttribute(a, o, c, l, u, new C()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const p = {
      a: o,
      b: c,
      c: l,
      normal: new C(),
      materialIndex: 0
    };
    nn.getNormal(Ms, Ss, bs, p.normal), h.face = p, h.barycoord = u;
  }
  return h;
}
class Zt extends ve {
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
    const c = [], l = [], h = [], u = [];
    let p = 0, f = 0;
    g("z", "y", "x", -1, -1, n, e, t, a, r, 0), g("z", "y", "x", 1, -1, n, e, -t, a, r, 1), g("x", "z", "y", 1, 1, t, n, e, i, a, 2), g("x", "z", "y", 1, -1, t, n, -e, i, a, 3), g("x", "y", "z", 1, -1, t, e, n, i, r, 4), g("x", "y", "z", -1, -1, t, e, -n, i, r, 5), this.setIndex(c), this.setAttribute("position", new te(l, 3)), this.setAttribute("normal", new te(h, 3)), this.setAttribute("uv", new te(u, 2));
    function g(M, m, d, S, w, _, D, A, P, T, y) {
      const x = _ / P, R = D / T, U = _ / 2, L = D / 2, I = A / 2, V = P + 1, G = T + 1;
      let $ = 0, W = 0;
      const nt = new C();
      for (let ot = 0; ot < G; ot++) {
        const Tt = ot * R - L;
        for (let Rt = 0; Rt < V; Rt++) {
          const Nt = Rt * x - U;
          nt[M] = Nt * S, nt[m] = Tt * w, nt[d] = I, l.push(nt.x, nt.y, nt.z), nt[M] = 0, nt[m] = 0, nt[d] = A > 0 ? 1 : -1, h.push(nt.x, nt.y, nt.z), u.push(Rt / P), u.push(1 - ot / T), $ += 1;
        }
      }
      for (let ot = 0; ot < T; ot++)
        for (let Tt = 0; Tt < P; Tt++) {
          const Rt = p + Tt + V * ot, Nt = p + Tt + V * (ot + 1), j = p + (Tt + 1) + V * (ot + 1), rt = p + (Tt + 1) + V * ot;
          c.push(Rt, Nt, rt), c.push(Nt, j, rt), W += 6;
        }
      o.addGroup(f, W, y), f += W, p += $;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Zt(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function Pi(s) {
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
function We(s) {
  const t = {};
  for (let e = 0; e < s.length; e++) {
    const n = Pi(s[e]);
    for (const i in n)
      t[i] = n[i];
  }
  return t;
}
function fl(s) {
  const t = [];
  for (let e = 0; e < s.length; e++)
    t.push(s[e].clone());
  return t;
}
function yo(s) {
  const t = s.getRenderTarget();
  return t === null ? s.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : ie.workingColorSpace;
}
const qs = { clone: Pi, merge: We };
var pl = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, ml = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Ae extends ai {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = pl, this.fragmentShader = ml, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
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
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Pi(t.uniforms), this.uniformsGroups = fl(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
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
class Mo extends _e {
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
const On = /* @__PURE__ */ new C(), xa = /* @__PURE__ */ new ct(), ya = /* @__PURE__ */ new ct();
class $e extends Mo {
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
    this.fov = Xs * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(er * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return Xs * 2 * Math.atan(
      Math.tan(er * 0.5 * this.fov) / this.zoom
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
    On.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(On.x, On.y).multiplyScalar(-t / On.z), On.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(On.x, On.y).multiplyScalar(-t / On.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, xa, ya), e.subVectors(ya, xa);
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
    let e = t * Math.tan(er * 0.5 * this.fov) / this.zoom, n = 2 * e, i = this.aspect * n, r = -0.5 * i;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const c = a.fullWidth, l = a.fullHeight;
      r += a.offsetX * i / c, e -= a.offsetY * n / l, i *= a.width / c, n *= a.height / l;
    }
    const o = this.filmOffset;
    o !== 0 && (r += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + i, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const xi = -90, yi = 1;
class gl extends _e {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const i = new $e(xi, yi, t, e);
    i.layers = this.layers, this.add(i);
    const r = new $e(xi, yi, t, e);
    r.layers = this.layers, this.add(r);
    const a = new $e(xi, yi, t, e);
    a.layers = this.layers, this.add(a);
    const o = new $e(xi, yi, t, e);
    o.layers = this.layers, this.add(o);
    const c = new $e(xi, yi, t, e);
    c.layers = this.layers, this.add(c);
    const l = new $e(xi, yi, t, e);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, i, r, a, o, c] = e;
    for (const l of e) this.remove(l);
    if (t === 2e3)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (t === 2001)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const l of e)
      this.add(l), l.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: i } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, a, o, c, l, h] = this.children, u = t.getRenderTarget(), p = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), g = t.xr.enabled;
    t.xr.enabled = !1;
    const M = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, i), t.render(e, r), t.setRenderTarget(n, 1, i), t.render(e, a), t.setRenderTarget(n, 2, i), t.render(e, o), t.setRenderTarget(n, 3, i), t.render(e, c), t.setRenderTarget(n, 4, i), t.render(e, l), n.texture.generateMipmaps = M, t.setRenderTarget(n, 5, i), t.render(e, h), t.setRenderTarget(u, p, f), t.xr.enabled = g, n.texture.needsPMREMUpdate = !0;
  }
}
class So extends Oe {
  constructor(t, e, n, i, r, a, o, c, l, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : 301, super(t, e, n, i, r, a, o, c, l, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class vl extends sn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, i = [n, n, n, n, n, n];
    this.texture = new So(i, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006;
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
    }, i = new Zt(5, 5, 5), r = new Ae({
      name: "CubemapFromEquirect",
      uniforms: Pi(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    r.uniforms.tEquirect.value = e;
    const a = new tt(i, r), o = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new gl(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e, n, i) {
    const r = t.getRenderTarget();
    for (let a = 0; a < 6; a++)
      t.setRenderTarget(this, a), t.clear(e, n, i);
    t.setRenderTarget(r);
  }
}
const Sr = /* @__PURE__ */ new C(), _l = /* @__PURE__ */ new C(), xl = /* @__PURE__ */ new $t();
class Qn {
  constructor(t = new C(1, 0, 0), e = 0) {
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
    const i = Sr.subVectors(n, e).cross(_l.subVectors(t, e)).normalize();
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
    const n = t.delta(Sr), i = this.normal.dot(n);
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
    const n = e || xl.getNormalMatrix(t), i = this.coplanarPoint(Sr).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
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
const jn = /* @__PURE__ */ new Fi(), As = /* @__PURE__ */ new C();
class Wr {
  constructor(t = new Qn(), e = new Qn(), n = new Qn(), i = new Qn(), r = new Qn(), a = new Qn()) {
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
    const n = this.planes, i = t.elements, r = i[0], a = i[1], o = i[2], c = i[3], l = i[4], h = i[5], u = i[6], p = i[7], f = i[8], g = i[9], M = i[10], m = i[11], d = i[12], S = i[13], w = i[14], _ = i[15];
    if (n[0].setComponents(c - r, p - l, m - f, _ - d).normalize(), n[1].setComponents(c + r, p + l, m + f, _ + d).normalize(), n[2].setComponents(c + a, p + h, m + g, _ + S).normalize(), n[3].setComponents(c - a, p - h, m - g, _ - S).normalize(), n[4].setComponents(c - o, p - u, m - M, _ - w).normalize(), e === 2e3)
      n[5].setComponents(c + o, p + u, m + M, _ + w).normalize();
    else if (e === 2001)
      n[5].setComponents(o, u, M, w).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(jn);
  }
  intersectsSprite(t) {
    return jn.center.set(0, 0, 0), jn.radius = 0.7071067811865476, jn.applyMatrix4(t.matrixWorld), this.intersectsSphere(jn);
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
      if (As.x = i.normal.x > 0 ? t.max.x : t.min.x, As.y = i.normal.y > 0 ? t.max.y : t.min.y, As.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint(As) < 0)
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
function bo() {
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
function yl(s) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(o, c) {
    const l = o.array, h = o.usage, u = l.byteLength, p = s.createBuffer();
    s.bindBuffer(c, p), s.bufferData(c, l, h), o.onUploadCallback();
    let f;
    if (l instanceof Float32Array)
      f = s.FLOAT;
    else if (l instanceof Uint16Array)
      o.isFloat16BufferAttribute ? f = s.HALF_FLOAT : f = s.UNSIGNED_SHORT;
    else if (l instanceof Int16Array)
      f = s.SHORT;
    else if (l instanceof Uint32Array)
      f = s.UNSIGNED_INT;
    else if (l instanceof Int32Array)
      f = s.INT;
    else if (l instanceof Int8Array)
      f = s.BYTE;
    else if (l instanceof Uint8Array)
      f = s.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray)
      f = s.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
    return {
      buffer: p,
      type: f,
      bytesPerElement: l.BYTES_PER_ELEMENT,
      version: o.version,
      size: u
    };
  }
  function n(o, c, l) {
    const h = c.array, u = c.updateRanges;
    if (s.bindBuffer(l, o), u.length === 0)
      s.bufferSubData(l, 0, h);
    else {
      u.sort((f, g) => f.start - g.start);
      let p = 0;
      for (let f = 1; f < u.length; f++) {
        const g = u[p], M = u[f];
        M.start <= g.start + g.count + 1 ? g.count = Math.max(
          g.count,
          M.start + M.count - g.start
        ) : (++p, u[p] = M);
      }
      u.length = p + 1;
      for (let f = 0, g = u.length; f < g; f++) {
        const M = u[f];
        s.bufferSubData(
          l,
          M.start * h.BYTES_PER_ELEMENT,
          h,
          M.start,
          M.count
        );
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function i(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), t.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const c = t.get(o);
    c && (s.deleteBuffer(c.buffer), t.delete(o));
  }
  function a(o, c) {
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
    const l = t.get(o);
    if (l === void 0)
      t.set(o, e(o, c));
    else if (l.version < o.version) {
      if (l.size !== o.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(l.buffer, o, c), l.version = o.version;
    }
  }
  return {
    get: i,
    remove: r,
    update: a
  };
}
class Qe extends ve {
  constructor(t = 1, e = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: i
    };
    const r = t / 2, a = e / 2, o = Math.floor(n), c = Math.floor(i), l = o + 1, h = c + 1, u = t / o, p = e / c, f = [], g = [], M = [], m = [];
    for (let d = 0; d < h; d++) {
      const S = d * p - a;
      for (let w = 0; w < l; w++) {
        const _ = w * u - r;
        g.push(_, -S, 0), M.push(0, 0, 1), m.push(w / o), m.push(1 - d / c);
      }
    }
    for (let d = 0; d < c; d++)
      for (let S = 0; S < o; S++) {
        const w = S + l * d, _ = S + l * (d + 1), D = S + 1 + l * (d + 1), A = S + 1 + l * d;
        f.push(w, _, A), f.push(_, D, A);
      }
    this.setIndex(f), this.setAttribute("position", new te(g, 3)), this.setAttribute("normal", new te(M, 3)), this.setAttribute("uv", new te(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Qe(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var Ml = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Sl = `#ifdef USE_ALPHAHASH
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
#endif`, bl = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, wl = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, El = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Tl = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Al = `#ifdef USE_AOMAP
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
#endif`, Cl = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Rl = `#ifdef USE_BATCHING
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
#endif`, Pl = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Ll = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Dl = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Il = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, Fl = `#ifdef USE_IRIDESCENCE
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
#endif`, Ul = `#ifdef USE_BUMPMAP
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
#endif`, Nl = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, Bl = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Ol = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, kl = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, zl = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Gl = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Vl = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Hl = `#if defined( USE_COLOR_ALPHA )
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
#endif`, Wl = `#define PI 3.141592653589793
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
} // validated`, Xl = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, ql = `vec3 transformedNormal = objectNormal;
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
#endif`, Yl = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, $l = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, jl = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Kl = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Zl = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Jl = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Ql = `#ifdef USE_ENVMAP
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
#endif`, tc = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, ec = `#ifdef USE_ENVMAP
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
#endif`, nc = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, ic = `#ifdef USE_ENVMAP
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
#endif`, sc = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, rc = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, ac = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, oc = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, lc = `#ifdef USE_GRADIENTMAP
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
}`, cc = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, hc = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, uc = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, dc = `uniform bool receiveShadow;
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
#endif`, fc = `#ifdef USE_ENVMAP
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
#endif`, pc = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, mc = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, gc = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, vc = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, _c = `PhysicalMaterial material;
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
#endif`, xc = `struct PhysicalMaterial {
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
}`, yc = `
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
#endif`, Mc = `#if defined( RE_IndirectDiffuse )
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
#endif`, Sc = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, bc = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, wc = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Ec = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Tc = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Ac = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Cc = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Rc = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, Pc = `#if defined( USE_POINTS_UV )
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
#endif`, Lc = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Dc = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Ic = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Fc = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Uc = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Nc = `#ifdef USE_MORPHTARGETS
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
#endif`, Bc = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Oc = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, kc = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, zc = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Gc = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Vc = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Hc = `#ifdef USE_NORMALMAP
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
#endif`, Wc = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Xc = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, qc = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Yc = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, $c = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, jc = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, Kc = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Zc = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Jc = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Qc = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, th = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, eh = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, nh = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, ih = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, sh = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, rh = `float getShadowMask() {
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
}`, ah = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, oh = `#ifdef USE_SKINNING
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
#endif`, lh = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, ch = `#ifdef USE_SKINNING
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
#endif`, hh = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, uh = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, dh = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, fh = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, ph = `#ifdef USE_TRANSMISSION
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
#endif`, mh = `#ifdef USE_TRANSMISSION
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
#endif`, gh = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, vh = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, _h = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, xh = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const yh = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Mh = `uniform sampler2D t2D;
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
}`, Sh = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, bh = `#ifdef ENVMAP_TYPE_CUBE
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
}`, wh = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Eh = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Th = `#include <common>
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
}`, Ah = `#if DEPTH_PACKING == 3200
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
}`, Ch = `#define DISTANCE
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
}`, Rh = `#define DISTANCE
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
}`, Ph = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Lh = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Dh = `uniform float scale;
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
}`, Ih = `uniform vec3 diffuse;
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
}`, Fh = `#include <common>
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
}`, Uh = `uniform vec3 diffuse;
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
}`, Nh = `#define LAMBERT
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
}`, Bh = `#define LAMBERT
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
}`, Oh = `#define MATCAP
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
}`, kh = `#define MATCAP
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
}`, zh = `#define NORMAL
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
}`, Gh = `#define NORMAL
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
}`, Vh = `#define PHONG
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
}`, Hh = `#define PHONG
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
}`, Wh = `#define STANDARD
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
}`, Xh = `#define STANDARD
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
}`, qh = `#define TOON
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
}`, Yh = `#define TOON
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
}`, $h = `uniform float size;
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
}`, jh = `uniform vec3 diffuse;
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
}`, Kh = `#include <common>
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
}`, Zh = `uniform vec3 color;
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
}`, Jh = `uniform float rotation;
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
}`, Qh = `uniform vec3 diffuse;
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
}`, jt = {
  alphahash_fragment: Ml,
  alphahash_pars_fragment: Sl,
  alphamap_fragment: bl,
  alphamap_pars_fragment: wl,
  alphatest_fragment: El,
  alphatest_pars_fragment: Tl,
  aomap_fragment: Al,
  aomap_pars_fragment: Cl,
  batching_pars_vertex: Rl,
  batching_vertex: Pl,
  begin_vertex: Ll,
  beginnormal_vertex: Dl,
  bsdfs: Il,
  iridescence_fragment: Fl,
  bumpmap_pars_fragment: Ul,
  clipping_planes_fragment: Nl,
  clipping_planes_pars_fragment: Bl,
  clipping_planes_pars_vertex: Ol,
  clipping_planes_vertex: kl,
  color_fragment: zl,
  color_pars_fragment: Gl,
  color_pars_vertex: Vl,
  color_vertex: Hl,
  common: Wl,
  cube_uv_reflection_fragment: Xl,
  defaultnormal_vertex: ql,
  displacementmap_pars_vertex: Yl,
  displacementmap_vertex: $l,
  emissivemap_fragment: jl,
  emissivemap_pars_fragment: Kl,
  colorspace_fragment: Zl,
  colorspace_pars_fragment: Jl,
  envmap_fragment: Ql,
  envmap_common_pars_fragment: tc,
  envmap_pars_fragment: ec,
  envmap_pars_vertex: nc,
  envmap_physical_pars_fragment: fc,
  envmap_vertex: ic,
  fog_vertex: sc,
  fog_pars_vertex: rc,
  fog_fragment: ac,
  fog_pars_fragment: oc,
  gradientmap_pars_fragment: lc,
  lightmap_pars_fragment: cc,
  lights_lambert_fragment: hc,
  lights_lambert_pars_fragment: uc,
  lights_pars_begin: dc,
  lights_toon_fragment: pc,
  lights_toon_pars_fragment: mc,
  lights_phong_fragment: gc,
  lights_phong_pars_fragment: vc,
  lights_physical_fragment: _c,
  lights_physical_pars_fragment: xc,
  lights_fragment_begin: yc,
  lights_fragment_maps: Mc,
  lights_fragment_end: Sc,
  logdepthbuf_fragment: bc,
  logdepthbuf_pars_fragment: wc,
  logdepthbuf_pars_vertex: Ec,
  logdepthbuf_vertex: Tc,
  map_fragment: Ac,
  map_pars_fragment: Cc,
  map_particle_fragment: Rc,
  map_particle_pars_fragment: Pc,
  metalnessmap_fragment: Lc,
  metalnessmap_pars_fragment: Dc,
  morphinstance_vertex: Ic,
  morphcolor_vertex: Fc,
  morphnormal_vertex: Uc,
  morphtarget_pars_vertex: Nc,
  morphtarget_vertex: Bc,
  normal_fragment_begin: Oc,
  normal_fragment_maps: kc,
  normal_pars_fragment: zc,
  normal_pars_vertex: Gc,
  normal_vertex: Vc,
  normalmap_pars_fragment: Hc,
  clearcoat_normal_fragment_begin: Wc,
  clearcoat_normal_fragment_maps: Xc,
  clearcoat_pars_fragment: qc,
  iridescence_pars_fragment: Yc,
  opaque_fragment: $c,
  packing: jc,
  premultiplied_alpha_fragment: Kc,
  project_vertex: Zc,
  dithering_fragment: Jc,
  dithering_pars_fragment: Qc,
  roughnessmap_fragment: th,
  roughnessmap_pars_fragment: eh,
  shadowmap_pars_fragment: nh,
  shadowmap_pars_vertex: ih,
  shadowmap_vertex: sh,
  shadowmask_pars_fragment: rh,
  skinbase_vertex: ah,
  skinning_pars_vertex: oh,
  skinning_vertex: lh,
  skinnormal_vertex: ch,
  specularmap_fragment: hh,
  specularmap_pars_fragment: uh,
  tonemapping_fragment: dh,
  tonemapping_pars_fragment: fh,
  transmission_fragment: ph,
  transmission_pars_fragment: mh,
  uv_pars_fragment: gh,
  uv_pars_vertex: vh,
  uv_vertex: _h,
  worldpos_vertex: xh,
  background_vert: yh,
  background_frag: Mh,
  backgroundCube_vert: Sh,
  backgroundCube_frag: bh,
  cube_vert: wh,
  cube_frag: Eh,
  depth_vert: Th,
  depth_frag: Ah,
  distanceRGBA_vert: Ch,
  distanceRGBA_frag: Rh,
  equirect_vert: Ph,
  equirect_frag: Lh,
  linedashed_vert: Dh,
  linedashed_frag: Ih,
  meshbasic_vert: Fh,
  meshbasic_frag: Uh,
  meshlambert_vert: Nh,
  meshlambert_frag: Bh,
  meshmatcap_vert: Oh,
  meshmatcap_frag: kh,
  meshnormal_vert: zh,
  meshnormal_frag: Gh,
  meshphong_vert: Vh,
  meshphong_frag: Hh,
  meshphysical_vert: Wh,
  meshphysical_frag: Xh,
  meshtoon_vert: qh,
  meshtoon_frag: Yh,
  points_vert: $h,
  points_frag: jh,
  shadow_vert: Kh,
  shadow_frag: Zh,
  sprite_vert: Jh,
  sprite_frag: Qh
}, xt = {
  common: {
    diffuse: { value: /* @__PURE__ */ new kt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new $t() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new $t() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new $t() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new $t() },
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
    aoMapTransform: { value: /* @__PURE__ */ new $t() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new $t() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new $t() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new $t() },
    normalScale: { value: /* @__PURE__ */ new ct(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new $t() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new $t() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new $t() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new $t() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new kt(16777215) }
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
    diffuse: { value: /* @__PURE__ */ new kt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new $t() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new $t() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new kt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new ct(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new $t() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new $t() },
    alphaTest: { value: 0 }
  }
}, mn = {
  basic: {
    uniforms: /* @__PURE__ */ We([
      xt.common,
      xt.specularmap,
      xt.envmap,
      xt.aomap,
      xt.lightmap,
      xt.fog
    ]),
    vertexShader: jt.meshbasic_vert,
    fragmentShader: jt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ We([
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
        emissive: { value: /* @__PURE__ */ new kt(0) }
      }
    ]),
    vertexShader: jt.meshlambert_vert,
    fragmentShader: jt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ We([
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
        emissive: { value: /* @__PURE__ */ new kt(0) },
        specular: { value: /* @__PURE__ */ new kt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: jt.meshphong_vert,
    fragmentShader: jt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ We([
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
        emissive: { value: /* @__PURE__ */ new kt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: jt.meshphysical_vert,
    fragmentShader: jt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ We([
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
        emissive: { value: /* @__PURE__ */ new kt(0) }
      }
    ]),
    vertexShader: jt.meshtoon_vert,
    fragmentShader: jt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ We([
      xt.common,
      xt.bumpmap,
      xt.normalmap,
      xt.displacementmap,
      xt.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: jt.meshmatcap_vert,
    fragmentShader: jt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ We([
      xt.points,
      xt.fog
    ]),
    vertexShader: jt.points_vert,
    fragmentShader: jt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ We([
      xt.common,
      xt.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: jt.linedashed_vert,
    fragmentShader: jt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ We([
      xt.common,
      xt.displacementmap
    ]),
    vertexShader: jt.depth_vert,
    fragmentShader: jt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ We([
      xt.common,
      xt.bumpmap,
      xt.normalmap,
      xt.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: jt.meshnormal_vert,
    fragmentShader: jt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ We([
      xt.sprite,
      xt.fog
    ]),
    vertexShader: jt.sprite_vert,
    fragmentShader: jt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new $t() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: jt.background_vert,
    fragmentShader: jt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new $t() }
    },
    vertexShader: jt.backgroundCube_vert,
    fragmentShader: jt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: jt.cube_vert,
    fragmentShader: jt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: jt.equirect_vert,
    fragmentShader: jt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ We([
      xt.common,
      xt.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new C() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: jt.distanceRGBA_vert,
    fragmentShader: jt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ We([
      xt.lights,
      xt.fog,
      {
        color: { value: /* @__PURE__ */ new kt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: jt.shadow_vert,
    fragmentShader: jt.shadow_frag
  }
};
mn.physical = {
  uniforms: /* @__PURE__ */ We([
    mn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new $t() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new $t() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new ct(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new $t() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new $t() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new $t() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new kt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new $t() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new $t() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new $t() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new ct() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new $t() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new kt(0) },
      specularColor: { value: /* @__PURE__ */ new kt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new $t() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new $t() },
      anisotropyVector: { value: /* @__PURE__ */ new ct() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new $t() }
    }
  ]),
  vertexShader: jt.meshphysical_vert,
  fragmentShader: jt.meshphysical_frag
};
const Cs = { r: 0, b: 0, g: 0 }, Kn = /* @__PURE__ */ new _n(), tu = /* @__PURE__ */ new ce();
function eu(s, t, e, n, i, r, a) {
  const o = new kt(0);
  let c = r === !0 ? 0 : 1, l, h, u = null, p = 0, f = null;
  function g(S) {
    let w = S.isScene === !0 ? S.background : null;
    return w && w.isTexture && (w = (S.backgroundBlurriness > 0 ? e : t).get(w)), w;
  }
  function M(S) {
    let w = !1;
    const _ = g(S);
    _ === null ? d(o, c) : _ && _.isColor && (d(_, 1), w = !0);
    const D = s.xr.getEnvironmentBlendMode();
    D === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : D === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (s.autoClear || w) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil));
  }
  function m(S, w) {
    const _ = g(w);
    _ && (_.isCubeTexture || _.mapping === 306) ? (h === void 0 && (h = new tt(
      new Zt(1, 1, 1),
      new Ae({
        name: "BackgroundCubeMaterial",
        uniforms: Pi(mn.backgroundCube.uniforms),
        vertexShader: mn.backgroundCube.vertexShader,
        fragmentShader: mn.backgroundCube.fragmentShader,
        side: 1,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(D, A, P) {
      this.matrixWorld.copyPosition(P.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), i.update(h)), Kn.copy(w.backgroundRotation), Kn.x *= -1, Kn.y *= -1, Kn.z *= -1, _.isCubeTexture && _.isRenderTargetTexture === !1 && (Kn.y *= -1, Kn.z *= -1), h.material.uniforms.envMap.value = _, h.material.uniforms.flipEnvMap.value = _.isCubeTexture && _.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = w.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = w.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(tu.makeRotationFromEuler(Kn)), h.material.toneMapped = ie.getTransfer(_.colorSpace) !== ue, (u !== _ || p !== _.version || f !== s.toneMapping) && (h.material.needsUpdate = !0, u = _, p = _.version, f = s.toneMapping), h.layers.enableAll(), S.unshift(h, h.geometry, h.material, 0, 0, null)) : _ && _.isTexture && (l === void 0 && (l = new tt(
      new Qe(2, 2),
      new Ae({
        name: "BackgroundMaterial",
        uniforms: Pi(mn.background.uniforms),
        vertexShader: mn.background.vertexShader,
        fragmentShader: mn.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), i.update(l)), l.material.uniforms.t2D.value = _, l.material.uniforms.backgroundIntensity.value = w.backgroundIntensity, l.material.toneMapped = ie.getTransfer(_.colorSpace) !== ue, _.matrixAutoUpdate === !0 && _.updateMatrix(), l.material.uniforms.uvTransform.value.copy(_.matrix), (u !== _ || p !== _.version || f !== s.toneMapping) && (l.material.needsUpdate = !0, u = _, p = _.version, f = s.toneMapping), l.layers.enableAll(), S.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function d(S, w) {
    S.getRGB(Cs, yo(s)), n.buffers.color.setClear(Cs.r, Cs.g, Cs.b, w, a);
  }
  return {
    getClearColor: function() {
      return o;
    },
    setClearColor: function(S, w = 1) {
      o.set(S), c = w, d(o, c);
    },
    getClearAlpha: function() {
      return c;
    },
    setClearAlpha: function(S) {
      c = S, d(o, c);
    },
    render: M,
    addToRenderList: m
  };
}
function nu(s, t) {
  const e = s.getParameter(s.MAX_VERTEX_ATTRIBS), n = {}, i = p(null);
  let r = i, a = !1;
  function o(x, R, U, L, I) {
    let V = !1;
    const G = u(L, U, R);
    r !== G && (r = G, l(r.object)), V = f(x, L, U, I), V && g(x, L, U, I), I !== null && t.update(I, s.ELEMENT_ARRAY_BUFFER), (V || a) && (a = !1, _(x, R, U, L), I !== null && s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, t.get(I).buffer));
  }
  function c() {
    return s.createVertexArray();
  }
  function l(x) {
    return s.bindVertexArray(x);
  }
  function h(x) {
    return s.deleteVertexArray(x);
  }
  function u(x, R, U) {
    const L = U.wireframe === !0;
    let I = n[x.id];
    I === void 0 && (I = {}, n[x.id] = I);
    let V = I[R.id];
    V === void 0 && (V = {}, I[R.id] = V);
    let G = V[L];
    return G === void 0 && (G = p(c()), V[L] = G), G;
  }
  function p(x) {
    const R = [], U = [], L = [];
    for (let I = 0; I < e; I++)
      R[I] = 0, U[I] = 0, L[I] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: R,
      enabledAttributes: U,
      attributeDivisors: L,
      object: x,
      attributes: {},
      index: null
    };
  }
  function f(x, R, U, L) {
    const I = r.attributes, V = R.attributes;
    let G = 0;
    const $ = U.getAttributes();
    for (const W in $)
      if ($[W].location >= 0) {
        const ot = I[W];
        let Tt = V[W];
        if (Tt === void 0 && (W === "instanceMatrix" && x.instanceMatrix && (Tt = x.instanceMatrix), W === "instanceColor" && x.instanceColor && (Tt = x.instanceColor)), ot === void 0 || ot.attribute !== Tt || Tt && ot.data !== Tt.data) return !0;
        G++;
      }
    return r.attributesNum !== G || r.index !== L;
  }
  function g(x, R, U, L) {
    const I = {}, V = R.attributes;
    let G = 0;
    const $ = U.getAttributes();
    for (const W in $)
      if ($[W].location >= 0) {
        let ot = V[W];
        ot === void 0 && (W === "instanceMatrix" && x.instanceMatrix && (ot = x.instanceMatrix), W === "instanceColor" && x.instanceColor && (ot = x.instanceColor));
        const Tt = {};
        Tt.attribute = ot, ot && ot.data && (Tt.data = ot.data), I[W] = Tt, G++;
      }
    r.attributes = I, r.attributesNum = G, r.index = L;
  }
  function M() {
    const x = r.newAttributes;
    for (let R = 0, U = x.length; R < U; R++)
      x[R] = 0;
  }
  function m(x) {
    d(x, 0);
  }
  function d(x, R) {
    const U = r.newAttributes, L = r.enabledAttributes, I = r.attributeDivisors;
    U[x] = 1, L[x] === 0 && (s.enableVertexAttribArray(x), L[x] = 1), I[x] !== R && (s.vertexAttribDivisor(x, R), I[x] = R);
  }
  function S() {
    const x = r.newAttributes, R = r.enabledAttributes;
    for (let U = 0, L = R.length; U < L; U++)
      R[U] !== x[U] && (s.disableVertexAttribArray(U), R[U] = 0);
  }
  function w(x, R, U, L, I, V, G) {
    G === !0 ? s.vertexAttribIPointer(x, R, U, I, V) : s.vertexAttribPointer(x, R, U, L, I, V);
  }
  function _(x, R, U, L) {
    M();
    const I = L.attributes, V = U.getAttributes(), G = R.defaultAttributeValues;
    for (const $ in V) {
      const W = V[$];
      if (W.location >= 0) {
        let nt = I[$];
        if (nt === void 0 && ($ === "instanceMatrix" && x.instanceMatrix && (nt = x.instanceMatrix), $ === "instanceColor" && x.instanceColor && (nt = x.instanceColor)), nt !== void 0) {
          const ot = nt.normalized, Tt = nt.itemSize, Rt = t.get(nt);
          if (Rt === void 0) continue;
          const Nt = Rt.buffer, j = Rt.type, rt = Rt.bytesPerElement, At = j === s.INT || j === s.UNSIGNED_INT || nt.gpuType === 1013;
          if (nt.isInterleavedBufferAttribute) {
            const ft = nt.data, lt = ft.stride, Bt = nt.offset;
            if (ft.isInstancedInterleavedBuffer) {
              for (let Pt = 0; Pt < W.locationSize; Pt++)
                d(W.location + Pt, ft.meshPerAttribute);
              x.isInstancedMesh !== !0 && L._maxInstanceCount === void 0 && (L._maxInstanceCount = ft.meshPerAttribute * ft.count);
            } else
              for (let Pt = 0; Pt < W.locationSize; Pt++)
                m(W.location + Pt);
            s.bindBuffer(s.ARRAY_BUFFER, Nt);
            for (let Pt = 0; Pt < W.locationSize; Pt++)
              w(
                W.location + Pt,
                Tt / W.locationSize,
                j,
                ot,
                lt * rt,
                (Bt + Tt / W.locationSize * Pt) * rt,
                At
              );
          } else {
            if (nt.isInstancedBufferAttribute) {
              for (let ft = 0; ft < W.locationSize; ft++)
                d(W.location + ft, nt.meshPerAttribute);
              x.isInstancedMesh !== !0 && L._maxInstanceCount === void 0 && (L._maxInstanceCount = nt.meshPerAttribute * nt.count);
            } else
              for (let ft = 0; ft < W.locationSize; ft++)
                m(W.location + ft);
            s.bindBuffer(s.ARRAY_BUFFER, Nt);
            for (let ft = 0; ft < W.locationSize; ft++)
              w(
                W.location + ft,
                Tt / W.locationSize,
                j,
                ot,
                Tt * rt,
                Tt / W.locationSize * ft * rt,
                At
              );
          }
        } else if (G !== void 0) {
          const ot = G[$];
          if (ot !== void 0)
            switch (ot.length) {
              case 2:
                s.vertexAttrib2fv(W.location, ot);
                break;
              case 3:
                s.vertexAttrib3fv(W.location, ot);
                break;
              case 4:
                s.vertexAttrib4fv(W.location, ot);
                break;
              default:
                s.vertexAttrib1fv(W.location, ot);
            }
        }
      }
    }
    S();
  }
  function D() {
    T();
    for (const x in n) {
      const R = n[x];
      for (const U in R) {
        const L = R[U];
        for (const I in L)
          h(L[I].object), delete L[I];
        delete R[U];
      }
      delete n[x];
    }
  }
  function A(x) {
    if (n[x.id] === void 0) return;
    const R = n[x.id];
    for (const U in R) {
      const L = R[U];
      for (const I in L)
        h(L[I].object), delete L[I];
      delete R[U];
    }
    delete n[x.id];
  }
  function P(x) {
    for (const R in n) {
      const U = n[R];
      if (U[x.id] === void 0) continue;
      const L = U[x.id];
      for (const I in L)
        h(L[I].object), delete L[I];
      delete U[x.id];
    }
  }
  function T() {
    y(), a = !0, r !== i && (r = i, l(r.object));
  }
  function y() {
    i.geometry = null, i.program = null, i.wireframe = !1;
  }
  return {
    setup: o,
    reset: T,
    resetDefaultState: y,
    dispose: D,
    releaseStatesOfGeometry: A,
    releaseStatesOfProgram: P,
    initAttributes: M,
    enableAttribute: m,
    disableUnusedAttributes: S
  };
}
function iu(s, t, e) {
  let n;
  function i(l) {
    n = l;
  }
  function r(l, h) {
    s.drawArrays(n, l, h), e.update(h, n, 1);
  }
  function a(l, h, u) {
    u !== 0 && (s.drawArraysInstanced(n, l, h, u), e.update(h, n, u));
  }
  function o(l, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, h, 0, u);
    let f = 0;
    for (let g = 0; g < u; g++)
      f += h[g];
    e.update(f, n, 1);
  }
  function c(l, h, u, p) {
    if (u === 0) return;
    const f = t.get("WEBGL_multi_draw");
    if (f === null)
      for (let g = 0; g < l.length; g++)
        a(l[g], h[g], p[g]);
    else {
      f.multiDrawArraysInstancedWEBGL(n, l, 0, h, 0, p, 0, u);
      let g = 0;
      for (let M = 0; M < u; M++)
        g += h[M] * p[M];
      e.update(g, n, 1);
    }
  }
  this.setMode = i, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = c;
}
function su(s, t, e, n) {
  let i;
  function r() {
    if (i !== void 0) return i;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const P = t.get("EXT_texture_filter_anisotropic");
      i = s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      i = 0;
    return i;
  }
  function a(P) {
    return !(P !== 1023 && n.convert(P) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(P) {
    const T = P === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(P !== 1009 && n.convert(P) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    P !== 1015 && !T);
  }
  function c(P) {
    if (P === "highp") {
      if (s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.HIGH_FLOAT).precision > 0 && s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.HIGH_FLOAT).precision > 0)
        return "highp";
      P = "mediump";
    }
    return P === "mediump" && s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.MEDIUM_FLOAT).precision > 0 && s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = e.precision !== void 0 ? e.precision : "highp";
  const h = c(l);
  h !== l && (console.warn("THREE.WebGLRenderer:", l, "not supported, using", h, "instead."), l = h);
  const u = e.logarithmicDepthBuffer === !0, p = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), f = s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS), g = s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS), M = s.getParameter(s.MAX_TEXTURE_SIZE), m = s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE), d = s.getParameter(s.MAX_VERTEX_ATTRIBS), S = s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS), w = s.getParameter(s.MAX_VARYING_VECTORS), _ = s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS), D = g > 0, A = s.getParameter(s.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: r,
    getMaxPrecision: c,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: l,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: p,
    maxTextures: f,
    maxVertexTextures: g,
    maxTextureSize: M,
    maxCubemapSize: m,
    maxAttributes: d,
    maxVertexUniforms: S,
    maxVaryings: w,
    maxFragmentUniforms: _,
    vertexTextures: D,
    maxSamples: A
  };
}
function ru(s) {
  const t = this;
  let e = null, n = 0, i = !1, r = !1;
  const a = new Qn(), o = new $t(), c = { value: null, needsUpdate: !1 };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, p) {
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
    const g = u.clippingPlanes, M = u.clipIntersection, m = u.clipShadows, d = s.get(u);
    if (!i || g === null || g.length === 0 || r && !m)
      r ? h(null) : l();
    else {
      const S = r ? 0 : n, w = S * 4;
      let _ = d.clippingState || null;
      c.value = _, _ = h(g, p, w, f);
      for (let D = 0; D !== w; ++D)
        _[D] = e[D];
      d.clippingState = _, this.numIntersection = M ? this.numPlanes : 0, this.numPlanes += S;
    }
  };
  function l() {
    c.value !== e && (c.value = e, c.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, p, f, g) {
    const M = u !== null ? u.length : 0;
    let m = null;
    if (M !== 0) {
      if (m = c.value, g !== !0 || m === null) {
        const d = f + M * 4, S = p.matrixWorldInverse;
        o.getNormalMatrix(S), (m === null || m.length < d) && (m = new Float32Array(d));
        for (let w = 0, _ = f; w !== M; ++w, _ += 4)
          a.copy(u[w]).applyMatrix4(S, o), a.normal.toArray(m, _), m[_ + 3] = a.constant;
      }
      c.value = m, c.needsUpdate = !0;
    }
    return t.numPlanes = M, t.numIntersection = 0, m;
  }
}
function au(s) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(a, o) {
    return o === 303 ? a.mapping = 301 : o === 304 && (a.mapping = 302), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      const o = a.mapping;
      if (o === 303 || o === 304)
        if (t.has(a)) {
          const c = t.get(a).texture;
          return e(c, a.mapping);
        } else {
          const c = a.image;
          if (c && c.height > 0) {
            const l = new vl(c.height);
            return l.fromEquirectangularTexture(s, a), t.set(a, l), a.addEventListener("dispose", i), e(l.texture, a.mapping);
          } else
            return null;
        }
    }
    return a;
  }
  function i(a) {
    const o = a.target;
    o.removeEventListener("dispose", i);
    const c = t.get(o);
    c !== void 0 && (t.delete(o), c.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: r
  };
}
class Xr extends Mo {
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
    let r = n - t, a = n + t, o = i + e, c = i - e;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += l * this.view.offsetX, a = r + l * this.view.width, o -= h * this.view.offsetY, c = o - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, c, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}
const Ci = 4, Ma = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], ei = 20, br = /* @__PURE__ */ new Xr(), Sa = /* @__PURE__ */ new kt();
let wr = null, Er = 0, Tr = 0, Ar = !1;
const ti = (1 + Math.sqrt(5)) / 2, Mi = 1 / ti, ba = [
  /* @__PURE__ */ new C(-ti, Mi, 0),
  /* @__PURE__ */ new C(ti, Mi, 0),
  /* @__PURE__ */ new C(-Mi, 0, ti),
  /* @__PURE__ */ new C(Mi, 0, ti),
  /* @__PURE__ */ new C(0, ti, -Mi),
  /* @__PURE__ */ new C(0, ti, Mi),
  /* @__PURE__ */ new C(-1, 1, -1),
  /* @__PURE__ */ new C(1, 1, -1),
  /* @__PURE__ */ new C(-1, 1, 1),
  /* @__PURE__ */ new C(1, 1, 1)
];
class Or {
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
    wr = this._renderer.getRenderTarget(), Er = this._renderer.getActiveCubeFace(), Tr = this._renderer.getActiveMipmapLevel(), Ar = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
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
    this._cubemapMaterial === null && (this._cubemapMaterial = Ta(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Ea(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(wr, Er, Tr), this._renderer.xr.enabled = Ar, t.scissorTest = !1, Rs(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), wr = this._renderer.getRenderTarget(), Er = this._renderer.getActiveCubeFace(), Tr = this._renderer.getActiveMipmapLevel(), Ar = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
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
      colorSpace: si,
      depthBuffer: !1
    }, i = wa(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = wa(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = ou(r)), this._blurMaterial = lu(r, t, e);
    }
    return i;
  }
  _compileMaterial(t) {
    const e = new tt(this._lodPlanes[0], t);
    this._renderer.compile(e, br);
  }
  _sceneToCubeUV(t, e, n, i) {
    const o = new $e(90, 1, e, n), c = [1, -1, 1, 1, 1, 1], l = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, p = h.toneMapping;
    h.getClearColor(Sa), h.toneMapping = 0, h.autoClear = !1;
    const f = new Ie({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), g = new tt(new Zt(), f);
    let M = !1;
    const m = t.background;
    m ? m.isColor && (f.color.copy(m), t.background = null, M = !0) : (f.color.copy(Sa), M = !0);
    for (let d = 0; d < 6; d++) {
      const S = d % 3;
      S === 0 ? (o.up.set(0, c[d], 0), o.lookAt(l[d], 0, 0)) : S === 1 ? (o.up.set(0, 0, c[d]), o.lookAt(0, l[d], 0)) : (o.up.set(0, c[d], 0), o.lookAt(0, 0, l[d]));
      const w = this._cubeSize;
      Rs(i, S * w, d > 2 ? w : 0, w, w), h.setRenderTarget(i), M && h.render(g, o), h.render(t, o);
    }
    g.geometry.dispose(), g.material.dispose(), h.toneMapping = p, h.autoClear = u, t.background = m;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, i = t.mapping === 301 || t.mapping === 302;
    i ? (this._cubemapMaterial === null && (this._cubemapMaterial = Ta()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Ea());
    const r = i ? this._cubemapMaterial : this._equirectMaterial, a = new tt(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    const c = this._cubeSize;
    Rs(e, 0, 0, 3 * c, 2 * c), n.setRenderTarget(e), n.render(a, br);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const i = this._lodPlanes.length;
    for (let r = 1; r < i; r++) {
      const a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = ba[(i - r - 1) % ba.length];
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
    const c = this._renderer, l = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, u = new tt(this._lodPlanes[i], l), p = l.uniforms, f = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * ei - 1), M = r / g, m = isFinite(r) ? 1 + Math.floor(h * M) : ei;
    m > ei && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ei}`);
    const d = [];
    let S = 0;
    for (let P = 0; P < ei; ++P) {
      const T = P / M, y = Math.exp(-T * T / 2);
      d.push(y), P === 0 ? S += y : P < m && (S += 2 * y);
    }
    for (let P = 0; P < d.length; P++)
      d[P] = d[P] / S;
    p.envMap.value = t.texture, p.samples.value = m, p.weights.value = d, p.latitudinal.value = a === "latitudinal", o && (p.poleAxis.value = o);
    const { _lodMax: w } = this;
    p.dTheta.value = g, p.mipInt.value = w - n;
    const _ = this._sizeLods[i], D = 3 * _ * (i > w - Ci ? i - w + Ci : 0), A = 4 * (this._cubeSize - _);
    Rs(e, D, A, 3 * _, 2 * _), c.setRenderTarget(e), c.render(u, br);
  }
}
function ou(s) {
  const t = [], e = [], n = [];
  let i = s;
  const r = s - Ci + 1 + Ma.length;
  for (let a = 0; a < r; a++) {
    const o = Math.pow(2, i);
    e.push(o);
    let c = 1 / o;
    a > s - Ci ? c = Ma[a - s + Ci - 1] : a === 0 && (c = 0), n.push(c);
    const l = 1 / (o - 2), h = -l, u = 1 + l, p = [h, h, u, h, u, u, h, h, u, u, h, u], f = 6, g = 6, M = 3, m = 2, d = 1, S = new Float32Array(M * g * f), w = new Float32Array(m * g * f), _ = new Float32Array(d * g * f);
    for (let A = 0; A < f; A++) {
      const P = A % 3 * 2 / 3 - 1, T = A > 2 ? 0 : -1, y = [
        P,
        T,
        0,
        P + 2 / 3,
        T,
        0,
        P + 2 / 3,
        T + 1,
        0,
        P,
        T,
        0,
        P + 2 / 3,
        T + 1,
        0,
        P,
        T + 1,
        0
      ];
      S.set(y, M * g * A), w.set(p, m * g * A);
      const x = [A, A, A, A, A, A];
      _.set(x, d * g * A);
    }
    const D = new ve();
    D.setAttribute("position", new be(S, M)), D.setAttribute("uv", new be(w, m)), D.setAttribute("faceIndex", new be(_, d)), t.push(D), i > Ci && i--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function wa(s, t, e) {
  const n = new sn(s, t, e);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function Rs(s, t, e, n, i) {
  s.viewport.set(t, e, n, i), s.scissor.set(t, e, n, i);
}
function lu(s, t, e) {
  const n = new Float32Array(ei), i = new C(0, 1, 0);
  return new Ae({
    name: "SphericalGaussianBlur",
    defines: {
      n: ei,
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
    vertexShader: qr(),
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
function Ea() {
  return new Ae({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: qr(),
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
function Ta() {
  return new Ae({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: qr(),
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
function qr() {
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
function cu(s) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(o) {
    if (o && o.isTexture) {
      const c = o.mapping, l = c === 303 || c === 304, h = c === 301 || c === 302;
      if (l || h) {
        let u = t.get(o);
        const p = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== p)
          return e === null && (e = new Or(s)), u = l ? e.fromEquirectangular(o, u) : e.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const f = o.image;
          return l && f && f.height > 0 || h && f && i(f) ? (e === null && (e = new Or(s)), u = l ? e.fromEquirectangular(o) : e.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return o;
  }
  function i(o) {
    let c = 0;
    const l = 6;
    for (let h = 0; h < l; h++)
      o[h] !== void 0 && c++;
    return c === l;
  }
  function r(o) {
    const c = o.target;
    c.removeEventListener("dispose", r);
    const l = t.get(c);
    l !== void 0 && (t.delete(c), l.dispose());
  }
  function a() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return {
    get: n,
    dispose: a
  };
}
function hu(s) {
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
      return i === null && Ki("THREE.WebGLRenderer: " + n + " extension not supported."), i;
    }
  };
}
function uu(s, t, e, n) {
  const i = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    const p = u.target;
    p.index !== null && t.remove(p.index);
    for (const g in p.attributes)
      t.remove(p.attributes[g]);
    for (const g in p.morphAttributes) {
      const M = p.morphAttributes[g];
      for (let m = 0, d = M.length; m < d; m++)
        t.remove(M[m]);
    }
    p.removeEventListener("dispose", a), delete i[p.id];
    const f = r.get(p);
    f && (t.remove(f), r.delete(p)), n.releaseStatesOfGeometry(p), p.isInstancedBufferGeometry === !0 && delete p._maxInstanceCount, e.memory.geometries--;
  }
  function o(u, p) {
    return i[p.id] === !0 || (p.addEventListener("dispose", a), i[p.id] = !0, e.memory.geometries++), p;
  }
  function c(u) {
    const p = u.attributes;
    for (const g in p)
      t.update(p[g], s.ARRAY_BUFFER);
    const f = u.morphAttributes;
    for (const g in f) {
      const M = f[g];
      for (let m = 0, d = M.length; m < d; m++)
        t.update(M[m], s.ARRAY_BUFFER);
    }
  }
  function l(u) {
    const p = [], f = u.index, g = u.attributes.position;
    let M = 0;
    if (f !== null) {
      const S = f.array;
      M = f.version;
      for (let w = 0, _ = S.length; w < _; w += 3) {
        const D = S[w + 0], A = S[w + 1], P = S[w + 2];
        p.push(D, A, A, P, P, D);
      }
    } else if (g !== void 0) {
      const S = g.array;
      M = g.version;
      for (let w = 0, _ = S.length / 3 - 1; w < _; w += 3) {
        const D = w + 0, A = w + 1, P = w + 2;
        p.push(D, A, A, P, P, D);
      }
    } else
      return;
    const m = new (uo(p) ? xo : _o)(p, 1);
    m.version = M;
    const d = r.get(u);
    d && t.remove(d), r.set(u, m);
  }
  function h(u) {
    const p = r.get(u);
    if (p) {
      const f = u.index;
      f !== null && p.version < f.version && l(u);
    } else
      l(u);
    return r.get(u);
  }
  return {
    get: o,
    update: c,
    getWireframeAttribute: h
  };
}
function du(s, t, e) {
  let n;
  function i(p) {
    n = p;
  }
  let r, a;
  function o(p) {
    r = p.type, a = p.bytesPerElement;
  }
  function c(p, f) {
    s.drawElements(n, f, r, p * a), e.update(f, n, 1);
  }
  function l(p, f, g) {
    g !== 0 && (s.drawElementsInstanced(n, f, r, p * a, g), e.update(f, n, g));
  }
  function h(p, f, g) {
    if (g === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, p, 0, g);
    let m = 0;
    for (let d = 0; d < g; d++)
      m += f[d];
    e.update(m, n, 1);
  }
  function u(p, f, g, M) {
    if (g === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null)
      for (let d = 0; d < p.length; d++)
        l(p[d] / a, f[d], M[d]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, f, 0, r, p, 0, M, 0, g);
      let d = 0;
      for (let S = 0; S < g; S++)
        d += f[S] * M[S];
      e.update(d, n, 1);
    }
  }
  this.setMode = i, this.setIndex = o, this.render = c, this.renderInstances = l, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function fu(s) {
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
function pu(s, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), i = new fe();
  function r(a, o, c) {
    const l = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let p = n.get(o);
    if (p === void 0 || p.count !== u) {
      let y = function() {
        P.dispose(), n.delete(o), o.removeEventListener("dispose", y);
      };
      p !== void 0 && p.texture.dispose();
      const f = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, M = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], d = o.morphAttributes.normal || [], S = o.morphAttributes.color || [];
      let w = 0;
      f === !0 && (w = 1), g === !0 && (w = 2), M === !0 && (w = 3);
      let _ = o.attributes.position.count * w, D = 1;
      _ > t.maxTextureSize && (D = Math.ceil(_ / t.maxTextureSize), _ = t.maxTextureSize);
      const A = new Float32Array(_ * D * 4 * u), P = new po(A, _, D, u);
      P.type = 1015, P.needsUpdate = !0;
      const T = w * 4;
      for (let x = 0; x < u; x++) {
        const R = m[x], U = d[x], L = S[x], I = _ * D * 4 * x;
        for (let V = 0; V < R.count; V++) {
          const G = V * T;
          f === !0 && (i.fromBufferAttribute(R, V), A[I + G + 0] = i.x, A[I + G + 1] = i.y, A[I + G + 2] = i.z, A[I + G + 3] = 0), g === !0 && (i.fromBufferAttribute(U, V), A[I + G + 4] = i.x, A[I + G + 5] = i.y, A[I + G + 6] = i.z, A[I + G + 7] = 0), M === !0 && (i.fromBufferAttribute(L, V), A[I + G + 8] = i.x, A[I + G + 9] = i.y, A[I + G + 10] = i.z, A[I + G + 11] = L.itemSize === 4 ? i.w : 1);
        }
      }
      p = {
        count: u,
        texture: P,
        size: new ct(_, D)
      }, n.set(o, p), o.addEventListener("dispose", y);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      c.getUniforms().setValue(s, "morphTexture", a.morphTexture, e);
    else {
      let f = 0;
      for (let M = 0; M < l.length; M++)
        f += l[M];
      const g = o.morphTargetsRelative ? 1 : 1 - f;
      c.getUniforms().setValue(s, "morphTargetBaseInfluence", g), c.getUniforms().setValue(s, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(s, "morphTargetsTexture", p.texture, e), c.getUniforms().setValue(s, "morphTargetsTextureSize", p.size);
  }
  return {
    update: r
  };
}
function mu(s, t, e, n) {
  let i = /* @__PURE__ */ new WeakMap();
  function r(c) {
    const l = n.render.frame, h = c.geometry, u = t.get(c, h);
    if (i.get(u) !== l && (t.update(u), i.set(u, l)), c.isInstancedMesh && (c.hasEventListener("dispose", o) === !1 && c.addEventListener("dispose", o), i.get(c) !== l && (e.update(c.instanceMatrix, s.ARRAY_BUFFER), c.instanceColor !== null && e.update(c.instanceColor, s.ARRAY_BUFFER), i.set(c, l))), c.isSkinnedMesh) {
      const p = c.skeleton;
      i.get(p) !== l && (p.update(), i.set(p, l));
    }
    return u;
  }
  function a() {
    i = /* @__PURE__ */ new WeakMap();
  }
  function o(c) {
    const l = c.target;
    l.removeEventListener("dispose", o), e.remove(l.instanceMatrix), l.instanceColor !== null && e.remove(l.instanceColor);
  }
  return {
    update: r,
    dispose: a
  };
}
class wo extends Oe {
  constructor(t, e, n, i, r, a, o, c, l, h = 1026) {
    if (h !== 1026 && h !== 1027)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === 1026 && (n = 1014), n === void 0 && h === 1027 && (n = 1020), super(null, i, r, a, o, c, h, n, l), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = o !== void 0 ? o : 1003, this.minFilter = c !== void 0 ? c : 1003, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
const Eo = /* @__PURE__ */ new Oe(), Aa = /* @__PURE__ */ new wo(1, 1), To = /* @__PURE__ */ new po(), Ao = /* @__PURE__ */ new Qo(), Co = /* @__PURE__ */ new So(), Ca = [], Ra = [], Pa = new Float32Array(16), La = new Float32Array(9), Da = new Float32Array(4);
function Ui(s, t, e) {
  const n = s[0];
  if (n <= 0 || n > 0) return s;
  const i = t * e;
  let r = Ca[i];
  if (r === void 0 && (r = new Float32Array(i), Ca[i] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a)
      o += e, s[a].toArray(r, o);
  }
  return r;
}
function Pe(s, t) {
  if (s.length !== t.length) return !1;
  for (let e = 0, n = s.length; e < n; e++)
    if (s[e] !== t[e]) return !1;
  return !0;
}
function Le(s, t) {
  for (let e = 0, n = t.length; e < n; e++)
    s[e] = t[e];
}
function Js(s, t) {
  let e = Ra[t];
  e === void 0 && (e = new Int32Array(t), Ra[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = s.allocateTextureUnit();
  return e;
}
function gu(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1f(this.addr, t), e[0] = t);
}
function vu(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Pe(e, t)) return;
    s.uniform2fv(this.addr, t), Le(e, t);
  }
}
function _u(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (s.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (Pe(e, t)) return;
    s.uniform3fv(this.addr, t), Le(e, t);
  }
}
function xu(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Pe(e, t)) return;
    s.uniform4fv(this.addr, t), Le(e, t);
  }
}
function yu(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Pe(e, t)) return;
    s.uniformMatrix2fv(this.addr, !1, t), Le(e, t);
  } else {
    if (Pe(e, n)) return;
    Da.set(n), s.uniformMatrix2fv(this.addr, !1, Da), Le(e, n);
  }
}
function Mu(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Pe(e, t)) return;
    s.uniformMatrix3fv(this.addr, !1, t), Le(e, t);
  } else {
    if (Pe(e, n)) return;
    La.set(n), s.uniformMatrix3fv(this.addr, !1, La), Le(e, n);
  }
}
function Su(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Pe(e, t)) return;
    s.uniformMatrix4fv(this.addr, !1, t), Le(e, t);
  } else {
    if (Pe(e, n)) return;
    Pa.set(n), s.uniformMatrix4fv(this.addr, !1, Pa), Le(e, n);
  }
}
function bu(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1i(this.addr, t), e[0] = t);
}
function wu(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Pe(e, t)) return;
    s.uniform2iv(this.addr, t), Le(e, t);
  }
}
function Eu(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Pe(e, t)) return;
    s.uniform3iv(this.addr, t), Le(e, t);
  }
}
function Tu(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Pe(e, t)) return;
    s.uniform4iv(this.addr, t), Le(e, t);
  }
}
function Au(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1ui(this.addr, t), e[0] = t);
}
function Cu(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Pe(e, t)) return;
    s.uniform2uiv(this.addr, t), Le(e, t);
  }
}
function Ru(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Pe(e, t)) return;
    s.uniform3uiv(this.addr, t), Le(e, t);
  }
}
function Pu(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Pe(e, t)) return;
    s.uniform4uiv(this.addr, t), Le(e, t);
  }
}
function Lu(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i);
  let r;
  this.type === s.SAMPLER_2D_SHADOW ? (Aa.compareFunction = 515, r = Aa) : r = Eo, e.setTexture2D(t || r, i);
}
function Du(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture3D(t || Ao, i);
}
function Iu(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTextureCube(t || Co, i);
}
function Fu(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture2DArray(t || To, i);
}
function Uu(s) {
  switch (s) {
    case 5126:
      return gu;
    // FLOAT
    case 35664:
      return vu;
    // _VEC2
    case 35665:
      return _u;
    // _VEC3
    case 35666:
      return xu;
    // _VEC4
    case 35674:
      return yu;
    // _MAT2
    case 35675:
      return Mu;
    // _MAT3
    case 35676:
      return Su;
    // _MAT4
    case 5124:
    case 35670:
      return bu;
    // INT, BOOL
    case 35667:
    case 35671:
      return wu;
    // _VEC2
    case 35668:
    case 35672:
      return Eu;
    // _VEC3
    case 35669:
    case 35673:
      return Tu;
    // _VEC4
    case 5125:
      return Au;
    // UINT
    case 36294:
      return Cu;
    // _VEC2
    case 36295:
      return Ru;
    // _VEC3
    case 36296:
      return Pu;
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
      return Lu;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Du;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Iu;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Fu;
  }
}
function Nu(s, t) {
  s.uniform1fv(this.addr, t);
}
function Bu(s, t) {
  const e = Ui(t, this.size, 2);
  s.uniform2fv(this.addr, e);
}
function Ou(s, t) {
  const e = Ui(t, this.size, 3);
  s.uniform3fv(this.addr, e);
}
function ku(s, t) {
  const e = Ui(t, this.size, 4);
  s.uniform4fv(this.addr, e);
}
function zu(s, t) {
  const e = Ui(t, this.size, 4);
  s.uniformMatrix2fv(this.addr, !1, e);
}
function Gu(s, t) {
  const e = Ui(t, this.size, 9);
  s.uniformMatrix3fv(this.addr, !1, e);
}
function Vu(s, t) {
  const e = Ui(t, this.size, 16);
  s.uniformMatrix4fv(this.addr, !1, e);
}
function Hu(s, t) {
  s.uniform1iv(this.addr, t);
}
function Wu(s, t) {
  s.uniform2iv(this.addr, t);
}
function Xu(s, t) {
  s.uniform3iv(this.addr, t);
}
function qu(s, t) {
  s.uniform4iv(this.addr, t);
}
function Yu(s, t) {
  s.uniform1uiv(this.addr, t);
}
function $u(s, t) {
  s.uniform2uiv(this.addr, t);
}
function ju(s, t) {
  s.uniform3uiv(this.addr, t);
}
function Ku(s, t) {
  s.uniform4uiv(this.addr, t);
}
function Zu(s, t, e) {
  const n = this.cache, i = t.length, r = Js(e, i);
  Pe(n, r) || (s.uniform1iv(this.addr, r), Le(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2D(t[a] || Eo, r[a]);
}
function Ju(s, t, e) {
  const n = this.cache, i = t.length, r = Js(e, i);
  Pe(n, r) || (s.uniform1iv(this.addr, r), Le(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture3D(t[a] || Ao, r[a]);
}
function Qu(s, t, e) {
  const n = this.cache, i = t.length, r = Js(e, i);
  Pe(n, r) || (s.uniform1iv(this.addr, r), Le(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTextureCube(t[a] || Co, r[a]);
}
function td(s, t, e) {
  const n = this.cache, i = t.length, r = Js(e, i);
  Pe(n, r) || (s.uniform1iv(this.addr, r), Le(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2DArray(t[a] || To, r[a]);
}
function ed(s) {
  switch (s) {
    case 5126:
      return Nu;
    // FLOAT
    case 35664:
      return Bu;
    // _VEC2
    case 35665:
      return Ou;
    // _VEC3
    case 35666:
      return ku;
    // _VEC4
    case 35674:
      return zu;
    // _MAT2
    case 35675:
      return Gu;
    // _MAT3
    case 35676:
      return Vu;
    // _MAT4
    case 5124:
    case 35670:
      return Hu;
    // INT, BOOL
    case 35667:
    case 35671:
      return Wu;
    // _VEC2
    case 35668:
    case 35672:
      return Xu;
    // _VEC3
    case 35669:
    case 35673:
      return qu;
    // _VEC4
    case 5125:
      return Yu;
    // UINT
    case 36294:
      return $u;
    // _VEC2
    case 36295:
      return ju;
    // _VEC3
    case 36296:
      return Ku;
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
      return Zu;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Ju;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Qu;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return td;
  }
}
class nd {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Uu(e.type);
  }
}
class id {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = ed(e.type);
  }
}
class sd {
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
const Cr = /(\w+)(\])?(\[|\.)?/g;
function Ia(s, t) {
  s.seq.push(t), s.map[t.id] = t;
}
function rd(s, t, e) {
  const n = s.name, i = n.length;
  for (Cr.lastIndex = 0; ; ) {
    const r = Cr.exec(n), a = Cr.lastIndex;
    let o = r[1];
    const c = r[2] === "]", l = r[3];
    if (c && (o = o | 0), l === void 0 || l === "[" && a + 2 === i) {
      Ia(e, l === void 0 ? new nd(o, s, t) : new id(o, s, t));
      break;
    } else {
      let u = e.map[o];
      u === void 0 && (u = new sd(o), Ia(e, u)), e = u;
    }
  }
}
class Vs {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; ++i) {
      const r = t.getActiveUniform(e, i), a = t.getUniformLocation(e, r.name);
      rd(r, a, this);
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
      const o = e[r], c = n[o.id];
      c.needsUpdate !== !1 && o.setValue(t, c.value, i);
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
function Fa(s, t, e) {
  const n = s.createShader(t);
  return s.shaderSource(n, e), s.compileShader(n), n;
}
const ad = 37297;
let od = 0;
function ld(s, t) {
  const e = s.split(`
`), n = [], i = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = i; a < r; a++) {
    const o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
const Ua = /* @__PURE__ */ new $t();
function cd(s) {
  ie._getMatrix(Ua, ie.workingColorSpace, s);
  const t = `mat3( ${Ua.elements.map((e) => e.toFixed(4))} )`;
  switch (ie.getTransfer(s)) {
    case Zs:
      return [t, "LinearTransferOETF"];
    case ue:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", s), [t, "LinearTransferOETF"];
  }
}
function Na(s, t, e) {
  const n = s.getShaderParameter(t, s.COMPILE_STATUS), i = s.getShaderInfoLog(t).trim();
  if (n && i === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(i);
  if (r) {
    const a = parseInt(r[1]);
    return e.toUpperCase() + `

` + i + `

` + ld(s.getShaderSource(t), a);
  } else
    return i;
}
function hd(s, t) {
  const e = cd(t);
  return [
    `vec4 ${s}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function ud(s, t) {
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
const Ps = /* @__PURE__ */ new C();
function dd() {
  ie.getLuminanceCoefficients(Ps);
  const s = Ps.x.toFixed(4), t = Ps.y.toFixed(4), e = Ps.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function fd(s) {
  return [
    s.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    s.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(Zi).join(`
`);
}
function pd(s) {
  const t = [];
  for (const e in s) {
    const n = s[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function md(s, t) {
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
function Zi(s) {
  return s !== "";
}
function Ba(s, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return s.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Oa(s, t) {
  return s.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const gd = /^[ \t]*#include +<([\w\d./]+)>/gm;
function kr(s) {
  return s.replace(gd, _d);
}
const vd = /* @__PURE__ */ new Map();
function _d(s, t) {
  let e = jt[t];
  if (e === void 0) {
    const n = vd.get(t);
    if (n !== void 0)
      e = jt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return kr(e);
}
const xd = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function ka(s) {
  return s.replace(xd, yd);
}
function yd(s, t, e, n) {
  let i = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return i;
}
function za(s) {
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
function Md(s) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return s.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : s.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : s.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function Sd(s) {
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
function bd(s) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (s.envMap)
    switch (s.envMapMode) {
      case 302:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function wd(s) {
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
function Ed(s) {
  const t = s.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function Td(s, t, e, n) {
  const i = s.getContext(), r = e.defines;
  let a = e.vertexShader, o = e.fragmentShader;
  const c = Md(e), l = Sd(e), h = bd(e), u = wd(e), p = Ed(e), f = fd(e), g = pd(r), M = i.createProgram();
  let m, d, S = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g
  ].filter(Zi).join(`
`), m.length > 0 && (m += `
`), d = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g
  ].filter(Zi).join(`
`), d.length > 0 && (d += `
`)) : (m = [
    za(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g,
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
    e.shadowMapEnabled ? "#define " + c : "",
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
  ].filter(Zi).join(`
`), d = [
    za(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g,
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    e.map ? "#define USE_MAP" : "",
    e.matcap ? "#define USE_MATCAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + l : "",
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
    e.shadowMapEnabled ? "#define " + c : "",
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
    e.toneMapping !== 0 ? jt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? ud("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    jt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    hd("linearToOutputTexel", e.outputColorSpace),
    dd(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(Zi).join(`
`)), a = kr(a), a = Ba(a, e), a = Oa(a, e), o = kr(o), o = Ba(o, e), o = Oa(o, e), a = ka(a), o = ka(o), e.isRawShaderMaterial !== !0 && (S = `#version 300 es
`, m = [
    f,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + m, d = [
    "#define varying in",
    e.glslVersion === ta ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === ta ? "" : "#define gl_FragColor pc_fragColor",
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
  const w = S + m + a, _ = S + d + o, D = Fa(i, i.VERTEX_SHADER, w), A = Fa(i, i.FRAGMENT_SHADER, _);
  i.attachShader(M, D), i.attachShader(M, A), e.index0AttributeName !== void 0 ? i.bindAttribLocation(M, 0, e.index0AttributeName) : e.morphTargets === !0 && i.bindAttribLocation(M, 0, "position"), i.linkProgram(M);
  function P(R) {
    if (s.debug.checkShaderErrors) {
      const U = i.getProgramInfoLog(M).trim(), L = i.getShaderInfoLog(D).trim(), I = i.getShaderInfoLog(A).trim();
      let V = !0, G = !0;
      if (i.getProgramParameter(M, i.LINK_STATUS) === !1)
        if (V = !1, typeof s.debug.onShaderError == "function")
          s.debug.onShaderError(i, M, D, A);
        else {
          const $ = Na(i, D, "vertex"), W = Na(i, A, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(M, i.VALIDATE_STATUS) + `

Material Name: ` + R.name + `
Material Type: ` + R.type + `

Program Info Log: ` + U + `
` + $ + `
` + W
          );
        }
      else U !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", U) : (L === "" || I === "") && (G = !1);
      G && (R.diagnostics = {
        runnable: V,
        programLog: U,
        vertexShader: {
          log: L,
          prefix: m
        },
        fragmentShader: {
          log: I,
          prefix: d
        }
      });
    }
    i.deleteShader(D), i.deleteShader(A), T = new Vs(i, M), y = md(i, M);
  }
  let T;
  this.getUniforms = function() {
    return T === void 0 && P(this), T;
  };
  let y;
  this.getAttributes = function() {
    return y === void 0 && P(this), y;
  };
  let x = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return x === !1 && (x = i.getProgramParameter(M, ad)), x;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(M), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = od++, this.cacheKey = t, this.usedTimes = 1, this.program = M, this.vertexShader = D, this.fragmentShader = A, this;
}
let Ad = 0;
class Cd {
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
    return n === void 0 && (n = new Rd(t), e.set(t, n)), n;
  }
}
class Rd {
  constructor(t) {
    this.id = Ad++, this.code = t, this.usedTimes = 0;
  }
}
function Pd(s, t, e, n, i, r, a) {
  const o = new go(), c = new Cd(), l = /* @__PURE__ */ new Set(), h = [], u = i.logarithmicDepthBuffer, p = i.vertexTextures;
  let f = i.precision;
  const g = {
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
  function M(y) {
    return l.add(y), y === 0 ? "uv" : `uv${y}`;
  }
  function m(y, x, R, U, L) {
    const I = U.fog, V = L.geometry, G = y.isMeshStandardMaterial ? U.environment : null, $ = (y.isMeshStandardMaterial ? e : t).get(y.envMap || G), W = $ && $.mapping === 306 ? $.image.height : null, nt = g[y.type];
    y.precision !== null && (f = i.getMaxPrecision(y.precision), f !== y.precision && console.warn("THREE.WebGLProgram.getParameters:", y.precision, "not supported, using", f, "instead."));
    const ot = V.morphAttributes.position || V.morphAttributes.normal || V.morphAttributes.color, Tt = ot !== void 0 ? ot.length : 0;
    let Rt = 0;
    V.morphAttributes.position !== void 0 && (Rt = 1), V.morphAttributes.normal !== void 0 && (Rt = 2), V.morphAttributes.color !== void 0 && (Rt = 3);
    let Nt, j, rt, At;
    if (nt) {
      const Qt = mn[nt];
      Nt = Qt.vertexShader, j = Qt.fragmentShader;
    } else
      Nt = y.vertexShader, j = y.fragmentShader, c.update(y), rt = c.getVertexShaderID(y), At = c.getFragmentShaderID(y);
    const ft = s.getRenderTarget(), lt = s.state.buffers.depth.getReversed(), Bt = L.isInstancedMesh === !0, Pt = L.isBatchedMesh === !0, ee = !!y.map, Xt = !!y.matcap, se = !!$, B = !!y.aoMap, oe = !!y.lightMap, qt = !!y.bumpMap, Wt = !!y.normalMap, It = !!y.displacementMap, Mt = !!y.emissiveMap, it = !!y.metalnessMap, E = !!y.roughnessMap, v = y.anisotropy > 0, z = y.clearcoat > 0, K = y.dispersion > 0, Z = y.iridescence > 0, Y = y.sheen > 0, yt = y.transmission > 0, ht = v && !!y.anisotropyMap, ut = z && !!y.clearcoatMap, Et = z && !!y.clearcoatNormalMap, et = z && !!y.clearcoatRoughnessMap, gt = Z && !!y.iridescenceMap, Ct = Z && !!y.iridescenceThicknessMap, Ft = Y && !!y.sheenColorMap, mt = Y && !!y.sheenRoughnessMap, Ot = !!y.specularMap, Ut = !!y.specularColorMap, Yt = !!y.specularIntensityMap, N = yt && !!y.transmissionMap, at = yt && !!y.thicknessMap, H = !!y.gradientMap, J = !!y.alphaMap, pt = y.alphaTest > 0, vt = !!y.alphaHash, zt = !!y.extensions;
    let me = 0;
    y.toneMapped && (ft === null || ft.isXRRenderTarget === !0) && (me = s.toneMapping);
    const Se = {
      shaderID: nt,
      shaderType: y.type,
      shaderName: y.name,
      vertexShader: Nt,
      fragmentShader: j,
      defines: y.defines,
      customVertexShaderID: rt,
      customFragmentShaderID: At,
      isRawShaderMaterial: y.isRawShaderMaterial === !0,
      glslVersion: y.glslVersion,
      precision: f,
      batching: Pt,
      batchingColor: Pt && L._colorsTexture !== null,
      instancing: Bt,
      instancingColor: Bt && L.instanceColor !== null,
      instancingMorph: Bt && L.morphTexture !== null,
      supportsVertexTextures: p,
      outputColorSpace: ft === null ? s.outputColorSpace : ft.isXRRenderTarget === !0 ? ft.texture.colorSpace : si,
      alphaToCoverage: !!y.alphaToCoverage,
      map: ee,
      matcap: Xt,
      envMap: se,
      envMapMode: se && $.mapping,
      envMapCubeUVHeight: W,
      aoMap: B,
      lightMap: oe,
      bumpMap: qt,
      normalMap: Wt,
      displacementMap: p && It,
      emissiveMap: Mt,
      normalMapObjectSpace: Wt && y.normalMapType === 1,
      normalMapTangentSpace: Wt && y.normalMapType === 0,
      metalnessMap: it,
      roughnessMap: E,
      anisotropy: v,
      anisotropyMap: ht,
      clearcoat: z,
      clearcoatMap: ut,
      clearcoatNormalMap: Et,
      clearcoatRoughnessMap: et,
      dispersion: K,
      iridescence: Z,
      iridescenceMap: gt,
      iridescenceThicknessMap: Ct,
      sheen: Y,
      sheenColorMap: Ft,
      sheenRoughnessMap: mt,
      specularMap: Ot,
      specularColorMap: Ut,
      specularIntensityMap: Yt,
      transmission: yt,
      transmissionMap: N,
      thicknessMap: at,
      gradientMap: H,
      opaque: y.transparent === !1 && y.blending === 1 && y.alphaToCoverage === !1,
      alphaMap: J,
      alphaTest: pt,
      alphaHash: vt,
      combine: y.combine,
      //
      mapUv: ee && M(y.map.channel),
      aoMapUv: B && M(y.aoMap.channel),
      lightMapUv: oe && M(y.lightMap.channel),
      bumpMapUv: qt && M(y.bumpMap.channel),
      normalMapUv: Wt && M(y.normalMap.channel),
      displacementMapUv: It && M(y.displacementMap.channel),
      emissiveMapUv: Mt && M(y.emissiveMap.channel),
      metalnessMapUv: it && M(y.metalnessMap.channel),
      roughnessMapUv: E && M(y.roughnessMap.channel),
      anisotropyMapUv: ht && M(y.anisotropyMap.channel),
      clearcoatMapUv: ut && M(y.clearcoatMap.channel),
      clearcoatNormalMapUv: Et && M(y.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: et && M(y.clearcoatRoughnessMap.channel),
      iridescenceMapUv: gt && M(y.iridescenceMap.channel),
      iridescenceThicknessMapUv: Ct && M(y.iridescenceThicknessMap.channel),
      sheenColorMapUv: Ft && M(y.sheenColorMap.channel),
      sheenRoughnessMapUv: mt && M(y.sheenRoughnessMap.channel),
      specularMapUv: Ot && M(y.specularMap.channel),
      specularColorMapUv: Ut && M(y.specularColorMap.channel),
      specularIntensityMapUv: Yt && M(y.specularIntensityMap.channel),
      transmissionMapUv: N && M(y.transmissionMap.channel),
      thicknessMapUv: at && M(y.thicknessMap.channel),
      alphaMapUv: J && M(y.alphaMap.channel),
      //
      vertexTangents: !!V.attributes.tangent && (Wt || v),
      vertexColors: y.vertexColors,
      vertexAlphas: y.vertexColors === !0 && !!V.attributes.color && V.attributes.color.itemSize === 4,
      pointsUvs: L.isPoints === !0 && !!V.attributes.uv && (ee || J),
      fog: !!I,
      useFog: y.fog === !0,
      fogExp2: !!I && I.isFogExp2,
      flatShading: y.flatShading === !0,
      sizeAttenuation: y.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: lt,
      skinning: L.isSkinnedMesh === !0,
      morphTargets: V.morphAttributes.position !== void 0,
      morphNormals: V.morphAttributes.normal !== void 0,
      morphColors: V.morphAttributes.color !== void 0,
      morphTargetsCount: Tt,
      morphTextureStride: Rt,
      numDirLights: x.directional.length,
      numPointLights: x.point.length,
      numSpotLights: x.spot.length,
      numSpotLightMaps: x.spotLightMap.length,
      numRectAreaLights: x.rectArea.length,
      numHemiLights: x.hemi.length,
      numDirLightShadows: x.directionalShadowMap.length,
      numPointLightShadows: x.pointShadowMap.length,
      numSpotLightShadows: x.spotShadowMap.length,
      numSpotLightShadowsWithMaps: x.numSpotLightShadowsWithMaps,
      numLightProbes: x.numLightProbes,
      numClippingPlanes: a.numPlanes,
      numClipIntersection: a.numIntersection,
      dithering: y.dithering,
      shadowMapEnabled: s.shadowMap.enabled && R.length > 0,
      shadowMapType: s.shadowMap.type,
      toneMapping: me,
      decodeVideoTexture: ee && y.map.isVideoTexture === !0 && ie.getTransfer(y.map.colorSpace) === ue,
      decodeVideoTextureEmissive: Mt && y.emissiveMap.isVideoTexture === !0 && ie.getTransfer(y.emissiveMap.colorSpace) === ue,
      premultipliedAlpha: y.premultipliedAlpha,
      doubleSided: y.side === 2,
      flipSided: y.side === 1,
      useDepthPacking: y.depthPacking >= 0,
      depthPacking: y.depthPacking || 0,
      index0AttributeName: y.index0AttributeName,
      extensionClipCullDistance: zt && y.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (zt && y.extensions.multiDraw === !0 || Pt) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: y.customProgramCacheKey()
    };
    return Se.vertexUv1s = l.has(1), Se.vertexUv2s = l.has(2), Se.vertexUv3s = l.has(3), l.clear(), Se;
  }
  function d(y) {
    const x = [];
    if (y.shaderID ? x.push(y.shaderID) : (x.push(y.customVertexShaderID), x.push(y.customFragmentShaderID)), y.defines !== void 0)
      for (const R in y.defines)
        x.push(R), x.push(y.defines[R]);
    return y.isRawShaderMaterial === !1 && (S(x, y), w(x, y), x.push(s.outputColorSpace)), x.push(y.customProgramCacheKey), x.join();
  }
  function S(y, x) {
    y.push(x.precision), y.push(x.outputColorSpace), y.push(x.envMapMode), y.push(x.envMapCubeUVHeight), y.push(x.mapUv), y.push(x.alphaMapUv), y.push(x.lightMapUv), y.push(x.aoMapUv), y.push(x.bumpMapUv), y.push(x.normalMapUv), y.push(x.displacementMapUv), y.push(x.emissiveMapUv), y.push(x.metalnessMapUv), y.push(x.roughnessMapUv), y.push(x.anisotropyMapUv), y.push(x.clearcoatMapUv), y.push(x.clearcoatNormalMapUv), y.push(x.clearcoatRoughnessMapUv), y.push(x.iridescenceMapUv), y.push(x.iridescenceThicknessMapUv), y.push(x.sheenColorMapUv), y.push(x.sheenRoughnessMapUv), y.push(x.specularMapUv), y.push(x.specularColorMapUv), y.push(x.specularIntensityMapUv), y.push(x.transmissionMapUv), y.push(x.thicknessMapUv), y.push(x.combine), y.push(x.fogExp2), y.push(x.sizeAttenuation), y.push(x.morphTargetsCount), y.push(x.morphAttributeCount), y.push(x.numDirLights), y.push(x.numPointLights), y.push(x.numSpotLights), y.push(x.numSpotLightMaps), y.push(x.numHemiLights), y.push(x.numRectAreaLights), y.push(x.numDirLightShadows), y.push(x.numPointLightShadows), y.push(x.numSpotLightShadows), y.push(x.numSpotLightShadowsWithMaps), y.push(x.numLightProbes), y.push(x.shadowMapType), y.push(x.toneMapping), y.push(x.numClippingPlanes), y.push(x.numClipIntersection), y.push(x.depthPacking);
  }
  function w(y, x) {
    o.disableAll(), x.supportsVertexTextures && o.enable(0), x.instancing && o.enable(1), x.instancingColor && o.enable(2), x.instancingMorph && o.enable(3), x.matcap && o.enable(4), x.envMap && o.enable(5), x.normalMapObjectSpace && o.enable(6), x.normalMapTangentSpace && o.enable(7), x.clearcoat && o.enable(8), x.iridescence && o.enable(9), x.alphaTest && o.enable(10), x.vertexColors && o.enable(11), x.vertexAlphas && o.enable(12), x.vertexUv1s && o.enable(13), x.vertexUv2s && o.enable(14), x.vertexUv3s && o.enable(15), x.vertexTangents && o.enable(16), x.anisotropy && o.enable(17), x.alphaHash && o.enable(18), x.batching && o.enable(19), x.dispersion && o.enable(20), x.batchingColor && o.enable(21), y.push(o.mask), o.disableAll(), x.fog && o.enable(0), x.useFog && o.enable(1), x.flatShading && o.enable(2), x.logarithmicDepthBuffer && o.enable(3), x.reverseDepthBuffer && o.enable(4), x.skinning && o.enable(5), x.morphTargets && o.enable(6), x.morphNormals && o.enable(7), x.morphColors && o.enable(8), x.premultipliedAlpha && o.enable(9), x.shadowMapEnabled && o.enable(10), x.doubleSided && o.enable(11), x.flipSided && o.enable(12), x.useDepthPacking && o.enable(13), x.dithering && o.enable(14), x.transmission && o.enable(15), x.sheen && o.enable(16), x.opaque && o.enable(17), x.pointsUvs && o.enable(18), x.decodeVideoTexture && o.enable(19), x.decodeVideoTextureEmissive && o.enable(20), x.alphaToCoverage && o.enable(21), y.push(o.mask);
  }
  function _(y) {
    const x = g[y.type];
    let R;
    if (x) {
      const U = mn[x];
      R = qs.clone(U.uniforms);
    } else
      R = y.uniforms;
    return R;
  }
  function D(y, x) {
    let R;
    for (let U = 0, L = h.length; U < L; U++) {
      const I = h[U];
      if (I.cacheKey === x) {
        R = I, ++R.usedTimes;
        break;
      }
    }
    return R === void 0 && (R = new Td(s, x, y, r), h.push(R)), R;
  }
  function A(y) {
    if (--y.usedTimes === 0) {
      const x = h.indexOf(y);
      h[x] = h[h.length - 1], h.pop(), y.destroy();
    }
  }
  function P(y) {
    c.remove(y);
  }
  function T() {
    c.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: d,
    getUniforms: _,
    acquireProgram: D,
    releaseProgram: A,
    releaseShaderCache: P,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: T
  };
}
function Ld() {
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
  function i(a, o, c) {
    s.get(a)[o] = c;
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
function Dd(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.material.id !== t.material.id ? s.material.id - t.material.id : s.z !== t.z ? s.z - t.z : s.id - t.id;
}
function Ga(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.z !== t.z ? t.z - s.z : s.id - t.id;
}
function Va() {
  const s = [];
  let t = 0;
  const e = [], n = [], i = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, i.length = 0;
  }
  function a(u, p, f, g, M, m) {
    let d = s[t];
    return d === void 0 ? (d = {
      id: u.id,
      object: u,
      geometry: p,
      material: f,
      groupOrder: g,
      renderOrder: u.renderOrder,
      z: M,
      group: m
    }, s[t] = d) : (d.id = u.id, d.object = u, d.geometry = p, d.material = f, d.groupOrder = g, d.renderOrder = u.renderOrder, d.z = M, d.group = m), t++, d;
  }
  function o(u, p, f, g, M, m) {
    const d = a(u, p, f, g, M, m);
    f.transmission > 0 ? n.push(d) : f.transparent === !0 ? i.push(d) : e.push(d);
  }
  function c(u, p, f, g, M, m) {
    const d = a(u, p, f, g, M, m);
    f.transmission > 0 ? n.unshift(d) : f.transparent === !0 ? i.unshift(d) : e.unshift(d);
  }
  function l(u, p) {
    e.length > 1 && e.sort(u || Dd), n.length > 1 && n.sort(p || Ga), i.length > 1 && i.sort(p || Ga);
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
    unshift: c,
    finish: h,
    sort: l
  };
}
function Id() {
  let s = /* @__PURE__ */ new WeakMap();
  function t(n, i) {
    const r = s.get(n);
    let a;
    return r === void 0 ? (a = new Va(), s.set(n, [a])) : i >= r.length ? (a = new Va(), r.push(a)) : a = r[i], a;
  }
  function e() {
    s = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function Fd() {
  const s = {};
  return {
    get: function(t) {
      if (s[t.id] !== void 0)
        return s[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new C(),
            color: new kt()
          };
          break;
        case "SpotLight":
          e = {
            position: new C(),
            direction: new C(),
            color: new kt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new C(),
            color: new kt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new C(),
            skyColor: new kt(),
            groundColor: new kt()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new kt(),
            position: new C(),
            halfWidth: new C(),
            halfHeight: new C()
          };
          break;
      }
      return s[t.id] = e, e;
    }
  };
}
function Ud() {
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
            shadowMapSize: new ct()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ct()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ct(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return s[t.id] = e, e;
    }
  };
}
let Nd = 0;
function Bd(s, t) {
  return (t.castShadow ? 2 : 0) - (s.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (s.map ? 1 : 0);
}
function Od(s) {
  const t = new Fd(), e = Ud(), n = {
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
  for (let l = 0; l < 9; l++) n.probe.push(new C());
  const i = new C(), r = new ce(), a = new ce();
  function o(l) {
    let h = 0, u = 0, p = 0;
    for (let y = 0; y < 9; y++) n.probe[y].set(0, 0, 0);
    let f = 0, g = 0, M = 0, m = 0, d = 0, S = 0, w = 0, _ = 0, D = 0, A = 0, P = 0;
    l.sort(Bd);
    for (let y = 0, x = l.length; y < x; y++) {
      const R = l[y], U = R.color, L = R.intensity, I = R.distance, V = R.shadow && R.shadow.map ? R.shadow.map.texture : null;
      if (R.isAmbientLight)
        h += U.r * L, u += U.g * L, p += U.b * L;
      else if (R.isLightProbe) {
        for (let G = 0; G < 9; G++)
          n.probe[G].addScaledVector(R.sh.coefficients[G], L);
        P++;
      } else if (R.isDirectionalLight) {
        const G = t.get(R);
        if (G.color.copy(R.color).multiplyScalar(R.intensity), R.castShadow) {
          const $ = R.shadow, W = e.get(R);
          W.shadowIntensity = $.intensity, W.shadowBias = $.bias, W.shadowNormalBias = $.normalBias, W.shadowRadius = $.radius, W.shadowMapSize = $.mapSize, n.directionalShadow[f] = W, n.directionalShadowMap[f] = V, n.directionalShadowMatrix[f] = R.shadow.matrix, S++;
        }
        n.directional[f] = G, f++;
      } else if (R.isSpotLight) {
        const G = t.get(R);
        G.position.setFromMatrixPosition(R.matrixWorld), G.color.copy(U).multiplyScalar(L), G.distance = I, G.coneCos = Math.cos(R.angle), G.penumbraCos = Math.cos(R.angle * (1 - R.penumbra)), G.decay = R.decay, n.spot[M] = G;
        const $ = R.shadow;
        if (R.map && (n.spotLightMap[D] = R.map, D++, $.updateMatrices(R), R.castShadow && A++), n.spotLightMatrix[M] = $.matrix, R.castShadow) {
          const W = e.get(R);
          W.shadowIntensity = $.intensity, W.shadowBias = $.bias, W.shadowNormalBias = $.normalBias, W.shadowRadius = $.radius, W.shadowMapSize = $.mapSize, n.spotShadow[M] = W, n.spotShadowMap[M] = V, _++;
        }
        M++;
      } else if (R.isRectAreaLight) {
        const G = t.get(R);
        G.color.copy(U).multiplyScalar(L), G.halfWidth.set(R.width * 0.5, 0, 0), G.halfHeight.set(0, R.height * 0.5, 0), n.rectArea[m] = G, m++;
      } else if (R.isPointLight) {
        const G = t.get(R);
        if (G.color.copy(R.color).multiplyScalar(R.intensity), G.distance = R.distance, G.decay = R.decay, R.castShadow) {
          const $ = R.shadow, W = e.get(R);
          W.shadowIntensity = $.intensity, W.shadowBias = $.bias, W.shadowNormalBias = $.normalBias, W.shadowRadius = $.radius, W.shadowMapSize = $.mapSize, W.shadowCameraNear = $.camera.near, W.shadowCameraFar = $.camera.far, n.pointShadow[g] = W, n.pointShadowMap[g] = V, n.pointShadowMatrix[g] = R.shadow.matrix, w++;
        }
        n.point[g] = G, g++;
      } else if (R.isHemisphereLight) {
        const G = t.get(R);
        G.skyColor.copy(R.color).multiplyScalar(L), G.groundColor.copy(R.groundColor).multiplyScalar(L), n.hemi[d] = G, d++;
      }
    }
    m > 0 && (s.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = xt.LTC_FLOAT_1, n.rectAreaLTC2 = xt.LTC_FLOAT_2) : (n.rectAreaLTC1 = xt.LTC_HALF_1, n.rectAreaLTC2 = xt.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = p;
    const T = n.hash;
    (T.directionalLength !== f || T.pointLength !== g || T.spotLength !== M || T.rectAreaLength !== m || T.hemiLength !== d || T.numDirectionalShadows !== S || T.numPointShadows !== w || T.numSpotShadows !== _ || T.numSpotMaps !== D || T.numLightProbes !== P) && (n.directional.length = f, n.spot.length = M, n.rectArea.length = m, n.point.length = g, n.hemi.length = d, n.directionalShadow.length = S, n.directionalShadowMap.length = S, n.pointShadow.length = w, n.pointShadowMap.length = w, n.spotShadow.length = _, n.spotShadowMap.length = _, n.directionalShadowMatrix.length = S, n.pointShadowMatrix.length = w, n.spotLightMatrix.length = _ + D - A, n.spotLightMap.length = D, n.numSpotLightShadowsWithMaps = A, n.numLightProbes = P, T.directionalLength = f, T.pointLength = g, T.spotLength = M, T.rectAreaLength = m, T.hemiLength = d, T.numDirectionalShadows = S, T.numPointShadows = w, T.numSpotShadows = _, T.numSpotMaps = D, T.numLightProbes = P, n.version = Nd++);
  }
  function c(l, h) {
    let u = 0, p = 0, f = 0, g = 0, M = 0;
    const m = h.matrixWorldInverse;
    for (let d = 0, S = l.length; d < S; d++) {
      const w = l[d];
      if (w.isDirectionalLight) {
        const _ = n.directional[u];
        _.direction.setFromMatrixPosition(w.matrixWorld), i.setFromMatrixPosition(w.target.matrixWorld), _.direction.sub(i), _.direction.transformDirection(m), u++;
      } else if (w.isSpotLight) {
        const _ = n.spot[f];
        _.position.setFromMatrixPosition(w.matrixWorld), _.position.applyMatrix4(m), _.direction.setFromMatrixPosition(w.matrixWorld), i.setFromMatrixPosition(w.target.matrixWorld), _.direction.sub(i), _.direction.transformDirection(m), f++;
      } else if (w.isRectAreaLight) {
        const _ = n.rectArea[g];
        _.position.setFromMatrixPosition(w.matrixWorld), _.position.applyMatrix4(m), a.identity(), r.copy(w.matrixWorld), r.premultiply(m), a.extractRotation(r), _.halfWidth.set(w.width * 0.5, 0, 0), _.halfHeight.set(0, w.height * 0.5, 0), _.halfWidth.applyMatrix4(a), _.halfHeight.applyMatrix4(a), g++;
      } else if (w.isPointLight) {
        const _ = n.point[p];
        _.position.setFromMatrixPosition(w.matrixWorld), _.position.applyMatrix4(m), p++;
      } else if (w.isHemisphereLight) {
        const _ = n.hemi[M];
        _.direction.setFromMatrixPosition(w.matrixWorld), _.direction.transformDirection(m), M++;
      }
    }
  }
  return {
    setup: o,
    setupView: c,
    state: n
  };
}
function Ha(s) {
  const t = new Od(s), e = [], n = [];
  function i(h) {
    l.camera = h, e.length = 0, n.length = 0;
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
  function c(h) {
    t.setupView(e, h);
  }
  const l = {
    lightsArray: e,
    shadowsArray: n,
    camera: null,
    lights: t,
    transmissionRenderTarget: {}
  };
  return {
    init: i,
    state: l,
    setupLights: o,
    setupLightsView: c,
    pushLight: r,
    pushShadow: a
  };
}
function kd(s) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(i, r = 0) {
    const a = t.get(i);
    let o;
    return a === void 0 ? (o = new Ha(s), t.set(i, [o])) : r >= a.length ? (o = new Ha(s), a.push(o)) : o = a[r], o;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
class zd extends ai {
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
class Gd extends ai {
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
const Vd = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Hd = `uniform sampler2D shadow_pass;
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
function Wd(s, t, e) {
  let n = new Wr();
  const i = new ct(), r = new ct(), a = new fe(), o = new zd({ depthPacking: 3201 }), c = new Gd(), l = {}, h = e.maxTextureSize, u = { 0: 1, 1: 0, 2: 2 }, p = new Ae({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new ct() },
      radius: { value: 4 }
    },
    vertexShader: Vd,
    fragmentShader: Hd
  }), f = p.clone();
  f.defines.HORIZONTAL_PASS = 1;
  const g = new ve();
  g.setAttribute(
    "position",
    new be(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const M = new tt(g, p), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let d = this.type;
  this.render = function(A, P, T) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || A.length === 0) return;
    const y = s.getRenderTarget(), x = s.getActiveCubeFace(), R = s.getActiveMipmapLevel(), U = s.state;
    U.setBlending(0), U.buffers.color.setClear(1, 1, 1, 1), U.buffers.depth.setTest(!0), U.setScissorTest(!1);
    const L = d !== 3 && this.type === 3, I = d === 3 && this.type !== 3;
    for (let V = 0, G = A.length; V < G; V++) {
      const $ = A[V], W = $.shadow;
      if (W === void 0) {
        console.warn("THREE.WebGLShadowMap:", $, "has no shadow.");
        continue;
      }
      if (W.autoUpdate === !1 && W.needsUpdate === !1) continue;
      i.copy(W.mapSize);
      const nt = W.getFrameExtents();
      if (i.multiply(nt), r.copy(W.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / nt.x), i.x = r.x * nt.x, W.mapSize.x = r.x), i.y > h && (r.y = Math.floor(h / nt.y), i.y = r.y * nt.y, W.mapSize.y = r.y)), W.map === null || L === !0 || I === !0) {
        const Tt = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        W.map !== null && W.map.dispose(), W.map = new sn(i.x, i.y, Tt), W.map.texture.name = $.name + ".shadowMap", W.camera.updateProjectionMatrix();
      }
      s.setRenderTarget(W.map), s.clear();
      const ot = W.getViewportCount();
      for (let Tt = 0; Tt < ot; Tt++) {
        const Rt = W.getViewport(Tt);
        a.set(
          r.x * Rt.x,
          r.y * Rt.y,
          r.x * Rt.z,
          r.y * Rt.w
        ), U.viewport(a), W.updateMatrices($, Tt), n = W.getFrustum(), _(P, T, W.camera, $, this.type);
      }
      W.isPointLightShadow !== !0 && this.type === 3 && S(W, T), W.needsUpdate = !1;
    }
    d = this.type, m.needsUpdate = !1, s.setRenderTarget(y, x, R);
  };
  function S(A, P) {
    const T = t.update(M);
    p.defines.VSM_SAMPLES !== A.blurSamples && (p.defines.VSM_SAMPLES = A.blurSamples, f.defines.VSM_SAMPLES = A.blurSamples, p.needsUpdate = !0, f.needsUpdate = !0), A.mapPass === null && (A.mapPass = new sn(i.x, i.y)), p.uniforms.shadow_pass.value = A.map.texture, p.uniforms.resolution.value = A.mapSize, p.uniforms.radius.value = A.radius, s.setRenderTarget(A.mapPass), s.clear(), s.renderBufferDirect(P, null, T, p, M, null), f.uniforms.shadow_pass.value = A.mapPass.texture, f.uniforms.resolution.value = A.mapSize, f.uniforms.radius.value = A.radius, s.setRenderTarget(A.map), s.clear(), s.renderBufferDirect(P, null, T, f, M, null);
  }
  function w(A, P, T, y) {
    let x = null;
    const R = T.isPointLight === !0 ? A.customDistanceMaterial : A.customDepthMaterial;
    if (R !== void 0)
      x = R;
    else if (x = T.isPointLight === !0 ? c : o, s.localClippingEnabled && P.clipShadows === !0 && Array.isArray(P.clippingPlanes) && P.clippingPlanes.length !== 0 || P.displacementMap && P.displacementScale !== 0 || P.alphaMap && P.alphaTest > 0 || P.map && P.alphaTest > 0) {
      const U = x.uuid, L = P.uuid;
      let I = l[U];
      I === void 0 && (I = {}, l[U] = I);
      let V = I[L];
      V === void 0 && (V = x.clone(), I[L] = V, P.addEventListener("dispose", D)), x = V;
    }
    if (x.visible = P.visible, x.wireframe = P.wireframe, y === 3 ? x.side = P.shadowSide !== null ? P.shadowSide : P.side : x.side = P.shadowSide !== null ? P.shadowSide : u[P.side], x.alphaMap = P.alphaMap, x.alphaTest = P.alphaTest, x.map = P.map, x.clipShadows = P.clipShadows, x.clippingPlanes = P.clippingPlanes, x.clipIntersection = P.clipIntersection, x.displacementMap = P.displacementMap, x.displacementScale = P.displacementScale, x.displacementBias = P.displacementBias, x.wireframeLinewidth = P.wireframeLinewidth, x.linewidth = P.linewidth, T.isPointLight === !0 && x.isMeshDistanceMaterial === !0) {
      const U = s.properties.get(x);
      U.light = T;
    }
    return x;
  }
  function _(A, P, T, y, x) {
    if (A.visible === !1) return;
    if (A.layers.test(P.layers) && (A.isMesh || A.isLine || A.isPoints) && (A.castShadow || A.receiveShadow && x === 3) && (!A.frustumCulled || n.intersectsObject(A))) {
      A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse, A.matrixWorld);
      const L = t.update(A), I = A.material;
      if (Array.isArray(I)) {
        const V = L.groups;
        for (let G = 0, $ = V.length; G < $; G++) {
          const W = V[G], nt = I[W.materialIndex];
          if (nt && nt.visible) {
            const ot = w(A, nt, y, x);
            A.onBeforeShadow(s, A, P, T, L, ot, W), s.renderBufferDirect(T, null, L, ot, A, W), A.onAfterShadow(s, A, P, T, L, ot, W);
          }
        }
      } else if (I.visible) {
        const V = w(A, I, y, x);
        A.onBeforeShadow(s, A, P, T, L, V, null), s.renderBufferDirect(T, null, L, V, A, null), A.onAfterShadow(s, A, P, T, L, V, null);
      }
    }
    const U = A.children;
    for (let L = 0, I = U.length; L < I; L++)
      _(U[L], P, T, y, x);
  }
  function D(A) {
    A.target.removeEventListener("dispose", D);
    for (const T in l) {
      const y = l[T], x = A.target.uuid;
      x in y && (y[x].dispose(), delete y[x]);
    }
  }
}
const Xd = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function qd(s, t) {
  function e() {
    let N = !1;
    const at = new fe();
    let H = null;
    const J = new fe(0, 0, 0, 0);
    return {
      setMask: function(pt) {
        H !== pt && !N && (s.colorMask(pt, pt, pt, pt), H = pt);
      },
      setLocked: function(pt) {
        N = pt;
      },
      setClear: function(pt, vt, zt, me, Se) {
        Se === !0 && (pt *= me, vt *= me, zt *= me), at.set(pt, vt, zt, me), J.equals(at) === !1 && (s.clearColor(pt, vt, zt, me), J.copy(at));
      },
      reset: function() {
        N = !1, H = null, J.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let N = !1, at = !1, H = null, J = null, pt = null;
    return {
      setReversed: function(vt) {
        if (at !== vt) {
          const zt = t.get("EXT_clip_control");
          at ? zt.clipControlEXT(zt.LOWER_LEFT_EXT, zt.ZERO_TO_ONE_EXT) : zt.clipControlEXT(zt.LOWER_LEFT_EXT, zt.NEGATIVE_ONE_TO_ONE_EXT);
          const me = pt;
          pt = null, this.setClear(me);
        }
        at = vt;
      },
      getReversed: function() {
        return at;
      },
      setTest: function(vt) {
        vt ? ft(s.DEPTH_TEST) : lt(s.DEPTH_TEST);
      },
      setMask: function(vt) {
        H !== vt && !N && (s.depthMask(vt), H = vt);
      },
      setFunc: function(vt) {
        if (at && (vt = Xd[vt]), J !== vt) {
          switch (vt) {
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
          J = vt;
        }
      },
      setLocked: function(vt) {
        N = vt;
      },
      setClear: function(vt) {
        pt !== vt && (at && (vt = 1 - vt), s.clearDepth(vt), pt = vt);
      },
      reset: function() {
        N = !1, H = null, J = null, pt = null, at = !1;
      }
    };
  }
  function i() {
    let N = !1, at = null, H = null, J = null, pt = null, vt = null, zt = null, me = null, Se = null;
    return {
      setTest: function(Qt) {
        N || (Qt ? ft(s.STENCIL_TEST) : lt(s.STENCIL_TEST));
      },
      setMask: function(Qt) {
        at !== Qt && !N && (s.stencilMask(Qt), at = Qt);
      },
      setFunc: function(Qt, qe, Ge) {
        (H !== Qt || J !== qe || pt !== Ge) && (s.stencilFunc(Qt, qe, Ge), H = Qt, J = qe, pt = Ge);
      },
      setOp: function(Qt, qe, Ge) {
        (vt !== Qt || zt !== qe || me !== Ge) && (s.stencilOp(Qt, qe, Ge), vt = Qt, zt = qe, me = Ge);
      },
      setLocked: function(Qt) {
        N = Qt;
      },
      setClear: function(Qt) {
        Se !== Qt && (s.clearStencil(Qt), Se = Qt);
      },
      reset: function() {
        N = !1, at = null, H = null, J = null, pt = null, vt = null, zt = null, me = null, Se = null;
      }
    };
  }
  const r = new e(), a = new n(), o = new i(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, p = /* @__PURE__ */ new WeakMap(), f = [], g = null, M = !1, m = null, d = null, S = null, w = null, _ = null, D = null, A = null, P = new kt(0, 0, 0), T = 0, y = !1, x = null, R = null, U = null, L = null, I = null;
  const V = s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let G = !1, $ = 0;
  const W = s.getParameter(s.VERSION);
  W.indexOf("WebGL") !== -1 ? ($ = parseFloat(/^WebGL (\d)/.exec(W)[1]), G = $ >= 1) : W.indexOf("OpenGL ES") !== -1 && ($ = parseFloat(/^OpenGL ES (\d)/.exec(W)[1]), G = $ >= 2);
  let nt = null, ot = {};
  const Tt = s.getParameter(s.SCISSOR_BOX), Rt = s.getParameter(s.VIEWPORT), Nt = new fe().fromArray(Tt), j = new fe().fromArray(Rt);
  function rt(N, at, H, J) {
    const pt = new Uint8Array(4), vt = s.createTexture();
    s.bindTexture(N, vt), s.texParameteri(N, s.TEXTURE_MIN_FILTER, s.NEAREST), s.texParameteri(N, s.TEXTURE_MAG_FILTER, s.NEAREST);
    for (let zt = 0; zt < H; zt++)
      N === s.TEXTURE_3D || N === s.TEXTURE_2D_ARRAY ? s.texImage3D(at, 0, s.RGBA, 1, 1, J, 0, s.RGBA, s.UNSIGNED_BYTE, pt) : s.texImage2D(at + zt, 0, s.RGBA, 1, 1, 0, s.RGBA, s.UNSIGNED_BYTE, pt);
    return vt;
  }
  const At = {};
  At[s.TEXTURE_2D] = rt(s.TEXTURE_2D, s.TEXTURE_2D, 1), At[s.TEXTURE_CUBE_MAP] = rt(s.TEXTURE_CUBE_MAP, s.TEXTURE_CUBE_MAP_POSITIVE_X, 6), At[s.TEXTURE_2D_ARRAY] = rt(s.TEXTURE_2D_ARRAY, s.TEXTURE_2D_ARRAY, 1, 1), At[s.TEXTURE_3D] = rt(s.TEXTURE_3D, s.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), ft(s.DEPTH_TEST), a.setFunc(3), qt(!1), Wt(1), ft(s.CULL_FACE), B(0);
  function ft(N) {
    h[N] !== !0 && (s.enable(N), h[N] = !0);
  }
  function lt(N) {
    h[N] !== !1 && (s.disable(N), h[N] = !1);
  }
  function Bt(N, at) {
    return u[N] !== at ? (s.bindFramebuffer(N, at), u[N] = at, N === s.DRAW_FRAMEBUFFER && (u[s.FRAMEBUFFER] = at), N === s.FRAMEBUFFER && (u[s.DRAW_FRAMEBUFFER] = at), !0) : !1;
  }
  function Pt(N, at) {
    let H = f, J = !1;
    if (N) {
      H = p.get(at), H === void 0 && (H = [], p.set(at, H));
      const pt = N.textures;
      if (H.length !== pt.length || H[0] !== s.COLOR_ATTACHMENT0) {
        for (let vt = 0, zt = pt.length; vt < zt; vt++)
          H[vt] = s.COLOR_ATTACHMENT0 + vt;
        H.length = pt.length, J = !0;
      }
    } else
      H[0] !== s.BACK && (H[0] = s.BACK, J = !0);
    J && s.drawBuffers(H);
  }
  function ee(N) {
    return g !== N ? (s.useProgram(N), g = N, !0) : !1;
  }
  const Xt = {
    100: s.FUNC_ADD,
    101: s.FUNC_SUBTRACT,
    102: s.FUNC_REVERSE_SUBTRACT
  };
  Xt[103] = s.MIN, Xt[104] = s.MAX;
  const se = {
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
  function B(N, at, H, J, pt, vt, zt, me, Se, Qt) {
    if (N === 0) {
      M === !0 && (lt(s.BLEND), M = !1);
      return;
    }
    if (M === !1 && (ft(s.BLEND), M = !0), N !== 5) {
      if (N !== m || Qt !== y) {
        if ((d !== 100 || _ !== 100) && (s.blendEquation(s.FUNC_ADD), d = 100, _ = 100), Qt)
          switch (N) {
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
              console.error("THREE.WebGLState: Invalid blending: ", N);
              break;
          }
        else
          switch (N) {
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
              console.error("THREE.WebGLState: Invalid blending: ", N);
              break;
          }
        S = null, w = null, D = null, A = null, P.set(0, 0, 0), T = 0, m = N, y = Qt;
      }
      return;
    }
    pt = pt || at, vt = vt || H, zt = zt || J, (at !== d || pt !== _) && (s.blendEquationSeparate(Xt[at], Xt[pt]), d = at, _ = pt), (H !== S || J !== w || vt !== D || zt !== A) && (s.blendFuncSeparate(se[H], se[J], se[vt], se[zt]), S = H, w = J, D = vt, A = zt), (me.equals(P) === !1 || Se !== T) && (s.blendColor(me.r, me.g, me.b, Se), P.copy(me), T = Se), m = N, y = !1;
  }
  function oe(N, at) {
    N.side === 2 ? lt(s.CULL_FACE) : ft(s.CULL_FACE);
    let H = N.side === 1;
    at && (H = !H), qt(H), N.blending === 1 && N.transparent === !1 ? B(0) : B(N.blending, N.blendEquation, N.blendSrc, N.blendDst, N.blendEquationAlpha, N.blendSrcAlpha, N.blendDstAlpha, N.blendColor, N.blendAlpha, N.premultipliedAlpha), a.setFunc(N.depthFunc), a.setTest(N.depthTest), a.setMask(N.depthWrite), r.setMask(N.colorWrite);
    const J = N.stencilWrite;
    o.setTest(J), J && (o.setMask(N.stencilWriteMask), o.setFunc(N.stencilFunc, N.stencilRef, N.stencilFuncMask), o.setOp(N.stencilFail, N.stencilZFail, N.stencilZPass)), Mt(N.polygonOffset, N.polygonOffsetFactor, N.polygonOffsetUnits), N.alphaToCoverage === !0 ? ft(s.SAMPLE_ALPHA_TO_COVERAGE) : lt(s.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function qt(N) {
    x !== N && (N ? s.frontFace(s.CW) : s.frontFace(s.CCW), x = N);
  }
  function Wt(N) {
    N !== 0 ? (ft(s.CULL_FACE), N !== R && (N === 1 ? s.cullFace(s.BACK) : N === 2 ? s.cullFace(s.FRONT) : s.cullFace(s.FRONT_AND_BACK))) : lt(s.CULL_FACE), R = N;
  }
  function It(N) {
    N !== U && (G && s.lineWidth(N), U = N);
  }
  function Mt(N, at, H) {
    N ? (ft(s.POLYGON_OFFSET_FILL), (L !== at || I !== H) && (s.polygonOffset(at, H), L = at, I = H)) : lt(s.POLYGON_OFFSET_FILL);
  }
  function it(N) {
    N ? ft(s.SCISSOR_TEST) : lt(s.SCISSOR_TEST);
  }
  function E(N) {
    N === void 0 && (N = s.TEXTURE0 + V - 1), nt !== N && (s.activeTexture(N), nt = N);
  }
  function v(N, at, H) {
    H === void 0 && (nt === null ? H = s.TEXTURE0 + V - 1 : H = nt);
    let J = ot[H];
    J === void 0 && (J = { type: void 0, texture: void 0 }, ot[H] = J), (J.type !== N || J.texture !== at) && (nt !== H && (s.activeTexture(H), nt = H), s.bindTexture(N, at || At[N]), J.type = N, J.texture = at);
  }
  function z() {
    const N = ot[nt];
    N !== void 0 && N.type !== void 0 && (s.bindTexture(N.type, null), N.type = void 0, N.texture = void 0);
  }
  function K() {
    try {
      s.compressedTexImage2D.apply(s, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Z() {
    try {
      s.compressedTexImage3D.apply(s, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Y() {
    try {
      s.texSubImage2D.apply(s, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function yt() {
    try {
      s.texSubImage3D.apply(s, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function ht() {
    try {
      s.compressedTexSubImage2D.apply(s, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function ut() {
    try {
      s.compressedTexSubImage3D.apply(s, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Et() {
    try {
      s.texStorage2D.apply(s, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function et() {
    try {
      s.texStorage3D.apply(s, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function gt() {
    try {
      s.texImage2D.apply(s, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Ct() {
    try {
      s.texImage3D.apply(s, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Ft(N) {
    Nt.equals(N) === !1 && (s.scissor(N.x, N.y, N.z, N.w), Nt.copy(N));
  }
  function mt(N) {
    j.equals(N) === !1 && (s.viewport(N.x, N.y, N.z, N.w), j.copy(N));
  }
  function Ot(N, at) {
    let H = l.get(at);
    H === void 0 && (H = /* @__PURE__ */ new WeakMap(), l.set(at, H));
    let J = H.get(N);
    J === void 0 && (J = s.getUniformBlockIndex(at, N.name), H.set(N, J));
  }
  function Ut(N, at) {
    const J = l.get(at).get(N);
    c.get(at) !== J && (s.uniformBlockBinding(at, J, N.__bindingPointIndex), c.set(at, J));
  }
  function Yt() {
    s.disable(s.BLEND), s.disable(s.CULL_FACE), s.disable(s.DEPTH_TEST), s.disable(s.POLYGON_OFFSET_FILL), s.disable(s.SCISSOR_TEST), s.disable(s.STENCIL_TEST), s.disable(s.SAMPLE_ALPHA_TO_COVERAGE), s.blendEquation(s.FUNC_ADD), s.blendFunc(s.ONE, s.ZERO), s.blendFuncSeparate(s.ONE, s.ZERO, s.ONE, s.ZERO), s.blendColor(0, 0, 0, 0), s.colorMask(!0, !0, !0, !0), s.clearColor(0, 0, 0, 0), s.depthMask(!0), s.depthFunc(s.LESS), a.setReversed(!1), s.clearDepth(1), s.stencilMask(4294967295), s.stencilFunc(s.ALWAYS, 0, 4294967295), s.stencilOp(s.KEEP, s.KEEP, s.KEEP), s.clearStencil(0), s.cullFace(s.BACK), s.frontFace(s.CCW), s.polygonOffset(0, 0), s.activeTexture(s.TEXTURE0), s.bindFramebuffer(s.FRAMEBUFFER, null), s.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), s.bindFramebuffer(s.READ_FRAMEBUFFER, null), s.useProgram(null), s.lineWidth(1), s.scissor(0, 0, s.canvas.width, s.canvas.height), s.viewport(0, 0, s.canvas.width, s.canvas.height), h = {}, nt = null, ot = {}, u = {}, p = /* @__PURE__ */ new WeakMap(), f = [], g = null, M = !1, m = null, d = null, S = null, w = null, _ = null, D = null, A = null, P = new kt(0, 0, 0), T = 0, y = !1, x = null, R = null, U = null, L = null, I = null, Nt.set(0, 0, s.canvas.width, s.canvas.height), j.set(0, 0, s.canvas.width, s.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return {
    buffers: {
      color: r,
      depth: a,
      stencil: o
    },
    enable: ft,
    disable: lt,
    bindFramebuffer: Bt,
    drawBuffers: Pt,
    useProgram: ee,
    setBlending: B,
    setMaterial: oe,
    setFlipSided: qt,
    setCullFace: Wt,
    setLineWidth: It,
    setPolygonOffset: Mt,
    setScissorTest: it,
    activeTexture: E,
    bindTexture: v,
    unbindTexture: z,
    compressedTexImage2D: K,
    compressedTexImage3D: Z,
    texImage2D: gt,
    texImage3D: Ct,
    updateUBOMapping: Ot,
    uniformBlockBinding: Ut,
    texStorage2D: Et,
    texStorage3D: et,
    texSubImage2D: Y,
    texSubImage3D: yt,
    compressedTexSubImage2D: ht,
    compressedTexSubImage3D: ut,
    scissor: Ft,
    viewport: mt,
    reset: Yt
  };
}
function Wa(s, t, e, n) {
  const i = Yd(n);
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
function Yd(s) {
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
function $d(s, t, e, n, i, r, a) {
  const o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), l = new ct(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const p = /* @__PURE__ */ new WeakMap();
  let f = !1;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(E, v) {
    return f ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(E, v)
    ) : is("canvas");
  }
  function M(E, v, z) {
    let K = 1;
    const Z = it(E);
    if ((Z.width > z || Z.height > z) && (K = z / Math.max(Z.width, Z.height)), K < 1)
      if (typeof HTMLImageElement < "u" && E instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && E instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && E instanceof ImageBitmap || typeof VideoFrame < "u" && E instanceof VideoFrame) {
        const Y = Math.floor(K * Z.width), yt = Math.floor(K * Z.height);
        u === void 0 && (u = g(Y, yt));
        const ht = v ? g(Y, yt) : u;
        return ht.width = Y, ht.height = yt, ht.getContext("2d").drawImage(E, 0, 0, Y, yt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + Z.width + "x" + Z.height + ") to (" + Y + "x" + yt + ")."), ht;
      } else
        return "data" in E && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + Z.width + "x" + Z.height + ")."), E;
    return E;
  }
  function m(E) {
    return E.generateMipmaps;
  }
  function d(E) {
    s.generateMipmap(E);
  }
  function S(E) {
    return E.isWebGLCubeRenderTarget ? s.TEXTURE_CUBE_MAP : E.isWebGL3DRenderTarget ? s.TEXTURE_3D : E.isWebGLArrayRenderTarget || E.isCompressedArrayTexture ? s.TEXTURE_2D_ARRAY : s.TEXTURE_2D;
  }
  function w(E, v, z, K, Z = !1) {
    if (E !== null) {
      if (s[E] !== void 0) return s[E];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + E + "'");
    }
    let Y = v;
    if (v === s.RED && (z === s.FLOAT && (Y = s.R32F), z === s.HALF_FLOAT && (Y = s.R16F), z === s.UNSIGNED_BYTE && (Y = s.R8)), v === s.RED_INTEGER && (z === s.UNSIGNED_BYTE && (Y = s.R8UI), z === s.UNSIGNED_SHORT && (Y = s.R16UI), z === s.UNSIGNED_INT && (Y = s.R32UI), z === s.BYTE && (Y = s.R8I), z === s.SHORT && (Y = s.R16I), z === s.INT && (Y = s.R32I)), v === s.RG && (z === s.FLOAT && (Y = s.RG32F), z === s.HALF_FLOAT && (Y = s.RG16F), z === s.UNSIGNED_BYTE && (Y = s.RG8)), v === s.RG_INTEGER && (z === s.UNSIGNED_BYTE && (Y = s.RG8UI), z === s.UNSIGNED_SHORT && (Y = s.RG16UI), z === s.UNSIGNED_INT && (Y = s.RG32UI), z === s.BYTE && (Y = s.RG8I), z === s.SHORT && (Y = s.RG16I), z === s.INT && (Y = s.RG32I)), v === s.RGB_INTEGER && (z === s.UNSIGNED_BYTE && (Y = s.RGB8UI), z === s.UNSIGNED_SHORT && (Y = s.RGB16UI), z === s.UNSIGNED_INT && (Y = s.RGB32UI), z === s.BYTE && (Y = s.RGB8I), z === s.SHORT && (Y = s.RGB16I), z === s.INT && (Y = s.RGB32I)), v === s.RGBA_INTEGER && (z === s.UNSIGNED_BYTE && (Y = s.RGBA8UI), z === s.UNSIGNED_SHORT && (Y = s.RGBA16UI), z === s.UNSIGNED_INT && (Y = s.RGBA32UI), z === s.BYTE && (Y = s.RGBA8I), z === s.SHORT && (Y = s.RGBA16I), z === s.INT && (Y = s.RGBA32I)), v === s.RGB && z === s.UNSIGNED_INT_5_9_9_9_REV && (Y = s.RGB9_E5), v === s.RGBA) {
      const yt = Z ? Zs : ie.getTransfer(K);
      z === s.FLOAT && (Y = s.RGBA32F), z === s.HALF_FLOAT && (Y = s.RGBA16F), z === s.UNSIGNED_BYTE && (Y = yt === ue ? s.SRGB8_ALPHA8 : s.RGBA8), z === s.UNSIGNED_SHORT_4_4_4_4 && (Y = s.RGBA4), z === s.UNSIGNED_SHORT_5_5_5_1 && (Y = s.RGB5_A1);
    }
    return (Y === s.R16F || Y === s.R32F || Y === s.RG16F || Y === s.RG32F || Y === s.RGBA16F || Y === s.RGBA32F) && t.get("EXT_color_buffer_float"), Y;
  }
  function _(E, v) {
    let z;
    return E ? v === null || v === 1014 || v === 1020 ? z = s.DEPTH24_STENCIL8 : v === 1015 ? z = s.DEPTH32F_STENCIL8 : v === 1012 && (z = s.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : v === null || v === 1014 || v === 1020 ? z = s.DEPTH_COMPONENT24 : v === 1015 ? z = s.DEPTH_COMPONENT32F : v === 1012 && (z = s.DEPTH_COMPONENT16), z;
  }
  function D(E, v) {
    return m(E) === !0 || E.isFramebufferTexture && E.minFilter !== 1003 && E.minFilter !== 1006 ? Math.log2(Math.max(v.width, v.height)) + 1 : E.mipmaps !== void 0 && E.mipmaps.length > 0 ? E.mipmaps.length : E.isCompressedTexture && Array.isArray(E.image) ? v.mipmaps.length : 1;
  }
  function A(E) {
    const v = E.target;
    v.removeEventListener("dispose", A), T(v), v.isVideoTexture && h.delete(v);
  }
  function P(E) {
    const v = E.target;
    v.removeEventListener("dispose", P), x(v);
  }
  function T(E) {
    const v = n.get(E);
    if (v.__webglInit === void 0) return;
    const z = E.source, K = p.get(z);
    if (K) {
      const Z = K[v.__cacheKey];
      Z.usedTimes--, Z.usedTimes === 0 && y(E), Object.keys(K).length === 0 && p.delete(z);
    }
    n.remove(E);
  }
  function y(E) {
    const v = n.get(E);
    s.deleteTexture(v.__webglTexture);
    const z = E.source, K = p.get(z);
    delete K[v.__cacheKey], a.memory.textures--;
  }
  function x(E) {
    const v = n.get(E);
    if (E.depthTexture && (E.depthTexture.dispose(), n.remove(E.depthTexture)), E.isWebGLCubeRenderTarget)
      for (let K = 0; K < 6; K++) {
        if (Array.isArray(v.__webglFramebuffer[K]))
          for (let Z = 0; Z < v.__webglFramebuffer[K].length; Z++) s.deleteFramebuffer(v.__webglFramebuffer[K][Z]);
        else
          s.deleteFramebuffer(v.__webglFramebuffer[K]);
        v.__webglDepthbuffer && s.deleteRenderbuffer(v.__webglDepthbuffer[K]);
      }
    else {
      if (Array.isArray(v.__webglFramebuffer))
        for (let K = 0; K < v.__webglFramebuffer.length; K++) s.deleteFramebuffer(v.__webglFramebuffer[K]);
      else
        s.deleteFramebuffer(v.__webglFramebuffer);
      if (v.__webglDepthbuffer && s.deleteRenderbuffer(v.__webglDepthbuffer), v.__webglMultisampledFramebuffer && s.deleteFramebuffer(v.__webglMultisampledFramebuffer), v.__webglColorRenderbuffer)
        for (let K = 0; K < v.__webglColorRenderbuffer.length; K++)
          v.__webglColorRenderbuffer[K] && s.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);
      v.__webglDepthRenderbuffer && s.deleteRenderbuffer(v.__webglDepthRenderbuffer);
    }
    const z = E.textures;
    for (let K = 0, Z = z.length; K < Z; K++) {
      const Y = n.get(z[K]);
      Y.__webglTexture && (s.deleteTexture(Y.__webglTexture), a.memory.textures--), n.remove(z[K]);
    }
    n.remove(E);
  }
  let R = 0;
  function U() {
    R = 0;
  }
  function L() {
    const E = R;
    return E >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + E + " texture units while this GPU supports only " + i.maxTextures), R += 1, E;
  }
  function I(E) {
    const v = [];
    return v.push(E.wrapS), v.push(E.wrapT), v.push(E.wrapR || 0), v.push(E.magFilter), v.push(E.minFilter), v.push(E.anisotropy), v.push(E.internalFormat), v.push(E.format), v.push(E.type), v.push(E.generateMipmaps), v.push(E.premultiplyAlpha), v.push(E.flipY), v.push(E.unpackAlignment), v.push(E.colorSpace), v.join();
  }
  function V(E, v) {
    const z = n.get(E);
    if (E.isVideoTexture && It(E), E.isRenderTargetTexture === !1 && E.version > 0 && z.__version !== E.version) {
      const K = E.image;
      if (K === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (K.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        j(z, E, v);
        return;
      }
    }
    e.bindTexture(s.TEXTURE_2D, z.__webglTexture, s.TEXTURE0 + v);
  }
  function G(E, v) {
    const z = n.get(E);
    if (E.version > 0 && z.__version !== E.version) {
      j(z, E, v);
      return;
    }
    e.bindTexture(s.TEXTURE_2D_ARRAY, z.__webglTexture, s.TEXTURE0 + v);
  }
  function $(E, v) {
    const z = n.get(E);
    if (E.version > 0 && z.__version !== E.version) {
      j(z, E, v);
      return;
    }
    e.bindTexture(s.TEXTURE_3D, z.__webglTexture, s.TEXTURE0 + v);
  }
  function W(E, v) {
    const z = n.get(E);
    if (E.version > 0 && z.__version !== E.version) {
      rt(z, E, v);
      return;
    }
    e.bindTexture(s.TEXTURE_CUBE_MAP, z.__webglTexture, s.TEXTURE0 + v);
  }
  const nt = {
    1e3: s.REPEAT,
    1001: s.CLAMP_TO_EDGE,
    1002: s.MIRRORED_REPEAT
  }, ot = {
    1003: s.NEAREST,
    1004: s.NEAREST_MIPMAP_NEAREST,
    1005: s.NEAREST_MIPMAP_LINEAR,
    1006: s.LINEAR,
    1007: s.LINEAR_MIPMAP_NEAREST,
    1008: s.LINEAR_MIPMAP_LINEAR
  }, Tt = {
    512: s.NEVER,
    519: s.ALWAYS,
    513: s.LESS,
    515: s.LEQUAL,
    514: s.EQUAL,
    518: s.GEQUAL,
    516: s.GREATER,
    517: s.NOTEQUAL
  };
  function Rt(E, v) {
    if (v.type === 1015 && t.has("OES_texture_float_linear") === !1 && (v.magFilter === 1006 || v.magFilter === 1007 || v.magFilter === 1005 || v.magFilter === 1008 || v.minFilter === 1006 || v.minFilter === 1007 || v.minFilter === 1005 || v.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), s.texParameteri(E, s.TEXTURE_WRAP_S, nt[v.wrapS]), s.texParameteri(E, s.TEXTURE_WRAP_T, nt[v.wrapT]), (E === s.TEXTURE_3D || E === s.TEXTURE_2D_ARRAY) && s.texParameteri(E, s.TEXTURE_WRAP_R, nt[v.wrapR]), s.texParameteri(E, s.TEXTURE_MAG_FILTER, ot[v.magFilter]), s.texParameteri(E, s.TEXTURE_MIN_FILTER, ot[v.minFilter]), v.compareFunction && (s.texParameteri(E, s.TEXTURE_COMPARE_MODE, s.COMPARE_REF_TO_TEXTURE), s.texParameteri(E, s.TEXTURE_COMPARE_FUNC, Tt[v.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (v.magFilter === 1003 || v.minFilter !== 1005 && v.minFilter !== 1008 || v.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (v.anisotropy > 1 || n.get(v).__currentAnisotropy) {
        const z = t.get("EXT_texture_filter_anisotropic");
        s.texParameterf(E, z.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, i.getMaxAnisotropy())), n.get(v).__currentAnisotropy = v.anisotropy;
      }
    }
  }
  function Nt(E, v) {
    let z = !1;
    E.__webglInit === void 0 && (E.__webglInit = !0, v.addEventListener("dispose", A));
    const K = v.source;
    let Z = p.get(K);
    Z === void 0 && (Z = {}, p.set(K, Z));
    const Y = I(v);
    if (Y !== E.__cacheKey) {
      Z[Y] === void 0 && (Z[Y] = {
        texture: s.createTexture(),
        usedTimes: 0
      }, a.memory.textures++, z = !0), Z[Y].usedTimes++;
      const yt = Z[E.__cacheKey];
      yt !== void 0 && (Z[E.__cacheKey].usedTimes--, yt.usedTimes === 0 && y(v)), E.__cacheKey = Y, E.__webglTexture = Z[Y].texture;
    }
    return z;
  }
  function j(E, v, z) {
    let K = s.TEXTURE_2D;
    (v.isDataArrayTexture || v.isCompressedArrayTexture) && (K = s.TEXTURE_2D_ARRAY), v.isData3DTexture && (K = s.TEXTURE_3D);
    const Z = Nt(E, v), Y = v.source;
    e.bindTexture(K, E.__webglTexture, s.TEXTURE0 + z);
    const yt = n.get(Y);
    if (Y.version !== yt.__version || Z === !0) {
      e.activeTexture(s.TEXTURE0 + z);
      const ht = ie.getPrimaries(ie.workingColorSpace), ut = v.colorSpace === "" ? null : ie.getPrimaries(v.colorSpace), Et = v.colorSpace === "" || ht === ut ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, v.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, v.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, Et);
      let et = M(v.image, !1, i.maxTextureSize);
      et = Mt(v, et);
      const gt = r.convert(v.format, v.colorSpace), Ct = r.convert(v.type);
      let Ft = w(v.internalFormat, gt, Ct, v.colorSpace, v.isVideoTexture);
      Rt(K, v);
      let mt;
      const Ot = v.mipmaps, Ut = v.isVideoTexture !== !0, Yt = yt.__version === void 0 || Z === !0, N = Y.dataReady, at = D(v, et);
      if (v.isDepthTexture)
        Ft = _(v.format === 1027, v.type), Yt && (Ut ? e.texStorage2D(s.TEXTURE_2D, 1, Ft, et.width, et.height) : e.texImage2D(s.TEXTURE_2D, 0, Ft, et.width, et.height, 0, gt, Ct, null));
      else if (v.isDataTexture)
        if (Ot.length > 0) {
          Ut && Yt && e.texStorage2D(s.TEXTURE_2D, at, Ft, Ot[0].width, Ot[0].height);
          for (let H = 0, J = Ot.length; H < J; H++)
            mt = Ot[H], Ut ? N && e.texSubImage2D(s.TEXTURE_2D, H, 0, 0, mt.width, mt.height, gt, Ct, mt.data) : e.texImage2D(s.TEXTURE_2D, H, Ft, mt.width, mt.height, 0, gt, Ct, mt.data);
          v.generateMipmaps = !1;
        } else
          Ut ? (Yt && e.texStorage2D(s.TEXTURE_2D, at, Ft, et.width, et.height), N && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, et.width, et.height, gt, Ct, et.data)) : e.texImage2D(s.TEXTURE_2D, 0, Ft, et.width, et.height, 0, gt, Ct, et.data);
      else if (v.isCompressedTexture)
        if (v.isCompressedArrayTexture) {
          Ut && Yt && e.texStorage3D(s.TEXTURE_2D_ARRAY, at, Ft, Ot[0].width, Ot[0].height, et.depth);
          for (let H = 0, J = Ot.length; H < J; H++)
            if (mt = Ot[H], v.format !== 1023)
              if (gt !== null)
                if (Ut) {
                  if (N)
                    if (v.layerUpdates.size > 0) {
                      const pt = Wa(mt.width, mt.height, v.format, v.type);
                      for (const vt of v.layerUpdates) {
                        const zt = mt.data.subarray(
                          vt * pt / mt.data.BYTES_PER_ELEMENT,
                          (vt + 1) * pt / mt.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, H, 0, 0, vt, mt.width, mt.height, 1, gt, zt);
                      }
                      v.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, H, 0, 0, 0, mt.width, mt.height, et.depth, gt, mt.data);
                } else
                  e.compressedTexImage3D(s.TEXTURE_2D_ARRAY, H, Ft, mt.width, mt.height, et.depth, 0, mt.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Ut ? N && e.texSubImage3D(s.TEXTURE_2D_ARRAY, H, 0, 0, 0, mt.width, mt.height, et.depth, gt, Ct, mt.data) : e.texImage3D(s.TEXTURE_2D_ARRAY, H, Ft, mt.width, mt.height, et.depth, 0, gt, Ct, mt.data);
        } else {
          Ut && Yt && e.texStorage2D(s.TEXTURE_2D, at, Ft, Ot[0].width, Ot[0].height);
          for (let H = 0, J = Ot.length; H < J; H++)
            mt = Ot[H], v.format !== 1023 ? gt !== null ? Ut ? N && e.compressedTexSubImage2D(s.TEXTURE_2D, H, 0, 0, mt.width, mt.height, gt, mt.data) : e.compressedTexImage2D(s.TEXTURE_2D, H, Ft, mt.width, mt.height, 0, mt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Ut ? N && e.texSubImage2D(s.TEXTURE_2D, H, 0, 0, mt.width, mt.height, gt, Ct, mt.data) : e.texImage2D(s.TEXTURE_2D, H, Ft, mt.width, mt.height, 0, gt, Ct, mt.data);
        }
      else if (v.isDataArrayTexture)
        if (Ut) {
          if (Yt && e.texStorage3D(s.TEXTURE_2D_ARRAY, at, Ft, et.width, et.height, et.depth), N)
            if (v.layerUpdates.size > 0) {
              const H = Wa(et.width, et.height, v.format, v.type);
              for (const J of v.layerUpdates) {
                const pt = et.data.subarray(
                  J * H / et.data.BYTES_PER_ELEMENT,
                  (J + 1) * H / et.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, J, et.width, et.height, 1, gt, Ct, pt);
              }
              v.clearLayerUpdates();
            } else
              e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, 0, et.width, et.height, et.depth, gt, Ct, et.data);
        } else
          e.texImage3D(s.TEXTURE_2D_ARRAY, 0, Ft, et.width, et.height, et.depth, 0, gt, Ct, et.data);
      else if (v.isData3DTexture)
        Ut ? (Yt && e.texStorage3D(s.TEXTURE_3D, at, Ft, et.width, et.height, et.depth), N && e.texSubImage3D(s.TEXTURE_3D, 0, 0, 0, 0, et.width, et.height, et.depth, gt, Ct, et.data)) : e.texImage3D(s.TEXTURE_3D, 0, Ft, et.width, et.height, et.depth, 0, gt, Ct, et.data);
      else if (v.isFramebufferTexture) {
        if (Yt)
          if (Ut)
            e.texStorage2D(s.TEXTURE_2D, at, Ft, et.width, et.height);
          else {
            let H = et.width, J = et.height;
            for (let pt = 0; pt < at; pt++)
              e.texImage2D(s.TEXTURE_2D, pt, Ft, H, J, 0, gt, Ct, null), H >>= 1, J >>= 1;
          }
      } else if (Ot.length > 0) {
        if (Ut && Yt) {
          const H = it(Ot[0]);
          e.texStorage2D(s.TEXTURE_2D, at, Ft, H.width, H.height);
        }
        for (let H = 0, J = Ot.length; H < J; H++)
          mt = Ot[H], Ut ? N && e.texSubImage2D(s.TEXTURE_2D, H, 0, 0, gt, Ct, mt) : e.texImage2D(s.TEXTURE_2D, H, Ft, gt, Ct, mt);
        v.generateMipmaps = !1;
      } else if (Ut) {
        if (Yt) {
          const H = it(et);
          e.texStorage2D(s.TEXTURE_2D, at, Ft, H.width, H.height);
        }
        N && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, gt, Ct, et);
      } else
        e.texImage2D(s.TEXTURE_2D, 0, Ft, gt, Ct, et);
      m(v) && d(K), yt.__version = Y.version, v.onUpdate && v.onUpdate(v);
    }
    E.__version = v.version;
  }
  function rt(E, v, z) {
    if (v.image.length !== 6) return;
    const K = Nt(E, v), Z = v.source;
    e.bindTexture(s.TEXTURE_CUBE_MAP, E.__webglTexture, s.TEXTURE0 + z);
    const Y = n.get(Z);
    if (Z.version !== Y.__version || K === !0) {
      e.activeTexture(s.TEXTURE0 + z);
      const yt = ie.getPrimaries(ie.workingColorSpace), ht = v.colorSpace === "" ? null : ie.getPrimaries(v.colorSpace), ut = v.colorSpace === "" || yt === ht ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, v.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, v.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, ut);
      const Et = v.isCompressedTexture || v.image[0].isCompressedTexture, et = v.image[0] && v.image[0].isDataTexture, gt = [];
      for (let J = 0; J < 6; J++)
        !Et && !et ? gt[J] = M(v.image[J], !0, i.maxCubemapSize) : gt[J] = et ? v.image[J].image : v.image[J], gt[J] = Mt(v, gt[J]);
      const Ct = gt[0], Ft = r.convert(v.format, v.colorSpace), mt = r.convert(v.type), Ot = w(v.internalFormat, Ft, mt, v.colorSpace), Ut = v.isVideoTexture !== !0, Yt = Y.__version === void 0 || K === !0, N = Z.dataReady;
      let at = D(v, Ct);
      Rt(s.TEXTURE_CUBE_MAP, v);
      let H;
      if (Et) {
        Ut && Yt && e.texStorage2D(s.TEXTURE_CUBE_MAP, at, Ot, Ct.width, Ct.height);
        for (let J = 0; J < 6; J++) {
          H = gt[J].mipmaps;
          for (let pt = 0; pt < H.length; pt++) {
            const vt = H[pt];
            v.format !== 1023 ? Ft !== null ? Ut ? N && e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, pt, 0, 0, vt.width, vt.height, Ft, vt.data) : e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, pt, Ot, vt.width, vt.height, 0, vt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Ut ? N && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, pt, 0, 0, vt.width, vt.height, Ft, mt, vt.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, pt, Ot, vt.width, vt.height, 0, Ft, mt, vt.data);
          }
        }
      } else {
        if (H = v.mipmaps, Ut && Yt) {
          H.length > 0 && at++;
          const J = it(gt[0]);
          e.texStorage2D(s.TEXTURE_CUBE_MAP, at, Ot, J.width, J.height);
        }
        for (let J = 0; J < 6; J++)
          if (et) {
            Ut ? N && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, 0, 0, gt[J].width, gt[J].height, Ft, mt, gt[J].data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, Ot, gt[J].width, gt[J].height, 0, Ft, mt, gt[J].data);
            for (let pt = 0; pt < H.length; pt++) {
              const zt = H[pt].image[J].image;
              Ut ? N && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, pt + 1, 0, 0, zt.width, zt.height, Ft, mt, zt.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, pt + 1, Ot, zt.width, zt.height, 0, Ft, mt, zt.data);
            }
          } else {
            Ut ? N && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, 0, 0, Ft, mt, gt[J]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, Ot, Ft, mt, gt[J]);
            for (let pt = 0; pt < H.length; pt++) {
              const vt = H[pt];
              Ut ? N && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, pt + 1, 0, 0, Ft, mt, vt.image[J]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, pt + 1, Ot, Ft, mt, vt.image[J]);
            }
          }
      }
      m(v) && d(s.TEXTURE_CUBE_MAP), Y.__version = Z.version, v.onUpdate && v.onUpdate(v);
    }
    E.__version = v.version;
  }
  function At(E, v, z, K, Z, Y) {
    const yt = r.convert(z.format, z.colorSpace), ht = r.convert(z.type), ut = w(z.internalFormat, yt, ht, z.colorSpace), Et = n.get(v), et = n.get(z);
    if (et.__renderTarget = v, !Et.__hasExternalTextures) {
      const gt = Math.max(1, v.width >> Y), Ct = Math.max(1, v.height >> Y);
      Z === s.TEXTURE_3D || Z === s.TEXTURE_2D_ARRAY ? e.texImage3D(Z, Y, ut, gt, Ct, v.depth, 0, yt, ht, null) : e.texImage2D(Z, Y, ut, gt, Ct, 0, yt, ht, null);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, E), Wt(v) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, K, Z, et.__webglTexture, 0, qt(v)) : (Z === s.TEXTURE_2D || Z >= s.TEXTURE_CUBE_MAP_POSITIVE_X && Z <= s.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s.framebufferTexture2D(s.FRAMEBUFFER, K, Z, et.__webglTexture, Y), e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function ft(E, v, z) {
    if (s.bindRenderbuffer(s.RENDERBUFFER, E), v.depthBuffer) {
      const K = v.depthTexture, Z = K && K.isDepthTexture ? K.type : null, Y = _(v.stencilBuffer, Z), yt = v.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, ht = qt(v);
      Wt(v) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, ht, Y, v.width, v.height) : z ? s.renderbufferStorageMultisample(s.RENDERBUFFER, ht, Y, v.width, v.height) : s.renderbufferStorage(s.RENDERBUFFER, Y, v.width, v.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, yt, s.RENDERBUFFER, E);
    } else {
      const K = v.textures;
      for (let Z = 0; Z < K.length; Z++) {
        const Y = K[Z], yt = r.convert(Y.format, Y.colorSpace), ht = r.convert(Y.type), ut = w(Y.internalFormat, yt, ht, Y.colorSpace), Et = qt(v);
        z && Wt(v) === !1 ? s.renderbufferStorageMultisample(s.RENDERBUFFER, Et, ut, v.width, v.height) : Wt(v) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, Et, ut, v.width, v.height) : s.renderbufferStorage(s.RENDERBUFFER, ut, v.width, v.height);
      }
    }
    s.bindRenderbuffer(s.RENDERBUFFER, null);
  }
  function lt(E, v) {
    if (v && v.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(s.FRAMEBUFFER, E), !(v.depthTexture && v.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const K = n.get(v.depthTexture);
    K.__renderTarget = v, (!K.__webglTexture || v.depthTexture.image.width !== v.width || v.depthTexture.image.height !== v.height) && (v.depthTexture.image.width = v.width, v.depthTexture.image.height = v.height, v.depthTexture.needsUpdate = !0), V(v.depthTexture, 0);
    const Z = K.__webglTexture, Y = qt(v);
    if (v.depthTexture.format === 1026)
      Wt(v) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, Z, 0, Y) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, Z, 0);
    else if (v.depthTexture.format === 1027)
      Wt(v) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, Z, 0, Y) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, Z, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Bt(E) {
    const v = n.get(E), z = E.isWebGLCubeRenderTarget === !0;
    if (v.__boundDepthTexture !== E.depthTexture) {
      const K = E.depthTexture;
      if (v.__depthDisposeCallback && v.__depthDisposeCallback(), K) {
        const Z = () => {
          delete v.__boundDepthTexture, delete v.__depthDisposeCallback, K.removeEventListener("dispose", Z);
        };
        K.addEventListener("dispose", Z), v.__depthDisposeCallback = Z;
      }
      v.__boundDepthTexture = K;
    }
    if (E.depthTexture && !v.__autoAllocateDepthBuffer) {
      if (z) throw new Error("target.depthTexture not supported in Cube render targets");
      lt(v.__webglFramebuffer, E);
    } else if (z) {
      v.__webglDepthbuffer = [];
      for (let K = 0; K < 6; K++)
        if (e.bindFramebuffer(s.FRAMEBUFFER, v.__webglFramebuffer[K]), v.__webglDepthbuffer[K] === void 0)
          v.__webglDepthbuffer[K] = s.createRenderbuffer(), ft(v.__webglDepthbuffer[K], E, !1);
        else {
          const Z = E.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, Y = v.__webglDepthbuffer[K];
          s.bindRenderbuffer(s.RENDERBUFFER, Y), s.framebufferRenderbuffer(s.FRAMEBUFFER, Z, s.RENDERBUFFER, Y);
        }
    } else if (e.bindFramebuffer(s.FRAMEBUFFER, v.__webglFramebuffer), v.__webglDepthbuffer === void 0)
      v.__webglDepthbuffer = s.createRenderbuffer(), ft(v.__webglDepthbuffer, E, !1);
    else {
      const K = E.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, Z = v.__webglDepthbuffer;
      s.bindRenderbuffer(s.RENDERBUFFER, Z), s.framebufferRenderbuffer(s.FRAMEBUFFER, K, s.RENDERBUFFER, Z);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function Pt(E, v, z) {
    const K = n.get(E);
    v !== void 0 && At(K.__webglFramebuffer, E, E.texture, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, 0), z !== void 0 && Bt(E);
  }
  function ee(E) {
    const v = E.texture, z = n.get(E), K = n.get(v);
    E.addEventListener("dispose", P);
    const Z = E.textures, Y = E.isWebGLCubeRenderTarget === !0, yt = Z.length > 1;
    if (yt || (K.__webglTexture === void 0 && (K.__webglTexture = s.createTexture()), K.__version = v.version, a.memory.textures++), Y) {
      z.__webglFramebuffer = [];
      for (let ht = 0; ht < 6; ht++)
        if (v.mipmaps && v.mipmaps.length > 0) {
          z.__webglFramebuffer[ht] = [];
          for (let ut = 0; ut < v.mipmaps.length; ut++)
            z.__webglFramebuffer[ht][ut] = s.createFramebuffer();
        } else
          z.__webglFramebuffer[ht] = s.createFramebuffer();
    } else {
      if (v.mipmaps && v.mipmaps.length > 0) {
        z.__webglFramebuffer = [];
        for (let ht = 0; ht < v.mipmaps.length; ht++)
          z.__webglFramebuffer[ht] = s.createFramebuffer();
      } else
        z.__webglFramebuffer = s.createFramebuffer();
      if (yt)
        for (let ht = 0, ut = Z.length; ht < ut; ht++) {
          const Et = n.get(Z[ht]);
          Et.__webglTexture === void 0 && (Et.__webglTexture = s.createTexture(), a.memory.textures++);
        }
      if (E.samples > 0 && Wt(E) === !1) {
        z.__webglMultisampledFramebuffer = s.createFramebuffer(), z.__webglColorRenderbuffer = [], e.bindFramebuffer(s.FRAMEBUFFER, z.__webglMultisampledFramebuffer);
        for (let ht = 0; ht < Z.length; ht++) {
          const ut = Z[ht];
          z.__webglColorRenderbuffer[ht] = s.createRenderbuffer(), s.bindRenderbuffer(s.RENDERBUFFER, z.__webglColorRenderbuffer[ht]);
          const Et = r.convert(ut.format, ut.colorSpace), et = r.convert(ut.type), gt = w(ut.internalFormat, Et, et, ut.colorSpace, E.isXRRenderTarget === !0), Ct = qt(E);
          s.renderbufferStorageMultisample(s.RENDERBUFFER, Ct, gt, E.width, E.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ht, s.RENDERBUFFER, z.__webglColorRenderbuffer[ht]);
        }
        s.bindRenderbuffer(s.RENDERBUFFER, null), E.depthBuffer && (z.__webglDepthRenderbuffer = s.createRenderbuffer(), ft(z.__webglDepthRenderbuffer, E, !0)), e.bindFramebuffer(s.FRAMEBUFFER, null);
      }
    }
    if (Y) {
      e.bindTexture(s.TEXTURE_CUBE_MAP, K.__webglTexture), Rt(s.TEXTURE_CUBE_MAP, v);
      for (let ht = 0; ht < 6; ht++)
        if (v.mipmaps && v.mipmaps.length > 0)
          for (let ut = 0; ut < v.mipmaps.length; ut++)
            At(z.__webglFramebuffer[ht][ut], E, v, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + ht, ut);
        else
          At(z.__webglFramebuffer[ht], E, v, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + ht, 0);
      m(v) && d(s.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (yt) {
      for (let ht = 0, ut = Z.length; ht < ut; ht++) {
        const Et = Z[ht], et = n.get(Et);
        e.bindTexture(s.TEXTURE_2D, et.__webglTexture), Rt(s.TEXTURE_2D, Et), At(z.__webglFramebuffer, E, Et, s.COLOR_ATTACHMENT0 + ht, s.TEXTURE_2D, 0), m(Et) && d(s.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let ht = s.TEXTURE_2D;
      if ((E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) && (ht = E.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY), e.bindTexture(ht, K.__webglTexture), Rt(ht, v), v.mipmaps && v.mipmaps.length > 0)
        for (let ut = 0; ut < v.mipmaps.length; ut++)
          At(z.__webglFramebuffer[ut], E, v, s.COLOR_ATTACHMENT0, ht, ut);
      else
        At(z.__webglFramebuffer, E, v, s.COLOR_ATTACHMENT0, ht, 0);
      m(v) && d(ht), e.unbindTexture();
    }
    E.depthBuffer && Bt(E);
  }
  function Xt(E) {
    const v = E.textures;
    for (let z = 0, K = v.length; z < K; z++) {
      const Z = v[z];
      if (m(Z)) {
        const Y = S(E), yt = n.get(Z).__webglTexture;
        e.bindTexture(Y, yt), d(Y), e.unbindTexture();
      }
    }
  }
  const se = [], B = [];
  function oe(E) {
    if (E.samples > 0) {
      if (Wt(E) === !1) {
        const v = E.textures, z = E.width, K = E.height;
        let Z = s.COLOR_BUFFER_BIT;
        const Y = E.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, yt = n.get(E), ht = v.length > 1;
        if (ht)
          for (let ut = 0; ut < v.length; ut++)
            e.bindFramebuffer(s.FRAMEBUFFER, yt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.RENDERBUFFER, null), e.bindFramebuffer(s.FRAMEBUFFER, yt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.TEXTURE_2D, null, 0);
        e.bindFramebuffer(s.READ_FRAMEBUFFER, yt.__webglMultisampledFramebuffer), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, yt.__webglFramebuffer);
        for (let ut = 0; ut < v.length; ut++) {
          if (E.resolveDepthBuffer && (E.depthBuffer && (Z |= s.DEPTH_BUFFER_BIT), E.stencilBuffer && E.resolveStencilBuffer && (Z |= s.STENCIL_BUFFER_BIT)), ht) {
            s.framebufferRenderbuffer(s.READ_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.RENDERBUFFER, yt.__webglColorRenderbuffer[ut]);
            const Et = n.get(v[ut]).__webglTexture;
            s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, Et, 0);
          }
          s.blitFramebuffer(0, 0, z, K, 0, 0, z, K, Z, s.NEAREST), c === !0 && (se.length = 0, B.length = 0, se.push(s.COLOR_ATTACHMENT0 + ut), E.depthBuffer && E.resolveDepthBuffer === !1 && (se.push(Y), B.push(Y), s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, B)), s.invalidateFramebuffer(s.READ_FRAMEBUFFER, se));
        }
        if (e.bindFramebuffer(s.READ_FRAMEBUFFER, null), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), ht)
          for (let ut = 0; ut < v.length; ut++) {
            e.bindFramebuffer(s.FRAMEBUFFER, yt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.RENDERBUFFER, yt.__webglColorRenderbuffer[ut]);
            const Et = n.get(v[ut]).__webglTexture;
            e.bindFramebuffer(s.FRAMEBUFFER, yt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.TEXTURE_2D, Et, 0);
          }
        e.bindFramebuffer(s.DRAW_FRAMEBUFFER, yt.__webglMultisampledFramebuffer);
      } else if (E.depthBuffer && E.resolveDepthBuffer === !1 && c) {
        const v = E.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT;
        s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, [v]);
      }
    }
  }
  function qt(E) {
    return Math.min(i.maxSamples, E.samples);
  }
  function Wt(E) {
    const v = n.get(E);
    return E.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && v.__useRenderToTexture !== !1;
  }
  function It(E) {
    const v = a.render.frame;
    h.get(E) !== v && (h.set(E, v), E.update());
  }
  function Mt(E, v) {
    const z = E.colorSpace, K = E.format, Z = E.type;
    return E.isCompressedTexture === !0 || E.isVideoTexture === !0 || z !== si && z !== "" && (ie.getTransfer(z) === ue ? (K !== 1023 || Z !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", z)), v;
  }
  function it(E) {
    return typeof HTMLImageElement < "u" && E instanceof HTMLImageElement ? (l.width = E.naturalWidth || E.width, l.height = E.naturalHeight || E.height) : typeof VideoFrame < "u" && E instanceof VideoFrame ? (l.width = E.displayWidth, l.height = E.displayHeight) : (l.width = E.width, l.height = E.height), l;
  }
  this.allocateTextureUnit = L, this.resetTextureUnits = U, this.setTexture2D = V, this.setTexture2DArray = G, this.setTexture3D = $, this.setTextureCube = W, this.rebindTextures = Pt, this.setupRenderTarget = ee, this.updateRenderTargetMipmap = Xt, this.updateMultisampleRenderTarget = oe, this.setupDepthRenderbuffer = Bt, this.setupFrameBufferTexture = At, this.useMultisampledRTT = Wt;
}
function jd(s, t) {
  function e(n, i = "") {
    let r;
    const a = ie.getTransfer(i);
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
class Kd extends $e {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
class ye extends _e {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Zd = { type: "move" };
class Rr {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new ye(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new ye(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new C(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new C()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new ye(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new C(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new C()), this._grip;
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
    const o = this._targetRay, c = this._grip, l = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (l && t.hand) {
        a = !0;
        for (const M of t.hand.values()) {
          const m = e.getJointPose(M, n), d = this._getHandJoint(l, M);
          m !== null && (d.matrix.fromArray(m.transform.matrix), d.matrix.decompose(d.position, d.rotation, d.scale), d.matrixWorldNeedsUpdate = !0, d.jointRadius = m.radius), d.visible = m !== null;
        }
        const h = l.joints["index-finger-tip"], u = l.joints["thumb-tip"], p = h.position.distanceTo(u.position), f = 0.02, g = 5e-3;
        l.inputState.pinching && p > f + g ? (l.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !l.inputState.pinching && p <= f - g && (l.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        c !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (c.matrix.fromArray(r.transform.matrix), c.matrix.decompose(c.position, c.rotation, c.scale), c.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (c.hasLinearVelocity = !0, c.linearVelocity.copy(r.linearVelocity)) : c.hasLinearVelocity = !1, r.angularVelocity ? (c.hasAngularVelocity = !0, c.angularVelocity.copy(r.angularVelocity)) : c.hasAngularVelocity = !1));
      o !== null && (i = e.getPose(t.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (o.matrix.fromArray(i.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(i.linearVelocity)) : o.hasLinearVelocity = !1, i.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(i.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Zd)));
    }
    return o !== null && (o.visible = i !== null), c !== null && (c.visible = r !== null), l !== null && (l.visible = a !== null), this;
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
const Jd = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Qd = `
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
class tf {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const i = new Oe(), r = t.properties.get(i);
      r.__webglTexture = e.texture, (e.depthNear != n.depthNear || e.depthFar != n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new Ae({
        vertexShader: Jd,
        fragmentShader: Qd,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new tt(new Qe(20, 20), n);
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
class ef extends Ii {
  constructor(t, e) {
    super();
    const n = this;
    let i = null, r = 1, a = null, o = "local-floor", c = 1, l = null, h = null, u = null, p = null, f = null, g = null;
    const M = new tf(), m = e.getContextAttributes();
    let d = null, S = null;
    const w = [], _ = [], D = new ct();
    let A = null;
    const P = new $e();
    P.viewport = new fe();
    const T = new $e();
    T.viewport = new fe();
    const y = [P, T], x = new Kd();
    let R = null, U = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(j) {
      let rt = w[j];
      return rt === void 0 && (rt = new Rr(), w[j] = rt), rt.getTargetRaySpace();
    }, this.getControllerGrip = function(j) {
      let rt = w[j];
      return rt === void 0 && (rt = new Rr(), w[j] = rt), rt.getGripSpace();
    }, this.getHand = function(j) {
      let rt = w[j];
      return rt === void 0 && (rt = new Rr(), w[j] = rt), rt.getHandSpace();
    };
    function L(j) {
      const rt = _.indexOf(j.inputSource);
      if (rt === -1)
        return;
      const At = w[rt];
      At !== void 0 && (At.update(j.inputSource, j.frame, l || a), At.dispatchEvent({ type: j.type, data: j.inputSource }));
    }
    function I() {
      i.removeEventListener("select", L), i.removeEventListener("selectstart", L), i.removeEventListener("selectend", L), i.removeEventListener("squeeze", L), i.removeEventListener("squeezestart", L), i.removeEventListener("squeezeend", L), i.removeEventListener("end", I), i.removeEventListener("inputsourceschange", V);
      for (let j = 0; j < w.length; j++) {
        const rt = _[j];
        rt !== null && (_[j] = null, w[j].disconnect(rt));
      }
      R = null, U = null, M.reset(), t.setRenderTarget(d), f = null, p = null, u = null, i = null, S = null, Nt.stop(), n.isPresenting = !1, t.setPixelRatio(A), t.setSize(D.width, D.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(j) {
      r = j, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(j) {
      o = j, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || a;
    }, this.setReferenceSpace = function(j) {
      l = j;
    }, this.getBaseLayer = function() {
      return p !== null ? p : f;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(j) {
      if (i = j, i !== null) {
        if (d = t.getRenderTarget(), i.addEventListener("select", L), i.addEventListener("selectstart", L), i.addEventListener("selectend", L), i.addEventListener("squeeze", L), i.addEventListener("squeezestart", L), i.addEventListener("squeezeend", L), i.addEventListener("end", I), i.addEventListener("inputsourceschange", V), m.xrCompatible !== !0 && await e.makeXRCompatible(), A = t.getPixelRatio(), t.getSize(D), i.renderState.layers === void 0) {
          const rt = {
            antialias: m.antialias,
            alpha: !0,
            depth: m.depth,
            stencil: m.stencil,
            framebufferScaleFactor: r
          };
          f = new XRWebGLLayer(i, e, rt), i.updateRenderState({ baseLayer: f }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, !1), S = new sn(
            f.framebufferWidth,
            f.framebufferHeight,
            {
              format: 1023,
              type: 1009,
              colorSpace: t.outputColorSpace,
              stencilBuffer: m.stencil
            }
          );
        } else {
          let rt = null, At = null, ft = null;
          m.depth && (ft = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, rt = m.stencil ? 1027 : 1026, At = m.stencil ? 1020 : 1014);
          const lt = {
            colorFormat: e.RGBA8,
            depthFormat: ft,
            scaleFactor: r
          };
          u = new XRWebGLBinding(i, e), p = u.createProjectionLayer(lt), i.updateRenderState({ layers: [p] }), t.setPixelRatio(1), t.setSize(p.textureWidth, p.textureHeight, !1), S = new sn(
            p.textureWidth,
            p.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new wo(p.textureWidth, p.textureHeight, At, void 0, void 0, void 0, void 0, void 0, void 0, rt),
              stencilBuffer: m.stencil,
              colorSpace: t.outputColorSpace,
              samples: m.antialias ? 4 : 0,
              resolveDepthBuffer: p.ignoreDepthValues === !1
            }
          );
        }
        S.isXRRenderTarget = !0, this.setFoveation(c), l = null, a = await i.requestReferenceSpace(o), Nt.setContext(i), Nt.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null)
        return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return M.getDepthTexture();
    };
    function V(j) {
      for (let rt = 0; rt < j.removed.length; rt++) {
        const At = j.removed[rt], ft = _.indexOf(At);
        ft >= 0 && (_[ft] = null, w[ft].disconnect(At));
      }
      for (let rt = 0; rt < j.added.length; rt++) {
        const At = j.added[rt];
        let ft = _.indexOf(At);
        if (ft === -1) {
          for (let Bt = 0; Bt < w.length; Bt++)
            if (Bt >= _.length) {
              _.push(At), ft = Bt;
              break;
            } else if (_[Bt] === null) {
              _[Bt] = At, ft = Bt;
              break;
            }
          if (ft === -1) break;
        }
        const lt = w[ft];
        lt && lt.connect(At);
      }
    }
    const G = new C(), $ = new C();
    function W(j, rt, At) {
      G.setFromMatrixPosition(rt.matrixWorld), $.setFromMatrixPosition(At.matrixWorld);
      const ft = G.distanceTo($), lt = rt.projectionMatrix.elements, Bt = At.projectionMatrix.elements, Pt = lt[14] / (lt[10] - 1), ee = lt[14] / (lt[10] + 1), Xt = (lt[9] + 1) / lt[5], se = (lt[9] - 1) / lt[5], B = (lt[8] - 1) / lt[0], oe = (Bt[8] + 1) / Bt[0], qt = Pt * B, Wt = Pt * oe, It = ft / (-B + oe), Mt = It * -B;
      if (rt.matrixWorld.decompose(j.position, j.quaternion, j.scale), j.translateX(Mt), j.translateZ(It), j.matrixWorld.compose(j.position, j.quaternion, j.scale), j.matrixWorldInverse.copy(j.matrixWorld).invert(), lt[10] === -1)
        j.projectionMatrix.copy(rt.projectionMatrix), j.projectionMatrixInverse.copy(rt.projectionMatrixInverse);
      else {
        const it = Pt + It, E = ee + It, v = qt - Mt, z = Wt + (ft - Mt), K = Xt * ee / E * it, Z = se * ee / E * it;
        j.projectionMatrix.makePerspective(v, z, K, Z, it, E), j.projectionMatrixInverse.copy(j.projectionMatrix).invert();
      }
    }
    function nt(j, rt) {
      rt === null ? j.matrixWorld.copy(j.matrix) : j.matrixWorld.multiplyMatrices(rt.matrixWorld, j.matrix), j.matrixWorldInverse.copy(j.matrixWorld).invert();
    }
    this.updateCamera = function(j) {
      if (i === null) return;
      let rt = j.near, At = j.far;
      M.texture !== null && (M.depthNear > 0 && (rt = M.depthNear), M.depthFar > 0 && (At = M.depthFar)), x.near = T.near = P.near = rt, x.far = T.far = P.far = At, (R !== x.near || U !== x.far) && (i.updateRenderState({
        depthNear: x.near,
        depthFar: x.far
      }), R = x.near, U = x.far), P.layers.mask = j.layers.mask | 2, T.layers.mask = j.layers.mask | 4, x.layers.mask = P.layers.mask | T.layers.mask;
      const ft = j.parent, lt = x.cameras;
      nt(x, ft);
      for (let Bt = 0; Bt < lt.length; Bt++)
        nt(lt[Bt], ft);
      lt.length === 2 ? W(x, P, T) : x.projectionMatrix.copy(P.projectionMatrix), ot(j, x, ft);
    };
    function ot(j, rt, At) {
      At === null ? j.matrix.copy(rt.matrixWorld) : (j.matrix.copy(At.matrixWorld), j.matrix.invert(), j.matrix.multiply(rt.matrixWorld)), j.matrix.decompose(j.position, j.quaternion, j.scale), j.updateMatrixWorld(!0), j.projectionMatrix.copy(rt.projectionMatrix), j.projectionMatrixInverse.copy(rt.projectionMatrixInverse), j.isPerspectiveCamera && (j.fov = Xs * 2 * Math.atan(1 / j.projectionMatrix.elements[5]), j.zoom = 1);
    }
    this.getCamera = function() {
      return x;
    }, this.getFoveation = function() {
      if (!(p === null && f === null))
        return c;
    }, this.setFoveation = function(j) {
      c = j, p !== null && (p.fixedFoveation = j), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = j);
    }, this.hasDepthSensing = function() {
      return M.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return M.getMesh(x);
    };
    let Tt = null;
    function Rt(j, rt) {
      if (h = rt.getViewerPose(l || a), g = rt, h !== null) {
        const At = h.views;
        f !== null && (t.setRenderTargetFramebuffer(S, f.framebuffer), t.setRenderTarget(S));
        let ft = !1;
        At.length !== x.cameras.length && (x.cameras.length = 0, ft = !0);
        for (let Bt = 0; Bt < At.length; Bt++) {
          const Pt = At[Bt];
          let ee = null;
          if (f !== null)
            ee = f.getViewport(Pt);
          else {
            const se = u.getViewSubImage(p, Pt);
            ee = se.viewport, Bt === 0 && (t.setRenderTargetTextures(
              S,
              se.colorTexture,
              p.ignoreDepthValues ? void 0 : se.depthStencilTexture
            ), t.setRenderTarget(S));
          }
          let Xt = y[Bt];
          Xt === void 0 && (Xt = new $e(), Xt.layers.enable(Bt), Xt.viewport = new fe(), y[Bt] = Xt), Xt.matrix.fromArray(Pt.transform.matrix), Xt.matrix.decompose(Xt.position, Xt.quaternion, Xt.scale), Xt.projectionMatrix.fromArray(Pt.projectionMatrix), Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(), Xt.viewport.set(ee.x, ee.y, ee.width, ee.height), Bt === 0 && (x.matrix.copy(Xt.matrix), x.matrix.decompose(x.position, x.quaternion, x.scale)), ft === !0 && x.cameras.push(Xt);
        }
        const lt = i.enabledFeatures;
        if (lt && lt.includes("depth-sensing")) {
          const Bt = u.getDepthInformation(At[0]);
          Bt && Bt.isValid && Bt.texture && M.init(t, Bt, i.renderState);
        }
      }
      for (let At = 0; At < w.length; At++) {
        const ft = _[At], lt = w[At];
        ft !== null && lt !== void 0 && lt.update(ft, rt, l || a);
      }
      Tt && Tt(j, rt), rt.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: rt }), g = null;
    }
    const Nt = new bo();
    Nt.setAnimationLoop(Rt), this.setAnimationLoop = function(j) {
      Tt = j;
    }, this.dispose = function() {
    };
  }
}
const Zn = /* @__PURE__ */ new _n(), nf = /* @__PURE__ */ new ce();
function sf(s, t) {
  function e(m, d) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), d.value.copy(m.matrix);
  }
  function n(m, d) {
    d.color.getRGB(m.fogColor.value, yo(s)), d.isFog ? (m.fogNear.value = d.near, m.fogFar.value = d.far) : d.isFogExp2 && (m.fogDensity.value = d.density);
  }
  function i(m, d, S, w, _) {
    d.isMeshBasicMaterial || d.isMeshLambertMaterial ? r(m, d) : d.isMeshToonMaterial ? (r(m, d), u(m, d)) : d.isMeshPhongMaterial ? (r(m, d), h(m, d)) : d.isMeshStandardMaterial ? (r(m, d), p(m, d), d.isMeshPhysicalMaterial && f(m, d, _)) : d.isMeshMatcapMaterial ? (r(m, d), g(m, d)) : d.isMeshDepthMaterial ? r(m, d) : d.isMeshDistanceMaterial ? (r(m, d), M(m, d)) : d.isMeshNormalMaterial ? r(m, d) : d.isLineBasicMaterial ? (a(m, d), d.isLineDashedMaterial && o(m, d)) : d.isPointsMaterial ? c(m, d, S, w) : d.isSpriteMaterial ? l(m, d) : d.isShadowMaterial ? (m.color.value.copy(d.color), m.opacity.value = d.opacity) : d.isShaderMaterial && (d.uniformsNeedUpdate = !1);
  }
  function r(m, d) {
    m.opacity.value = d.opacity, d.color && m.diffuse.value.copy(d.color), d.emissive && m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity), d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.bumpMap && (m.bumpMap.value = d.bumpMap, e(d.bumpMap, m.bumpMapTransform), m.bumpScale.value = d.bumpScale, d.side === 1 && (m.bumpScale.value *= -1)), d.normalMap && (m.normalMap.value = d.normalMap, e(d.normalMap, m.normalMapTransform), m.normalScale.value.copy(d.normalScale), d.side === 1 && m.normalScale.value.negate()), d.displacementMap && (m.displacementMap.value = d.displacementMap, e(d.displacementMap, m.displacementMapTransform), m.displacementScale.value = d.displacementScale, m.displacementBias.value = d.displacementBias), d.emissiveMap && (m.emissiveMap.value = d.emissiveMap, e(d.emissiveMap, m.emissiveMapTransform)), d.specularMap && (m.specularMap.value = d.specularMap, e(d.specularMap, m.specularMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
    const S = t.get(d), w = S.envMap, _ = S.envMapRotation;
    w && (m.envMap.value = w, Zn.copy(_), Zn.x *= -1, Zn.y *= -1, Zn.z *= -1, w.isCubeTexture && w.isRenderTargetTexture === !1 && (Zn.y *= -1, Zn.z *= -1), m.envMapRotation.value.setFromMatrix4(nf.makeRotationFromEuler(Zn)), m.flipEnvMap.value = w.isCubeTexture && w.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = d.reflectivity, m.ior.value = d.ior, m.refractionRatio.value = d.refractionRatio), d.lightMap && (m.lightMap.value = d.lightMap, m.lightMapIntensity.value = d.lightMapIntensity, e(d.lightMap, m.lightMapTransform)), d.aoMap && (m.aoMap.value = d.aoMap, m.aoMapIntensity.value = d.aoMapIntensity, e(d.aoMap, m.aoMapTransform));
  }
  function a(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, d.map && (m.map.value = d.map, e(d.map, m.mapTransform));
  }
  function o(m, d) {
    m.dashSize.value = d.dashSize, m.totalSize.value = d.dashSize + d.gapSize, m.scale.value = d.scale;
  }
  function c(m, d, S, w) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.size.value = d.size * S, m.scale.value = w * 0.5, d.map && (m.map.value = d.map, e(d.map, m.uvTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function l(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.rotation.value = d.rotation, d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function h(m, d) {
    m.specular.value.copy(d.specular), m.shininess.value = Math.max(d.shininess, 1e-4);
  }
  function u(m, d) {
    d.gradientMap && (m.gradientMap.value = d.gradientMap);
  }
  function p(m, d) {
    m.metalness.value = d.metalness, d.metalnessMap && (m.metalnessMap.value = d.metalnessMap, e(d.metalnessMap, m.metalnessMapTransform)), m.roughness.value = d.roughness, d.roughnessMap && (m.roughnessMap.value = d.roughnessMap, e(d.roughnessMap, m.roughnessMapTransform)), d.envMap && (m.envMapIntensity.value = d.envMapIntensity);
  }
  function f(m, d, S) {
    m.ior.value = d.ior, d.sheen > 0 && (m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen), m.sheenRoughness.value = d.sheenRoughness, d.sheenColorMap && (m.sheenColorMap.value = d.sheenColorMap, e(d.sheenColorMap, m.sheenColorMapTransform)), d.sheenRoughnessMap && (m.sheenRoughnessMap.value = d.sheenRoughnessMap, e(d.sheenRoughnessMap, m.sheenRoughnessMapTransform))), d.clearcoat > 0 && (m.clearcoat.value = d.clearcoat, m.clearcoatRoughness.value = d.clearcoatRoughness, d.clearcoatMap && (m.clearcoatMap.value = d.clearcoatMap, e(d.clearcoatMap, m.clearcoatMapTransform)), d.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap, e(d.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), d.clearcoatNormalMap && (m.clearcoatNormalMap.value = d.clearcoatNormalMap, e(d.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale), d.side === 1 && m.clearcoatNormalScale.value.negate())), d.dispersion > 0 && (m.dispersion.value = d.dispersion), d.iridescence > 0 && (m.iridescence.value = d.iridescence, m.iridescenceIOR.value = d.iridescenceIOR, m.iridescenceThicknessMinimum.value = d.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = d.iridescenceThicknessRange[1], d.iridescenceMap && (m.iridescenceMap.value = d.iridescenceMap, e(d.iridescenceMap, m.iridescenceMapTransform)), d.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = d.iridescenceThicknessMap, e(d.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), d.transmission > 0 && (m.transmission.value = d.transmission, m.transmissionSamplerMap.value = S.texture, m.transmissionSamplerSize.value.set(S.width, S.height), d.transmissionMap && (m.transmissionMap.value = d.transmissionMap, e(d.transmissionMap, m.transmissionMapTransform)), m.thickness.value = d.thickness, d.thicknessMap && (m.thicknessMap.value = d.thicknessMap, e(d.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = d.attenuationDistance, m.attenuationColor.value.copy(d.attenuationColor)), d.anisotropy > 0 && (m.anisotropyVector.value.set(d.anisotropy * Math.cos(d.anisotropyRotation), d.anisotropy * Math.sin(d.anisotropyRotation)), d.anisotropyMap && (m.anisotropyMap.value = d.anisotropyMap, e(d.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = d.specularIntensity, m.specularColor.value.copy(d.specularColor), d.specularColorMap && (m.specularColorMap.value = d.specularColorMap, e(d.specularColorMap, m.specularColorMapTransform)), d.specularIntensityMap && (m.specularIntensityMap.value = d.specularIntensityMap, e(d.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, d) {
    d.matcap && (m.matcap.value = d.matcap);
  }
  function M(m, d) {
    const S = t.get(d).light;
    m.referencePosition.value.setFromMatrixPosition(S.matrixWorld), m.nearDistance.value = S.shadow.camera.near, m.farDistance.value = S.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: i
  };
}
function rf(s, t, e, n) {
  let i = {}, r = {}, a = [];
  const o = s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(S, w) {
    const _ = w.program;
    n.uniformBlockBinding(S, _);
  }
  function l(S, w) {
    let _ = i[S.id];
    _ === void 0 && (g(S), _ = h(S), i[S.id] = _, S.addEventListener("dispose", m));
    const D = w.program;
    n.updateUBOMapping(S, D);
    const A = t.render.frame;
    r[S.id] !== A && (p(S), r[S.id] = A);
  }
  function h(S) {
    const w = u();
    S.__bindingPointIndex = w;
    const _ = s.createBuffer(), D = S.__size, A = S.usage;
    return s.bindBuffer(s.UNIFORM_BUFFER, _), s.bufferData(s.UNIFORM_BUFFER, D, A), s.bindBuffer(s.UNIFORM_BUFFER, null), s.bindBufferBase(s.UNIFORM_BUFFER, w, _), _;
  }
  function u() {
    for (let S = 0; S < o; S++)
      if (a.indexOf(S) === -1)
        return a.push(S), S;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function p(S) {
    const w = i[S.id], _ = S.uniforms, D = S.__cache;
    s.bindBuffer(s.UNIFORM_BUFFER, w);
    for (let A = 0, P = _.length; A < P; A++) {
      const T = Array.isArray(_[A]) ? _[A] : [_[A]];
      for (let y = 0, x = T.length; y < x; y++) {
        const R = T[y];
        if (f(R, A, y, D) === !0) {
          const U = R.__offset, L = Array.isArray(R.value) ? R.value : [R.value];
          let I = 0;
          for (let V = 0; V < L.length; V++) {
            const G = L[V], $ = M(G);
            typeof G == "number" || typeof G == "boolean" ? (R.__data[0] = G, s.bufferSubData(s.UNIFORM_BUFFER, U + I, R.__data)) : G.isMatrix3 ? (R.__data[0] = G.elements[0], R.__data[1] = G.elements[1], R.__data[2] = G.elements[2], R.__data[3] = 0, R.__data[4] = G.elements[3], R.__data[5] = G.elements[4], R.__data[6] = G.elements[5], R.__data[7] = 0, R.__data[8] = G.elements[6], R.__data[9] = G.elements[7], R.__data[10] = G.elements[8], R.__data[11] = 0) : (G.toArray(R.__data, I), I += $.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          s.bufferSubData(s.UNIFORM_BUFFER, U, R.__data);
        }
      }
    }
    s.bindBuffer(s.UNIFORM_BUFFER, null);
  }
  function f(S, w, _, D) {
    const A = S.value, P = w + "_" + _;
    if (D[P] === void 0)
      return typeof A == "number" || typeof A == "boolean" ? D[P] = A : D[P] = A.clone(), !0;
    {
      const T = D[P];
      if (typeof A == "number" || typeof A == "boolean") {
        if (T !== A)
          return D[P] = A, !0;
      } else if (T.equals(A) === !1)
        return T.copy(A), !0;
    }
    return !1;
  }
  function g(S) {
    const w = S.uniforms;
    let _ = 0;
    const D = 16;
    for (let P = 0, T = w.length; P < T; P++) {
      const y = Array.isArray(w[P]) ? w[P] : [w[P]];
      for (let x = 0, R = y.length; x < R; x++) {
        const U = y[x], L = Array.isArray(U.value) ? U.value : [U.value];
        for (let I = 0, V = L.length; I < V; I++) {
          const G = L[I], $ = M(G), W = _ % D, nt = W % $.boundary, ot = W + nt;
          _ += nt, ot !== 0 && D - ot < $.storage && (_ += D - ot), U.__data = new Float32Array($.storage / Float32Array.BYTES_PER_ELEMENT), U.__offset = _, _ += $.storage;
        }
      }
    }
    const A = _ % D;
    return A > 0 && (_ += D - A), S.__size = _, S.__cache = {}, this;
  }
  function M(S) {
    const w = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof S == "number" || typeof S == "boolean" ? (w.boundary = 4, w.storage = 4) : S.isVector2 ? (w.boundary = 8, w.storage = 8) : S.isVector3 || S.isColor ? (w.boundary = 16, w.storage = 12) : S.isVector4 ? (w.boundary = 16, w.storage = 16) : S.isMatrix3 ? (w.boundary = 48, w.storage = 48) : S.isMatrix4 ? (w.boundary = 64, w.storage = 64) : S.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", S), w;
  }
  function m(S) {
    const w = S.target;
    w.removeEventListener("dispose", m);
    const _ = a.indexOf(w.__bindingPointIndex);
    a.splice(_, 1), s.deleteBuffer(i[w.id]), delete i[w.id], delete r[w.id];
  }
  function d() {
    for (const S in i)
      s.deleteBuffer(i[S]);
    a = [], i = {}, r = {};
  }
  return {
    bind: c,
    update: l,
    dispose: d
  };
}
class af {
  constructor(t = {}) {
    const {
      canvas: e = Xo(),
      context: n = null,
      depth: i = !0,
      stencil: r = !1,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: c = !0,
      preserveDrawingBuffer: l = !1,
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
    const g = new Uint32Array(4), M = new Int32Array(4);
    let m = null, d = null;
    const S = [], w = [];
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
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Be, this.toneMapping = 0, this.toneMappingExposure = 1;
    const _ = this;
    let D = !1, A = 0, P = 0, T = null, y = -1, x = null;
    const R = new fe(), U = new fe();
    let L = null;
    const I = new kt(0);
    let V = 0, G = e.width, $ = e.height, W = 1, nt = null, ot = null;
    const Tt = new fe(0, 0, G, $), Rt = new fe(0, 0, G, $);
    let Nt = !1;
    const j = new Wr();
    let rt = !1, At = !1;
    const ft = new ce(), lt = new ce(), Bt = new C(), Pt = new fe(), ee = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let Xt = !1;
    function se() {
      return T === null ? W : 1;
    }
    let B = n;
    function oe(b, O) {
      return e.getContext(b, O);
    }
    try {
      const b = {
        alpha: !0,
        depth: i,
        stencil: r,
        antialias: o,
        premultipliedAlpha: c,
        preserveDrawingBuffer: l,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r170"), e.addEventListener("webglcontextlost", J, !1), e.addEventListener("webglcontextrestored", pt, !1), e.addEventListener("webglcontextcreationerror", vt, !1), B === null) {
        const O = "webgl2";
        if (B = oe(O, b), B === null)
          throw oe(O) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (b) {
      throw console.error("THREE.WebGLRenderer: " + b.message), b;
    }
    let qt, Wt, It, Mt, it, E, v, z, K, Z, Y, yt, ht, ut, Et, et, gt, Ct, Ft, mt, Ot, Ut, Yt, N;
    function at() {
      qt = new hu(B), qt.init(), Ut = new jd(B, qt), Wt = new su(B, qt, t, Ut), It = new qd(B, qt), Wt.reverseDepthBuffer && p && It.buffers.depth.setReversed(!0), Mt = new fu(B), it = new Ld(), E = new $d(B, qt, It, it, Wt, Ut, Mt), v = new au(_), z = new cu(_), K = new yl(B), Yt = new nu(B, K), Z = new uu(B, K, Mt, Yt), Y = new mu(B, Z, K, Mt), Ft = new pu(B, Wt, E), et = new ru(it), yt = new Pd(_, v, z, qt, Wt, Yt, et), ht = new sf(_, it), ut = new Id(), Et = new kd(qt), Ct = new eu(_, v, z, It, Y, f, c), gt = new Wd(_, Y, Wt), N = new rf(B, Mt, Wt, It), mt = new iu(B, qt, Mt), Ot = new du(B, qt, Mt), Mt.programs = yt.programs, _.capabilities = Wt, _.extensions = qt, _.properties = it, _.renderLists = ut, _.shadowMap = gt, _.state = It, _.info = Mt;
    }
    at();
    const H = new ef(_, B);
    this.xr = H, this.getContext = function() {
      return B;
    }, this.getContextAttributes = function() {
      return B.getContextAttributes();
    }, this.forceContextLoss = function() {
      const b = qt.get("WEBGL_lose_context");
      b && b.loseContext();
    }, this.forceContextRestore = function() {
      const b = qt.get("WEBGL_lose_context");
      b && b.restoreContext();
    }, this.getPixelRatio = function() {
      return W;
    }, this.setPixelRatio = function(b) {
      b !== void 0 && (W = b, this.setSize(G, $, !1));
    }, this.getSize = function(b) {
      return b.set(G, $);
    }, this.setSize = function(b, O, X = !0) {
      if (H.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      G = b, $ = O, e.width = Math.floor(b * W), e.height = Math.floor(O * W), X === !0 && (e.style.width = b + "px", e.style.height = O + "px"), this.setViewport(0, 0, b, O);
    }, this.getDrawingBufferSize = function(b) {
      return b.set(G * W, $ * W).floor();
    }, this.setDrawingBufferSize = function(b, O, X) {
      G = b, $ = O, W = X, e.width = Math.floor(b * X), e.height = Math.floor(O * X), this.setViewport(0, 0, b, O);
    }, this.getCurrentViewport = function(b) {
      return b.copy(R);
    }, this.getViewport = function(b) {
      return b.copy(Tt);
    }, this.setViewport = function(b, O, X, q) {
      b.isVector4 ? Tt.set(b.x, b.y, b.z, b.w) : Tt.set(b, O, X, q), It.viewport(R.copy(Tt).multiplyScalar(W).round());
    }, this.getScissor = function(b) {
      return b.copy(Rt);
    }, this.setScissor = function(b, O, X, q) {
      b.isVector4 ? Rt.set(b.x, b.y, b.z, b.w) : Rt.set(b, O, X, q), It.scissor(U.copy(Rt).multiplyScalar(W).round());
    }, this.getScissorTest = function() {
      return Nt;
    }, this.setScissorTest = function(b) {
      It.setScissorTest(Nt = b);
    }, this.setOpaqueSort = function(b) {
      nt = b;
    }, this.setTransparentSort = function(b) {
      ot = b;
    }, this.getClearColor = function(b) {
      return b.copy(Ct.getClearColor());
    }, this.setClearColor = function() {
      Ct.setClearColor.apply(Ct, arguments);
    }, this.getClearAlpha = function() {
      return Ct.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ct.setClearAlpha.apply(Ct, arguments);
    }, this.clear = function(b = !0, O = !0, X = !0) {
      let q = 0;
      if (b) {
        let k = !1;
        if (T !== null) {
          const st = T.texture.format;
          k = st === 1033 || st === 1031 || st === 1029;
        }
        if (k) {
          const st = T.texture.type, _t = st === 1009 || st === 1014 || st === 1012 || st === 1020 || st === 1017 || st === 1018, wt = Ct.getClearColor(), Lt = Ct.getClearAlpha(), Vt = wt.r, Gt = wt.g, bt = wt.b;
          _t ? (g[0] = Vt, g[1] = Gt, g[2] = bt, g[3] = Lt, B.clearBufferuiv(B.COLOR, 0, g)) : (M[0] = Vt, M[1] = Gt, M[2] = bt, M[3] = Lt, B.clearBufferiv(B.COLOR, 0, M));
        } else
          q |= B.COLOR_BUFFER_BIT;
      }
      O && (q |= B.DEPTH_BUFFER_BIT), X && (q |= B.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), B.clear(q);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", J, !1), e.removeEventListener("webglcontextrestored", pt, !1), e.removeEventListener("webglcontextcreationerror", vt, !1), ut.dispose(), Et.dispose(), it.dispose(), v.dispose(), z.dispose(), Y.dispose(), Yt.dispose(), N.dispose(), yt.dispose(), H.dispose(), H.removeEventListener("sessionstart", Gn), H.removeEventListener("sessionend", Vn), dn.stop();
    };
    function J(b) {
      b.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), D = !0;
    }
    function pt() {
      console.log("THREE.WebGLRenderer: Context Restored."), D = !1;
      const b = Mt.autoReset, O = gt.enabled, X = gt.autoUpdate, q = gt.needsUpdate, k = gt.type;
      at(), Mt.autoReset = b, gt.enabled = O, gt.autoUpdate = X, gt.needsUpdate = q, gt.type = k;
    }
    function vt(b) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", b.statusMessage);
    }
    function zt(b) {
      const O = b.target;
      O.removeEventListener("dispose", zt), me(O);
    }
    function me(b) {
      Se(b), it.remove(b);
    }
    function Se(b) {
      const O = it.get(b).programs;
      O !== void 0 && (O.forEach(function(X) {
        yt.releaseProgram(X);
      }), b.isShaderMaterial && yt.releaseShaderCache(b));
    }
    this.renderBufferDirect = function(b, O, X, q, k, st) {
      O === null && (O = ee);
      const _t = k.isMesh && k.matrixWorld.determinant() < 0, wt = cs(b, O, X, q, k);
      It.setMaterial(q, _t);
      let Lt = X.index, Vt = 1;
      if (q.wireframe === !0) {
        if (Lt = Z.getWireframeAttribute(X), Lt === void 0) return;
        Vt = 2;
      }
      const Gt = X.drawRange, bt = X.attributes.position;
      let Jt = Gt.start * Vt, ae = (Gt.start + Gt.count) * Vt;
      st !== null && (Jt = Math.max(Jt, st.start * Vt), ae = Math.min(ae, (st.start + st.count) * Vt)), Lt !== null ? (Jt = Math.max(Jt, 0), ae = Math.min(ae, Lt.count)) : bt != null && (Jt = Math.max(Jt, 0), ae = Math.min(ae, bt.count));
      const he = ae - Jt;
      if (he < 0 || he === 1 / 0) return;
      Yt.setup(k, q, wt, X, Lt);
      let we, Kt = mt;
      if (Lt !== null && (we = K.get(Lt), Kt = Ot, Kt.setIndex(we)), k.isMesh)
        q.wireframe === !0 ? (It.setLineWidth(q.wireframeLinewidth * se()), Kt.setMode(B.LINES)) : Kt.setMode(B.TRIANGLES);
      else if (k.isLine) {
        let Dt = q.linewidth;
        Dt === void 0 && (Dt = 1), It.setLineWidth(Dt * se()), k.isLineSegments ? Kt.setMode(B.LINES) : k.isLineLoop ? Kt.setMode(B.LINE_LOOP) : Kt.setMode(B.LINE_STRIP);
      } else k.isPoints ? Kt.setMode(B.POINTS) : k.isSprite && Kt.setMode(B.TRIANGLES);
      if (k.isBatchedMesh)
        if (k._multiDrawInstances !== null)
          Kt.renderMultiDrawInstances(k._multiDrawStarts, k._multiDrawCounts, k._multiDrawCount, k._multiDrawInstances);
        else if (qt.get("WEBGL_multi_draw"))
          Kt.renderMultiDraw(k._multiDrawStarts, k._multiDrawCounts, k._multiDrawCount);
        else {
          const Dt = k._multiDrawStarts, Ve = k._multiDrawCounts, ne = k._multiDrawCount, Ce = Lt ? K.get(Lt).bytesPerElement : 1, yn = it.get(q).currentProgram.getUniforms();
          for (let Fe = 0; Fe < ne; Fe++)
            yn.setValue(B, "_gl_DrawID", Fe), Kt.render(Dt[Fe] / Ce, Ve[Fe]);
        }
      else if (k.isInstancedMesh)
        Kt.renderInstances(Jt, he, k.count);
      else if (X.isInstancedBufferGeometry) {
        const Dt = X._maxInstanceCount !== void 0 ? X._maxInstanceCount : 1 / 0, Ve = Math.min(X.instanceCount, Dt);
        Kt.renderInstances(Jt, he, Ve);
      } else
        Kt.render(Jt, he);
    };
    function Qt(b, O, X) {
      b.transparent === !0 && b.side === 2 && b.forceSinglePass === !1 ? (b.side = 1, b.needsUpdate = !0, Wn(b, O, X), b.side = 0, b.needsUpdate = !0, Wn(b, O, X), b.side = 2) : Wn(b, O, X);
    }
    this.compile = function(b, O, X = null) {
      X === null && (X = b), d = Et.get(X), d.init(O), w.push(d), X.traverseVisible(function(k) {
        k.isLight && k.layers.test(O.layers) && (d.pushLight(k), k.castShadow && d.pushShadow(k));
      }), b !== X && b.traverseVisible(function(k) {
        k.isLight && k.layers.test(O.layers) && (d.pushLight(k), k.castShadow && d.pushShadow(k));
      }), d.setupLights();
      const q = /* @__PURE__ */ new Set();
      return b.traverse(function(k) {
        if (!(k.isMesh || k.isPoints || k.isLine || k.isSprite))
          return;
        const st = k.material;
        if (st)
          if (Array.isArray(st))
            for (let _t = 0; _t < st.length; _t++) {
              const wt = st[_t];
              Qt(wt, X, k), q.add(wt);
            }
          else
            Qt(st, X, k), q.add(st);
      }), w.pop(), d = null, q;
    }, this.compileAsync = function(b, O, X = null) {
      const q = this.compile(b, O, X);
      return new Promise((k) => {
        function st() {
          if (q.forEach(function(_t) {
            it.get(_t).currentProgram.isReady() && q.delete(_t);
          }), q.size === 0) {
            k(b);
            return;
          }
          setTimeout(st, 10);
        }
        qt.get("KHR_parallel_shader_compile") !== null ? st() : setTimeout(st, 10);
      });
    };
    let qe = null;
    function Ge(b) {
      qe && qe(b);
    }
    function Gn() {
      dn.stop();
    }
    function Vn() {
      dn.start();
    }
    const dn = new bo();
    dn.setAnimationLoop(Ge), typeof self < "u" && dn.setContext(self), this.setAnimationLoop = function(b) {
      qe = b, H.setAnimationLoop(b), b === null ? dn.stop() : dn.start();
    }, H.addEventListener("sessionstart", Gn), H.addEventListener("sessionend", Vn), this.render = function(b, O) {
      if (O !== void 0 && O.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (D === !0) return;
      if (b.matrixWorldAutoUpdate === !0 && b.updateMatrixWorld(), O.parent === null && O.matrixWorldAutoUpdate === !0 && O.updateMatrixWorld(), H.enabled === !0 && H.isPresenting === !0 && (H.cameraAutoUpdate === !0 && H.updateCamera(O), O = H.getCamera()), b.isScene === !0 && b.onBeforeRender(_, b, O, T), d = Et.get(b, w.length), d.init(O), w.push(d), lt.multiplyMatrices(O.projectionMatrix, O.matrixWorldInverse), j.setFromProjectionMatrix(lt), At = this.localClippingEnabled, rt = et.init(this.clippingPlanes, At), m = ut.get(b, S.length), m.init(), S.push(m), H.enabled === !0 && H.isPresenting === !0) {
        const st = _.xr.getDepthSensingMesh();
        st !== null && oi(st, O, -1 / 0, _.sortObjects);
      }
      oi(b, O, 0, _.sortObjects), m.finish(), _.sortObjects === !0 && m.sort(nt, ot), Xt = H.enabled === !1 || H.isPresenting === !1 || H.hasDepthSensing() === !1, Xt && Ct.addToRenderList(m, b), this.info.render.frame++, rt === !0 && et.beginShadows();
      const X = d.state.shadowsArray;
      gt.render(X, b, O), rt === !0 && et.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const q = m.opaque, k = m.transmissive;
      if (d.setupLights(), O.isArrayCamera) {
        const st = O.cameras;
        if (k.length > 0)
          for (let _t = 0, wt = st.length; _t < wt; _t++) {
            const Lt = st[_t];
            Hn(q, k, b, Lt);
          }
        Xt && Ct.render(b);
        for (let _t = 0, wt = st.length; _t < wt; _t++) {
          const Lt = st[_t];
          Ye(m, b, Lt, Lt.viewport);
        }
      } else
        k.length > 0 && Hn(q, k, b, O), Xt && Ct.render(b), Ye(m, b, O);
      T !== null && (E.updateMultisampleRenderTarget(T), E.updateRenderTargetMipmap(T)), b.isScene === !0 && b.onAfterRender(_, b, O), Yt.resetDefaultState(), y = -1, x = null, w.pop(), w.length > 0 ? (d = w[w.length - 1], rt === !0 && et.setGlobalState(_.clippingPlanes, d.state.camera)) : d = null, S.pop(), S.length > 0 ? m = S[S.length - 1] : m = null;
    };
    function oi(b, O, X, q) {
      if (b.visible === !1) return;
      if (b.layers.test(O.layers)) {
        if (b.isGroup)
          X = b.renderOrder;
        else if (b.isLOD)
          b.autoUpdate === !0 && b.update(O);
        else if (b.isLight)
          d.pushLight(b), b.castShadow && d.pushShadow(b);
        else if (b.isSprite) {
          if (!b.frustumCulled || j.intersectsSprite(b)) {
            q && Pt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(lt);
            const _t = Y.update(b), wt = b.material;
            wt.visible && m.push(b, _t, wt, X, Pt.z, null);
          }
        } else if ((b.isMesh || b.isLine || b.isPoints) && (!b.frustumCulled || j.intersectsObject(b))) {
          const _t = Y.update(b), wt = b.material;
          if (q && (b.boundingSphere !== void 0 ? (b.boundingSphere === null && b.computeBoundingSphere(), Pt.copy(b.boundingSphere.center)) : (_t.boundingSphere === null && _t.computeBoundingSphere(), Pt.copy(_t.boundingSphere.center)), Pt.applyMatrix4(b.matrixWorld).applyMatrix4(lt)), Array.isArray(wt)) {
            const Lt = _t.groups;
            for (let Vt = 0, Gt = Lt.length; Vt < Gt; Vt++) {
              const bt = Lt[Vt], Jt = wt[bt.materialIndex];
              Jt && Jt.visible && m.push(b, _t, Jt, X, Pt.z, bt);
            }
          } else wt.visible && m.push(b, _t, wt, X, Pt.z, null);
        }
      }
      const st = b.children;
      for (let _t = 0, wt = st.length; _t < wt; _t++)
        oi(st[_t], O, X, q);
    }
    function Ye(b, O, X, q) {
      const k = b.opaque, st = b.transmissive, _t = b.transparent;
      d.setupLightsView(X), rt === !0 && et.setGlobalState(_.clippingPlanes, X), q && It.viewport(R.copy(q)), k.length > 0 && rn(k, O, X), st.length > 0 && rn(st, O, X), _t.length > 0 && rn(_t, O, X), It.buffers.depth.setTest(!0), It.buffers.depth.setMask(!0), It.buffers.color.setMask(!0), It.setPolygonOffset(!1);
    }
    function Hn(b, O, X, q) {
      if ((X.isScene === !0 ? X.overrideMaterial : null) !== null)
        return;
      d.state.transmissionRenderTarget[q.id] === void 0 && (d.state.transmissionRenderTarget[q.id] = new sn(1, 1, {
        generateMipmaps: !0,
        type: qt.has("EXT_color_buffer_half_float") || qt.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: ie.workingColorSpace
      }));
      const st = d.state.transmissionRenderTarget[q.id], _t = q.viewport || R;
      st.setSize(_t.z, _t.w);
      const wt = _.getRenderTarget();
      _.setRenderTarget(st), _.getClearColor(I), V = _.getClearAlpha(), V < 1 && _.setClearColor(16777215, 0.5), _.clear(), Xt && Ct.render(X);
      const Lt = _.toneMapping;
      _.toneMapping = 0;
      const Vt = q.viewport;
      if (q.viewport !== void 0 && (q.viewport = void 0), d.setupLightsView(q), rt === !0 && et.setGlobalState(_.clippingPlanes, q), rn(b, X, q), E.updateMultisampleRenderTarget(st), E.updateRenderTargetMipmap(st), qt.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Gt = !1;
        for (let bt = 0, Jt = O.length; bt < Jt; bt++) {
          const ae = O[bt], he = ae.object, we = ae.geometry, Kt = ae.material, Dt = ae.group;
          if (Kt.side === 2 && he.layers.test(q.layers)) {
            const Ve = Kt.side;
            Kt.side = 1, Kt.needsUpdate = !0, Bi(he, X, q, we, Kt, Dt), Kt.side = Ve, Kt.needsUpdate = !0, Gt = !0;
          }
        }
        Gt === !0 && (E.updateMultisampleRenderTarget(st), E.updateRenderTargetMipmap(st));
      }
      _.setRenderTarget(wt), _.setClearColor(I, V), Vt !== void 0 && (q.viewport = Vt), _.toneMapping = Lt;
    }
    function rn(b, O, X) {
      const q = O.isScene === !0 ? O.overrideMaterial : null;
      for (let k = 0, st = b.length; k < st; k++) {
        const _t = b[k], wt = _t.object, Lt = _t.geometry, Vt = q === null ? _t.material : q, Gt = _t.group;
        wt.layers.test(X.layers) && Bi(wt, O, X, Lt, Vt, Gt);
      }
    }
    function Bi(b, O, X, q, k, st) {
      b.onBeforeRender(_, O, X, q, k, st), b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse, b.matrixWorld), b.normalMatrix.getNormalMatrix(b.modelViewMatrix), k.onBeforeRender(_, O, X, q, b, st), k.transparent === !0 && k.side === 2 && k.forceSinglePass === !1 ? (k.side = 1, k.needsUpdate = !0, _.renderBufferDirect(X, O, q, k, b, st), k.side = 0, k.needsUpdate = !0, _.renderBufferDirect(X, O, q, k, b, st), k.side = 2) : _.renderBufferDirect(X, O, q, k, b, st), b.onAfterRender(_, O, X, q, k, st);
    }
    function Wn(b, O, X) {
      O.isScene !== !0 && (O = ee);
      const q = it.get(b), k = d.state.lights, st = d.state.shadowsArray, _t = k.state.version, wt = yt.getParameters(b, k.state, st, O, X), Lt = yt.getProgramCacheKey(wt);
      let Vt = q.programs;
      q.environment = b.isMeshStandardMaterial ? O.environment : null, q.fog = O.fog, q.envMap = (b.isMeshStandardMaterial ? z : v).get(b.envMap || q.environment), q.envMapRotation = q.environment !== null && b.envMap === null ? O.environmentRotation : b.envMapRotation, Vt === void 0 && (b.addEventListener("dispose", zt), Vt = /* @__PURE__ */ new Map(), q.programs = Vt);
      let Gt = Vt.get(Lt);
      if (Gt !== void 0) {
        if (q.currentProgram === Gt && q.lightsStateVersion === _t)
          return Oi(b, wt), Gt;
      } else
        wt.uniforms = yt.getUniforms(b), b.onBeforeCompile(wt, _), Gt = yt.acquireProgram(wt, Lt), Vt.set(Lt, Gt), q.uniforms = wt.uniforms;
      const bt = q.uniforms;
      return (!b.isShaderMaterial && !b.isRawShaderMaterial || b.clipping === !0) && (bt.clippingPlanes = et.uniform), Oi(b, wt), q.needsLights = pn(b), q.lightsStateVersion = _t, q.needsLights && (bt.ambientLightColor.value = k.state.ambient, bt.lightProbe.value = k.state.probe, bt.directionalLights.value = k.state.directional, bt.directionalLightShadows.value = k.state.directionalShadow, bt.spotLights.value = k.state.spot, bt.spotLightShadows.value = k.state.spotShadow, bt.rectAreaLights.value = k.state.rectArea, bt.ltc_1.value = k.state.rectAreaLTC1, bt.ltc_2.value = k.state.rectAreaLTC2, bt.pointLights.value = k.state.point, bt.pointLightShadows.value = k.state.pointShadow, bt.hemisphereLights.value = k.state.hemi, bt.directionalShadowMap.value = k.state.directionalShadowMap, bt.directionalShadowMatrix.value = k.state.directionalShadowMatrix, bt.spotShadowMap.value = k.state.spotShadowMap, bt.spotLightMatrix.value = k.state.spotLightMatrix, bt.spotLightMap.value = k.state.spotLightMap, bt.pointShadowMap.value = k.state.pointShadowMap, bt.pointShadowMatrix.value = k.state.pointShadowMatrix), q.currentProgram = Gt, q.uniformsList = null, Gt;
    }
    function Ln(b) {
      if (b.uniformsList === null) {
        const O = b.currentProgram.getUniforms();
        b.uniformsList = Vs.seqWithValue(O.seq, b.uniforms);
      }
      return b.uniformsList;
    }
    function Oi(b, O) {
      const X = it.get(b);
      X.outputColorSpace = O.outputColorSpace, X.batching = O.batching, X.batchingColor = O.batchingColor, X.instancing = O.instancing, X.instancingColor = O.instancingColor, X.instancingMorph = O.instancingMorph, X.skinning = O.skinning, X.morphTargets = O.morphTargets, X.morphNormals = O.morphNormals, X.morphColors = O.morphColors, X.morphTargetsCount = O.morphTargetsCount, X.numClippingPlanes = O.numClippingPlanes, X.numIntersection = O.numClipIntersection, X.vertexAlphas = O.vertexAlphas, X.vertexTangents = O.vertexTangents, X.toneMapping = O.toneMapping;
    }
    function cs(b, O, X, q, k) {
      O.isScene !== !0 && (O = ee), E.resetTextureUnits();
      const st = O.fog, _t = q.isMeshStandardMaterial ? O.environment : null, wt = T === null ? _.outputColorSpace : T.isXRRenderTarget === !0 ? T.texture.colorSpace : si, Lt = (q.isMeshStandardMaterial ? z : v).get(q.envMap || _t), Vt = q.vertexColors === !0 && !!X.attributes.color && X.attributes.color.itemSize === 4, Gt = !!X.attributes.tangent && (!!q.normalMap || q.anisotropy > 0), bt = !!X.morphAttributes.position, Jt = !!X.morphAttributes.normal, ae = !!X.morphAttributes.color;
      let he = 0;
      q.toneMapped && (T === null || T.isXRRenderTarget === !0) && (he = _.toneMapping);
      const we = X.morphAttributes.position || X.morphAttributes.normal || X.morphAttributes.color, Kt = we !== void 0 ? we.length : 0, Dt = it.get(q), Ve = d.state.lights;
      if (rt === !0 && (At === !0 || b !== x)) {
        const je = b === x && q.id === y;
        et.setState(q, b, je);
      }
      let ne = !1;
      q.version === Dt.__version ? (Dt.needsLights && Dt.lightsStateVersion !== Ve.state.version || Dt.outputColorSpace !== wt || k.isBatchedMesh && Dt.batching === !1 || !k.isBatchedMesh && Dt.batching === !0 || k.isBatchedMesh && Dt.batchingColor === !0 && k.colorTexture === null || k.isBatchedMesh && Dt.batchingColor === !1 && k.colorTexture !== null || k.isInstancedMesh && Dt.instancing === !1 || !k.isInstancedMesh && Dt.instancing === !0 || k.isSkinnedMesh && Dt.skinning === !1 || !k.isSkinnedMesh && Dt.skinning === !0 || k.isInstancedMesh && Dt.instancingColor === !0 && k.instanceColor === null || k.isInstancedMesh && Dt.instancingColor === !1 && k.instanceColor !== null || k.isInstancedMesh && Dt.instancingMorph === !0 && k.morphTexture === null || k.isInstancedMesh && Dt.instancingMorph === !1 && k.morphTexture !== null || Dt.envMap !== Lt || q.fog === !0 && Dt.fog !== st || Dt.numClippingPlanes !== void 0 && (Dt.numClippingPlanes !== et.numPlanes || Dt.numIntersection !== et.numIntersection) || Dt.vertexAlphas !== Vt || Dt.vertexTangents !== Gt || Dt.morphTargets !== bt || Dt.morphNormals !== Jt || Dt.morphColors !== ae || Dt.toneMapping !== he || Dt.morphTargetsCount !== Kt) && (ne = !0) : (ne = !0, Dt.__version = q.version);
      let Ce = Dt.currentProgram;
      ne === !0 && (Ce = Wn(q, O, k));
      let yn = !1, Fe = !1, Xn = !1;
      const pe = Ce.getUniforms(), tn = Dt.uniforms;
      if (It.useProgram(Ce.program) && (yn = !0, Fe = !0, Xn = !0), q.id !== y && (y = q.id, Fe = !0), yn || x !== b) {
        It.buffers.depth.getReversed() ? (ft.copy(b.projectionMatrix), Yo(ft), $o(ft), pe.setValue(B, "projectionMatrix", ft)) : pe.setValue(B, "projectionMatrix", b.projectionMatrix), pe.setValue(B, "viewMatrix", b.matrixWorldInverse);
        const Mn = pe.map.cameraPosition;
        Mn !== void 0 && Mn.setValue(B, Bt.setFromMatrixPosition(b.matrixWorld)), Wt.logarithmicDepthBuffer && pe.setValue(
          B,
          "logDepthBufFC",
          2 / (Math.log(b.far + 1) / Math.LN2)
        ), (q.isMeshPhongMaterial || q.isMeshToonMaterial || q.isMeshLambertMaterial || q.isMeshBasicMaterial || q.isMeshStandardMaterial || q.isShaderMaterial) && pe.setValue(B, "isOrthographic", b.isOrthographicCamera === !0), x !== b && (x = b, Fe = !0, Xn = !0);
      }
      if (k.isSkinnedMesh) {
        pe.setOptional(B, k, "bindMatrix"), pe.setOptional(B, k, "bindMatrixInverse");
        const je = k.skeleton;
        je && (je.boneTexture === null && je.computeBoneTexture(), pe.setValue(B, "boneTexture", je.boneTexture, E));
      }
      k.isBatchedMesh && (pe.setOptional(B, k, "batchingTexture"), pe.setValue(B, "batchingTexture", k._matricesTexture, E), pe.setOptional(B, k, "batchingIdTexture"), pe.setValue(B, "batchingIdTexture", k._indirectTexture, E), pe.setOptional(B, k, "batchingColorTexture"), k._colorsTexture !== null && pe.setValue(B, "batchingColorTexture", k._colorsTexture, E));
      const li = X.morphAttributes;
      if ((li.position !== void 0 || li.normal !== void 0 || li.color !== void 0) && Ft.update(k, X, Ce), (Fe || Dt.receiveShadow !== k.receiveShadow) && (Dt.receiveShadow = k.receiveShadow, pe.setValue(B, "receiveShadow", k.receiveShadow)), q.isMeshGouraudMaterial && q.envMap !== null && (tn.envMap.value = Lt, tn.flipEnvMap.value = Lt.isCubeTexture && Lt.isRenderTargetTexture === !1 ? -1 : 1), q.isMeshStandardMaterial && q.envMap === null && O.environment !== null && (tn.envMapIntensity.value = O.environmentIntensity), Fe && (pe.setValue(B, "toneMappingExposure", _.toneMappingExposure), Dt.needsLights && fn(tn, Xn), st && q.fog === !0 && ht.refreshFogUniforms(tn, st), ht.refreshMaterialUniforms(tn, q, W, $, d.state.transmissionRenderTarget[b.id]), Vs.upload(B, Ln(Dt), tn, E)), q.isShaderMaterial && q.uniformsNeedUpdate === !0 && (Vs.upload(B, Ln(Dt), tn, E), q.uniformsNeedUpdate = !1), q.isSpriteMaterial && pe.setValue(B, "center", k.center), pe.setValue(B, "modelViewMatrix", k.modelViewMatrix), pe.setValue(B, "normalMatrix", k.normalMatrix), pe.setValue(B, "modelMatrix", k.matrixWorld), q.isShaderMaterial || q.isRawShaderMaterial) {
        const je = q.uniformsGroups;
        for (let Mn = 0, Sn = je.length; Mn < Sn; Mn++) {
          const tr = je[Mn];
          N.update(tr, Ce), N.bind(tr, Ce);
        }
      }
      return Ce;
    }
    function fn(b, O) {
      b.ambientLightColor.needsUpdate = O, b.lightProbe.needsUpdate = O, b.directionalLights.needsUpdate = O, b.directionalLightShadows.needsUpdate = O, b.pointLights.needsUpdate = O, b.pointLightShadows.needsUpdate = O, b.spotLights.needsUpdate = O, b.spotLightShadows.needsUpdate = O, b.rectAreaLights.needsUpdate = O, b.hemisphereLights.needsUpdate = O;
    }
    function pn(b) {
      return b.isMeshLambertMaterial || b.isMeshToonMaterial || b.isMeshPhongMaterial || b.isMeshStandardMaterial || b.isShadowMaterial || b.isShaderMaterial && b.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return A;
    }, this.getActiveMipmapLevel = function() {
      return P;
    }, this.getRenderTarget = function() {
      return T;
    }, this.setRenderTargetTextures = function(b, O, X) {
      it.get(b.texture).__webglTexture = O, it.get(b.depthTexture).__webglTexture = X;
      const q = it.get(b);
      q.__hasExternalTextures = !0, q.__autoAllocateDepthBuffer = X === void 0, q.__autoAllocateDepthBuffer || qt.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), q.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(b, O) {
      const X = it.get(b);
      X.__webglFramebuffer = O, X.__useDefaultFramebuffer = O === void 0;
    }, this.setRenderTarget = function(b, O = 0, X = 0) {
      T = b, A = O, P = X;
      let q = !0, k = null, st = !1, _t = !1;
      if (b) {
        const Lt = it.get(b);
        if (Lt.__useDefaultFramebuffer !== void 0)
          It.bindFramebuffer(B.FRAMEBUFFER, null), q = !1;
        else if (Lt.__webglFramebuffer === void 0)
          E.setupRenderTarget(b);
        else if (Lt.__hasExternalTextures)
          E.rebindTextures(b, it.get(b.texture).__webglTexture, it.get(b.depthTexture).__webglTexture);
        else if (b.depthBuffer) {
          const bt = b.depthTexture;
          if (Lt.__boundDepthTexture !== bt) {
            if (bt !== null && it.has(bt) && (b.width !== bt.image.width || b.height !== bt.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            E.setupDepthRenderbuffer(b);
          }
        }
        const Vt = b.texture;
        (Vt.isData3DTexture || Vt.isDataArrayTexture || Vt.isCompressedArrayTexture) && (_t = !0);
        const Gt = it.get(b).__webglFramebuffer;
        b.isWebGLCubeRenderTarget ? (Array.isArray(Gt[O]) ? k = Gt[O][X] : k = Gt[O], st = !0) : b.samples > 0 && E.useMultisampledRTT(b) === !1 ? k = it.get(b).__webglMultisampledFramebuffer : Array.isArray(Gt) ? k = Gt[X] : k = Gt, R.copy(b.viewport), U.copy(b.scissor), L = b.scissorTest;
      } else
        R.copy(Tt).multiplyScalar(W).floor(), U.copy(Rt).multiplyScalar(W).floor(), L = Nt;
      if (It.bindFramebuffer(B.FRAMEBUFFER, k) && q && It.drawBuffers(b, k), It.viewport(R), It.scissor(U), It.setScissorTest(L), st) {
        const Lt = it.get(b.texture);
        B.framebufferTexture2D(B.FRAMEBUFFER, B.COLOR_ATTACHMENT0, B.TEXTURE_CUBE_MAP_POSITIVE_X + O, Lt.__webglTexture, X);
      } else if (_t) {
        const Lt = it.get(b.texture), Vt = O || 0;
        B.framebufferTextureLayer(B.FRAMEBUFFER, B.COLOR_ATTACHMENT0, Lt.__webglTexture, X || 0, Vt);
      }
      y = -1;
    }, this.readRenderTargetPixels = function(b, O, X, q, k, st, _t) {
      if (!(b && b.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let wt = it.get(b).__webglFramebuffer;
      if (b.isWebGLCubeRenderTarget && _t !== void 0 && (wt = wt[_t]), wt) {
        It.bindFramebuffer(B.FRAMEBUFFER, wt);
        try {
          const Lt = b.texture, Vt = Lt.format, Gt = Lt.type;
          if (!Wt.textureFormatReadable(Vt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Wt.textureTypeReadable(Gt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          O >= 0 && O <= b.width - q && X >= 0 && X <= b.height - k && B.readPixels(O, X, q, k, Ut.convert(Vt), Ut.convert(Gt), st);
        } finally {
          const Lt = T !== null ? it.get(T).__webglFramebuffer : null;
          It.bindFramebuffer(B.FRAMEBUFFER, Lt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(b, O, X, q, k, st, _t) {
      if (!(b && b.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let wt = it.get(b).__webglFramebuffer;
      if (b.isWebGLCubeRenderTarget && _t !== void 0 && (wt = wt[_t]), wt) {
        const Lt = b.texture, Vt = Lt.format, Gt = Lt.type;
        if (!Wt.textureFormatReadable(Vt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Wt.textureTypeReadable(Gt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (O >= 0 && O <= b.width - q && X >= 0 && X <= b.height - k) {
          It.bindFramebuffer(B.FRAMEBUFFER, wt);
          const bt = B.createBuffer();
          B.bindBuffer(B.PIXEL_PACK_BUFFER, bt), B.bufferData(B.PIXEL_PACK_BUFFER, st.byteLength, B.STREAM_READ), B.readPixels(O, X, q, k, Ut.convert(Vt), Ut.convert(Gt), 0);
          const Jt = T !== null ? it.get(T).__webglFramebuffer : null;
          It.bindFramebuffer(B.FRAMEBUFFER, Jt);
          const ae = B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return B.flush(), await qo(B, ae, 4), B.bindBuffer(B.PIXEL_PACK_BUFFER, bt), B.getBufferSubData(B.PIXEL_PACK_BUFFER, 0, st), B.deleteBuffer(bt), B.deleteSync(ae), st;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(b, O = null, X = 0) {
      b.isTexture !== !0 && (Ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."), O = arguments[0] || null, b = arguments[1]);
      const q = Math.pow(2, -X), k = Math.floor(b.image.width * q), st = Math.floor(b.image.height * q), _t = O !== null ? O.x : 0, wt = O !== null ? O.y : 0;
      E.setTexture2D(b, 0), B.copyTexSubImage2D(B.TEXTURE_2D, X, 0, 0, _t, wt, k, st), It.unbindTexture();
    }, this.copyTextureToTexture = function(b, O, X = null, q = null, k = 0) {
      b.isTexture !== !0 && (Ki("WebGLRenderer: copyTextureToTexture function signature has changed."), q = arguments[0] || null, b = arguments[1], O = arguments[2], k = arguments[3] || 0, X = null);
      let st, _t, wt, Lt, Vt, Gt, bt, Jt, ae;
      const he = b.isCompressedTexture ? b.mipmaps[k] : b.image;
      X !== null ? (st = X.max.x - X.min.x, _t = X.max.y - X.min.y, wt = X.isBox3 ? X.max.z - X.min.z : 1, Lt = X.min.x, Vt = X.min.y, Gt = X.isBox3 ? X.min.z : 0) : (st = he.width, _t = he.height, wt = he.depth || 1, Lt = 0, Vt = 0, Gt = 0), q !== null ? (bt = q.x, Jt = q.y, ae = q.z) : (bt = 0, Jt = 0, ae = 0);
      const we = Ut.convert(O.format), Kt = Ut.convert(O.type);
      let Dt;
      O.isData3DTexture ? (E.setTexture3D(O, 0), Dt = B.TEXTURE_3D) : O.isDataArrayTexture || O.isCompressedArrayTexture ? (E.setTexture2DArray(O, 0), Dt = B.TEXTURE_2D_ARRAY) : (E.setTexture2D(O, 0), Dt = B.TEXTURE_2D), B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL, O.flipY), B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL, O.premultiplyAlpha), B.pixelStorei(B.UNPACK_ALIGNMENT, O.unpackAlignment);
      const Ve = B.getParameter(B.UNPACK_ROW_LENGTH), ne = B.getParameter(B.UNPACK_IMAGE_HEIGHT), Ce = B.getParameter(B.UNPACK_SKIP_PIXELS), yn = B.getParameter(B.UNPACK_SKIP_ROWS), Fe = B.getParameter(B.UNPACK_SKIP_IMAGES);
      B.pixelStorei(B.UNPACK_ROW_LENGTH, he.width), B.pixelStorei(B.UNPACK_IMAGE_HEIGHT, he.height), B.pixelStorei(B.UNPACK_SKIP_PIXELS, Lt), B.pixelStorei(B.UNPACK_SKIP_ROWS, Vt), B.pixelStorei(B.UNPACK_SKIP_IMAGES, Gt);
      const Xn = b.isDataArrayTexture || b.isData3DTexture, pe = O.isDataArrayTexture || O.isData3DTexture;
      if (b.isRenderTargetTexture || b.isDepthTexture) {
        const tn = it.get(b), li = it.get(O), je = it.get(tn.__renderTarget), Mn = it.get(li.__renderTarget);
        It.bindFramebuffer(B.READ_FRAMEBUFFER, je.__webglFramebuffer), It.bindFramebuffer(B.DRAW_FRAMEBUFFER, Mn.__webglFramebuffer);
        for (let Sn = 0; Sn < wt; Sn++)
          Xn && B.framebufferTextureLayer(B.READ_FRAMEBUFFER, B.COLOR_ATTACHMENT0, it.get(b).__webglTexture, k, Gt + Sn), b.isDepthTexture ? (pe && B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER, B.COLOR_ATTACHMENT0, it.get(O).__webglTexture, k, ae + Sn), B.blitFramebuffer(Lt, Vt, st, _t, bt, Jt, st, _t, B.DEPTH_BUFFER_BIT, B.NEAREST)) : pe ? B.copyTexSubImage3D(Dt, k, bt, Jt, ae + Sn, Lt, Vt, st, _t) : B.copyTexSubImage2D(Dt, k, bt, Jt, ae + Sn, Lt, Vt, st, _t);
        It.bindFramebuffer(B.READ_FRAMEBUFFER, null), It.bindFramebuffer(B.DRAW_FRAMEBUFFER, null);
      } else
        pe ? b.isDataTexture || b.isData3DTexture ? B.texSubImage3D(Dt, k, bt, Jt, ae, st, _t, wt, we, Kt, he.data) : O.isCompressedArrayTexture ? B.compressedTexSubImage3D(Dt, k, bt, Jt, ae, st, _t, wt, we, he.data) : B.texSubImage3D(Dt, k, bt, Jt, ae, st, _t, wt, we, Kt, he) : b.isDataTexture ? B.texSubImage2D(B.TEXTURE_2D, k, bt, Jt, st, _t, we, Kt, he.data) : b.isCompressedTexture ? B.compressedTexSubImage2D(B.TEXTURE_2D, k, bt, Jt, he.width, he.height, we, he.data) : B.texSubImage2D(B.TEXTURE_2D, k, bt, Jt, st, _t, we, Kt, he);
      B.pixelStorei(B.UNPACK_ROW_LENGTH, Ve), B.pixelStorei(B.UNPACK_IMAGE_HEIGHT, ne), B.pixelStorei(B.UNPACK_SKIP_PIXELS, Ce), B.pixelStorei(B.UNPACK_SKIP_ROWS, yn), B.pixelStorei(B.UNPACK_SKIP_IMAGES, Fe), k === 0 && O.generateMipmaps && B.generateMipmap(Dt), It.unbindTexture();
    }, this.copyTextureToTexture3D = function(b, O, X = null, q = null, k = 0) {
      return b.isTexture !== !0 && (Ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."), X = arguments[0] || null, q = arguments[1] || null, b = arguments[2], O = arguments[3], k = arguments[4] || 0), Ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(b, O, X, q, k);
    }, this.initRenderTarget = function(b) {
      it.get(b).__webglFramebuffer === void 0 && E.setupRenderTarget(b);
    }, this.initTexture = function(b) {
      b.isCubeTexture ? E.setTextureCube(b, 0) : b.isData3DTexture ? E.setTexture3D(b, 0) : b.isDataArrayTexture || b.isCompressedArrayTexture ? E.setTexture2DArray(b, 0) : E.setTexture2D(b, 0), It.unbindTexture();
    }, this.resetState = function() {
      A = 0, P = 0, T = null, It.reset(), Yt.reset();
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
class ni {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = !0, this.name = "", this.color = new kt(t), this.density = e;
  }
  clone() {
    return new ni(this.color, this.density);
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
class Ro extends _e {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new _n(), this.environmentIntensity = 1, this.environmentRotation = new _n(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class of {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRanges = [], this.version = 0, this.uuid = zn();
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
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = zn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = zn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const He = /* @__PURE__ */ new C();
class Ys {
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
      He.fromBufferAttribute(this, e), He.applyMatrix4(t), this.setXYZ(e, He.x, He.y, He.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      He.fromBufferAttribute(this, e), He.applyNormalMatrix(t), this.setXYZ(e, He.x, He.y, He.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      He.fromBufferAttribute(this, e), He.transformDirection(t), this.setXYZ(e, He.x, He.y, He.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = vn(n, this.array)), n;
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
    return this.normalized && (e = vn(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = vn(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = vn(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = vn(e, this.array)), e;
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
      return new be(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new Ys(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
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
class $s extends ai {
  static get type() {
    return "SpriteMaterial";
  }
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.color = new kt(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let Si;
const Hi = /* @__PURE__ */ new C(), bi = /* @__PURE__ */ new C(), wi = /* @__PURE__ */ new C(), Ei = /* @__PURE__ */ new ct(), Wi = /* @__PURE__ */ new ct(), Po = /* @__PURE__ */ new ce(), Ls = /* @__PURE__ */ new C(), Xi = /* @__PURE__ */ new C(), Ds = /* @__PURE__ */ new C(), Xa = /* @__PURE__ */ new ct(), Pr = /* @__PURE__ */ new ct(), qa = /* @__PURE__ */ new ct();
class zr extends _e {
  constructor(t = new $s()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", Si === void 0) {
      Si = new ve();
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
      ]), n = new of(e, 5);
      Si.setIndex([0, 1, 2, 0, 2, 3]), Si.setAttribute("position", new Ys(n, 3, 0, !1)), Si.setAttribute("uv", new Ys(n, 2, 3, !1));
    }
    this.geometry = Si, this.material = t, this.center = new ct(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), bi.setFromMatrixScale(this.matrixWorld), Po.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), wi.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && bi.multiplyScalar(-wi.z);
    const n = this.material.rotation;
    let i, r;
    n !== 0 && (r = Math.cos(n), i = Math.sin(n));
    const a = this.center;
    Is(Ls.set(-0.5, -0.5, 0), wi, a, bi, i, r), Is(Xi.set(0.5, -0.5, 0), wi, a, bi, i, r), Is(Ds.set(0.5, 0.5, 0), wi, a, bi, i, r), Xa.set(0, 0), Pr.set(1, 0), qa.set(1, 1);
    let o = t.ray.intersectTriangle(Ls, Xi, Ds, !1, Hi);
    if (o === null && (Is(Xi.set(-0.5, 0.5, 0), wi, a, bi, i, r), Pr.set(0, 1), o = t.ray.intersectTriangle(Ls, Ds, Xi, !1, Hi), o === null))
      return;
    const c = t.ray.origin.distanceTo(Hi);
    c < t.near || c > t.far || e.push({
      distance: c,
      point: Hi.clone(),
      uv: nn.getInterpolation(Hi, Ls, Xi, Ds, Xa, Pr, qa, new ct()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function Is(s, t, e, n, i, r) {
  Ei.subVectors(s, e).addScalar(0.5).multiply(n), i !== void 0 ? (Wi.x = r * Ei.x - i * Ei.y, Wi.y = i * Ei.x + r * Ei.y) : Wi.copy(Ei), s.copy(t), s.x += Wi.x, s.y += Wi.y, s.applyMatrix4(Po);
}
class Lo extends Oe {
  constructor(t = null, e = 1, n = 1, i, r, a, o, c, l = 1003, h = 1003, u, p) {
    super(null, a, o, c, l, h, i, r, u, p), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Ya extends be {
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
const Ti = /* @__PURE__ */ new ce(), $a = /* @__PURE__ */ new ce(), Fs = [], ja = /* @__PURE__ */ new ri(), lf = /* @__PURE__ */ new ce(), qi = /* @__PURE__ */ new tt(), Yi = /* @__PURE__ */ new Fi();
class $i extends tt {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new Ya(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let i = 0; i < n; i++)
      this.setMatrixAt(i, lf);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new ri()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, Ti), ja.copy(t.boundingBox).applyMatrix4(Ti), this.boundingBox.union(ja);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Fi()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, Ti), Yi.copy(t.boundingSphere).applyMatrix4(Ti), this.boundingSphere.union(Yi);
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
    if (qi.geometry = this.geometry, qi.material = this.material, qi.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Yi.copy(this.boundingSphere), Yi.applyMatrix4(n), t.ray.intersectsSphere(Yi) !== !1))
      for (let r = 0; r < i; r++) {
        this.getMatrixAt(r, Ti), $a.multiplyMatrices(n, Ti), qi.matrixWorld = $a, qi.raycast(t, Fs);
        for (let a = 0, o = Fs.length; a < o; a++) {
          const c = Fs[a];
          c.instanceId = r, c.object = this, e.push(c);
        }
        Fs.length = 0;
      }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new Ya(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    const n = e.morphTargetInfluences, i = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new Lo(new Float32Array(i * this.count), i, this.count, 1028, 1015));
    const r = this.morphTexture.source.data.data;
    let a = 0;
    for (let l = 0; l < n.length; l++)
      a += n[l];
    const o = this.geometry.morphTargetsRelative ? 1 : 1 - a, c = i * t;
    r[c] = o, r.set(n, c + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    return this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this;
  }
}
class ss extends ai {
  static get type() {
    return "PointsMaterial";
  }
  constructor(t) {
    super(), this.isPointsMaterial = !0, this.color = new kt(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
const Ka = /* @__PURE__ */ new ce(), Gr = /* @__PURE__ */ new mo(), Us = /* @__PURE__ */ new Fi(), Ns = /* @__PURE__ */ new C();
class Qi extends _e {
  constructor(t = new ve(), e = new ss()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.matrixWorld, r = t.params.Points.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Us.copy(n.boundingSphere), Us.applyMatrix4(i), Us.radius += r, t.ray.intersectsSphere(Us) === !1) return;
    Ka.copy(i).invert(), Gr.copy(t.ray).applyMatrix4(Ka);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = o * o, l = n.index, u = n.attributes.position;
    if (l !== null) {
      const p = Math.max(0, a.start), f = Math.min(l.count, a.start + a.count);
      for (let g = p, M = f; g < M; g++) {
        const m = l.getX(g);
        Ns.fromBufferAttribute(u, m), Za(Ns, m, c, i, t, e, this);
      }
    } else {
      const p = Math.max(0, a.start), f = Math.min(u.count, a.start + a.count);
      for (let g = p, M = f; g < M; g++)
        Ns.fromBufferAttribute(u, g), Za(Ns, g, c, i, t, e, this);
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
function Za(s, t, e, n, i, r, a) {
  const o = Gr.distanceSqToPoint(s);
  if (o < e) {
    const c = new C();
    Gr.closestPointToPoint(s, c), c.applyMatrix4(n);
    const l = i.ray.origin.distanceTo(c);
    if (l < i.near || l > i.far) return;
    r.push({
      distance: l,
      distanceToRay: Math.sqrt(o),
      point: c,
      index: t,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: a
    });
  }
}
class Ni extends Oe {
  constructor(t, e, n, i, r, a, o, c, l) {
    super(t, e, n, i, r, a, o, c, l), this.isCanvasTexture = !0, this.needsUpdate = !0;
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
    let o = 0, c = r - 1, l;
    for (; o <= c; )
      if (i = Math.floor(o + (c - o) / 2), l = n[i] - a, l < 0)
        o = i + 1;
      else if (l > 0)
        c = i - 1;
      else {
        c = i;
        break;
      }
    if (i = c, n[i] === a)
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
    const a = this.getPoint(i), o = this.getPoint(r), c = e || (a.isVector2 ? new ct() : new C());
    return c.copy(o).sub(a).normalize(), c;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new C(), i = [], r = [], a = [], o = new C(), c = new ce();
    for (let f = 0; f <= t; f++) {
      const g = f / t;
      i[f] = this.getTangentAt(g, new C());
    }
    r[0] = new C(), a[0] = new C();
    let l = Number.MAX_VALUE;
    const h = Math.abs(i[0].x), u = Math.abs(i[0].y), p = Math.abs(i[0].z);
    h <= l && (l = h, n.set(1, 0, 0)), u <= l && (l = u, n.set(0, 1, 0)), p <= l && n.set(0, 0, 1), o.crossVectors(i[0], n).normalize(), r[0].crossVectors(i[0], o), a[0].crossVectors(i[0], r[0]);
    for (let f = 1; f <= t; f++) {
      if (r[f] = r[f - 1].clone(), a[f] = a[f - 1].clone(), o.crossVectors(i[f - 1], i[f]), o.length() > Number.EPSILON) {
        o.normalize();
        const g = Math.acos(Re(i[f - 1].dot(i[f]), -1, 1));
        r[f].applyMatrix4(c.makeRotationAxis(o, g));
      }
      a[f].crossVectors(i[f], r[f]);
    }
    if (e === !0) {
      let f = Math.acos(Re(r[0].dot(r[t]), -1, 1));
      f /= t, i[0].dot(o.crossVectors(r[0], r[t])) > 0 && (f = -f);
      for (let g = 1; g <= t; g++)
        r[g].applyMatrix4(c.makeRotationAxis(i[g], f * g)), a[g].crossVectors(i[g], r[g]);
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
class Yr extends xn {
  constructor(t = 0, e = 0, n = 1, i = 1, r = 0, a = Math.PI * 2, o = !1, c = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = i, this.aStartAngle = r, this.aEndAngle = a, this.aClockwise = o, this.aRotation = c;
  }
  getPoint(t, e = new ct()) {
    const n = e, i = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += i;
    for (; r > i; ) r -= i;
    r < Number.EPSILON && (a ? r = 0 : r = i), this.aClockwise === !0 && !a && (r === i ? r = -i : r = r - i);
    const o = this.aStartAngle + t * r;
    let c = this.aX + this.xRadius * Math.cos(o), l = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), p = c - this.aX, f = l - this.aY;
      c = p * h - f * u + this.aX, l = p * u + f * h + this.aY;
    }
    return n.set(c, l);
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
class cf extends Yr {
  constructor(t, e, n, i, r, a) {
    super(t, e, n, n, i, r, a), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function $r() {
  let s = 0, t = 0, e = 0, n = 0;
  function i(r, a, o, c) {
    s = r, t = o, e = -3 * r + 3 * a - 2 * o - c, n = 2 * r - 2 * a + o + c;
  }
  return {
    initCatmullRom: function(r, a, o, c, l) {
      i(a, o, l * (o - r), l * (c - a));
    },
    initNonuniformCatmullRom: function(r, a, o, c, l, h, u) {
      let p = (a - r) / l - (o - r) / (l + h) + (o - a) / h, f = (o - a) / h - (c - a) / (h + u) + (c - o) / u;
      p *= h, f *= h, i(a, o, p, f);
    },
    calc: function(r) {
      const a = r * r, o = a * r;
      return s + t * r + e * a + n * o;
    }
  };
}
const Bs = /* @__PURE__ */ new C(), Lr = /* @__PURE__ */ new $r(), Dr = /* @__PURE__ */ new $r(), Ir = /* @__PURE__ */ new $r();
class ts extends xn {
  constructor(t = [], e = !1, n = "centripetal", i = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = i;
  }
  getPoint(t, e = new C()) {
    const n = e, i = this.points, r = i.length, a = (r - (this.closed ? 0 : 1)) * t;
    let o = Math.floor(a), c = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : c === 0 && o === r - 1 && (o = r - 2, c = 1);
    let l, h;
    this.closed || o > 0 ? l = i[(o - 1) % r] : (Bs.subVectors(i[0], i[1]).add(i[0]), l = Bs);
    const u = i[o % r], p = i[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = i[(o + 2) % r] : (Bs.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), h = Bs), this.curveType === "centripetal" || this.curveType === "chordal") {
      const f = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(l.distanceToSquared(u), f), M = Math.pow(u.distanceToSquared(p), f), m = Math.pow(p.distanceToSquared(h), f);
      M < 1e-4 && (M = 1), g < 1e-4 && (g = M), m < 1e-4 && (m = M), Lr.initNonuniformCatmullRom(l.x, u.x, p.x, h.x, g, M, m), Dr.initNonuniformCatmullRom(l.y, u.y, p.y, h.y, g, M, m), Ir.initNonuniformCatmullRom(l.z, u.z, p.z, h.z, g, M, m);
    } else this.curveType === "catmullrom" && (Lr.initCatmullRom(l.x, u.x, p.x, h.x, this.tension), Dr.initCatmullRom(l.y, u.y, p.y, h.y, this.tension), Ir.initCatmullRom(l.z, u.z, p.z, h.z, this.tension));
    return n.set(
      Lr.calc(c),
      Dr.calc(c),
      Ir.calc(c)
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
      this.points.push(new C().fromArray(i));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function Ja(s, t, e, n, i) {
  const r = (n - t) * 0.5, a = (i - e) * 0.5, o = s * s, c = s * o;
  return (2 * e - 2 * n + r + a) * c + (-3 * e + 3 * n - 2 * r - a) * o + r * s + e;
}
function hf(s, t) {
  const e = 1 - s;
  return e * e * t;
}
function uf(s, t) {
  return 2 * (1 - s) * s * t;
}
function df(s, t) {
  return s * s * t;
}
function es(s, t, e, n) {
  return hf(s, t) + uf(s, e) + df(s, n);
}
function ff(s, t) {
  const e = 1 - s;
  return e * e * e * t;
}
function pf(s, t) {
  const e = 1 - s;
  return 3 * e * e * s * t;
}
function mf(s, t) {
  return 3 * (1 - s) * s * s * t;
}
function gf(s, t) {
  return s * s * s * t;
}
function ns(s, t, e, n, i) {
  return ff(s, t) + pf(s, e) + mf(s, n) + gf(s, i);
}
class Do extends xn {
  constructor(t = new ct(), e = new ct(), n = new ct(), i = new ct()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new ct()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      ns(t, i.x, r.x, a.x, o.x),
      ns(t, i.y, r.y, a.y, o.y)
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
class vf extends xn {
  constructor(t = new C(), e = new C(), n = new C(), i = new C()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new C()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      ns(t, i.x, r.x, a.x, o.x),
      ns(t, i.y, r.y, a.y, o.y),
      ns(t, i.z, r.z, a.z, o.z)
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
class Io extends xn {
  constructor(t = new ct(), e = new ct()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new ct()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new ct()) {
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
class _f extends xn {
  constructor(t = new C(), e = new C()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new C()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new C()) {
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
class Fo extends xn {
  constructor(t = new ct(), e = new ct(), n = new ct()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new ct()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      es(t, i.x, r.x, a.x),
      es(t, i.y, r.y, a.y)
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
class Uo extends xn {
  constructor(t = new C(), e = new C(), n = new C()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new C()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      es(t, i.x, r.x, a.x),
      es(t, i.y, r.y, a.y),
      es(t, i.z, r.z, a.z)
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
class No extends xn {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new ct()) {
    const n = e, i = this.points, r = (i.length - 1) * t, a = Math.floor(r), o = r - a, c = i[a === 0 ? a : a - 1], l = i[a], h = i[a > i.length - 2 ? i.length - 1 : a + 1], u = i[a > i.length - 3 ? i.length - 1 : a + 2];
    return n.set(
      Ja(o, c.x, l.x, h.x, u.x),
      Ja(o, c.y, l.y, h.y, u.y)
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
      this.points.push(new ct().fromArray(i));
    }
    return this;
  }
}
var Vr = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: cf,
  CatmullRomCurve3: ts,
  CubicBezierCurve: Do,
  CubicBezierCurve3: vf,
  EllipseCurve: Yr,
  LineCurve: Io,
  LineCurve3: _f,
  QuadraticBezierCurve: Fo,
  QuadraticBezierCurve3: Uo,
  SplineCurve: No
});
class xf extends xn {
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
      this.curves.push(new Vr[n](e, t));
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
        const a = i[r] - n, o = this.curves[r], c = o.getLength(), l = c === 0 ? 0 : 1 - a / c;
        return o.getPointAt(l, e);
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
      const a = r[i], o = a.isEllipseCurve ? t * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? t * a.points.length : t, c = a.getPoints(o);
      for (let l = 0; l < c.length; l++) {
        const h = c[l];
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
      this.curves.push(new Vr[i.type]().fromJSON(i));
    }
    return this;
  }
}
class yf extends xf {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new ct(), t && this.setFromPoints(t);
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
    const n = new Io(this.currentPoint.clone(), new ct(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, i) {
    const r = new Fo(
      this.currentPoint.clone(),
      new ct(t, e),
      new ct(n, i)
    );
    return this.curves.push(r), this.currentPoint.set(n, i), this;
  }
  bezierCurveTo(t, e, n, i, r, a) {
    const o = new Do(
      this.currentPoint.clone(),
      new ct(t, e),
      new ct(n, i),
      new ct(r, a)
    );
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new No(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, i, r, a) {
    const o = this.currentPoint.x, c = this.currentPoint.y;
    return this.absarc(
      t + o,
      e + c,
      n,
      i,
      r,
      a
    ), this;
  }
  absarc(t, e, n, i, r, a) {
    return this.absellipse(t, e, n, n, i, r, a), this;
  }
  ellipse(t, e, n, i, r, a, o, c) {
    const l = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + l, e + h, n, i, r, a, o, c), this;
  }
  absellipse(t, e, n, i, r, a, o, c) {
    const l = new Yr(t, e, n, i, r, a, o, c);
    if (this.curves.length > 0) {
      const u = l.getPoint(0);
      u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
    }
    this.curves.push(l);
    const h = l.getPoint(1);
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
class jr extends ve {
  constructor(t = [new ct(0, -0.5), new ct(0.5, 0), new ct(0, 0.5)], e = 12, n = 0, i = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: i
    }, e = Math.floor(e), i = Re(i, 0, Math.PI * 2);
    const r = [], a = [], o = [], c = [], l = [], h = 1 / e, u = new C(), p = new ct(), f = new C(), g = new C(), M = new C();
    let m = 0, d = 0;
    for (let S = 0; S <= t.length - 1; S++)
      switch (S) {
        case 0:
          m = t[S + 1].x - t[S].x, d = t[S + 1].y - t[S].y, f.x = d * 1, f.y = -m, f.z = d * 0, M.copy(f), f.normalize(), c.push(f.x, f.y, f.z);
          break;
        case t.length - 1:
          c.push(M.x, M.y, M.z);
          break;
        default:
          m = t[S + 1].x - t[S].x, d = t[S + 1].y - t[S].y, f.x = d * 1, f.y = -m, f.z = d * 0, g.copy(f), f.x += M.x, f.y += M.y, f.z += M.z, f.normalize(), c.push(f.x, f.y, f.z), M.copy(g);
      }
    for (let S = 0; S <= e; S++) {
      const w = n + S * h * i, _ = Math.sin(w), D = Math.cos(w);
      for (let A = 0; A <= t.length - 1; A++) {
        u.x = t[A].x * _, u.y = t[A].y, u.z = t[A].x * D, a.push(u.x, u.y, u.z), p.x = S / e, p.y = A / (t.length - 1), o.push(p.x, p.y);
        const P = c[3 * A + 0] * _, T = c[3 * A + 1], y = c[3 * A + 0] * D;
        l.push(P, T, y);
      }
    }
    for (let S = 0; S < e; S++)
      for (let w = 0; w < t.length - 1; w++) {
        const _ = w + S * t.length, D = _, A = _ + t.length, P = _ + t.length + 1, T = _ + 1;
        r.push(D, A, T), r.push(P, T, A);
      }
    this.setIndex(r), this.setAttribute("position", new te(a, 3)), this.setAttribute("uv", new te(o, 2)), this.setAttribute("normal", new te(l, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new jr(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class cn extends jr {
  constructor(t = 1, e = 1, n = 4, i = 8) {
    const r = new yf();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), i), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: i
    };
  }
  static fromJSON(t) {
    return new cn(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class Kr extends ve {
  constructor(t = 1, e = 32, n = 0, i = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = {
      radius: t,
      segments: e,
      thetaStart: n,
      thetaLength: i
    }, e = Math.max(3, e);
    const r = [], a = [], o = [], c = [], l = new C(), h = new ct();
    a.push(0, 0, 0), o.push(0, 0, 1), c.push(0.5, 0.5);
    for (let u = 0, p = 3; u <= e; u++, p += 3) {
      const f = n + u / e * i;
      l.x = t * Math.cos(f), l.y = t * Math.sin(f), a.push(l.x, l.y, l.z), o.push(0, 0, 1), h.x = (a[p] / t + 1) / 2, h.y = (a[p + 1] / t + 1) / 2, c.push(h.x, h.y);
    }
    for (let u = 1; u <= e; u++)
      r.push(u, u + 1, 0);
    this.setIndex(r), this.setAttribute("position", new te(a, 3)), this.setAttribute("normal", new te(o, 3)), this.setAttribute("uv", new te(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Kr(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}
class Me extends ve {
  constructor(t = 1, e = 1, n = 1, i = 32, r = 1, a = !1, o = 0, c = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: t,
      radiusBottom: e,
      height: n,
      radialSegments: i,
      heightSegments: r,
      openEnded: a,
      thetaStart: o,
      thetaLength: c
    };
    const l = this;
    i = Math.floor(i), r = Math.floor(r);
    const h = [], u = [], p = [], f = [];
    let g = 0;
    const M = [], m = n / 2;
    let d = 0;
    S(), a === !1 && (t > 0 && w(!0), e > 0 && w(!1)), this.setIndex(h), this.setAttribute("position", new te(u, 3)), this.setAttribute("normal", new te(p, 3)), this.setAttribute("uv", new te(f, 2));
    function S() {
      const _ = new C(), D = new C();
      let A = 0;
      const P = (e - t) / n;
      for (let T = 0; T <= r; T++) {
        const y = [], x = T / r, R = x * (e - t) + t;
        for (let U = 0; U <= i; U++) {
          const L = U / i, I = L * c + o, V = Math.sin(I), G = Math.cos(I);
          D.x = R * V, D.y = -x * n + m, D.z = R * G, u.push(D.x, D.y, D.z), _.set(V, P, G).normalize(), p.push(_.x, _.y, _.z), f.push(L, 1 - x), y.push(g++);
        }
        M.push(y);
      }
      for (let T = 0; T < i; T++)
        for (let y = 0; y < r; y++) {
          const x = M[y][T], R = M[y + 1][T], U = M[y + 1][T + 1], L = M[y][T + 1];
          (t > 0 || y !== 0) && (h.push(x, R, L), A += 3), (e > 0 || y !== r - 1) && (h.push(R, U, L), A += 3);
        }
      l.addGroup(d, A, 0), d += A;
    }
    function w(_) {
      const D = g, A = new ct(), P = new C();
      let T = 0;
      const y = _ === !0 ? t : e, x = _ === !0 ? 1 : -1;
      for (let U = 1; U <= i; U++)
        u.push(0, m * x, 0), p.push(0, x, 0), f.push(0.5, 0.5), g++;
      const R = g;
      for (let U = 0; U <= i; U++) {
        const I = U / i * c + o, V = Math.cos(I), G = Math.sin(I);
        P.x = y * G, P.y = m * x, P.z = y * V, u.push(P.x, P.y, P.z), p.push(0, x, 0), A.x = V * 0.5 + 0.5, A.y = G * 0.5 * x + 0.5, f.push(A.x, A.y), g++;
      }
      for (let U = 0; U < i; U++) {
        const L = D + U, I = R + U;
        _ === !0 ? h.push(I, I + 1, L) : h.push(I + 1, I, L), T += 3;
      }
      l.addGroup(d, T, _ === !0 ? 1 : 2), d += T;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Me(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Li extends Me {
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
    return new Li(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Zr extends ve {
  constructor(t = [], e = [], n = 1, i = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = {
      vertices: t,
      indices: e,
      radius: n,
      detail: i
    };
    const r = [], a = [];
    o(i), l(n), h(), this.setAttribute("position", new te(r, 3)), this.setAttribute("normal", new te(r.slice(), 3)), this.setAttribute("uv", new te(a, 2)), i === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(S) {
      const w = new C(), _ = new C(), D = new C();
      for (let A = 0; A < e.length; A += 3)
        f(e[A + 0], w), f(e[A + 1], _), f(e[A + 2], D), c(w, _, D, S);
    }
    function c(S, w, _, D) {
      const A = D + 1, P = [];
      for (let T = 0; T <= A; T++) {
        P[T] = [];
        const y = S.clone().lerp(_, T / A), x = w.clone().lerp(_, T / A), R = A - T;
        for (let U = 0; U <= R; U++)
          U === 0 && T === A ? P[T][U] = y : P[T][U] = y.clone().lerp(x, U / R);
      }
      for (let T = 0; T < A; T++)
        for (let y = 0; y < 2 * (A - T) - 1; y++) {
          const x = Math.floor(y / 2);
          y % 2 === 0 ? (p(P[T][x + 1]), p(P[T + 1][x]), p(P[T][x])) : (p(P[T][x + 1]), p(P[T + 1][x + 1]), p(P[T + 1][x]));
        }
    }
    function l(S) {
      const w = new C();
      for (let _ = 0; _ < r.length; _ += 3)
        w.x = r[_ + 0], w.y = r[_ + 1], w.z = r[_ + 2], w.normalize().multiplyScalar(S), r[_ + 0] = w.x, r[_ + 1] = w.y, r[_ + 2] = w.z;
    }
    function h() {
      const S = new C();
      for (let w = 0; w < r.length; w += 3) {
        S.x = r[w + 0], S.y = r[w + 1], S.z = r[w + 2];
        const _ = m(S) / 2 / Math.PI + 0.5, D = d(S) / Math.PI + 0.5;
        a.push(_, 1 - D);
      }
      g(), u();
    }
    function u() {
      for (let S = 0; S < a.length; S += 6) {
        const w = a[S + 0], _ = a[S + 2], D = a[S + 4], A = Math.max(w, _, D), P = Math.min(w, _, D);
        A > 0.9 && P < 0.1 && (w < 0.2 && (a[S + 0] += 1), _ < 0.2 && (a[S + 2] += 1), D < 0.2 && (a[S + 4] += 1));
      }
    }
    function p(S) {
      r.push(S.x, S.y, S.z);
    }
    function f(S, w) {
      const _ = S * 3;
      w.x = t[_ + 0], w.y = t[_ + 1], w.z = t[_ + 2];
    }
    function g() {
      const S = new C(), w = new C(), _ = new C(), D = new C(), A = new ct(), P = new ct(), T = new ct();
      for (let y = 0, x = 0; y < r.length; y += 9, x += 6) {
        S.set(r[y + 0], r[y + 1], r[y + 2]), w.set(r[y + 3], r[y + 4], r[y + 5]), _.set(r[y + 6], r[y + 7], r[y + 8]), A.set(a[x + 0], a[x + 1]), P.set(a[x + 2], a[x + 3]), T.set(a[x + 4], a[x + 5]), D.copy(S).add(w).add(_).divideScalar(3);
        const R = m(D);
        M(A, x + 0, S, R), M(P, x + 2, w, R), M(T, x + 4, _, R);
      }
    }
    function M(S, w, _, D) {
      D < 0 && S.x === 1 && (a[w] = S.x - 1), _.x === 0 && _.z === 0 && (a[w] = D / 2 / Math.PI + 0.5);
    }
    function m(S) {
      return Math.atan2(S.z, -S.x);
    }
    function d(S) {
      return Math.atan2(-S.y, Math.sqrt(S.x * S.x + S.z * S.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Zr(t.vertices, t.indices, t.radius, t.details);
  }
}
class ii extends Zr {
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
    return new ii(t.radius, t.detail);
  }
}
class kn extends ve {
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
    const c = Math.min(a + o, Math.PI);
    let l = 0;
    const h = [], u = new C(), p = new C(), f = [], g = [], M = [], m = [];
    for (let d = 0; d <= n; d++) {
      const S = [], w = d / n;
      let _ = 0;
      d === 0 && a === 0 ? _ = 0.5 / e : d === n && c === Math.PI && (_ = -0.5 / e);
      for (let D = 0; D <= e; D++) {
        const A = D / e;
        u.x = -t * Math.cos(i + A * r) * Math.sin(a + w * o), u.y = t * Math.cos(a + w * o), u.z = t * Math.sin(i + A * r) * Math.sin(a + w * o), g.push(u.x, u.y, u.z), p.copy(u).normalize(), M.push(p.x, p.y, p.z), m.push(A + _, 1 - w), S.push(l++);
      }
      h.push(S);
    }
    for (let d = 0; d < n; d++)
      for (let S = 0; S < e; S++) {
        const w = h[d][S + 1], _ = h[d][S], D = h[d + 1][S], A = h[d + 1][S + 1];
        (d !== 0 || a > 0) && f.push(w, _, A), (d !== n - 1 || c < Math.PI) && f.push(_, D, A);
      }
    this.setIndex(f), this.setAttribute("position", new te(g, 3)), this.setAttribute("normal", new te(M, 3)), this.setAttribute("uv", new te(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new kn(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class un extends ve {
  constructor(t = 1, e = 0.4, n = 12, i = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = {
      radius: t,
      tube: e,
      radialSegments: n,
      tubularSegments: i,
      arc: r
    }, n = Math.floor(n), i = Math.floor(i);
    const a = [], o = [], c = [], l = [], h = new C(), u = new C(), p = new C();
    for (let f = 0; f <= n; f++)
      for (let g = 0; g <= i; g++) {
        const M = g / i * r, m = f / n * Math.PI * 2;
        u.x = (t + e * Math.cos(m)) * Math.cos(M), u.y = (t + e * Math.cos(m)) * Math.sin(M), u.z = e * Math.sin(m), o.push(u.x, u.y, u.z), h.x = t * Math.cos(M), h.y = t * Math.sin(M), p.subVectors(u, h).normalize(), c.push(p.x, p.y, p.z), l.push(g / i), l.push(f / n);
      }
    for (let f = 1; f <= n; f++)
      for (let g = 1; g <= i; g++) {
        const M = (i + 1) * f + g - 1, m = (i + 1) * (f - 1) + g - 1, d = (i + 1) * (f - 1) + g, S = (i + 1) * f + g;
        a.push(M, m, S), a.push(m, d, S);
      }
    this.setIndex(a), this.setAttribute("position", new te(o, 3)), this.setAttribute("normal", new te(c, 3)), this.setAttribute("uv", new te(l, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new un(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
}
class Jr extends ve {
  constructor(t = new Uo(new C(-1, -1, 0), new C(-1, 1, 0), new C(1, 1, 0)), e = 64, n = 1, i = 8, r = !1) {
    super(), this.type = "TubeGeometry", this.parameters = {
      path: t,
      tubularSegments: e,
      radius: n,
      radialSegments: i,
      closed: r
    };
    const a = t.computeFrenetFrames(e, r);
    this.tangents = a.tangents, this.normals = a.normals, this.binormals = a.binormals;
    const o = new C(), c = new C(), l = new ct();
    let h = new C();
    const u = [], p = [], f = [], g = [];
    M(), this.setIndex(g), this.setAttribute("position", new te(u, 3)), this.setAttribute("normal", new te(p, 3)), this.setAttribute("uv", new te(f, 2));
    function M() {
      for (let w = 0; w < e; w++)
        m(w);
      m(r === !1 ? e : 0), S(), d();
    }
    function m(w) {
      h = t.getPointAt(w / e, h);
      const _ = a.normals[w], D = a.binormals[w];
      for (let A = 0; A <= i; A++) {
        const P = A / i * Math.PI * 2, T = Math.sin(P), y = -Math.cos(P);
        c.x = y * _.x + T * D.x, c.y = y * _.y + T * D.y, c.z = y * _.z + T * D.z, c.normalize(), p.push(c.x, c.y, c.z), o.x = h.x + n * c.x, o.y = h.y + n * c.y, o.z = h.z + n * c.z, u.push(o.x, o.y, o.z);
      }
    }
    function d() {
      for (let w = 1; w <= e; w++)
        for (let _ = 1; _ <= i; _++) {
          const D = (i + 1) * (w - 1) + (_ - 1), A = (i + 1) * w + (_ - 1), P = (i + 1) * w + _, T = (i + 1) * (w - 1) + _;
          g.push(D, A, T), g.push(A, P, T);
        }
    }
    function S() {
      for (let w = 0; w <= e; w++)
        for (let _ = 0; _ <= i; _++)
          l.x = w / e, l.y = _ / i, f.push(l.x, l.y);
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
    return new Jr(
      new Vr[t.path.type]().fromJSON(t.path),
      t.tubularSegments,
      t.radius,
      t.radialSegments,
      t.closed
    );
  }
}
class le extends ai {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new kt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new kt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new ct(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new _n(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class Mf extends le {
  static get type() {
    return "MeshPhysicalMaterial";
  }
  constructor(t) {
    super(), this.isMeshPhysicalMaterial = !0, this.defines = {
      STANDARD: "",
      PHYSICAL: ""
    }, this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new ct(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
      get: function() {
        return Re(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
      },
      set: function(e) {
        this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
      }
    }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new kt(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new kt(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new kt(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t);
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
const js = {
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
class Sf {
  constructor(t, e, n) {
    const i = this;
    let r = !1, a = 0, o = 0, c;
    const l = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.itemStart = function(h) {
      o++, r === !1 && i.onStart !== void 0 && i.onStart(h, a, o), r = !0;
    }, this.itemEnd = function(h) {
      a++, i.onProgress !== void 0 && i.onProgress(h, a, o), a === o && (r = !1, i.onLoad !== void 0 && i.onLoad());
    }, this.itemError = function(h) {
      i.onError !== void 0 && i.onError(h);
    }, this.resolveURL = function(h) {
      return c ? c(h) : h;
    }, this.setURLModifier = function(h) {
      return c = h, this;
    }, this.addHandler = function(h, u) {
      return l.push(h, u), this;
    }, this.removeHandler = function(h) {
      const u = l.indexOf(h);
      return u !== -1 && l.splice(u, 2), this;
    }, this.getHandler = function(h) {
      for (let u = 0, p = l.length; u < p; u += 2) {
        const f = l[u], g = l[u + 1];
        if (f.global && (f.lastIndex = 0), f.test(h))
          return g;
      }
      return null;
    };
  }
}
const bf = /* @__PURE__ */ new Sf();
class os {
  constructor(t) {
    this.manager = t !== void 0 ? t : bf, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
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
os.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const Cn = {};
class wf extends Error {
  constructor(t, e) {
    super(t), this.response = e;
  }
}
class Ef extends os {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = js.get(t);
    if (r !== void 0)
      return this.manager.itemStart(t), setTimeout(() => {
        e && e(r), this.manager.itemEnd(t);
      }, 0), r;
    if (Cn[t] !== void 0) {
      Cn[t].push({
        onLoad: e,
        onProgress: n,
        onError: i
      });
      return;
    }
    Cn[t] = [], Cn[t].push({
      onLoad: e,
      onProgress: n,
      onError: i
    });
    const a = new Request(t, {
      headers: new Headers(this.requestHeader),
      credentials: this.withCredentials ? "include" : "same-origin"
      // An abort controller could be added within a future PR
    }), o = this.mimeType, c = this.responseType;
    fetch(a).then((l) => {
      if (l.status === 200 || l.status === 0) {
        if (l.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."), typeof ReadableStream > "u" || l.body === void 0 || l.body.getReader === void 0)
          return l;
        const h = Cn[t], u = l.body.getReader(), p = l.headers.get("X-File-Size") || l.headers.get("Content-Length"), f = p ? parseInt(p) : 0, g = f !== 0;
        let M = 0;
        const m = new ReadableStream({
          start(d) {
            S();
            function S() {
              u.read().then(({ done: w, value: _ }) => {
                if (w)
                  d.close();
                else {
                  M += _.byteLength;
                  const D = new ProgressEvent("progress", { lengthComputable: g, loaded: M, total: f });
                  for (let A = 0, P = h.length; A < P; A++) {
                    const T = h[A];
                    T.onProgress && T.onProgress(D);
                  }
                  d.enqueue(_), S();
                }
              }, (w) => {
                d.error(w);
              });
            }
          }
        });
        return new Response(m);
      } else
        throw new wf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`, l);
    }).then((l) => {
      switch (c) {
        case "arraybuffer":
          return l.arrayBuffer();
        case "blob":
          return l.blob();
        case "document":
          return l.text().then((h) => new DOMParser().parseFromString(h, o));
        case "json":
          return l.json();
        default:
          if (o === void 0)
            return l.text();
          {
            const u = /charset="?([^;"\s]*)"?/i.exec(o), p = u && u[1] ? u[1].toLowerCase() : void 0, f = new TextDecoder(p);
            return l.arrayBuffer().then((g) => f.decode(g));
          }
      }
    }).then((l) => {
      js.add(t, l);
      const h = Cn[t];
      delete Cn[t];
      for (let u = 0, p = h.length; u < p; u++) {
        const f = h[u];
        f.onLoad && f.onLoad(l);
      }
    }).catch((l) => {
      const h = Cn[t];
      if (h === void 0)
        throw this.manager.itemError(t), l;
      delete Cn[t];
      for (let u = 0, p = h.length; u < p; u++) {
        const f = h[u];
        f.onError && f.onError(l);
      }
      this.manager.itemError(t);
    }).finally(() => {
      this.manager.itemEnd(t);
    }), this.manager.itemStart(t);
  }
  setResponseType(t) {
    return this.responseType = t, this;
  }
  setMimeType(t) {
    return this.mimeType = t, this;
  }
}
class Tf extends os {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = this, a = js.get(t);
    if (a !== void 0)
      return r.manager.itemStart(t), setTimeout(function() {
        e && e(a), r.manager.itemEnd(t);
      }, 0), a;
    const o = is("img");
    function c() {
      h(), js.add(t, this), e && e(this), r.manager.itemEnd(t);
    }
    function l(u) {
      h(), i && i(u), r.manager.itemError(t), r.manager.itemEnd(t);
    }
    function h() {
      o.removeEventListener("load", c, !1), o.removeEventListener("error", l, !1);
    }
    return o.addEventListener("load", c, !1), o.addEventListener("error", l, !1), t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), r.manager.itemStart(t), o.src = t, o;
  }
}
class Af extends os {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    const r = this, a = new Lo(), o = new Ef(this.manager);
    return o.setResponseType("arraybuffer"), o.setRequestHeader(this.requestHeader), o.setPath(this.path), o.setWithCredentials(r.withCredentials), o.load(t, function(c) {
      let l;
      try {
        l = r.parse(c);
      } catch (h) {
        if (i !== void 0)
          i(h);
        else {
          console.error(h);
          return;
        }
      }
      l.image !== void 0 ? a.image = l.image : l.data !== void 0 && (a.image.width = l.width, a.image.height = l.height, a.image.data = l.data), a.wrapS = l.wrapS !== void 0 ? l.wrapS : 1001, a.wrapT = l.wrapT !== void 0 ? l.wrapT : 1001, a.magFilter = l.magFilter !== void 0 ? l.magFilter : 1006, a.minFilter = l.minFilter !== void 0 ? l.minFilter : 1006, a.anisotropy = l.anisotropy !== void 0 ? l.anisotropy : 1, l.colorSpace !== void 0 && (a.colorSpace = l.colorSpace), l.flipY !== void 0 && (a.flipY = l.flipY), l.format !== void 0 && (a.format = l.format), l.type !== void 0 && (a.type = l.type), l.mipmaps !== void 0 && (a.mipmaps = l.mipmaps, a.minFilter = 1008), l.mipmapCount === 1 && (a.minFilter = 1006), l.generateMipmaps !== void 0 && (a.generateMipmaps = l.generateMipmaps), a.needsUpdate = !0, e && e(a, l);
    }, n, i), a;
  }
}
class Bo extends os {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    const r = new Oe(), a = new Tf(this.manager);
    return a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(t, function(o) {
      r.image = o, r.needsUpdate = !0, e !== void 0 && e(r);
    }, n, i), r;
  }
}
class Qs extends _e {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new kt(t), this.intensity = e;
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
class Oo extends Qs {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(_e.DEFAULT_UP), this.updateMatrix(), this.groundColor = new kt(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const Fr = /* @__PURE__ */ new ce(), Qa = /* @__PURE__ */ new C(), to = /* @__PURE__ */ new C();
class Qr {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new ct(512, 512), this.map = null, this.mapPass = null, this.matrix = new ce(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Wr(), this._frameExtents = new ct(1, 1), this._viewportCount = 1, this._viewports = [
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
    Qa.setFromMatrixPosition(t.matrixWorld), e.position.copy(Qa), to.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(to), e.updateMatrixWorld(), Fr.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Fr), n.set(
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
    ), n.multiply(Fr);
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
class Cf extends Qr {
  constructor() {
    super(new $e(50, 1, 0.5, 500)), this.isSpotLightShadow = !0, this.focus = 1;
  }
  updateMatrices(t) {
    const e = this.camera, n = Xs * 2 * t.angle * this.focus, i = this.mapSize.width / this.mapSize.height, r = t.distance || e.far;
    (n !== e.fov || i !== e.aspect || r !== e.far) && (e.fov = n, e.aspect = i, e.far = r, e.updateProjectionMatrix()), super.updateMatrices(t);
  }
  copy(t) {
    return super.copy(t), this.focus = t.focus, this;
  }
}
class Rf extends Qs {
  constructor(t, e, n = 0, i = Math.PI / 3, r = 0, a = 2) {
    super(t, e), this.isSpotLight = !0, this.type = "SpotLight", this.position.copy(_e.DEFAULT_UP), this.updateMatrix(), this.target = new _e(), this.distance = n, this.angle = i, this.penumbra = r, this.decay = a, this.map = null, this.shadow = new Cf();
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(t) {
    this.intensity = t / Math.PI;
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.angle = t.angle, this.penumbra = t.penumbra, this.decay = t.decay, this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
const eo = /* @__PURE__ */ new ce(), ji = /* @__PURE__ */ new C(), Ur = /* @__PURE__ */ new C();
class Pf extends Qr {
  constructor() {
    super(new $e(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new ct(4, 2), this._viewportCount = 6, this._viewports = [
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
      new C(1, 0, 0),
      new C(-1, 0, 0),
      new C(0, 0, 1),
      new C(0, 0, -1),
      new C(0, 1, 0),
      new C(0, -1, 0)
    ], this._cubeUps = [
      new C(0, 1, 0),
      new C(0, 1, 0),
      new C(0, 1, 0),
      new C(0, 1, 0),
      new C(0, 0, 1),
      new C(0, 0, -1)
    ];
  }
  updateMatrices(t, e = 0) {
    const n = this.camera, i = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), ji.setFromMatrixPosition(t.matrixWorld), n.position.copy(ji), Ur.copy(n.position), Ur.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Ur), n.updateMatrixWorld(), i.makeTranslation(-ji.x, -ji.y, -ji.z), eo.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(eo);
  }
}
class rs extends Qs {
  constructor(t, e, n = 0, i = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new Pf();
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
class Lf extends Qr {
  constructor() {
    super(new Xr(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class Hr extends Qs {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(_e.DEFAULT_UP), this.updateMatrix(), this.target = new _e(), this.shadow = new Lf();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class Df {
  constructor(t = !0) {
    this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = !1;
  }
  start() {
    this.startTime = no(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0;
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
      const e = no();
      t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
    }
    return t;
  }
}
function no() {
  return performance.now();
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "170"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "170");
const ko = {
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
class ls {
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
const If = new Xr(-1, 1, 1, -1, 0, 1);
class Ff extends ve {
  constructor() {
    super(), this.setAttribute("position", new te([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new te([0, 2, 0, 0, 2, 0], 2));
  }
}
const Uf = new Ff();
class zo {
  constructor(t) {
    this._mesh = new tt(Uf, t);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(t) {
    t.render(this._mesh, If);
  }
  get material() {
    return this._mesh.material;
  }
  set material(t) {
    this._mesh.material = t;
  }
}
class Nf extends ls {
  constructor(t, e) {
    super(), this.textureID = e !== void 0 ? e : "tDiffuse", t instanceof Ae ? (this.uniforms = t.uniforms, this.material = t) : t && (this.uniforms = qs.clone(t.uniforms), this.material = new Ae({
      name: t.name !== void 0 ? t.name : "unspecified",
      defines: Object.assign({}, t.defines),
      uniforms: this.uniforms,
      vertexShader: t.vertexShader,
      fragmentShader: t.fragmentShader
    })), this.fsQuad = new zo(this.material);
  }
  render(t, e, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this.fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this.fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this.fsQuad.dispose();
  }
}
class io extends ls {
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
class Bf extends ls {
  constructor() {
    super(), this.needsSwap = !1;
  }
  render(t) {
    t.state.buffers.stencil.setLocked(!1), t.state.buffers.stencil.setTest(!1);
  }
}
class Of {
  constructor(t, e) {
    if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
      const n = t.getSize(new ct());
      this._width = n.width, this._height = n.height, e = new sn(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: 1016 }), e.texture.name = "EffectComposer.rt1";
    } else
      this._width = e.width, this._height = e.height;
    this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new Nf(ko), this.copyPass.material.blending = 0, this.clock = new Df();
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
            const o = this.renderer.getContext(), c = this.renderer.state.buffers.stencil;
            c.setFunc(o.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, t), c.setFunc(o.EQUAL, 1, 4294967295);
          }
          this.swapBuffers();
        }
        io !== void 0 && (a instanceof io ? n = !0 : a instanceof Bf && (n = !1));
      }
    }
    this.renderer.setRenderTarget(e);
  }
  reset(t) {
    if (t === void 0) {
      const e = this.renderer.getSize(new ct());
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
class kf extends ls {
  constructor(t, e, n = null, i = null, r = null) {
    super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = i, this.clearAlpha = r, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new kt();
  }
  render(t, e, n) {
    const i = t.autoClear;
    t.autoClear = !1;
    let r, a;
    this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (t.getClearColor(this._oldClearColor), t.setClearColor(this.clearColor, t.getClearAlpha())), this.clearAlpha !== null && (r = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)), this.clearDepth == !0 && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor), this.clearAlpha !== null && t.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), t.autoClear = i;
  }
}
const zf = {
  uniforms: {
    tDiffuse: { value: null },
    luminosityThreshold: { value: 1 },
    smoothWidth: { value: 1 },
    defaultColor: { value: new kt(0) },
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
class Di extends ls {
  constructor(t, e, n, i) {
    super(), this.strength = e !== void 0 ? e : 1, this.radius = n, this.threshold = i, this.resolution = t !== void 0 ? new ct(t.x, t.y) : new ct(256, 256), this.clearColor = new kt(0, 0, 0), this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new sn(r, a, { type: 1016 }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
    for (let u = 0; u < this.nMips; u++) {
      const p = new sn(r, a, { type: 1016 });
      p.texture.name = "UnrealBloomPass.h" + u, p.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(p);
      const f = new sn(r, a, { type: 1016 });
      f.texture.name = "UnrealBloomPass.v" + u, f.texture.generateMipmaps = !1, this.renderTargetsVertical.push(f), r = Math.round(r / 2), a = Math.round(a / 2);
    }
    const o = zf;
    this.highPassUniforms = qs.clone(o.uniforms), this.highPassUniforms.luminosityThreshold.value = i, this.highPassUniforms.smoothWidth.value = 0.01, this.materialHighPassFilter = new Ae({
      uniforms: this.highPassUniforms,
      vertexShader: o.vertexShader,
      fragmentShader: o.fragmentShader
    }), this.separableBlurMaterials = [];
    const c = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    for (let u = 0; u < this.nMips; u++)
      this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])), this.separableBlurMaterials[u].uniforms.invSize.value = new ct(1 / r, 1 / a), r = Math.round(r / 2), a = Math.round(a / 2);
    this.compositeMaterial = this.getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, this.compositeMaterial.uniforms.bloomStrength.value = e, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    const l = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = l, this.bloomTintColors = [new C(1, 1, 1), new C(1, 1, 1), new C(1, 1, 1), new C(1, 1, 1), new C(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors;
    const h = ko;
    this.copyUniforms = qs.clone(h.uniforms), this.blendMaterial = new Ae({
      uniforms: this.copyUniforms,
      vertexShader: h.vertexShader,
      fragmentShader: h.fragmentShader,
      blending: 2,
      depthTest: !1,
      depthWrite: !1,
      transparent: !0
    }), this.enabled = !0, this.needsSwap = !1, this._oldClearColor = new kt(), this.oldClearAlpha = 1, this.basic = new Ie(), this.fsQuad = new zo(null);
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
      this.renderTargetsHorizontal[r].setSize(n, i), this.renderTargetsVertical[r].setSize(n, i), this.separableBlurMaterials[r].uniforms.invSize.value = new ct(1 / n, 1 / i), n = Math.round(n / 2), i = Math.round(i / 2);
  }
  render(t, e, n, i, r) {
    t.getClearColor(this._oldClearColor), this.oldClearAlpha = t.getClearAlpha();
    const a = t.autoClear;
    t.autoClear = !1, t.setClearColor(this.clearColor, 0), r && t.state.buffers.stencil.setTest(!1), this.renderToScreen && (this.fsQuad.material = this.basic, this.basic.map = n.texture, t.setRenderTarget(null), t.clear(), this.fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = n.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this.fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright), t.clear(), this.fsQuad.render(t);
    let o = this.renderTargetBright;
    for (let c = 0; c < this.nMips; c++)
      this.fsQuad.material = this.separableBlurMaterials[c], this.separableBlurMaterials[c].uniforms.colorTexture.value = o.texture, this.separableBlurMaterials[c].uniforms.direction.value = Di.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[c]), t.clear(), this.fsQuad.render(t), this.separableBlurMaterials[c].uniforms.colorTexture.value = this.renderTargetsHorizontal[c].texture, this.separableBlurMaterials[c].uniforms.direction.value = Di.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[c]), t.clear(), this.fsQuad.render(t), o = this.renderTargetsVertical[c];
    this.fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this.fsQuad.render(t), this.fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, r && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(n), this.fsQuad.render(t)), t.setClearColor(this._oldClearColor, this.oldClearAlpha), t.autoClear = a;
  }
  getSeperableBlurMaterial(t) {
    const e = [];
    for (let n = 0; n < t; n++)
      e.push(0.39894 * Math.exp(-0.5 * n * n / (t * t)) / t);
    return new Ae({
      defines: {
        KERNEL_RADIUS: t
      },
      uniforms: {
        colorTexture: { value: null },
        invSize: { value: new ct(0.5, 0.5) },
        // inverse texture size
        direction: { value: new ct(0.5, 0.5) },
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
    return new Ae({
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
Di.BlurDirectionX = new ct(1, 0);
Di.BlurDirectionY = new ct(0, 1);
class Gf {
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
    let a = 0, o = 0, c = 0, l = 0, h = 0, u = 0, p = 0;
    for (let f = 0; f < n; f++) {
      const g = Math.random() * 2 - 1;
      a = 0.99886 * a + g * 0.0555179, o = 0.99332 * o + g * 0.0750759, c = 0.969 * c + g * 0.153852, l = 0.8665 * l + g * 0.3104856, h = 0.55 * h + g * 0.5329522, u = -0.7616 * u - g * 0.016898, r[f] = (a + o + c + l + h + u + p + g * 0.5362) * 0.04, p = g * 0.115926;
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
    o.gain.value = 0.14, i.connect(o).connect(e), n.forEach((c, l) => {
      const h = t.createOscillator();
      h.type = l % 2 === 0 ? "sine" : "triangle", h.frequency.value = c, h.detune.value = (l - 2.5) * 4.5;
      const u = t.createGain();
      u.gain.value = l < 2 ? 0.24 : 0.095, h.connect(u).connect(i), h.start(), this.oscillators.push(h), this.ambientNodes.push(u);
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
        const o = Math.hypot(t + 24, n + 50), c = Math.max(0.06, Math.min(0.65, 1 - o / 64));
        this.waterfallGain.gain.setTargetAtTime(c, this.ctx.currentTime, 0.2);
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
        const c = e.createBiquadFilter();
        c.type = "bandpass", c.Q.value = 3, c.frequency.setValueAtTime(t ? 1800 : 180, n), c.frequency.exponentialRampToValueAtTime(t ? 240 : 2100, n + i * 0.85);
        const l = e.createGain();
        l.gain.setValueAtTime(1e-3, n), l.gain.linearRampToValueAtTime(0.38, n + i * 0.45), l.gain.exponentialRampToValueAtTime(1e-4, n + i), o.connect(c).connect(l).connect(this.masterGain), o.start(n), o.stop(n + i + 0.05);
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
          const c = e.createGain();
          c.gain.setValueAtTime(1e-4, a), c.gain.linearRampToValueAtTime(0.09, a + 0.02), c.gain.exponentialRampToValueAtTime(1e-4, a + 0.9), o.connect(c).connect(this.masterGain), o.start(a), o.stop(a + 0.95);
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
  rideGain = null;
  rideSrc = null;
  setRideActive(t) {
    if (!t) {
      if (this.rideGain && this.ctx)
        try {
          this.rideGain.gain.setTargetAtTime(1e-4, this.ctx.currentTime, 0.45);
        } catch {
        }
      return;
    }
    if (!(!this.ctx || !this.masterGain)) {
      if (!this.rideSrc)
        try {
          const e = this.ctx.createBufferSource();
          e.buffer = this.createPinkNoiseBuffer(this.ctx, 3), e.loop = !0;
          const n = this.ctx.createBiquadFilter();
          n.type = "bandpass", n.frequency.value = 820, n.Q.value = 1.1;
          const i = this.ctx.createGain();
          i.gain.value = 1e-4, e.connect(n).connect(i).connect(this.masterGain), e.start(), this.sources.push(e), this.ambientNodes.push(n, i), this.rideSrc = e, this.rideGain = i;
        } catch {
        }
      if (this.rideGain && this.ctx && !this.muted)
        try {
          this.rideGain.gain.setTargetAtTime(0.11, this.ctx.currentTime, 0.35);
        } catch {
        }
    }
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
          for (let a = 0; a < r; a++) {
            const o = t[Math.floor(Math.random() * t.length)], c = i + a * 0.42, l = n.createOscillator();
            l.type = "triangle", l.frequency.setValueAtTime(o, c);
            const h = n.createOscillator();
            h.type = "sine", h.frequency.setValueAtTime(o * 0.5, c);
            const u = n.createBiquadFilter();
            u.type = "lowpass", u.frequency.setValueAtTime(1150, c), u.frequency.exponentialRampToValueAtTime(320, c + 3.8);
            const p = n.createGain();
            p.gain.setValueAtTime(1e-4, c), p.gain.linearRampToValueAtTime(0.055, c + 0.04), p.gain.exponentialRampToValueAtTime(1e-4, c + 4.4), l.connect(u), h.connect(u), u.connect(p).connect(this.masterGain), l.start(c), h.start(c), l.stop(c + 4.5), h.stop(c + 4.5);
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
const hn = -2.2;
function gn(s) {
  return Math.sin((s - 12) * 0.068) * 5.2 + Math.sin(s * 0.14) * 1.4;
}
function Os(s, t) {
  const e = Math.sin(s * 127.1 + t * 311.7) * 43758.5453123;
  return e - Math.floor(e);
}
function Vf(s, t) {
  const e = Math.floor(s), n = Math.floor(t), i = s - e, r = t - n, a = i * i * (3 - 2 * i), o = r * r * (3 - 2 * r), c = Os(e, n), l = Os(e + 1, n), h = Os(e, n + 1), u = Os(e + 1, n + 1);
  return c + (l - c) * a + (h - c) * o + (c - l - h + u) * a * o;
}
function so(s, t, e = 5) {
  let n = 0, i = 0.5, r = 1, a = 0;
  for (let o = 0; o < e; o++)
    n += Vf(s * r, t * r) * i, a += i, r *= 2.04, i *= 0.48;
  return n / a;
}
function Ue(s, t, e) {
  const n = Math.max(0, Math.min(1, (e - s) / (t - s)));
  return n * n * (3 - 2 * n);
}
function ks(s, t) {
  if (t < 6 || t > 84) return 0;
  const e = gn(t), n = Math.abs(s - e);
  return 1 - Ue(1.2, 4.4, n);
}
function re(s, t) {
  const e = (so(s * 0.011 + 3.1, t * 0.011 + 7.4, 5) - 0.5) * 18, n = (so(s * 0.048 + 11.2, t * 0.048 + 2.7, 3) - 0.5) * 2.4;
  let i = e + n + 3;
  const r = Math.abs(s + Math.sin(t * 0.025) * 8);
  if (i += Ue(32, 118, r) * 34, i += Ue(-65, -140, t) * 32, t > 10) {
    const D = gn(t), A = Math.abs(s - D), P = Ue(10, 26, t), T = 6.2 + Ue(20, 78, t) * 4.4, y = 1 - Ue(3.2, 14, A);
    i = i * (1 - y * P * 0.9) + T * (y * P * 0.9);
    const x = 1 - Ue(0.6, 2.2, A);
    i -= x * P * 0.24;
  }
  const a = Math.hypot(s * 0.72, t - 14.5), o = 1 - Ue(6, 14.5, a);
  if (i = i * (1 - o) + 6.1 * o, t < 12 && t > -18 && Math.abs(s) < 30) {
    const D = 1 - Ue(10, 28, Math.abs(s)), P = 6.1 - Ue(11.5, -10.5, t) * 9.2, T = D * Ue(12, 8, t) * Ue(-22, -6, t);
    i = i * (1 - T * 0.85) + P * (T * 0.85);
  }
  const c = (s + 2 + Math.sin(t * 0.05) * 6) / 28, l = (t + 34) / 30, h = Math.hypot(c, l), u = 1 - Ue(0.55, 1.25, h), p = hn - 3.8 + n * 0.3;
  i = i * (1 - u) + p * u;
  const f = Math.hypot(s + 34, t + 26), g = 1 - Ue(7.5, 15.5, f);
  i = i * (1 - g) + 6.6 * g;
  const M = Math.hypot(s - 26, t + 22), m = 1 - Ue(7.5, 15.5, M);
  i = i * (1 - m) + -0.35 * m;
  const d = Math.hypot(s + 8, t + 56), S = 1 - Ue(6.5, 13.5, d);
  i = i * (1 - S) + -0.85 * S;
  const w = Math.hypot(s - 14, t + 94), _ = 1 - Ue(8, 20, w);
  return i = i * (1 - _) + 12.2 * _, i;
}
function Go(s, t) {
  const n = re(s + 0.8, t) - re(s - 0.8, t), i = re(s, t + 0.8) - re(s, t - 0.8);
  return Math.hypot(n, i) / (2 * 0.8);
}
const Ks = 16, xe = {
  x: 0,
  z: 14,
  yaw: 0,
  pitch: -0.045
};
function Hf(s) {
  return Math.max(0, Math.min(1, s));
}
function Jn(s) {
  const t = Hf(s);
  return t * t * (3 - 2 * t);
}
function Je(s, t, e) {
  return s + (t - s) * e;
}
function Wf(s) {
  const t = [], e = [], n = (Mt) => (t.push(Mt), Mt), i = (Mt) => (e.push(Mt), Mt), r = i(new le({ color: "#14191D", roughness: 0.48, metalness: 0.65, envMapIntensity: 0.25 })), a = i(new le({ color: "#0D0F12", roughness: 0.96, metalness: 0, envMapIntensity: 0.1 })), o = i(new le({ color: "#465058", roughness: 0.36, metalness: 0.78, envMapIntensity: 0.28 })), c = i(new le({ color: "#64707A", roughness: 0.4, metalness: 0.75, envMapIntensity: 0.25 })), l = i(new le({ color: "#1A1614", roughness: 0.94, metalness: 0, envMapIntensity: 0.1 })), h = i(new le({ color: "#151B19", roughness: 0.96, metalness: 0, envMapIntensity: 0.08 })), u = i(new le({ color: "#0F1317", roughness: 0.98, metalness: 0, envMapIntensity: 0.06 })), p = i(new le({ color: "#6C5447", roughness: 0.92, metalness: 0, envMapIntensity: 0.08 })), f = i(new le({ color: "#100F0D", roughness: 0.96, metalness: 0, envMapIntensity: 0.06 })), g = i(new Ie({ color: "#FFF7E0" })), M = i(new Ie({ color: "#D93B3B" })), m = 0.35, d = n(new un(m, 0.032, 10, 32)), S = n(new un(m - 0.028, 0.012, 8, 28)), w = n(new Me(0.024, 0.024, 0.09, 10));
  w.rotateX(Math.PI / 2);
  const _ = n(new Me(28e-4, 28e-4, m * 1.9, 4)), D = () => {
    const Mt = new ye();
    Mt.add(new tt(d, a)), Mt.add(new tt(S, o)), Mt.add(new tt(w, o));
    for (let it = 0; it < 12; it++) {
      const E = new tt(_, c);
      E.rotation.z = it / 12 * Math.PI, Mt.add(E);
    }
    return Mt;
  }, A = (Mt, it, E, v) => {
    const z = it.clone().sub(Mt), K = z.length(), Z = n(new Me(E, E, K, 8)), Y = new tt(Z, v);
    return Y.position.copy(Mt.clone().add(it).multiplyScalar(0.5)), Y.quaternion.setFromUnitVectors(new C(0, 1, 0), z.normalize()), Y;
  }, P = (Mt) => {
    const it = new ye(), E = D();
    E.position.set(0, m, 0.54);
    const v = D();
    v.position.set(0, m, -0.54), E.rotation.y = Math.PI / 2, v.rotation.y = Math.PI / 2;
    const z = new C(0, 0.31, 0.1), K = new C(0, 0.86, 0.25), Z = new C(0, 0.88, -0.37), Y = new C(0, 0.72, -0.41), yt = new C(-0.05, m, 0.54), ht = new C(0.05, m, 0.54), ut = new C(-0.05, m, -0.54), Et = new C(0.05, m, -0.54);
    it.add(E, v), it.add(
      A(z, K, 0.018, r),
      A(z, Y, 0.021, r),
      A(K.clone().add(new C(0, -0.05, -0.01)), Z, 0.017, r),
      A(Y, Z, 0.022, r),
      A(yt, new C(-0.04, z.y, z.z), 0.011, r),
      A(ht, new C(0.04, z.y, z.z), 0.011, r),
      A(yt, K.clone().add(new C(-0.03, -0.06, 0)), 9e-3, r),
      A(ht, K.clone().add(new C(0.03, -0.06, 0)), 9e-3, r),
      A(ut, Y.clone().add(new C(-0.03, 0, 0)), 0.013, r),
      A(Et, Y.clone().add(new C(0.03, 0, 0)), 0.013, r),
      // Seatpost & saddle
      A(K, new C(0, 0.99, 0.28), 0.014, o)
    );
    const et = new tt(n(new Zt(0.14, 0.045, 0.26)), l);
    et.position.set(0, 1, 0.28), it.add(et), it.add(A(Z, new C(0, 0.96, -0.44), 0.015, o));
    const gt = new tt(n(new Me(0.013, 0.013, 0.62, 10)), r);
    gt.rotation.z = Math.PI / 2, gt.position.set(0, 0.96, -0.44), it.add(gt), [-0.29, 0.29].forEach((N) => {
      const at = new tt(n(new Me(0.017, 0.017, 0.13, 10)), l);
      at.rotation.z = Math.PI / 2, at.position.set(N, 0.96, -0.44), it.add(at);
    });
    const Ct = new ye();
    Ct.position.copy(z);
    const Ft = new tt(n(new un(0.088, 8e-3, 6, 20)), o);
    Ft.rotation.y = Math.PI / 2, Ft.position.x = 0.05, Ct.add(Ft);
    const mt = new tt(n(new Zt(0.016, 0.17, 0.024)), o);
    mt.position.set(-0.075, -0.085, 0);
    const Ot = new tt(n(new Zt(0.016, 0.17, 0.024)), o);
    Ot.position.set(0.075, 0.085, 0);
    const Ut = new tt(n(new Zt(0.09, 0.022, 0.08)), r);
    Ut.position.set(-0.115, -0.17, 0);
    const Yt = new tt(n(new Zt(0.09, 0.022, 0.08)), r);
    if (Yt.position.set(0.115, 0.17, 0), Ct.add(mt, Ot, Ut, Yt), it.add(Ct), Mt) {
      const N = new tt(n(new Me(0.026, 0.022, 0.06, 10)), g);
      N.rotation.x = Math.PI / 2, N.position.set(0, 0.94, -0.49), it.add(N);
      const at = new tt(n(new Zt(0.045, 0.024, 0.018)), M);
      at.position.set(0, 0.92, 0.34), it.add(at);
    }
    return { bike: it, rearW: E, frontW: v, crankGroup: Ct, bb: z };
  }, T = new ye(), y = P(!0);
  T.add(y.bike);
  const x = n(new Li(2.8, 16, 24, 1, !0));
  x.rotateX(Math.PI / 2), x.translate(0, 0, -8);
  const R = i(new Ae({
    transparent: !0,
    depthWrite: !1,
    blending: 2,
    side: 2,
    vertexShader: (
      /* glsl */
      `
      varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main() {
        float distFade = pow(clamp(vUv.y, 0.0, 1.0), 1.8) * smoothstep(1.0, 0.85, vUv.y);
        float edgeFade = pow(abs(dot(normalize(vN), normalize(vV))), 2.2);
        gl_FragColor = vec4(vec3(1.0, 0.92, 0.78), distFade * edgeFade * 0.16);
      }
    `
    )
  })), U = new tt(x, R);
  U.position.set(0, 0.93, -0.5), U.rotation.x = -0.11, T.add(U);
  const L = new Rf("#FFE8C2", 14, 38, Math.PI * 0.24, 0.72, 1.35);
  L.position.set(0, 0.98, -0.5);
  const I = new _e();
  I.position.set(0, 0.05, -14), T.add(L, I), L.target = I;
  const V = new ye();
  V.position.set(0, 1.03, 0.26);
  const G = new tt(n(new cn(0.115, 0.14, 6, 12)), u);
  G.rotation.z = Math.PI / 2, V.add(G);
  const $ = new ye();
  $.position.set(0, 0.08, -0.02), $.rotation.x = -0.58;
  const W = new tt(n(new cn(0.148, 0.34, 8, 14)), h);
  W.position.set(0, 0.26, 0), W.scale.set(1.12, 1, 0.78), $.add(W);
  const nt = new tt(n(new cn(0.085, 0.3, 6, 12)), h);
  nt.rotation.z = Math.PI / 2, nt.position.set(0, 0.45, -0.01), $.add(nt);
  const ot = new tt(n(new cn(0.11, 0.22, 8, 14)), l);
  ot.scale.set(1.05, 1, 0.62), ot.position.set(0, 0.29, 0.14), ot.rotation.x = 0.06, $.add(ot);
  const Tt = new tt(n(new kn(0.13, 12, 10)), h);
  Tt.scale.set(1.08, 0.78, 1.15), Tt.position.set(0, 0.56, 0.02), $.add(Tt);
  const Rt = (Mt) => {
    const it = new tt(n(new cn(0.044, 0.25, 5, 10)), h);
    it.position.set(Mt * 0.2, 0.38, -0.11), it.rotation.set(0.95, 0, Mt * -0.16);
    const E = new tt(n(new cn(0.036, 0.24, 5, 10)), h);
    E.position.set(Mt * 0.25, 0.27, -0.29), E.rotation.set(1.38, 0, Mt * -0.06);
    const v = new tt(n(new kn(0.036, 8, 8)), p);
    v.position.set(Mt * 0.27, 0.22, -0.4), $.add(it, E, v);
  };
  Rt(-1), Rt(1);
  const Nt = new tt(n(new Me(0.048, 0.056, 0.1, 10)), p);
  Nt.position.set(0, 0.54, -0.02);
  const j = new tt(n(new kn(0.112, 16, 14)), p);
  j.scale.set(0.9, 1.06, 0.96), j.position.set(0, 0.65, -0.04), j.rotation.x = 0.44;
  const rt = new tt(n(new kn(0.118, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62)), f);
  rt.position.set(0, 0.67, -0.03), rt.rotation.x = 0.22, $.add(Nt, j, rt), V.add($), T.add(V);
  const At = (Mt) => {
    const it = new C(Mt * 0.115, 0.98, 0.25), E = 0.44, v = 0.43, z = new tt(n(new cn(0.062, E - 0.08, 6, 10)), u), K = new tt(n(new cn(0.048, v - 0.08, 6, 10)), u), Z = new tt(n(new Zt(0.085, 0.075, 0.21)), l);
    T.add(z, K, Z);
    const Y = (yt, ht, ut) => {
      const Et = ut.clone().sub(ht);
      yt.position.copy(ht.clone().add(ut).multiplyScalar(0.5)), yt.quaternion.setFromUnitVectors(new C(0, 1, 0), Et.normalize());
    };
    return (yt) => {
      const ht = yt + (Mt > 0 ? 0 : Math.PI), ut = new C(
        Mt * 0.12,
        y.bb.y + Math.sin(ht) * 0.17 + 0.04,
        y.bb.z + Math.cos(ht) * 0.17
      ), Et = ut.clone().sub(it), et = Math.min(E + v - 0.02, Math.max(0.18, Et.length())), gt = (E * E + et * et - v * v) / (2 * E * et), Ct = Math.acos(Math.max(-1, Math.min(1, gt))), mt = Math.atan2(-Et.z, -Et.y) + Ct * 0.92, Ot = new C(
        Mt * 0.125,
        it.y - Math.cos(mt) * E,
        it.z - Math.sin(mt) * E
      );
      Y(z, it, Ot), Y(K, Ot, ut), Z.position.set(ut.x, ut.y - 0.015, ut.z - 0.03);
    };
  }, ft = At(-1), lt = At(1);
  s.add(T);
  const Pt = P(!1).bike, ee = -7.8, Xt = 9.8;
  Pt.position.set(ee, re(ee, Xt) - 0.02, Xt), Pt.rotation.set(0.03, -0.78, 0.16), Pt.visible = !1, s.add(Pt);
  const se = [];
  for (let Mt = 0; Mt <= 32; Mt++) {
    const it = Mt / 32, E = Je(74, 12.6, it), v = it < 0.84 ? gn(E) : Je(gn(E), -5.8, Jn((it - 0.84) / 0.16));
    se.push(new C(v, re(v, E), E));
  }
  const B = new ts(se), oe = B.getLength();
  return { riderGroup: T, parkedBikeGroup: Pt, headLight: L, applyAt: (Mt, it, E) => {
    const v = Math.max(0, Math.min(Ks, Mt)), z = v / Ks, K = z < 0.78 ? z / 0.78 * 0.9 : 0.9 + Jn((z - 0.78) / 0.22) * 0.1, Z = B.getPointAt(Math.min(1, K)), Y = B.getTangentAt(Math.min(1, K)), yt = Math.atan2(-Y.x, -Y.z), ht = B.getTangentAt(Math.min(1, K + 0.02)), ut = (Math.atan2(-ht.x, -ht.z) - yt) * 18, Et = Math.max(-0.18, Math.min(0.18, -ut * 0.45));
    T.position.copy(Z), T.rotation.order = "YXZ", T.rotation.set(Math.asin(Math.max(-0.3, Math.min(0.3, Y.y))) * 0.8, yt, Et);
    const gt = -(K * oe) / m;
    y.rearW.rotation.x = gt, y.frontW.rotation.x = gt;
    const Ct = gt * 0.46;
    y.crankGroup.rotation.x = Ct, ft(Ct), lt(Ct), $.rotation.x = -0.58 + Math.sin(Ct * 2) * 0.025, V.rotation.z = Math.sin(Ct) * 0.032;
    const Ft = Jn((v - 3.6) / 4.2);
    E(0.28 + Ft * 0.72);
    const mt = (1 - Jn((v - 12) / 3)) * (Math.sin(v * 11.2) * 0.018 + Math.cos(v * 7.4) * 0.012), Ot = new C(), Ut = new C();
    let Yt = 48;
    const N = new C(Math.cos(yt), 0, -Math.sin(yt)), at = Y.clone().setY(0).normalize();
    if (v < 4) {
      const H = v / 4;
      Ot.copy(Z).addScaledVector(at, Je(-4.9, -4.3, H)).addScaledVector(N, Je(0.95, 0.72, H)), Ot.y += 1.62 + mt, Ut.copy(Z).addScaledVector(at, 6.8), Ut.y += 1.05, Yt = Je(46, 50, H), T.visible = !0, Pt.visible = !1;
    } else if (v < 8) {
      const H = Jn((v - 4) / 4);
      Ot.copy(Z).addScaledVector(at, Je(-4.3, -3.4, H)).addScaledVector(N, Je(0.72, 1.48, H)), Ot.y += Je(1.62, 1.85, H) + mt, Ut.copy(Z).addScaledVector(at, Je(6.8, 5.4, H)), Ut.y += Je(1.05, 1.2, H), Yt = Je(50, 52, H), T.visible = !0, Pt.visible = !1;
    } else if (v < 12.2) {
      const H = Jn((v - 8) / 4.2), J = new C(0.4, re(0, 14) + 3.2, 15.2), pt = Z.clone().addScaledVector(at, -3.4).addScaledVector(N, 1.48);
      pt.y += 1.85, Ot.lerpVectors(pt, J, H), Ut.set(-1.5, 1.4, -46), Yt = Je(52, 60, H), T.visible = !0, Pt.visible = !1;
    } else {
      const H = Jn((v - 12.2) / 3.8), J = new C(0.4, re(0, 14) + 3.2, 15.2), pt = re(xe.x, xe.z) + 1.72, vt = new C(xe.x, pt, xe.z), zt = new C(0, pt - 0.9, xe.z - 32);
      Ot.lerpVectors(J, vt, H), Ut.lerpVectors(new C(-1.5, 1.4, -46), zt, H), Yt = Je(60, 66, H), T.visible = H <= 0.78, Pt.visible = H > 0.78;
    }
    it.position.copy(Ot), it.lookAt(Ut), Math.abs(it.fov - Yt) > 0.05 && (it.fov = Yt, it.updateProjectionMatrix());
  }, setRideActive: (Mt) => {
    T.visible = Mt, Pt.visible = !Mt;
  }, dispose: () => {
    t.forEach((Mt) => Mt.dispose()), e.forEach((Mt) => Mt.dispose());
  } };
}
const Vo = "pixelhaus_beyond_the_iris_v1", Ne = [
  "frag-origin",
  "frag-archive",
  "frag-waterfall",
  "frag-workshop",
  "frag-astronaut"
], Xf = [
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
], Nr = Object.fromEntries(
  Xf.map((s) => [s.id, { name: s.name, clue: s.clue }])
), Hs = ["origin", "archive", "workshop", "wishing-well", "unknown"], ro = [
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
], ao = [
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
], qf = {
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
}, Yf = {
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
}, $f = [
  { label: "Craft Foundation", detail: "Custom responsive websites, typography hierarchy, and interactive UI built from scratch." },
  { label: "NovaWave", detail: "Multi-view creator rewards hub concept with leaderboards, loyalty tiers, and 10 arcade modules." },
  { label: "Kairo", detail: "Streaming & race hub concept pairing noir-emerald direction with pointer-reactive 3D UI." },
  { label: "Vexen Lowstack", detail: "Six-view creator hub uniting points wallets, store inventory, raffles, and bounties." },
  { label: "CLASHFRAME", detail: "Esports clip battle arena featuring animated 3D trophy, 12 procedural clips, and bracket engine." },
  { label: "Beyond the Iris", detail: "This hidden real-time WebGL2 & 2.5D subconscious universe living behind the homepage eye." }
], Ws = {
  "celestial-migration": "Celestial Migration",
  "meteor-shower": "Meteor Shower",
  "gravity-reversal": "Gravity Reversal",
  "the-eclipse": "The Eclipse",
  "frozen-time": "Frozen Time",
  "memory-rain": "Memory Rain",
  "sleeping-giant": "The Sleeping Giant Stirs",
  "cosmic-bloom": "Cosmic Bloom"
}, oo = {
  "celestial-migration": 16,
  "meteor-shower": 12,
  "gravity-reversal": 9,
  "the-eclipse": 14,
  "frozen-time": 8,
  "memory-rain": 12,
  "sleeping-giant": 11,
  "cosmic-bloom": 10
}, jf = Object.keys(Ws);
class Kf {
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
    this.activeId = t, this.elapsed = 0, this.lastId = t, this.cooldown = 36 + Math.random() * 24, this.onAnnounce?.(t, Ws[t]);
  }
  tick(t) {
    if (this.reducedMotion && !this.activeId)
      return { id: null, progress: 0, label: "" };
    if (this.activeId) {
      const e = oo[this.activeId];
      return this.elapsed += t, this.elapsed >= e ? (this.activeId = null, this.elapsed = 0, { id: null, progress: 0, label: "" }) : {
        id: this.activeId,
        progress: Math.max(0, Math.min(1, this.elapsed / e)),
        label: Ws[this.activeId]
      };
    }
    if (this.cooldown -= t, this.cooldown <= 0 && !this.reducedMotion) {
      const e = jf.filter((i) => i !== this.lastId), n = e[Math.floor(Math.random() * e.length)];
      this.trigger(n);
    }
    return { id: null, progress: 0, label: "" };
  }
  getCurrent() {
    return this.activeId ? {
      id: this.activeId,
      progress: Math.max(0, Math.min(1, this.elapsed / oo[this.activeId])),
      label: Ws[this.activeId]
    } : { id: null, progress: 0, label: "" };
  }
}
function Zf(s, t, e = !0) {
  const n = new ye(), i = new Ie({ color: "#0A1A22" }), r = new Ie({
    map: s,
    color: "#FFE6A3",
    side: 2,
    transparent: !0,
    opacity: 0.96,
    depthWrite: !1,
    blending: 2
  }), a = new $s({
    map: t,
    color: "#FFE6A3",
    transparent: !0,
    opacity: 0.45,
    depthWrite: !1,
    blending: 2
  }), o = new cn(0.018, 0.14, 4, 6);
  o.rotateX(Math.PI / 2);
  const c = new tt(o, i), l = new Qe(0.32, 0.34);
  l.translate(0.16, 0, 0);
  const h = new tt(l, r), u = new tt(l, r);
  u.scale.x = -1;
  const p = new zr(a);
  p.scale.set(0.95, 0.95, 1);
  const f = new rs("#FFE6A3", 0.9, 6.5, 1.8);
  n.add(c, u, h, p, f), n.position.set(0.6, 2.3, 12.2), n.visible = e;
  const g = 36, M = new Float32Array(g * 3);
  for (let lt = 0; lt < g; lt++)
    M[lt * 3] = 0.6, M[lt * 3 + 1] = 2.3, M[lt * 3 + 2] = 12.2;
  const m = new ve();
  m.setAttribute("position", new be(M, 3));
  const d = new ss({
    size: 0.14,
    map: t,
    color: "#FFE6A3",
    transparent: !0,
    opacity: 0.62,
    depthWrite: !1,
    blending: 2
  }), S = new Qi(m, d);
  S.visible = e;
  let w = e, _ = "Guiding", D = !1, A = 0, P = 0, T = 0, y = 0;
  const x = new kt("#FFE6A3"), R = new kt("#FFE6A3"), U = new C(0.6, 2.3, 12.2);
  let I = null, V = null;
  const G = new C(), $ = new C(), W = new C(), nt = new C();
  return {
    group: n,
    trailPoints: S,
    getState: () => _,
    setEnabled: (lt) => {
      w = lt, n.visible = lt, S.visible = lt;
    },
    setParallelMode: (lt) => {
      D = lt, lt ? (x.set("#FF4563"), r.blending = 1, r.opacity = 0.88, i.color.set("#050206")) : (r.blending = 2, r.opacity = 0.96, i.color.set("#0A1A22"));
    },
    setIslandColor: (lt) => {
      D || x.set(lt);
    },
    summon: (lt, Bt) => {
      w && (_ = "Returning", T = 2.6, I = null, W.set(-Math.sin(Bt), 0, -Math.cos(Bt)), U.copy(lt).addScaledVector(W, 3.2), U.y += 2.05);
    },
    guideTo: (lt) => {
      I = lt ? lt.clone() : null, I && (_ = "Discovering", T = 7);
    },
    flyToEye: (lt) => {
      V = lt.clone(), _ = "Returning", T = 6;
    },
    update: (lt, Bt, Pt, ee, Xt, se, B) => {
      if (!w) return;
      const oe = Math.min(Bt, 0.05);
      if (T = Math.max(0, T - oe), y = Math.max(0, y - oe), R.lerp(x, Math.min(1, oe * 2.2)), r.color.copy(R), a.color.copy(R), d.color.copy(R), f.color.copy(R), W.set(-Math.sin(ee), 0, -Math.cos(ee)), nt.set(Math.cos(ee), 0, -Math.sin(ee)), V)
        _ = "Returning", $.copy(V);
      else if (I)
        n.position.distanceTo(Pt) > 14 ? (_ = "Waiting", $.copy(n.position).setY(n.position.y + Math.sin(lt * 1.4) * 0.12)) : (_ = n.position.distanceTo(I) < 1.6 ? "Landing" : "Discovering", $.copy(I).setY(I.y + (_ === "Landing" ? 0.45 : 0.9 + Math.sin(lt * 2.2) * 0.35))), _ === "Landing" && T <= 0 && (I = null);
      else if (se > 4.2 && Xt < 0.35) {
        _ = "Playing";
        const v = lt * 0.72;
        $.copy(Pt).addScaledVector(W, 3.1 + Math.sin(v) * 0.9).addScaledVector(nt, Math.cos(v) * 1.9), $.y = Pt.y + 1.95 + Math.sin(lt * 1.8) * 0.38;
      } else Xt > 1.2 ? (_ = "Following", $.copy(Pt).addScaledVector(W, 3.4).addScaledVector(nt, 1.45 + Math.sin(lt * 0.9) * 0.35), $.y = Pt.y + 2 + Math.sin(lt * 2.4) * 0.25) : _ === "Returning" && T > 0 ? ($.copy(U), n.position.distanceTo(U) < 1 && y <= 0 && (B?.(), y = 8, _ = "Idle")) : (_ = lt < 11 ? "Guiding" : "Idle", $.copy(Pt).addScaledVector(W, 3.8 + Math.sin(lt * 0.5) * 0.6).addScaledVector(nt, 1.25 + Math.sin(lt * 0.85) * 0.65), $.y = Pt.y + 2 + Math.sin(lt * 1.9) * 0.3);
      const qt = n.position.distanceTo(Pt);
      !V && qt < 2.2 && qt > 0.01 && $.addScaledVector(W, 1.6);
      const Wt = $.sub(n.position), It = V ? 18 : _ === "Following" ? 9.5 : _ === "Landing" ? 4.2 : 6.4;
      if (G.addScaledVector(Wt, Math.min(It, Wt.length() * 2.8) * oe), G.multiplyScalar(Math.pow(0.18, oe)), n.position.addScaledVector(G, oe), G.lengthSq() > 0.04) {
        const v = Math.atan2(G.x, G.z);
        n.rotation.y += (v - n.rotation.y) * Math.min(1, oe * 5);
      }
      const Mt = _ === "Landing" ? 4.2 : _ === "Playing" ? 18.5 : 14.5, it = _ === "Landing" ? 0.35 : 0.92, E = Math.sin(lt * Mt) * it;
      if (u.rotation.y = -E, h.rotation.y = E, p.material.opacity = _ === "Discovering" ? 0.62 : 0.4, P += oe, P >= 0.055) {
        P = 0;
        const v = m.attributes.position;
        v.setXYZ(A, n.position.x, n.position.y, n.position.z), v.needsUpdate = !0, A = (A + 1) % g;
      }
    },
    dispose: () => {
      o.dispose(), l.dispose(), m.dispose(), i.dispose(), r.dispose(), a.dispose(), d.dispose();
    }
  };
}
const Ji = 1.72, Jf = 0.48;
class Qf {
  islands = [];
  slabs = [];
  colliders = [];
  terrainHeightFn;
  terrainSlopeFn;
  waterLevel = -2.2;
  bounds = { minX: -88, maxX: 88, minZ: -112, maxZ: 78 };
  getIslandSurfaceY(t, e, n) {
    const i = e - t.x, r = n - t.z, a = Math.hypot(i, r);
    if (a > t.radius + 0.35) return null;
    const o = Math.min(1, a / t.radius), c = Math.cos(o * Math.PI * 0.5) * 0.35, l = t.heightOffset ? t.heightOffset(i, r, o) : 0;
    return t.y + c + l;
  }
  getSlabSurfaceY(t, e, n) {
    if (!t.active) return null;
    const i = e - t.cx, r = n - t.cz, a = Math.cos(-t.yaw), o = Math.sin(-t.yaw), c = i * a - r * o, l = i * o + r * a;
    if (Math.abs(c) > t.halfW + 0.32 || Math.abs(l) > t.halfL + 0.32) return null;
    const h = Math.max(0, Math.min(1, (t.halfL - l) / (t.halfL * 2)));
    return t.yStart + (t.yEnd - t.yStart) * h;
  }
  getGroundHeightAt(t, e, n) {
    if (this.terrainHeightFn)
      return Math.max(this.waterLevel - 0.14, this.terrainHeightFn(t, e));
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
    const r = Math.min(n, 0.05), c = e.sprint ? 10.6 : 6.2, l = Math.sin(t.yaw), h = Math.cos(t.yaw), u = -l, p = -h, f = h, g = -l;
    let M = u * e.forward + f * e.right, m = p * e.forward + g * e.right;
    const d = Math.hypot(M, m);
    d > 1 && (M /= d, m /= d);
    const S = t.grounded ? 13.5 : 5.2, w = t.grounded ? 10.2 : 1.6;
    d > 0.01 ? (t.vx += (M * c - t.vx) * Math.min(1, S * r), t.vz += (m * c - t.vz) * Math.min(1, S * r)) : (t.vx -= t.vx * Math.min(1, w * r), t.vz -= t.vz * Math.min(1, w * r), Math.abs(t.vx) < 0.02 && (t.vx = 0), Math.abs(t.vz) < 0.02 && (t.vz = 0)), e.jumpPressed ? t.jumpBufferTimer = 0.14 : t.jumpBufferTimer = Math.max(0, t.jumpBufferTimer - r), t.grounded ? t.coyoteTimer = 0.15 : t.coyoteTimer = Math.max(0, t.coyoteTimer - r), t.jumpBufferTimer > 0 && t.coyoteTimer > 0 && (t.vy = 7.4, t.grounded = !1, t.coyoteTimer = 0, t.jumpBufferTimer = 0);
    const _ = t.vy > 0 ? 11.2 : 10;
    t.vy = Math.max(-24, t.vy - _ * r);
    let D = t.x + t.vx * r, A = t.z + t.vz * r, P = t.y + t.vy * r;
    this.terrainHeightFn && (D = Math.max(this.bounds.minX, Math.min(this.bounds.maxX, D)), A = Math.max(this.bounds.minZ, Math.min(this.bounds.maxZ, A)), this.terrainSlopeFn && this.terrainSlopeFn(D, A) > 1.32 && this.terrainHeightFn(D, A) > t.y + 0.15 && (D = t.x, A = t.z, t.vx *= 0.25, t.vz *= 0.25));
    for (const y of this.colliders) {
      if (P + Ji < y.minY || P > y.maxY) continue;
      const x = D - y.x, R = A - y.z, U = Math.hypot(x, R), L = y.radius + Jf;
      if (U < L)
        if (U > 1e-4) {
          const I = x / U, V = R / U;
          D = y.x + I * L, A = y.z + V * L;
        } else
          D = y.x + L;
    }
    const T = this.getGroundHeightAt(D, A, t.y);
    T !== null && P <= T + 0.08 && t.vy <= 0.1 ? (P = T, t.vy = 0, t.grounded = !0) : T !== null && t.grounded && P - T < 0.65 && t.vy <= 0 ? (P = T, t.vy = 0) : t.grounded = !1, t.x = D, t.y = P, t.z = A, t.movingSpeed = Math.hypot(t.vx, t.vz), t.grounded && t.movingSpeed > 0.5 && (t.bobPhase += r * (e.sprint ? 11.5 : 7.8)), t.y < -14 && !t.respawning && (t.respawning = !0, i());
  }
}
function tp(s, t = "./") {
  const e = s.id === "novawave" || s.id === "kairo" || s.id === "lowstack" || s.id === "clashframe" ? s.id : "novawave", n = qf[e], i = new Ro();
  i.background = new kt(n.bg), i.fog = new ni(n.fog, 0.018);
  const r = [], a = [], o = [], c = (R) => (r.push(R), R), l = (R) => (a.push(R), R);
  i.add(new Oo(n.secondary, n.bg, 1.35));
  const h = new Hr("#F4F8FF", 1.8);
  h.position.set(12, 22, 16), i.add(h);
  const u = new rs(n.primary, 4.5, 42, 1.3);
  u.position.set(-10, 6, -8);
  const p = new rs(n.secondary, 4.2, 42, 1.3);
  p.position.set(10, 6, -8), i.add(u, p);
  const f = new tt(
    c(new Kr(48, 64)),
    l(new le({ color: "#0B121D", roughness: 0.24, metalness: 0.65 }))
  );
  f.rotation.x = -Math.PI / 2, i.add(f);
  const g = new tt(
    c(new un(9.6, 0.08, 12, 72)),
    l(new Ie({ color: n.primary }))
  );
  g.rotation.x = Math.PI / 2, g.position.y = 0.05, i.add(g);
  const M = new tt(
    c(new Zt(8.6, 5.2, 0.22)),
    l(new le({ color: "#141B26", roughness: 0.28, metalness: 0.85 }))
  );
  M.position.set(0, 4.4, -10.5), i.add(M);
  const m = new tt(
    c(new Zt(8.9, 5.5, 0.14)),
    l(new Ie({ color: n.primary, transparent: !0, opacity: 0.65 }))
  );
  m.position.set(0, 4.4, -10.65), i.add(m);
  const d = l(new Ie({ color: "#121826" })), S = s.desktopWebp || s.desktopFallback;
  S && new Bo().load(
    S.startsWith("http") ? S : `${t}${S}`,
    (R) => {
      R.colorSpace = Be, d.map = R, d.color.set("#FFFFFF"), d.needsUpdate = !0, o.push(R);
    },
    void 0,
    () => {
    }
  );
  const w = new tt(c(new Qe(8.2, 4.8)), d);
  w.position.set(0, 4.4, -10.36), i.add(w);
  const _ = [];
  if (e === "novawave") {
    const R = l(new le({ color: "#0A1A36", emissive: "#103B8A", emissiveIntensity: 0.42, roughness: 0.3, metalness: 0.7 }));
    for (let U = 0; U < 18; U++) {
      const L = U / 18 * Math.PI * 2, I = 16 + U % 3 * 6, V = 5 + U % 5 * 4.2, G = new tt(c(new Zt(1.9, V, 1.9)), R);
      G.position.set(Math.cos(L) * I, V * 0.5, Math.sin(L) * I - 6), i.add(G);
    }
    for (let U = 0; U < 6; U++) {
      const L = U < 3 ? -1 : 1, I = U % 3, V = new tt(
        c(new ii(0.55, 0)),
        l(new le({ color: "#60A5FA", emissive: "#2077F8", emissiveIntensity: 0.85, roughness: 0.2 }))
      );
      V.position.set(L * (6.2 + I * 1.4), 2.1 + I * 1.35, -7.8 - I * 0.6), i.add(V), _.push(V);
    }
  } else if (e === "kairo") {
    const R = l(new le({ color: "#EDCF77", emissive: "#624E1E", emissiveIntensity: 0.28, roughness: 0.24, metalness: 0.92 })), U = l(new le({ color: "#082E24", emissive: "#0F6248", emissiveIntensity: 0.36, roughness: 0.38 }));
    for (let L = -2; L <= 2; L++) {
      const I = new tt(c(new un(6.8, 0.28, 12, 48, Math.PI)), R);
      I.position.set(L * 4.5, 0, -14 - Math.abs(L) * 2.5), i.add(I);
    }
    [-5.5, 5.5].forEach((L) => {
      const I = new tt(c(new Me(0.9, 1.2, 2.6, 8)), U);
      I.position.set(L, 1.3, -7.2);
      const V = new tt(c(new Me(0.85, 0.3, 1.4, 16)), R);
      V.position.set(L, 3.6, -7.2), i.add(I, V), _.push(V);
    });
  } else if (e === "lowstack") {
    const R = l(new Mf({ color: "#C4B5FD", emissive: "#7C3AED", emissiveIntensity: 0.65, roughness: 0.14, clearcoat: 1 }));
    for (let L = 0; L < 14; L++) {
      const I = L / 14 * Math.PI * 2, V = 12 + L % 3 * 4, G = 2.6 + L % 4 * 1.4, $ = new tt(c(new ii(0.85, 0)), R);
      $.scale.set(0.65, G * 0.55, 0.65), $.position.set(Math.cos(I) * V, 1.8 + L % 3 * 1.6, Math.sin(I) * V - 8), i.add($), _.push($);
    }
    const U = new tt(c(new un(6.2, 0.08, 10, 64)), l(new Ie({ color: "#EC4899" })));
    U.position.set(0, 4.4, -10.5), i.add(U), _.push(U);
  } else {
    const R = l(new Ie({ color: "#FF5722" })), U = l(new Ie({ color: "#00D9FF" })), L = l(new le({ color: "#FFD466", emissive: "#6E4C14", emissiveIntensity: 0.35, roughness: 0.2, metalness: 0.94 }));
    [-1, 1].forEach((Rt) => {
      const Nt = new tt(
        c(new Li(2.6, 20, 24, 1, !0)),
        l(new Ie({ color: Rt < 0 ? "#FF5722" : "#00D9FF", transparent: !0, opacity: 0.08, side: 2, depthWrite: !1, blending: 2 }))
      );
      Nt.position.set(Rt * 10.5, 10, -10), Nt.rotation.z = Rt * 0.28, i.add(Nt);
      const j = new tt(c(new Zt(0.32, 9, 0.32)), Rt < 0 ? R : U);
      j.position.set(Rt * 7.8, 4.5, -10.6), i.add(j);
    });
    const I = new ye();
    I.position.set(0, 0.05, -5.2);
    const V = new tt(c(new Me(0.95, 1.15, 0.35, 16)), l(new le({ color: "#14171D", roughness: 0.3, metalness: 0.85 })));
    V.position.y = 0.18;
    const G = new tt(c(new Me(0.24, 0.42, 0.72, 16)), L);
    G.position.y = 0.7;
    const $ = new tt(c(new Me(0.84, 0.3, 0.92, 24)), L);
    $.position.y = 1.45;
    const W = new tt(c(new un(0.84, 0.07, 10, 32)), L);
    W.rotation.x = Math.PI / 2, W.position.y = 1.91;
    const nt = new tt(c(new un(0.42, 0.06, 8, 24, Math.PI * 1.15)), L);
    nt.position.set(-0.78, 1.5, 0), nt.rotation.z = Math.PI * 0.44;
    const ot = nt.clone();
    ot.position.x = 0.78, ot.rotation.z = -Math.PI * 0.44;
    const Tt = new tt(c(new ii(0.32, 0)), l(new Ie({ color: "#FFE6A3" })));
    Tt.position.y = 2.15, I.add(V, G, $, W, nt, ot, Tt), i.add(I), _.push(I);
  }
  const D = 180, A = new Float32Array(D * 3);
  for (let R = 0; R < D; R++) {
    const U = Math.random() * Math.PI * 2, L = 4 + Math.random() * 24;
    A[R * 3] = Math.cos(U) * L, A[R * 3 + 1] = 0.5 + Math.random() * 12, A[R * 3 + 2] = Math.sin(U) * L - 8;
  }
  const P = c(new ve());
  P.setAttribute("position", new be(A, 3));
  const T = new Qi(P, l(new ss({ color: n.secondary, size: 0.16, transparent: !0, opacity: 0.72, depthWrite: !1, blending: 2 })));
  return i.add(T), { scene: i, themeId: e, update: (R) => {
    T.rotation.y = R * 0.04, _.forEach((U, L) => {
      U.rotation.y = R * (0.45 + L % 3 * 0.2), e !== "kairo" && U.position.y > 0.5 && (U.position.y += Math.sin(R * 1.4 + L) * 25e-4);
    }), g.scale.setScalar(1 + Math.sin(R * 1.2) * 0.015);
  }, dispose: () => {
    r.forEach((R) => R.dispose()), a.forEach((R) => R.dispose()), o.forEach((R) => R.dispose());
  } };
}
function ep() {
  if (typeof window > "u") return "medium";
  const s = window.matchMedia?.("(pointer: coarse)").matches ?? !1, t = navigator.deviceMemory ?? 8, e = navigator.hardwareConcurrency ?? 4;
  return s || t <= 4 || e <= 4 ? "medium" : "high";
}
function np() {
  return `#${1e4 + Math.floor(Math.random() * 89999)}`;
}
function ip() {
  const s = {
    travellerId: np(),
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
    quality: ep(),
    muted: !1,
    wishesSent: 0,
    lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  try {
    const t = window.localStorage.getItem(Vo);
    if (!t)
      return Xe(s), s;
    const e = JSON.parse(t), n = Array.isArray(e.fragments) ? Array.from(new Set(e.fragments.filter((c) => Ne.includes(c)))) : [], i = e.quality === "low" || e.quality === "medium" || e.quality === "high" ? e.quality : s.quality, r = e.atmosphere === "midnight" || e.atmosphere === "morning" || e.atmosphere === "afternoon" || e.atmosphere === "evening" || e.atmosphere === "3am" ? e.atmosphere : "midnight", a = Array.isArray(e.achievements) ? Array.from(/* @__PURE__ */ new Set([...e.achievements, "first-awakening"])) : ["first-awakening"], o = {
      travellerId: typeof e.travellerId == "string" && e.travellerId ? e.travellerId : s.travellerId,
      visits: typeof e.visits == "number" && e.visits >= 0 ? e.visits + 1 : 1,
      fragments: n,
      discoveredIslands: Array.isArray(e.discoveredIslands) && e.discoveredIslands.length ? Array.from(/* @__PURE__ */ new Set(["origin", ...e.discoveredIslands])) : ["origin"],
      memories: Array.isArray(e.memories) ? Array.from(new Set(e.memories)) : [],
      achievements: a,
      realityShifts: typeof e.realityShifts == "number" && e.realityShifts >= 0 ? e.realityShifts : 0,
      echoCrystals: Array.isArray(e.echoCrystals) ? Array.from(new Set(e.echoCrystals)) : [],
      secretUnlocked: !!(e.secretUnlocked || n.length >= Ne.length),
      secretSeen: !!e.secretSeen,
      lucidUnlocked: !!(e.lucidUnlocked || n.length >= Ne.length),
      infiniteLoopSeen: !!e.infiniteLoopSeen,
      lumiEnabled: typeof e.lumiEnabled == "boolean" ? e.lumiEnabled : !0,
      atmosphere: r,
      atmosphereAuto: !!e.atmosphereAuto,
      quality: i,
      muted: !!e.muted,
      wishesSent: typeof e.wishesSent == "number" && e.wishesSent >= 0 ? e.wishesSent : 0,
      lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    return Xe(o), o;
  } catch {
    return s;
  }
}
function Xe(s) {
  try {
    s.lastPlayedAt = (/* @__PURE__ */ new Date()).toISOString(), window.localStorage.setItem(Vo, JSON.stringify(s));
  } catch {
  }
}
class sp extends Af {
  constructor(t) {
    super(t), this.type = 1016;
  }
  // adapted from http://www.graphics.cornell.edu/~bjw/rgbe.html
  parse(t) {
    const a = function(T, y) {
      switch (T) {
        case 1:
          throw new Error("THREE.RGBELoader: Read Error: " + (y || ""));
        case 2:
          throw new Error("THREE.RGBELoader: Write Error: " + (y || ""));
        case 3:
          throw new Error("THREE.RGBELoader: Bad File Format: " + (y || ""));
        default:
        case 4:
          throw new Error("THREE.RGBELoader: Memory Error: " + (y || ""));
      }
    }, u = function(T, y, x) {
      y = y || 1024;
      let U = T.pos, L = -1, I = 0, V = "", G = String.fromCharCode.apply(null, new Uint16Array(T.subarray(U, U + 128)));
      for (; 0 > (L = G.indexOf(`
`)) && I < y && U < T.byteLength; )
        V += G, I += G.length, U += 128, G += String.fromCharCode.apply(null, new Uint16Array(T.subarray(U, U + 128)));
      return -1 < L ? (T.pos += I + L + 1, V + G.slice(0, L)) : !1;
    }, p = function(T) {
      const y = /^#\?(\S+)/, x = /^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/, R = /^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/, U = /^\s*FORMAT=(\S+)\s*$/, L = /^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/, I = {
        valid: 0,
        /* indicate which fields are valid */
        string: "",
        /* the actual header string */
        comments: "",
        /* comments found in header */
        programtype: "RGBE",
        /* listed at beginning of file to identify it after "#?". defaults to "RGBE" */
        format: "",
        /* RGBE format, default 32-bit_rle_rgbe */
        gamma: 1,
        /* image has already been gamma corrected with given gamma. defaults to 1.0 (no correction) */
        exposure: 1,
        /* a value of 1.0 in an image corresponds to <exposure> watts/steradian/m^2. defaults to 1.0 */
        width: 0,
        height: 0
        /* image dimensions, width/height */
      };
      let V, G;
      for ((T.pos >= T.byteLength || !(V = u(T))) && a(1, "no header found"), (G = V.match(y)) || a(3, "bad initial token"), I.valid |= 1, I.programtype = G[1], I.string += V + `
`; V = u(T), V !== !1; ) {
        if (I.string += V + `
`, V.charAt(0) === "#") {
          I.comments += V + `
`;
          continue;
        }
        if ((G = V.match(x)) && (I.gamma = parseFloat(G[1])), (G = V.match(R)) && (I.exposure = parseFloat(G[1])), (G = V.match(U)) && (I.valid |= 2, I.format = G[1]), (G = V.match(L)) && (I.valid |= 4, I.height = parseInt(G[1], 10), I.width = parseInt(G[2], 10)), I.valid & 2 && I.valid & 4) break;
      }
      return I.valid & 2 || a(3, "missing format specifier"), I.valid & 4 || a(3, "missing image size specifier"), I;
    }, f = function(T, y, x) {
      const R = y;
      if (
        // run length encoding is not allowed so read flat
        R < 8 || R > 32767 || // this file is not run length encoded
        T[0] !== 2 || T[1] !== 2 || T[2] & 128
      )
        return new Uint8Array(T);
      R !== (T[2] << 8 | T[3]) && a(3, "wrong scanline width");
      const U = new Uint8Array(4 * y * x);
      U.length || a(4, "unable to allocate buffer space");
      let L = 0, I = 0;
      const V = 4 * R, G = new Uint8Array(4), $ = new Uint8Array(V);
      let W = x;
      for (; W > 0 && I < T.byteLength; ) {
        I + 4 > T.byteLength && a(1), G[0] = T[I++], G[1] = T[I++], G[2] = T[I++], G[3] = T[I++], (G[0] != 2 || G[1] != 2 || (G[2] << 8 | G[3]) != R) && a(3, "bad rgbe scanline format");
        let nt = 0, ot;
        for (; nt < V && I < T.byteLength; ) {
          ot = T[I++];
          const Rt = ot > 128;
          if (Rt && (ot -= 128), (ot === 0 || nt + ot > V) && a(3, "bad scanline data"), Rt) {
            const Nt = T[I++];
            for (let j = 0; j < ot; j++)
              $[nt++] = Nt;
          } else
            $.set(T.subarray(I, I + ot), nt), nt += ot, I += ot;
        }
        const Tt = R;
        for (let Rt = 0; Rt < Tt; Rt++) {
          let Nt = 0;
          U[L] = $[Rt + Nt], Nt += R, U[L + 1] = $[Rt + Nt], Nt += R, U[L + 2] = $[Rt + Nt], Nt += R, U[L + 3] = $[Rt + Nt], L += 4;
        }
        W--;
      }
      return U;
    }, g = function(T, y, x, R) {
      const U = T[y + 3], L = Math.pow(2, U - 128) / 255;
      x[R + 0] = T[y + 0] * L, x[R + 1] = T[y + 1] * L, x[R + 2] = T[y + 2] * L, x[R + 3] = 1;
    }, M = function(T, y, x, R) {
      const U = T[y + 3], L = Math.pow(2, U - 128) / 255;
      x[R + 0] = _s.toHalfFloat(Math.min(T[y + 0] * L, 65504)), x[R + 1] = _s.toHalfFloat(Math.min(T[y + 1] * L, 65504)), x[R + 2] = _s.toHalfFloat(Math.min(T[y + 2] * L, 65504)), x[R + 3] = _s.toHalfFloat(1);
    }, m = new Uint8Array(t);
    m.pos = 0;
    const d = p(m), S = d.width, w = d.height, _ = f(m.subarray(m.pos), S, w);
    let D, A, P;
    switch (this.type) {
      case 1015:
        P = _.length / 4;
        const T = new Float32Array(P * 4);
        for (let x = 0; x < P; x++)
          g(_, x * 4, T, x * 4);
        D = T, A = 1015;
        break;
      case 1016:
        P = _.length / 4;
        const y = new Uint16Array(P * 4);
        for (let x = 0; x < P; x++)
          M(_, x * 4, y, x * 4);
        D = y, A = 1016;
        break;
      default:
        throw new Error("THREE.RGBELoader: Unsupported type: " + this.type);
    }
    return {
      width: S,
      height: w,
      data: D,
      header: d.string,
      gamma: d.gamma,
      exposure: d.exposure,
      type: A
    };
  }
  setDataType(t) {
    return this.type = t, this;
  }
  load(t, e, n, i) {
    function r(a, o) {
      switch (a.type) {
        case 1015:
        case 1016:
          a.colorSpace = si, a.minFilter = 1006, a.magFilter = 1006, a.generateMipmaps = !1, a.flipY = !0;
          break;
      }
      e && e(a, o);
    }
    return super.load(t, r, n, i);
  }
}
const rp = {
  origin: { id: "origin", label: "The Origin", subtitle: "Ancient Oak & Ridge Overlook", x: 0, z: 14, radius: 18, color: "#DCE7ED" },
  archive: { id: "archive", label: "The Archive", subtitle: "Cliff Observatory & Portals", x: -34, z: -26, radius: 14, color: "#78DCE8" },
  workshop: { id: "workshop", label: "The Workshop", subtitle: "River Timber Cabin", x: 26, z: -22, radius: 14, color: "#E8BC79" },
  well: { id: "wishing-well", label: "The Wishing Well", subtitle: "Moonlit Lake Pier", x: -8, z: -56, radius: 12, color: "#DCE7ED" },
  unknown: { id: "unknown", label: "The Unknown", subtitle: "Misty Basalt Peak", x: 14, z: -94, radius: 16, color: "#647986" }
}, Ho = [
  { id: "frag-origin", name: "Fragment I — Root", clue: "Beneath the ancient oak roots on the left overlook ridge.", x: -8.2, z: 9.6 },
  { id: "frag-archive", name: "Fragment II — Arch", clue: "Inside the stone observatory overlooking the waterfall.", x: -30, z: -23 },
  { id: "frag-waterfall", name: "Fragment III — Mist", clue: "Along the wet rocks beside the Archive cascade.", x: -21.5, z: -31.5 },
  { id: "frag-workshop", name: "Fragment IV — Craft", clue: "On the porch steps of the timber Workshop cabin.", x: 22.8, z: -18.5 },
  { id: "frag-astronaut", name: "Fragment V — Echo", clue: "At the edge of the Wishing Well wooden pier.", x: -5.2, z: -48 }
];
function lo(s, t) {
  const e = document.createElement("canvas");
  e.width = e.height = 128;
  const n = e.getContext("2d"), i = n.createRadialGradient(64, 64, 1, 64, 64, 64);
  i.addColorStop(0, s), i.addColorStop(0.28, s + "88"), i.addColorStop(0.6, t), i.addColorStop(1, "rgba(0,0,0,0)"), n.fillStyle = i, n.fillRect(0, 0, 128, 128);
  const r = new Ni(e);
  return r.needsUpdate = !0, r;
}
function ap() {
  const s = document.createElement("canvas");
  s.width = 256, s.height = 256;
  const t = s.getContext("2d");
  t.clearRect(0, 0, 256, 256), t.strokeStyle = "#1E1A16", t.lineWidth = 5, t.beginPath(), t.moveTo(128, 246), t.quadraticCurveTo(124, 130, 128, 16), t.stroke();
  for (let n = 0; n < 46; n++) {
    const i = n / 45, r = 238 - i * 212, a = (1 - i * 0.62) * 112, o = n % 2 === 0 ? -1 : 1;
    t.strokeStyle = "#1C1A16", t.lineWidth = 2.6, t.beginPath(), t.moveTo(128, r), t.lineTo(128 + o * a, r - 10 - Math.random() * 14), t.stroke();
    for (let c = 0; c < 24; c++) {
      const l = c / 23, h = 128 + o * a * l, u = r - 10 * l + (Math.random() - 0.5) * 7, p = 12 + Math.random() * 18, f = o * (0.15 + Math.random() * 1.25) - Math.PI * 0.5, g = ["#0A1511", "#0E1C16", "#13241C", "#182D23", "#0D1914"];
      t.strokeStyle = g[(n + c) % g.length], t.lineWidth = 3.2, t.beginPath(), t.moveTo(h, u), t.lineTo(h + Math.cos(f) * p, u + Math.sin(f) * p), t.stroke();
    }
  }
  const e = new Ni(s);
  return e.colorSpace = Be, e.needsUpdate = !0, e;
}
function op() {
  const s = document.createElement("canvas");
  s.width = 256, s.height = 256;
  const t = s.getContext("2d");
  t.clearRect(0, 0, 256, 256), t.strokeStyle = "#1E1A16", t.lineWidth = 2.6;
  for (let n = 0; n < 7; n++) {
    const i = n / 7 * Math.PI * 2;
    t.beginPath(), t.moveTo(128, 128), t.lineTo(128 + Math.cos(i) * 86, 128 + Math.sin(i) * 86), t.stroke();
  }
  for (let n = 0; n < 92; n++) {
    const i = Math.random() * Math.PI * 2, r = Math.pow(Math.random(), 0.62) * 102, a = 128 + Math.cos(i) * r, o = 128 + Math.sin(i) * r, c = 10 + Math.random() * 16, l = ["#0B1812", "#112119", "#16291F", "#1C3226", "#0E1C15"];
    t.fillStyle = l[n % l.length], t.save(), t.translate(a, o), t.rotate(Math.random() * Math.PI * 2), t.beginPath(), t.ellipse(0, 0, c, c * 0.54, 0, 0, Math.PI * 2), t.fill(), t.restore();
  }
  const e = new Ni(s);
  return e.colorSpace = Be, e.needsUpdate = !0, e;
}
function lp() {
  const s = [], t = [], e = [0, Math.PI * 2 / 3, Math.PI * 4 / 3];
  for (let i = 0; i < e.length; i++) {
    const r = e[i], a = Math.cos(r), o = Math.sin(r), c = 0.055 + i * 0.018, l = 0.28 + i % 2 * 0.09, h = 0.028, u = -o * h, p = a * h;
    s.push(
      u,
      0,
      p,
      -u,
      0,
      -p,
      a * c,
      l,
      o * c
    ), t.push(0, 0, 1, 0, 0.5, 1);
  }
  const n = new ve();
  return n.setAttribute("position", new te(s, 3)), n.setAttribute("uv", new te(t, 2)), n.computeVertexNormals(), n;
}
function Br(s, t, e, n, i = 8) {
  const r = new Jr(s, t, 1, i, !1), a = r.attributes.position, o = new C(), c = new C();
  for (let l = 0; l <= t; l++) {
    const h = l / t, u = e + (n - e) * Math.pow(h, 0.78) + (h < 0.14 ? (1 - h / 0.14) * e * 0.42 : 0);
    s.getPointAt(h, o);
    for (let p = 0; p <= i; p++) {
      const f = l * (i + 1) + p;
      c.fromBufferAttribute(a, f).sub(o).normalize().multiplyScalar(u).add(o), a.setXYZ(f, c.x, c.y, c.z);
    }
  }
  return r.computeVertexNormals(), r;
}
function cp(s, t, e, n = "./") {
  const i = new ye(), r = [], a = [], o = [], c = [], l = (F) => (a.push(F), F), h = (F) => (o.push(F), F), u = (F) => (c.push(F), F), p = new Bo(), f = (F, Q = 8, dt = 8) => {
    const St = (Ht, ge) => {
      const Dn = u(p.load(`${n}assets/beyond-the-iris/cc0/${F}_${Ht}.jpg`));
      return Dn.wrapS = Dn.wrapT = 1e3, Dn.repeat.set(Q, dt), Dn.anisotropy = Math.min(8, s.capabilities.getMaxAnisotropy()), ge && (Dn.colorSpace = Be), Dn;
    };
    return { map: St("albedo", !0), normalMap: St("normal", !1), roughnessMap: St("rough", !1) };
  }, g = f("forest_floor", 20, 20), M = f("brown_mud_leaves_01", 12, 12), m = f("dark_rock", 6, 6), d = f("bark_brown_01", 2, 4), S = f("japanese_stone_wall", 3, 2);
  let w = null;
  new sp().load(`${n}assets/beyond-the-iris/cc0/night_sky.hdr`, (F) => {
    F.mapping = 303;
    const Q = new Or(s);
    w = Q.fromEquirectangular(F), t.environment = w.texture, t.environmentIntensity = 0.28, F.dispose(), Q.dispose();
  }, void 0, () => {
  });
  const _ = u(ap()), D = u(op()), A = u(lo("#C8D8E2", "rgba(72,96,112,0)")), P = u(lo("#F4F1DD", "rgba(232,188,121,0)")), T = new C(-0.18, 0.34, -0.92).normalize(), y = h(new Ae({
    side: 1,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: T },
      uParallel: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      varying vec3 vDir;
      void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime, uParallel; uniform vec3 uMoonDir; varying vec3 vDir;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*n(p); p*=2.05; a*=0.5; } return v; }
      void main(){
        vec3 d = normalize(vDir);
        vec3 zenith = mix(vec3(0.014, 0.025, 0.044), vec3(0.04, 0.01, 0.02), uParallel);
        vec3 horizon = mix(vec3(0.068, 0.115, 0.138), vec3(0.20, 0.04, 0.07), uParallel);
        vec3 col = mix(horizon, zenith, smoothstep(-0.02, 0.56, d.y));
        // Subtle natural Milky Way dust lane
        float band = exp(-pow((d.x * 0.72 - d.y * 0.42 + d.z * 0.3), 2.0) * 14.0) * smoothstep(0.0, 0.35, d.y);
        float cloud = fbm(vec2(d.x * 4.5 + uTime * 0.004, d.y * 4.5 + d.z * 3.0));
        col += mix(vec3(0.08, 0.12, 0.16), vec3(0.20, 0.23, 0.26), cloud) * band * 0.48;
        // Thin cirrus wisps
        float cirrus = smoothstep(0.58, 0.88, fbm(d.xz / (abs(d.y) + 0.32) * 1.4 + vec2(uTime * 0.006, 0.0))) * smoothstep(0.04, 0.38, d.y);
        col += vec3(0.14, 0.19, 0.24) * cirrus * 0.22;

        // Crisp photographic pale-silver crescent moon rendered directly in sky shader!
        vec3 mDir = normalize(uMoonDir);
        vec3 mRight = normalize(cross(vec3(0.0, 1.0, 0.0), mDir));
        vec3 mUp = cross(mDir, mRight);
        vec2 mp = vec2(dot(d - mDir, mRight), dot(d - mDir, mUp));
        float mAng = max(dot(d, mDir), 0.0);
        // Atmospheric silver corona
        col += mix(vec3(0.68, 0.78, 0.86), vec3(0.88, 0.22, 0.26), uParallel) * (pow(mAng, 24.0) * 0.2 + pow(mAng, 180.0) * 0.36);
        // Crescent mask (outer disc minus offset shadow disc)
        float outerR = 0.042;
        float outerDisc = smoothstep(outerR + 0.003, outerR - 0.002, length(mp));
        float shadowDisc = smoothstep(0.036, 0.041, length(mp - vec2(-0.015, 0.013)));
        float crescent = outerDisc * shadowDisc * step(0.5, mAng);
        vec3 moonCol = mix(vec3(0.92, 0.95, 0.97), vec3(0.95, 0.32, 0.36), uParallel);
        col = mix(col, moonCol, crescent);
        col += (h(gl_FragCoord.xy) - 0.5) * 0.01;
        gl_FragColor = vec4(col, 1.0);
      }
    `
    )
  }));
  i.add(new tt(l(new kn(380, 48, 32)), y));
  const x = e === "low" ? 1400 : 3e3, R = new Float32Array(x * 3), U = new Float32Array(x * 3);
  for (let F = 0; F < x; F++) {
    const Q = Math.random() * Math.PI * 2, dt = Math.acos(Math.random() * 0.9 + 0.06), St = 300 + Math.random() * 60;
    R[F * 3] = St * Math.sin(dt) * Math.cos(Q), R[F * 3 + 1] = St * Math.cos(dt) + 8, R[F * 3 + 2] = St * Math.sin(dt) * Math.sin(Q);
    const Ht = 0.5 + Math.random() * 0.5;
    U[F * 3] = Ht * 0.94, U[F * 3 + 1] = Ht * 0.96, U[F * 3 + 2] = Ht;
  }
  const L = l(new ve());
  L.setAttribute("position", new be(R, 3)), L.setAttribute("color", new be(U, 3)), i.add(new Qi(L, h(new ss({ size: 0.9, vertexColors: !0, transparent: !0, opacity: 0.92, depthWrite: !1, fog: !1 })))), i.add(new Oo("#6E8EA2", "#182920", 0.96));
  const I = new Hr("#C8D8E4", 1.45);
  I.position.set(-48, 86, -120), (e === "high" || e === "cinematic") && (I.castShadow = !0, I.shadow.mapSize.set(e === "cinematic" ? 2048 : 1024, e === "cinematic" ? 2048 : 1024), I.shadow.camera.left = -90, I.shadow.camera.right = 90, I.shadow.camera.top = 90, I.shadow.camera.bottom = -90, I.shadow.camera.near = 10, I.shadow.camera.far = 280, I.shadow.bias = -6e-4), i.add(I);
  const V = new Hr("#4B6474", 0.18);
  V.position.set(35, 28, 95), i.add(V);
  const G = e === "low" ? 96 : e === "medium" ? 140 : 180, $ = l(new Qe(260, 260, G, G));
  $.rotateX(-Math.PI / 2);
  const W = $.attributes.position, nt = new Float32Array(W.count * 3), ot = new kt("#233429"), Tt = new kt("#2D251E"), Rt = new kt("#343A3F"), Nt = new kt();
  for (let F = 0; F < W.count; F++) {
    const Q = W.getX(F), dt = W.getZ(F) - 18, St = re(Q, dt);
    W.setXYZ(F, Q, St, dt);
    const Ht = Go(Q, dt), ge = ks(Q, dt), Dn = Math.max(0, Math.min(1, (Ht - 0.34) * 2.5));
    Nt.copy(ot).lerp(Tt, ge * 0.85).lerp(Rt, Dn), St < hn + 0.8 && Nt.lerp(Rt, 0.6), nt[F * 3] = Nt.r, nt[F * 3 + 1] = Nt.g, nt[F * 3 + 2] = Nt.b;
  }
  $.setAttribute("color", new be(nt, 3)), $.computeVertexNormals();
  const j = h(new le({
    vertexColors: !0,
    color: "#6E7F70",
    map: g.map,
    normalMap: g.normalMap,
    normalScale: new ct(1, 1),
    roughnessMap: g.roughnessMap,
    roughness: 1,
    metalness: 0,
    envMapIntensity: 0.16
  })), rt = new tt($, j);
  rt.receiveShadow = !0, i.add(rt);
  const At = [];
  for (let F = 78; F >= 12; F -= 2) {
    const Q = gn(F);
    At.push(new C(Q, re(Q, F) + 0.05, F));
  }
  const ft = l(new ve()), lt = [], Bt = [], Pt = [];
  At.forEach((F, Q) => {
    if (lt.push(F.x - 1.9, F.y, F.z, F.x + 1.9, F.y, F.z), Bt.push(0, Q * 0.4, 1, Q * 0.4), Q < At.length - 1) {
      const St = Q * 2;
      Pt.push(St, St + 2, St + 1, St + 1, St + 2, St + 3);
    }
  }), ft.setAttribute("position", new te(lt, 3)), ft.setAttribute("uv", new te(Bt, 2)), ft.setIndex(Pt), ft.computeVertexNormals();
  const ee = h(new le({
    color: "#75685C",
    map: M.map,
    normalMap: M.normalMap,
    roughnessMap: M.roughnessMap,
    roughness: 0.88,
    metalness: 0.02,
    envMapIntensity: 0.22,
    polygonOffset: !0,
    polygonOffsetFactor: -1
  })), Xt = new tt(ft, ee);
  Xt.receiveShadow = !0, i.add(Xt);
  const se = h(new Ae({
    transparent: !0,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: T },
      uParallel: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime; varying vec3 vWp;
      void main(){
        vec3 p = position;
        p.y += sin(p.x * 0.14 + uTime * 0.65) * 0.045 + cos(p.z * 0.18 - uTime * 0.55) * 0.035;
        vec4 wp = modelMatrix * vec4(p, 1.0); vWp = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime, uParallel; uniform vec3 uMoonDir; varying vec3 vWp;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.1,289.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){
        vec2 uv = vWp.xz * 0.2;
        float n1 = n(uv + vec2(uTime * 0.06, uTime * 0.04));
        float n2 = n(uv * 2.5 - vec2(uTime * 0.05, -uTime * 0.08));
        vec3 normal = normalize(vec3((n1 - 0.5) * 0.14, 1.0, (n2 - 0.5) * 0.14));
        vec3 viewDir = normalize(cameraPosition - vWp);
        float fres = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.2);
        vec3 refl = reflect(-viewDir, normal);
        vec3 deep = mix(vec3(0.016, 0.034, 0.048), vec3(0.08, 0.015, 0.025), uParallel);
        vec3 skyRef = mix(vec3(0.22, 0.30, 0.36), vec3(0.42, 0.1, 0.14), uParallel);
        vec3 col = mix(deep, skyRef, fres * 0.68);
        col += vec3(0.84, 0.90, 0.93) * pow(max(dot(refl, normalize(uMoonDir)), 0.0), 96.0) * 0.42;
        gl_FragColor = vec4(col, 0.92);
      }
    `
    )
  })), B = new tt(l(new Qe(124, 124, 48, 48)), se);
  B.rotation.x = -Math.PI / 2, B.position.set(-2, hn, -34), i.add(B);
  const oe = h(new Ae({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    uniforms: { uTime: { value: 0 }, uReverse: { value: 0 } },
    vertexShader: (
      /* glsl */
      "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }"
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime, uReverse; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){
        float dir = 1.0 - 2.0 * uReverse;
        float s1 = n(vec2(vUv.x * 8.0, vUv.y * 2.4 + uTime * 1.6 * dir));
        float s2 = n(vec2(vUv.x * 18.0 + 3.0, vUv.y * 5.0 + uTime * 2.8 * dir));
        float st = s1 * 0.6 + s2 * 0.4;
        float edge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
        float topBot = smoothstep(1.0, 0.9, vUv.y) * smoothstep(0.0, 0.14, vUv.y);
        vec3 col = mix(vec3(0.32, 0.44, 0.50), vec3(0.88, 0.94, 0.96), smoothstep(0.26, 0.84, st) + smoothstep(0.24, 0.0, vUv.y) * 0.55);
        gl_FragColor = vec4(col, (0.48 + st * 0.44) * edge * topBot);
      }
    `
    )
  })), qt = new tt(l(new Qe(5.6, 11.4, 4, 8)), oe);
  qt.position.set(-22.2, 2, -33.6), qt.rotation.y = Math.PI * 0.44, i.add(qt);
  for (let F = 0; F < 8; F++) {
    const Q = new zr(h(new $s({ map: A, transparent: !0, opacity: 0.2, depthWrite: !1 })));
    Q.position.set(-20.6 + (F - 3.5) * 1.5, hn + 1.4 + F % 2 * 0.8, -33.8 + F % 3 * 1.1), Q.scale.set(10.5, 4.4, 1), i.add(Q);
  }
  const Wt = new ye();
  Wt.position.set(14, 34, -158);
  const It = h(new le({
    color: "#6B7278",
    map: m.map,
    normalMap: m.normalMap,
    normalScale: new ct(1.4, 1.4),
    roughnessMap: m.roughnessMap,
    roughness: 0.96,
    metalness: 0.02,
    envMapIntensity: 0.18
  })), Mt = l(new Me(24, 15, 34, 28, 6)), it = Mt.attributes.position;
  for (let F = 0; F < it.count; F++) {
    const Q = it.getX(F), dt = it.getY(F), St = it.getZ(F), Ht = 1 + Math.sin(Math.atan2(St, Q) * 5 + dt * 0.14) * 0.18 + Math.cos(dt * 0.32) * 0.1;
    it.setXYZ(F, Q * Ht, dt + (dt > 14 ? Math.sin(Q * 0.2) * 1.8 : 0), St * Ht * 0.65);
  }
  Mt.computeVertexNormals(), Wt.add(new tt(Mt, It));
  const E = new tt(l(new Qe(3.4, 52)), oe);
  E.position.set(-2, -16, 15), Wt.add(E), i.add(Wt);
  const v = h(new le({
    map: d.map,
    normalMap: d.normalMap,
    roughnessMap: d.roughnessMap,
    roughness: 0.98,
    metalness: 0,
    envMapIntensity: 0.14,
    color: "#463F38"
  })), z = h(new le({
    map: _,
    alphaTest: 0.22,
    side: 2,
    roughness: 0.94,
    metalness: 0,
    envMapIntensity: 0.16,
    color: "#A4C4B2"
  })), K = h(new le({
    map: D,
    alphaTest: 0.22,
    side: 2,
    roughness: 0.92,
    metalness: 0,
    envMapIntensity: 0.16,
    color: "#9EB8A6"
  })), Z = l(new Qe(3.8, 3.8)), Y = new ye(), yt = re(-10.5, 8.5);
  Y.position.set(-10.5, yt - 0.15, 8.5);
  const ht = new ts([
    new C(0, -0.4, 0),
    new C(0.28, 3.2, 0.22),
    new C(-0.32, 6.8, -0.2),
    new C(0.14, 9.8, 0.05)
  ]);
  Y.add(new tt(l(Br(ht, 22, 1.35, 0.52, 12)), v));
  for (let F = 0; F < 6; F++) {
    const Q = F / 6 * Math.PI * 2 + 0.2, dt = new ts([
      new C(Math.cos(Q) * 0.4, 1.4, Math.sin(Q) * 0.4),
      new C(Math.cos(Q) * 2.1, 0.4, Math.sin(Q) * 2.1),
      new C(Math.cos(Q) * 3.5, -0.25, Math.sin(Q) * 3.5)
    ]);
    Y.add(new tt(l(Br(dt, 8, 0.34, 0.08, 7)), v));
    const St = new ts([
      new C(Math.cos(Q) * 0.2, 6.6, Math.sin(Q) * 0.2),
      new C(Math.cos(Q) * 2.8, 8.6 + F % 2 * 0.8, Math.sin(Q) * 2.8),
      new C(Math.cos(Q) * 5.2, 10.6 + F % 3 * 0.5, Math.sin(Q) * 5.2)
    ]);
    Y.add(new tt(l(Br(St, 10, 0.34, 0.07, 7)), v));
  }
  const ut = new $i(Z, K, e === "low" ? 90 : 160), Et = new _e();
  for (let F = 0; F < ut.count; F++) {
    const Q = Math.random() * Math.PI * 2, dt = Math.pow(Math.random(), 0.6) * 7.8;
    Et.position.set(Math.cos(Q) * dt, 8.6 + (Math.random() - 0.3) * 4.4, Math.sin(Q) * dt), Et.rotation.set((Math.random() - 0.5) * 1.4, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.9);
    const St = 0.85 + Math.random() * 0.95;
    Et.scale.set(St, St, St), Et.updateMatrix(), ut.setMatrixAt(F, Et.matrix);
  }
  ut.instanceMatrix.needsUpdate = !0, Y.add(ut), i.add(Y);
  const et = [], gt = (F, Q, dt = 10, St = 18) => {
    const Ht = re(F, Q);
    Ht < hn + 0.6 || ks(F, Q) > 0.14 || Math.abs(F) < 18 && Q < 20 && Q > -66 || Math.hypot(F + 10.5, Q - 8.5) < 8 || Math.hypot(F + 34, Q + 26) < 11 || Math.hypot(F - 26, Q + 22) < 10 || Math.hypot(F + 8, Q + 56) < 10 || Math.hypot(F - 14, Q + 94) < 14 || et.push({ x: F, y: Ht - 0.25, z: Q, h: dt + Math.random() * (St - dt), rot: Math.random() * Math.PI * 2 });
  };
  for (let F = 24; F <= 82; F += 4.2) {
    const Q = gn(F);
    [-1, 1].forEach((dt) => {
      gt(Q + dt * (4.4 + Math.random() * 2.6), F + (Math.random() - 0.5) * 2.2, 12, 20), gt(Q + dt * (9 + Math.random() * 5), F + (Math.random() - 0.5) * 3, 14, 24);
    });
  }
  const Ct = e === "low" ? 68 : e === "medium" ? 120 : 185;
  for (let F = 0; F < Ct; F++)
    gt((Math.random() - 0.5) * 165, -90 + Math.random() * 145, 9, 20);
  const Ft = l(new Me(0.1, 0.34, 1, 7));
  Ft.translate(0, 0.5, 0);
  const mt = new $i(Ft, v, et.length), Ot = l(new Qe(3.9, 2.9)), Ut = e === "low" ? 10 : 16, Yt = new $i(Ot, z, et.length * Ut);
  let N = 0;
  et.forEach((F, Q) => {
    Et.position.set(F.x, F.y, F.z), Et.rotation.set((Math.random() - 0.5) * 0.05, F.rot, (Math.random() - 0.5) * 0.05), Et.scale.set(0.75 + Math.random() * 0.45, F.h, 0.75 + Math.random() * 0.45), Et.updateMatrix(), mt.setMatrixAt(Q, Et.matrix);
    for (let dt = 0; dt < Ut; dt++) {
      const St = dt / (Ut - 1), Ht = F.y + F.h * (0.18 + St * 0.8), ge = (1.85 - St * 1.15) * (F.h / 13.5);
      Et.position.set(F.x, Ht, F.z), Et.rotation.set(0.3 - St * 0.14, F.rot + dt * 2.25, (Math.random() - 0.5) * 0.14), Et.scale.set(ge, ge * 0.96, ge), Et.updateMatrix(), Yt.setMatrixAt(N++, Et.matrix);
    }
  }), mt.count = et.length, mt.instanceMatrix.needsUpdate = !0, mt.castShadow = e !== "low", Yt.count = N, Yt.instanceMatrix.needsUpdate = !0, i.add(mt, Yt);
  const at = l(new kn(1, 18, 14)), H = at.attributes.position;
  for (let F = 0; F < H.count; F++) {
    const Q = H.getX(F), dt = H.getY(F), St = H.getZ(F), Ht = 1 + Math.sin(Q * 3.1 + dt * 2.2) * 0.2 + Math.cos(St * 2.8 - Q) * 0.16;
    H.setXYZ(F, Q * Ht, dt * Ht * 0.62, St * Ht);
  }
  at.computeVertexNormals();
  const J = e === "low" ? 32 : 58, pt = new $i(at, It, J);
  let vt = 0;
  for (let F = 0; F < J * 2 && vt < J; F++) {
    const Q = vt < 18, dt = Q ? 22 + Math.random() * 54 : -72 + Math.random() * 98, St = Q ? gn(dt) + (Math.random() < 0.5 ? -1 : 1) * (3.6 + Math.random() * 3.2) : (Math.random() - 0.5) * 110;
    if (Math.abs(St) < 11 && dt < 19 && dt > -10 || Math.hypot(St + 34, dt + 26) < 12 || Math.hypot(St - 26, dt + 22) < 11 || Math.hypot(St + 8, dt + 56) < 11 || Math.hypot(St + 6, dt + 49) < 8 || Math.hypot(St - 14, dt + 94) < 12) continue;
    const Ht = re(St, dt);
    Et.position.set(St, Ht - 0.22, dt), Et.rotation.set(Math.random(), Math.random() * 6.28, Math.random());
    const ge = 0.45 + Math.random() * (Q ? 0.85 : 1.7);
    Et.scale.set(ge * 1.25, ge * 0.72, ge), Et.updateMatrix(), pt.setMatrixAt(vt++, Et.matrix);
  }
  pt.count = vt, pt.instanceMatrix.needsUpdate = !0, i.add(pt);
  const zt = e === "low" ? 3200 : e === "medium" ? 6e3 : 10500, me = l(lp()), Se = h(new Ae({
    side: 2,
    uniforms: { uTime: { value: 0 }, uPlayerPos: { value: new C() } },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime; uniform vec3 uPlayerPos; varying float vH;
      void main(){
        vH = uv.y;
        vec3 p = position;
        vec4 iw = instanceMatrix * vec4(0.0,0.0,0.0,1.0);
        p.x += sin(uTime * 1.2 + iw.x * 0.4 + iw.z * 0.32) * 0.1 * uv.y * uv.y;
        float pd = length(iw.xz - uPlayerPos.xz);
        if (pd < 1.8) { vec2 dir = normalize(iw.xz - uPlayerPos.xz + 0.001); p.xz += dir * (1.0 - pd / 1.8) * 0.32 * uv.y; }
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      varying float vH;
      void main(){
        vec3 c = mix(vec3(0.025, 0.055, 0.038), vec3(0.11, 0.19, 0.13), vH);
        gl_FragColor = vec4(c, 1.0);
      }
    `
    )
  })), Qt = new $i(me, Se, zt);
  let qe = 0;
  for (let F = 0; F < zt; F++) {
    const Q = F < zt * 0.62, dt = Q ? 8 + Math.random() * 72 : -62 + Math.random() * 90, St = Q ? gn(dt) + (Math.random() < 0.5 ? -1 : 1) * (1.5 + Math.pow(Math.random(), 0.7) * 12) : (Math.random() - 0.5) * 90, Ht = re(St, dt);
    if (Ht < hn + 0.25 || ks(St, dt) > 0.65) continue;
    Et.position.set(St, Ht - 0.03, dt), Et.rotation.set(0, Math.random() * Math.PI * 2, 0);
    const ge = 0.7 + Math.random() * 0.8;
    Et.scale.set(ge, ge, ge), Et.updateMatrix(), Qt.setMatrixAt(qe++, Et.matrix);
  }
  Qt.count = qe, Qt.instanceMatrix.needsUpdate = !0, i.add(Qt);
  const Ge = e === "low" ? 1200 : 2800, Gn = new Float32Array(Ge * 3), Vn = new Float32Array(Ge * 3), dn = new Float32Array(Ge), oi = ["#F4F1DD", "#E8BC79", "#A8CFD8", "#DCE7ED"].map((F) => new kt(F));
  let Ye = 0;
  for (let F = 0; F < Ge; F++) {
    const Q = F < Ge * 0.7, dt = Q ? 8 + Math.random() * 72 : -64 + Math.random() * 88, St = Q ? gn(dt) + (Math.random() < 0.5 ? -1 : 1) * (1.4 + Math.pow(Math.random(), 0.8) * 10) : (Math.random() - 0.5) * 92, Ht = re(St, dt);
    if (Ht < hn + 0.3 || ks(St, dt) > 0.72) continue;
    Gn[Ye * 3] = St, Gn[Ye * 3 + 1] = Ht + 0.14 + Math.random() * 0.14, Gn[Ye * 3 + 2] = dt;
    const ge = oi[F % oi.length];
    Vn[Ye * 3] = ge.r, Vn[Ye * 3 + 1] = ge.g, Vn[Ye * 3 + 2] = ge.b, dn[Ye] = Math.random(), Ye++;
  }
  const Hn = l(new ve());
  Hn.setAttribute("position", new be(Gn.subarray(0, Ye * 3), 3)), Hn.setAttribute("aColor", new be(Vn.subarray(0, Ye * 3), 3)), Hn.setAttribute("aSeed", new be(dn.subarray(0, Ye), 1));
  const rn = h(new Ae({
    transparent: !0,
    depthWrite: !1,
    blending: 2,
    uniforms: { uTime: { value: 0 }, uAwaken: { value: 0.45 }, uWave: { value: 0 }, uParallel: { value: 0 } },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime, uAwaken, uWave, uParallel; attribute vec3 aColor; attribute float aSeed; varying vec3 vC; varying float vG;
      void main(){
        vC = mix(aColor, vec3(0.88, 0.22, 0.3), uParallel * 0.85);
        float wd = abs(length(position.xz) - uWave * 110.0);
        float wave = exp(-wd * wd * 0.015) * step(0.01, uWave);
        vG = (0.35 + uAwaken * 0.65) * (0.65 + 0.35 * sin(uTime * 1.4 + aSeed * 18.0)) + wave * 0.9;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(24.0 / max(1.8, -mv.z), 1.4, 4.2);
        gl_Position = projectionMatrix * mv;
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      varying vec3 vC; varying float vG;
      void main(){
        float r = length(gl_PointCoord - 0.5); if (r > 0.5) discard;
        float core = exp(-r * r * 28.0);
        gl_FragColor = vec4(vC * vG, core * 0.85);
      }
    `
    )
  }));
  i.add(new Qi(Hn, rn));
  const Bi = [];
  for (let F = 0; F < 16; F++) {
    const Q = new zr(h(new $s({ map: A, transparent: !0, opacity: 0.14 + Math.random() * 0.1, depthWrite: !1 }))), dt = (Math.random() - 0.5) * 110;
    Q.position.set(dt, hn + 2.6 + Math.random() * 4.2, -20 - Math.random() * 90), Q.scale.set(44 + Math.random() * 34, 10 + Math.random() * 8, 1), i.add(Q), Bi.push({ sp: Q, bx: dt, ph: Math.random() * 6.28 });
  }
  const Wn = e === "low" ? 40 : 80, Ln = new Float32Array(Wn * 3);
  for (let F = 0; F < Wn; F++) {
    const Q = 8 + Math.random() * 68;
    Ln[F * 3] = gn(Q) + (Math.random() - 0.5) * 18, Ln[F * 3 + 1] = re(Ln[F * 3], Q) + 0.6 + Math.random() * 3.8, Ln[F * 3 + 2] = Q;
  }
  const Oi = l(new ve());
  Oi.setAttribute("position", new be(Ln, 3));
  const cs = h(new ss({ size: 0.22, map: P, color: "#E8BC79", transparent: !0, opacity: 0.42, depthWrite: !1, blending: 2 }));
  i.add(new Qi(Oi, cs));
  const fn = h(new le({
    map: S.map,
    normalMap: S.normalMap,
    roughnessMap: S.roughnessMap,
    roughness: 0.96,
    metalness: 0.02,
    envMapIntensity: 0.16,
    color: "#6E757A"
  })), pn = h(new le({
    color: "#2A211B",
    map: d.map,
    roughness: 0.96,
    envMapIntensity: 0.14
  })), b = h(new le({
    color: "#22282E",
    roughness: 0.92,
    metalness: 0.06,
    envMapIntensity: 0.2
  })), O = h(new le({ color: "#1F2429", roughness: 0.45, metalness: 0.72 })), X = h(new Ie({ color: "#E8BC79" })), q = (F, Q, dt, St = 2.6) => {
    const Ht = new ye();
    Ht.position.set(F, Q, dt), Ht.add(new tt(l(new Zt(0.16, 0.24, 0.16)), X)), Ht.add(new tt(l(new Li(0.2, 0.12, 4)), O).translateY(0.17));
    const ge = new rs("#E8BC79", St, 16, 1.5);
    ge.position.y = 0.2, Ht.add(ge), i.add(Ht);
  }, k = re(5.2, 9.2), st = new ye();
  st.position.set(5.2, k, 9.2), st.rotation.y = -0.28, st.add(new tt(l(new Zt(2.2, 0.1, 0.56)), pn).translateY(0.46)), st.add(new tt(l(new Zt(2.2, 0.46, 0.09)), pn).translateY(0.78).translateZ(-0.24)), [-0.9, 0.9].forEach((F) => st.add(new tt(l(new Zt(0.12, 0.46, 0.48)), O).translateX(F).translateY(0.23))), i.add(st), r.push({ id: "origin-tree", label: "Ancient Oak", prompt: "Read the Creator Note", x: -8.6, y: yt + 1.5, z: 9.2, radius: 5.5, type: "origin-tree", active: !0 }), r.push({ id: "origin-bench", label: "Overlook Bench", prompt: "Sit & overlook the valley", x: 5.2, y: k + 0.8, z: 9.2, radius: 4, type: "origin-bench", active: !0 });
  const _t = re(-34, -26), wt = new ye();
  wt.position.set(-34, _t, -26), wt.rotation.y = Math.PI * 0.36, wt.add(new tt(l(new Zt(16.6, 6.4, 4.6)), fn).translateY(3.2)), wt.add(new tt(l(new Zt(17.8, 0.75, 5.4)), b).translateY(6.65)), wt.add(new tt(l(new Zt(17.4, 0.45, 5.2)), fn).translateY(0.22));
  const Lt = [
    { id: "novawave", label: "NovaWave", color: "#3B82F6", ox: -5.1 },
    { id: "kairo", label: "Kairo", color: "#3DE0A8", ox: -1.7 },
    { id: "lowstack", label: "Vexen Lowstack", color: "#8B5CF6", ox: 1.7 },
    { id: "clashframe", label: "CLASHFRAME", color: "#FF6B35", ox: 5.1 }
  ], Vt = (F) => {
    const Q = document.createElement("canvas");
    Q.width = 128, Q.height = 192;
    const dt = Q.getContext("2d"), St = dt.createLinearGradient(0, 192, 0, 0);
    St.addColorStop(0, F + "CC"), St.addColorStop(0.55, F + "38"), St.addColorStop(1, "#080C10"), dt.fillStyle = "#070A0D", dt.fillRect(0, 0, 128, 192), dt.fillStyle = St, dt.fillRect(0, 0, 128, 192);
    const Ht = new Ni(Q);
    return Ht.colorSpace = Be, Ht.needsUpdate = !0, u(Ht);
  };
  Lt.forEach((F) => {
    const Q = new tt(l(new Zt(2.3, 3.8, 0.3)), h(new Ie({ map: Vt(F.color) })));
    Q.position.set(F.ox, 2.1, 2.22), wt.add(Q);
    const dt = new tt(l(new un(1.22, 0.22, 8, 22, Math.PI)), fn);
    dt.position.set(F.ox, 3.15, 2.34), wt.add(dt), [-1.22, 1.22].forEach((ge) => {
      wt.add(new tt(l(new Zt(0.42, 3.2, 0.42)), fn).translateX(F.ox + ge).translateY(1.6).translateZ(2.34));
    });
    const St = new rs(F.color, 1.6, 8, 2);
    St.position.set(F.ox, 1.9, 3.1), wt.add(St);
    const Ht = new C(F.ox, 2, 3.4).applyAxisAngle(new C(0, 1, 0), Math.PI * 0.36).add(wt.position);
    r.push({ id: `proj-${F.id}`, label: F.label, prompt: `Enter ${F.label} Portal`, x: Ht.x, y: Ht.y, z: Ht.z, radius: 4, type: "project", payload: { projectId: F.id }, active: !0 });
  }), q(-29.8, _t + 1.8, -22.2, 2.2), i.add(wt);
  const Gt = re(26, -22), bt = new ye();
  bt.position.set(26, Gt, -22), bt.rotation.y = -0.62, bt.add(new tt(l(new Zt(6.8, 3.5, 5.2)), pn).translateY(1.95)), bt.add(new tt(l(new Zt(7, 0.25, 2)), pn).translateY(0.15).translateZ(3.5)), [-3.2, 3.2].forEach((F) => bt.add(new tt(l(new Zt(0.18, 3.4, 0.18)), pn).translateX(F).translateY(1.85).translateZ(4.2)));
  const Jt = l(new Me(0.01, 4.9, 6.2, 4, 1));
  Jt.rotateY(Math.PI / 4);
  const ae = new tt(Jt, b);
  ae.scale.set(1.38, 0.44, 1.24), ae.position.set(0, 4.85, 0.4), bt.add(ae), bt.add(new tt(l(new Zt(0.9, 2.8, 0.9)), fn).translateX(2).translateY(4.9).translateZ(-0.8));
  const he = new tt(l(new Qe(1.5, 1)), X);
  he.position.set(1.25, 2, 2.63), bt.add(he), bt.add(new tt(l(new Zt(1.56, 0.08, 0.08)), O).translateX(1.25).translateY(2).translateZ(2.66)), bt.add(new tt(l(new Zt(0.08, 1.06, 0.08)), O).translateX(1.25).translateY(2).translateZ(2.66)), bt.add(new tt(l(new Zt(1.15, 2.2, 0.14)), O).translateX(-1.1).translateY(1.3).translateZ(2.62)), q(23.5, Gt + 1.85, -18.8, 4.4), i.add(bt), r.push({ id: "workshop-builder", label: "Workshop Cabin", prompt: "Open Dream Website Studio", x: 23.8, y: Gt + 1.5, z: -19.2, radius: 5.5, type: "workshop-builder", active: !0 });
  const we = re(-8, -56), Kt = new ye();
  Kt.position.set(-8, we, -56), Kt.add(new tt(l(new Me(1.65, 1.85, 1.15, 18)), fn).translateY(0.58));
  const Dt = new tt(l(new Li(2.55, 1.25, 6)), b);
  Dt.position.y = 3.55, Kt.add(Dt), [-1.25, 1.25].forEach((F) => Kt.add(new tt(l(new Zt(0.18, 2.5, 0.18)), pn).translateX(F).translateY(2.05))), Kt.add(new tt(l(new Me(0.08, 0.08, 2.6, 8)), O).rotateZ(Math.PI / 2).translateY(2.2)), q(-8, we + 2.35, -54.7, 2.8);
  const Ve = new ye();
  Ve.position.set(-5.8, hn + 0.35, -49.5), Ve.rotation.y = 0.2, Ve.add(new tt(l(new Zt(2.6, 0.22, 11.8)), pn)), [-1.1, 1.1].forEach((F) => [-4.8, -1.5, 1.8, 5].forEach((Q) => {
    Ve.add(new tt(l(new Me(0.12, 0.13, 2.8, 8)), pn).translateX(F).translateY(-1.2).translateZ(Q));
  })), i.add(Kt, Ve), r.push({ id: "wishing-well", label: "The Wishing Well", prompt: "Leave a wish & release lantern", x: -8, y: we + 1.5, z: -56, radius: 5.5, type: "wishing-well", active: !0 });
  const ne = re(14, -94), Ce = new ye();
  Ce.position.set(14, ne, -94), Ce.add(new tt(l(new Zt(11.6, 0.65, 3.8)), It).translateY(0.32)), Ce.add(new tt(l(new Zt(10, 0.55, 2.8)), fn).translateY(0.9)), [-3.6, 3.6].forEach((F) => Ce.add(new tt(l(new Me(0.95, 1.25, 8.8, 6)), It).translateX(F).translateY(5))), Ce.add(new tt(l(new Zt(10.6, 1.45, 2.1)), fn).translateY(9.5));
  const yn = [];
  for (let F = 0; F < 5; F++) {
    const Q = new tt(l(new ii(0.28, 0)), h(new Ie({ color: "#394650" })));
    Q.position.set((F - 2) * 1.45, 9.5, 1.12), Ce.add(Q), yn.push(Q);
  }
  i.add(Ce), r.push({ id: "unknown-door", label: "The Unknown Gate", prompt: "Inspect the 5-Fragment Seal", x: 14, y: ne + 1.8, z: -91.5, radius: 5.8, type: "unknown-door", active: !0 });
  const Fe = /* @__PURE__ */ new Map();
  Ho.forEach((F) => {
    const Q = re(F.x, F.z) + 1.2, dt = new tt(l(new ii(0.22, 0)), h(new le({ color: "#F4F1DD", emissive: "#E8BC79", emissiveIntensity: 0.72, roughness: 0.25 })));
    dt.position.set(F.x, Q, F.z), i.add(dt), Fe.set(F.id, dt), r.push({ id: F.id, label: F.name, prompt: `Gather ${F.name}`, x: F.x, y: Q, z: F.z, radius: 3.4, type: "fragment", payload: { fragmentId: F.id }, active: !0 });
  });
  const Xn = (F) => {
    const Q = Fe.get(F);
    Q && (Q.visible = !1);
    const dt = r.find((St) => St.id === F);
    dt && (dt.active = !1);
  }, pe = new C(5.2, k, 9.2), tn = [
    { x: -10.5, z: 8.5, radius: 1.4, minY: yt - 2, maxY: yt + 12 },
    { x: -34, z: -26, radius: 4.5, minY: _t - 2, maxY: _t + 7 },
    { x: 26, z: -22, radius: 3.5, minY: Gt - 2, maxY: Gt + 5 },
    { x: -8, z: -56, radius: 1.85, minY: we - 2, maxY: we + 4 }
  ];
  return { root: i, interactables: r, waterMat: se, waterfallMat: oe, flowerMat: rn, grassMat: Se, skyMat: y, setAwakeningProgress: (F) => {
    rn.uniforms.uAwaken.value = F, cs.opacity = 0.2 + F * 0.52;
  }, setParallelMode: (F) => {
    y.uniforms.uParallel.value = F ? 1 : 0, se.uniforms.uParallel.value = F ? 1 : 0, rn.uniforms.uParallel.value = F ? 1 : 0, oe.uniforms.uReverse.value = F ? 1 : 0;
  }, setUnknownRestoration: (F) => {
    yn.forEach((Q, dt) => {
      Q.material.color.set(dt < F ? "#E8BC79" : "#394650");
    });
  }, setFlowerWave: (F) => {
    rn.uniforms.uWave.value = F;
  }, setFragmentCollected: Xn, benchWorldPos: pe, colliders: tn, update: (F, Q, dt) => {
    y.uniforms.uTime.value = F, se.uniforms.uTime.value = F, oe.uniforms.uTime.value = F, rn.uniforms.uTime.value = F, Se.uniforms.uTime.value = F, Se.uniforms.uPlayerPos.value.copy(dt), Bi.forEach((St) => {
      St.sp.position.x = St.bx + Math.sin(F * 0.06 + St.ph) * 8;
    }), Fe.forEach((St, Ht) => {
      St.visible && (St.rotation.y = F * 0.85 + Ht.length, St.position.y += Math.sin(F * 1.6 + Ht.length) * 14e-4);
    });
  }, dispose: () => {
    w?.dispose(), a.forEach((F) => F.dispose()), o.forEach((F) => F.dispose()), c.forEach((F) => F.dispose());
  } };
}
function Te(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const zs = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>', Gs = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>', hp = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>', up = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="#080F21"/><circle cx="15" cy="17" r="2.2" fill="#080F21"/></svg>', dp = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8.5 16h7"/></svg>', fp = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>', co = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
function ho(s) {
  const n = 2 * Math.PI * 8.5, i = n / 5, r = 2.6;
  return `<svg class="bti-iris-ring" viewBox="0 0 24 24" aria-hidden="true">${Array.from({ length: 5 }, (o, c) => {
    const l = c < s, h = -c * i;
    return `<circle cx="12" cy="12" r="${8.5}" fill="none" stroke="${l ? "#78DCE8" : "rgba(228,245,255,0.22)"}" stroke-width="${l ? "2.2" : "1.4"}" stroke-dasharray="${(i - r).toFixed(2)} ${n.toFixed(2)}" stroke-dashoffset="${h.toFixed(2)}" stroke-linecap="round"/>`;
  }).join("")}<circle cx="12" cy="12" r="2.2" fill="${s >= 5 ? "#FFE6A3" : "#E4F5FF"}"/></svg>`;
}
class pp {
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
  rideHud;
  rideMuteBtn;
  toastTimer = null;
  zoneTimer = null;
  arrivalRaf = 0;
  lastZoneId = "";
  modalOpen = !1;
  isTouch = !1;
  currentQuality;
  currentMuted;
  callbacks;
  constructor(t, e, n, i, r, a, o) {
    this.callbacks = o, this.currentQuality = n, this.currentMuted = i, this.isTouch = (window.matchMedia?.("(pointer: coarse)").matches ?? !1) || window.innerWidth <= 768;
    const c = document.createElement("div");
    c.className = "bti-root", c.setAttribute("role", "region"), c.setAttribute("aria-label", "Beyond the Iris — 3D Dream World");
    const l = e.filter(
      (d) => ["origin", "archive", "workshop", "wishing-well", "unknown", "hidden-grotto"].includes(d.id)
    ), h = o.getSave();
    c.innerHTML = `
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
          <button type="button" class="bti-pill bti-pill--icon" data-act="mute" title="${i ? "Unmute Audio" : "Mute Audio"}" aria-label="${i ? "Unmute audio" : "Mute audio"}">${i ? Gs : zs}</button>
          <button type="button" class="bti-pill bti-pill--iris" data-act="fragments" title="Iris Fragments" aria-label="Iris fragments collected (${r} of ${Ne.length})">
            ${ho(r)}
            <span class="bti-frag-count">${r}/${Ne.length}</span>
          </button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="passport" title="Dream Passport" aria-label="Open Dream Passport">${dp}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="map" title="Map & Fast Travel (M)" aria-label="Toggle celestial constellation map">${hp}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="photo" title="Photo Mode (P)" aria-label="Open Photo Mode">${fp}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="settings" title="Atmosphere Settings" aria-label="Open dream world settings">${up}</button>
        </div>
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--wake" data-act="wake">
            <span>Wake Up</span>
            ${co}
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
            <button type="button" data-q="cinematic" class="${n === "cinematic" ? "is-on" : ""}">Cine</button>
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

      <div class="bti-ride-hud" hidden aria-label="Cinematic intro controls">
        <button type="button" class="bti-pill bti-pill--icon" data-act="ride-mute" aria-label="${i ? "Unmute audio" : "Mute audio"}">${i ? Gs : zs}</button>
        <button type="button" class="bti-pill bti-pill--wake" data-act="skip-ride">Skip Ride</button>
      </div>

      <div class="bti-map" hidden>
        <div class="bti-map__head"><span>Valley Chart · Click Destination</span><span>N</span></div>
        <svg viewBox="-64 -116 128 148" width="100%" height="202">
          <g stroke="rgba(220,231,237,0.22)" stroke-width="0.9" stroke-dasharray="1.8 2.4">
            <line x1="0" y1="12" x2="-36" y2="-28"/>
            <line x1="0" y1="12" x2="28" y2="-22"/>
            <line x1="0" y1="12" x2="-8" y2="-56"/>
            <line x1="-8" y1="-56" x2="14" y2="-94"/>
          </g>
          ${l.map(
      (d) => `
            <g class="bti-map-node" data-travel="${d.id}" style="cursor:pointer">
              <circle cx="${d.x}" cy="${d.z}" r="${d.id === "hidden-grotto" ? 2.6 : 4.8}" fill="#080F21" stroke="${d.color}" stroke-width="1.3"/>
              <circle cx="${d.x}" cy="${d.z}" r="1.5" fill="#E4F5FF"/>
              ${d.id !== "hidden-grotto" ? `<text x="${d.x}" y="${d.z + 11.5}" fill="rgba(228,245,255,0.82)" font-size="6.1" font-family="Inter, sans-serif" text-anchor="middle">${Te(d.label.replace("The ", ""))}</text>` : ""}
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
          <button type="button" class="bti-modal__close" aria-label="Close overlay">${co}</button>
          <div class="bti-modal__body"></div>
        </div>
      </div>

      <div class="bti-curtain"></div>
    `, t.appendChild(c), this.el = c, this.canvas = c.querySelector(".bti-canvas"), this.curtain = c.querySelector(".bti-curtain"), this.hudTop = c.querySelector(".bti-hud-top"), this.reticle = c.querySelector(".bti-reticle"), this.promptBtn = c.querySelector(".bti-prompt"), this.promptText = c.querySelector(".bti-prompt__text"), this.controlsHint = c.querySelector(".bti-controls-hint"), this.lookHint = document.createElement("button"), this.lookHint.hidden = !0, this.zoneLabel = c.querySelector(".bti-zone-label"), this.zoneTitle = c.querySelector(".bti-zone-label__title"), this.zoneSub = c.querySelector(".bti-zone-label__sub"), this.toastEl = c.querySelector(".bti-toast"), this.muteBtn = c.querySelector('[data-act="mute"]'), this.fragBtn = c.querySelector('[data-act="fragments"]'), this.settingsEl = c.querySelector(".bti-settings"), this.mapEl = c.querySelector(".bti-map"), this.mapPlayer = c.querySelector(".bti-map-player"), this.mapCone = c.querySelector(".bti-map-cone"), this.mapFragsGroup = c.querySelector(".bti-map-frags"), this.touchLayer = c.querySelector(".bti-touch"), this.joystick = c.querySelector(".bti-joystick"), this.joystickKnob = c.querySelector(".bti-joystick__knob"), this.modalWrap = c.querySelector(".bti-modal-wrap"), this.modalBody = c.querySelector(".bti-modal__body"), this.arrivalLayer = c.querySelector(".bti-arrival"), this.arrivalText = c.querySelector(".bti-arrival__text"), this.arrivalCanvas = c.querySelector(".bti-arrival__canvas"), this.portalBar = c.querySelector(".bti-portal-bar"), this.photoBar = c.querySelector(".bti-photo-bar"), this.lucidBar = c.querySelector(".bti-lucid-bar"), this.rideHud = c.querySelector(".bti-ride-hud"), this.rideMuteBtn = c.querySelector('[data-act="ride-mute"]'), this.rideMuteBtn.addEventListener("click", () => this.callbacks.onToggleMute()), c.querySelector('[data-act="skip-ride"]')?.addEventListener("click", () => this.callbacks.onSkipRide?.()), c.querySelector('[data-act="wake"]').addEventListener("click", () => this.callbacks.onWakeUp()), this.muteBtn.addEventListener("click", () => this.callbacks.onToggleMute()), c.querySelector('[data-act="mute-mirror"]')?.addEventListener("click", () => this.callbacks.onToggleMute()), c.querySelector('[data-act="map"]').addEventListener("click", () => this.toggleMap()), c.querySelector('[data-act="passport"]').addEventListener("click", () => this.showPassportModal(this.callbacks.getSave())), c.querySelector('[data-act="photo"]').addEventListener("click", () => this.setPhotoMode(!0)), c.querySelector('[data-act="settings"]').addEventListener("click", () => this.toggleSettings());
    const u = c.querySelector('[data-act="lumi-toggle"]');
    u?.addEventListener("click", () => {
      const d = !this.callbacks.getSave().lumiEnabled;
      this.callbacks.onSetLumi(d), u.textContent = d ? "On" : "Off";
    }), c.querySelector('[data-act="atmo-select"]')?.addEventListener("change", (d) => {
      const S = d.currentTarget.value;
      this.callbacks.onSetAtmosphere(S);
    }), c.querySelectorAll("[data-q]").forEach((d) => {
      d.addEventListener("click", () => {
        this.callbacks.onSetQuality(d.getAttribute("data-q"));
      });
    }), c.querySelectorAll("[data-lucid]").forEach((d) => {
      d.addEventListener("click", () => {
        const S = d.getAttribute("data-lucid");
        this.callbacks.onToggleLucid(S);
      });
    }), c.querySelectorAll("[data-travel]").forEach((d) => {
      d.addEventListener("click", () => {
        const S = d.getAttribute("data-travel");
        S && (this.mapEl.hidden = !0, this.callbacks.onFastTravel(S));
      });
    });
    const p = c.querySelector("#bti-photo-fov"), f = c.querySelector("#bti-photo-grade"), g = () => this.callbacks.onPhotoChange(Number(p.value), f.value);
    p?.addEventListener("input", g), f?.addEventListener("change", g), c.querySelector("#bti-photo-snap")?.addEventListener("click", () => this.callbacks.onPhotoCapture()), c.querySelector("#bti-photo-exit")?.addEventListener("click", () => {
      this.setPhotoMode(!1), this.callbacks.onPhotoClose();
    });
    let M = !1;
    const m = c.querySelector('[data-act="reset-prog"]');
    m?.addEventListener("click", () => {
      if (!M) {
        M = !0, m.textContent = "Click again to confirm reset", window.setTimeout(() => {
          M = !1, m.isConnected && (m.textContent = "Reset Dream Progress");
        }, 3500);
        return;
      }
      M = !1, m.textContent = "Reset Dream Progress", this.callbacks.onResetProgress(), this.settingsEl.hidden = !0;
    }), this.promptBtn.addEventListener("click", () => this.callbacks.onInteract()), c.querySelector(".bti-modal__close").addEventListener("click", () => this.closeModal()), this.modalWrap.addEventListener("click", (d) => {
      d.target === this.modalWrap && this.closeModal();
    }), this.modalWrap.addEventListener("keydown", (d) => {
      if (d.key !== "Tab" || !this.modalOpen) return;
      const S = Array.from(this.modalWrap.querySelectorAll('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])')).filter(
        (D) => !D.hasAttribute("disabled") && D.offsetParent !== null
      );
      if (!S.length) return;
      const w = S[0], _ = S[S.length - 1];
      d.shiftKey && document.activeElement === w ? (d.preventDefault(), _.focus()) : !d.shiftKey && document.activeElement === _ && (d.preventDefault(), w.focus());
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
        <span class="bti-portal-bar__kicker" style="color:${Te(t.accentText || t.accent)}">${Te(t.category)} · Concept Project</span>
        <strong>${Te(t.title)}</strong>
      </div>
      <div class="bti-portal-bar__actions">
        <a class="bti-btn bti-btn--primary" href="${Te(t.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Demo ↗</a>
        <a class="bti-btn bti-btn--ghost" href="mailto:${Te(n)}?subject=${encodeURIComponent(`Build Something Similar to ${t.title}`)}">Build Similar</a>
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
      let c = performance.now();
      const l = (h) => {
        const u = Math.min(0.05, (h - c) / 1e3);
        c = h, a.clearRect(0, 0, i, r);
        let p = 0;
        for (const f of o)
          f.age += u, !(f.age >= f.life) && (p++, f.x += f.vx * u, f.y += f.vy * u, f.vy -= 12 * u, a.globalAlpha = (1 - f.age / f.life) * 0.9, a.fillStyle = f.c, a.beginPath(), a.arc(f.x, f.y, f.r, 0, Math.PI * 2), a.fill());
        a.globalAlpha = 1, p > 0 ? this.arrivalRaf = window.requestAnimationFrame(l) : this.arrivalLayer.hidden = !0;
      };
      this.arrivalRaf = window.requestAnimationFrame(l);
    }, 2800);
  }
  showSpawnControlsHint(t) {
    this.controlsHint.classList.toggle("is-visible", t && !this.isTouch);
  }
  setRideHud(t) {
    this.rideHud.hidden = !t, this.hudTop.classList.toggle("is-arrival-hidden", t), this.reticle.classList.toggle("is-arrival-hidden", t), this.zoneLabel.classList.toggle("is-visible", !t && !!this.lastZoneId), t ? (this.closePopovers(), this.controlsHint.classList.remove("is-visible"), this.touchLayer.hidden = !0) : this.updateResponsiveUI();
  }
  setMuted(t) {
    this.currentMuted = t, this.muteBtn.innerHTML = t ? Gs : zs, this.muteBtn.setAttribute("aria-label", t ? "Unmute audio" : "Mute audio"), this.rideMuteBtn.innerHTML = t ? Gs : zs, this.rideMuteBtn.setAttribute("aria-label", t ? "Unmute audio" : "Mute audio");
    const e = this.el.querySelector('[data-act="mute-mirror"]');
    e && (e.textContent = t ? "Muted" : "Enabled");
  }
  setQuality(t) {
    this.currentQuality = t, this.el.querySelectorAll("[data-q]").forEach((e) => e.classList.toggle("is-on", e.getAttribute("data-q") === t));
  }
  setFragmentCount(t, e) {
    this.fragBtn.innerHTML = `${ho(t)}<span class="bti-frag-count">${t}/${Ne.length}</span>`, this.fragBtn.setAttribute("aria-label", `Iris fragments collected (${t} of ${Ne.length})`), this.fragBtn.onclick = () => this.showFragmentLog(e), this.mapFragsGroup.innerHTML = Ho.filter((n) => !e.includes(n.id)).map((n) => `<circle cx="${n.x}" cy="${n.z}" r="2.2" fill="#E8BC79" opacity="0.92"/>`).join("");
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
    const i = 0.52, r = 14, a = t + -Math.sin(n + i) * r, o = e + -Math.cos(n + i) * r, c = t + -Math.sin(n - i) * r, l = e + -Math.cos(n - i) * r;
    Number.isFinite(a + l) && this.mapCone.setAttribute("d", `M ${t.toFixed(1)} ${e.toFixed(1)} L ${a.toFixed(1)} ${o.toFixed(1)} L ${c.toFixed(1)} ${l.toFixed(1)} Z`);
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
    const e = Ne.map((n) => {
      const i = Nr[n], r = t.includes(n);
      return `<div class="bti-list-item ${r ? "is-found" : ""}"><strong>${Te(i.name)} ${r ? "— Restored" : ""}</strong><span>${r ? "Resonating inside The Unknown." : Te(i.clue)}</span></div>`;
    }).join("");
    this.openModal(`
      <div class="bti-modal__eyebrow">Iris Seal · ${t.length} of ${Ne.length}</div>
      <h2>Fragments of the Iris</h2>
      <p>Each fragment restores a layer of <strong>The Unknown</strong> — illuminating runes, aligning ruins, parting the fog, opening statue eyes, and unlocking the Sanctuary.</p>
      <div class="bti-list">${e}</div>
    `);
  }
  showOriginModal(t) {
    const e = t?.brand?.owner ?? "Dakshit Bhandari", n = t?.brand?.name ?? "PixelhausGoat";
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 01 · The Origin</div>
      <h2>${Te(e)} — ${Te(n)}</h2>
      <p style="color:#FFE6A3;font-size:15px"><em>&ldquo;Every creation begins somewhere. Mine began with curiosity.&rdquo;</em></p>
      <p>I design and engineer custom websites, interactive leaderboards, and creator platforms where atmosphere meets crisp functionality.</p>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Keep Exploring</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  showOriginCabinModal() {
    const t = $f.map(
      (e) => `<div class="bti-list-item"><strong>${Te(e.label)}</strong><span>${Te(e.detail)}</span></div>`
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
    const n = this.modalBody.querySelector("#wb-brand"), i = this.modalBody.querySelector("#wb-cat"), r = this.modalBody.querySelector("#wb-pal"), a = this.modalBody.querySelector("#wb-lb"), o = this.modalBody.querySelector("#wb-brief"), c = this.modalBody.querySelector("#wb-preview"), l = this.modalBody.querySelector("#wb-p-dot"), h = this.modalBody.querySelector("#wb-p-name"), u = this.modalBody.querySelector("#wb-p-cat"), p = this.modalBody.querySelector("#wb-p-lb"), f = () => {
      const g = r.value;
      c.style.borderColor = g, l.style.background = g, h.textContent = n.value || "My Creator Hub", u.textContent = i.value, p.textContent = a.value, p.style.borderColor = g, o.value = `Project Brief — ${n.value || "Creator Hub"}
Category: ${i.value}
Accent Palette: ${g}
Leaderboard Design: ${a.value}

Notes: Custom interactive build inspired by dakshit.xyz.`;
    };
    [n, i, r, a].forEach((g) => g.addEventListener("input", f)), f(), this.modalBody.querySelector("#wb-copy")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(o.value).catch(() => {
      }), this.showToast("Project brief copied to clipboard.");
    }), this.modalBody.querySelector("#wb-dl")?.addEventListener("click", () => {
      const g = new Blob([o.value], { type: "text/markdown" }), M = document.createElement("a");
      M.href = URL.createObjectURL(g), M.download = "pixelhausgoat-project-brief.md", M.click(), URL.revokeObjectURL(M.href), this.showToast("Downloaded pixelhausgoat-project-brief.md");
    }), this.modalBody.querySelector("#wb-mail")?.addEventListener("click", () => {
      window.location.href = `mailto:${e}?subject=${encodeURIComponent(`Dream Website Brief — ${n.value || "Enquiry"}`)}&body=${encodeURIComponent(o.value)}`, this.showToast(`Email draft opened for ${e}`);
    });
  }
  showPassportModal(t) {
    const e = t.discoveredIslands.filter((r) => Hs.includes(r)).length, n = t.secretSeen ? "Awakened" : t.lucidUnlocked ? "Lucid Dreaming" : "Exploring", i = ro.map((r) => {
      const a = t.achievements.includes(r.id);
      return `<div class="bti-ach ${a ? "is-got" : ""}"><strong>${a ? "✦" : "○"} ${Te(r.title)}</strong><span>${Te(r.desc)}</span></div>`;
    }).join("");
    this.openModal(`
      <div class="bti-modal__eyebrow">Dream Traveller Passport</div>
      <h2>Traveller ${Te(t.travellerId)}</h2>
      <div class="bti-passport-stats">
        <div><strong>${e}/5</strong><span>Islands</span></div>
        <div><strong>${t.fragments.length}/5</strong><span>Fragments</span></div>
        <div><strong>${t.memories.length}/${ao.length}</strong><span>Memories</span></div>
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
      const a = r.getContext("2d"), o = a.createLinearGradient(0, 0, 960, 540);
      o.addColorStop(0, "#040912"), o.addColorStop(0.55, "#0B241E"), o.addColorStop(1, "#080F21"), a.fillStyle = o, a.fillRect(0, 0, 960, 540), a.strokeStyle = "rgba(120,220,232,0.55)", a.lineWidth = 4, a.strokeRect(28, 28, 904, 484), a.fillStyle = "#78DCE8", a.font = "600 18px monospace", a.fillText("BEYOND THE IRIS · DREAM PASSPORT", 64, 92), a.fillStyle = "#E4F5FF", a.font = "700 44px sans-serif", a.fillText(`TRAVELLER ${t.travellerId}`, 64, 158), a.fillStyle = "#FFE6A3", a.font = "500 22px sans-serif", a.fillText(`Status: ${n}`, 64, 204);
      const c = [
        `Islands Discovered: ${e}/5`,
        `Iris Fragments: ${t.fragments.length}/5`,
        `Memories Found: ${t.memories.length}/${ao.length}`,
        `Reality Shifts: ${t.realityShifts}`,
        `Achievements: ${t.achievements.length}/${ro.length}`
      ];
      a.fillStyle = "#E4F5FF", a.font = "500 20px monospace", c.forEach((h, u) => a.fillText(h, 64, 282 + u * 38)), a.fillStyle = "rgba(228,245,255,0.5)", a.font = "16px sans-serif", a.fillText("dakshit.xyz — A universe hidden in a single glance.", 64, 478);
      const l = document.createElement("a");
      l.href = r.toDataURL("image/png"), l.download = `dream-passport-${t.travellerId.replace("#", "")}.png`, l.click(), this.showToast("Passport PNG downloaded.");
    });
  }
  showWishingWellModal(t) {
    const e = t?.contact?.email ?? "dakshitunoffical@gmail.com", n = t?.contact?.instagram ?? "https://www.instagram.com/pixelhausgoat/", i = t?.contact?.instagramHandle ?? "@pixelhausgoat";
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 04 · The Wishing Well</div>
      <h2>Leave a Wish</h2>
      <p style="color:#FFE6A3"><em>&ldquo;Some wishes become stars. Others become extraordinary projects. Leave yours here.&rdquo;</em></p>
      <div class="bti-note"><strong>Direct Delivery:</strong> Opening your email draft or copying it releases a glowing lantern upward into the sky. No fake server stores wishes (<strong>${Te(e)}</strong>).</div>
      <div class="bti-field"><label for="bti-wish-name">Your Name / Brand</label><input id="bti-wish-name" type="text" placeholder="e.g. Alex / Streamer"></div>
      <div class="bti-field"><label for="bti-wish-msg">Message or Project Idea</label><textarea id="bti-wish-msg" rows="3" placeholder="Tell me what you'd like to build or leave a quiet wish..."></textarea></div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" id="bti-wish-mail">Open Email &amp; Release Lantern</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-wish-copy">Copy &amp; Release Lantern</button>
      </div>
      <p style="font-size:12px;margin-top:12px;">Or message <a href="${Te(n)}" target="_blank" rel="noopener noreferrer" style="color:#78DCE8">${Te(i)}</a>.</p>
    `);
    const r = () => ({
      name: this.modalBody.querySelector("#bti-wish-name").value.trim() || "Dreamer",
      msg: this.modalBody.querySelector("#bti-wish-msg").value.trim()
    });
    this.modalBody.querySelector("#bti-wish-mail")?.addEventListener("click", () => {
      const { name: a, msg: o } = r();
      if (o.length < 4) {
        this.showToast("Write a brief line before releasing your lantern.");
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
    const e = Ne.filter((n) => !t.includes(n));
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 05 · The Forgotten Realm</div>
      <h2>The Five-Socket Iris Seal</h2>
      <p>${t.length} of ${Ne.length} segments burn. Each fragment restores another piece of this realm.</p>
      <div class="bti-list">
        ${e.map((n) => `<div class="bti-list-item"><strong>${Te(Nr[n].name)}</strong><span>${Te(Nr[n].clue)}</span></div>`).join("")}
      </div>
    `);
  }
  showAtmosphereLabel(t) {
    const e = Yf[t]?.label || "Midnight";
    this.showToast(`Atmosphere: ${e}`);
  }
  dispose() {
    window.cancelAnimationFrame(this.arrivalRaf), this.toastTimer !== null && window.clearTimeout(this.toastTimer), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.el.remove();
  }
}
function mp() {
  const s = document.createElement("canvas");
  s.width = 64, s.height = 64;
  const t = s.getContext("2d"), e = t.createRadialGradient(18, 32, 2, 24, 32, 34);
  e.addColorStop(0, "rgba(255,244,214,0.95)"), e.addColorStop(0.55, "rgba(195,222,228,0.62)"), e.addColorStop(1, "rgba(0,0,0,0)"), t.fillStyle = e, t.beginPath(), t.ellipse(26, 28, 22, 16, -0.22, 0, Math.PI * 2), t.fill(), t.beginPath(), t.ellipse(22, 42, 14, 10, 0.35, 0, Math.PI * 2), t.fill();
  const n = new Ni(s);
  return n.needsUpdate = !0, n;
}
function gp() {
  const s = document.createElement("canvas");
  s.width = s.height = 64;
  const t = s.getContext("2d"), e = t.createRadialGradient(32, 32, 1, 32, 32, 32);
  e.addColorStop(0, "rgba(244,241,221,0.95)"), e.addColorStop(0.35, "rgba(220,231,237,0.35)"), e.addColorStop(1, "rgba(0,0,0,0)"), t.fillStyle = e, t.fillRect(0, 0, 64, 64);
  const n = new Ni(s);
  return n.needsUpdate = !0, n;
}
const Ai = {
  midnight: { fog: "#081116", density: 62e-4, exposure: 1.08 },
  morning: { fog: "#16242C", density: 52e-4, exposure: 1.18 },
  afternoon: { fog: "#1E333E", density: 44e-4, exposure: 1.24 },
  evening: { fog: "#14111E", density: 58e-4, exposure: 1.06 },
  "3am": { fog: "#05080A", density: 74e-4, exposure: 0.96 }
};
class vp {
  opts;
  save;
  ui;
  audio;
  physics;
  events;
  renderer;
  scene;
  camera;
  composer = null;
  bloomPass = null;
  valley;
  ride;
  lumi;
  lumiTexs = [];
  activePortal = null;
  destinationList;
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
  rideActive = !1;
  rideElapsed = 0;
  rideSeekPinned = !1;
  isLandscapeLaunch = !1;
  wakingUp = !1;
  wakeStart = 0;
  secretEnding = !1;
  endingStart = 0;
  stillSeconds = 0;
  flowerWave = 0;
  baseFov = 66;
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
  readyFired = !1;
  tmpPos = new C();
  lookFwd = new C();
  toItem = new C();
  isSoftwareGL = !1;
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
    this.opts = t, this.save = ip(), typeof t.initialMuted == "boolean" && (this.save.muted = t.initialMuted), this.isLandscapeLaunch = window.innerWidth >= window.innerHeight && !t.reducedMotion, this.destinationList = Object.values(rp).map((l) => ({
      id: l.id,
      label: l.label,
      subtitle: l.subtitle,
      x: l.x,
      y: re(l.x, l.z),
      z: l.z,
      radius: l.radius,
      color: l.color
    })), this.physics = new Qf(), this.physics.terrainHeightFn = re, this.physics.terrainSlopeFn = Go, this.physics.waterLevel = hn, this.audio = new Gf(this.save.muted), this.events = new Kf(!!t.reducedMotion, (l, h) => {
      this.presented && !this.rideActive && !this.activePortal && !this.secretEnding && this.ui.showToast(`Sky — ${h}`, 3400);
    }), t.silentMount || this.audio.init();
    const e = re(xe.x, xe.z);
    this.player = {
      x: xe.x,
      y: e,
      z: xe.z,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: xe.yaw,
      pitch: xe.pitch,
      grounded: !0,
      coyoteTimer: 0.15,
      jumpBufferTimer: 0,
      bobPhase: 0,
      movingSpeed: 0,
      respawning: !1
    }, this.scene = new Ro();
    const n = Ai[this.save.atmosphere] || Ai.midnight;
    this.scene.fog = new ni(n.fog, n.density), this.camera = new $e(66, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 520), this.camera.rotation.order = "YXZ", this.ui = new pp(
      document.body,
      this.destinationList,
      this.save.quality,
      this.save.muted,
      this.save.fragments.length,
      t.assetBase ?? "./",
      {
        onWakeUp: () => this.wakeUp(),
        onToggleMute: () => this.toggleMute(),
        onSetQuality: (l) => this.setQuality(l),
        onSetLumi: (l) => {
          this.save.lumiEnabled = l, this.lumi.setEnabled(l), Xe(this.save), this.ui.showToast(l ? "Companion visible." : "Companion resting.");
        },
        onSetAtmosphere: (l) => this.setAtmosphere(l),
        onToggleLucid: (l) => this.toggleLucidAbility(l),
        onFastTravel: (l) => this.fastTravel(l),
        onResetProgress: () => this.resetProgress(),
        onInteract: () => this.triggerInteract(),
        onWishAction: (l, h, u) => this.handleWishAction(l, h, u),
        onModalToggle: (l) => {
          l && document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.();
        },
        onRequestLook: () => this.requestPointerLook(),
        onExitPortal: () => this.exitProjectUniverse(),
        onPhotoChange: (l, h) => {
          this.camera.fov = l, this.camera.updateProjectionMatrix(), this.ui.canvas.style.filter = h === "none" ? "" : h;
        },
        onPhotoCapture: () => {
          try {
            const l = this.ui.canvas.toDataURL("image/png"), h = document.createElement("a");
            h.href = l, h.download = `beyond-the-iris-${Date.now()}.png`, h.click(), this.ui.showToast("Snapshot saved.");
          } catch {
            this.ui.showToast("Snapshot blocked by browser.");
          }
        },
        onPhotoClose: () => {
          this.photoMode = !1, this.camera.fov = this.baseFov, this.camera.updateProjectionMatrix();
        },
        onInfiniteLoopWake: () => this.wakeUp("infinite-loop"),
        onSkipRide: () => this.finishRide(!0),
        getSave: () => this.save
      }
    ), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments), this.syncLucidUI(), t.silentMount && this.ui.el.classList.add("is-silent-prep");
    try {
      this.renderer = new af({
        canvas: this.ui.canvas,
        antialias: this.save.quality !== "low",
        powerPreference: "high-performance",
        preserveDrawingBuffer: !0
      });
    } catch (l) {
      throw this.audio.dispose(), this.ui.dispose(), l;
    }
    this.ui.canvas.addEventListener("webglcontextlost", this.boundContextLost, !1), this.renderer.toneMapping = 4, this.renderer.toneMappingExposure = n.exposure;
    const i = this.renderer.getContext(), r = i.getExtension("WEBGL_debug_renderer_info"), a = r ? String(i.getParameter(r.UNMASKED_RENDERER_WEBGL) || "") : "";
    this.isSoftwareGL = /swiftshader|llvmpipe|software/i.test(a), (this.save.quality === "high" || this.save.quality === "cinematic") && !this.isSoftwareGL && (this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = 2), this.valley = cp(this.renderer, this.scene, this.save.quality, t.assetBase ?? "./"), this.valley.setUnknownRestoration(this.save.fragments.length), this.save.fragments.forEach((l) => this.valley.setFragmentCollected(l)), this.scene.add(this.valley.root), this.physics.colliders = this.valley.colliders, this.ride = Wf(this.scene);
    const o = mp(), c = gp();
    this.lumiTexs.push(o, c), this.lumi = Zf(o, c, this.save.lumiEnabled), this.lumi.setIslandColor("#E8BC79"), this.scene.add(this.lumi.group, this.lumi.trailPoints), this.isSoftwareGL || this.setupPostProcessing(), this.onResize(), this.bindEvents(), this.isLandscapeLaunch ? (this.rideActive = !0, this.rideElapsed = 0, this.ride.setRideActive(!0), this.lumi.group.visible = !1, this.lumi.trailPoints.visible = !1, this.ride.applyAt(0, this.camera, (l) => this.valley.setAwakeningProgress(l))) : (this.rideActive = !1, this.ride.setRideActive(!1), this.valley.setAwakeningProgress(0.85), this.camera.position.set(this.player.x, this.player.y + Ji, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch);
    try {
      this.renderer.compile(this.scene, this.camera);
    } catch {
    }
    this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.valley.update(0, 0.016, this.tmpPos), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), t.silentMount || this.presentWorld(), window.__IRIS_WORLD__ = {
      getState: () => ({
        x: this.player.x,
        y: this.player.y,
        z: this.player.z,
        yaw: this.player.yaw,
        pitch: this.player.pitch,
        rideActive: this.rideActive,
        rideElapsed: this.rideElapsed,
        fragments: [...this.save.fragments],
        memories: [...this.save.memories],
        achievements: [...this.save.achievements],
        discoveredIslands: [...this.save.discoveredIslands],
        otherSide: this.otherSide,
        inPortal: this.activePortal?.themeId ?? null,
        quality: this.save.quality,
        muted: this.save.muted,
        presented: this.presented,
        ending: this.secretEnding,
        interactable: this.activeInteractable?.id ?? null
      }),
      seekRide: (l) => {
        this.rideActive = !0, this.rideSeekPinned = !0, this.rideElapsed = Math.max(0, Math.min(Ks, l)), this.ui.setRideHud(!0), this.lumi.group.visible = !1, this.lumi.trailPoints.visible = !1, this.ride.applyAt(this.rideElapsed, this.camera, (h) => this.valley.setAwakeningProgress(h)), this.valley.update(this.rideElapsed, 0.016, this.camera.position), this.renderer.render(this.scene, this.camera);
      },
      skipRide: () => this.finishRide(!0),
      teleport: (l, h, u, p = 0, f = 0) => {
        this.rideActive = !1, this.rideSeekPinned = !1, this.ride.setRideActive(!1), this.ui.setRideHud(!1), this.lumi.setEnabled(this.save.lumiEnabled), this.seatedBench = !1, this.player.x = l, this.player.y = h === null ? re(l, u) : h, this.player.z = u, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.yaw = p, this.player.pitch = f, this.camera.position.set(this.player.x, this.player.y + Ji, this.player.z), this.camera.rotation.y = p, this.camera.rotation.x = f, this.renderer.render(this.scene, this.camera);
      },
      collectAll: () => Ne.forEach((l) => this.collectFragment(l)),
      toggleOtherSide: () => this.toggleOtherSide(),
      setQuality: (l) => this.setQuality(l),
      enterPortal: (l) => {
        const h = this.findProjectById(l);
        h && this.enterProjectUniverse(h);
      },
      exitPortal: () => this.exitProjectUniverse(),
      openPassport: () => this.ui.showPassportModal(this.save),
      openBuilder: () => this.ui.showWorkshopBuilderModal(this.opts.config),
      triggerSecretEnding: () => this.startSecretEnding()
    }, this.lastFrameTime = performance.now(), this.rafId = window.requestAnimationFrame((l) => this.loop(l));
  }
  findProjectById(t) {
    return (this.opts.config?.projects ?? []).find((e) => e.id === t);
  }
  finishRide(t = !1) {
    if (!this.rideActive && !t) return;
    this.rideActive = !1, this.rideSeekPinned = !1, this.ride.setRideActive(!1), this.audio.setRideActive(!1), this.valley.setAwakeningProgress(1), this.lumi.setEnabled(this.save.lumiEnabled);
    const e = re(xe.x, xe.z);
    this.player.x = xe.x, this.player.y = e, this.player.z = xe.z, this.player.yaw = xe.yaw, this.player.pitch = xe.pitch, this.camera.fov = this.baseFov, this.camera.updateProjectionMatrix(), this.ui.setRideHud(!1), this.ui.setArrivalHidden(!1), this.ui.showZoneBanner(this.destinationList.find((n) => n.id === "origin") ?? null), this.clockHintTimer !== null && window.clearTimeout(this.clockHintTimer), this.clockHintTimer = window.setTimeout(() => {
      !this.hasMoved && !this.disposed && this.ui.showSpawnControlsHint(!0);
    }, 1800);
  }
  awardAchievement(t, e) {
    this.save.achievements.includes(t) || (this.save.achievements.push(t), Xe(this.save), e && this.ui.showToast(`Achievement — ${e}`, 3200));
  }
  recordMemory(t) {
    this.save.memories.includes(t) || (this.save.memories.push(t), this.save.memories.length >= 6 && this.awardAchievement("memory-keeper", "Keeper of Memories"), Xe(this.save));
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
    const e = t === "auto" ? "midnight" : t;
    this.save.atmosphereAuto = t === "auto", this.save.atmosphere = e;
    const n = Ai[e] || Ai.midnight;
    this.scene.fog instanceof ni && (this.scene.fog.color.set(n.fog), this.scene.fog.density = n.density), this.renderer.toneMappingExposure = n.exposure, this.ui.showAtmosphereLabel(e), Xe(this.save);
  }
  toggleLucidAbility(t) {
    if (!this.save.lucidUnlocked) {
      this.ui.showToast("Gather all 5 Iris Fragments to unlock Lucid Mode.");
      return;
    }
    this.awardAchievement("lucid-dreamer", "Lucid Dreamer"), t === "flight" ? (this.flightMode = !this.flightMode, this.ui.showToast(this.flightMode ? "Flight ON — Space up, C down" : "Flight OFF")) : t === "slow" ? (this.slowTime = !this.slowTime, this.slowTime && this.awardAchievement("time-traveller", "Time Traveller"), this.ui.showToast(this.slowTime ? "Time slowed" : "Normal time restored")) : t === "gravity" ? (this.gravityPulse = !this.gravityPulse, this.flowerWave = 0.02, this.ui.showToast(this.gravityPulse ? "Meadow wave pulsed" : "Settled")) : (this.dreamVision = !this.dreamVision, this.valley.setAwakeningProgress(this.dreamVision ? 1 : 0.72), this.ui.showToast(this.dreamVision ? "Starlight lifted" : "Natural night restored")), this.syncLucidUI();
  }
  toggleOtherSide() {
    if (this.otherSide = !this.otherSide, this.valley.setParallelMode(this.otherSide), this.lumi.setParallelMode(this.otherSide), this.audio.setParallelMode(this.otherSide), this.otherSide)
      this.save.realityShifts += 1, this.recordMemory("mem-other-side"), this.awardAchievement("beyond-reality", "Beyond Reality"), Xe(this.save), this.scene.fog instanceof ni && this.scene.fog.color.set("#14060A"), this.ui.showToast("THE OTHER SIDE — Mirror world inverted", 3800);
    else {
      const t = Ai[this.save.atmosphere] || Ai.midnight;
      this.scene.fog instanceof ni && this.scene.fog.color.set(t.fog), this.ui.showToast("Returned to the valley.");
    }
  }
  enterProjectUniverse(t) {
    this.activePortal && this.exitProjectUniverse(), this.activePortal = tp(t, this.opts.assetBase ?? "./"), this.awardAchievement("observer", "The Observer"), this.recordMemory(`mem-portal-${t.id}`), this.ui.showZoneBanner({ id: `portal-${t.id}`, label: t.title, subtitle: t.category, x: 0, y: 0, z: 0, radius: 1, color: t.accent }), this.ui.showProjectPortalBar(t, this.opts.config), this.ui.setTargetInteractable(null), this.audio.playChime([523.25, 659.25, 987.77]);
  }
  exitProjectUniverse() {
    this.activePortal && (this.activePortal.dispose(), this.activePortal = null, this.ui.showProjectPortalBar(null), this.ui.showZoneBanner(this.destinationList.find((t) => t.id === "archive") ?? null));
  }
  fastTravel(t) {
    const e = this.destinationList.find((r) => r.id === t);
    if (!e) return;
    this.exitProjectUniverse(), this.rideActive && this.finishRide(!0), this.seatedBench = !1;
    const n = e.id === "archive" ? e.x + 6 : e.id === "workshop" ? e.x - 4 : e.x, i = e.id === "origin" ? xe.z : e.id === "unknown" ? e.z + 10 : e.z + 6;
    this.player.x = n, this.player.z = i, this.player.y = re(n, i), this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.yaw = e.id === "archive" ? Math.PI * 0.42 : e.id === "workshop" ? -0.6 : 0, this.player.pitch = -0.04, this.ui.showToast(`Arrived at ${e.label}`);
  }
  presentWorld() {
    if (!(this.presented || this.disposed)) {
      if (this.presented = !0, this.ui.el.classList.remove("is-silent-prep"), this.audio.init(), this.ui.revealScene(), this.rideActive) {
        this.ui.setRideHud(!0), this.audio.setRideActive(!0);
        return;
      }
      this.ui.setRideHud(!1), this.ui.setArrivalHidden(!1), this.ui.showZoneBanner(this.destinationList.find((t) => t.id === "origin") ?? null), this.clockHintTimer = window.setTimeout(() => {
        !this.hasMoved && !this.disposed && this.ui.showSpawnControlsHint(!0);
      }, 2400);
    }
  }
  setMuted(t) {
    this.save.muted = !!t, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), Xe(this.save);
  }
  startSecretEnding() {
    this.disposed || this.secretEnding || this.wakingUp || (this.exitProjectUniverse(), this.secretEnding = !0, this.endingStart = performance.now(), this.save.secretSeen = !0, this.awardAchievement("awakened", "The Awakened"), Xe(this.save), window.__IRIS_MARK_AWAKENED__?.(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.showSpawnControlsHint(!1), this.audio.fadeToSilence(4.2), this.ui.playArrivalTitle("You were never inside my dream.", !!this.opts.reducedMotion));
  }
  setupPostProcessing() {
    if (this.composer && (this.composer.dispose(), this.composer = null, this.bloomPass = null), this.save.quality === "low" || this.opts.reducedMotion) return;
    const t = new sn(window.innerWidth, window.innerHeight, { type: 1016 }), e = new Of(this.renderer, t);
    e.addPass(new kf(this.scene, this.camera));
    const n = this.save.quality === "cinematic" ? 0.16 : this.save.quality === "high" ? 0.12 : 0.08, i = new Di(new ct(window.innerWidth, window.innerHeight), n, 0.36, 1.15);
    e.addPass(i), this.composer = e, this.bloomPass = i;
  }
  getMaxDpr() {
    return this.save.quality === "low" ? 1 : this.save.quality === "medium" ? 1.25 : this.save.quality === "high" ? Math.min(window.devicePixelRatio || 1, 1.65) : Math.min(window.devicePixelRatio || 1, 2);
  }
  onResize() {
    const t = window.innerWidth, e = Math.max(window.innerHeight, 1), n = t / e;
    this.baseFov = n < 1 ? Math.min(82, Math.max(68, Math.round(2 * Math.atan(Math.tan(42 * Math.PI / 180) / n) * 180 / Math.PI))) : 66, this.camera.aspect = n, this.rideActive || (this.camera.fov = this.baseFov), this.camera.updateProjectionMatrix();
    const i = Math.max(0.75, this.getMaxDpr() * this.dprScale);
    this.renderer.setPixelRatio(i), this.renderer.setSize(t, e, !1), this.composer?.setSize(t, e), this.bloomPass?.setSize(t, e), this.ui.updateResponsiveUI(), this.rideActive && this.ui.setRideHud(!0);
  }
  requestPointerLook() {
    if (!(this.ui.isModalOpen() || this.rideActive)) {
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
    t.addEventListener("mousedown", (l) => {
      this.ui.isModalOpen() || this.rideActive || (this.audio.init(), this.isDragging = !0, this.dragX = l.clientX, this.dragY = l.clientY);
    }), window.addEventListener("mouseup", this.boundMouseUp), t.addEventListener("dblclick", () => this.requestPointerLook());
    let e = null, n = 0, i = 0;
    t.addEventListener("touchstart", (l) => {
      if (this.ui.isModalOpen() || this.rideActive) return;
      this.audio.init(), this.ui.enableTouchMode();
      const h = l.changedTouches[0];
      h && (e = h.identifier, n = h.clientX, i = h.clientY);
    }, { passive: !0 }), t.addEventListener("touchmove", (l) => {
      if (!(e === null || this.ui.isModalOpen() || this.rideActive))
        for (let h = 0; h < l.changedTouches.length; h++) {
          const u = l.changedTouches[h];
          u.identifier === e && (this.player.yaw -= (u.clientX - n) * 45e-4, this.player.pitch = Math.max(-1.25, Math.min(1.25, this.player.pitch - (u.clientY - i) * 4e-3)), n = u.clientX, i = u.clientY, this.markMoved());
        }
    }, { passive: !0 });
    const r = () => {
      e = null;
    };
    t.addEventListener("touchend", r, { passive: !0 }), t.addEventListener("touchcancel", r, { passive: !0 });
    let a = null, o = { x: 0, y: 0 };
    this.ui.joystick.addEventListener("touchstart", (l) => {
      this.audio.init();
      const h = this.ui.joystick.getBoundingClientRect();
      o = { x: h.left + h.width / 2, y: h.top + h.height / 2 }, a = l.changedTouches[0]?.identifier ?? null;
    }, { passive: !0 }), this.ui.joystick.addEventListener("touchmove", (l) => {
      for (let h = 0; h < l.changedTouches.length; h++) {
        const u = l.changedTouches[h];
        if (u.identifier === a) {
          const p = Math.max(-40, Math.min(40, u.clientX - o.x)), f = Math.max(-40, Math.min(40, u.clientY - o.y));
          this.ui.joystickKnob.style.transform = `translate(${p}px, ${f}px)`, this.joyVec.x = p / 40, this.joyVec.y = -f / 40, this.markMoved();
        }
      }
    }, { passive: !0 });
    const c = () => {
      a = null, this.joyVec.x = 0, this.joyVec.y = 0, this.ui.joystickKnob.style.transform = "";
    };
    this.ui.joystick.addEventListener("touchend", c, { passive: !0 }), this.ui.joystick.addEventListener("touchcancel", c, { passive: !0 }), this.ui.el.querySelector('[data-touch="jump"]')?.addEventListener("touchstart", () => {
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
    if (!(this.ui.isModalOpen() || !this.presented || this.rideActive || this.secretEnding || this.seatedBench)) {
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
    if (this.rideActive) {
      e === "Space" || e === "Enter" ? (t.preventDefault(), this.finishRide(!0)) : e === "Escape" ? (t.preventDefault(), this.wakeUp()) : e === "KeyM" && this.toggleMute();
      return;
    }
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
    n && ["INPUT", "TEXTAREA", "SELECT"].includes(n.tagName) || !this.presented || this.secretEnding || (this.keys.add(e), ["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e) && (this.seatedBench = !1, this.markMoved()), e === "KeyE" ? this.triggerInteract() : e === "KeyM" ? this.ui.toggleMap() : e === "KeyL" ? (this.lumi.summon(this.tmpPos, this.player.yaw), this.audio.playLumiChime()) : e === "KeyP" ? (this.photoMode = !this.photoMode, this.ui.setPhotoMode(this.photoMode)) : e === "KeyF" ? this.toggleLucidAbility("flight") : e === "KeyT" ? this.toggleLucidAbility("slow") : e === "KeyG" ? this.toggleLucidAbility("gravity") : e === "KeyV" && this.toggleLucidAbility("vision"));
  }
  onKeyUp(t) {
    this.keys.delete(t.code);
  }
  markMoved() {
    this.hasMoved || (this.hasMoved = !0, this.ui.dimControlsHint(), this.audio.init());
  }
  toggleMute() {
    this.save.muted = !this.save.muted, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), Xe(this.save), this.opts.onMuteChange?.(this.save.muted);
  }
  setQuality(t) {
    this.save.quality = t, this.dprScale = 1, this.ui.setQuality(t), this.isSoftwareGL || (this.renderer.shadowMap.enabled = t === "high" || t === "cinematic", this.setupPostProcessing()), this.onResize(), Xe(this.save), this.ui.showToast(`Graphics: ${t.toUpperCase()}`);
  }
  resetProgress() {
    this.save.fragments = [], this.save.memories = [], this.save.echoCrystals = [], this.save.realityShifts = 0, this.save.secretUnlocked = !1, this.save.secretSeen = !1, this.save.lucidUnlocked = !1, this.save.wishesSent = 0, this.save.achievements = ["first-awakening"], this.flightMode = !1, this.slowTime = !1, this.gravityPulse = !1, this.dreamVision = !1, Xe(this.save), this.valley.setUnknownRestoration(0), this.ui.setFragmentCount(0, []), this.syncLucidUI(), this.ui.showToast("Dream progress reset cleanly.");
  }
  collectFragment(t) {
    if (this.save.fragments.includes(t)) return;
    this.save.fragments.push(t), this.valley.setFragmentCollected(t), this.valley.setUnknownRestoration(this.save.fragments.length), this.flowerWave = 0.02, this.audio.playFragmentUnlock(), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments);
    const e = this.save.fragments.length;
    e >= Ne.length ? (this.save.secretUnlocked = !0, this.save.lucidUnlocked = !0, this.awardAchievement("collector", "The Collector"), this.syncLucidUI(), this.ui.showToast("5/5 — The Unknown Gate opens & Lucid Mode unlocked!", 4600)) : this.ui.showToast(`Fragment gathered (${e}/${Ne.length})`), Xe(this.save);
  }
  handleWishAction(t, e, n) {
    const i = this.opts.config?.contact?.email ?? "dakshitunoffical@gmail.com", r = `Wish / Enquiry from ${e} (Beyond the Iris)`, a = `Hi Dakshit,

Name: ${e}
Message:
${n}

— Sent from Beyond the Iris (dakshit.xyz)`;
    t === "mailto" ? (window.location.href = `mailto:${i}?subject=${encodeURIComponent(r)}&body=${encodeURIComponent(a)}`, this.ui.showToast("Email draft opened.")) : (navigator.clipboard?.writeText(`To: ${i}
Subject: ${r}

${a}`).catch(() => {
    }), this.ui.showToast(`Copied for ${i}.`)), this.save.wishesSent += 1, this.awardAchievement("stargazer", "Stargazer"), Xe(this.save), this.audio.playWishRise(), this.flowerWave = 0.02, this.ui.closeModal();
  }
  triggerInteract() {
    if (this.ui.isModalOpen() || !this.activeInteractable) return;
    const t = this.activeInteractable;
    switch (this.audio.init(), t.type) {
      case "origin-tree":
        this.recordMemory("mem-tree"), this.audio.playChime(), this.ui.showOriginModal(this.opts.config);
        break;
      case "origin-bench":
        this.seatedBench = !this.seatedBench, this.recordMemory("mem-bench"), this.awardAchievement("stargazer", "Stargazer"), this.ui.showToast(this.seatedBench ? "Overlooking the valley — press any move key to stand." : "Stood up.");
        break;
      case "project": {
        const e = String(t.payload?.projectId ?? ""), n = t.payload?.project ?? this.findProjectById(e);
        n && this.enterProjectUniverse(n);
        break;
      }
      case "workshop-builder":
        this.recordMemory("mem-builder"), this.audio.playChime(), this.ui.showWorkshopBuilderModal(this.opts.config);
        break;
      case "wishing-well":
        this.audio.playChime([440, 554.37, 659.25]), this.ui.showWishingWellModal(this.opts.config);
        break;
      case "fragment":
        this.collectFragment(String(t.payload?.fragmentId ?? t.id));
        break;
      case "unknown-door":
        this.save.fragments.length >= Ne.length ? (this.audio.playFragmentUnlock(), this.startSecretEnding()) : (this.audio.playChime([220, 261.63, 329.63]), this.ui.showUnknownDoorModal(this.save.fragments));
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
    if (this.rideActive && (this.presented && !this.rideSeekPinned && (this.rideElapsed += e, this.rideElapsed >= Ks && this.finishRide(!1)), this.rideActive)) {
      this.ride.applyAt(this.rideElapsed, this.camera, (r) => this.valley.setAwakeningProgress(r)), this.valley.update(n, e, this.camera.position), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), this.readyFired || (this.readyFired = !0, this.opts.onReady?.()), this.rafId = window.requestAnimationFrame((r) => this.loop(r));
      return;
    }
    if (this.secretEnding) {
      const r = this.opts.reducedMotion ? 900 : 4800, a = Math.min(1, (t - this.endingStart) / r), o = 1 - Math.pow(1 - a, 2.2);
      if (this.camera.position.set(14, re(14, -94) + 5 + o * 36, -86 + o * 96), this.camera.lookAt(4, 24, -158), this.camera.fov = this.baseFov + o * 14, this.camera.updateProjectionMatrix(), this.valley.update(n, e, this.camera.position), a > 0.8 && this.ui.fadeToDark(), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), a >= 1) {
        const c = this.save.muted;
        this.dispose(), this.opts.onWakeUp?.({ muted: c, secretSeen: !0, ending: "hidden-truth" });
        return;
      }
      this.rafId = window.requestAnimationFrame((c) => this.loop(c));
      return;
    }
    if (this.wakingUp) {
      const r = Math.min(1, (t - this.wakeStart) / (this.opts.reducedMotion ? 320 : 880));
      if (this.camera.fov = this.baseFov + r * 18, this.camera.updateProjectionMatrix(), this.valley.update(n, e, this.camera.position), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), r >= 1) {
        const a = this.save.muted;
        this.dispose(), this.opts.onWakeUp?.({ muted: a, secretSeen: !1, ending: "awakening" });
        return;
      }
      this.rafId = window.requestAnimationFrame((a) => this.loop(a));
      return;
    }
    if (this.events.tick(e), this.flowerWave > 0 && (this.flowerWave += e * 0.42, this.flowerWave > 1.6 && (this.flowerWave = 0), this.valley.setFlowerWave(this.flowerWave)), this.fpsSamples.push(e), this.fpsSamples.length >= 60) {
      const r = this.fpsSamples.reduce((a, o) => a + o, 0) / this.fpsSamples.length;
      this.fpsSamples = [], r > 0.036 && this.dprScale > 0.76 && (this.dprScale = Math.max(0.76, this.dprScale - 0.12), this.onResize());
    }
    if (this.presented && !this.ui.isModalOpen() && !this.seatedBench) {
      const r = (this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0) - (this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0) + this.joyVec.y, a = (this.keys.has("KeyD") || this.keys.has("ArrowRight") ? 1 : 0) - (this.keys.has("KeyA") || this.keys.has("ArrowLeft") ? 1 : 0) + this.joyVec.x;
      if (this.flightMode) {
        const o = this.keys.has("ShiftLeft") ? 18 : 11;
        this.player.x += (-Math.sin(this.player.yaw) * r + Math.cos(this.player.yaw) * a) * o * e, this.player.z += (-Math.cos(this.player.yaw) * r - Math.sin(this.player.yaw) * a) * o * e, this.keys.has("Space") && (this.player.y += 9 * e), this.keys.has("KeyC") && (this.player.y -= 9 * e), this.player.y = Math.max(hn + 1, Math.min(48, this.player.y)), this.player.movingSpeed = Math.hypot(r, a) * o;
      } else
        this.physics.step(this.player, {
          forward: Math.max(-1, Math.min(1, r)),
          right: Math.max(-1, Math.min(1, a)),
          sprint: this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touchSprint,
          jumpPressed: this.keys.has("Space") || this.touchJump
        }, e, () => {
          this.player.x = xe.x, this.player.z = xe.z, this.player.y = re(xe.x, xe.z), this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.respawning = !1;
        });
    }
    if (this.stillSeconds = this.player.movingSpeed < 0.25 && this.presented ? this.stillSeconds + e : 0, this.seatedBench)
      this.camera.position.lerp(new C(this.valley.benchWorldPos.x, this.valley.benchWorldPos.y + 1.38, this.valley.benchWorldPos.z), Math.min(1, e * 3)), this.camera.lookAt(-2, 0.5, -42);
    else {
      const r = !this.flightMode && this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion ? Math.sin(this.player.bobPhase) * 0.05 : Math.sin(n * 1.1) * 0.014;
      this.camera.position.set(this.player.x, this.player.y + Ji + r, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch;
    }
    this.tmpPos.set(this.player.x, this.player.y, this.player.z);
    const i = this.slowTime ? 0.25 : 1;
    if (this.valley.update(n * i, e * i, this.tmpPos), this.lumi.update(n, e, this.tmpPos, this.player.yaw, this.player.movingSpeed, this.stillSeconds, () => this.audio.playLumiChime()), this.presented) {
      this.audio.updateListener(this.player.x, this.player.y + Ji, this.player.z, -Math.sin(this.player.yaw), -Math.cos(this.player.yaw)), this.audio.tickFootsteps(e, this.flightMode ? 0 : this.player.movingSpeed, this.player.grounded);
      let r = null, a = 1 / 0;
      for (const l of this.destinationList) {
        const h = Math.hypot(this.player.x - l.x, this.player.z - l.z);
        h <= l.radius + 4 && h < a && (a = h, r = l);
      }
      r && (this.ui.showZoneBanner(r), this.lumi.setIslandColor(r.color), Hs.includes(r.id) && !this.save.discoveredIslands.includes(r.id) && (this.save.discoveredIslands.push(r.id), this.save.discoveredIslands.filter((h) => Hs.includes(h)).length >= Hs.length && this.awardAchievement("wanderer", "The Wanderer"), Xe(this.save))), this.ui.updateMap(this.player.x, this.player.z, this.player.yaw), this.lookFwd.set(-Math.sin(this.player.yaw), 0, -Math.cos(this.player.yaw)).normalize();
      let o = null, c = 1 / 0;
      for (const l of this.valley.interactables) {
        if (!l.active) continue;
        const h = Math.hypot(this.player.x - l.x, this.player.y + 1.2 - l.y, this.player.z - l.z);
        if (h > l.radius) continue;
        this.toItem.set(l.x - this.player.x, 0, l.z - this.player.z);
        const u = this.toItem.length(), p = u > 0.3 ? this.toItem.divideScalar(u).dot(this.lookFwd) : 1;
        if (p < 0.05 && h > 2) continue;
        const f = h * (1.25 - p * 0.45);
        f < c && (c = f, o = l);
      }
      if (o?.id === "unknown-door") {
        const l = Math.max(0, Ne.length - this.save.fragments.length);
        o = {
          ...o,
          prompt: l === 0 ? "Unseal The Unknown Gate" : `Collect ${l} more Fragment${l === 1 ? "" : "s"} (${this.save.fragments.length}/${Ne.length})`
        };
      }
      this.activeInteractable = o, this.ui.setTargetInteractable(o);
    }
    this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), this.readyFired || (this.readyFired = !0, this.opts.onReady?.()), this.rafId = window.requestAnimationFrame((r) => this.loop(r));
  }
  wakeUp(t = "awakening") {
    this.disposed || this.wakingUp || this.secretEnding || (this.exitProjectUniverse(), this.wakingUp = !0, this.wakeStart = performance.now(), this.audio.setRideActive(!1), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.audio.playPortalWhoosh(!0), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setRideHud(!1), this.ui.setArrivalHidden(!0), this.ui.fadeToDark());
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.exitProjectUniverse(), window.cancelAnimationFrame(this.rafId), this.clockHintTimer !== null && window.clearTimeout(this.clockHintTimer), window.removeEventListener("keydown", this.boundKeyDown), window.removeEventListener("keyup", this.boundKeyUp), window.removeEventListener("resize", this.boundResize), document.removeEventListener("pointerlockchange", this.boundPointerLockChange), document.removeEventListener("mousemove", this.boundMouseMove), window.removeEventListener("mouseup", this.boundMouseUp), this.ui.canvas.removeEventListener("webglcontextlost", this.boundContextLost), this.ride.dispose(), this.valley.dispose(), this.lumi.dispose(), this.lumiTexs.forEach((t) => t.dispose()), this.audio.dispose(), this.composer?.dispose(), this.renderer.dispose(), this.ui.dispose(), delete window.__IRIS_WORLD__);
  }
}
function _p() {
  if (typeof window > "u" || typeof document > "u") return !1;
  try {
    const t = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: !1 });
    return !!(t && typeof WebGL2RenderingContext < "u" && t instanceof WebGL2RenderingContext);
  } catch {
    return !1;
  }
}
function yp() {
  return _p();
}
function Mp(s) {
  return new vp(s);
}
export {
  _p as isWebGL2Available,
  yp as isWebGLAvailable,
  Mp as launchDreamWorld
};
