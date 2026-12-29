/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Pe = "srgb", os = "srgb-linear", $r = "linear", Me = "srgb";
const vl = "300 es";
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
const Ke = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], _a = Math.PI / 180, eo = 180 / Math.PI;
function ni() {
  const s = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Ke[s & 255] + Ke[s >> 8 & 255] + Ke[s >> 16 & 255] + Ke[s >> 24 & 255] + "-" + Ke[t & 255] + Ke[t >> 8 & 255] + "-" + Ke[t >> 16 & 15 | 64] + Ke[t >> 24 & 255] + "-" + Ke[e & 63 | 128] + Ke[e >> 8 & 255] + "-" + Ke[e >> 16 & 255] + Ke[e >> 24 & 255] + Ke[n & 255] + Ke[n >> 8 & 255] + Ke[n >> 16 & 255] + Ke[n >> 24 & 255]).toLowerCase();
}
function Oe(s, t, e) {
  return Math.max(t, Math.min(e, s));
}
function Sh(s, t) {
  return (s % t + t) % t;
}
function xa(s, t, e) {
  return (1 - e) * s + e * t;
}
function Rn(s, t) {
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
function ye(s, t) {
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
    return Math.acos(Oe(n, -1, 1));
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
  constructor(t, e, n, i, r, a, o, l, c) {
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
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], f = n[5], v = n[8], g = i[0], m = i[3], p = i[6], w = i[1], y = i[4], x = i[7], I = i[2], C = i[5], R = i[8];
    return r[0] = a * g + o * w + l * I, r[3] = a * m + o * y + l * C, r[6] = a * p + o * x + l * R, r[1] = c * g + h * w + u * I, r[4] = c * m + h * y + u * C, r[7] = c * p + h * x + u * R, r[2] = d * g + f * w + v * I, r[5] = d * m + f * y + v * C, r[8] = d * p + f * x + v * R, this;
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
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = h * a - o * c, d = o * l - h * r, f = c * r - a * l, v = e * u + n * d + i * f;
    if (v === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const g = 1 / v;
    return t[0] = u * g, t[1] = (i * c - h * n) * g, t[2] = (o * n - i * a) * g, t[3] = d * g, t[4] = (h * e - i * l) * g, t[5] = (i * r - o * e) * g, t[6] = f * g, t[7] = (n * l - c * e) * g, t[8] = (a * e - n * r) * g, this;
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
    return this.premultiply(Ma.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(Ma.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(Ma.makeTranslation(t, e)), this;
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
const Ma = /* @__PURE__ */ new $t();
function Fc(s) {
  for (let t = s.length - 1; t >= 0; --t)
    if (s[t] >= 65535) return !0;
  return !1;
}
function Gs(s) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s);
}
function wh() {
  const s = Gs("canvas");
  return s.style.display = "block", s;
}
const _l = {};
function Us(s) {
  s in _l || (_l[s] = !0, console.warn(s));
}
function Eh(s, t, e) {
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
function bh(s) {
  const t = s.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function Th(s) {
  const t = s.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const oe = {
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
  convert: function(s, t, e) {
    return this.enabled === !1 || t === e || !t || !e || (this.spaces[t].transfer === Me && (s.r = Gn(s.r), s.g = Gn(s.g), s.b = Gn(s.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (s.applyMatrix3(this.spaces[t].toXYZ), s.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === Me && (s.r = is(s.r), s.g = is(s.g), s.b = is(s.b))), s;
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
    return s === "" ? $r : this.spaces[s].transfer;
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
function Gn(s) {
  return s < 0.04045 ? s * 0.0773993808 : Math.pow(s * 0.9478672986 + 0.0521327014, 2.4);
}
function is(s) {
  return s < 31308e-7 ? s * 12.92 : 1.055 * Math.pow(s, 0.41666) - 0.055;
}
const xl = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], Ml = [0.2126, 0.7152, 0.0722], yl = [0.3127, 0.329], Sl = /* @__PURE__ */ new $t().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), wl = /* @__PURE__ */ new $t().set(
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
oe.define({
  [os]: {
    primaries: xl,
    whitePoint: yl,
    transfer: $r,
    toXYZ: Sl,
    fromXYZ: wl,
    luminanceCoefficients: Ml,
    workingColorSpaceConfig: { unpackColorSpace: Pe },
    outputColorSpaceConfig: { drawingBufferColorSpace: Pe }
  },
  [Pe]: {
    primaries: xl,
    whitePoint: yl,
    transfer: Me,
    toXYZ: Sl,
    fromXYZ: wl,
    luminanceCoefficients: Ml,
    outputColorSpaceConfig: { drawingBufferColorSpace: Pe }
  }
});
let Ni;
class Ah {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      Ni === void 0 && (Ni = Gs("canvas")), Ni.width = t.width, Ni.height = t.height;
      const n = Ni.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = Ni;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = Gs("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const i = n.getImageData(0, 0, t.width, t.height), r = i.data;
      for (let a = 0; a < r.length; a++)
        r[a] = Gn(r[a] / 255) * 255;
      return n.putImageData(i, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(Gn(e[n] / 255) * 255) : e[n] = Gn(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let Ch = 0;
class Ic {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Ch++ }), this.uuid = ni(), this.data = t, this.dataReady = !0, this.version = 0;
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
          i[a].isDataTexture ? r.push(ya(i[a].image)) : r.push(ya(i[a]));
      } else
        r = ya(i);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function ya(s) {
  return typeof HTMLImageElement < "u" && s instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s instanceof ImageBitmap ? Ah.getDataURL(s) : s.data ? {
    data: Array.from(s.data),
    width: s.width,
    height: s.height,
    type: s.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Rh = 0;
class Xe extends ls {
  constructor(t = Xe.DEFAULT_IMAGE, e = Xe.DEFAULT_MAPPING, n = 1001, i = 1001, r = 1006, a = 1008, o = 1023, l = 1009, c = Xe.DEFAULT_ANISOTROPY, h = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Rh++ }), this.uuid = ni(), this.name = "", this.source = new Ic(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new at(0, 0), this.repeat = new at(1, 1), this.center = new at(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new $t(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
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
Xe.DEFAULT_IMAGE = null;
Xe.DEFAULT_MAPPING = 300;
Xe.DEFAULT_ANISOTROPY = 1;
class le {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    le.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = i;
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
    const l = t.elements, c = l[0], h = l[4], u = l[8], d = l[1], f = l[5], v = l[9], g = l[2], m = l[6], p = l[10];
    if (Math.abs(h - d) < 0.01 && Math.abs(u - g) < 0.01 && Math.abs(v - m) < 0.01) {
      if (Math.abs(h + d) < 0.1 && Math.abs(u + g) < 0.1 && Math.abs(v + m) < 0.1 && Math.abs(c + f + p - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const y = (c + 1) / 2, x = (f + 1) / 2, I = (p + 1) / 2, C = (h + d) / 4, R = (u + g) / 4, D = (v + m) / 4;
      return y > x && y > I ? y < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(y), i = C / n, r = R / n) : x > I ? x < 0.01 ? (n = 0.707106781, i = 0, r = 0.707106781) : (i = Math.sqrt(x), n = C / i, r = D / i) : I < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(I), n = R / r, i = D / r), this.set(n, i, r, e), this;
    }
    let w = Math.sqrt((m - v) * (m - v) + (u - g) * (u - g) + (d - h) * (d - h));
    return Math.abs(w) < 1e-3 && (w = 1), this.x = (m - v) / w, this.y = (u - g) / w, this.z = (d - h) / w, this.w = Math.acos((c + f + p - 1) / 2), this;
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
class Ph extends ls {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new le(0, 0, t, e), this.scissorTest = !1, this.viewport = new le(0, 0, t, e);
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
    const r = new Xe(i, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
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
    return this.texture.source = new Ic(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class pn extends Ph {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class Uc extends Xe {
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
class Dh extends Xe {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Vs {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = i;
  }
  static slerpFlat(t, e, n, i, r, a, o) {
    let l = n[i + 0], c = n[i + 1], h = n[i + 2], u = n[i + 3];
    const d = r[a + 0], f = r[a + 1], v = r[a + 2], g = r[a + 3];
    if (o === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (o === 1) {
      t[e + 0] = d, t[e + 1] = f, t[e + 2] = v, t[e + 3] = g;
      return;
    }
    if (u !== g || l !== d || c !== f || h !== v) {
      let m = 1 - o;
      const p = l * d + c * f + h * v + u * g, w = p >= 0 ? 1 : -1, y = 1 - p * p;
      if (y > Number.EPSILON) {
        const I = Math.sqrt(y), C = Math.atan2(I, p * w);
        m = Math.sin(m * C) / I, o = Math.sin(o * C) / I;
      }
      const x = o * w;
      if (l = l * m + d * x, c = c * m + f * x, h = h * m + v * x, u = u * m + g * x, m === 1 - o) {
        const I = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= I, c *= I, h *= I, u *= I;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, i, r, a) {
    const o = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], u = r[a], d = r[a + 1], f = r[a + 2], v = r[a + 3];
    return t[e] = o * v + h * u + l * f - c * d, t[e + 1] = l * v + h * d + c * u - o * f, t[e + 2] = c * v + h * f + o * d - l * u, t[e + 3] = h * v - o * u - l * d - c * f, t;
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
    const n = t._x, i = t._y, r = t._z, a = t._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(i / 2), u = o(r / 2), d = l(n / 2), f = l(i / 2), v = l(r / 2);
    switch (a) {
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
      const f = 0.5 / Math.sqrt(d + 1);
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
    return 2 * Math.acos(Math.abs(Oe(this.dot(t), -1, 1)));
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
    return this.applyQuaternion(El.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(El.setFromAxisAngle(t, e));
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
    return Sa.copy(this).projectOnVector(t), this.sub(Sa);
  }
  reflect(t) {
    return this.sub(Sa.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Oe(n, -1, 1));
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
const Sa = /* @__PURE__ */ new T(), El = /* @__PURE__ */ new Vs();
class Si {
  constructor(t = new T(1 / 0, 1 / 0, 1 / 0), e = new T(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(xn.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(xn.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = xn.copy(e).multiplyScalar(0.5);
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
          t.isMesh === !0 ? t.getVertexPosition(a, xn) : xn.fromBufferAttribute(r, a), xn.applyMatrix4(t.matrixWorld), this.expandByPoint(xn);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), ur.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), ur.copy(n.boundingBox)), ur.applyMatrix4(t.matrixWorld), this.union(ur);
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
    return this.clampPoint(t.center, xn), xn.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(ws), dr.subVectors(this.max, ws), Bi.subVectors(t.a, ws), zi.subVectors(t.b, ws), Oi.subVectors(t.c, ws), Yn.subVectors(zi, Bi), $n.subVectors(Oi, zi), hi.subVectors(Bi, Oi);
    let e = [
      0,
      -Yn.z,
      Yn.y,
      0,
      -$n.z,
      $n.y,
      0,
      -hi.z,
      hi.y,
      Yn.z,
      0,
      -Yn.x,
      $n.z,
      0,
      -$n.x,
      hi.z,
      0,
      -hi.x,
      -Yn.y,
      Yn.x,
      0,
      -$n.y,
      $n.x,
      0,
      -hi.y,
      hi.x,
      0
    ];
    return !wa(e, Bi, zi, Oi, dr) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !wa(e, Bi, zi, Oi, dr)) ? !1 : (fr.crossVectors(Yn, $n), e = [fr.x, fr.y, fr.z], wa(e, Bi, zi, Oi, dr));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, xn).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(xn).length() * 0.5), t;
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
], xn = /* @__PURE__ */ new T(), ur = /* @__PURE__ */ new Si(), Bi = /* @__PURE__ */ new T(), zi = /* @__PURE__ */ new T(), Oi = /* @__PURE__ */ new T(), Yn = /* @__PURE__ */ new T(), $n = /* @__PURE__ */ new T(), hi = /* @__PURE__ */ new T(), ws = /* @__PURE__ */ new T(), dr = /* @__PURE__ */ new T(), fr = /* @__PURE__ */ new T(), ui = /* @__PURE__ */ new T();
function wa(s, t, e, n, i) {
  for (let r = 0, a = s.length - 3; r <= a; r += 3) {
    ui.fromArray(s, r);
    const o = i.x * Math.abs(ui.x) + i.y * Math.abs(ui.y) + i.z * Math.abs(ui.z), l = t.dot(ui), c = e.dot(ui), h = n.dot(ui);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o)
      return !1;
  }
  return !0;
}
const Lh = /* @__PURE__ */ new Si(), Es = /* @__PURE__ */ new T(), Ea = /* @__PURE__ */ new T();
class wi {
  constructor(t = new T(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : Lh.setFromPoints(t).getCenter(n);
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
    Es.subVectors(t, this.center);
    const e = Es.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), i = (n - this.radius) * 0.5;
      this.center.addScaledVector(Es, i / n), this.radius += i;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Ea.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Es.copy(t.center).add(Ea)), this.expandByPoint(Es.copy(t.center).sub(Ea))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Nn = /* @__PURE__ */ new T(), ba = /* @__PURE__ */ new T(), pr = /* @__PURE__ */ new T(), Kn = /* @__PURE__ */ new T(), Ta = /* @__PURE__ */ new T(), mr = /* @__PURE__ */ new T(), Aa = /* @__PURE__ */ new T();
class lo {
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
  distanceSqToSegment(t, e, n, i) {
    ba.copy(t).add(e).multiplyScalar(0.5), pr.copy(e).sub(t).normalize(), Kn.copy(this.origin).sub(ba);
    const r = t.distanceTo(e) * 0.5, a = -this.direction.dot(pr), o = Kn.dot(this.direction), l = -Kn.dot(pr), c = Kn.lengthSq(), h = Math.abs(1 - a * a);
    let u, d, f, v;
    if (h > 0)
      if (u = a * l - o, d = a * o - l, v = r * h, u >= 0)
        if (d >= -v)
          if (d <= v) {
            const g = 1 / h;
            u *= g, d *= g, f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * l) + c;
          } else
            d = r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
        else
          d = -r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
      else
        d <= -v ? (u = Math.max(0, -(-a * r + o)), d = u > 0 ? -r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c) : d <= v ? (u = 0, d = Math.min(Math.max(-r, -l), r), f = d * (d + 2 * l) + c) : (u = Math.max(0, -(a * r + o)), d = u > 0 ? r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c);
    else
      d = a > 0 ? -r : r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(ba).addScaledVector(pr, d), f;
  }
  intersectSphere(t, e) {
    Nn.subVectors(t.center, this.origin);
    const n = Nn.dot(this.direction), i = Nn.dot(Nn) - n * n, r = t.radius * t.radius;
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
    return this.intersectBox(t, Nn) !== null;
  }
  intersectTriangle(t, e, n, i, r) {
    Ta.subVectors(e, t), mr.subVectors(n, t), Aa.crossVectors(Ta, mr);
    let a = this.direction.dot(Aa), o;
    if (a > 0) {
      if (i) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    Kn.subVectors(this.origin, t);
    const l = o * this.direction.dot(mr.crossVectors(Kn, mr));
    if (l < 0)
      return null;
    const c = o * this.direction.dot(Ta.cross(Kn));
    if (c < 0 || l + c > a)
      return null;
    const h = -o * Kn.dot(Aa);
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
  constructor(t, e, n, i, r, a, o, l, c, h, u, d, f, v, g, m) {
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
    ], t !== void 0 && this.set(t, e, n, i, r, a, o, l, c, h, u, d, f, v, g, m);
  }
  set(t, e, n, i, r, a, o, l, c, h, u, d, f, v, g, m) {
    const p = this.elements;
    return p[0] = t, p[4] = e, p[8] = n, p[12] = i, p[1] = r, p[5] = a, p[9] = o, p[13] = l, p[2] = c, p[6] = h, p[10] = u, p[14] = d, p[3] = f, p[7] = v, p[11] = g, p[15] = m, this;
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
    const e = this.elements, n = t.elements, i = 1 / ki.setFromMatrixColumn(t, 0).length(), r = 1 / ki.setFromMatrixColumn(t, 1).length(), a = 1 / ki.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, i = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const d = a * h, f = a * u, v = o * h, g = o * u;
      e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = f + v * c, e[5] = d - g * c, e[9] = -o * l, e[2] = g - d * c, e[6] = v + f * c, e[10] = a * l;
    } else if (t.order === "YXZ") {
      const d = l * h, f = l * u, v = c * h, g = c * u;
      e[0] = d + g * o, e[4] = v * o - f, e[8] = a * c, e[1] = a * u, e[5] = a * h, e[9] = -o, e[2] = f * o - v, e[6] = g + d * o, e[10] = a * l;
    } else if (t.order === "ZXY") {
      const d = l * h, f = l * u, v = c * h, g = c * u;
      e[0] = d - g * o, e[4] = -a * u, e[8] = v + f * o, e[1] = f + v * o, e[5] = a * h, e[9] = g - d * o, e[2] = -a * c, e[6] = o, e[10] = a * l;
    } else if (t.order === "ZYX") {
      const d = a * h, f = a * u, v = o * h, g = o * u;
      e[0] = l * h, e[4] = v * c - f, e[8] = d * c + g, e[1] = l * u, e[5] = g * c + d, e[9] = f * c - v, e[2] = -c, e[6] = o * l, e[10] = a * l;
    } else if (t.order === "YZX") {
      const d = a * l, f = a * c, v = o * l, g = o * c;
      e[0] = l * h, e[4] = g - d * u, e[8] = v * u + f, e[1] = u, e[5] = a * h, e[9] = -o * h, e[2] = -c * h, e[6] = f * u + v, e[10] = d - g * u;
    } else if (t.order === "XZY") {
      const d = a * l, f = a * c, v = o * l, g = o * c;
      e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = d * u + g, e[5] = a * h, e[9] = f * u - v, e[2] = v * u - f, e[6] = o * h, e[10] = g * u + d;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(Fh, t, Ih);
  }
  lookAt(t, e, n) {
    const i = this.elements;
    return an.subVectors(t, e), an.lengthSq() === 0 && (an.z = 1), an.normalize(), Zn.crossVectors(n, an), Zn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? an.x += 1e-4 : an.z += 1e-4, an.normalize(), Zn.crossVectors(n, an)), Zn.normalize(), gr.crossVectors(an, Zn), i[0] = Zn.x, i[4] = gr.x, i[8] = an.x, i[1] = Zn.y, i[5] = gr.y, i[9] = an.y, i[2] = Zn.z, i[6] = gr.z, i[10] = an.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], f = n[13], v = n[2], g = n[6], m = n[10], p = n[14], w = n[3], y = n[7], x = n[11], I = n[15], C = i[0], R = i[4], D = i[8], b = i[12], S = i[1], L = i[5], W = i[9], H = i[13], K = i[2], nt = i[6], Z = i[10], ot = i[14], Y = i[3], ht = i[7], _t = i[11], Dt = i[15];
    return r[0] = a * C + o * S + l * K + c * Y, r[4] = a * R + o * L + l * nt + c * ht, r[8] = a * D + o * W + l * Z + c * _t, r[12] = a * b + o * H + l * ot + c * Dt, r[1] = h * C + u * S + d * K + f * Y, r[5] = h * R + u * L + d * nt + f * ht, r[9] = h * D + u * W + d * Z + f * _t, r[13] = h * b + u * H + d * ot + f * Dt, r[2] = v * C + g * S + m * K + p * Y, r[6] = v * R + g * L + m * nt + p * ht, r[10] = v * D + g * W + m * Z + p * _t, r[14] = v * b + g * H + m * ot + p * Dt, r[3] = w * C + y * S + x * K + I * Y, r[7] = w * R + y * L + x * nt + I * ht, r[11] = w * D + y * W + x * Z + I * _t, r[15] = w * b + y * H + x * ot + I * Dt, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], i = t[8], r = t[12], a = t[1], o = t[5], l = t[9], c = t[13], h = t[2], u = t[6], d = t[10], f = t[14], v = t[3], g = t[7], m = t[11], p = t[15];
    return v * (+r * l * u - i * c * u - r * o * d + n * c * d + i * o * f - n * l * f) + g * (+e * l * f - e * c * d + r * a * d - i * a * f + i * c * h - r * l * h) + m * (+e * c * u - e * o * f - r * a * u + n * a * f + r * o * h - n * c * h) + p * (-i * o * h - e * l * u + e * o * d + i * a * u - n * a * d + n * l * h);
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
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = t[9], d = t[10], f = t[11], v = t[12], g = t[13], m = t[14], p = t[15], w = u * m * c - g * d * c + g * l * f - o * m * f - u * l * p + o * d * p, y = v * d * c - h * m * c - v * l * f + a * m * f + h * l * p - a * d * p, x = h * g * c - v * u * c + v * o * f - a * g * f - h * o * p + a * u * p, I = v * u * l - h * g * l - v * o * d + a * g * d + h * o * m - a * u * m, C = e * w + n * y + i * x + r * I;
    if (C === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const R = 1 / C;
    return t[0] = w * R, t[1] = (g * d * r - u * m * r - g * i * f + n * m * f + u * i * p - n * d * p) * R, t[2] = (o * m * r - g * l * r + g * i * c - n * m * c - o * i * p + n * l * p) * R, t[3] = (u * l * r - o * d * r - u * i * c + n * d * c + o * i * f - n * l * f) * R, t[4] = y * R, t[5] = (h * m * r - v * d * r + v * i * f - e * m * f - h * i * p + e * d * p) * R, t[6] = (v * l * r - a * m * r - v * i * c + e * m * c + a * i * p - e * l * p) * R, t[7] = (a * d * r - h * l * r + h * i * c - e * d * c - a * i * f + e * l * f) * R, t[8] = x * R, t[9] = (v * u * r - h * g * r - v * n * f + e * g * f + h * n * p - e * u * p) * R, t[10] = (a * g * r - v * o * r + v * n * c - e * g * c - a * n * p + e * o * p) * R, t[11] = (h * o * r - a * u * r - h * n * c + e * u * c + a * n * f - e * o * f) * R, t[12] = I * R, t[13] = (h * g * i - v * u * i + v * n * d - e * g * d - h * n * m + e * u * m) * R, t[14] = (v * o * i - a * g * i - v * n * l + e * g * l + a * n * m - e * o * m) * R, t[15] = (a * u * i - h * o * i + h * n * l - e * u * l - a * n * d + e * o * d) * R, this;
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
    const i = this.elements, r = e._x, a = e._y, o = e._z, l = e._w, c = r + r, h = a + a, u = o + o, d = r * c, f = r * h, v = r * u, g = a * h, m = a * u, p = o * u, w = l * c, y = l * h, x = l * u, I = n.x, C = n.y, R = n.z;
    return i[0] = (1 - (g + p)) * I, i[1] = (f + x) * I, i[2] = (v - y) * I, i[3] = 0, i[4] = (f - x) * C, i[5] = (1 - (d + p)) * C, i[6] = (m + w) * C, i[7] = 0, i[8] = (v + y) * R, i[9] = (m - w) * R, i[10] = (1 - (d + g)) * R, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
  }
  decompose(t, e, n) {
    const i = this.elements;
    let r = ki.set(i[0], i[1], i[2]).length();
    const a = ki.set(i[4], i[5], i[6]).length(), o = ki.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (r = -r), t.x = i[12], t.y = i[13], t.z = i[14], Mn.copy(this);
    const c = 1 / r, h = 1 / a, u = 1 / o;
    return Mn.elements[0] *= c, Mn.elements[1] *= c, Mn.elements[2] *= c, Mn.elements[4] *= h, Mn.elements[5] *= h, Mn.elements[6] *= h, Mn.elements[8] *= u, Mn.elements[9] *= u, Mn.elements[10] *= u, e.setFromRotationMatrix(Mn), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, i, r, a, o = 2e3) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - i), u = (e + t) / (e - t), d = (n + i) / (n - i);
    let f, v;
    if (o === 2e3)
      f = -(a + r) / (a - r), v = -2 * a * r / (a - r);
    else if (o === 2001)
      f = -a / (a - r), v = -a * r / (a - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = d, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = f, l[14] = v, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, i, r, a, o = 2e3) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (n - i), u = 1 / (a - r), d = (e + t) * c, f = (n + i) * h;
    let v, g;
    if (o === 2e3)
      v = (a + r) * u, g = -2 * u;
    else if (o === 2001)
      v = r * u, g = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -d, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -f, l[2] = 0, l[6] = 0, l[10] = g, l[14] = -v, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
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
const ki = /* @__PURE__ */ new T(), Mn = /* @__PURE__ */ new ue(), Fh = /* @__PURE__ */ new T(0, 0, 0), Ih = /* @__PURE__ */ new T(1, 1, 1), Zn = /* @__PURE__ */ new T(), gr = /* @__PURE__ */ new T(), an = /* @__PURE__ */ new T(), bl = /* @__PURE__ */ new ue(), Tl = /* @__PURE__ */ new Vs();
class Pn {
  constructor(t = 0, e = 0, n = 0, i = Pn.DEFAULT_ORDER) {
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
    const i = t.elements, r = i[0], a = i[4], o = i[8], l = i[1], c = i[5], h = i[9], u = i[2], d = i[6], f = i[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Oe(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(d, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Oe(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Oe(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Oe(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(Oe(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, f));
        break;
      case "XZY":
        this._z = Math.asin(-Oe(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return bl.makeRotationFromQuaternion(t), this.setFromRotationMatrix(bl, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Tl.setFromEuler(this), this.setFromQuaternion(Tl, t);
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
class Nc {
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
let Uh = 0;
const Al = /* @__PURE__ */ new T(), Gi = /* @__PURE__ */ new Vs(), Bn = /* @__PURE__ */ new ue(), vr = /* @__PURE__ */ new T(), bs = /* @__PURE__ */ new T(), Nh = /* @__PURE__ */ new T(), Bh = /* @__PURE__ */ new Vs(), Cl = /* @__PURE__ */ new T(1, 0, 0), Rl = /* @__PURE__ */ new T(0, 1, 0), Pl = /* @__PURE__ */ new T(0, 0, 1), Dl = { type: "added" }, zh = { type: "removed" }, Vi = { type: "childadded", child: null }, Ca = { type: "childremoved", child: null };
class De extends ls {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Uh++ }), this.uuid = ni(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = De.DEFAULT_UP.clone();
    const t = new T(), e = new Pn(), n = new Vs(), i = new T(1, 1, 1);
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
        value: new $t()
      }
    }), this.matrix = new ue(), this.matrixWorld = new ue(), this.matrixAutoUpdate = De.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Nc(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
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
    return this.rotateOnAxis(Cl, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(Rl, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(Pl, t);
  }
  translateOnAxis(t, e) {
    return Al.copy(t).applyQuaternion(this.quaternion), this.position.add(Al.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(Cl, t);
  }
  translateY(t) {
    return this.translateOnAxis(Rl, t);
  }
  translateZ(t) {
    return this.translateOnAxis(Pl, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Bn.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? vr.copy(t) : vr.set(t, e, n);
    const i = this.parent;
    this.updateWorldMatrix(!0, !1), bs.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Bn.lookAt(bs, vr, this.up) : Bn.lookAt(vr, bs, this.up), this.quaternion.setFromRotationMatrix(Bn), i && (Bn.extractRotation(i.matrixWorld), Gi.setFromRotationMatrix(Bn), this.quaternion.premultiply(Gi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Dl), Vi.child = t, this.dispatchEvent(Vi), Vi.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(zh), Ca.child = t, this.dispatchEvent(Ca), Ca.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), Bn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Bn.multiply(t.parent.matrixWorld)), t.applyMatrix4(Bn), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(Dl), Vi.child = t, this.dispatchEvent(Vi), Vi.child = null, this;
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
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(bs, t, Nh), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(bs, Bh, t), t;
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
      const o = a(t.geometries), l = a(t.materials), c = a(t.textures), h = a(t.images), u = a(t.shapes), d = a(t.skeletons), f = a(t.animations), v = a(t.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), f.length > 0 && (n.animations = f), v.length > 0 && (n.nodes = v);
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
De.DEFAULT_UP = /* @__PURE__ */ new T(0, 1, 0);
De.DEFAULT_MATRIX_AUTO_UPDATE = !0;
De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const yn = /* @__PURE__ */ new T(), zn = /* @__PURE__ */ new T(), Ra = /* @__PURE__ */ new T(), On = /* @__PURE__ */ new T(), Hi = /* @__PURE__ */ new T(), Wi = /* @__PURE__ */ new T(), Ll = /* @__PURE__ */ new T(), Pa = /* @__PURE__ */ new T(), Da = /* @__PURE__ */ new T(), La = /* @__PURE__ */ new T(), Fa = /* @__PURE__ */ new le(), Ia = /* @__PURE__ */ new le(), Ua = /* @__PURE__ */ new le();
class fn {
  constructor(t = new T(), e = new T(), n = new T()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, i) {
    i.subVectors(n, e), yn.subVectors(t, e), i.cross(yn);
    const r = i.lengthSq();
    return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, i, r) {
    yn.subVectors(i, e), zn.subVectors(n, e), Ra.subVectors(t, e);
    const a = yn.dot(yn), o = yn.dot(zn), l = yn.dot(Ra), c = zn.dot(zn), h = zn.dot(Ra), u = a * c - o * o;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const d = 1 / u, f = (c * l - o * h) * d, v = (a * h - o * l) * d;
    return r.set(1 - f - v, v, f);
  }
  static containsPoint(t, e, n, i) {
    return this.getBarycoord(t, e, n, i, On) === null ? !1 : On.x >= 0 && On.y >= 0 && On.x + On.y <= 1;
  }
  static getInterpolation(t, e, n, i, r, a, o, l) {
    return this.getBarycoord(t, e, n, i, On) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, On.x), l.addScaledVector(a, On.y), l.addScaledVector(o, On.z), l);
  }
  static getInterpolatedAttribute(t, e, n, i, r, a) {
    return Fa.setScalar(0), Ia.setScalar(0), Ua.setScalar(0), Fa.fromBufferAttribute(t, e), Ia.fromBufferAttribute(t, n), Ua.fromBufferAttribute(t, i), a.setScalar(0), a.addScaledVector(Fa, r.x), a.addScaledVector(Ia, r.y), a.addScaledVector(Ua, r.z), a;
  }
  static isFrontFacing(t, e, n, i) {
    return yn.subVectors(n, e), zn.subVectors(t, e), yn.cross(zn).dot(i) < 0;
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
    return yn.subVectors(this.c, this.b), zn.subVectors(this.a, this.b), yn.cross(zn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return fn.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return fn.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, i, r) {
    return fn.getInterpolation(t, this.a, this.b, this.c, e, n, i, r);
  }
  containsPoint(t) {
    return fn.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return fn.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, i = this.b, r = this.c;
    let a, o;
    Hi.subVectors(i, n), Wi.subVectors(r, n), Pa.subVectors(t, n);
    const l = Hi.dot(Pa), c = Wi.dot(Pa);
    if (l <= 0 && c <= 0)
      return e.copy(n);
    Da.subVectors(t, i);
    const h = Hi.dot(Da), u = Wi.dot(Da);
    if (h >= 0 && u <= h)
      return e.copy(i);
    const d = l * u - h * c;
    if (d <= 0 && l >= 0 && h <= 0)
      return a = l / (l - h), e.copy(n).addScaledVector(Hi, a);
    La.subVectors(t, r);
    const f = Hi.dot(La), v = Wi.dot(La);
    if (v >= 0 && f <= v)
      return e.copy(r);
    const g = f * c - l * v;
    if (g <= 0 && c >= 0 && v <= 0)
      return o = c / (c - v), e.copy(n).addScaledVector(Wi, o);
    const m = h * v - f * u;
    if (m <= 0 && u - h >= 0 && f - v >= 0)
      return Ll.subVectors(r, i), o = (u - h) / (u - h + (f - v)), e.copy(i).addScaledVector(Ll, o);
    const p = 1 / (m + g + d);
    return a = g * p, o = d * p, e.copy(n).addScaledVector(Hi, a).addScaledVector(Wi, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const Bc = {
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
function Na(s, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? s + (t - s) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? s + (t - s) * 6 * (2 / 3 - e) : s;
}
class ct {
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
  setHex(t, e = Pe) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, oe.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, i = oe.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, oe.toWorkingColorSpace(this, i), this;
  }
  setHSL(t, e, n, i = oe.workingColorSpace) {
    if (t = Sh(t, 1), e = Oe(e, 0, 1), n = Oe(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = Na(a, r, t + 1 / 3), this.g = Na(a, r, t), this.b = Na(a, r, t - 1 / 3);
    }
    return oe.toWorkingColorSpace(this, i), this;
  }
  setStyle(t, e = Pe) {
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
  setColorName(t, e = Pe) {
    const n = Bc[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Gn(t.r), this.g = Gn(t.g), this.b = Gn(t.b), this;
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
  getHex(t = Pe) {
    return oe.fromWorkingColorSpace(Ze.copy(this), t), Math.round(Oe(Ze.r * 255, 0, 255)) * 65536 + Math.round(Oe(Ze.g * 255, 0, 255)) * 256 + Math.round(Oe(Ze.b * 255, 0, 255));
  }
  getHexString(t = Pe) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = oe.workingColorSpace) {
    oe.fromWorkingColorSpace(Ze.copy(this), e);
    const n = Ze.r, i = Ze.g, r = Ze.b, a = Math.max(n, i, r), o = Math.min(n, i, r);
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
  getRGB(t, e = oe.workingColorSpace) {
    return oe.fromWorkingColorSpace(Ze.copy(this), e), t.r = Ze.r, t.g = Ze.g, t.b = Ze.b, t;
  }
  getStyle(t = Pe) {
    oe.fromWorkingColorSpace(Ze.copy(this), t);
    const e = Ze.r, n = Ze.g, i = Ze.b;
    return t !== Pe ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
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
    const n = xa(jn.h, _r.h, e), i = xa(jn.s, _r.s, e), r = xa(jn.l, _r.l, e);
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
const Ze = /* @__PURE__ */ new ct();
ct.NAMES = Bc;
let Oh = 0;
class ii extends ls {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Oh++ }), this.uuid = ni(), this.name = "", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new ct(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
class Qt extends ii {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.color = new ct(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Pn(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const Fe = /* @__PURE__ */ new T(), xr = /* @__PURE__ */ new at();
class Le {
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
        xr.fromBufferAttribute(this, e), xr.applyMatrix3(t), this.setXY(e, xr.x, xr.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        Fe.fromBufferAttribute(this, e), Fe.applyMatrix3(t), this.setXYZ(e, Fe.x, Fe.y, Fe.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Fe.fromBufferAttribute(this, e), Fe.applyMatrix4(t), this.setXYZ(e, Fe.x, Fe.y, Fe.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Fe.fromBufferAttribute(this, e), Fe.applyNormalMatrix(t), this.setXYZ(e, Fe.x, Fe.y, Fe.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Fe.fromBufferAttribute(this, e), Fe.transformDirection(t), this.setXYZ(e, Fe.x, Fe.y, Fe.z);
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
    return this.normalized && (n = ye(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = ye(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = ye(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = ye(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = ye(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = ye(e, this.array), n = ye(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t *= this.itemSize, this.normalized && (e = ye(e, this.array), n = ye(n, this.array), i = ye(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t *= this.itemSize, this.normalized && (e = ye(e, this.array), n = ye(n, this.array), i = ye(i, this.array), r = ye(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this.array[t + 3] = r, this;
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
class zc extends Le {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class Oc extends Le {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class ce extends Le {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let kh = 0;
const un = /* @__PURE__ */ new ue(), Ba = /* @__PURE__ */ new De(), Xi = /* @__PURE__ */ new T(), on = /* @__PURE__ */ new Si(), Ts = /* @__PURE__ */ new Si(), ze = /* @__PURE__ */ new T();
class Ce extends ls {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: kh++ }), this.uuid = ni(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Fc(t) ? Oc : zc)(t, 1) : this.index = t, this;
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
    return un.makeRotationFromQuaternion(t), this.applyMatrix4(un), this;
  }
  rotateX(t) {
    return un.makeRotationX(t), this.applyMatrix4(un), this;
  }
  rotateY(t) {
    return un.makeRotationY(t), this.applyMatrix4(un), this;
  }
  rotateZ(t) {
    return un.makeRotationZ(t), this.applyMatrix4(un), this;
  }
  translate(t, e, n) {
    return un.makeTranslation(t, e, n), this.applyMatrix4(un), this;
  }
  scale(t, e, n) {
    return un.makeScale(t, e, n), this.applyMatrix4(un), this;
  }
  lookAt(t) {
    return Ba.lookAt(t), Ba.updateMatrix(), this.applyMatrix4(Ba.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Xi).negate(), this.translate(Xi.x, Xi.y, Xi.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let i = 0, r = t.length; i < r; i++) {
        const a = t[i];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new ce(n, 3));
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
    this.boundingBox === null && (this.boundingBox = new Si());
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
        for (let n = 0, i = e.length; n < i; n++) {
          const r = e[n];
          on.setFromBufferAttribute(r), this.morphTargetsRelative ? (ze.addVectors(this.boundingBox.min, on.min), this.boundingBox.expandByPoint(ze), ze.addVectors(this.boundingBox.max, on.max), this.boundingBox.expandByPoint(ze)) : (this.boundingBox.expandByPoint(on.min), this.boundingBox.expandByPoint(on.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new wi());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new T(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (on.setFromBufferAttribute(t), e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r];
          Ts.setFromBufferAttribute(o), this.morphTargetsRelative ? (ze.addVectors(on.min, Ts.min), on.expandByPoint(ze), ze.addVectors(on.max, Ts.max), on.expandByPoint(ze)) : (on.expandByPoint(Ts.min), on.expandByPoint(Ts.max));
        }
      on.getCenter(n);
      let i = 0;
      for (let r = 0, a = t.count; r < a; r++)
        ze.fromBufferAttribute(t, r), i = Math.max(i, n.distanceToSquared(ze));
      if (e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r], l = this.morphTargetsRelative;
          for (let c = 0, h = o.count; c < h; c++)
            ze.fromBufferAttribute(o, c), l && (Xi.fromBufferAttribute(t, c), ze.add(Xi)), i = Math.max(i, n.distanceToSquared(ze));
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
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Le(new Float32Array(4 * n.count), 4));
    const a = this.getAttribute("tangent"), o = [], l = [];
    for (let D = 0; D < n.count; D++)
      o[D] = new T(), l[D] = new T();
    const c = new T(), h = new T(), u = new T(), d = new at(), f = new at(), v = new at(), g = new T(), m = new T();
    function p(D, b, S) {
      c.fromBufferAttribute(n, D), h.fromBufferAttribute(n, b), u.fromBufferAttribute(n, S), d.fromBufferAttribute(r, D), f.fromBufferAttribute(r, b), v.fromBufferAttribute(r, S), h.sub(c), u.sub(c), f.sub(d), v.sub(d);
      const L = 1 / (f.x * v.y - v.x * f.y);
      isFinite(L) && (g.copy(h).multiplyScalar(v.y).addScaledVector(u, -f.y).multiplyScalar(L), m.copy(u).multiplyScalar(f.x).addScaledVector(h, -v.x).multiplyScalar(L), o[D].add(g), o[b].add(g), o[S].add(g), l[D].add(m), l[b].add(m), l[S].add(m));
    }
    let w = this.groups;
    w.length === 0 && (w = [{
      start: 0,
      count: t.count
    }]);
    for (let D = 0, b = w.length; D < b; ++D) {
      const S = w[D], L = S.start, W = S.count;
      for (let H = L, K = L + W; H < K; H += 3)
        p(
          t.getX(H + 0),
          t.getX(H + 1),
          t.getX(H + 2)
        );
    }
    const y = new T(), x = new T(), I = new T(), C = new T();
    function R(D) {
      I.fromBufferAttribute(i, D), C.copy(I);
      const b = o[D];
      y.copy(b), y.sub(I.multiplyScalar(I.dot(b))).normalize(), x.crossVectors(C, b);
      const L = x.dot(l[D]) < 0 ? -1 : 1;
      a.setXYZW(D, y.x, y.y, y.z, L);
    }
    for (let D = 0, b = w.length; D < b; ++D) {
      const S = w[D], L = S.start, W = S.count;
      for (let H = L, K = L + W; H < K; H += 3)
        R(t.getX(H + 0)), R(t.getX(H + 1)), R(t.getX(H + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new Le(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let d = 0, f = n.count; d < f; d++)
          n.setXYZ(d, 0, 0, 0);
      const i = new T(), r = new T(), a = new T(), o = new T(), l = new T(), c = new T(), h = new T(), u = new T();
      if (t)
        for (let d = 0, f = t.count; d < f; d += 3) {
          const v = t.getX(d + 0), g = t.getX(d + 1), m = t.getX(d + 2);
          i.fromBufferAttribute(e, v), r.fromBufferAttribute(e, g), a.fromBufferAttribute(e, m), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), o.fromBufferAttribute(n, v), l.fromBufferAttribute(n, g), c.fromBufferAttribute(n, m), o.add(h), l.add(h), c.add(h), n.setXYZ(v, o.x, o.y, o.z), n.setXYZ(g, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
        }
      else
        for (let d = 0, f = e.count; d < f; d += 3)
          i.fromBufferAttribute(e, d + 0), r.fromBufferAttribute(e, d + 1), a.fromBufferAttribute(e, d + 2), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), n.setXYZ(d + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      ze.fromBufferAttribute(t, e), ze.normalize(), t.setXYZ(e, ze.x, ze.y, ze.z);
  }
  toNonIndexed() {
    function t(o, l) {
      const c = o.array, h = o.itemSize, u = o.normalized, d = new c.constructor(l.length * h);
      let f = 0, v = 0;
      for (let g = 0, m = l.length; g < m; g++) {
        o.isInterleavedBufferAttribute ? f = l[g] * o.data.stride + o.offset : f = l[g] * h;
        for (let p = 0; p < h; p++)
          d[v++] = c[f++];
      }
      return new Le(d, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new Ce(), n = this.index.array, i = this.attributes;
    for (const o in i) {
      const l = i[o], c = t(l, n);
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
    const i = {};
    let r = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], h = [];
      for (let u = 0, d = c.length; u < d; u++) {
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
const Fl = /* @__PURE__ */ new ue(), di = /* @__PURE__ */ new lo(), Mr = /* @__PURE__ */ new wi(), Il = /* @__PURE__ */ new T(), yr = /* @__PURE__ */ new T(), Sr = /* @__PURE__ */ new T(), wr = /* @__PURE__ */ new T(), za = /* @__PURE__ */ new T(), Er = /* @__PURE__ */ new T(), Ul = /* @__PURE__ */ new T(), br = /* @__PURE__ */ new T();
class O extends De {
  constructor(t = new Ce(), e = new Qt()) {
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
      Er.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = o[l], u = r[l];
        h !== 0 && (za.fromBufferAttribute(u, t), a ? Er.addScaledVector(za, h) : Er.addScaledVector(za.sub(e), h));
      }
      e.add(Er);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.material, r = this.matrixWorld;
    i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Mr.copy(n.boundingSphere), Mr.applyMatrix4(r), di.copy(t.ray).recast(t.near), !(Mr.containsPoint(di.origin) === !1 && (di.intersectSphere(Mr, Il) === null || di.origin.distanceToSquared(Il) > (t.far - t.near) ** 2)) && (Fl.copy(r).invert(), di.copy(t.ray).applyMatrix4(Fl), !(n.boundingBox !== null && di.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, di)));
  }
  _computeIntersections(t, e, n) {
    let i;
    const r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, d = r.groups, f = r.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let v = 0, g = d.length; v < g; v++) {
          const m = d[v], p = a[m.materialIndex], w = Math.max(m.start, f.start), y = Math.min(o.count, Math.min(m.start + m.count, f.start + f.count));
          for (let x = w, I = y; x < I; x += 3) {
            const C = o.getX(x), R = o.getX(x + 1), D = o.getX(x + 2);
            i = Tr(this, p, t, n, c, h, u, C, R, D), i && (i.faceIndex = Math.floor(x / 3), i.face.materialIndex = m.materialIndex, e.push(i));
          }
        }
      else {
        const v = Math.max(0, f.start), g = Math.min(o.count, f.start + f.count);
        for (let m = v, p = g; m < p; m += 3) {
          const w = o.getX(m), y = o.getX(m + 1), x = o.getX(m + 2);
          i = Tr(this, a, t, n, c, h, u, w, y, x), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(a))
        for (let v = 0, g = d.length; v < g; v++) {
          const m = d[v], p = a[m.materialIndex], w = Math.max(m.start, f.start), y = Math.min(l.count, Math.min(m.start + m.count, f.start + f.count));
          for (let x = w, I = y; x < I; x += 3) {
            const C = x, R = x + 1, D = x + 2;
            i = Tr(this, p, t, n, c, h, u, C, R, D), i && (i.faceIndex = Math.floor(x / 3), i.face.materialIndex = m.materialIndex, e.push(i));
          }
        }
      else {
        const v = Math.max(0, f.start), g = Math.min(l.count, f.start + f.count);
        for (let m = v, p = g; m < p; m += 3) {
          const w = m, y = m + 1, x = m + 2;
          i = Tr(this, a, t, n, c, h, u, w, y, x), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
        }
      }
  }
}
function Gh(s, t, e, n, i, r, a, o) {
  let l;
  if (t.side === 1 ? l = n.intersectTriangle(a, r, i, !0, o) : l = n.intersectTriangle(i, r, a, t.side === 0, o), l === null) return null;
  br.copy(o), br.applyMatrix4(s.matrixWorld);
  const c = e.ray.origin.distanceTo(br);
  return c < e.near || c > e.far ? null : {
    distance: c,
    point: br.clone(),
    object: s
  };
}
function Tr(s, t, e, n, i, r, a, o, l, c) {
  s.getVertexPosition(o, yr), s.getVertexPosition(l, Sr), s.getVertexPosition(c, wr);
  const h = Gh(s, t, e, n, yr, Sr, wr, Ul);
  if (h) {
    const u = new T();
    fn.getBarycoord(Ul, yr, Sr, wr, u), i && (h.uv = fn.getInterpolatedAttribute(i, o, l, c, u, new at())), r && (h.uv1 = fn.getInterpolatedAttribute(r, o, l, c, u, new at())), a && (h.normal = fn.getInterpolatedAttribute(a, o, l, c, u, new T()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const d = {
      a: o,
      b: l,
      c,
      normal: new T(),
      materialIndex: 0
    };
    fn.getNormal(yr, Sr, wr, d.normal), h.face = d, h.barycoord = u;
  }
  return h;
}
class Xt extends Ce {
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
    let d = 0, f = 0;
    v("z", "y", "x", -1, -1, n, e, t, a, r, 0), v("z", "y", "x", 1, -1, n, e, -t, a, r, 1), v("x", "z", "y", 1, 1, t, n, e, i, a, 2), v("x", "z", "y", 1, -1, t, n, -e, i, a, 3), v("x", "y", "z", 1, -1, t, e, n, i, r, 4), v("x", "y", "z", -1, -1, t, e, -n, i, r, 5), this.setIndex(l), this.setAttribute("position", new ce(c, 3)), this.setAttribute("normal", new ce(h, 3)), this.setAttribute("uv", new ce(u, 2));
    function v(g, m, p, w, y, x, I, C, R, D, b) {
      const S = x / R, L = I / D, W = x / 2, H = I / 2, K = C / 2, nt = R + 1, Z = D + 1;
      let ot = 0, Y = 0;
      const ht = new T();
      for (let _t = 0; _t < Z; _t++) {
        const Dt = _t * L - H;
        for (let Kt = 0; Kt < nt; Kt++) {
          const he = Kt * S - W;
          ht[g] = he * w, ht[m] = Dt * y, ht[p] = K, c.push(ht.x, ht.y, ht.z), ht[g] = 0, ht[m] = 0, ht[p] = C > 0 ? 1 : -1, h.push(ht.x, ht.y, ht.z), u.push(Kt / R), u.push(1 - _t / D), ot += 1;
        }
      }
      for (let _t = 0; _t < D; _t++)
        for (let Dt = 0; Dt < R; Dt++) {
          const Kt = d + Dt + nt * _t, he = d + Dt + nt * (_t + 1), j = d + (Dt + 1) + nt * (_t + 1), st = d + (Dt + 1) + nt * _t;
          l.push(Kt, he, st), l.push(he, j, st), Y += 6;
        }
      o.addGroup(f, Y, b), f += Y, d += ot;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Xt(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function ss(s) {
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
function Qe(s) {
  const t = {};
  for (let e = 0; e < s.length; e++) {
    const n = ss(s[e]);
    for (const i in n)
      t[i] = n[i];
  }
  return t;
}
function Vh(s) {
  const t = [];
  for (let e = 0; e < s.length; e++)
    t.push(s[e].clone());
  return t;
}
function kc(s) {
  const t = s.getRenderTarget();
  return t === null ? s.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : oe.workingColorSpace;
}
const Wr = { clone: ss, merge: Qe };
var Hh = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Wh = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Re extends ii {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Hh, this.fragmentShader = Wh, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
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
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = ss(t.uniforms), this.uniformsGroups = Vh(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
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
class Gc extends De {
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
const Jn = /* @__PURE__ */ new T(), Nl = /* @__PURE__ */ new at(), Bl = /* @__PURE__ */ new at();
class cn extends Gc {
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
    this.fov = eo * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(_a * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return eo * 2 * Math.atan(
      Math.tan(_a * 0.5 * this.fov) / this.zoom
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
    Jn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(Jn.x, Jn.y).multiplyScalar(-t / Jn.z), Jn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(Jn.x, Jn.y).multiplyScalar(-t / Jn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, Nl, Bl), e.subVectors(Bl, Nl);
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
    let e = t * Math.tan(_a * 0.5 * this.fov) / this.zoom, n = 2 * e, i = this.aspect * n, r = -0.5 * i;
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
const qi = -90, Yi = 1;
class Xh extends De {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const i = new cn(qi, Yi, t, e);
    i.layers = this.layers, this.add(i);
    const r = new cn(qi, Yi, t, e);
    r.layers = this.layers, this.add(r);
    const a = new cn(qi, Yi, t, e);
    a.layers = this.layers, this.add(a);
    const o = new cn(qi, Yi, t, e);
    o.layers = this.layers, this.add(o);
    const l = new cn(qi, Yi, t, e);
    l.layers = this.layers, this.add(l);
    const c = new cn(qi, Yi, t, e);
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
    const [r, a, o, l, c, h] = this.children, u = t.getRenderTarget(), d = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), v = t.xr.enabled;
    t.xr.enabled = !1;
    const g = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, i), t.render(e, r), t.setRenderTarget(n, 1, i), t.render(e, a), t.setRenderTarget(n, 2, i), t.render(e, o), t.setRenderTarget(n, 3, i), t.render(e, l), t.setRenderTarget(n, 4, i), t.render(e, c), n.texture.generateMipmaps = g, t.setRenderTarget(n, 5, i), t.render(e, h), t.setRenderTarget(u, d, f), t.xr.enabled = v, n.texture.needsPMREMUpdate = !0;
  }
}
class Vc extends Xe {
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
class qh extends pn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, i = [n, n, n, n, n, n];
    this.texture = new Vc(i, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006;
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
    }, i = new Xt(5, 5, 5), r = new Re({
      name: "CubemapFromEquirect",
      uniforms: ss(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    r.uniforms.tEquirect.value = e;
    const a = new O(i, r), o = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new Xh(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e, n, i) {
    const r = t.getRenderTarget();
    for (let a = 0; a < 6; a++)
      t.setRenderTarget(this, a), t.clear(e, n, i);
    t.setRenderTarget(r);
  }
}
const Oa = /* @__PURE__ */ new T(), Yh = /* @__PURE__ */ new T(), $h = /* @__PURE__ */ new $t();
class vi {
  constructor(t = new T(1, 0, 0), e = 0) {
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
    const i = Oa.subVectors(n, e).cross(Yh.subVectors(t, e)).normalize();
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
    const n = t.delta(Oa), i = this.normal.dot(n);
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
    const n = e || $h.getNormalMatrix(t), i = this.coplanarPoint(Oa).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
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
const fi = /* @__PURE__ */ new wi(), Ar = /* @__PURE__ */ new T();
class co {
  constructor(t = new vi(), e = new vi(), n = new vi(), i = new vi(), r = new vi(), a = new vi()) {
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
    const n = this.planes, i = t.elements, r = i[0], a = i[1], o = i[2], l = i[3], c = i[4], h = i[5], u = i[6], d = i[7], f = i[8], v = i[9], g = i[10], m = i[11], p = i[12], w = i[13], y = i[14], x = i[15];
    if (n[0].setComponents(l - r, d - c, m - f, x - p).normalize(), n[1].setComponents(l + r, d + c, m + f, x + p).normalize(), n[2].setComponents(l + a, d + h, m + v, x + w).normalize(), n[3].setComponents(l - a, d - h, m - v, x - w).normalize(), n[4].setComponents(l - o, d - u, m - g, x - y).normalize(), e === 2e3)
      n[5].setComponents(l + o, d + u, m + g, x + y).normalize();
    else if (e === 2001)
      n[5].setComponents(o, u, g, y).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(fi);
  }
  intersectsSprite(t) {
    return fi.center.set(0, 0, 0), fi.radius = 0.7071067811865476, fi.applyMatrix4(t.matrixWorld), this.intersectsSphere(fi);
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
      if (Ar.x = i.normal.x > 0 ? t.max.x : t.min.x, Ar.y = i.normal.y > 0 ? t.max.y : t.min.y, Ar.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint(Ar) < 0)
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
function Hc() {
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
function Kh(s) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(o, l) {
    const c = o.array, h = o.usage, u = c.byteLength, d = s.createBuffer();
    s.bindBuffer(l, d), s.bufferData(l, c, h), o.onUploadCallback();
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
      buffer: d,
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
class Ie extends Ce {
  constructor(t = 1, e = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: i
    };
    const r = t / 2, a = e / 2, o = Math.floor(n), l = Math.floor(i), c = o + 1, h = l + 1, u = t / o, d = e / l, f = [], v = [], g = [], m = [];
    for (let p = 0; p < h; p++) {
      const w = p * d - a;
      for (let y = 0; y < c; y++) {
        const x = y * u - r;
        v.push(x, -w, 0), g.push(0, 0, 1), m.push(y / o), m.push(1 - p / l);
      }
    }
    for (let p = 0; p < l; p++)
      for (let w = 0; w < o; w++) {
        const y = w + c * p, x = w + c * (p + 1), I = w + 1 + c * (p + 1), C = w + 1 + c * p;
        f.push(y, x, C), f.push(x, I, C);
      }
    this.setIndex(f), this.setAttribute("position", new ce(v, 3)), this.setAttribute("normal", new ce(g, 3)), this.setAttribute("uv", new ce(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ie(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var Zh = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, jh = `#ifdef USE_ALPHAHASH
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
#endif`, Jh = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Qh = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, tu = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, eu = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, nu = `#ifdef USE_AOMAP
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
#endif`, iu = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, su = `#ifdef USE_BATCHING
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
#endif`, ru = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, au = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, ou = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, lu = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, cu = `#ifdef USE_IRIDESCENCE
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
#endif`, hu = `#ifdef USE_BUMPMAP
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
#endif`, uu = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, du = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, fu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, pu = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, mu = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, gu = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, vu = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, _u = `#if defined( USE_COLOR_ALPHA )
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
#endif`, xu = `#define PI 3.141592653589793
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
} // validated`, Mu = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, yu = `vec3 transformedNormal = objectNormal;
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
#endif`, Su = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, wu = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Eu = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, bu = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Tu = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Au = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Cu = `#ifdef USE_ENVMAP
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
#endif`, Ru = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Pu = `#ifdef USE_ENVMAP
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
#endif`, Du = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Lu = `#ifdef USE_ENVMAP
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
#endif`, Fu = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Iu = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Uu = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Nu = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Bu = `#ifdef USE_GRADIENTMAP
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
}`, zu = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Ou = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, ku = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Gu = `uniform bool receiveShadow;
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
#endif`, Vu = `#ifdef USE_ENVMAP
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
#endif`, Hu = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Wu = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Xu = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, qu = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Yu = `PhysicalMaterial material;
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
#endif`, $u = `struct PhysicalMaterial {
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
}`, Ku = `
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
#endif`, Zu = `#if defined( RE_IndirectDiffuse )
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
#endif`, ju = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Ju = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Qu = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, td = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, ed = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, nd = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, id = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, sd = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, rd = `#if defined( USE_POINTS_UV )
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
#endif`, ad = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, od = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, ld = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, cd = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, hd = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, ud = `#ifdef USE_MORPHTARGETS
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
#endif`, dd = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, fd = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, pd = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, md = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, gd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, vd = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, _d = `#ifdef USE_NORMALMAP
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
#endif`, xd = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Md = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, yd = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Sd = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, wd = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Ed = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, bd = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Td = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Ad = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Cd = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Rd = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Pd = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Dd = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Ld = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Fd = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, Id = `float getShadowMask() {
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
}`, Ud = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Nd = `#ifdef USE_SKINNING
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
#endif`, Bd = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, zd = `#ifdef USE_SKINNING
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
#endif`, Od = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, kd = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Gd = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Vd = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, Hd = `#ifdef USE_TRANSMISSION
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
#endif`, Wd = `#ifdef USE_TRANSMISSION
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
#endif`, Xd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, qd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Yd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, $d = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Kd = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Zd = `uniform sampler2D t2D;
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
}`, jd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Jd = `#ifdef ENVMAP_TYPE_CUBE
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
}`, Qd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, tf = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, ef = `#include <common>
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
}`, nf = `#if DEPTH_PACKING == 3200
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
}`, sf = `#define DISTANCE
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
}`, rf = `#define DISTANCE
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
}`, af = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, of = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, lf = `uniform float scale;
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
}`, cf = `uniform vec3 diffuse;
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
}`, hf = `#include <common>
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
}`, uf = `uniform vec3 diffuse;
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
}`, df = `#define LAMBERT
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
}`, ff = `#define LAMBERT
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
}`, pf = `#define MATCAP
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
}`, mf = `#define MATCAP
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
}`, gf = `#define NORMAL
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
}`, vf = `#define NORMAL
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
}`, _f = `#define PHONG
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
}`, xf = `#define PHONG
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
}`, Mf = `#define STANDARD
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
}`, yf = `#define STANDARD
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
}`, Sf = `#define TOON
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
}`, wf = `#define TOON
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
}`, Ef = `uniform float size;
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
}`, bf = `uniform vec3 diffuse;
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
}`, Tf = `#include <common>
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
}`, Af = `uniform vec3 color;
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
}`, Cf = `uniform float rotation;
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
}`, Rf = `uniform vec3 diffuse;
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
  alphahash_fragment: Zh,
  alphahash_pars_fragment: jh,
  alphamap_fragment: Jh,
  alphamap_pars_fragment: Qh,
  alphatest_fragment: tu,
  alphatest_pars_fragment: eu,
  aomap_fragment: nu,
  aomap_pars_fragment: iu,
  batching_pars_vertex: su,
  batching_vertex: ru,
  begin_vertex: au,
  beginnormal_vertex: ou,
  bsdfs: lu,
  iridescence_fragment: cu,
  bumpmap_pars_fragment: hu,
  clipping_planes_fragment: uu,
  clipping_planes_pars_fragment: du,
  clipping_planes_pars_vertex: fu,
  clipping_planes_vertex: pu,
  color_fragment: mu,
  color_pars_fragment: gu,
  color_pars_vertex: vu,
  color_vertex: _u,
  common: xu,
  cube_uv_reflection_fragment: Mu,
  defaultnormal_vertex: yu,
  displacementmap_pars_vertex: Su,
  displacementmap_vertex: wu,
  emissivemap_fragment: Eu,
  emissivemap_pars_fragment: bu,
  colorspace_fragment: Tu,
  colorspace_pars_fragment: Au,
  envmap_fragment: Cu,
  envmap_common_pars_fragment: Ru,
  envmap_pars_fragment: Pu,
  envmap_pars_vertex: Du,
  envmap_physical_pars_fragment: Vu,
  envmap_vertex: Lu,
  fog_vertex: Fu,
  fog_pars_vertex: Iu,
  fog_fragment: Uu,
  fog_pars_fragment: Nu,
  gradientmap_pars_fragment: Bu,
  lightmap_pars_fragment: zu,
  lights_lambert_fragment: Ou,
  lights_lambert_pars_fragment: ku,
  lights_pars_begin: Gu,
  lights_toon_fragment: Hu,
  lights_toon_pars_fragment: Wu,
  lights_phong_fragment: Xu,
  lights_phong_pars_fragment: qu,
  lights_physical_fragment: Yu,
  lights_physical_pars_fragment: $u,
  lights_fragment_begin: Ku,
  lights_fragment_maps: Zu,
  lights_fragment_end: ju,
  logdepthbuf_fragment: Ju,
  logdepthbuf_pars_fragment: Qu,
  logdepthbuf_pars_vertex: td,
  logdepthbuf_vertex: ed,
  map_fragment: nd,
  map_pars_fragment: id,
  map_particle_fragment: sd,
  map_particle_pars_fragment: rd,
  metalnessmap_fragment: ad,
  metalnessmap_pars_fragment: od,
  morphinstance_vertex: ld,
  morphcolor_vertex: cd,
  morphnormal_vertex: hd,
  morphtarget_pars_vertex: ud,
  morphtarget_vertex: dd,
  normal_fragment_begin: fd,
  normal_fragment_maps: pd,
  normal_pars_fragment: md,
  normal_pars_vertex: gd,
  normal_vertex: vd,
  normalmap_pars_fragment: _d,
  clearcoat_normal_fragment_begin: xd,
  clearcoat_normal_fragment_maps: Md,
  clearcoat_pars_fragment: yd,
  iridescence_pars_fragment: Sd,
  opaque_fragment: wd,
  packing: Ed,
  premultiplied_alpha_fragment: bd,
  project_vertex: Td,
  dithering_fragment: Ad,
  dithering_pars_fragment: Cd,
  roughnessmap_fragment: Rd,
  roughnessmap_pars_fragment: Pd,
  shadowmap_pars_fragment: Dd,
  shadowmap_pars_vertex: Ld,
  shadowmap_vertex: Fd,
  shadowmask_pars_fragment: Id,
  skinbase_vertex: Ud,
  skinning_pars_vertex: Nd,
  skinning_vertex: Bd,
  skinnormal_vertex: zd,
  specularmap_fragment: Od,
  specularmap_pars_fragment: kd,
  tonemapping_fragment: Gd,
  tonemapping_pars_fragment: Vd,
  transmission_fragment: Hd,
  transmission_pars_fragment: Wd,
  uv_pars_fragment: Xd,
  uv_pars_vertex: qd,
  uv_vertex: Yd,
  worldpos_vertex: $d,
  background_vert: Kd,
  background_frag: Zd,
  backgroundCube_vert: jd,
  backgroundCube_frag: Jd,
  cube_vert: Qd,
  cube_frag: tf,
  depth_vert: ef,
  depth_frag: nf,
  distanceRGBA_vert: sf,
  distanceRGBA_frag: rf,
  equirect_vert: af,
  equirect_frag: of,
  linedashed_vert: lf,
  linedashed_frag: cf,
  meshbasic_vert: hf,
  meshbasic_frag: uf,
  meshlambert_vert: df,
  meshlambert_frag: ff,
  meshmatcap_vert: pf,
  meshmatcap_frag: mf,
  meshnormal_vert: gf,
  meshnormal_frag: vf,
  meshphong_vert: _f,
  meshphong_frag: xf,
  meshphysical_vert: Mf,
  meshphysical_frag: yf,
  meshtoon_vert: Sf,
  meshtoon_frag: wf,
  points_vert: Ef,
  points_frag: bf,
  shadow_vert: Tf,
  shadow_frag: Af,
  sprite_vert: Cf,
  sprite_frag: Rf
}, ft = {
  common: {
    diffuse: { value: /* @__PURE__ */ new ct(16777215) },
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
    normalScale: { value: /* @__PURE__ */ new at(1, 1) }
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
    fogColor: { value: /* @__PURE__ */ new ct(16777215) }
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
    diffuse: { value: /* @__PURE__ */ new ct(16777215) },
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
    diffuse: { value: /* @__PURE__ */ new ct(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new at(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new $t() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new $t() },
    alphaTest: { value: 0 }
  }
}, Cn = {
  basic: {
    uniforms: /* @__PURE__ */ Qe([
      ft.common,
      ft.specularmap,
      ft.envmap,
      ft.aomap,
      ft.lightmap,
      ft.fog
    ]),
    vertexShader: jt.meshbasic_vert,
    fragmentShader: jt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Qe([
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
        emissive: { value: /* @__PURE__ */ new ct(0) }
      }
    ]),
    vertexShader: jt.meshlambert_vert,
    fragmentShader: jt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Qe([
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
        emissive: { value: /* @__PURE__ */ new ct(0) },
        specular: { value: /* @__PURE__ */ new ct(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: jt.meshphong_vert,
    fragmentShader: jt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Qe([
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
        emissive: { value: /* @__PURE__ */ new ct(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: jt.meshphysical_vert,
    fragmentShader: jt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Qe([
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
        emissive: { value: /* @__PURE__ */ new ct(0) }
      }
    ]),
    vertexShader: jt.meshtoon_vert,
    fragmentShader: jt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Qe([
      ft.common,
      ft.bumpmap,
      ft.normalmap,
      ft.displacementmap,
      ft.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: jt.meshmatcap_vert,
    fragmentShader: jt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Qe([
      ft.points,
      ft.fog
    ]),
    vertexShader: jt.points_vert,
    fragmentShader: jt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Qe([
      ft.common,
      ft.fog,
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
    uniforms: /* @__PURE__ */ Qe([
      ft.common,
      ft.displacementmap
    ]),
    vertexShader: jt.depth_vert,
    fragmentShader: jt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Qe([
      ft.common,
      ft.bumpmap,
      ft.normalmap,
      ft.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: jt.meshnormal_vert,
    fragmentShader: jt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Qe([
      ft.sprite,
      ft.fog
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
    uniforms: /* @__PURE__ */ Qe([
      ft.common,
      ft.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new T() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: jt.distanceRGBA_vert,
    fragmentShader: jt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Qe([
      ft.lights,
      ft.fog,
      {
        color: { value: /* @__PURE__ */ new ct(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: jt.shadow_vert,
    fragmentShader: jt.shadow_frag
  }
};
Cn.physical = {
  uniforms: /* @__PURE__ */ Qe([
    Cn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new $t() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new $t() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new at(1, 1) },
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
      sheenColor: { value: /* @__PURE__ */ new ct(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new $t() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new $t() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new $t() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new at() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new $t() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new ct(0) },
      specularColor: { value: /* @__PURE__ */ new ct(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new $t() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new $t() },
      anisotropyVector: { value: /* @__PURE__ */ new at() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new $t() }
    }
  ]),
  vertexShader: jt.meshphysical_vert,
  fragmentShader: jt.meshphysical_frag
};
const Cr = { r: 0, b: 0, g: 0 }, pi = /* @__PURE__ */ new Pn(), Pf = /* @__PURE__ */ new ue();
function Df(s, t, e, n, i, r, a) {
  const o = new ct(0);
  let l = r === !0 ? 0 : 1, c, h, u = null, d = 0, f = null;
  function v(w) {
    let y = w.isScene === !0 ? w.background : null;
    return y && y.isTexture && (y = (w.backgroundBlurriness > 0 ? e : t).get(y)), y;
  }
  function g(w) {
    let y = !1;
    const x = v(w);
    x === null ? p(o, l) : x && x.isColor && (p(x, 1), y = !0);
    const I = s.xr.getEnvironmentBlendMode();
    I === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : I === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (s.autoClear || y) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil));
  }
  function m(w, y) {
    const x = v(y);
    x && (x.isCubeTexture || x.mapping === 306) ? (h === void 0 && (h = new O(
      new Xt(1, 1, 1),
      new Re({
        name: "BackgroundCubeMaterial",
        uniforms: ss(Cn.backgroundCube.uniforms),
        vertexShader: Cn.backgroundCube.vertexShader,
        fragmentShader: Cn.backgroundCube.fragmentShader,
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
    }), i.update(h)), pi.copy(y.backgroundRotation), pi.x *= -1, pi.y *= -1, pi.z *= -1, x.isCubeTexture && x.isRenderTargetTexture === !1 && (pi.y *= -1, pi.z *= -1), h.material.uniforms.envMap.value = x, h.material.uniforms.flipEnvMap.value = x.isCubeTexture && x.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pf.makeRotationFromEuler(pi)), h.material.toneMapped = oe.getTransfer(x.colorSpace) !== Me, (u !== x || d !== x.version || f !== s.toneMapping) && (h.material.needsUpdate = !0, u = x, d = x.version, f = s.toneMapping), h.layers.enableAll(), w.unshift(h, h.geometry, h.material, 0, 0, null)) : x && x.isTexture && (c === void 0 && (c = new O(
      new Ie(2, 2),
      new Re({
        name: "BackgroundMaterial",
        uniforms: ss(Cn.background.uniforms),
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
    }), i.update(c)), c.material.uniforms.t2D.value = x, c.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, c.material.toneMapped = oe.getTransfer(x.colorSpace) !== Me, x.matrixAutoUpdate === !0 && x.updateMatrix(), c.material.uniforms.uvTransform.value.copy(x.matrix), (u !== x || d !== x.version || f !== s.toneMapping) && (c.material.needsUpdate = !0, u = x, d = x.version, f = s.toneMapping), c.layers.enableAll(), w.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function p(w, y) {
    w.getRGB(Cr, kc(s)), n.buffers.color.setClear(Cr.r, Cr.g, Cr.b, y, a);
  }
  return {
    getClearColor: function() {
      return o;
    },
    setClearColor: function(w, y = 1) {
      o.set(w), l = y, p(o, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(w) {
      l = w, p(o, l);
    },
    render: g,
    addToRenderList: m
  };
}
function Lf(s, t) {
  const e = s.getParameter(s.MAX_VERTEX_ATTRIBS), n = {}, i = d(null);
  let r = i, a = !1;
  function o(S, L, W, H, K) {
    let nt = !1;
    const Z = u(H, W, L);
    r !== Z && (r = Z, c(r.object)), nt = f(S, H, W, K), nt && v(S, H, W, K), K !== null && t.update(K, s.ELEMENT_ARRAY_BUFFER), (nt || a) && (a = !1, x(S, L, W, H), K !== null && s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, t.get(K).buffer));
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
  function u(S, L, W) {
    const H = W.wireframe === !0;
    let K = n[S.id];
    K === void 0 && (K = {}, n[S.id] = K);
    let nt = K[L.id];
    nt === void 0 && (nt = {}, K[L.id] = nt);
    let Z = nt[H];
    return Z === void 0 && (Z = d(l()), nt[H] = Z), Z;
  }
  function d(S) {
    const L = [], W = [], H = [];
    for (let K = 0; K < e; K++)
      L[K] = 0, W[K] = 0, H[K] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: L,
      enabledAttributes: W,
      attributeDivisors: H,
      object: S,
      attributes: {},
      index: null
    };
  }
  function f(S, L, W, H) {
    const K = r.attributes, nt = L.attributes;
    let Z = 0;
    const ot = W.getAttributes();
    for (const Y in ot)
      if (ot[Y].location >= 0) {
        const _t = K[Y];
        let Dt = nt[Y];
        if (Dt === void 0 && (Y === "instanceMatrix" && S.instanceMatrix && (Dt = S.instanceMatrix), Y === "instanceColor" && S.instanceColor && (Dt = S.instanceColor)), _t === void 0 || _t.attribute !== Dt || Dt && _t.data !== Dt.data) return !0;
        Z++;
      }
    return r.attributesNum !== Z || r.index !== H;
  }
  function v(S, L, W, H) {
    const K = {}, nt = L.attributes;
    let Z = 0;
    const ot = W.getAttributes();
    for (const Y in ot)
      if (ot[Y].location >= 0) {
        let _t = nt[Y];
        _t === void 0 && (Y === "instanceMatrix" && S.instanceMatrix && (_t = S.instanceMatrix), Y === "instanceColor" && S.instanceColor && (_t = S.instanceColor));
        const Dt = {};
        Dt.attribute = _t, _t && _t.data && (Dt.data = _t.data), K[Y] = Dt, Z++;
      }
    r.attributes = K, r.attributesNum = Z, r.index = H;
  }
  function g() {
    const S = r.newAttributes;
    for (let L = 0, W = S.length; L < W; L++)
      S[L] = 0;
  }
  function m(S) {
    p(S, 0);
  }
  function p(S, L) {
    const W = r.newAttributes, H = r.enabledAttributes, K = r.attributeDivisors;
    W[S] = 1, H[S] === 0 && (s.enableVertexAttribArray(S), H[S] = 1), K[S] !== L && (s.vertexAttribDivisor(S, L), K[S] = L);
  }
  function w() {
    const S = r.newAttributes, L = r.enabledAttributes;
    for (let W = 0, H = L.length; W < H; W++)
      L[W] !== S[W] && (s.disableVertexAttribArray(W), L[W] = 0);
  }
  function y(S, L, W, H, K, nt, Z) {
    Z === !0 ? s.vertexAttribIPointer(S, L, W, K, nt) : s.vertexAttribPointer(S, L, W, H, K, nt);
  }
  function x(S, L, W, H) {
    g();
    const K = H.attributes, nt = W.getAttributes(), Z = L.defaultAttributeValues;
    for (const ot in nt) {
      const Y = nt[ot];
      if (Y.location >= 0) {
        let ht = K[ot];
        if (ht === void 0 && (ot === "instanceMatrix" && S.instanceMatrix && (ht = S.instanceMatrix), ot === "instanceColor" && S.instanceColor && (ht = S.instanceColor)), ht !== void 0) {
          const _t = ht.normalized, Dt = ht.itemSize, Kt = t.get(ht);
          if (Kt === void 0) continue;
          const he = Kt.buffer, j = Kt.type, st = Kt.bytesPerElement, Ct = j === s.INT || j === s.UNSIGNED_INT || ht.gpuType === 1013;
          if (ht.isInterleavedBufferAttribute) {
            const mt = ht.data, It = mt.stride, Gt = ht.offset;
            if (mt.isInstancedInterleavedBuffer) {
              for (let Zt = 0; Zt < Y.locationSize; Zt++)
                p(Y.location + Zt, mt.meshPerAttribute);
              S.isInstancedMesh !== !0 && H._maxInstanceCount === void 0 && (H._maxInstanceCount = mt.meshPerAttribute * mt.count);
            } else
              for (let Zt = 0; Zt < Y.locationSize; Zt++)
                m(Y.location + Zt);
            s.bindBuffer(s.ARRAY_BUFFER, he);
            for (let Zt = 0; Zt < Y.locationSize; Zt++)
              y(
                Y.location + Zt,
                Dt / Y.locationSize,
                j,
                _t,
                It * st,
                (Gt + Dt / Y.locationSize * Zt) * st,
                Ct
              );
          } else {
            if (ht.isInstancedBufferAttribute) {
              for (let mt = 0; mt < Y.locationSize; mt++)
                p(Y.location + mt, ht.meshPerAttribute);
              S.isInstancedMesh !== !0 && H._maxInstanceCount === void 0 && (H._maxInstanceCount = ht.meshPerAttribute * ht.count);
            } else
              for (let mt = 0; mt < Y.locationSize; mt++)
                m(Y.location + mt);
            s.bindBuffer(s.ARRAY_BUFFER, he);
            for (let mt = 0; mt < Y.locationSize; mt++)
              y(
                Y.location + mt,
                Dt / Y.locationSize,
                j,
                _t,
                Dt * st,
                Dt / Y.locationSize * mt * st,
                Ct
              );
          }
        } else if (Z !== void 0) {
          const _t = Z[ot];
          if (_t !== void 0)
            switch (_t.length) {
              case 2:
                s.vertexAttrib2fv(Y.location, _t);
                break;
              case 3:
                s.vertexAttrib3fv(Y.location, _t);
                break;
              case 4:
                s.vertexAttrib4fv(Y.location, _t);
                break;
              default:
                s.vertexAttrib1fv(Y.location, _t);
            }
        }
      }
    }
    w();
  }
  function I() {
    D();
    for (const S in n) {
      const L = n[S];
      for (const W in L) {
        const H = L[W];
        for (const K in H)
          h(H[K].object), delete H[K];
        delete L[W];
      }
      delete n[S];
    }
  }
  function C(S) {
    if (n[S.id] === void 0) return;
    const L = n[S.id];
    for (const W in L) {
      const H = L[W];
      for (const K in H)
        h(H[K].object), delete H[K];
      delete L[W];
    }
    delete n[S.id];
  }
  function R(S) {
    for (const L in n) {
      const W = n[L];
      if (W[S.id] === void 0) continue;
      const H = W[S.id];
      for (const K in H)
        h(H[K].object), delete H[K];
      delete W[S.id];
    }
  }
  function D() {
    b(), a = !0, r !== i && (r = i, c(r.object));
  }
  function b() {
    i.geometry = null, i.program = null, i.wireframe = !1;
  }
  return {
    setup: o,
    reset: D,
    resetDefaultState: b,
    dispose: I,
    releaseStatesOfGeometry: C,
    releaseStatesOfProgram: R,
    initAttributes: g,
    enableAttribute: m,
    disableUnusedAttributes: w
  };
}
function Ff(s, t, e) {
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
    for (let v = 0; v < u; v++)
      f += h[v];
    e.update(f, n, 1);
  }
  function l(c, h, u, d) {
    if (u === 0) return;
    const f = t.get("WEBGL_multi_draw");
    if (f === null)
      for (let v = 0; v < c.length; v++)
        a(c[v], h[v], d[v]);
    else {
      f.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, d, 0, u);
      let v = 0;
      for (let g = 0; g < u; g++)
        v += h[g] * d[g];
      e.update(v, n, 1);
    }
  }
  this.setMode = i, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function If(s, t, e, n) {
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
    const D = R === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(R !== 1009 && n.convert(R) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    R !== 1015 && !D);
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
  const u = e.logarithmicDepthBuffer === !0, d = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), f = s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS), v = s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS), g = s.getParameter(s.MAX_TEXTURE_SIZE), m = s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE), p = s.getParameter(s.MAX_VERTEX_ATTRIBS), w = s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS), y = s.getParameter(s.MAX_VARYING_VECTORS), x = s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS), I = v > 0, C = s.getParameter(s.MAX_SAMPLES);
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
    maxVertexTextures: v,
    maxTextureSize: g,
    maxCubemapSize: m,
    maxAttributes: p,
    maxVertexUniforms: w,
    maxVaryings: y,
    maxFragmentUniforms: x,
    vertexTextures: I,
    maxSamples: C
  };
}
function Uf(s) {
  const t = this;
  let e = null, n = 0, i = !1, r = !1;
  const a = new vi(), o = new $t(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, d) {
    const f = u.length !== 0 || d || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || i;
    return i = d, n = u.length, f;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(u, d) {
    e = h(u, d, 0);
  }, this.setState = function(u, d, f) {
    const v = u.clippingPlanes, g = u.clipIntersection, m = u.clipShadows, p = s.get(u);
    if (!i || v === null || v.length === 0 || r && !m)
      r ? h(null) : c();
    else {
      const w = r ? 0 : n, y = w * 4;
      let x = p.clippingState || null;
      l.value = x, x = h(v, d, y, f);
      for (let I = 0; I !== y; ++I)
        x[I] = e[I];
      p.clippingState = x, this.numIntersection = g ? this.numPlanes : 0, this.numPlanes += w;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, d, f, v) {
    const g = u !== null ? u.length : 0;
    let m = null;
    if (g !== 0) {
      if (m = l.value, v !== !0 || m === null) {
        const p = f + g * 4, w = d.matrixWorldInverse;
        o.getNormalMatrix(w), (m === null || m.length < p) && (m = new Float32Array(p));
        for (let y = 0, x = f; y !== g; ++y, x += 4)
          a.copy(u[y]).applyMatrix4(w, o), a.normal.toArray(m, x), m[x + 3] = a.constant;
      }
      l.value = m, l.needsUpdate = !0;
    }
    return t.numPlanes = g, t.numIntersection = 0, m;
  }
}
function Nf(s) {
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
            const c = new qh(l.height);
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
class ho extends Gc {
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
const ns = 4, zl = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Mi = 20, ka = /* @__PURE__ */ new ho(), Ol = /* @__PURE__ */ new ct();
let Ga = null, Va = 0, Ha = 0, Wa = !1;
const _i = (1 + Math.sqrt(5)) / 2, $i = 1 / _i, kl = [
  /* @__PURE__ */ new T(-_i, $i, 0),
  /* @__PURE__ */ new T(_i, $i, 0),
  /* @__PURE__ */ new T(-$i, 0, _i),
  /* @__PURE__ */ new T($i, 0, _i),
  /* @__PURE__ */ new T(0, _i, -$i),
  /* @__PURE__ */ new T(0, _i, $i),
  /* @__PURE__ */ new T(-1, 1, -1),
  /* @__PURE__ */ new T(1, 1, -1),
  /* @__PURE__ */ new T(-1, 1, 1),
  /* @__PURE__ */ new T(1, 1, 1)
];
class no {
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
    Ga = this._renderer.getRenderTarget(), Va = this._renderer.getActiveCubeFace(), Ha = this._renderer.getActiveMipmapLevel(), Wa = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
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
    this._cubemapMaterial === null && (this._cubemapMaterial = Hl(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Vl(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(Ga, Va, Ha), this._renderer.xr.enabled = Wa, t.scissorTest = !1, Rr(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), Ga = this._renderer.getRenderTarget(), Va = this._renderer.getActiveCubeFace(), Ha = this._renderer.getActiveMipmapLevel(), Wa = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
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
    }, i = Gl(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Gl(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Bf(r)), this._blurMaterial = zf(r, t, e);
    }
    return i;
  }
  _compileMaterial(t) {
    const e = new O(this._lodPlanes[0], t);
    this._renderer.compile(e, ka);
  }
  _sceneToCubeUV(t, e, n, i) {
    const o = new cn(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, d = h.toneMapping;
    h.getClearColor(Ol), h.toneMapping = 0, h.autoClear = !1;
    const f = new Qt({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), v = new O(new Xt(), f);
    let g = !1;
    const m = t.background;
    m ? m.isColor && (f.color.copy(m), t.background = null, g = !0) : (f.color.copy(Ol), g = !0);
    for (let p = 0; p < 6; p++) {
      const w = p % 3;
      w === 0 ? (o.up.set(0, l[p], 0), o.lookAt(c[p], 0, 0)) : w === 1 ? (o.up.set(0, 0, l[p]), o.lookAt(0, c[p], 0)) : (o.up.set(0, l[p], 0), o.lookAt(0, 0, c[p]));
      const y = this._cubeSize;
      Rr(i, w * y, p > 2 ? y : 0, y, y), h.setRenderTarget(i), g && h.render(v, o), h.render(t, o);
    }
    v.geometry.dispose(), v.material.dispose(), h.toneMapping = d, h.autoClear = u, t.background = m;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, i = t.mapping === 301 || t.mapping === 302;
    i ? (this._cubemapMaterial === null && (this._cubemapMaterial = Hl()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Vl());
    const r = i ? this._cubemapMaterial : this._equirectMaterial, a = new O(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    const l = this._cubeSize;
    Rr(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(a, ka);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const i = this._lodPlanes.length;
    for (let r = 1; r < i; r++) {
      const a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = kl[(i - r - 1) % kl.length];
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
    const h = 3, u = new O(this._lodPlanes[i], c), d = c.uniforms, f = this._sizeLods[n] - 1, v = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * Mi - 1), g = r / v, m = isFinite(r) ? 1 + Math.floor(h * g) : Mi;
    m > Mi && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);
    const p = [];
    let w = 0;
    for (let R = 0; R < Mi; ++R) {
      const D = R / g, b = Math.exp(-D * D / 2);
      p.push(b), R === 0 ? w += b : R < m && (w += 2 * b);
    }
    for (let R = 0; R < p.length; R++)
      p[R] = p[R] / w;
    d.envMap.value = t.texture, d.samples.value = m, d.weights.value = p, d.latitudinal.value = a === "latitudinal", o && (d.poleAxis.value = o);
    const { _lodMax: y } = this;
    d.dTheta.value = v, d.mipInt.value = y - n;
    const x = this._sizeLods[i], I = 3 * x * (i > y - ns ? i - y + ns : 0), C = 4 * (this._cubeSize - x);
    Rr(e, I, C, 3 * x, 2 * x), l.setRenderTarget(e), l.render(u, ka);
  }
}
function Bf(s) {
  const t = [], e = [], n = [];
  let i = s;
  const r = s - ns + 1 + zl.length;
  for (let a = 0; a < r; a++) {
    const o = Math.pow(2, i);
    e.push(o);
    let l = 1 / o;
    a > s - ns ? l = zl[a - s + ns - 1] : a === 0 && (l = 0), n.push(l);
    const c = 1 / (o - 2), h = -c, u = 1 + c, d = [h, h, u, h, u, u, h, h, u, u, h, u], f = 6, v = 6, g = 3, m = 2, p = 1, w = new Float32Array(g * v * f), y = new Float32Array(m * v * f), x = new Float32Array(p * v * f);
    for (let C = 0; C < f; C++) {
      const R = C % 3 * 2 / 3 - 1, D = C > 2 ? 0 : -1, b = [
        R,
        D,
        0,
        R + 2 / 3,
        D,
        0,
        R + 2 / 3,
        D + 1,
        0,
        R,
        D,
        0,
        R + 2 / 3,
        D + 1,
        0,
        R,
        D + 1,
        0
      ];
      w.set(b, g * v * C), y.set(d, m * v * C);
      const S = [C, C, C, C, C, C];
      x.set(S, p * v * C);
    }
    const I = new Ce();
    I.setAttribute("position", new Le(w, g)), I.setAttribute("uv", new Le(y, m)), I.setAttribute("faceIndex", new Le(x, p)), t.push(I), i > ns && i--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function Gl(s, t, e) {
  const n = new pn(s, t, e);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function Rr(s, t, e, n, i) {
  s.viewport.set(t, e, n, i), s.scissor.set(t, e, n, i);
}
function zf(s, t, e) {
  const n = new Float32Array(Mi), i = new T(0, 1, 0);
  return new Re({
    name: "SphericalGaussianBlur",
    defines: {
      n: Mi,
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
    vertexShader: uo(),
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
function Vl() {
  return new Re({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: uo(),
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
function Hl() {
  return new Re({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: uo(),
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
function uo() {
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
function Of(s) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(o) {
    if (o && o.isTexture) {
      const l = o.mapping, c = l === 303 || l === 304, h = l === 301 || l === 302;
      if (c || h) {
        let u = t.get(o);
        const d = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== d)
          return e === null && (e = new no(s)), u = c ? e.fromEquirectangular(o, u) : e.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const f = o.image;
          return c && f && f.height > 0 || h && f && i(f) ? (e === null && (e = new no(s)), u = c ? e.fromEquirectangular(o) : e.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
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
function kf(s) {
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
      return i === null && Us("THREE.WebGLRenderer: " + n + " extension not supported."), i;
    }
  };
}
function Gf(s, t, e, n) {
  const i = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    const d = u.target;
    d.index !== null && t.remove(d.index);
    for (const v in d.attributes)
      t.remove(d.attributes[v]);
    for (const v in d.morphAttributes) {
      const g = d.morphAttributes[v];
      for (let m = 0, p = g.length; m < p; m++)
        t.remove(g[m]);
    }
    d.removeEventListener("dispose", a), delete i[d.id];
    const f = r.get(d);
    f && (t.remove(f), r.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount, e.memory.geometries--;
  }
  function o(u, d) {
    return i[d.id] === !0 || (d.addEventListener("dispose", a), i[d.id] = !0, e.memory.geometries++), d;
  }
  function l(u) {
    const d = u.attributes;
    for (const v in d)
      t.update(d[v], s.ARRAY_BUFFER);
    const f = u.morphAttributes;
    for (const v in f) {
      const g = f[v];
      for (let m = 0, p = g.length; m < p; m++)
        t.update(g[m], s.ARRAY_BUFFER);
    }
  }
  function c(u) {
    const d = [], f = u.index, v = u.attributes.position;
    let g = 0;
    if (f !== null) {
      const w = f.array;
      g = f.version;
      for (let y = 0, x = w.length; y < x; y += 3) {
        const I = w[y + 0], C = w[y + 1], R = w[y + 2];
        d.push(I, C, C, R, R, I);
      }
    } else if (v !== void 0) {
      const w = v.array;
      g = v.version;
      for (let y = 0, x = w.length / 3 - 1; y < x; y += 3) {
        const I = y + 0, C = y + 1, R = y + 2;
        d.push(I, C, C, R, R, I);
      }
    } else
      return;
    const m = new (Fc(d) ? Oc : zc)(d, 1);
    m.version = g;
    const p = r.get(u);
    p && t.remove(p), r.set(u, m);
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
function Vf(s, t, e) {
  let n;
  function i(d) {
    n = d;
  }
  let r, a;
  function o(d) {
    r = d.type, a = d.bytesPerElement;
  }
  function l(d, f) {
    s.drawElements(n, f, r, d * a), e.update(f, n, 1);
  }
  function c(d, f, v) {
    v !== 0 && (s.drawElementsInstanced(n, f, r, d * a, v), e.update(f, n, v));
  }
  function h(d, f, v) {
    if (v === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, d, 0, v);
    let m = 0;
    for (let p = 0; p < v; p++)
      m += f[p];
    e.update(m, n, 1);
  }
  function u(d, f, v, g) {
    if (v === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null)
      for (let p = 0; p < d.length; p++)
        c(d[p] / a, f[p], g[p]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, f, 0, r, d, 0, g, 0, v);
      let p = 0;
      for (let w = 0; w < v; w++)
        p += f[w] * g[w];
      e.update(p, n, 1);
    }
  }
  this.setMode = i, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function Hf(s) {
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
function Wf(s, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), i = new le();
  function r(a, o, l) {
    const c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let d = n.get(o);
    if (d === void 0 || d.count !== u) {
      let b = function() {
        R.dispose(), n.delete(o), o.removeEventListener("dispose", b);
      };
      d !== void 0 && d.texture.dispose();
      const f = o.morphAttributes.position !== void 0, v = o.morphAttributes.normal !== void 0, g = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], p = o.morphAttributes.normal || [], w = o.morphAttributes.color || [];
      let y = 0;
      f === !0 && (y = 1), v === !0 && (y = 2), g === !0 && (y = 3);
      let x = o.attributes.position.count * y, I = 1;
      x > t.maxTextureSize && (I = Math.ceil(x / t.maxTextureSize), x = t.maxTextureSize);
      const C = new Float32Array(x * I * 4 * u), R = new Uc(C, x, I, u);
      R.type = 1015, R.needsUpdate = !0;
      const D = y * 4;
      for (let S = 0; S < u; S++) {
        const L = m[S], W = p[S], H = w[S], K = x * I * 4 * S;
        for (let nt = 0; nt < L.count; nt++) {
          const Z = nt * D;
          f === !0 && (i.fromBufferAttribute(L, nt), C[K + Z + 0] = i.x, C[K + Z + 1] = i.y, C[K + Z + 2] = i.z, C[K + Z + 3] = 0), v === !0 && (i.fromBufferAttribute(W, nt), C[K + Z + 4] = i.x, C[K + Z + 5] = i.y, C[K + Z + 6] = i.z, C[K + Z + 7] = 0), g === !0 && (i.fromBufferAttribute(H, nt), C[K + Z + 8] = i.x, C[K + Z + 9] = i.y, C[K + Z + 10] = i.z, C[K + Z + 11] = H.itemSize === 4 ? i.w : 1);
        }
      }
      d = {
        count: u,
        texture: R,
        size: new at(x, I)
      }, n.set(o, d), o.addEventListener("dispose", b);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(s, "morphTexture", a.morphTexture, e);
    else {
      let f = 0;
      for (let g = 0; g < c.length; g++)
        f += c[g];
      const v = o.morphTargetsRelative ? 1 : 1 - f;
      l.getUniforms().setValue(s, "morphTargetBaseInfluence", v), l.getUniforms().setValue(s, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(s, "morphTargetsTexture", d.texture, e), l.getUniforms().setValue(s, "morphTargetsTextureSize", d.size);
  }
  return {
    update: r
  };
}
function Xf(s, t, e, n) {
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
class Wc extends Xe {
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
const Xc = /* @__PURE__ */ new Xe(), Wl = /* @__PURE__ */ new Wc(1, 1), qc = /* @__PURE__ */ new Uc(), Yc = /* @__PURE__ */ new Dh(), $c = /* @__PURE__ */ new Vc(), Xl = [], ql = [], Yl = new Float32Array(16), $l = new Float32Array(9), Kl = new Float32Array(4);
function cs(s, t, e) {
  const n = s[0];
  if (n <= 0 || n > 0) return s;
  const i = t * e;
  let r = Xl[i];
  if (r === void 0 && (r = new Float32Array(i), Xl[i] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a)
      o += e, s[a].toArray(r, o);
  }
  return r;
}
function Ne(s, t) {
  if (s.length !== t.length) return !1;
  for (let e = 0, n = s.length; e < n; e++)
    if (s[e] !== t[e]) return !1;
  return !0;
}
function Be(s, t) {
  for (let e = 0, n = t.length; e < n; e++)
    s[e] = t[e];
}
function Kr(s, t) {
  let e = ql[t];
  e === void 0 && (e = new Int32Array(t), ql[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = s.allocateTextureUnit();
  return e;
}
function qf(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1f(this.addr, t), e[0] = t);
}
function Yf(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ne(e, t)) return;
    s.uniform2fv(this.addr, t), Be(e, t);
  }
}
function $f(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (s.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (Ne(e, t)) return;
    s.uniform3fv(this.addr, t), Be(e, t);
  }
}
function Kf(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ne(e, t)) return;
    s.uniform4fv(this.addr, t), Be(e, t);
  }
}
function Zf(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ne(e, t)) return;
    s.uniformMatrix2fv(this.addr, !1, t), Be(e, t);
  } else {
    if (Ne(e, n)) return;
    Kl.set(n), s.uniformMatrix2fv(this.addr, !1, Kl), Be(e, n);
  }
}
function jf(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ne(e, t)) return;
    s.uniformMatrix3fv(this.addr, !1, t), Be(e, t);
  } else {
    if (Ne(e, n)) return;
    $l.set(n), s.uniformMatrix3fv(this.addr, !1, $l), Be(e, n);
  }
}
function Jf(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ne(e, t)) return;
    s.uniformMatrix4fv(this.addr, !1, t), Be(e, t);
  } else {
    if (Ne(e, n)) return;
    Yl.set(n), s.uniformMatrix4fv(this.addr, !1, Yl), Be(e, n);
  }
}
function Qf(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1i(this.addr, t), e[0] = t);
}
function tp(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ne(e, t)) return;
    s.uniform2iv(this.addr, t), Be(e, t);
  }
}
function ep(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Ne(e, t)) return;
    s.uniform3iv(this.addr, t), Be(e, t);
  }
}
function np(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ne(e, t)) return;
    s.uniform4iv(this.addr, t), Be(e, t);
  }
}
function ip(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1ui(this.addr, t), e[0] = t);
}
function sp(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ne(e, t)) return;
    s.uniform2uiv(this.addr, t), Be(e, t);
  }
}
function rp(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Ne(e, t)) return;
    s.uniform3uiv(this.addr, t), Be(e, t);
  }
}
function ap(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ne(e, t)) return;
    s.uniform4uiv(this.addr, t), Be(e, t);
  }
}
function op(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i);
  let r;
  this.type === s.SAMPLER_2D_SHADOW ? (Wl.compareFunction = 515, r = Wl) : r = Xc, e.setTexture2D(t || r, i);
}
function lp(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture3D(t || Yc, i);
}
function cp(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTextureCube(t || $c, i);
}
function hp(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture2DArray(t || qc, i);
}
function up(s) {
  switch (s) {
    case 5126:
      return qf;
    // FLOAT
    case 35664:
      return Yf;
    // _VEC2
    case 35665:
      return $f;
    // _VEC3
    case 35666:
      return Kf;
    // _VEC4
    case 35674:
      return Zf;
    // _MAT2
    case 35675:
      return jf;
    // _MAT3
    case 35676:
      return Jf;
    // _MAT4
    case 5124:
    case 35670:
      return Qf;
    // INT, BOOL
    case 35667:
    case 35671:
      return tp;
    // _VEC2
    case 35668:
    case 35672:
      return ep;
    // _VEC3
    case 35669:
    case 35673:
      return np;
    // _VEC4
    case 5125:
      return ip;
    // UINT
    case 36294:
      return sp;
    // _VEC2
    case 36295:
      return rp;
    // _VEC3
    case 36296:
      return ap;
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
      return op;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return lp;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return cp;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return hp;
  }
}
function dp(s, t) {
  s.uniform1fv(this.addr, t);
}
function fp(s, t) {
  const e = cs(t, this.size, 2);
  s.uniform2fv(this.addr, e);
}
function pp(s, t) {
  const e = cs(t, this.size, 3);
  s.uniform3fv(this.addr, e);
}
function mp(s, t) {
  const e = cs(t, this.size, 4);
  s.uniform4fv(this.addr, e);
}
function gp(s, t) {
  const e = cs(t, this.size, 4);
  s.uniformMatrix2fv(this.addr, !1, e);
}
function vp(s, t) {
  const e = cs(t, this.size, 9);
  s.uniformMatrix3fv(this.addr, !1, e);
}
function _p(s, t) {
  const e = cs(t, this.size, 16);
  s.uniformMatrix4fv(this.addr, !1, e);
}
function xp(s, t) {
  s.uniform1iv(this.addr, t);
}
function Mp(s, t) {
  s.uniform2iv(this.addr, t);
}
function yp(s, t) {
  s.uniform3iv(this.addr, t);
}
function Sp(s, t) {
  s.uniform4iv(this.addr, t);
}
function wp(s, t) {
  s.uniform1uiv(this.addr, t);
}
function Ep(s, t) {
  s.uniform2uiv(this.addr, t);
}
function bp(s, t) {
  s.uniform3uiv(this.addr, t);
}
function Tp(s, t) {
  s.uniform4uiv(this.addr, t);
}
function Ap(s, t, e) {
  const n = this.cache, i = t.length, r = Kr(e, i);
  Ne(n, r) || (s.uniform1iv(this.addr, r), Be(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2D(t[a] || Xc, r[a]);
}
function Cp(s, t, e) {
  const n = this.cache, i = t.length, r = Kr(e, i);
  Ne(n, r) || (s.uniform1iv(this.addr, r), Be(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture3D(t[a] || Yc, r[a]);
}
function Rp(s, t, e) {
  const n = this.cache, i = t.length, r = Kr(e, i);
  Ne(n, r) || (s.uniform1iv(this.addr, r), Be(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTextureCube(t[a] || $c, r[a]);
}
function Pp(s, t, e) {
  const n = this.cache, i = t.length, r = Kr(e, i);
  Ne(n, r) || (s.uniform1iv(this.addr, r), Be(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2DArray(t[a] || qc, r[a]);
}
function Dp(s) {
  switch (s) {
    case 5126:
      return dp;
    // FLOAT
    case 35664:
      return fp;
    // _VEC2
    case 35665:
      return pp;
    // _VEC3
    case 35666:
      return mp;
    // _VEC4
    case 35674:
      return gp;
    // _MAT2
    case 35675:
      return vp;
    // _MAT3
    case 35676:
      return _p;
    // _MAT4
    case 5124:
    case 35670:
      return xp;
    // INT, BOOL
    case 35667:
    case 35671:
      return Mp;
    // _VEC2
    case 35668:
    case 35672:
      return yp;
    // _VEC3
    case 35669:
    case 35673:
      return Sp;
    // _VEC4
    case 5125:
      return wp;
    // UINT
    case 36294:
      return Ep;
    // _VEC2
    case 36295:
      return bp;
    // _VEC3
    case 36296:
      return Tp;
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
      return Ap;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Cp;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Rp;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Pp;
  }
}
class Lp {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = up(e.type);
  }
}
class Fp {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Dp(e.type);
  }
}
class Ip {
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
const Xa = /(\w+)(\])?(\[|\.)?/g;
function Zl(s, t) {
  s.seq.push(t), s.map[t.id] = t;
}
function Up(s, t, e) {
  const n = s.name, i = n.length;
  for (Xa.lastIndex = 0; ; ) {
    const r = Xa.exec(n), a = Xa.lastIndex;
    let o = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === i) {
      Zl(e, c === void 0 ? new Lp(o, s, t) : new Fp(o, s, t));
      break;
    } else {
      let u = e.map[o];
      u === void 0 && (u = new Ip(o), Zl(e, u)), e = u;
    }
  }
}
class Vr {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; ++i) {
      const r = t.getActiveUniform(e, i), a = t.getUniformLocation(e, r.name);
      Up(r, a, this);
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
function jl(s, t, e) {
  const n = s.createShader(t);
  return s.shaderSource(n, e), s.compileShader(n), n;
}
const Np = 37297;
let Bp = 0;
function zp(s, t) {
  const e = s.split(`
`), n = [], i = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = i; a < r; a++) {
    const o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
const Jl = /* @__PURE__ */ new $t();
function Op(s) {
  oe._getMatrix(Jl, oe.workingColorSpace, s);
  const t = `mat3( ${Jl.elements.map((e) => e.toFixed(4))} )`;
  switch (oe.getTransfer(s)) {
    case $r:
      return [t, "LinearTransferOETF"];
    case Me:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", s), [t, "LinearTransferOETF"];
  }
}
function Ql(s, t, e) {
  const n = s.getShaderParameter(t, s.COMPILE_STATUS), i = s.getShaderInfoLog(t).trim();
  if (n && i === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(i);
  if (r) {
    const a = parseInt(r[1]);
    return e.toUpperCase() + `

` + i + `

` + zp(s.getShaderSource(t), a);
  } else
    return i;
}
function kp(s, t) {
  const e = Op(t);
  return [
    `vec4 ${s}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function Gp(s, t) {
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
const Pr = /* @__PURE__ */ new T();
function Vp() {
  oe.getLuminanceCoefficients(Pr);
  const s = Pr.x.toFixed(4), t = Pr.y.toFixed(4), e = Pr.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function Hp(s) {
  return [
    s.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    s.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(Ns).join(`
`);
}
function Wp(s) {
  const t = [];
  for (const e in s) {
    const n = s[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function Xp(s, t) {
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
function Ns(s) {
  return s !== "";
}
function tc(s, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return s.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function ec(s, t) {
  return s.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const qp = /^[ \t]*#include +<([\w\d./]+)>/gm;
function io(s) {
  return s.replace(qp, $p);
}
const Yp = /* @__PURE__ */ new Map();
function $p(s, t) {
  let e = jt[t];
  if (e === void 0) {
    const n = Yp.get(t);
    if (n !== void 0)
      e = jt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return io(e);
}
const Kp = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function nc(s) {
  return s.replace(Kp, Zp);
}
function Zp(s, t, e, n) {
  let i = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return i;
}
function ic(s) {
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
function jp(s) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return s.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : s.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : s.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function Jp(s) {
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
function Qp(s) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (s.envMap)
    switch (s.envMapMode) {
      case 302:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function tm(s) {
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
function em(s) {
  const t = s.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function nm(s, t, e, n) {
  const i = s.getContext(), r = e.defines;
  let a = e.vertexShader, o = e.fragmentShader;
  const l = jp(e), c = Jp(e), h = Qp(e), u = tm(e), d = em(e), f = Hp(e), v = Wp(r), g = i.createProgram();
  let m, p, w = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    v
  ].filter(Ns).join(`
`), m.length > 0 && (m += `
`), p = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    v
  ].filter(Ns).join(`
`), p.length > 0 && (p += `
`)) : (m = [
    ic(e),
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
  ].filter(Ns).join(`
`), p = [
    ic(e),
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
    e.toneMapping !== 0 ? jt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? Gp("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    jt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    kp("linearToOutputTexel", e.outputColorSpace),
    Vp(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(Ns).join(`
`)), a = io(a), a = tc(a, e), a = ec(a, e), o = io(o), o = tc(o, e), o = ec(o, e), a = nc(a), o = nc(o), e.isRawShaderMaterial !== !0 && (w = `#version 300 es
`, m = [
    f,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + m, p = [
    "#define varying in",
    e.glslVersion === vl ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === vl ? "" : "#define gl_FragColor pc_fragColor",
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
  const y = w + m + a, x = w + p + o, I = jl(i, i.VERTEX_SHADER, y), C = jl(i, i.FRAGMENT_SHADER, x);
  i.attachShader(g, I), i.attachShader(g, C), e.index0AttributeName !== void 0 ? i.bindAttribLocation(g, 0, e.index0AttributeName) : e.morphTargets === !0 && i.bindAttribLocation(g, 0, "position"), i.linkProgram(g);
  function R(L) {
    if (s.debug.checkShaderErrors) {
      const W = i.getProgramInfoLog(g).trim(), H = i.getShaderInfoLog(I).trim(), K = i.getShaderInfoLog(C).trim();
      let nt = !0, Z = !0;
      if (i.getProgramParameter(g, i.LINK_STATUS) === !1)
        if (nt = !1, typeof s.debug.onShaderError == "function")
          s.debug.onShaderError(i, g, I, C);
        else {
          const ot = Ql(i, I, "vertex"), Y = Ql(i, C, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(g, i.VALIDATE_STATUS) + `

Material Name: ` + L.name + `
Material Type: ` + L.type + `

Program Info Log: ` + W + `
` + ot + `
` + Y
          );
        }
      else W !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", W) : (H === "" || K === "") && (Z = !1);
      Z && (L.diagnostics = {
        runnable: nt,
        programLog: W,
        vertexShader: {
          log: H,
          prefix: m
        },
        fragmentShader: {
          log: K,
          prefix: p
        }
      });
    }
    i.deleteShader(I), i.deleteShader(C), D = new Vr(i, g), b = Xp(i, g);
  }
  let D;
  this.getUniforms = function() {
    return D === void 0 && R(this), D;
  };
  let b;
  this.getAttributes = function() {
    return b === void 0 && R(this), b;
  };
  let S = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return S === !1 && (S = i.getProgramParameter(g, Np)), S;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(g), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = Bp++, this.cacheKey = t, this.usedTimes = 1, this.program = g, this.vertexShader = I, this.fragmentShader = C, this;
}
let im = 0;
class sm {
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
    return n === void 0 && (n = new rm(t), e.set(t, n)), n;
  }
}
class rm {
  constructor(t) {
    this.id = im++, this.code = t, this.usedTimes = 0;
  }
}
function am(s, t, e, n, i, r, a) {
  const o = new Nc(), l = new sm(), c = /* @__PURE__ */ new Set(), h = [], u = i.logarithmicDepthBuffer, d = i.vertexTextures;
  let f = i.precision;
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
  function m(b, S, L, W, H) {
    const K = W.fog, nt = H.geometry, Z = b.isMeshStandardMaterial ? W.environment : null, ot = (b.isMeshStandardMaterial ? e : t).get(b.envMap || Z), Y = ot && ot.mapping === 306 ? ot.image.height : null, ht = v[b.type];
    b.precision !== null && (f = i.getMaxPrecision(b.precision), f !== b.precision && console.warn("THREE.WebGLProgram.getParameters:", b.precision, "not supported, using", f, "instead."));
    const _t = nt.morphAttributes.position || nt.morphAttributes.normal || nt.morphAttributes.color, Dt = _t !== void 0 ? _t.length : 0;
    let Kt = 0;
    nt.morphAttributes.position !== void 0 && (Kt = 1), nt.morphAttributes.normal !== void 0 && (Kt = 2), nt.morphAttributes.color !== void 0 && (Kt = 3);
    let he, j, st, Ct;
    if (ht) {
      const se = Cn[ht];
      he = se.vertexShader, j = se.fragmentShader;
    } else
      he = b.vertexShader, j = b.fragmentShader, l.update(b), st = l.getVertexShaderID(b), Ct = l.getFragmentShaderID(b);
    const mt = s.getRenderTarget(), It = s.state.buffers.depth.getReversed(), Gt = H.isInstancedMesh === !0, Zt = H.isBatchedMesh === !0, ge = !!b.map, qt = !!b.matcap, Yt = !!ot, z = !!b.aoMap, ie = !!b.lightMap, Ht = !!b.bumpMap, Bt = !!b.normalMap, Et = !!b.displacementMap, ve = !!b.emissiveMap, Lt = !!b.metalnessMap, A = !!b.roughnessMap, M = b.anisotropy > 0, G = b.clearcoat > 0, J = b.dispersion > 0, it = b.iridescence > 0, Q = b.sheen > 0, Tt = b.transmission > 0, pt = M && !!b.anisotropyMap, xt = G && !!b.clearcoatMap, te = G && !!b.clearcoatNormalMap, lt = G && !!b.clearcoatRoughnessMap, yt = it && !!b.iridescenceMap, Ut = it && !!b.iridescenceThicknessMap, Ft = Q && !!b.sheenColorMap, St = Q && !!b.sheenRoughnessMap, ee = !!b.specularMap, Wt = !!b.specularColorMap, de = !!b.specularIntensityMap, U = Tt && !!b.transmissionMap, ut = Tt && !!b.thicknessMap, $ = !!b.gradientMap, et = !!b.alphaMap, gt = b.alphaTest > 0, vt = !!b.alphaHash, Ot = !!b.extensions;
    let Se = 0;
    b.toneMapped && (mt === null || mt.isXRRenderTarget === !0) && (Se = s.toneMapping);
    const Ue = {
      shaderID: ht,
      shaderType: b.type,
      shaderName: b.name,
      vertexShader: he,
      fragmentShader: j,
      defines: b.defines,
      customVertexShaderID: st,
      customFragmentShaderID: Ct,
      isRawShaderMaterial: b.isRawShaderMaterial === !0,
      glslVersion: b.glslVersion,
      precision: f,
      batching: Zt,
      batchingColor: Zt && H._colorsTexture !== null,
      instancing: Gt,
      instancingColor: Gt && H.instanceColor !== null,
      instancingMorph: Gt && H.morphTexture !== null,
      supportsVertexTextures: d,
      outputColorSpace: mt === null ? s.outputColorSpace : mt.isXRRenderTarget === !0 ? mt.texture.colorSpace : os,
      alphaToCoverage: !!b.alphaToCoverage,
      map: ge,
      matcap: qt,
      envMap: Yt,
      envMapMode: Yt && ot.mapping,
      envMapCubeUVHeight: Y,
      aoMap: z,
      lightMap: ie,
      bumpMap: Ht,
      normalMap: Bt,
      displacementMap: d && Et,
      emissiveMap: ve,
      normalMapObjectSpace: Bt && b.normalMapType === 1,
      normalMapTangentSpace: Bt && b.normalMapType === 0,
      metalnessMap: Lt,
      roughnessMap: A,
      anisotropy: M,
      anisotropyMap: pt,
      clearcoat: G,
      clearcoatMap: xt,
      clearcoatNormalMap: te,
      clearcoatRoughnessMap: lt,
      dispersion: J,
      iridescence: it,
      iridescenceMap: yt,
      iridescenceThicknessMap: Ut,
      sheen: Q,
      sheenColorMap: Ft,
      sheenRoughnessMap: St,
      specularMap: ee,
      specularColorMap: Wt,
      specularIntensityMap: de,
      transmission: Tt,
      transmissionMap: U,
      thicknessMap: ut,
      gradientMap: $,
      opaque: b.transparent === !1 && b.blending === 1 && b.alphaToCoverage === !1,
      alphaMap: et,
      alphaTest: gt,
      alphaHash: vt,
      combine: b.combine,
      //
      mapUv: ge && g(b.map.channel),
      aoMapUv: z && g(b.aoMap.channel),
      lightMapUv: ie && g(b.lightMap.channel),
      bumpMapUv: Ht && g(b.bumpMap.channel),
      normalMapUv: Bt && g(b.normalMap.channel),
      displacementMapUv: Et && g(b.displacementMap.channel),
      emissiveMapUv: ve && g(b.emissiveMap.channel),
      metalnessMapUv: Lt && g(b.metalnessMap.channel),
      roughnessMapUv: A && g(b.roughnessMap.channel),
      anisotropyMapUv: pt && g(b.anisotropyMap.channel),
      clearcoatMapUv: xt && g(b.clearcoatMap.channel),
      clearcoatNormalMapUv: te && g(b.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: lt && g(b.clearcoatRoughnessMap.channel),
      iridescenceMapUv: yt && g(b.iridescenceMap.channel),
      iridescenceThicknessMapUv: Ut && g(b.iridescenceThicknessMap.channel),
      sheenColorMapUv: Ft && g(b.sheenColorMap.channel),
      sheenRoughnessMapUv: St && g(b.sheenRoughnessMap.channel),
      specularMapUv: ee && g(b.specularMap.channel),
      specularColorMapUv: Wt && g(b.specularColorMap.channel),
      specularIntensityMapUv: de && g(b.specularIntensityMap.channel),
      transmissionMapUv: U && g(b.transmissionMap.channel),
      thicknessMapUv: ut && g(b.thicknessMap.channel),
      alphaMapUv: et && g(b.alphaMap.channel),
      //
      vertexTangents: !!nt.attributes.tangent && (Bt || M),
      vertexColors: b.vertexColors,
      vertexAlphas: b.vertexColors === !0 && !!nt.attributes.color && nt.attributes.color.itemSize === 4,
      pointsUvs: H.isPoints === !0 && !!nt.attributes.uv && (ge || et),
      fog: !!K,
      useFog: b.fog === !0,
      fogExp2: !!K && K.isFogExp2,
      flatShading: b.flatShading === !0,
      sizeAttenuation: b.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: It,
      skinning: H.isSkinnedMesh === !0,
      morphTargets: nt.morphAttributes.position !== void 0,
      morphNormals: nt.morphAttributes.normal !== void 0,
      morphColors: nt.morphAttributes.color !== void 0,
      morphTargetsCount: Dt,
      morphTextureStride: Kt,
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
      numClippingPlanes: a.numPlanes,
      numClipIntersection: a.numIntersection,
      dithering: b.dithering,
      shadowMapEnabled: s.shadowMap.enabled && L.length > 0,
      shadowMapType: s.shadowMap.type,
      toneMapping: Se,
      decodeVideoTexture: ge && b.map.isVideoTexture === !0 && oe.getTransfer(b.map.colorSpace) === Me,
      decodeVideoTextureEmissive: ve && b.emissiveMap.isVideoTexture === !0 && oe.getTransfer(b.emissiveMap.colorSpace) === Me,
      premultipliedAlpha: b.premultipliedAlpha,
      doubleSided: b.side === 2,
      flipSided: b.side === 1,
      useDepthPacking: b.depthPacking >= 0,
      depthPacking: b.depthPacking || 0,
      index0AttributeName: b.index0AttributeName,
      extensionClipCullDistance: Ot && b.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Ot && b.extensions.multiDraw === !0 || Zt) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: b.customProgramCacheKey()
    };
    return Ue.vertexUv1s = c.has(1), Ue.vertexUv2s = c.has(2), Ue.vertexUv3s = c.has(3), c.clear(), Ue;
  }
  function p(b) {
    const S = [];
    if (b.shaderID ? S.push(b.shaderID) : (S.push(b.customVertexShaderID), S.push(b.customFragmentShaderID)), b.defines !== void 0)
      for (const L in b.defines)
        S.push(L), S.push(b.defines[L]);
    return b.isRawShaderMaterial === !1 && (w(S, b), y(S, b), S.push(s.outputColorSpace)), S.push(b.customProgramCacheKey), S.join();
  }
  function w(b, S) {
    b.push(S.precision), b.push(S.outputColorSpace), b.push(S.envMapMode), b.push(S.envMapCubeUVHeight), b.push(S.mapUv), b.push(S.alphaMapUv), b.push(S.lightMapUv), b.push(S.aoMapUv), b.push(S.bumpMapUv), b.push(S.normalMapUv), b.push(S.displacementMapUv), b.push(S.emissiveMapUv), b.push(S.metalnessMapUv), b.push(S.roughnessMapUv), b.push(S.anisotropyMapUv), b.push(S.clearcoatMapUv), b.push(S.clearcoatNormalMapUv), b.push(S.clearcoatRoughnessMapUv), b.push(S.iridescenceMapUv), b.push(S.iridescenceThicknessMapUv), b.push(S.sheenColorMapUv), b.push(S.sheenRoughnessMapUv), b.push(S.specularMapUv), b.push(S.specularColorMapUv), b.push(S.specularIntensityMapUv), b.push(S.transmissionMapUv), b.push(S.thicknessMapUv), b.push(S.combine), b.push(S.fogExp2), b.push(S.sizeAttenuation), b.push(S.morphTargetsCount), b.push(S.morphAttributeCount), b.push(S.numDirLights), b.push(S.numPointLights), b.push(S.numSpotLights), b.push(S.numSpotLightMaps), b.push(S.numHemiLights), b.push(S.numRectAreaLights), b.push(S.numDirLightShadows), b.push(S.numPointLightShadows), b.push(S.numSpotLightShadows), b.push(S.numSpotLightShadowsWithMaps), b.push(S.numLightProbes), b.push(S.shadowMapType), b.push(S.toneMapping), b.push(S.numClippingPlanes), b.push(S.numClipIntersection), b.push(S.depthPacking);
  }
  function y(b, S) {
    o.disableAll(), S.supportsVertexTextures && o.enable(0), S.instancing && o.enable(1), S.instancingColor && o.enable(2), S.instancingMorph && o.enable(3), S.matcap && o.enable(4), S.envMap && o.enable(5), S.normalMapObjectSpace && o.enable(6), S.normalMapTangentSpace && o.enable(7), S.clearcoat && o.enable(8), S.iridescence && o.enable(9), S.alphaTest && o.enable(10), S.vertexColors && o.enable(11), S.vertexAlphas && o.enable(12), S.vertexUv1s && o.enable(13), S.vertexUv2s && o.enable(14), S.vertexUv3s && o.enable(15), S.vertexTangents && o.enable(16), S.anisotropy && o.enable(17), S.alphaHash && o.enable(18), S.batching && o.enable(19), S.dispersion && o.enable(20), S.batchingColor && o.enable(21), b.push(o.mask), o.disableAll(), S.fog && o.enable(0), S.useFog && o.enable(1), S.flatShading && o.enable(2), S.logarithmicDepthBuffer && o.enable(3), S.reverseDepthBuffer && o.enable(4), S.skinning && o.enable(5), S.morphTargets && o.enable(6), S.morphNormals && o.enable(7), S.morphColors && o.enable(8), S.premultipliedAlpha && o.enable(9), S.shadowMapEnabled && o.enable(10), S.doubleSided && o.enable(11), S.flipSided && o.enable(12), S.useDepthPacking && o.enable(13), S.dithering && o.enable(14), S.transmission && o.enable(15), S.sheen && o.enable(16), S.opaque && o.enable(17), S.pointsUvs && o.enable(18), S.decodeVideoTexture && o.enable(19), S.decodeVideoTextureEmissive && o.enable(20), S.alphaToCoverage && o.enable(21), b.push(o.mask);
  }
  function x(b) {
    const S = v[b.type];
    let L;
    if (S) {
      const W = Cn[S];
      L = Wr.clone(W.uniforms);
    } else
      L = b.uniforms;
    return L;
  }
  function I(b, S) {
    let L;
    for (let W = 0, H = h.length; W < H; W++) {
      const K = h[W];
      if (K.cacheKey === S) {
        L = K, ++L.usedTimes;
        break;
      }
    }
    return L === void 0 && (L = new nm(s, S, b, r), h.push(L)), L;
  }
  function C(b) {
    if (--b.usedTimes === 0) {
      const S = h.indexOf(b);
      h[S] = h[h.length - 1], h.pop(), b.destroy();
    }
  }
  function R(b) {
    l.remove(b);
  }
  function D() {
    l.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: p,
    getUniforms: x,
    acquireProgram: I,
    releaseProgram: C,
    releaseShaderCache: R,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: D
  };
}
function om() {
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
function lm(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.material.id !== t.material.id ? s.material.id - t.material.id : s.z !== t.z ? s.z - t.z : s.id - t.id;
}
function sc(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.z !== t.z ? t.z - s.z : s.id - t.id;
}
function rc() {
  const s = [];
  let t = 0;
  const e = [], n = [], i = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, i.length = 0;
  }
  function a(u, d, f, v, g, m) {
    let p = s[t];
    return p === void 0 ? (p = {
      id: u.id,
      object: u,
      geometry: d,
      material: f,
      groupOrder: v,
      renderOrder: u.renderOrder,
      z: g,
      group: m
    }, s[t] = p) : (p.id = u.id, p.object = u, p.geometry = d, p.material = f, p.groupOrder = v, p.renderOrder = u.renderOrder, p.z = g, p.group = m), t++, p;
  }
  function o(u, d, f, v, g, m) {
    const p = a(u, d, f, v, g, m);
    f.transmission > 0 ? n.push(p) : f.transparent === !0 ? i.push(p) : e.push(p);
  }
  function l(u, d, f, v, g, m) {
    const p = a(u, d, f, v, g, m);
    f.transmission > 0 ? n.unshift(p) : f.transparent === !0 ? i.unshift(p) : e.unshift(p);
  }
  function c(u, d) {
    e.length > 1 && e.sort(u || lm), n.length > 1 && n.sort(d || sc), i.length > 1 && i.sort(d || sc);
  }
  function h() {
    for (let u = t, d = s.length; u < d; u++) {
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
function cm() {
  let s = /* @__PURE__ */ new WeakMap();
  function t(n, i) {
    const r = s.get(n);
    let a;
    return r === void 0 ? (a = new rc(), s.set(n, [a])) : i >= r.length ? (a = new rc(), r.push(a)) : a = r[i], a;
  }
  function e() {
    s = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function hm() {
  const s = {};
  return {
    get: function(t) {
      if (s[t.id] !== void 0)
        return s[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new T(),
            color: new ct()
          };
          break;
        case "SpotLight":
          e = {
            position: new T(),
            direction: new T(),
            color: new ct(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new T(),
            color: new ct(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new T(),
            skyColor: new ct(),
            groundColor: new ct()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new ct(),
            position: new T(),
            halfWidth: new T(),
            halfHeight: new T()
          };
          break;
      }
      return s[t.id] = e, e;
    }
  };
}
function um() {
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
let dm = 0;
function fm(s, t) {
  return (t.castShadow ? 2 : 0) - (s.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (s.map ? 1 : 0);
}
function pm(s) {
  const t = new hm(), e = um(), n = {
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
  const i = new T(), r = new ue(), a = new ue();
  function o(c) {
    let h = 0, u = 0, d = 0;
    for (let b = 0; b < 9; b++) n.probe[b].set(0, 0, 0);
    let f = 0, v = 0, g = 0, m = 0, p = 0, w = 0, y = 0, x = 0, I = 0, C = 0, R = 0;
    c.sort(fm);
    for (let b = 0, S = c.length; b < S; b++) {
      const L = c[b], W = L.color, H = L.intensity, K = L.distance, nt = L.shadow && L.shadow.map ? L.shadow.map.texture : null;
      if (L.isAmbientLight)
        h += W.r * H, u += W.g * H, d += W.b * H;
      else if (L.isLightProbe) {
        for (let Z = 0; Z < 9; Z++)
          n.probe[Z].addScaledVector(L.sh.coefficients[Z], H);
        R++;
      } else if (L.isDirectionalLight) {
        const Z = t.get(L);
        if (Z.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow) {
          const ot = L.shadow, Y = e.get(L);
          Y.shadowIntensity = ot.intensity, Y.shadowBias = ot.bias, Y.shadowNormalBias = ot.normalBias, Y.shadowRadius = ot.radius, Y.shadowMapSize = ot.mapSize, n.directionalShadow[f] = Y, n.directionalShadowMap[f] = nt, n.directionalShadowMatrix[f] = L.shadow.matrix, w++;
        }
        n.directional[f] = Z, f++;
      } else if (L.isSpotLight) {
        const Z = t.get(L);
        Z.position.setFromMatrixPosition(L.matrixWorld), Z.color.copy(W).multiplyScalar(H), Z.distance = K, Z.coneCos = Math.cos(L.angle), Z.penumbraCos = Math.cos(L.angle * (1 - L.penumbra)), Z.decay = L.decay, n.spot[g] = Z;
        const ot = L.shadow;
        if (L.map && (n.spotLightMap[I] = L.map, I++, ot.updateMatrices(L), L.castShadow && C++), n.spotLightMatrix[g] = ot.matrix, L.castShadow) {
          const Y = e.get(L);
          Y.shadowIntensity = ot.intensity, Y.shadowBias = ot.bias, Y.shadowNormalBias = ot.normalBias, Y.shadowRadius = ot.radius, Y.shadowMapSize = ot.mapSize, n.spotShadow[g] = Y, n.spotShadowMap[g] = nt, x++;
        }
        g++;
      } else if (L.isRectAreaLight) {
        const Z = t.get(L);
        Z.color.copy(W).multiplyScalar(H), Z.halfWidth.set(L.width * 0.5, 0, 0), Z.halfHeight.set(0, L.height * 0.5, 0), n.rectArea[m] = Z, m++;
      } else if (L.isPointLight) {
        const Z = t.get(L);
        if (Z.color.copy(L.color).multiplyScalar(L.intensity), Z.distance = L.distance, Z.decay = L.decay, L.castShadow) {
          const ot = L.shadow, Y = e.get(L);
          Y.shadowIntensity = ot.intensity, Y.shadowBias = ot.bias, Y.shadowNormalBias = ot.normalBias, Y.shadowRadius = ot.radius, Y.shadowMapSize = ot.mapSize, Y.shadowCameraNear = ot.camera.near, Y.shadowCameraFar = ot.camera.far, n.pointShadow[v] = Y, n.pointShadowMap[v] = nt, n.pointShadowMatrix[v] = L.shadow.matrix, y++;
        }
        n.point[v] = Z, v++;
      } else if (L.isHemisphereLight) {
        const Z = t.get(L);
        Z.skyColor.copy(L.color).multiplyScalar(H), Z.groundColor.copy(L.groundColor).multiplyScalar(H), n.hemi[p] = Z, p++;
      }
    }
    m > 0 && (s.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = ft.LTC_FLOAT_1, n.rectAreaLTC2 = ft.LTC_FLOAT_2) : (n.rectAreaLTC1 = ft.LTC_HALF_1, n.rectAreaLTC2 = ft.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = d;
    const D = n.hash;
    (D.directionalLength !== f || D.pointLength !== v || D.spotLength !== g || D.rectAreaLength !== m || D.hemiLength !== p || D.numDirectionalShadows !== w || D.numPointShadows !== y || D.numSpotShadows !== x || D.numSpotMaps !== I || D.numLightProbes !== R) && (n.directional.length = f, n.spot.length = g, n.rectArea.length = m, n.point.length = v, n.hemi.length = p, n.directionalShadow.length = w, n.directionalShadowMap.length = w, n.pointShadow.length = y, n.pointShadowMap.length = y, n.spotShadow.length = x, n.spotShadowMap.length = x, n.directionalShadowMatrix.length = w, n.pointShadowMatrix.length = y, n.spotLightMatrix.length = x + I - C, n.spotLightMap.length = I, n.numSpotLightShadowsWithMaps = C, n.numLightProbes = R, D.directionalLength = f, D.pointLength = v, D.spotLength = g, D.rectAreaLength = m, D.hemiLength = p, D.numDirectionalShadows = w, D.numPointShadows = y, D.numSpotShadows = x, D.numSpotMaps = I, D.numLightProbes = R, n.version = dm++);
  }
  function l(c, h) {
    let u = 0, d = 0, f = 0, v = 0, g = 0;
    const m = h.matrixWorldInverse;
    for (let p = 0, w = c.length; p < w; p++) {
      const y = c[p];
      if (y.isDirectionalLight) {
        const x = n.directional[u];
        x.direction.setFromMatrixPosition(y.matrixWorld), i.setFromMatrixPosition(y.target.matrixWorld), x.direction.sub(i), x.direction.transformDirection(m), u++;
      } else if (y.isSpotLight) {
        const x = n.spot[f];
        x.position.setFromMatrixPosition(y.matrixWorld), x.position.applyMatrix4(m), x.direction.setFromMatrixPosition(y.matrixWorld), i.setFromMatrixPosition(y.target.matrixWorld), x.direction.sub(i), x.direction.transformDirection(m), f++;
      } else if (y.isRectAreaLight) {
        const x = n.rectArea[v];
        x.position.setFromMatrixPosition(y.matrixWorld), x.position.applyMatrix4(m), a.identity(), r.copy(y.matrixWorld), r.premultiply(m), a.extractRotation(r), x.halfWidth.set(y.width * 0.5, 0, 0), x.halfHeight.set(0, y.height * 0.5, 0), x.halfWidth.applyMatrix4(a), x.halfHeight.applyMatrix4(a), v++;
      } else if (y.isPointLight) {
        const x = n.point[d];
        x.position.setFromMatrixPosition(y.matrixWorld), x.position.applyMatrix4(m), d++;
      } else if (y.isHemisphereLight) {
        const x = n.hemi[g];
        x.direction.setFromMatrixPosition(y.matrixWorld), x.direction.transformDirection(m), g++;
      }
    }
  }
  return {
    setup: o,
    setupView: l,
    state: n
  };
}
function ac(s) {
  const t = new pm(s), e = [], n = [];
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
function mm(s) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(i, r = 0) {
    const a = t.get(i);
    let o;
    return a === void 0 ? (o = new ac(s), t.set(i, [o])) : r >= a.length ? (o = new ac(s), a.push(o)) : o = a[r], o;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
class gm extends ii {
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
class vm extends ii {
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
const _m = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, xm = `uniform sampler2D shadow_pass;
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
function Mm(s, t, e) {
  let n = new co();
  const i = new at(), r = new at(), a = new le(), o = new gm({ depthPacking: 3201 }), l = new vm(), c = {}, h = e.maxTextureSize, u = { 0: 1, 1: 0, 2: 2 }, d = new Re({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new at() },
      radius: { value: 4 }
    },
    vertexShader: _m,
    fragmentShader: xm
  }), f = d.clone();
  f.defines.HORIZONTAL_PASS = 1;
  const v = new Ce();
  v.setAttribute(
    "position",
    new Le(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const g = new O(v, d), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let p = this.type;
  this.render = function(C, R, D) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || C.length === 0) return;
    const b = s.getRenderTarget(), S = s.getActiveCubeFace(), L = s.getActiveMipmapLevel(), W = s.state;
    W.setBlending(0), W.buffers.color.setClear(1, 1, 1, 1), W.buffers.depth.setTest(!0), W.setScissorTest(!1);
    const H = p !== 3 && this.type === 3, K = p === 3 && this.type !== 3;
    for (let nt = 0, Z = C.length; nt < Z; nt++) {
      const ot = C[nt], Y = ot.shadow;
      if (Y === void 0) {
        console.warn("THREE.WebGLShadowMap:", ot, "has no shadow.");
        continue;
      }
      if (Y.autoUpdate === !1 && Y.needsUpdate === !1) continue;
      i.copy(Y.mapSize);
      const ht = Y.getFrameExtents();
      if (i.multiply(ht), r.copy(Y.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / ht.x), i.x = r.x * ht.x, Y.mapSize.x = r.x), i.y > h && (r.y = Math.floor(h / ht.y), i.y = r.y * ht.y, Y.mapSize.y = r.y)), Y.map === null || H === !0 || K === !0) {
        const Dt = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        Y.map !== null && Y.map.dispose(), Y.map = new pn(i.x, i.y, Dt), Y.map.texture.name = ot.name + ".shadowMap", Y.camera.updateProjectionMatrix();
      }
      s.setRenderTarget(Y.map), s.clear();
      const _t = Y.getViewportCount();
      for (let Dt = 0; Dt < _t; Dt++) {
        const Kt = Y.getViewport(Dt);
        a.set(
          r.x * Kt.x,
          r.y * Kt.y,
          r.x * Kt.z,
          r.y * Kt.w
        ), W.viewport(a), Y.updateMatrices(ot, Dt), n = Y.getFrustum(), x(R, D, Y.camera, ot, this.type);
      }
      Y.isPointLightShadow !== !0 && this.type === 3 && w(Y, D), Y.needsUpdate = !1;
    }
    p = this.type, m.needsUpdate = !1, s.setRenderTarget(b, S, L);
  };
  function w(C, R) {
    const D = t.update(g);
    d.defines.VSM_SAMPLES !== C.blurSamples && (d.defines.VSM_SAMPLES = C.blurSamples, f.defines.VSM_SAMPLES = C.blurSamples, d.needsUpdate = !0, f.needsUpdate = !0), C.mapPass === null && (C.mapPass = new pn(i.x, i.y)), d.uniforms.shadow_pass.value = C.map.texture, d.uniforms.resolution.value = C.mapSize, d.uniforms.radius.value = C.radius, s.setRenderTarget(C.mapPass), s.clear(), s.renderBufferDirect(R, null, D, d, g, null), f.uniforms.shadow_pass.value = C.mapPass.texture, f.uniforms.resolution.value = C.mapSize, f.uniforms.radius.value = C.radius, s.setRenderTarget(C.map), s.clear(), s.renderBufferDirect(R, null, D, f, g, null);
  }
  function y(C, R, D, b) {
    let S = null;
    const L = D.isPointLight === !0 ? C.customDistanceMaterial : C.customDepthMaterial;
    if (L !== void 0)
      S = L;
    else if (S = D.isPointLight === !0 ? l : o, s.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0) {
      const W = S.uuid, H = R.uuid;
      let K = c[W];
      K === void 0 && (K = {}, c[W] = K);
      let nt = K[H];
      nt === void 0 && (nt = S.clone(), K[H] = nt, R.addEventListener("dispose", I)), S = nt;
    }
    if (S.visible = R.visible, S.wireframe = R.wireframe, b === 3 ? S.side = R.shadowSide !== null ? R.shadowSide : R.side : S.side = R.shadowSide !== null ? R.shadowSide : u[R.side], S.alphaMap = R.alphaMap, S.alphaTest = R.alphaTest, S.map = R.map, S.clipShadows = R.clipShadows, S.clippingPlanes = R.clippingPlanes, S.clipIntersection = R.clipIntersection, S.displacementMap = R.displacementMap, S.displacementScale = R.displacementScale, S.displacementBias = R.displacementBias, S.wireframeLinewidth = R.wireframeLinewidth, S.linewidth = R.linewidth, D.isPointLight === !0 && S.isMeshDistanceMaterial === !0) {
      const W = s.properties.get(S);
      W.light = D;
    }
    return S;
  }
  function x(C, R, D, b, S) {
    if (C.visible === !1) return;
    if (C.layers.test(R.layers) && (C.isMesh || C.isLine || C.isPoints) && (C.castShadow || C.receiveShadow && S === 3) && (!C.frustumCulled || n.intersectsObject(C))) {
      C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse, C.matrixWorld);
      const H = t.update(C), K = C.material;
      if (Array.isArray(K)) {
        const nt = H.groups;
        for (let Z = 0, ot = nt.length; Z < ot; Z++) {
          const Y = nt[Z], ht = K[Y.materialIndex];
          if (ht && ht.visible) {
            const _t = y(C, ht, b, S);
            C.onBeforeShadow(s, C, R, D, H, _t, Y), s.renderBufferDirect(D, null, H, _t, C, Y), C.onAfterShadow(s, C, R, D, H, _t, Y);
          }
        }
      } else if (K.visible) {
        const nt = y(C, K, b, S);
        C.onBeforeShadow(s, C, R, D, H, nt, null), s.renderBufferDirect(D, null, H, nt, C, null), C.onAfterShadow(s, C, R, D, H, nt, null);
      }
    }
    const W = C.children;
    for (let H = 0, K = W.length; H < K; H++)
      x(W[H], R, D, b, S);
  }
  function I(C) {
    C.target.removeEventListener("dispose", I);
    for (const D in c) {
      const b = c[D], S = C.target.uuid;
      S in b && (b[S].dispose(), delete b[S]);
    }
  }
}
const ym = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function Sm(s, t) {
  function e() {
    let U = !1;
    const ut = new le();
    let $ = null;
    const et = new le(0, 0, 0, 0);
    return {
      setMask: function(gt) {
        $ !== gt && !U && (s.colorMask(gt, gt, gt, gt), $ = gt);
      },
      setLocked: function(gt) {
        U = gt;
      },
      setClear: function(gt, vt, Ot, Se, Ue) {
        Ue === !0 && (gt *= Se, vt *= Se, Ot *= Se), ut.set(gt, vt, Ot, Se), et.equals(ut) === !1 && (s.clearColor(gt, vt, Ot, Se), et.copy(ut));
      },
      reset: function() {
        U = !1, $ = null, et.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let U = !1, ut = !1, $ = null, et = null, gt = null;
    return {
      setReversed: function(vt) {
        if (ut !== vt) {
          const Ot = t.get("EXT_clip_control");
          ut ? Ot.clipControlEXT(Ot.LOWER_LEFT_EXT, Ot.ZERO_TO_ONE_EXT) : Ot.clipControlEXT(Ot.LOWER_LEFT_EXT, Ot.NEGATIVE_ONE_TO_ONE_EXT);
          const Se = gt;
          gt = null, this.setClear(Se);
        }
        ut = vt;
      },
      getReversed: function() {
        return ut;
      },
      setTest: function(vt) {
        vt ? mt(s.DEPTH_TEST) : It(s.DEPTH_TEST);
      },
      setMask: function(vt) {
        $ !== vt && !U && (s.depthMask(vt), $ = vt);
      },
      setFunc: function(vt) {
        if (ut && (vt = ym[vt]), et !== vt) {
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
          et = vt;
        }
      },
      setLocked: function(vt) {
        U = vt;
      },
      setClear: function(vt) {
        gt !== vt && (ut && (vt = 1 - vt), s.clearDepth(vt), gt = vt);
      },
      reset: function() {
        U = !1, $ = null, et = null, gt = null, ut = !1;
      }
    };
  }
  function i() {
    let U = !1, ut = null, $ = null, et = null, gt = null, vt = null, Ot = null, Se = null, Ue = null;
    return {
      setTest: function(se) {
        U || (se ? mt(s.STENCIL_TEST) : It(s.STENCIL_TEST));
      },
      setMask: function(se) {
        ut !== se && !U && (s.stencilMask(se), ut = se);
      },
      setFunc: function(se, tn, sn) {
        ($ !== se || et !== tn || gt !== sn) && (s.stencilFunc(se, tn, sn), $ = se, et = tn, gt = sn);
      },
      setOp: function(se, tn, sn) {
        (vt !== se || Ot !== tn || Se !== sn) && (s.stencilOp(se, tn, sn), vt = se, Ot = tn, Se = sn);
      },
      setLocked: function(se) {
        U = se;
      },
      setClear: function(se) {
        Ue !== se && (s.clearStencil(se), Ue = se);
      },
      reset: function() {
        U = !1, ut = null, $ = null, et = null, gt = null, vt = null, Ot = null, Se = null, Ue = null;
      }
    };
  }
  const r = new e(), a = new n(), o = new i(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], v = null, g = !1, m = null, p = null, w = null, y = null, x = null, I = null, C = null, R = new ct(0, 0, 0), D = 0, b = !1, S = null, L = null, W = null, H = null, K = null;
  const nt = s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let Z = !1, ot = 0;
  const Y = s.getParameter(s.VERSION);
  Y.indexOf("WebGL") !== -1 ? (ot = parseFloat(/^WebGL (\d)/.exec(Y)[1]), Z = ot >= 1) : Y.indexOf("OpenGL ES") !== -1 && (ot = parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]), Z = ot >= 2);
  let ht = null, _t = {};
  const Dt = s.getParameter(s.SCISSOR_BOX), Kt = s.getParameter(s.VIEWPORT), he = new le().fromArray(Dt), j = new le().fromArray(Kt);
  function st(U, ut, $, et) {
    const gt = new Uint8Array(4), vt = s.createTexture();
    s.bindTexture(U, vt), s.texParameteri(U, s.TEXTURE_MIN_FILTER, s.NEAREST), s.texParameteri(U, s.TEXTURE_MAG_FILTER, s.NEAREST);
    for (let Ot = 0; Ot < $; Ot++)
      U === s.TEXTURE_3D || U === s.TEXTURE_2D_ARRAY ? s.texImage3D(ut, 0, s.RGBA, 1, 1, et, 0, s.RGBA, s.UNSIGNED_BYTE, gt) : s.texImage2D(ut + Ot, 0, s.RGBA, 1, 1, 0, s.RGBA, s.UNSIGNED_BYTE, gt);
    return vt;
  }
  const Ct = {};
  Ct[s.TEXTURE_2D] = st(s.TEXTURE_2D, s.TEXTURE_2D, 1), Ct[s.TEXTURE_CUBE_MAP] = st(s.TEXTURE_CUBE_MAP, s.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Ct[s.TEXTURE_2D_ARRAY] = st(s.TEXTURE_2D_ARRAY, s.TEXTURE_2D_ARRAY, 1, 1), Ct[s.TEXTURE_3D] = st(s.TEXTURE_3D, s.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), mt(s.DEPTH_TEST), a.setFunc(3), Ht(!1), Bt(1), mt(s.CULL_FACE), z(0);
  function mt(U) {
    h[U] !== !0 && (s.enable(U), h[U] = !0);
  }
  function It(U) {
    h[U] !== !1 && (s.disable(U), h[U] = !1);
  }
  function Gt(U, ut) {
    return u[U] !== ut ? (s.bindFramebuffer(U, ut), u[U] = ut, U === s.DRAW_FRAMEBUFFER && (u[s.FRAMEBUFFER] = ut), U === s.FRAMEBUFFER && (u[s.DRAW_FRAMEBUFFER] = ut), !0) : !1;
  }
  function Zt(U, ut) {
    let $ = f, et = !1;
    if (U) {
      $ = d.get(ut), $ === void 0 && ($ = [], d.set(ut, $));
      const gt = U.textures;
      if ($.length !== gt.length || $[0] !== s.COLOR_ATTACHMENT0) {
        for (let vt = 0, Ot = gt.length; vt < Ot; vt++)
          $[vt] = s.COLOR_ATTACHMENT0 + vt;
        $.length = gt.length, et = !0;
      }
    } else
      $[0] !== s.BACK && ($[0] = s.BACK, et = !0);
    et && s.drawBuffers($);
  }
  function ge(U) {
    return v !== U ? (s.useProgram(U), v = U, !0) : !1;
  }
  const qt = {
    100: s.FUNC_ADD,
    101: s.FUNC_SUBTRACT,
    102: s.FUNC_REVERSE_SUBTRACT
  };
  qt[103] = s.MIN, qt[104] = s.MAX;
  const Yt = {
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
  function z(U, ut, $, et, gt, vt, Ot, Se, Ue, se) {
    if (U === 0) {
      g === !0 && (It(s.BLEND), g = !1);
      return;
    }
    if (g === !1 && (mt(s.BLEND), g = !0), U !== 5) {
      if (U !== m || se !== b) {
        if ((p !== 100 || x !== 100) && (s.blendEquation(s.FUNC_ADD), p = 100, x = 100), se)
          switch (U) {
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
              console.error("THREE.WebGLState: Invalid blending: ", U);
              break;
          }
        else
          switch (U) {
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
              console.error("THREE.WebGLState: Invalid blending: ", U);
              break;
          }
        w = null, y = null, I = null, C = null, R.set(0, 0, 0), D = 0, m = U, b = se;
      }
      return;
    }
    gt = gt || ut, vt = vt || $, Ot = Ot || et, (ut !== p || gt !== x) && (s.blendEquationSeparate(qt[ut], qt[gt]), p = ut, x = gt), ($ !== w || et !== y || vt !== I || Ot !== C) && (s.blendFuncSeparate(Yt[$], Yt[et], Yt[vt], Yt[Ot]), w = $, y = et, I = vt, C = Ot), (Se.equals(R) === !1 || Ue !== D) && (s.blendColor(Se.r, Se.g, Se.b, Ue), R.copy(Se), D = Ue), m = U, b = !1;
  }
  function ie(U, ut) {
    U.side === 2 ? It(s.CULL_FACE) : mt(s.CULL_FACE);
    let $ = U.side === 1;
    ut && ($ = !$), Ht($), U.blending === 1 && U.transparent === !1 ? z(0) : z(U.blending, U.blendEquation, U.blendSrc, U.blendDst, U.blendEquationAlpha, U.blendSrcAlpha, U.blendDstAlpha, U.blendColor, U.blendAlpha, U.premultipliedAlpha), a.setFunc(U.depthFunc), a.setTest(U.depthTest), a.setMask(U.depthWrite), r.setMask(U.colorWrite);
    const et = U.stencilWrite;
    o.setTest(et), et && (o.setMask(U.stencilWriteMask), o.setFunc(U.stencilFunc, U.stencilRef, U.stencilFuncMask), o.setOp(U.stencilFail, U.stencilZFail, U.stencilZPass)), ve(U.polygonOffset, U.polygonOffsetFactor, U.polygonOffsetUnits), U.alphaToCoverage === !0 ? mt(s.SAMPLE_ALPHA_TO_COVERAGE) : It(s.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Ht(U) {
    S !== U && (U ? s.frontFace(s.CW) : s.frontFace(s.CCW), S = U);
  }
  function Bt(U) {
    U !== 0 ? (mt(s.CULL_FACE), U !== L && (U === 1 ? s.cullFace(s.BACK) : U === 2 ? s.cullFace(s.FRONT) : s.cullFace(s.FRONT_AND_BACK))) : It(s.CULL_FACE), L = U;
  }
  function Et(U) {
    U !== W && (Z && s.lineWidth(U), W = U);
  }
  function ve(U, ut, $) {
    U ? (mt(s.POLYGON_OFFSET_FILL), (H !== ut || K !== $) && (s.polygonOffset(ut, $), H = ut, K = $)) : It(s.POLYGON_OFFSET_FILL);
  }
  function Lt(U) {
    U ? mt(s.SCISSOR_TEST) : It(s.SCISSOR_TEST);
  }
  function A(U) {
    U === void 0 && (U = s.TEXTURE0 + nt - 1), ht !== U && (s.activeTexture(U), ht = U);
  }
  function M(U, ut, $) {
    $ === void 0 && (ht === null ? $ = s.TEXTURE0 + nt - 1 : $ = ht);
    let et = _t[$];
    et === void 0 && (et = { type: void 0, texture: void 0 }, _t[$] = et), (et.type !== U || et.texture !== ut) && (ht !== $ && (s.activeTexture($), ht = $), s.bindTexture(U, ut || Ct[U]), et.type = U, et.texture = ut);
  }
  function G() {
    const U = _t[ht];
    U !== void 0 && U.type !== void 0 && (s.bindTexture(U.type, null), U.type = void 0, U.texture = void 0);
  }
  function J() {
    try {
      s.compressedTexImage2D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function it() {
    try {
      s.compressedTexImage3D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function Q() {
    try {
      s.texSubImage2D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function Tt() {
    try {
      s.texSubImage3D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function pt() {
    try {
      s.compressedTexSubImage2D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function xt() {
    try {
      s.compressedTexSubImage3D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function te() {
    try {
      s.texStorage2D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function lt() {
    try {
      s.texStorage3D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function yt() {
    try {
      s.texImage2D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function Ut() {
    try {
      s.texImage3D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function Ft(U) {
    he.equals(U) === !1 && (s.scissor(U.x, U.y, U.z, U.w), he.copy(U));
  }
  function St(U) {
    j.equals(U) === !1 && (s.viewport(U.x, U.y, U.z, U.w), j.copy(U));
  }
  function ee(U, ut) {
    let $ = c.get(ut);
    $ === void 0 && ($ = /* @__PURE__ */ new WeakMap(), c.set(ut, $));
    let et = $.get(U);
    et === void 0 && (et = s.getUniformBlockIndex(ut, U.name), $.set(U, et));
  }
  function Wt(U, ut) {
    const et = c.get(ut).get(U);
    l.get(ut) !== et && (s.uniformBlockBinding(ut, et, U.__bindingPointIndex), l.set(ut, et));
  }
  function de() {
    s.disable(s.BLEND), s.disable(s.CULL_FACE), s.disable(s.DEPTH_TEST), s.disable(s.POLYGON_OFFSET_FILL), s.disable(s.SCISSOR_TEST), s.disable(s.STENCIL_TEST), s.disable(s.SAMPLE_ALPHA_TO_COVERAGE), s.blendEquation(s.FUNC_ADD), s.blendFunc(s.ONE, s.ZERO), s.blendFuncSeparate(s.ONE, s.ZERO, s.ONE, s.ZERO), s.blendColor(0, 0, 0, 0), s.colorMask(!0, !0, !0, !0), s.clearColor(0, 0, 0, 0), s.depthMask(!0), s.depthFunc(s.LESS), a.setReversed(!1), s.clearDepth(1), s.stencilMask(4294967295), s.stencilFunc(s.ALWAYS, 0, 4294967295), s.stencilOp(s.KEEP, s.KEEP, s.KEEP), s.clearStencil(0), s.cullFace(s.BACK), s.frontFace(s.CCW), s.polygonOffset(0, 0), s.activeTexture(s.TEXTURE0), s.bindFramebuffer(s.FRAMEBUFFER, null), s.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), s.bindFramebuffer(s.READ_FRAMEBUFFER, null), s.useProgram(null), s.lineWidth(1), s.scissor(0, 0, s.canvas.width, s.canvas.height), s.viewport(0, 0, s.canvas.width, s.canvas.height), h = {}, ht = null, _t = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], v = null, g = !1, m = null, p = null, w = null, y = null, x = null, I = null, C = null, R = new ct(0, 0, 0), D = 0, b = !1, S = null, L = null, W = null, H = null, K = null, he.set(0, 0, s.canvas.width, s.canvas.height), j.set(0, 0, s.canvas.width, s.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return {
    buffers: {
      color: r,
      depth: a,
      stencil: o
    },
    enable: mt,
    disable: It,
    bindFramebuffer: Gt,
    drawBuffers: Zt,
    useProgram: ge,
    setBlending: z,
    setMaterial: ie,
    setFlipSided: Ht,
    setCullFace: Bt,
    setLineWidth: Et,
    setPolygonOffset: ve,
    setScissorTest: Lt,
    activeTexture: A,
    bindTexture: M,
    unbindTexture: G,
    compressedTexImage2D: J,
    compressedTexImage3D: it,
    texImage2D: yt,
    texImage3D: Ut,
    updateUBOMapping: ee,
    uniformBlockBinding: Wt,
    texStorage2D: te,
    texStorage3D: lt,
    texSubImage2D: Q,
    texSubImage3D: Tt,
    compressedTexSubImage2D: pt,
    compressedTexSubImage3D: xt,
    scissor: Ft,
    viewport: St,
    reset: de
  };
}
function oc(s, t, e, n) {
  const i = wm(n);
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
function wm(s) {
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
function Em(s, t, e, n, i, r, a) {
  const o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new at(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const d = /* @__PURE__ */ new WeakMap();
  let f = !1;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function v(A, M) {
    return f ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(A, M)
    ) : Gs("canvas");
  }
  function g(A, M, G) {
    let J = 1;
    const it = Lt(A);
    if ((it.width > G || it.height > G) && (J = G / Math.max(it.width, it.height)), J < 1)
      if (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && A instanceof ImageBitmap || typeof VideoFrame < "u" && A instanceof VideoFrame) {
        const Q = Math.floor(J * it.width), Tt = Math.floor(J * it.height);
        u === void 0 && (u = v(Q, Tt));
        const pt = M ? v(Q, Tt) : u;
        return pt.width = Q, pt.height = Tt, pt.getContext("2d").drawImage(A, 0, 0, Q, Tt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + it.width + "x" + it.height + ") to (" + Q + "x" + Tt + ")."), pt;
      } else
        return "data" in A && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + it.width + "x" + it.height + ")."), A;
    return A;
  }
  function m(A) {
    return A.generateMipmaps;
  }
  function p(A) {
    s.generateMipmap(A);
  }
  function w(A) {
    return A.isWebGLCubeRenderTarget ? s.TEXTURE_CUBE_MAP : A.isWebGL3DRenderTarget ? s.TEXTURE_3D : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture ? s.TEXTURE_2D_ARRAY : s.TEXTURE_2D;
  }
  function y(A, M, G, J, it = !1) {
    if (A !== null) {
      if (s[A] !== void 0) return s[A];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let Q = M;
    if (M === s.RED && (G === s.FLOAT && (Q = s.R32F), G === s.HALF_FLOAT && (Q = s.R16F), G === s.UNSIGNED_BYTE && (Q = s.R8)), M === s.RED_INTEGER && (G === s.UNSIGNED_BYTE && (Q = s.R8UI), G === s.UNSIGNED_SHORT && (Q = s.R16UI), G === s.UNSIGNED_INT && (Q = s.R32UI), G === s.BYTE && (Q = s.R8I), G === s.SHORT && (Q = s.R16I), G === s.INT && (Q = s.R32I)), M === s.RG && (G === s.FLOAT && (Q = s.RG32F), G === s.HALF_FLOAT && (Q = s.RG16F), G === s.UNSIGNED_BYTE && (Q = s.RG8)), M === s.RG_INTEGER && (G === s.UNSIGNED_BYTE && (Q = s.RG8UI), G === s.UNSIGNED_SHORT && (Q = s.RG16UI), G === s.UNSIGNED_INT && (Q = s.RG32UI), G === s.BYTE && (Q = s.RG8I), G === s.SHORT && (Q = s.RG16I), G === s.INT && (Q = s.RG32I)), M === s.RGB_INTEGER && (G === s.UNSIGNED_BYTE && (Q = s.RGB8UI), G === s.UNSIGNED_SHORT && (Q = s.RGB16UI), G === s.UNSIGNED_INT && (Q = s.RGB32UI), G === s.BYTE && (Q = s.RGB8I), G === s.SHORT && (Q = s.RGB16I), G === s.INT && (Q = s.RGB32I)), M === s.RGBA_INTEGER && (G === s.UNSIGNED_BYTE && (Q = s.RGBA8UI), G === s.UNSIGNED_SHORT && (Q = s.RGBA16UI), G === s.UNSIGNED_INT && (Q = s.RGBA32UI), G === s.BYTE && (Q = s.RGBA8I), G === s.SHORT && (Q = s.RGBA16I), G === s.INT && (Q = s.RGBA32I)), M === s.RGB && G === s.UNSIGNED_INT_5_9_9_9_REV && (Q = s.RGB9_E5), M === s.RGBA) {
      const Tt = it ? $r : oe.getTransfer(J);
      G === s.FLOAT && (Q = s.RGBA32F), G === s.HALF_FLOAT && (Q = s.RGBA16F), G === s.UNSIGNED_BYTE && (Q = Tt === Me ? s.SRGB8_ALPHA8 : s.RGBA8), G === s.UNSIGNED_SHORT_4_4_4_4 && (Q = s.RGBA4), G === s.UNSIGNED_SHORT_5_5_5_1 && (Q = s.RGB5_A1);
    }
    return (Q === s.R16F || Q === s.R32F || Q === s.RG16F || Q === s.RG32F || Q === s.RGBA16F || Q === s.RGBA32F) && t.get("EXT_color_buffer_float"), Q;
  }
  function x(A, M) {
    let G;
    return A ? M === null || M === 1014 || M === 1020 ? G = s.DEPTH24_STENCIL8 : M === 1015 ? G = s.DEPTH32F_STENCIL8 : M === 1012 && (G = s.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : M === null || M === 1014 || M === 1020 ? G = s.DEPTH_COMPONENT24 : M === 1015 ? G = s.DEPTH_COMPONENT32F : M === 1012 && (G = s.DEPTH_COMPONENT16), G;
  }
  function I(A, M) {
    return m(A) === !0 || A.isFramebufferTexture && A.minFilter !== 1003 && A.minFilter !== 1006 ? Math.log2(Math.max(M.width, M.height)) + 1 : A.mipmaps !== void 0 && A.mipmaps.length > 0 ? A.mipmaps.length : A.isCompressedTexture && Array.isArray(A.image) ? M.mipmaps.length : 1;
  }
  function C(A) {
    const M = A.target;
    M.removeEventListener("dispose", C), D(M), M.isVideoTexture && h.delete(M);
  }
  function R(A) {
    const M = A.target;
    M.removeEventListener("dispose", R), S(M);
  }
  function D(A) {
    const M = n.get(A);
    if (M.__webglInit === void 0) return;
    const G = A.source, J = d.get(G);
    if (J) {
      const it = J[M.__cacheKey];
      it.usedTimes--, it.usedTimes === 0 && b(A), Object.keys(J).length === 0 && d.delete(G);
    }
    n.remove(A);
  }
  function b(A) {
    const M = n.get(A);
    s.deleteTexture(M.__webglTexture);
    const G = A.source, J = d.get(G);
    delete J[M.__cacheKey], a.memory.textures--;
  }
  function S(A) {
    const M = n.get(A);
    if (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)), A.isWebGLCubeRenderTarget)
      for (let J = 0; J < 6; J++) {
        if (Array.isArray(M.__webglFramebuffer[J]))
          for (let it = 0; it < M.__webglFramebuffer[J].length; it++) s.deleteFramebuffer(M.__webglFramebuffer[J][it]);
        else
          s.deleteFramebuffer(M.__webglFramebuffer[J]);
        M.__webglDepthbuffer && s.deleteRenderbuffer(M.__webglDepthbuffer[J]);
      }
    else {
      if (Array.isArray(M.__webglFramebuffer))
        for (let J = 0; J < M.__webglFramebuffer.length; J++) s.deleteFramebuffer(M.__webglFramebuffer[J]);
      else
        s.deleteFramebuffer(M.__webglFramebuffer);
      if (M.__webglDepthbuffer && s.deleteRenderbuffer(M.__webglDepthbuffer), M.__webglMultisampledFramebuffer && s.deleteFramebuffer(M.__webglMultisampledFramebuffer), M.__webglColorRenderbuffer)
        for (let J = 0; J < M.__webglColorRenderbuffer.length; J++)
          M.__webglColorRenderbuffer[J] && s.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);
      M.__webglDepthRenderbuffer && s.deleteRenderbuffer(M.__webglDepthRenderbuffer);
    }
    const G = A.textures;
    for (let J = 0, it = G.length; J < it; J++) {
      const Q = n.get(G[J]);
      Q.__webglTexture && (s.deleteTexture(Q.__webglTexture), a.memory.textures--), n.remove(G[J]);
    }
    n.remove(A);
  }
  let L = 0;
  function W() {
    L = 0;
  }
  function H() {
    const A = L;
    return A >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + A + " texture units while this GPU supports only " + i.maxTextures), L += 1, A;
  }
  function K(A) {
    const M = [];
    return M.push(A.wrapS), M.push(A.wrapT), M.push(A.wrapR || 0), M.push(A.magFilter), M.push(A.minFilter), M.push(A.anisotropy), M.push(A.internalFormat), M.push(A.format), M.push(A.type), M.push(A.generateMipmaps), M.push(A.premultiplyAlpha), M.push(A.flipY), M.push(A.unpackAlignment), M.push(A.colorSpace), M.join();
  }
  function nt(A, M) {
    const G = n.get(A);
    if (A.isVideoTexture && Et(A), A.isRenderTargetTexture === !1 && A.version > 0 && G.__version !== A.version) {
      const J = A.image;
      if (J === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (J.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        j(G, A, M);
        return;
      }
    }
    e.bindTexture(s.TEXTURE_2D, G.__webglTexture, s.TEXTURE0 + M);
  }
  function Z(A, M) {
    const G = n.get(A);
    if (A.version > 0 && G.__version !== A.version) {
      j(G, A, M);
      return;
    }
    e.bindTexture(s.TEXTURE_2D_ARRAY, G.__webglTexture, s.TEXTURE0 + M);
  }
  function ot(A, M) {
    const G = n.get(A);
    if (A.version > 0 && G.__version !== A.version) {
      j(G, A, M);
      return;
    }
    e.bindTexture(s.TEXTURE_3D, G.__webglTexture, s.TEXTURE0 + M);
  }
  function Y(A, M) {
    const G = n.get(A);
    if (A.version > 0 && G.__version !== A.version) {
      st(G, A, M);
      return;
    }
    e.bindTexture(s.TEXTURE_CUBE_MAP, G.__webglTexture, s.TEXTURE0 + M);
  }
  const ht = {
    1e3: s.REPEAT,
    1001: s.CLAMP_TO_EDGE,
    1002: s.MIRRORED_REPEAT
  }, _t = {
    1003: s.NEAREST,
    1004: s.NEAREST_MIPMAP_NEAREST,
    1005: s.NEAREST_MIPMAP_LINEAR,
    1006: s.LINEAR,
    1007: s.LINEAR_MIPMAP_NEAREST,
    1008: s.LINEAR_MIPMAP_LINEAR
  }, Dt = {
    512: s.NEVER,
    519: s.ALWAYS,
    513: s.LESS,
    515: s.LEQUAL,
    514: s.EQUAL,
    518: s.GEQUAL,
    516: s.GREATER,
    517: s.NOTEQUAL
  };
  function Kt(A, M) {
    if (M.type === 1015 && t.has("OES_texture_float_linear") === !1 && (M.magFilter === 1006 || M.magFilter === 1007 || M.magFilter === 1005 || M.magFilter === 1008 || M.minFilter === 1006 || M.minFilter === 1007 || M.minFilter === 1005 || M.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), s.texParameteri(A, s.TEXTURE_WRAP_S, ht[M.wrapS]), s.texParameteri(A, s.TEXTURE_WRAP_T, ht[M.wrapT]), (A === s.TEXTURE_3D || A === s.TEXTURE_2D_ARRAY) && s.texParameteri(A, s.TEXTURE_WRAP_R, ht[M.wrapR]), s.texParameteri(A, s.TEXTURE_MAG_FILTER, _t[M.magFilter]), s.texParameteri(A, s.TEXTURE_MIN_FILTER, _t[M.minFilter]), M.compareFunction && (s.texParameteri(A, s.TEXTURE_COMPARE_MODE, s.COMPARE_REF_TO_TEXTURE), s.texParameteri(A, s.TEXTURE_COMPARE_FUNC, Dt[M.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (M.magFilter === 1003 || M.minFilter !== 1005 && M.minFilter !== 1008 || M.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (M.anisotropy > 1 || n.get(M).__currentAnisotropy) {
        const G = t.get("EXT_texture_filter_anisotropic");
        s.texParameterf(A, G.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(M.anisotropy, i.getMaxAnisotropy())), n.get(M).__currentAnisotropy = M.anisotropy;
      }
    }
  }
  function he(A, M) {
    let G = !1;
    A.__webglInit === void 0 && (A.__webglInit = !0, M.addEventListener("dispose", C));
    const J = M.source;
    let it = d.get(J);
    it === void 0 && (it = {}, d.set(J, it));
    const Q = K(M);
    if (Q !== A.__cacheKey) {
      it[Q] === void 0 && (it[Q] = {
        texture: s.createTexture(),
        usedTimes: 0
      }, a.memory.textures++, G = !0), it[Q].usedTimes++;
      const Tt = it[A.__cacheKey];
      Tt !== void 0 && (it[A.__cacheKey].usedTimes--, Tt.usedTimes === 0 && b(M)), A.__cacheKey = Q, A.__webglTexture = it[Q].texture;
    }
    return G;
  }
  function j(A, M, G) {
    let J = s.TEXTURE_2D;
    (M.isDataArrayTexture || M.isCompressedArrayTexture) && (J = s.TEXTURE_2D_ARRAY), M.isData3DTexture && (J = s.TEXTURE_3D);
    const it = he(A, M), Q = M.source;
    e.bindTexture(J, A.__webglTexture, s.TEXTURE0 + G);
    const Tt = n.get(Q);
    if (Q.version !== Tt.__version || it === !0) {
      e.activeTexture(s.TEXTURE0 + G);
      const pt = oe.getPrimaries(oe.workingColorSpace), xt = M.colorSpace === "" ? null : oe.getPrimaries(M.colorSpace), te = M.colorSpace === "" || pt === xt ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, M.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, M.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, M.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, te);
      let lt = g(M.image, !1, i.maxTextureSize);
      lt = ve(M, lt);
      const yt = r.convert(M.format, M.colorSpace), Ut = r.convert(M.type);
      let Ft = y(M.internalFormat, yt, Ut, M.colorSpace, M.isVideoTexture);
      Kt(J, M);
      let St;
      const ee = M.mipmaps, Wt = M.isVideoTexture !== !0, de = Tt.__version === void 0 || it === !0, U = Q.dataReady, ut = I(M, lt);
      if (M.isDepthTexture)
        Ft = x(M.format === 1027, M.type), de && (Wt ? e.texStorage2D(s.TEXTURE_2D, 1, Ft, lt.width, lt.height) : e.texImage2D(s.TEXTURE_2D, 0, Ft, lt.width, lt.height, 0, yt, Ut, null));
      else if (M.isDataTexture)
        if (ee.length > 0) {
          Wt && de && e.texStorage2D(s.TEXTURE_2D, ut, Ft, ee[0].width, ee[0].height);
          for (let $ = 0, et = ee.length; $ < et; $++)
            St = ee[$], Wt ? U && e.texSubImage2D(s.TEXTURE_2D, $, 0, 0, St.width, St.height, yt, Ut, St.data) : e.texImage2D(s.TEXTURE_2D, $, Ft, St.width, St.height, 0, yt, Ut, St.data);
          M.generateMipmaps = !1;
        } else
          Wt ? (de && e.texStorage2D(s.TEXTURE_2D, ut, Ft, lt.width, lt.height), U && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, lt.width, lt.height, yt, Ut, lt.data)) : e.texImage2D(s.TEXTURE_2D, 0, Ft, lt.width, lt.height, 0, yt, Ut, lt.data);
      else if (M.isCompressedTexture)
        if (M.isCompressedArrayTexture) {
          Wt && de && e.texStorage3D(s.TEXTURE_2D_ARRAY, ut, Ft, ee[0].width, ee[0].height, lt.depth);
          for (let $ = 0, et = ee.length; $ < et; $++)
            if (St = ee[$], M.format !== 1023)
              if (yt !== null)
                if (Wt) {
                  if (U)
                    if (M.layerUpdates.size > 0) {
                      const gt = oc(St.width, St.height, M.format, M.type);
                      for (const vt of M.layerUpdates) {
                        const Ot = St.data.subarray(
                          vt * gt / St.data.BYTES_PER_ELEMENT,
                          (vt + 1) * gt / St.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, $, 0, 0, vt, St.width, St.height, 1, yt, Ot);
                      }
                      M.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, $, 0, 0, 0, St.width, St.height, lt.depth, yt, St.data);
                } else
                  e.compressedTexImage3D(s.TEXTURE_2D_ARRAY, $, Ft, St.width, St.height, lt.depth, 0, St.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Wt ? U && e.texSubImage3D(s.TEXTURE_2D_ARRAY, $, 0, 0, 0, St.width, St.height, lt.depth, yt, Ut, St.data) : e.texImage3D(s.TEXTURE_2D_ARRAY, $, Ft, St.width, St.height, lt.depth, 0, yt, Ut, St.data);
        } else {
          Wt && de && e.texStorage2D(s.TEXTURE_2D, ut, Ft, ee[0].width, ee[0].height);
          for (let $ = 0, et = ee.length; $ < et; $++)
            St = ee[$], M.format !== 1023 ? yt !== null ? Wt ? U && e.compressedTexSubImage2D(s.TEXTURE_2D, $, 0, 0, St.width, St.height, yt, St.data) : e.compressedTexImage2D(s.TEXTURE_2D, $, Ft, St.width, St.height, 0, St.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Wt ? U && e.texSubImage2D(s.TEXTURE_2D, $, 0, 0, St.width, St.height, yt, Ut, St.data) : e.texImage2D(s.TEXTURE_2D, $, Ft, St.width, St.height, 0, yt, Ut, St.data);
        }
      else if (M.isDataArrayTexture)
        if (Wt) {
          if (de && e.texStorage3D(s.TEXTURE_2D_ARRAY, ut, Ft, lt.width, lt.height, lt.depth), U)
            if (M.layerUpdates.size > 0) {
              const $ = oc(lt.width, lt.height, M.format, M.type);
              for (const et of M.layerUpdates) {
                const gt = lt.data.subarray(
                  et * $ / lt.data.BYTES_PER_ELEMENT,
                  (et + 1) * $ / lt.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, et, lt.width, lt.height, 1, yt, Ut, gt);
              }
              M.clearLayerUpdates();
            } else
              e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, 0, lt.width, lt.height, lt.depth, yt, Ut, lt.data);
        } else
          e.texImage3D(s.TEXTURE_2D_ARRAY, 0, Ft, lt.width, lt.height, lt.depth, 0, yt, Ut, lt.data);
      else if (M.isData3DTexture)
        Wt ? (de && e.texStorage3D(s.TEXTURE_3D, ut, Ft, lt.width, lt.height, lt.depth), U && e.texSubImage3D(s.TEXTURE_3D, 0, 0, 0, 0, lt.width, lt.height, lt.depth, yt, Ut, lt.data)) : e.texImage3D(s.TEXTURE_3D, 0, Ft, lt.width, lt.height, lt.depth, 0, yt, Ut, lt.data);
      else if (M.isFramebufferTexture) {
        if (de)
          if (Wt)
            e.texStorage2D(s.TEXTURE_2D, ut, Ft, lt.width, lt.height);
          else {
            let $ = lt.width, et = lt.height;
            for (let gt = 0; gt < ut; gt++)
              e.texImage2D(s.TEXTURE_2D, gt, Ft, $, et, 0, yt, Ut, null), $ >>= 1, et >>= 1;
          }
      } else if (ee.length > 0) {
        if (Wt && de) {
          const $ = Lt(ee[0]);
          e.texStorage2D(s.TEXTURE_2D, ut, Ft, $.width, $.height);
        }
        for (let $ = 0, et = ee.length; $ < et; $++)
          St = ee[$], Wt ? U && e.texSubImage2D(s.TEXTURE_2D, $, 0, 0, yt, Ut, St) : e.texImage2D(s.TEXTURE_2D, $, Ft, yt, Ut, St);
        M.generateMipmaps = !1;
      } else if (Wt) {
        if (de) {
          const $ = Lt(lt);
          e.texStorage2D(s.TEXTURE_2D, ut, Ft, $.width, $.height);
        }
        U && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, yt, Ut, lt);
      } else
        e.texImage2D(s.TEXTURE_2D, 0, Ft, yt, Ut, lt);
      m(M) && p(J), Tt.__version = Q.version, M.onUpdate && M.onUpdate(M);
    }
    A.__version = M.version;
  }
  function st(A, M, G) {
    if (M.image.length !== 6) return;
    const J = he(A, M), it = M.source;
    e.bindTexture(s.TEXTURE_CUBE_MAP, A.__webglTexture, s.TEXTURE0 + G);
    const Q = n.get(it);
    if (it.version !== Q.__version || J === !0) {
      e.activeTexture(s.TEXTURE0 + G);
      const Tt = oe.getPrimaries(oe.workingColorSpace), pt = M.colorSpace === "" ? null : oe.getPrimaries(M.colorSpace), xt = M.colorSpace === "" || Tt === pt ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, M.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, M.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, M.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, xt);
      const te = M.isCompressedTexture || M.image[0].isCompressedTexture, lt = M.image[0] && M.image[0].isDataTexture, yt = [];
      for (let et = 0; et < 6; et++)
        !te && !lt ? yt[et] = g(M.image[et], !0, i.maxCubemapSize) : yt[et] = lt ? M.image[et].image : M.image[et], yt[et] = ve(M, yt[et]);
      const Ut = yt[0], Ft = r.convert(M.format, M.colorSpace), St = r.convert(M.type), ee = y(M.internalFormat, Ft, St, M.colorSpace), Wt = M.isVideoTexture !== !0, de = Q.__version === void 0 || J === !0, U = it.dataReady;
      let ut = I(M, Ut);
      Kt(s.TEXTURE_CUBE_MAP, M);
      let $;
      if (te) {
        Wt && de && e.texStorage2D(s.TEXTURE_CUBE_MAP, ut, ee, Ut.width, Ut.height);
        for (let et = 0; et < 6; et++) {
          $ = yt[et].mipmaps;
          for (let gt = 0; gt < $.length; gt++) {
            const vt = $[gt];
            M.format !== 1023 ? Ft !== null ? Wt ? U && e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, gt, 0, 0, vt.width, vt.height, Ft, vt.data) : e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, gt, ee, vt.width, vt.height, 0, vt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Wt ? U && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, gt, 0, 0, vt.width, vt.height, Ft, St, vt.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, gt, ee, vt.width, vt.height, 0, Ft, St, vt.data);
          }
        }
      } else {
        if ($ = M.mipmaps, Wt && de) {
          $.length > 0 && ut++;
          const et = Lt(yt[0]);
          e.texStorage2D(s.TEXTURE_CUBE_MAP, ut, ee, et.width, et.height);
        }
        for (let et = 0; et < 6; et++)
          if (lt) {
            Wt ? U && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, 0, 0, 0, yt[et].width, yt[et].height, Ft, St, yt[et].data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, 0, ee, yt[et].width, yt[et].height, 0, Ft, St, yt[et].data);
            for (let gt = 0; gt < $.length; gt++) {
              const Ot = $[gt].image[et].image;
              Wt ? U && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, gt + 1, 0, 0, Ot.width, Ot.height, Ft, St, Ot.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, gt + 1, ee, Ot.width, Ot.height, 0, Ft, St, Ot.data);
            }
          } else {
            Wt ? U && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, 0, 0, 0, Ft, St, yt[et]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, 0, ee, Ft, St, yt[et]);
            for (let gt = 0; gt < $.length; gt++) {
              const vt = $[gt];
              Wt ? U && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, gt + 1, 0, 0, Ft, St, vt.image[et]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + et, gt + 1, ee, Ft, St, vt.image[et]);
            }
          }
      }
      m(M) && p(s.TEXTURE_CUBE_MAP), Q.__version = it.version, M.onUpdate && M.onUpdate(M);
    }
    A.__version = M.version;
  }
  function Ct(A, M, G, J, it, Q) {
    const Tt = r.convert(G.format, G.colorSpace), pt = r.convert(G.type), xt = y(G.internalFormat, Tt, pt, G.colorSpace), te = n.get(M), lt = n.get(G);
    if (lt.__renderTarget = M, !te.__hasExternalTextures) {
      const yt = Math.max(1, M.width >> Q), Ut = Math.max(1, M.height >> Q);
      it === s.TEXTURE_3D || it === s.TEXTURE_2D_ARRAY ? e.texImage3D(it, Q, xt, yt, Ut, M.depth, 0, Tt, pt, null) : e.texImage2D(it, Q, xt, yt, Ut, 0, Tt, pt, null);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, A), Bt(M) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, J, it, lt.__webglTexture, 0, Ht(M)) : (it === s.TEXTURE_2D || it >= s.TEXTURE_CUBE_MAP_POSITIVE_X && it <= s.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s.framebufferTexture2D(s.FRAMEBUFFER, J, it, lt.__webglTexture, Q), e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function mt(A, M, G) {
    if (s.bindRenderbuffer(s.RENDERBUFFER, A), M.depthBuffer) {
      const J = M.depthTexture, it = J && J.isDepthTexture ? J.type : null, Q = x(M.stencilBuffer, it), Tt = M.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, pt = Ht(M);
      Bt(M) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, pt, Q, M.width, M.height) : G ? s.renderbufferStorageMultisample(s.RENDERBUFFER, pt, Q, M.width, M.height) : s.renderbufferStorage(s.RENDERBUFFER, Q, M.width, M.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, Tt, s.RENDERBUFFER, A);
    } else {
      const J = M.textures;
      for (let it = 0; it < J.length; it++) {
        const Q = J[it], Tt = r.convert(Q.format, Q.colorSpace), pt = r.convert(Q.type), xt = y(Q.internalFormat, Tt, pt, Q.colorSpace), te = Ht(M);
        G && Bt(M) === !1 ? s.renderbufferStorageMultisample(s.RENDERBUFFER, te, xt, M.width, M.height) : Bt(M) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, te, xt, M.width, M.height) : s.renderbufferStorage(s.RENDERBUFFER, xt, M.width, M.height);
      }
    }
    s.bindRenderbuffer(s.RENDERBUFFER, null);
  }
  function It(A, M) {
    if (M && M.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(s.FRAMEBUFFER, A), !(M.depthTexture && M.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const J = n.get(M.depthTexture);
    J.__renderTarget = M, (!J.__webglTexture || M.depthTexture.image.width !== M.width || M.depthTexture.image.height !== M.height) && (M.depthTexture.image.width = M.width, M.depthTexture.image.height = M.height, M.depthTexture.needsUpdate = !0), nt(M.depthTexture, 0);
    const it = J.__webglTexture, Q = Ht(M);
    if (M.depthTexture.format === 1026)
      Bt(M) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, it, 0, Q) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, it, 0);
    else if (M.depthTexture.format === 1027)
      Bt(M) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, it, 0, Q) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, it, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Gt(A) {
    const M = n.get(A), G = A.isWebGLCubeRenderTarget === !0;
    if (M.__boundDepthTexture !== A.depthTexture) {
      const J = A.depthTexture;
      if (M.__depthDisposeCallback && M.__depthDisposeCallback(), J) {
        const it = () => {
          delete M.__boundDepthTexture, delete M.__depthDisposeCallback, J.removeEventListener("dispose", it);
        };
        J.addEventListener("dispose", it), M.__depthDisposeCallback = it;
      }
      M.__boundDepthTexture = J;
    }
    if (A.depthTexture && !M.__autoAllocateDepthBuffer) {
      if (G) throw new Error("target.depthTexture not supported in Cube render targets");
      It(M.__webglFramebuffer, A);
    } else if (G) {
      M.__webglDepthbuffer = [];
      for (let J = 0; J < 6; J++)
        if (e.bindFramebuffer(s.FRAMEBUFFER, M.__webglFramebuffer[J]), M.__webglDepthbuffer[J] === void 0)
          M.__webglDepthbuffer[J] = s.createRenderbuffer(), mt(M.__webglDepthbuffer[J], A, !1);
        else {
          const it = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, Q = M.__webglDepthbuffer[J];
          s.bindRenderbuffer(s.RENDERBUFFER, Q), s.framebufferRenderbuffer(s.FRAMEBUFFER, it, s.RENDERBUFFER, Q);
        }
    } else if (e.bindFramebuffer(s.FRAMEBUFFER, M.__webglFramebuffer), M.__webglDepthbuffer === void 0)
      M.__webglDepthbuffer = s.createRenderbuffer(), mt(M.__webglDepthbuffer, A, !1);
    else {
      const J = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, it = M.__webglDepthbuffer;
      s.bindRenderbuffer(s.RENDERBUFFER, it), s.framebufferRenderbuffer(s.FRAMEBUFFER, J, s.RENDERBUFFER, it);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function Zt(A, M, G) {
    const J = n.get(A);
    M !== void 0 && Ct(J.__webglFramebuffer, A, A.texture, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, 0), G !== void 0 && Gt(A);
  }
  function ge(A) {
    const M = A.texture, G = n.get(A), J = n.get(M);
    A.addEventListener("dispose", R);
    const it = A.textures, Q = A.isWebGLCubeRenderTarget === !0, Tt = it.length > 1;
    if (Tt || (J.__webglTexture === void 0 && (J.__webglTexture = s.createTexture()), J.__version = M.version, a.memory.textures++), Q) {
      G.__webglFramebuffer = [];
      for (let pt = 0; pt < 6; pt++)
        if (M.mipmaps && M.mipmaps.length > 0) {
          G.__webglFramebuffer[pt] = [];
          for (let xt = 0; xt < M.mipmaps.length; xt++)
            G.__webglFramebuffer[pt][xt] = s.createFramebuffer();
        } else
          G.__webglFramebuffer[pt] = s.createFramebuffer();
    } else {
      if (M.mipmaps && M.mipmaps.length > 0) {
        G.__webglFramebuffer = [];
        for (let pt = 0; pt < M.mipmaps.length; pt++)
          G.__webglFramebuffer[pt] = s.createFramebuffer();
      } else
        G.__webglFramebuffer = s.createFramebuffer();
      if (Tt)
        for (let pt = 0, xt = it.length; pt < xt; pt++) {
          const te = n.get(it[pt]);
          te.__webglTexture === void 0 && (te.__webglTexture = s.createTexture(), a.memory.textures++);
        }
      if (A.samples > 0 && Bt(A) === !1) {
        G.__webglMultisampledFramebuffer = s.createFramebuffer(), G.__webglColorRenderbuffer = [], e.bindFramebuffer(s.FRAMEBUFFER, G.__webglMultisampledFramebuffer);
        for (let pt = 0; pt < it.length; pt++) {
          const xt = it[pt];
          G.__webglColorRenderbuffer[pt] = s.createRenderbuffer(), s.bindRenderbuffer(s.RENDERBUFFER, G.__webglColorRenderbuffer[pt]);
          const te = r.convert(xt.format, xt.colorSpace), lt = r.convert(xt.type), yt = y(xt.internalFormat, te, lt, xt.colorSpace, A.isXRRenderTarget === !0), Ut = Ht(A);
          s.renderbufferStorageMultisample(s.RENDERBUFFER, Ut, yt, A.width, A.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + pt, s.RENDERBUFFER, G.__webglColorRenderbuffer[pt]);
        }
        s.bindRenderbuffer(s.RENDERBUFFER, null), A.depthBuffer && (G.__webglDepthRenderbuffer = s.createRenderbuffer(), mt(G.__webglDepthRenderbuffer, A, !0)), e.bindFramebuffer(s.FRAMEBUFFER, null);
      }
    }
    if (Q) {
      e.bindTexture(s.TEXTURE_CUBE_MAP, J.__webglTexture), Kt(s.TEXTURE_CUBE_MAP, M);
      for (let pt = 0; pt < 6; pt++)
        if (M.mipmaps && M.mipmaps.length > 0)
          for (let xt = 0; xt < M.mipmaps.length; xt++)
            Ct(G.__webglFramebuffer[pt][xt], A, M, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + pt, xt);
        else
          Ct(G.__webglFramebuffer[pt], A, M, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + pt, 0);
      m(M) && p(s.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Tt) {
      for (let pt = 0, xt = it.length; pt < xt; pt++) {
        const te = it[pt], lt = n.get(te);
        e.bindTexture(s.TEXTURE_2D, lt.__webglTexture), Kt(s.TEXTURE_2D, te), Ct(G.__webglFramebuffer, A, te, s.COLOR_ATTACHMENT0 + pt, s.TEXTURE_2D, 0), m(te) && p(s.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let pt = s.TEXTURE_2D;
      if ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (pt = A.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY), e.bindTexture(pt, J.__webglTexture), Kt(pt, M), M.mipmaps && M.mipmaps.length > 0)
        for (let xt = 0; xt < M.mipmaps.length; xt++)
          Ct(G.__webglFramebuffer[xt], A, M, s.COLOR_ATTACHMENT0, pt, xt);
      else
        Ct(G.__webglFramebuffer, A, M, s.COLOR_ATTACHMENT0, pt, 0);
      m(M) && p(pt), e.unbindTexture();
    }
    A.depthBuffer && Gt(A);
  }
  function qt(A) {
    const M = A.textures;
    for (let G = 0, J = M.length; G < J; G++) {
      const it = M[G];
      if (m(it)) {
        const Q = w(A), Tt = n.get(it).__webglTexture;
        e.bindTexture(Q, Tt), p(Q), e.unbindTexture();
      }
    }
  }
  const Yt = [], z = [];
  function ie(A) {
    if (A.samples > 0) {
      if (Bt(A) === !1) {
        const M = A.textures, G = A.width, J = A.height;
        let it = s.COLOR_BUFFER_BIT;
        const Q = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, Tt = n.get(A), pt = M.length > 1;
        if (pt)
          for (let xt = 0; xt < M.length; xt++)
            e.bindFramebuffer(s.FRAMEBUFFER, Tt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + xt, s.RENDERBUFFER, null), e.bindFramebuffer(s.FRAMEBUFFER, Tt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + xt, s.TEXTURE_2D, null, 0);
        e.bindFramebuffer(s.READ_FRAMEBUFFER, Tt.__webglMultisampledFramebuffer), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, Tt.__webglFramebuffer);
        for (let xt = 0; xt < M.length; xt++) {
          if (A.resolveDepthBuffer && (A.depthBuffer && (it |= s.DEPTH_BUFFER_BIT), A.stencilBuffer && A.resolveStencilBuffer && (it |= s.STENCIL_BUFFER_BIT)), pt) {
            s.framebufferRenderbuffer(s.READ_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.RENDERBUFFER, Tt.__webglColorRenderbuffer[xt]);
            const te = n.get(M[xt]).__webglTexture;
            s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, te, 0);
          }
          s.blitFramebuffer(0, 0, G, J, 0, 0, G, J, it, s.NEAREST), l === !0 && (Yt.length = 0, z.length = 0, Yt.push(s.COLOR_ATTACHMENT0 + xt), A.depthBuffer && A.resolveDepthBuffer === !1 && (Yt.push(Q), z.push(Q), s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, z)), s.invalidateFramebuffer(s.READ_FRAMEBUFFER, Yt));
        }
        if (e.bindFramebuffer(s.READ_FRAMEBUFFER, null), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), pt)
          for (let xt = 0; xt < M.length; xt++) {
            e.bindFramebuffer(s.FRAMEBUFFER, Tt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + xt, s.RENDERBUFFER, Tt.__webglColorRenderbuffer[xt]);
            const te = n.get(M[xt]).__webglTexture;
            e.bindFramebuffer(s.FRAMEBUFFER, Tt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + xt, s.TEXTURE_2D, te, 0);
          }
        e.bindFramebuffer(s.DRAW_FRAMEBUFFER, Tt.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.resolveDepthBuffer === !1 && l) {
        const M = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT;
        s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, [M]);
      }
    }
  }
  function Ht(A) {
    return Math.min(i.maxSamples, A.samples);
  }
  function Bt(A) {
    const M = n.get(A);
    return A.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && M.__useRenderToTexture !== !1;
  }
  function Et(A) {
    const M = a.render.frame;
    h.get(A) !== M && (h.set(A, M), A.update());
  }
  function ve(A, M) {
    const G = A.colorSpace, J = A.format, it = A.type;
    return A.isCompressedTexture === !0 || A.isVideoTexture === !0 || G !== os && G !== "" && (oe.getTransfer(G) === Me ? (J !== 1023 || it !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", G)), M;
  }
  function Lt(A) {
    return typeof HTMLImageElement < "u" && A instanceof HTMLImageElement ? (c.width = A.naturalWidth || A.width, c.height = A.naturalHeight || A.height) : typeof VideoFrame < "u" && A instanceof VideoFrame ? (c.width = A.displayWidth, c.height = A.displayHeight) : (c.width = A.width, c.height = A.height), c;
  }
  this.allocateTextureUnit = H, this.resetTextureUnits = W, this.setTexture2D = nt, this.setTexture2DArray = Z, this.setTexture3D = ot, this.setTextureCube = Y, this.rebindTextures = Zt, this.setupRenderTarget = ge, this.updateRenderTargetMipmap = qt, this.updateMultisampleRenderTarget = ie, this.setupDepthRenderbuffer = Gt, this.setupFrameBufferTexture = Ct, this.useMultisampledRTT = Bt;
}
function bm(s, t) {
  function e(n, i = "") {
    let r;
    const a = oe.getTransfer(i);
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
      if (a === Me)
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
        if (n === 36196 || n === 37492) return a === Me ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === 37496) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === 37808) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === 37809) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === 37810) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === 37811) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === 37812) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === 37813) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === 37814) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === 37815) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === 37816) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === 37817) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === 37818) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === 37819) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === 37820) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === 37821) return a === Me ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === 36492 || n === 36494 || n === 36495)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === 36492) return a === Me ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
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
class Tm extends cn {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
class we extends De {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Am = { type: "move" };
class qa {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new we(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new we(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new T(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new T()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new we(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new T(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new T()), this._grip;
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
          const m = e.getJointPose(g, n), p = this._getHandJoint(c, g);
          m !== null && (p.matrix.fromArray(m.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = !0, p.jointRadius = m.radius), p.visible = m !== null;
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
      o !== null && (i = e.getPose(t.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (o.matrix.fromArray(i.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(i.linearVelocity)) : o.hasLinearVelocity = !1, i.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(i.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Am)));
    }
    return o !== null && (o.visible = i !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new we();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
const Cm = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Rm = `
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
class Pm {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const i = new Xe(), r = t.properties.get(i);
      r.__webglTexture = e.texture, (e.depthNear != n.depthNear || e.depthFar != n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new Re({
        vertexShader: Cm,
        fragmentShader: Rm,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new O(new Ie(20, 20), n);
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
class Dm extends ls {
  constructor(t, e) {
    super();
    const n = this;
    let i = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, d = null, f = null, v = null;
    const g = new Pm(), m = e.getContextAttributes();
    let p = null, w = null;
    const y = [], x = [], I = new at();
    let C = null;
    const R = new cn();
    R.viewport = new le();
    const D = new cn();
    D.viewport = new le();
    const b = [R, D], S = new Tm();
    let L = null, W = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(j) {
      let st = y[j];
      return st === void 0 && (st = new qa(), y[j] = st), st.getTargetRaySpace();
    }, this.getControllerGrip = function(j) {
      let st = y[j];
      return st === void 0 && (st = new qa(), y[j] = st), st.getGripSpace();
    }, this.getHand = function(j) {
      let st = y[j];
      return st === void 0 && (st = new qa(), y[j] = st), st.getHandSpace();
    };
    function H(j) {
      const st = x.indexOf(j.inputSource);
      if (st === -1)
        return;
      const Ct = y[st];
      Ct !== void 0 && (Ct.update(j.inputSource, j.frame, c || a), Ct.dispatchEvent({ type: j.type, data: j.inputSource }));
    }
    function K() {
      i.removeEventListener("select", H), i.removeEventListener("selectstart", H), i.removeEventListener("selectend", H), i.removeEventListener("squeeze", H), i.removeEventListener("squeezestart", H), i.removeEventListener("squeezeend", H), i.removeEventListener("end", K), i.removeEventListener("inputsourceschange", nt);
      for (let j = 0; j < y.length; j++) {
        const st = x[j];
        st !== null && (x[j] = null, y[j].disconnect(st));
      }
      L = null, W = null, g.reset(), t.setRenderTarget(p), f = null, d = null, u = null, i = null, w = null, he.stop(), n.isPresenting = !1, t.setPixelRatio(C), t.setSize(I.width, I.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(j) {
      r = j, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(j) {
      o = j, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(j) {
      c = j;
    }, this.getBaseLayer = function() {
      return d !== null ? d : f;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return v;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(j) {
      if (i = j, i !== null) {
        if (p = t.getRenderTarget(), i.addEventListener("select", H), i.addEventListener("selectstart", H), i.addEventListener("selectend", H), i.addEventListener("squeeze", H), i.addEventListener("squeezestart", H), i.addEventListener("squeezeend", H), i.addEventListener("end", K), i.addEventListener("inputsourceschange", nt), m.xrCompatible !== !0 && await e.makeXRCompatible(), C = t.getPixelRatio(), t.getSize(I), i.renderState.layers === void 0) {
          const st = {
            antialias: m.antialias,
            alpha: !0,
            depth: m.depth,
            stencil: m.stencil,
            framebufferScaleFactor: r
          };
          f = new XRWebGLLayer(i, e, st), i.updateRenderState({ baseLayer: f }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, !1), w = new pn(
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
          let st = null, Ct = null, mt = null;
          m.depth && (mt = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, st = m.stencil ? 1027 : 1026, Ct = m.stencil ? 1020 : 1014);
          const It = {
            colorFormat: e.RGBA8,
            depthFormat: mt,
            scaleFactor: r
          };
          u = new XRWebGLBinding(i, e), d = u.createProjectionLayer(It), i.updateRenderState({ layers: [d] }), t.setPixelRatio(1), t.setSize(d.textureWidth, d.textureHeight, !1), w = new pn(
            d.textureWidth,
            d.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new Wc(d.textureWidth, d.textureHeight, Ct, void 0, void 0, void 0, void 0, void 0, void 0, st),
              stencilBuffer: m.stencil,
              colorSpace: t.outputColorSpace,
              samples: m.antialias ? 4 : 0,
              resolveDepthBuffer: d.ignoreDepthValues === !1
            }
          );
        }
        w.isXRRenderTarget = !0, this.setFoveation(l), c = null, a = await i.requestReferenceSpace(o), he.setContext(i), he.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null)
        return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return g.getDepthTexture();
    };
    function nt(j) {
      for (let st = 0; st < j.removed.length; st++) {
        const Ct = j.removed[st], mt = x.indexOf(Ct);
        mt >= 0 && (x[mt] = null, y[mt].disconnect(Ct));
      }
      for (let st = 0; st < j.added.length; st++) {
        const Ct = j.added[st];
        let mt = x.indexOf(Ct);
        if (mt === -1) {
          for (let Gt = 0; Gt < y.length; Gt++)
            if (Gt >= x.length) {
              x.push(Ct), mt = Gt;
              break;
            } else if (x[Gt] === null) {
              x[Gt] = Ct, mt = Gt;
              break;
            }
          if (mt === -1) break;
        }
        const It = y[mt];
        It && It.connect(Ct);
      }
    }
    const Z = new T(), ot = new T();
    function Y(j, st, Ct) {
      Z.setFromMatrixPosition(st.matrixWorld), ot.setFromMatrixPosition(Ct.matrixWorld);
      const mt = Z.distanceTo(ot), It = st.projectionMatrix.elements, Gt = Ct.projectionMatrix.elements, Zt = It[14] / (It[10] - 1), ge = It[14] / (It[10] + 1), qt = (It[9] + 1) / It[5], Yt = (It[9] - 1) / It[5], z = (It[8] - 1) / It[0], ie = (Gt[8] + 1) / Gt[0], Ht = Zt * z, Bt = Zt * ie, Et = mt / (-z + ie), ve = Et * -z;
      if (st.matrixWorld.decompose(j.position, j.quaternion, j.scale), j.translateX(ve), j.translateZ(Et), j.matrixWorld.compose(j.position, j.quaternion, j.scale), j.matrixWorldInverse.copy(j.matrixWorld).invert(), It[10] === -1)
        j.projectionMatrix.copy(st.projectionMatrix), j.projectionMatrixInverse.copy(st.projectionMatrixInverse);
      else {
        const Lt = Zt + Et, A = ge + Et, M = Ht - ve, G = Bt + (mt - ve), J = qt * ge / A * Lt, it = Yt * ge / A * Lt;
        j.projectionMatrix.makePerspective(M, G, J, it, Lt, A), j.projectionMatrixInverse.copy(j.projectionMatrix).invert();
      }
    }
    function ht(j, st) {
      st === null ? j.matrixWorld.copy(j.matrix) : j.matrixWorld.multiplyMatrices(st.matrixWorld, j.matrix), j.matrixWorldInverse.copy(j.matrixWorld).invert();
    }
    this.updateCamera = function(j) {
      if (i === null) return;
      let st = j.near, Ct = j.far;
      g.texture !== null && (g.depthNear > 0 && (st = g.depthNear), g.depthFar > 0 && (Ct = g.depthFar)), S.near = D.near = R.near = st, S.far = D.far = R.far = Ct, (L !== S.near || W !== S.far) && (i.updateRenderState({
        depthNear: S.near,
        depthFar: S.far
      }), L = S.near, W = S.far), R.layers.mask = j.layers.mask | 2, D.layers.mask = j.layers.mask | 4, S.layers.mask = R.layers.mask | D.layers.mask;
      const mt = j.parent, It = S.cameras;
      ht(S, mt);
      for (let Gt = 0; Gt < It.length; Gt++)
        ht(It[Gt], mt);
      It.length === 2 ? Y(S, R, D) : S.projectionMatrix.copy(R.projectionMatrix), _t(j, S, mt);
    };
    function _t(j, st, Ct) {
      Ct === null ? j.matrix.copy(st.matrixWorld) : (j.matrix.copy(Ct.matrixWorld), j.matrix.invert(), j.matrix.multiply(st.matrixWorld)), j.matrix.decompose(j.position, j.quaternion, j.scale), j.updateMatrixWorld(!0), j.projectionMatrix.copy(st.projectionMatrix), j.projectionMatrixInverse.copy(st.projectionMatrixInverse), j.isPerspectiveCamera && (j.fov = eo * 2 * Math.atan(1 / j.projectionMatrix.elements[5]), j.zoom = 1);
    }
    this.getCamera = function() {
      return S;
    }, this.getFoveation = function() {
      if (!(d === null && f === null))
        return l;
    }, this.setFoveation = function(j) {
      l = j, d !== null && (d.fixedFoveation = j), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = j);
    }, this.hasDepthSensing = function() {
      return g.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return g.getMesh(S);
    };
    let Dt = null;
    function Kt(j, st) {
      if (h = st.getViewerPose(c || a), v = st, h !== null) {
        const Ct = h.views;
        f !== null && (t.setRenderTargetFramebuffer(w, f.framebuffer), t.setRenderTarget(w));
        let mt = !1;
        Ct.length !== S.cameras.length && (S.cameras.length = 0, mt = !0);
        for (let Gt = 0; Gt < Ct.length; Gt++) {
          const Zt = Ct[Gt];
          let ge = null;
          if (f !== null)
            ge = f.getViewport(Zt);
          else {
            const Yt = u.getViewSubImage(d, Zt);
            ge = Yt.viewport, Gt === 0 && (t.setRenderTargetTextures(
              w,
              Yt.colorTexture,
              d.ignoreDepthValues ? void 0 : Yt.depthStencilTexture
            ), t.setRenderTarget(w));
          }
          let qt = b[Gt];
          qt === void 0 && (qt = new cn(), qt.layers.enable(Gt), qt.viewport = new le(), b[Gt] = qt), qt.matrix.fromArray(Zt.transform.matrix), qt.matrix.decompose(qt.position, qt.quaternion, qt.scale), qt.projectionMatrix.fromArray(Zt.projectionMatrix), qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(), qt.viewport.set(ge.x, ge.y, ge.width, ge.height), Gt === 0 && (S.matrix.copy(qt.matrix), S.matrix.decompose(S.position, S.quaternion, S.scale)), mt === !0 && S.cameras.push(qt);
        }
        const It = i.enabledFeatures;
        if (It && It.includes("depth-sensing")) {
          const Gt = u.getDepthInformation(Ct[0]);
          Gt && Gt.isValid && Gt.texture && g.init(t, Gt, i.renderState);
        }
      }
      for (let Ct = 0; Ct < y.length; Ct++) {
        const mt = x[Ct], It = y[Ct];
        mt !== null && It !== void 0 && It.update(mt, st, c || a);
      }
      Dt && Dt(j, st), st.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: st }), v = null;
    }
    const he = new Hc();
    he.setAnimationLoop(Kt), this.setAnimationLoop = function(j) {
      Dt = j;
    }, this.dispose = function() {
    };
  }
}
const mi = /* @__PURE__ */ new Pn(), Lm = /* @__PURE__ */ new ue();
function Fm(s, t) {
  function e(m, p) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), p.value.copy(m.matrix);
  }
  function n(m, p) {
    p.color.getRGB(m.fogColor.value, kc(s)), p.isFog ? (m.fogNear.value = p.near, m.fogFar.value = p.far) : p.isFogExp2 && (m.fogDensity.value = p.density);
  }
  function i(m, p, w, y, x) {
    p.isMeshBasicMaterial || p.isMeshLambertMaterial ? r(m, p) : p.isMeshToonMaterial ? (r(m, p), u(m, p)) : p.isMeshPhongMaterial ? (r(m, p), h(m, p)) : p.isMeshStandardMaterial ? (r(m, p), d(m, p), p.isMeshPhysicalMaterial && f(m, p, x)) : p.isMeshMatcapMaterial ? (r(m, p), v(m, p)) : p.isMeshDepthMaterial ? r(m, p) : p.isMeshDistanceMaterial ? (r(m, p), g(m, p)) : p.isMeshNormalMaterial ? r(m, p) : p.isLineBasicMaterial ? (a(m, p), p.isLineDashedMaterial && o(m, p)) : p.isPointsMaterial ? l(m, p, w, y) : p.isSpriteMaterial ? c(m, p) : p.isShadowMaterial ? (m.color.value.copy(p.color), m.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = !1);
  }
  function r(m, p) {
    m.opacity.value = p.opacity, p.color && m.diffuse.value.copy(p.color), p.emissive && m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (m.map.value = p.map, e(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, e(p.alphaMap, m.alphaMapTransform)), p.bumpMap && (m.bumpMap.value = p.bumpMap, e(p.bumpMap, m.bumpMapTransform), m.bumpScale.value = p.bumpScale, p.side === 1 && (m.bumpScale.value *= -1)), p.normalMap && (m.normalMap.value = p.normalMap, e(p.normalMap, m.normalMapTransform), m.normalScale.value.copy(p.normalScale), p.side === 1 && m.normalScale.value.negate()), p.displacementMap && (m.displacementMap.value = p.displacementMap, e(p.displacementMap, m.displacementMapTransform), m.displacementScale.value = p.displacementScale, m.displacementBias.value = p.displacementBias), p.emissiveMap && (m.emissiveMap.value = p.emissiveMap, e(p.emissiveMap, m.emissiveMapTransform)), p.specularMap && (m.specularMap.value = p.specularMap, e(p.specularMap, m.specularMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
    const w = t.get(p), y = w.envMap, x = w.envMapRotation;
    y && (m.envMap.value = y, mi.copy(x), mi.x *= -1, mi.y *= -1, mi.z *= -1, y.isCubeTexture && y.isRenderTargetTexture === !1 && (mi.y *= -1, mi.z *= -1), m.envMapRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(mi)), m.flipEnvMap.value = y.isCubeTexture && y.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = p.reflectivity, m.ior.value = p.ior, m.refractionRatio.value = p.refractionRatio), p.lightMap && (m.lightMap.value = p.lightMap, m.lightMapIntensity.value = p.lightMapIntensity, e(p.lightMap, m.lightMapTransform)), p.aoMap && (m.aoMap.value = p.aoMap, m.aoMapIntensity.value = p.aoMapIntensity, e(p.aoMap, m.aoMapTransform));
  }
  function a(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, p.map && (m.map.value = p.map, e(p.map, m.mapTransform));
  }
  function o(m, p) {
    m.dashSize.value = p.dashSize, m.totalSize.value = p.dashSize + p.gapSize, m.scale.value = p.scale;
  }
  function l(m, p, w, y) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.size.value = p.size * w, m.scale.value = y * 0.5, p.map && (m.map.value = p.map, e(p.map, m.uvTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, e(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function c(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.rotation.value = p.rotation, p.map && (m.map.value = p.map, e(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, e(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function h(m, p) {
    m.specular.value.copy(p.specular), m.shininess.value = Math.max(p.shininess, 1e-4);
  }
  function u(m, p) {
    p.gradientMap && (m.gradientMap.value = p.gradientMap);
  }
  function d(m, p) {
    m.metalness.value = p.metalness, p.metalnessMap && (m.metalnessMap.value = p.metalnessMap, e(p.metalnessMap, m.metalnessMapTransform)), m.roughness.value = p.roughness, p.roughnessMap && (m.roughnessMap.value = p.roughnessMap, e(p.roughnessMap, m.roughnessMapTransform)), p.envMap && (m.envMapIntensity.value = p.envMapIntensity);
  }
  function f(m, p, w) {
    m.ior.value = p.ior, p.sheen > 0 && (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), m.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (m.sheenColorMap.value = p.sheenColorMap, e(p.sheenColorMap, m.sheenColorMapTransform)), p.sheenRoughnessMap && (m.sheenRoughnessMap.value = p.sheenRoughnessMap, e(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))), p.clearcoat > 0 && (m.clearcoat.value = p.clearcoat, m.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (m.clearcoatMap.value = p.clearcoatMap, e(p.clearcoatMap, m.clearcoatMapTransform)), p.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, e(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (m.clearcoatNormalMap.value = p.clearcoatNormalMap, e(p.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === 1 && m.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (m.dispersion.value = p.dispersion), p.iridescence > 0 && (m.iridescence.value = p.iridescence, m.iridescenceIOR.value = p.iridescenceIOR, m.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1], p.iridescenceMap && (m.iridescenceMap.value = p.iridescenceMap, e(p.iridescenceMap, m.iridescenceMapTransform)), p.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = p.iridescenceThicknessMap, e(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), p.transmission > 0 && (m.transmission.value = p.transmission, m.transmissionSamplerMap.value = w.texture, m.transmissionSamplerSize.value.set(w.width, w.height), p.transmissionMap && (m.transmissionMap.value = p.transmissionMap, e(p.transmissionMap, m.transmissionMapTransform)), m.thickness.value = p.thickness, p.thicknessMap && (m.thicknessMap.value = p.thicknessMap, e(p.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = p.attenuationDistance, m.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (m.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (m.anisotropyMap.value = p.anisotropyMap, e(p.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = p.specularIntensity, m.specularColor.value.copy(p.specularColor), p.specularColorMap && (m.specularColorMap.value = p.specularColorMap, e(p.specularColorMap, m.specularColorMapTransform)), p.specularIntensityMap && (m.specularIntensityMap.value = p.specularIntensityMap, e(p.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function v(m, p) {
    p.matcap && (m.matcap.value = p.matcap);
  }
  function g(m, p) {
    const w = t.get(p).light;
    m.referencePosition.value.setFromMatrixPosition(w.matrixWorld), m.nearDistance.value = w.shadow.camera.near, m.farDistance.value = w.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: i
  };
}
function Im(s, t, e, n) {
  let i = {}, r = {}, a = [];
  const o = s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(w, y) {
    const x = y.program;
    n.uniformBlockBinding(w, x);
  }
  function c(w, y) {
    let x = i[w.id];
    x === void 0 && (v(w), x = h(w), i[w.id] = x, w.addEventListener("dispose", m));
    const I = y.program;
    n.updateUBOMapping(w, I);
    const C = t.render.frame;
    r[w.id] !== C && (d(w), r[w.id] = C);
  }
  function h(w) {
    const y = u();
    w.__bindingPointIndex = y;
    const x = s.createBuffer(), I = w.__size, C = w.usage;
    return s.bindBuffer(s.UNIFORM_BUFFER, x), s.bufferData(s.UNIFORM_BUFFER, I, C), s.bindBuffer(s.UNIFORM_BUFFER, null), s.bindBufferBase(s.UNIFORM_BUFFER, y, x), x;
  }
  function u() {
    for (let w = 0; w < o; w++)
      if (a.indexOf(w) === -1)
        return a.push(w), w;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function d(w) {
    const y = i[w.id], x = w.uniforms, I = w.__cache;
    s.bindBuffer(s.UNIFORM_BUFFER, y);
    for (let C = 0, R = x.length; C < R; C++) {
      const D = Array.isArray(x[C]) ? x[C] : [x[C]];
      for (let b = 0, S = D.length; b < S; b++) {
        const L = D[b];
        if (f(L, C, b, I) === !0) {
          const W = L.__offset, H = Array.isArray(L.value) ? L.value : [L.value];
          let K = 0;
          for (let nt = 0; nt < H.length; nt++) {
            const Z = H[nt], ot = g(Z);
            typeof Z == "number" || typeof Z == "boolean" ? (L.__data[0] = Z, s.bufferSubData(s.UNIFORM_BUFFER, W + K, L.__data)) : Z.isMatrix3 ? (L.__data[0] = Z.elements[0], L.__data[1] = Z.elements[1], L.__data[2] = Z.elements[2], L.__data[3] = 0, L.__data[4] = Z.elements[3], L.__data[5] = Z.elements[4], L.__data[6] = Z.elements[5], L.__data[7] = 0, L.__data[8] = Z.elements[6], L.__data[9] = Z.elements[7], L.__data[10] = Z.elements[8], L.__data[11] = 0) : (Z.toArray(L.__data, K), K += ot.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          s.bufferSubData(s.UNIFORM_BUFFER, W, L.__data);
        }
      }
    }
    s.bindBuffer(s.UNIFORM_BUFFER, null);
  }
  function f(w, y, x, I) {
    const C = w.value, R = y + "_" + x;
    if (I[R] === void 0)
      return typeof C == "number" || typeof C == "boolean" ? I[R] = C : I[R] = C.clone(), !0;
    {
      const D = I[R];
      if (typeof C == "number" || typeof C == "boolean") {
        if (D !== C)
          return I[R] = C, !0;
      } else if (D.equals(C) === !1)
        return D.copy(C), !0;
    }
    return !1;
  }
  function v(w) {
    const y = w.uniforms;
    let x = 0;
    const I = 16;
    for (let R = 0, D = y.length; R < D; R++) {
      const b = Array.isArray(y[R]) ? y[R] : [y[R]];
      for (let S = 0, L = b.length; S < L; S++) {
        const W = b[S], H = Array.isArray(W.value) ? W.value : [W.value];
        for (let K = 0, nt = H.length; K < nt; K++) {
          const Z = H[K], ot = g(Z), Y = x % I, ht = Y % ot.boundary, _t = Y + ht;
          x += ht, _t !== 0 && I - _t < ot.storage && (x += I - _t), W.__data = new Float32Array(ot.storage / Float32Array.BYTES_PER_ELEMENT), W.__offset = x, x += ot.storage;
        }
      }
    }
    const C = x % I;
    return C > 0 && (x += I - C), w.__size = x, w.__cache = {}, this;
  }
  function g(w) {
    const y = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof w == "number" || typeof w == "boolean" ? (y.boundary = 4, y.storage = 4) : w.isVector2 ? (y.boundary = 8, y.storage = 8) : w.isVector3 || w.isColor ? (y.boundary = 16, y.storage = 12) : w.isVector4 ? (y.boundary = 16, y.storage = 16) : w.isMatrix3 ? (y.boundary = 48, y.storage = 48) : w.isMatrix4 ? (y.boundary = 64, y.storage = 64) : w.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", w), y;
  }
  function m(w) {
    const y = w.target;
    y.removeEventListener("dispose", m);
    const x = a.indexOf(y.__bindingPointIndex);
    a.splice(x, 1), s.deleteBuffer(i[y.id]), delete i[y.id], delete r[y.id];
  }
  function p() {
    for (const w in i)
      s.deleteBuffer(i[w]);
    a = [], i = {}, r = {};
  }
  return {
    bind: l,
    update: c,
    dispose: p
  };
}
class Um {
  constructor(t = {}) {
    const {
      canvas: e = wh(),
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
    let f;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      f = n.getContextAttributes().alpha;
    } else
      f = a;
    const v = new Uint32Array(4), g = new Int32Array(4);
    let m = null, p = null;
    const w = [], y = [];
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
    let I = !1, C = 0, R = 0, D = null, b = -1, S = null;
    const L = new le(), W = new le();
    let H = null;
    const K = new ct(0);
    let nt = 0, Z = e.width, ot = e.height, Y = 1, ht = null, _t = null;
    const Dt = new le(0, 0, Z, ot), Kt = new le(0, 0, Z, ot);
    let he = !1;
    const j = new co();
    let st = !1, Ct = !1;
    const mt = new ue(), It = new ue(), Gt = new T(), Zt = new le(), ge = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let qt = !1;
    function Yt() {
      return D === null ? Y : 1;
    }
    let z = n;
    function ie(E, N) {
      return e.getContext(E, N);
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
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r170"), e.addEventListener("webglcontextlost", et, !1), e.addEventListener("webglcontextrestored", gt, !1), e.addEventListener("webglcontextcreationerror", vt, !1), z === null) {
        const N = "webgl2";
        if (z = ie(N, E), z === null)
          throw ie(N) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (E) {
      throw console.error("THREE.WebGLRenderer: " + E.message), E;
    }
    let Ht, Bt, Et, ve, Lt, A, M, G, J, it, Q, Tt, pt, xt, te, lt, yt, Ut, Ft, St, ee, Wt, de, U;
    function ut() {
      Ht = new kf(z), Ht.init(), Wt = new bm(z, Ht), Bt = new If(z, Ht, t, Wt), Et = new Sm(z, Ht), Bt.reverseDepthBuffer && d && Et.buffers.depth.setReversed(!0), ve = new Hf(z), Lt = new om(), A = new Em(z, Ht, Et, Lt, Bt, Wt, ve), M = new Nf(x), G = new Of(x), J = new Kh(z), de = new Lf(z, J), it = new Gf(z, J, ve, de), Q = new Xf(z, it, J, ve), Ft = new Wf(z, Bt, A), lt = new Uf(Lt), Tt = new am(x, M, G, Ht, Bt, de, lt), pt = new Fm(x, Lt), xt = new cm(), te = new mm(Ht), Ut = new Df(x, M, G, Et, Q, f, l), yt = new Mm(x, Q, Bt), U = new Im(z, ve, Bt, Et), St = new Ff(z, Ht, ve), ee = new Vf(z, Ht, ve), ve.programs = Tt.programs, x.capabilities = Bt, x.extensions = Ht, x.properties = Lt, x.renderLists = xt, x.shadowMap = yt, x.state = Et, x.info = ve;
    }
    ut();
    const $ = new Dm(x, z);
    this.xr = $, this.getContext = function() {
      return z;
    }, this.getContextAttributes = function() {
      return z.getContextAttributes();
    }, this.forceContextLoss = function() {
      const E = Ht.get("WEBGL_lose_context");
      E && E.loseContext();
    }, this.forceContextRestore = function() {
      const E = Ht.get("WEBGL_lose_context");
      E && E.restoreContext();
    }, this.getPixelRatio = function() {
      return Y;
    }, this.setPixelRatio = function(E) {
      E !== void 0 && (Y = E, this.setSize(Z, ot, !1));
    }, this.getSize = function(E) {
      return E.set(Z, ot);
    }, this.setSize = function(E, N, X = !0) {
      if ($.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      Z = E, ot = N, e.width = Math.floor(E * Y), e.height = Math.floor(N * Y), X === !0 && (e.style.width = E + "px", e.style.height = N + "px"), this.setViewport(0, 0, E, N);
    }, this.getDrawingBufferSize = function(E) {
      return E.set(Z * Y, ot * Y).floor();
    }, this.setDrawingBufferSize = function(E, N, X) {
      Z = E, ot = N, Y = X, e.width = Math.floor(E * X), e.height = Math.floor(N * X), this.setViewport(0, 0, E, N);
    }, this.getCurrentViewport = function(E) {
      return E.copy(L);
    }, this.getViewport = function(E) {
      return E.copy(Dt);
    }, this.setViewport = function(E, N, X, q) {
      E.isVector4 ? Dt.set(E.x, E.y, E.z, E.w) : Dt.set(E, N, X, q), Et.viewport(L.copy(Dt).multiplyScalar(Y).round());
    }, this.getScissor = function(E) {
      return E.copy(Kt);
    }, this.setScissor = function(E, N, X, q) {
      E.isVector4 ? Kt.set(E.x, E.y, E.z, E.w) : Kt.set(E, N, X, q), Et.scissor(W.copy(Kt).multiplyScalar(Y).round());
    }, this.getScissorTest = function() {
      return he;
    }, this.setScissorTest = function(E) {
      Et.setScissorTest(he = E);
    }, this.setOpaqueSort = function(E) {
      ht = E;
    }, this.setTransparentSort = function(E) {
      _t = E;
    }, this.getClearColor = function(E) {
      return E.copy(Ut.getClearColor());
    }, this.setClearColor = function() {
      Ut.setClearColor.apply(Ut, arguments);
    }, this.getClearAlpha = function() {
      return Ut.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ut.setClearAlpha.apply(Ut, arguments);
    }, this.clear = function(E = !0, N = !0, X = !0) {
      let q = 0;
      if (E) {
        let B = !1;
        if (D !== null) {
          const rt = D.texture.format;
          B = rt === 1033 || rt === 1031 || rt === 1029;
        }
        if (B) {
          const rt = D.texture.type, dt = rt === 1009 || rt === 1014 || rt === 1012 || rt === 1020 || rt === 1017 || rt === 1018, Rt = Ut.getClearColor(), bt = Ut.getClearAlpha(), zt = Rt.r, kt = Rt.g, wt = Rt.b;
          dt ? (v[0] = zt, v[1] = kt, v[2] = wt, v[3] = bt, z.clearBufferuiv(z.COLOR, 0, v)) : (g[0] = zt, g[1] = kt, g[2] = wt, g[3] = bt, z.clearBufferiv(z.COLOR, 0, g));
        } else
          q |= z.COLOR_BUFFER_BIT;
      }
      N && (q |= z.DEPTH_BUFFER_BIT), X && (q |= z.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), z.clear(q);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", et, !1), e.removeEventListener("webglcontextrestored", gt, !1), e.removeEventListener("webglcontextcreationerror", vt, !1), xt.dispose(), te.dispose(), Lt.dispose(), M.dispose(), G.dispose(), Q.dispose(), de.dispose(), U.dispose(), Tt.dispose(), $.dispose(), $.removeEventListener("sessionstart", rn), $.removeEventListener("sessionend", si), je.stop();
    };
    function et(E) {
      E.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), I = !0;
    }
    function gt() {
      console.log("THREE.WebGLRenderer: Context Restored."), I = !1;
      const E = ve.autoReset, N = yt.enabled, X = yt.autoUpdate, q = yt.needsUpdate, B = yt.type;
      ut(), ve.autoReset = E, yt.enabled = N, yt.autoUpdate = X, yt.needsUpdate = q, yt.type = B;
    }
    function vt(E) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", E.statusMessage);
    }
    function Ot(E) {
      const N = E.target;
      N.removeEventListener("dispose", Ot), Se(N);
    }
    function Se(E) {
      Ue(E), Lt.remove(E);
    }
    function Ue(E) {
      const N = Lt.get(E).programs;
      N !== void 0 && (N.forEach(function(X) {
        Tt.releaseProgram(X);
      }), E.isShaderMaterial && Tt.releaseShaderCache(E));
    }
    this.renderBufferDirect = function(E, N, X, q, B, rt) {
      N === null && (N = ge);
      const dt = B.isMesh && B.matrixWorld.determinant() < 0, Rt = Ys(E, N, X, q, B);
      Et.setMaterial(q, dt);
      let bt = X.index, zt = 1;
      if (q.wireframe === !0) {
        if (bt = it.getWireframeAttribute(X), bt === void 0) return;
        zt = 2;
      }
      const kt = X.drawRange, wt = X.attributes.position;
      let ne = kt.start * zt, _e = (kt.start + kt.count) * zt;
      rt !== null && (ne = Math.max(ne, rt.start * zt), _e = Math.min(_e, (rt.start + rt.count) * zt)), bt !== null ? (ne = Math.max(ne, 0), _e = Math.min(_e, bt.count)) : wt != null && (ne = Math.max(ne, 0), _e = Math.min(_e, wt.count));
      const xe = _e - ne;
      if (xe < 0 || xe === 1 / 0) return;
      de.setup(B, q, Rt, X, bt);
      let Ge, re = St;
      if (bt !== null && (Ge = J.get(bt), re = ee, re.setIndex(Ge)), B.isMesh)
        q.wireframe === !0 ? (Et.setLineWidth(q.wireframeLinewidth * Yt()), re.setMode(z.LINES)) : re.setMode(z.TRIANGLES);
      else if (B.isLine) {
        let Pt = q.linewidth;
        Pt === void 0 && (Pt = 1), Et.setLineWidth(Pt * Yt()), B.isLineSegments ? re.setMode(z.LINES) : B.isLineLoop ? re.setMode(z.LINE_LOOP) : re.setMode(z.LINE_STRIP);
      } else B.isPoints ? re.setMode(z.POINTS) : B.isSprite && re.setMode(z.TRIANGLES);
      if (B.isBatchedMesh)
        if (B._multiDrawInstances !== null)
          re.renderMultiDrawInstances(B._multiDrawStarts, B._multiDrawCounts, B._multiDrawCount, B._multiDrawInstances);
        else if (Ht.get("WEBGL_multi_draw"))
          re.renderMultiDraw(B._multiDrawStarts, B._multiDrawCounts, B._multiDrawCount);
        else {
          const Pt = B._multiDrawStarts, hn = B._multiDrawCounts, ae = B._multiDrawCount, Ae = bt ? J.get(bt).bytesPerElement : 1, Hn = Lt.get(q).currentProgram.getUniforms();
          for (let qe = 0; qe < ae; qe++)
            Hn.setValue(z, "_gl_DrawID", qe), re.render(Pt[qe] / Ae, hn[qe]);
        }
      else if (B.isInstancedMesh)
        re.renderInstances(ne, xe, B.count);
      else if (X.isInstancedBufferGeometry) {
        const Pt = X._maxInstanceCount !== void 0 ? X._maxInstanceCount : 1 / 0, hn = Math.min(X.instanceCount, Pt);
        re.renderInstances(ne, xe, hn);
      } else
        re.render(ne, xe);
    };
    function se(E, N, X) {
      E.transparent === !0 && E.side === 2 && E.forceSinglePass === !1 ? (E.side = 1, E.needsUpdate = !0, ri(E, N, X), E.side = 0, E.needsUpdate = !0, ri(E, N, X), E.side = 2) : ri(E, N, X);
    }
    this.compile = function(E, N, X = null) {
      X === null && (X = E), p = te.get(X), p.init(N), y.push(p), X.traverseVisible(function(B) {
        B.isLight && B.layers.test(N.layers) && (p.pushLight(B), B.castShadow && p.pushShadow(B));
      }), E !== X && E.traverseVisible(function(B) {
        B.isLight && B.layers.test(N.layers) && (p.pushLight(B), B.castShadow && p.pushShadow(B));
      }), p.setupLights();
      const q = /* @__PURE__ */ new Set();
      return E.traverse(function(B) {
        if (!(B.isMesh || B.isPoints || B.isLine || B.isSprite))
          return;
        const rt = B.material;
        if (rt)
          if (Array.isArray(rt))
            for (let dt = 0; dt < rt.length; dt++) {
              const Rt = rt[dt];
              se(Rt, X, B), q.add(Rt);
            }
          else
            se(rt, X, B), q.add(rt);
      }), y.pop(), p = null, q;
    }, this.compileAsync = function(E, N, X = null) {
      const q = this.compile(E, N, X);
      return new Promise((B) => {
        function rt() {
          if (q.forEach(function(dt) {
            Lt.get(dt).currentProgram.isReady() && q.delete(dt);
          }), q.size === 0) {
            B(E);
            return;
          }
          setTimeout(rt, 10);
        }
        Ht.get("KHR_parallel_shader_compile") !== null ? rt() : setTimeout(rt, 10);
      });
    };
    let tn = null;
    function sn(E) {
      tn && tn(E);
    }
    function rn() {
      je.stop();
    }
    function si() {
      je.start();
    }
    const je = new Hc();
    je.setAnimationLoop(sn), typeof self < "u" && je.setContext(self), this.setAnimationLoop = function(E) {
      tn = E, $.setAnimationLoop(E), E === null ? je.stop() : je.start();
    }, $.addEventListener("sessionstart", rn), $.addEventListener("sessionend", si), this.render = function(E, N) {
      if (N !== void 0 && N.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (I === !0) return;
      if (E.matrixWorldAutoUpdate === !0 && E.updateMatrixWorld(), N.parent === null && N.matrixWorldAutoUpdate === !0 && N.updateMatrixWorld(), $.enabled === !0 && $.isPresenting === !0 && ($.cameraAutoUpdate === !0 && $.updateCamera(N), N = $.getCamera()), E.isScene === !0 && E.onBeforeRender(x, E, N, D), p = te.get(E, y.length), p.init(N), y.push(p), It.multiplyMatrices(N.projectionMatrix, N.matrixWorldInverse), j.setFromProjectionMatrix(It), Ct = this.localClippingEnabled, st = lt.init(this.clippingPlanes, Ct), m = xt.get(E, w.length), m.init(), w.push(m), $.enabled === !0 && $.isPresenting === !0) {
        const rt = x.xr.getDepthSensingMesh();
        rt !== null && Ei(rt, N, -1 / 0, x.sortObjects);
      }
      Ei(E, N, 0, x.sortObjects), m.finish(), x.sortObjects === !0 && m.sort(ht, _t), qt = $.enabled === !1 || $.isPresenting === !1 || $.hasDepthSensing() === !1, qt && Ut.addToRenderList(m, E), this.info.render.frame++, st === !0 && lt.beginShadows();
      const X = p.state.shadowsArray;
      yt.render(X, E, N), st === !0 && lt.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const q = m.opaque, B = m.transmissive;
      if (p.setupLights(), N.isArrayCamera) {
        const rt = N.cameras;
        if (B.length > 0)
          for (let dt = 0, Rt = rt.length; dt < Rt; dt++) {
            const bt = rt[dt];
            us(q, B, E, bt);
          }
        qt && Ut.render(E);
        for (let dt = 0, Rt = rt.length; dt < Rt; dt++) {
          const bt = rt[dt];
          Xs(m, E, bt, bt.viewport);
        }
      } else
        B.length > 0 && us(q, B, E, N), qt && Ut.render(E), Xs(m, E, N);
      D !== null && (A.updateMultisampleRenderTarget(D), A.updateRenderTargetMipmap(D)), E.isScene === !0 && E.onAfterRender(x, E, N), de.resetDefaultState(), b = -1, S = null, y.pop(), y.length > 0 ? (p = y[y.length - 1], st === !0 && lt.setGlobalState(x.clippingPlanes, p.state.camera)) : p = null, w.pop(), w.length > 0 ? m = w[w.length - 1] : m = null;
    };
    function Ei(E, N, X, q) {
      if (E.visible === !1) return;
      if (E.layers.test(N.layers)) {
        if (E.isGroup)
          X = E.renderOrder;
        else if (E.isLOD)
          E.autoUpdate === !0 && E.update(N);
        else if (E.isLight)
          p.pushLight(E), E.castShadow && p.pushShadow(E);
        else if (E.isSprite) {
          if (!E.frustumCulled || j.intersectsSprite(E)) {
            q && Zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(It);
            const dt = Q.update(E), Rt = E.material;
            Rt.visible && m.push(E, dt, Rt, X, Zt.z, null);
          }
        } else if ((E.isMesh || E.isLine || E.isPoints) && (!E.frustumCulled || j.intersectsObject(E))) {
          const dt = Q.update(E), Rt = E.material;
          if (q && (E.boundingSphere !== void 0 ? (E.boundingSphere === null && E.computeBoundingSphere(), Zt.copy(E.boundingSphere.center)) : (dt.boundingSphere === null && dt.computeBoundingSphere(), Zt.copy(dt.boundingSphere.center)), Zt.applyMatrix4(E.matrixWorld).applyMatrix4(It)), Array.isArray(Rt)) {
            const bt = dt.groups;
            for (let zt = 0, kt = bt.length; zt < kt; zt++) {
              const wt = bt[zt], ne = Rt[wt.materialIndex];
              ne && ne.visible && m.push(E, dt, ne, X, Zt.z, wt);
            }
          } else Rt.visible && m.push(E, dt, Rt, X, Zt.z, null);
        }
      }
      const rt = E.children;
      for (let dt = 0, Rt = rt.length; dt < Rt; dt++)
        Ei(rt[dt], N, X, q);
    }
    function Xs(E, N, X, q) {
      const B = E.opaque, rt = E.transmissive, dt = E.transparent;
      p.setupLightsView(X), st === !0 && lt.setGlobalState(x.clippingPlanes, X), q && Et.viewport(L.copy(q)), B.length > 0 && Vn(B, N, X), rt.length > 0 && Vn(rt, N, X), dt.length > 0 && Vn(dt, N, X), Et.buffers.depth.setTest(!0), Et.buffers.depth.setMask(!0), Et.buffers.color.setMask(!0), Et.setPolygonOffset(!1);
    }
    function us(E, N, X, q) {
      if ((X.isScene === !0 ? X.overrideMaterial : null) !== null)
        return;
      p.state.transmissionRenderTarget[q.id] === void 0 && (p.state.transmissionRenderTarget[q.id] = new pn(1, 1, {
        generateMipmaps: !0,
        type: Ht.has("EXT_color_buffer_half_float") || Ht.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: oe.workingColorSpace
      }));
      const rt = p.state.transmissionRenderTarget[q.id], dt = q.viewport || L;
      rt.setSize(dt.z, dt.w);
      const Rt = x.getRenderTarget();
      x.setRenderTarget(rt), x.getClearColor(K), nt = x.getClearAlpha(), nt < 1 && x.setClearColor(16777215, 0.5), x.clear(), qt && Ut.render(X);
      const bt = x.toneMapping;
      x.toneMapping = 0;
      const zt = q.viewport;
      if (q.viewport !== void 0 && (q.viewport = void 0), p.setupLightsView(q), st === !0 && lt.setGlobalState(x.clippingPlanes, q), Vn(E, X, q), A.updateMultisampleRenderTarget(rt), A.updateRenderTargetMipmap(rt), Ht.has("WEBGL_multisampled_render_to_texture") === !1) {
        let kt = !1;
        for (let wt = 0, ne = N.length; wt < ne; wt++) {
          const _e = N[wt], xe = _e.object, Ge = _e.geometry, re = _e.material, Pt = _e.group;
          if (re.side === 2 && xe.layers.test(q.layers)) {
            const hn = re.side;
            re.side = 1, re.needsUpdate = !0, ds(xe, X, q, Ge, re, Pt), re.side = hn, re.needsUpdate = !0, kt = !0;
          }
        }
        kt === !0 && (A.updateMultisampleRenderTarget(rt), A.updateRenderTargetMipmap(rt));
      }
      x.setRenderTarget(Rt), x.setClearColor(K, nt), zt !== void 0 && (q.viewport = zt), x.toneMapping = bt;
    }
    function Vn(E, N, X) {
      const q = N.isScene === !0 ? N.overrideMaterial : null;
      for (let B = 0, rt = E.length; B < rt; B++) {
        const dt = E[B], Rt = dt.object, bt = dt.geometry, zt = q === null ? dt.material : q, kt = dt.group;
        Rt.layers.test(X.layers) && ds(Rt, N, X, bt, zt, kt);
      }
    }
    function ds(E, N, X, q, B, rt) {
      E.onBeforeRender(x, N, X, q, B, rt), E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse, E.matrixWorld), E.normalMatrix.getNormalMatrix(E.modelViewMatrix), B.onBeforeRender(x, N, X, q, E, rt), B.transparent === !0 && B.side === 2 && B.forceSinglePass === !1 ? (B.side = 1, B.needsUpdate = !0, x.renderBufferDirect(X, N, q, B, E, rt), B.side = 0, B.needsUpdate = !0, x.renderBufferDirect(X, N, q, B, E, rt), B.side = 2) : x.renderBufferDirect(X, N, q, B, E, rt), E.onAfterRender(x, N, X, q, B, rt);
    }
    function ri(E, N, X) {
      N.isScene !== !0 && (N = ge);
      const q = Lt.get(E), B = p.state.lights, rt = p.state.shadowsArray, dt = B.state.version, Rt = Tt.getParameters(E, B.state, rt, N, X), bt = Tt.getProgramCacheKey(Rt);
      let zt = q.programs;
      q.environment = E.isMeshStandardMaterial ? N.environment : null, q.fog = N.fog, q.envMap = (E.isMeshStandardMaterial ? G : M).get(E.envMap || q.environment), q.envMapRotation = q.environment !== null && E.envMap === null ? N.environmentRotation : E.envMapRotation, zt === void 0 && (E.addEventListener("dispose", Ot), zt = /* @__PURE__ */ new Map(), q.programs = zt);
      let kt = zt.get(bt);
      if (kt !== void 0) {
        if (q.currentProgram === kt && q.lightsStateVersion === dt)
          return ai(E, Rt), kt;
      } else
        Rt.uniforms = Tt.getUniforms(E), E.onBeforeCompile(Rt, x), kt = Tt.acquireProgram(Rt, bt), zt.set(bt, kt), q.uniforms = Rt.uniforms;
      const wt = q.uniforms;
      return (!E.isShaderMaterial && !E.isRawShaderMaterial || E.clipping === !0) && (wt.clippingPlanes = lt.uniform), ai(E, Rt), q.needsLights = fs(E), q.lightsStateVersion = dt, q.needsLights && (wt.ambientLightColor.value = B.state.ambient, wt.lightProbe.value = B.state.probe, wt.directionalLights.value = B.state.directional, wt.directionalLightShadows.value = B.state.directionalShadow, wt.spotLights.value = B.state.spot, wt.spotLightShadows.value = B.state.spotShadow, wt.rectAreaLights.value = B.state.rectArea, wt.ltc_1.value = B.state.rectAreaLTC1, wt.ltc_2.value = B.state.rectAreaLTC2, wt.pointLights.value = B.state.point, wt.pointLightShadows.value = B.state.pointShadow, wt.hemisphereLights.value = B.state.hemi, wt.directionalShadowMap.value = B.state.directionalShadowMap, wt.directionalShadowMatrix.value = B.state.directionalShadowMatrix, wt.spotShadowMap.value = B.state.spotShadowMap, wt.spotLightMatrix.value = B.state.spotLightMatrix, wt.spotLightMap.value = B.state.spotLightMap, wt.pointShadowMap.value = B.state.pointShadowMap, wt.pointShadowMatrix.value = B.state.pointShadowMatrix), q.currentProgram = kt, q.uniformsList = null, kt;
    }
    function qs(E) {
      if (E.uniformsList === null) {
        const N = E.currentProgram.getUniforms();
        E.uniformsList = Vr.seqWithValue(N.seq, E.uniforms);
      }
      return E.uniformsList;
    }
    function ai(E, N) {
      const X = Lt.get(E);
      X.outputColorSpace = N.outputColorSpace, X.batching = N.batching, X.batchingColor = N.batchingColor, X.instancing = N.instancing, X.instancingColor = N.instancingColor, X.instancingMorph = N.instancingMorph, X.skinning = N.skinning, X.morphTargets = N.morphTargets, X.morphNormals = N.morphNormals, X.morphColors = N.morphColors, X.morphTargetsCount = N.morphTargetsCount, X.numClippingPlanes = N.numClippingPlanes, X.numIntersection = N.numClipIntersection, X.vertexAlphas = N.vertexAlphas, X.vertexTangents = N.vertexTangents, X.toneMapping = N.toneMapping;
    }
    function Ys(E, N, X, q, B) {
      N.isScene !== !0 && (N = ge), A.resetTextureUnits();
      const rt = N.fog, dt = q.isMeshStandardMaterial ? N.environment : null, Rt = D === null ? x.outputColorSpace : D.isXRRenderTarget === !0 ? D.texture.colorSpace : os, bt = (q.isMeshStandardMaterial ? G : M).get(q.envMap || dt), zt = q.vertexColors === !0 && !!X.attributes.color && X.attributes.color.itemSize === 4, kt = !!X.attributes.tangent && (!!q.normalMap || q.anisotropy > 0), wt = !!X.morphAttributes.position, ne = !!X.morphAttributes.normal, _e = !!X.morphAttributes.color;
      let xe = 0;
      q.toneMapped && (D === null || D.isXRRenderTarget === !0) && (xe = x.toneMapping);
      const Ge = X.morphAttributes.position || X.morphAttributes.normal || X.morphAttributes.color, re = Ge !== void 0 ? Ge.length : 0, Pt = Lt.get(q), hn = p.state.lights;
      if (st === !0 && (Ct === !0 || E !== S)) {
        const Ve = E === S && q.id === b;
        lt.setState(q, E, Ve);
      }
      let ae = !1;
      q.version === Pt.__version ? (Pt.needsLights && Pt.lightsStateVersion !== hn.state.version || Pt.outputColorSpace !== Rt || B.isBatchedMesh && Pt.batching === !1 || !B.isBatchedMesh && Pt.batching === !0 || B.isBatchedMesh && Pt.batchingColor === !0 && B.colorTexture === null || B.isBatchedMesh && Pt.batchingColor === !1 && B.colorTexture !== null || B.isInstancedMesh && Pt.instancing === !1 || !B.isInstancedMesh && Pt.instancing === !0 || B.isSkinnedMesh && Pt.skinning === !1 || !B.isSkinnedMesh && Pt.skinning === !0 || B.isInstancedMesh && Pt.instancingColor === !0 && B.instanceColor === null || B.isInstancedMesh && Pt.instancingColor === !1 && B.instanceColor !== null || B.isInstancedMesh && Pt.instancingMorph === !0 && B.morphTexture === null || B.isInstancedMesh && Pt.instancingMorph === !1 && B.morphTexture !== null || Pt.envMap !== bt || q.fog === !0 && Pt.fog !== rt || Pt.numClippingPlanes !== void 0 && (Pt.numClippingPlanes !== lt.numPlanes || Pt.numIntersection !== lt.numIntersection) || Pt.vertexAlphas !== zt || Pt.vertexTangents !== kt || Pt.morphTargets !== wt || Pt.morphNormals !== ne || Pt.morphColors !== _e || Pt.toneMapping !== xe || Pt.morphTargetsCount !== re) && (ae = !0) : (ae = !0, Pt.__version = q.version);
      let Ae = Pt.currentProgram;
      ae === !0 && (Ae = ri(q, N, B));
      let Hn = !1, qe = !1, Ln = !1;
      const fe = Ae.getUniforms(), en = Pt.uniforms;
      if (Et.useProgram(Ae.program) && (Hn = !0, qe = !0, Ln = !0), q.id !== b && (b = q.id, qe = !0), Hn || S !== E) {
        Et.buffers.depth.getReversed() ? (mt.copy(E.projectionMatrix), bh(mt), Th(mt), fe.setValue(z, "projectionMatrix", mt)) : fe.setValue(z, "projectionMatrix", E.projectionMatrix), fe.setValue(z, "viewMatrix", E.matrixWorldInverse);
        const mn = fe.map.cameraPosition;
        mn !== void 0 && mn.setValue(z, Gt.setFromMatrixPosition(E.matrixWorld)), Bt.logarithmicDepthBuffer && fe.setValue(
          z,
          "logDepthBufFC",
          2 / (Math.log(E.far + 1) / Math.LN2)
        ), (q.isMeshPhongMaterial || q.isMeshToonMaterial || q.isMeshLambertMaterial || q.isMeshBasicMaterial || q.isMeshStandardMaterial || q.isShaderMaterial) && fe.setValue(z, "isOrthographic", E.isOrthographicCamera === !0), S !== E && (S = E, qe = !0, Ln = !0);
      }
      if (B.isSkinnedMesh) {
        fe.setOptional(z, B, "bindMatrix"), fe.setOptional(z, B, "bindMatrixInverse");
        const Ve = B.skeleton;
        Ve && (Ve.boneTexture === null && Ve.computeBoneTexture(), fe.setValue(z, "boneTexture", Ve.boneTexture, A));
      }
      B.isBatchedMesh && (fe.setOptional(z, B, "batchingTexture"), fe.setValue(z, "batchingTexture", B._matricesTexture, A), fe.setOptional(z, B, "batchingIdTexture"), fe.setValue(z, "batchingIdTexture", B._indirectTexture, A), fe.setOptional(z, B, "batchingColorTexture"), B._colorsTexture !== null && fe.setValue(z, "batchingColorTexture", B._colorsTexture, A));
      const wn = X.morphAttributes;
      if ((wn.position !== void 0 || wn.normal !== void 0 || wn.color !== void 0) && Ft.update(B, X, Ae), (qe || Pt.receiveShadow !== B.receiveShadow) && (Pt.receiveShadow = B.receiveShadow, fe.setValue(z, "receiveShadow", B.receiveShadow)), q.isMeshGouraudMaterial && q.envMap !== null && (en.envMap.value = bt, en.flipEnvMap.value = bt.isCubeTexture && bt.isRenderTargetTexture === !1 ? -1 : 1), q.isMeshStandardMaterial && q.envMap === null && N.environment !== null && (en.envMapIntensity.value = N.environmentIntensity), qe && (fe.setValue(z, "toneMappingExposure", x.toneMappingExposure), Pt.needsLights && $s(en, Ln), rt && q.fog === !0 && pt.refreshFogUniforms(en, rt), pt.refreshMaterialUniforms(en, q, Y, ot, p.state.transmissionRenderTarget[E.id]), Vr.upload(z, qs(Pt), en, A)), q.isShaderMaterial && q.uniformsNeedUpdate === !0 && (Vr.upload(z, qs(Pt), en, A), q.uniformsNeedUpdate = !1), q.isSpriteMaterial && fe.setValue(z, "center", B.center), fe.setValue(z, "modelViewMatrix", B.modelViewMatrix), fe.setValue(z, "normalMatrix", B.normalMatrix), fe.setValue(z, "modelMatrix", B.matrixWorld), q.isShaderMaterial || q.isRawShaderMaterial) {
        const Ve = q.uniformsGroups;
        for (let mn = 0, gn = Ve.length; mn < gn; mn++) {
          const vn = Ve[mn];
          U.update(vn, Ae), U.bind(vn, Ae);
        }
      }
      return Ae;
    }
    function $s(E, N) {
      E.ambientLightColor.needsUpdate = N, E.lightProbe.needsUpdate = N, E.directionalLights.needsUpdate = N, E.directionalLightShadows.needsUpdate = N, E.pointLights.needsUpdate = N, E.pointLightShadows.needsUpdate = N, E.spotLights.needsUpdate = N, E.spotLightShadows.needsUpdate = N, E.rectAreaLights.needsUpdate = N, E.hemisphereLights.needsUpdate = N;
    }
    function fs(E) {
      return E.isMeshLambertMaterial || E.isMeshToonMaterial || E.isMeshPhongMaterial || E.isMeshStandardMaterial || E.isShadowMaterial || E.isShaderMaterial && E.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return C;
    }, this.getActiveMipmapLevel = function() {
      return R;
    }, this.getRenderTarget = function() {
      return D;
    }, this.setRenderTargetTextures = function(E, N, X) {
      Lt.get(E.texture).__webglTexture = N, Lt.get(E.depthTexture).__webglTexture = X;
      const q = Lt.get(E);
      q.__hasExternalTextures = !0, q.__autoAllocateDepthBuffer = X === void 0, q.__autoAllocateDepthBuffer || Ht.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), q.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(E, N) {
      const X = Lt.get(E);
      X.__webglFramebuffer = N, X.__useDefaultFramebuffer = N === void 0;
    }, this.setRenderTarget = function(E, N = 0, X = 0) {
      D = E, C = N, R = X;
      let q = !0, B = null, rt = !1, dt = !1;
      if (E) {
        const bt = Lt.get(E);
        if (bt.__useDefaultFramebuffer !== void 0)
          Et.bindFramebuffer(z.FRAMEBUFFER, null), q = !1;
        else if (bt.__webglFramebuffer === void 0)
          A.setupRenderTarget(E);
        else if (bt.__hasExternalTextures)
          A.rebindTextures(E, Lt.get(E.texture).__webglTexture, Lt.get(E.depthTexture).__webglTexture);
        else if (E.depthBuffer) {
          const wt = E.depthTexture;
          if (bt.__boundDepthTexture !== wt) {
            if (wt !== null && Lt.has(wt) && (E.width !== wt.image.width || E.height !== wt.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            A.setupDepthRenderbuffer(E);
          }
        }
        const zt = E.texture;
        (zt.isData3DTexture || zt.isDataArrayTexture || zt.isCompressedArrayTexture) && (dt = !0);
        const kt = Lt.get(E).__webglFramebuffer;
        E.isWebGLCubeRenderTarget ? (Array.isArray(kt[N]) ? B = kt[N][X] : B = kt[N], rt = !0) : E.samples > 0 && A.useMultisampledRTT(E) === !1 ? B = Lt.get(E).__webglMultisampledFramebuffer : Array.isArray(kt) ? B = kt[X] : B = kt, L.copy(E.viewport), W.copy(E.scissor), H = E.scissorTest;
      } else
        L.copy(Dt).multiplyScalar(Y).floor(), W.copy(Kt).multiplyScalar(Y).floor(), H = he;
      if (Et.bindFramebuffer(z.FRAMEBUFFER, B) && q && Et.drawBuffers(E, B), Et.viewport(L), Et.scissor(W), Et.setScissorTest(H), rt) {
        const bt = Lt.get(E.texture);
        z.framebufferTexture2D(z.FRAMEBUFFER, z.COLOR_ATTACHMENT0, z.TEXTURE_CUBE_MAP_POSITIVE_X + N, bt.__webglTexture, X);
      } else if (dt) {
        const bt = Lt.get(E.texture), zt = N || 0;
        z.framebufferTextureLayer(z.FRAMEBUFFER, z.COLOR_ATTACHMENT0, bt.__webglTexture, X || 0, zt);
      }
      b = -1;
    }, this.readRenderTargetPixels = function(E, N, X, q, B, rt, dt) {
      if (!(E && E.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Rt = Lt.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && dt !== void 0 && (Rt = Rt[dt]), Rt) {
        Et.bindFramebuffer(z.FRAMEBUFFER, Rt);
        try {
          const bt = E.texture, zt = bt.format, kt = bt.type;
          if (!Bt.textureFormatReadable(zt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Bt.textureTypeReadable(kt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          N >= 0 && N <= E.width - q && X >= 0 && X <= E.height - B && z.readPixels(N, X, q, B, Wt.convert(zt), Wt.convert(kt), rt);
        } finally {
          const bt = D !== null ? Lt.get(D).__webglFramebuffer : null;
          Et.bindFramebuffer(z.FRAMEBUFFER, bt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(E, N, X, q, B, rt, dt) {
      if (!(E && E.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Rt = Lt.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && dt !== void 0 && (Rt = Rt[dt]), Rt) {
        const bt = E.texture, zt = bt.format, kt = bt.type;
        if (!Bt.textureFormatReadable(zt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Bt.textureTypeReadable(kt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (N >= 0 && N <= E.width - q && X >= 0 && X <= E.height - B) {
          Et.bindFramebuffer(z.FRAMEBUFFER, Rt);
          const wt = z.createBuffer();
          z.bindBuffer(z.PIXEL_PACK_BUFFER, wt), z.bufferData(z.PIXEL_PACK_BUFFER, rt.byteLength, z.STREAM_READ), z.readPixels(N, X, q, B, Wt.convert(zt), Wt.convert(kt), 0);
          const ne = D !== null ? Lt.get(D).__webglFramebuffer : null;
          Et.bindFramebuffer(z.FRAMEBUFFER, ne);
          const _e = z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return z.flush(), await Eh(z, _e, 4), z.bindBuffer(z.PIXEL_PACK_BUFFER, wt), z.getBufferSubData(z.PIXEL_PACK_BUFFER, 0, rt), z.deleteBuffer(wt), z.deleteSync(_e), rt;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(E, N = null, X = 0) {
      E.isTexture !== !0 && (Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."), N = arguments[0] || null, E = arguments[1]);
      const q = Math.pow(2, -X), B = Math.floor(E.image.width * q), rt = Math.floor(E.image.height * q), dt = N !== null ? N.x : 0, Rt = N !== null ? N.y : 0;
      A.setTexture2D(E, 0), z.copyTexSubImage2D(z.TEXTURE_2D, X, 0, 0, dt, Rt, B, rt), Et.unbindTexture();
    }, this.copyTextureToTexture = function(E, N, X = null, q = null, B = 0) {
      E.isTexture !== !0 && (Us("WebGLRenderer: copyTextureToTexture function signature has changed."), q = arguments[0] || null, E = arguments[1], N = arguments[2], B = arguments[3] || 0, X = null);
      let rt, dt, Rt, bt, zt, kt, wt, ne, _e;
      const xe = E.isCompressedTexture ? E.mipmaps[B] : E.image;
      X !== null ? (rt = X.max.x - X.min.x, dt = X.max.y - X.min.y, Rt = X.isBox3 ? X.max.z - X.min.z : 1, bt = X.min.x, zt = X.min.y, kt = X.isBox3 ? X.min.z : 0) : (rt = xe.width, dt = xe.height, Rt = xe.depth || 1, bt = 0, zt = 0, kt = 0), q !== null ? (wt = q.x, ne = q.y, _e = q.z) : (wt = 0, ne = 0, _e = 0);
      const Ge = Wt.convert(N.format), re = Wt.convert(N.type);
      let Pt;
      N.isData3DTexture ? (A.setTexture3D(N, 0), Pt = z.TEXTURE_3D) : N.isDataArrayTexture || N.isCompressedArrayTexture ? (A.setTexture2DArray(N, 0), Pt = z.TEXTURE_2D_ARRAY) : (A.setTexture2D(N, 0), Pt = z.TEXTURE_2D), z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL, N.flipY), z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL, N.premultiplyAlpha), z.pixelStorei(z.UNPACK_ALIGNMENT, N.unpackAlignment);
      const hn = z.getParameter(z.UNPACK_ROW_LENGTH), ae = z.getParameter(z.UNPACK_IMAGE_HEIGHT), Ae = z.getParameter(z.UNPACK_SKIP_PIXELS), Hn = z.getParameter(z.UNPACK_SKIP_ROWS), qe = z.getParameter(z.UNPACK_SKIP_IMAGES);
      z.pixelStorei(z.UNPACK_ROW_LENGTH, xe.width), z.pixelStorei(z.UNPACK_IMAGE_HEIGHT, xe.height), z.pixelStorei(z.UNPACK_SKIP_PIXELS, bt), z.pixelStorei(z.UNPACK_SKIP_ROWS, zt), z.pixelStorei(z.UNPACK_SKIP_IMAGES, kt);
      const Ln = E.isDataArrayTexture || E.isData3DTexture, fe = N.isDataArrayTexture || N.isData3DTexture;
      if (E.isRenderTargetTexture || E.isDepthTexture) {
        const en = Lt.get(E), wn = Lt.get(N), Ve = Lt.get(en.__renderTarget), mn = Lt.get(wn.__renderTarget);
        Et.bindFramebuffer(z.READ_FRAMEBUFFER, Ve.__webglFramebuffer), Et.bindFramebuffer(z.DRAW_FRAMEBUFFER, mn.__webglFramebuffer);
        for (let gn = 0; gn < Rt; gn++)
          Ln && z.framebufferTextureLayer(z.READ_FRAMEBUFFER, z.COLOR_ATTACHMENT0, Lt.get(E).__webglTexture, B, kt + gn), E.isDepthTexture ? (fe && z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER, z.COLOR_ATTACHMENT0, Lt.get(N).__webglTexture, B, _e + gn), z.blitFramebuffer(bt, zt, rt, dt, wt, ne, rt, dt, z.DEPTH_BUFFER_BIT, z.NEAREST)) : fe ? z.copyTexSubImage3D(Pt, B, wt, ne, _e + gn, bt, zt, rt, dt) : z.copyTexSubImage2D(Pt, B, wt, ne, _e + gn, bt, zt, rt, dt);
        Et.bindFramebuffer(z.READ_FRAMEBUFFER, null), Et.bindFramebuffer(z.DRAW_FRAMEBUFFER, null);
      } else
        fe ? E.isDataTexture || E.isData3DTexture ? z.texSubImage3D(Pt, B, wt, ne, _e, rt, dt, Rt, Ge, re, xe.data) : N.isCompressedArrayTexture ? z.compressedTexSubImage3D(Pt, B, wt, ne, _e, rt, dt, Rt, Ge, xe.data) : z.texSubImage3D(Pt, B, wt, ne, _e, rt, dt, Rt, Ge, re, xe) : E.isDataTexture ? z.texSubImage2D(z.TEXTURE_2D, B, wt, ne, rt, dt, Ge, re, xe.data) : E.isCompressedTexture ? z.compressedTexSubImage2D(z.TEXTURE_2D, B, wt, ne, xe.width, xe.height, Ge, xe.data) : z.texSubImage2D(z.TEXTURE_2D, B, wt, ne, rt, dt, Ge, re, xe);
      z.pixelStorei(z.UNPACK_ROW_LENGTH, hn), z.pixelStorei(z.UNPACK_IMAGE_HEIGHT, ae), z.pixelStorei(z.UNPACK_SKIP_PIXELS, Ae), z.pixelStorei(z.UNPACK_SKIP_ROWS, Hn), z.pixelStorei(z.UNPACK_SKIP_IMAGES, qe), B === 0 && N.generateMipmaps && z.generateMipmap(Pt), Et.unbindTexture();
    }, this.copyTextureToTexture3D = function(E, N, X = null, q = null, B = 0) {
      return E.isTexture !== !0 && (Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."), X = arguments[0] || null, q = arguments[1] || null, E = arguments[2], N = arguments[3], B = arguments[4] || 0), Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(E, N, X, q, B);
    }, this.initRenderTarget = function(E) {
      Lt.get(E).__webglFramebuffer === void 0 && A.setupRenderTarget(E);
    }, this.initTexture = function(E) {
      E.isCubeTexture ? A.setTextureCube(E, 0) : E.isData3DTexture ? A.setTexture3D(E, 0) : E.isDataArrayTexture || E.isCompressedArrayTexture ? A.setTexture2DArray(E, 0) : A.setTexture2D(E, 0), Et.unbindTexture();
    }, this.resetState = function() {
      C = 0, R = 0, D = null, Et.reset(), de.reset();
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
    e.drawingBufferColorspace = oe._getDrawingBufferColorSpace(t), e.unpackColorSpace = oe._getUnpackColorSpace();
  }
}
class fo {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = !0, this.name = "", this.color = new ct(t), this.density = e;
  }
  clone() {
    return new fo(this.color, this.density);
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
class Kc extends De {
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
class Nm {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRanges = [], this.version = 0, this.uuid = ni();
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
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = ni()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = ni()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const Je = /* @__PURE__ */ new T();
class Xr {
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
      Je.fromBufferAttribute(this, e), Je.applyMatrix4(t), this.setXYZ(e, Je.x, Je.y, Je.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Je.fromBufferAttribute(this, e), Je.applyNormalMatrix(t), this.setXYZ(e, Je.x, Je.y, Je.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Je.fromBufferAttribute(this, e), Je.transformDirection(t), this.setXYZ(e, Je.x, Je.y, Je.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = Rn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = ye(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = ye(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = ye(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = ye(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = ye(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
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
    return t = t * this.data.stride + this.offset, this.normalized && (e = ye(e, this.array), n = ye(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ye(e, this.array), n = ye(n, this.array), i = ye(i, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ye(e, this.array), n = ye(n, this.array), i = ye(i, this.array), r = ye(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this.data.array[t + 3] = r, this;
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
      return new Le(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new Xr(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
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
class xi extends ii {
  static get type() {
    return "SpriteMaterial";
  }
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.color = new ct(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let Ki;
const As = /* @__PURE__ */ new T(), Zi = /* @__PURE__ */ new T(), ji = /* @__PURE__ */ new T(), Ji = /* @__PURE__ */ new at(), Cs = /* @__PURE__ */ new at(), Zc = /* @__PURE__ */ new ue(), Dr = /* @__PURE__ */ new T(), Rs = /* @__PURE__ */ new T(), Lr = /* @__PURE__ */ new T(), lc = /* @__PURE__ */ new at(), Ya = /* @__PURE__ */ new at(), cc = /* @__PURE__ */ new at();
class Qi extends De {
  constructor(t = new xi()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", Ki === void 0) {
      Ki = new Ce();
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
      ]), n = new Nm(e, 5);
      Ki.setIndex([0, 1, 2, 0, 2, 3]), Ki.setAttribute("position", new Xr(n, 3, 0, !1)), Ki.setAttribute("uv", new Xr(n, 2, 3, !1));
    }
    this.geometry = Ki, this.material = t, this.center = new at(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), Zi.setFromMatrixScale(this.matrixWorld), Zc.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), ji.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && Zi.multiplyScalar(-ji.z);
    const n = this.material.rotation;
    let i, r;
    n !== 0 && (r = Math.cos(n), i = Math.sin(n));
    const a = this.center;
    Fr(Dr.set(-0.5, -0.5, 0), ji, a, Zi, i, r), Fr(Rs.set(0.5, -0.5, 0), ji, a, Zi, i, r), Fr(Lr.set(0.5, 0.5, 0), ji, a, Zi, i, r), lc.set(0, 0), Ya.set(1, 0), cc.set(1, 1);
    let o = t.ray.intersectTriangle(Dr, Rs, Lr, !1, As);
    if (o === null && (Fr(Rs.set(-0.5, 0.5, 0), ji, a, Zi, i, r), Ya.set(0, 1), o = t.ray.intersectTriangle(Dr, Lr, Rs, !1, As), o === null))
      return;
    const l = t.ray.origin.distanceTo(As);
    l < t.near || l > t.far || e.push({
      distance: l,
      point: As.clone(),
      uv: fn.getInterpolation(As, Dr, Rs, Lr, lc, Ya, cc, new at()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function Fr(s, t, e, n, i, r) {
  Ji.subVectors(s, e).addScalar(0.5).multiply(n), i !== void 0 ? (Cs.x = r * Ji.x - i * Ji.y, Cs.y = i * Ji.x + r * Ji.y) : Cs.copy(Ji), s.copy(t), s.x += Cs.x, s.y += Cs.y, s.applyMatrix4(Zc);
}
class Bm extends Xe {
  constructor(t = null, e = 1, n = 1, i, r, a, o, l, c = 1003, h = 1003, u, d) {
    super(null, a, o, l, c, h, i, r, u, d), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class so extends Le {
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
const ts = /* @__PURE__ */ new ue(), hc = /* @__PURE__ */ new ue(), Ir = [], uc = /* @__PURE__ */ new Si(), zm = /* @__PURE__ */ new ue(), Ps = /* @__PURE__ */ new O(), Ds = /* @__PURE__ */ new wi();
class ro extends O {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new so(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let i = 0; i < n; i++)
      this.setMatrixAt(i, zm);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Si()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, ts), uc.copy(t.boundingBox).applyMatrix4(ts), this.boundingBox.union(uc);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new wi()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, ts), Ds.copy(t.boundingSphere).applyMatrix4(ts), this.boundingSphere.union(Ds);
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
    if (Ps.geometry = this.geometry, Ps.material = this.material, Ps.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Ds.copy(this.boundingSphere), Ds.applyMatrix4(n), t.ray.intersectsSphere(Ds) !== !1))
      for (let r = 0; r < i; r++) {
        this.getMatrixAt(r, ts), hc.multiplyMatrices(n, ts), Ps.matrixWorld = hc, Ps.raycast(t, Ir);
        for (let a = 0, o = Ir.length; a < o; a++) {
          const l = Ir[a];
          l.instanceId = r, l.object = this, e.push(l);
        }
        Ir.length = 0;
      }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new so(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    const n = e.morphTargetInfluences, i = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new Bm(new Float32Array(i * this.count), i, this.count, 1028, 1015));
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
class jc extends ii {
  static get type() {
    return "LineBasicMaterial";
  }
  constructor(t) {
    super(), this.isLineBasicMaterial = !0, this.color = new ct(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
  }
}
const qr = /* @__PURE__ */ new T(), Yr = /* @__PURE__ */ new T(), dc = /* @__PURE__ */ new ue(), Ls = /* @__PURE__ */ new lo(), Ur = /* @__PURE__ */ new wi(), $a = /* @__PURE__ */ new T(), fc = /* @__PURE__ */ new T();
class Om extends De {
  constructor(t = new Ce(), e = new jc()) {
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
        qr.fromBufferAttribute(e, i - 1), Yr.fromBufferAttribute(e, i), n[i] = n[i - 1], n[i] += qr.distanceTo(Yr);
      t.setAttribute("lineDistance", new ce(n, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.matrixWorld, r = t.params.Line.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Ur.copy(n.boundingSphere), Ur.applyMatrix4(i), Ur.radius += r, t.ray.intersectsSphere(Ur) === !1) return;
    dc.copy(i).invert(), Ls.copy(t.ray).applyMatrix4(dc);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = this.isLineSegments ? 2 : 1, h = n.index, d = n.attributes.position;
    if (h !== null) {
      const f = Math.max(0, a.start), v = Math.min(h.count, a.start + a.count);
      for (let g = f, m = v - 1; g < m; g += c) {
        const p = h.getX(g), w = h.getX(g + 1), y = Nr(this, t, Ls, l, p, w);
        y && e.push(y);
      }
      if (this.isLineLoop) {
        const g = h.getX(v - 1), m = h.getX(f), p = Nr(this, t, Ls, l, g, m);
        p && e.push(p);
      }
    } else {
      const f = Math.max(0, a.start), v = Math.min(d.count, a.start + a.count);
      for (let g = f, m = v - 1; g < m; g += c) {
        const p = Nr(this, t, Ls, l, g, g + 1);
        p && e.push(p);
      }
      if (this.isLineLoop) {
        const g = Nr(this, t, Ls, l, v - 1, f);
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
function Nr(s, t, e, n, i, r) {
  const a = s.geometry.attributes.position;
  if (qr.fromBufferAttribute(a, i), Yr.fromBufferAttribute(a, r), e.distanceSqToSegment(qr, Yr, $a, fc) > n) return;
  $a.applyMatrix4(s.matrixWorld);
  const l = t.ray.origin.distanceTo($a);
  if (!(l < t.near || l > t.far))
    return {
      distance: l,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: fc.clone().applyMatrix4(s.matrixWorld),
      index: i,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: s
    };
}
const pc = /* @__PURE__ */ new T(), mc = /* @__PURE__ */ new T();
class km extends Om {
  constructor(t, e) {
    super(t, e), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [];
      for (let i = 0, r = e.count; i < r; i += 2)
        pc.fromBufferAttribute(e, i), mc.fromBufferAttribute(e, i + 1), n[i] = i === 0 ? 0 : n[i - 1], n[i + 1] = n[i] + pc.distanceTo(mc);
      t.setAttribute("lineDistance", new ce(n, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class Bs extends ii {
  static get type() {
    return "PointsMaterial";
  }
  constructor(t) {
    super(), this.isPointsMaterial = !0, this.color = new ct(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
const gc = /* @__PURE__ */ new ue(), ao = /* @__PURE__ */ new lo(), Br = /* @__PURE__ */ new wi(), zr = /* @__PURE__ */ new T();
class Fs extends De {
  constructor(t = new Ce(), e = new Bs()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.matrixWorld, r = t.params.Points.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Br.copy(n.boundingSphere), Br.applyMatrix4(i), Br.radius += r, t.ray.intersectsSphere(Br) === !1) return;
    gc.copy(i).invert(), ao.copy(t.ray).applyMatrix4(gc);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = n.index, u = n.attributes.position;
    if (c !== null) {
      const d = Math.max(0, a.start), f = Math.min(c.count, a.start + a.count);
      for (let v = d, g = f; v < g; v++) {
        const m = c.getX(v);
        zr.fromBufferAttribute(u, m), vc(zr, m, l, i, t, e, this);
      }
    } else {
      const d = Math.max(0, a.start), f = Math.min(u.count, a.start + a.count);
      for (let v = d, g = f; v < g; v++)
        zr.fromBufferAttribute(u, v), vc(zr, v, l, i, t, e, this);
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
function vc(s, t, e, n, i, r, a) {
  const o = ao.distanceSqToPoint(s);
  if (o < e) {
    const l = new T();
    ao.closestPointToPoint(s, l), l.applyMatrix4(n);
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
class ke extends Xe {
  constructor(t, e, n, i, r, a, o, l, c) {
    super(t, e, n, i, r, a, o, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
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
    const h = n[i], d = n[i + 1] - h, f = (a - h) / d;
    return (i + f) / (r - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let i = t - 1e-4, r = t + 1e-4;
    i < 0 && (i = 0), r > 1 && (r = 1);
    const a = this.getPoint(i), o = this.getPoint(r), l = e || (a.isVector2 ? new at() : new T());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new T(), i = [], r = [], a = [], o = new T(), l = new ue();
    for (let f = 0; f <= t; f++) {
      const v = f / t;
      i[f] = this.getTangentAt(v, new T());
    }
    r[0] = new T(), a[0] = new T();
    let c = Number.MAX_VALUE;
    const h = Math.abs(i[0].x), u = Math.abs(i[0].y), d = Math.abs(i[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), o.crossVectors(i[0], n).normalize(), r[0].crossVectors(i[0], o), a[0].crossVectors(i[0], r[0]);
    for (let f = 1; f <= t; f++) {
      if (r[f] = r[f - 1].clone(), a[f] = a[f - 1].clone(), o.crossVectors(i[f - 1], i[f]), o.length() > Number.EPSILON) {
        o.normalize();
        const v = Math.acos(Oe(i[f - 1].dot(i[f]), -1, 1));
        r[f].applyMatrix4(l.makeRotationAxis(o, v));
      }
      a[f].crossVectors(i[f], r[f]);
    }
    if (e === !0) {
      let f = Math.acos(Oe(r[0].dot(r[t]), -1, 1));
      f /= t, i[0].dot(o.crossVectors(r[0], r[t])) > 0 && (f = -f);
      for (let v = 1; v <= t; v++)
        r[v].applyMatrix4(l.makeRotationAxis(i[v], f * v)), a[v].crossVectors(i[v], r[v]);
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
class po extends Dn {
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
class Gm extends po {
  constructor(t, e, n, i, r, a) {
    super(t, e, n, n, i, r, a), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function mo() {
  let s = 0, t = 0, e = 0, n = 0;
  function i(r, a, o, l) {
    s = r, t = o, e = -3 * r + 3 * a - 2 * o - l, n = 2 * r - 2 * a + o + l;
  }
  return {
    initCatmullRom: function(r, a, o, l, c) {
      i(a, o, c * (o - r), c * (l - a));
    },
    initNonuniformCatmullRom: function(r, a, o, l, c, h, u) {
      let d = (a - r) / c - (o - r) / (c + h) + (o - a) / h, f = (o - a) / h - (l - a) / (h + u) + (l - o) / u;
      d *= h, f *= h, i(a, o, d, f);
    },
    calc: function(r) {
      const a = r * r, o = a * r;
      return s + t * r + e * a + n * o;
    }
  };
}
const Or = /* @__PURE__ */ new T(), Ka = /* @__PURE__ */ new mo(), Za = /* @__PURE__ */ new mo(), ja = /* @__PURE__ */ new mo();
class Sn extends Dn {
  constructor(t = [], e = !1, n = "centripetal", i = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = i;
  }
  getPoint(t, e = new T()) {
    const n = e, i = this.points, r = i.length, a = (r - (this.closed ? 0 : 1)) * t;
    let o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, h;
    this.closed || o > 0 ? c = i[(o - 1) % r] : (Or.subVectors(i[0], i[1]).add(i[0]), c = Or);
    const u = i[o % r], d = i[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = i[(o + 2) % r] : (Or.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), h = Or), this.curveType === "centripetal" || this.curveType === "chordal") {
      const f = this.curveType === "chordal" ? 0.5 : 0.25;
      let v = Math.pow(c.distanceToSquared(u), f), g = Math.pow(u.distanceToSquared(d), f), m = Math.pow(d.distanceToSquared(h), f);
      g < 1e-4 && (g = 1), v < 1e-4 && (v = g), m < 1e-4 && (m = g), Ka.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, v, g, m), Za.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, v, g, m), ja.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, v, g, m);
    } else this.curveType === "catmullrom" && (Ka.initCatmullRom(c.x, u.x, d.x, h.x, this.tension), Za.initCatmullRom(c.y, u.y, d.y, h.y, this.tension), ja.initCatmullRom(c.z, u.z, d.z, h.z, this.tension));
    return n.set(
      Ka.calc(l),
      Za.calc(l),
      ja.calc(l)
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
      this.points.push(new T().fromArray(i));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function _c(s, t, e, n, i) {
  const r = (n - t) * 0.5, a = (i - e) * 0.5, o = s * s, l = s * o;
  return (2 * e - 2 * n + r + a) * l + (-3 * e + 3 * n - 2 * r - a) * o + r * s + e;
}
function Vm(s, t) {
  const e = 1 - s;
  return e * e * t;
}
function Hm(s, t) {
  return 2 * (1 - s) * s * t;
}
function Wm(s, t) {
  return s * s * t;
}
function zs(s, t, e, n) {
  return Vm(s, t) + Hm(s, e) + Wm(s, n);
}
function Xm(s, t) {
  const e = 1 - s;
  return e * e * e * t;
}
function qm(s, t) {
  const e = 1 - s;
  return 3 * e * e * s * t;
}
function Ym(s, t) {
  return 3 * (1 - s) * s * s * t;
}
function $m(s, t) {
  return s * s * s * t;
}
function Os(s, t, e, n, i) {
  return Xm(s, t) + qm(s, e) + Ym(s, n) + $m(s, i);
}
class Jc extends Dn {
  constructor(t = new at(), e = new at(), n = new at(), i = new at()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new at()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      Os(t, i.x, r.x, a.x, o.x),
      Os(t, i.y, r.y, a.y, o.y)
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
class Km extends Dn {
  constructor(t = new T(), e = new T(), n = new T(), i = new T()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new T()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      Os(t, i.x, r.x, a.x, o.x),
      Os(t, i.y, r.y, a.y, o.y),
      Os(t, i.z, r.z, a.z, o.z)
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
class Qc extends Dn {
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
class th extends Dn {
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
class eh extends Dn {
  constructor(t = new at(), e = new at(), n = new at()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new at()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      zs(t, i.x, r.x, a.x),
      zs(t, i.y, r.y, a.y)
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
class nh extends Dn {
  constructor(t = new T(), e = new T(), n = new T()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new T()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      zs(t, i.x, r.x, a.x),
      zs(t, i.y, r.y, a.y),
      zs(t, i.z, r.z, a.z)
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
class ih extends Dn {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new at()) {
    const n = e, i = this.points, r = (i.length - 1) * t, a = Math.floor(r), o = r - a, l = i[a === 0 ? a : a - 1], c = i[a], h = i[a > i.length - 2 ? i.length - 1 : a + 1], u = i[a > i.length - 3 ? i.length - 1 : a + 2];
    return n.set(
      _c(o, l.x, c.x, h.x, u.x),
      _c(o, l.y, c.y, h.y, u.y)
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
var oo = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: Gm,
  CatmullRomCurve3: Sn,
  CubicBezierCurve: Jc,
  CubicBezierCurve3: Km,
  EllipseCurve: po,
  LineCurve: Qc,
  LineCurve3: th,
  QuadraticBezierCurve: eh,
  QuadraticBezierCurve3: nh,
  SplineCurve: ih
});
class Zm extends Dn {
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
      this.curves.push(new oo[i.type]().fromJSON(i));
    }
    return this;
  }
}
class jm extends Zm {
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
    const n = new Qc(this.currentPoint.clone(), new at(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, i) {
    const r = new eh(
      this.currentPoint.clone(),
      new at(t, e),
      new at(n, i)
    );
    return this.curves.push(r), this.currentPoint.set(n, i), this;
  }
  bezierCurveTo(t, e, n, i, r, a) {
    const o = new Jc(
      this.currentPoint.clone(),
      new at(t, e),
      new at(n, i),
      new at(r, a)
    );
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new ih(e);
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
    const c = new po(t, e, n, i, r, a, o, l);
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
class go extends Ce {
  constructor(t = [new at(0, -0.5), new at(0.5, 0), new at(0, 0.5)], e = 12, n = 0, i = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: i
    }, e = Math.floor(e), i = Oe(i, 0, Math.PI * 2);
    const r = [], a = [], o = [], l = [], c = [], h = 1 / e, u = new T(), d = new at(), f = new T(), v = new T(), g = new T();
    let m = 0, p = 0;
    for (let w = 0; w <= t.length - 1; w++)
      switch (w) {
        case 0:
          m = t[w + 1].x - t[w].x, p = t[w + 1].y - t[w].y, f.x = p * 1, f.y = -m, f.z = p * 0, g.copy(f), f.normalize(), l.push(f.x, f.y, f.z);
          break;
        case t.length - 1:
          l.push(g.x, g.y, g.z);
          break;
        default:
          m = t[w + 1].x - t[w].x, p = t[w + 1].y - t[w].y, f.x = p * 1, f.y = -m, f.z = p * 0, v.copy(f), f.x += g.x, f.y += g.y, f.z += g.z, f.normalize(), l.push(f.x, f.y, f.z), g.copy(v);
      }
    for (let w = 0; w <= e; w++) {
      const y = n + w * h * i, x = Math.sin(y), I = Math.cos(y);
      for (let C = 0; C <= t.length - 1; C++) {
        u.x = t[C].x * x, u.y = t[C].y, u.z = t[C].x * I, a.push(u.x, u.y, u.z), d.x = w / e, d.y = C / (t.length - 1), o.push(d.x, d.y);
        const R = l[3 * C + 0] * x, D = l[3 * C + 1], b = l[3 * C + 0] * I;
        c.push(R, D, b);
      }
    }
    for (let w = 0; w < e; w++)
      for (let y = 0; y < t.length - 1; y++) {
        const x = y + w * t.length, I = x, C = x + t.length, R = x + t.length + 1, D = x + 1;
        r.push(I, C, D), r.push(R, D, C);
      }
    this.setIndex(r), this.setAttribute("position", new ce(a, 3)), this.setAttribute("uv", new ce(o, 2)), this.setAttribute("normal", new ce(c, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new go(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class vo extends go {
  constructor(t = 1, e = 1, n = 4, i = 8) {
    const r = new jm();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), i), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: i
    };
  }
  static fromJSON(t) {
    return new vo(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class dn extends Ce {
  constructor(t = 1, e = 32, n = 0, i = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = {
      radius: t,
      segments: e,
      thetaStart: n,
      thetaLength: i
    }, e = Math.max(3, e);
    const r = [], a = [], o = [], l = [], c = new T(), h = new at();
    a.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5);
    for (let u = 0, d = 3; u <= e; u++, d += 3) {
      const f = n + u / e * i;
      c.x = t * Math.cos(f), c.y = t * Math.sin(f), a.push(c.x, c.y, c.z), o.push(0, 0, 1), h.x = (a[d] / t + 1) / 2, h.y = (a[d + 1] / t + 1) / 2, l.push(h.x, h.y);
    }
    for (let u = 1; u <= e; u++)
      r.push(u, u + 1, 0);
    this.setIndex(r), this.setAttribute("position", new ce(a, 3)), this.setAttribute("normal", new ce(o, 3)), this.setAttribute("uv", new ce(l, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new dn(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}
class me extends Ce {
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
    const h = [], u = [], d = [], f = [];
    let v = 0;
    const g = [], m = n / 2;
    let p = 0;
    w(), a === !1 && (t > 0 && y(!0), e > 0 && y(!1)), this.setIndex(h), this.setAttribute("position", new ce(u, 3)), this.setAttribute("normal", new ce(d, 3)), this.setAttribute("uv", new ce(f, 2));
    function w() {
      const x = new T(), I = new T();
      let C = 0;
      const R = (e - t) / n;
      for (let D = 0; D <= r; D++) {
        const b = [], S = D / r, L = S * (e - t) + t;
        for (let W = 0; W <= i; W++) {
          const H = W / i, K = H * l + o, nt = Math.sin(K), Z = Math.cos(K);
          I.x = L * nt, I.y = -S * n + m, I.z = L * Z, u.push(I.x, I.y, I.z), x.set(nt, R, Z).normalize(), d.push(x.x, x.y, x.z), f.push(H, 1 - S), b.push(v++);
        }
        g.push(b);
      }
      for (let D = 0; D < i; D++)
        for (let b = 0; b < r; b++) {
          const S = g[b][D], L = g[b + 1][D], W = g[b + 1][D + 1], H = g[b][D + 1];
          (t > 0 || b !== 0) && (h.push(S, L, H), C += 3), (e > 0 || b !== r - 1) && (h.push(L, W, H), C += 3);
        }
      c.addGroup(p, C, 0), p += C;
    }
    function y(x) {
      const I = v, C = new at(), R = new T();
      let D = 0;
      const b = x === !0 ? t : e, S = x === !0 ? 1 : -1;
      for (let W = 1; W <= i; W++)
        u.push(0, m * S, 0), d.push(0, S, 0), f.push(0.5, 0.5), v++;
      const L = v;
      for (let W = 0; W <= i; W++) {
        const K = W / i * l + o, nt = Math.cos(K), Z = Math.sin(K);
        R.x = b * Z, R.y = m * S, R.z = b * nt, u.push(R.x, R.y, R.z), d.push(0, S, 0), C.x = nt * 0.5 + 0.5, C.y = Z * 0.5 * S + 0.5, f.push(C.x, C.y), v++;
      }
      for (let W = 0; W < i; W++) {
        const H = I + W, K = L + W;
        x === !0 ? h.push(K, K + 1, H) : h.push(K + 1, K, H), D += 3;
      }
      c.addGroup(p, D, x === !0 ? 1 : 2), p += D;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new me(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class kn extends me {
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
    return new kn(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Hs extends Ce {
  constructor(t = [], e = [], n = 1, i = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = {
      vertices: t,
      indices: e,
      radius: n,
      detail: i
    };
    const r = [], a = [];
    o(i), c(n), h(), this.setAttribute("position", new ce(r, 3)), this.setAttribute("normal", new ce(r.slice(), 3)), this.setAttribute("uv", new ce(a, 2)), i === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(w) {
      const y = new T(), x = new T(), I = new T();
      for (let C = 0; C < e.length; C += 3)
        f(e[C + 0], y), f(e[C + 1], x), f(e[C + 2], I), l(y, x, I, w);
    }
    function l(w, y, x, I) {
      const C = I + 1, R = [];
      for (let D = 0; D <= C; D++) {
        R[D] = [];
        const b = w.clone().lerp(x, D / C), S = y.clone().lerp(x, D / C), L = C - D;
        for (let W = 0; W <= L; W++)
          W === 0 && D === C ? R[D][W] = b : R[D][W] = b.clone().lerp(S, W / L);
      }
      for (let D = 0; D < C; D++)
        for (let b = 0; b < 2 * (C - D) - 1; b++) {
          const S = Math.floor(b / 2);
          b % 2 === 0 ? (d(R[D][S + 1]), d(R[D + 1][S]), d(R[D][S])) : (d(R[D][S + 1]), d(R[D + 1][S + 1]), d(R[D + 1][S]));
        }
    }
    function c(w) {
      const y = new T();
      for (let x = 0; x < r.length; x += 3)
        y.x = r[x + 0], y.y = r[x + 1], y.z = r[x + 2], y.normalize().multiplyScalar(w), r[x + 0] = y.x, r[x + 1] = y.y, r[x + 2] = y.z;
    }
    function h() {
      const w = new T();
      for (let y = 0; y < r.length; y += 3) {
        w.x = r[y + 0], w.y = r[y + 1], w.z = r[y + 2];
        const x = m(w) / 2 / Math.PI + 0.5, I = p(w) / Math.PI + 0.5;
        a.push(x, 1 - I);
      }
      v(), u();
    }
    function u() {
      for (let w = 0; w < a.length; w += 6) {
        const y = a[w + 0], x = a[w + 2], I = a[w + 4], C = Math.max(y, x, I), R = Math.min(y, x, I);
        C > 0.9 && R < 0.1 && (y < 0.2 && (a[w + 0] += 1), x < 0.2 && (a[w + 2] += 1), I < 0.2 && (a[w + 4] += 1));
      }
    }
    function d(w) {
      r.push(w.x, w.y, w.z);
    }
    function f(w, y) {
      const x = w * 3;
      y.x = t[x + 0], y.y = t[x + 1], y.z = t[x + 2];
    }
    function v() {
      const w = new T(), y = new T(), x = new T(), I = new T(), C = new at(), R = new at(), D = new at();
      for (let b = 0, S = 0; b < r.length; b += 9, S += 6) {
        w.set(r[b + 0], r[b + 1], r[b + 2]), y.set(r[b + 3], r[b + 4], r[b + 5]), x.set(r[b + 6], r[b + 7], r[b + 8]), C.set(a[S + 0], a[S + 1]), R.set(a[S + 2], a[S + 3]), D.set(a[S + 4], a[S + 5]), I.copy(w).add(y).add(x).divideScalar(3);
        const L = m(I);
        g(C, S + 0, w, L), g(R, S + 2, y, L), g(D, S + 4, x, L);
      }
    }
    function g(w, y, x, I) {
      I < 0 && w.x === 1 && (a[y] = w.x - 1), x.x === 0 && x.z === 0 && (a[y] = I / 2 / Math.PI + 0.5);
    }
    function m(w) {
      return Math.atan2(w.z, -w.x);
    }
    function p(w) {
      return Math.atan2(-w.y, Math.sqrt(w.x * w.x + w.z * w.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Hs(t.vertices, t.indices, t.radius, t.details);
  }
}
class _o extends Hs {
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
    return new _o(t.radius, t.detail);
  }
}
class xo extends Hs {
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
    return new xo(t.radius, t.detail);
  }
}
class ti extends Hs {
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
    return new ti(t.radius, t.detail);
  }
}
class We extends Ce {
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
    const h = [], u = new T(), d = new T(), f = [], v = [], g = [], m = [];
    for (let p = 0; p <= n; p++) {
      const w = [], y = p / n;
      let x = 0;
      p === 0 && a === 0 ? x = 0.5 / e : p === n && l === Math.PI && (x = -0.5 / e);
      for (let I = 0; I <= e; I++) {
        const C = I / e;
        u.x = -t * Math.cos(i + C * r) * Math.sin(a + y * o), u.y = t * Math.cos(a + y * o), u.z = t * Math.sin(i + C * r) * Math.sin(a + y * o), v.push(u.x, u.y, u.z), d.copy(u).normalize(), g.push(d.x, d.y, d.z), m.push(C + x, 1 - y), w.push(c++);
      }
      h.push(w);
    }
    for (let p = 0; p < n; p++)
      for (let w = 0; w < e; w++) {
        const y = h[p][w + 1], x = h[p][w], I = h[p + 1][w], C = h[p + 1][w + 1];
        (p !== 0 || a > 0) && f.push(y, x, C), (p !== n - 1 || l < Math.PI) && f.push(x, I, C);
      }
    this.setIndex(f), this.setAttribute("position", new ce(v, 3)), this.setAttribute("normal", new ce(g, 3)), this.setAttribute("uv", new ce(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new We(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class be extends Ce {
  constructor(t = 1, e = 0.4, n = 12, i = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = {
      radius: t,
      tube: e,
      radialSegments: n,
      tubularSegments: i,
      arc: r
    }, n = Math.floor(n), i = Math.floor(i);
    const a = [], o = [], l = [], c = [], h = new T(), u = new T(), d = new T();
    for (let f = 0; f <= n; f++)
      for (let v = 0; v <= i; v++) {
        const g = v / i * r, m = f / n * Math.PI * 2;
        u.x = (t + e * Math.cos(m)) * Math.cos(g), u.y = (t + e * Math.cos(m)) * Math.sin(g), u.z = e * Math.sin(m), o.push(u.x, u.y, u.z), h.x = t * Math.cos(g), h.y = t * Math.sin(g), d.subVectors(u, h).normalize(), l.push(d.x, d.y, d.z), c.push(v / i), c.push(f / n);
      }
    for (let f = 1; f <= n; f++)
      for (let v = 1; v <= i; v++) {
        const g = (i + 1) * f + v - 1, m = (i + 1) * (f - 1) + v - 1, p = (i + 1) * (f - 1) + v, w = (i + 1) * f + v;
        a.push(g, m, w), a.push(m, p, w);
      }
    this.setIndex(a), this.setAttribute("position", new ce(o, 3)), this.setAttribute("normal", new ce(l, 3)), this.setAttribute("uv", new ce(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new be(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
}
class rs extends Ce {
  constructor(t = new nh(new T(-1, -1, 0), new T(-1, 1, 0), new T(1, 1, 0)), e = 64, n = 1, i = 8, r = !1) {
    super(), this.type = "TubeGeometry", this.parameters = {
      path: t,
      tubularSegments: e,
      radius: n,
      radialSegments: i,
      closed: r
    };
    const a = t.computeFrenetFrames(e, r);
    this.tangents = a.tangents, this.normals = a.normals, this.binormals = a.binormals;
    const o = new T(), l = new T(), c = new at();
    let h = new T();
    const u = [], d = [], f = [], v = [];
    g(), this.setIndex(v), this.setAttribute("position", new ce(u, 3)), this.setAttribute("normal", new ce(d, 3)), this.setAttribute("uv", new ce(f, 2));
    function g() {
      for (let y = 0; y < e; y++)
        m(y);
      m(r === !1 ? e : 0), w(), p();
    }
    function m(y) {
      h = t.getPointAt(y / e, h);
      const x = a.normals[y], I = a.binormals[y];
      for (let C = 0; C <= i; C++) {
        const R = C / i * Math.PI * 2, D = Math.sin(R), b = -Math.cos(R);
        l.x = b * x.x + D * I.x, l.y = b * x.y + D * I.y, l.z = b * x.z + D * I.z, l.normalize(), d.push(l.x, l.y, l.z), o.x = h.x + n * l.x, o.y = h.y + n * l.y, o.z = h.z + n * l.z, u.push(o.x, o.y, o.z);
      }
    }
    function p() {
      for (let y = 1; y <= e; y++)
        for (let x = 1; x <= i; x++) {
          const I = (i + 1) * (y - 1) + (x - 1), C = (i + 1) * y + (x - 1), R = (i + 1) * y + x, D = (i + 1) * (y - 1) + x;
          v.push(I, C, D), v.push(C, R, D);
        }
    }
    function w() {
      for (let y = 0; y <= e; y++)
        for (let x = 0; x <= i; x++)
          c.x = y / e, c.y = x / i, f.push(c.x, c.y);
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
    return new rs(
      new oo[t.path.type]().fromJSON(t.path),
      t.tubularSegments,
      t.radius,
      t.radialSegments,
      t.closed
    );
  }
}
class Te extends ii {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new ct(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ct(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new at(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Pn(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class kr extends Te {
  static get type() {
    return "MeshPhysicalMaterial";
  }
  constructor(t) {
    super(), this.isMeshPhysicalMaterial = !0, this.defines = {
      STANDARD: "",
      PHYSICAL: ""
    }, this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new at(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
      get: function() {
        return Oe(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
      },
      set: function(e) {
        this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
      }
    }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new ct(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new ct(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new ct(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t);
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
const xc = {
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
class Jm {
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
        const f = c[u], v = c[u + 1];
        if (f.global && (f.lastIndex = 0), f.test(h))
          return v;
      }
      return null;
    };
  }
}
const Qm = /* @__PURE__ */ new Jm();
class Mo {
  constructor(t) {
    this.manager = t !== void 0 ? t : Qm, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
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
Mo.DEFAULT_MATERIAL_NAME = "__DEFAULT";
class t0 extends Mo {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = this, a = xc.get(t);
    if (a !== void 0)
      return r.manager.itemStart(t), setTimeout(function() {
        e && e(a), r.manager.itemEnd(t);
      }, 0), a;
    const o = Gs("img");
    function l() {
      h(), xc.add(t, this), e && e(this), r.manager.itemEnd(t);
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
class e0 extends Mo {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    const r = new Xe(), a = new t0(this.manager);
    return a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(t, function(o) {
      r.image = o, r.needsUpdate = !0, e !== void 0 && e(r);
    }, n, i), r;
  }
}
class yo extends De {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new ct(t), this.intensity = e;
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
class n0 extends yo {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(De.DEFAULT_UP), this.updateMatrix(), this.groundColor = new ct(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const Ja = /* @__PURE__ */ new ue(), Mc = /* @__PURE__ */ new T(), yc = /* @__PURE__ */ new T();
class sh {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new at(512, 512), this.map = null, this.mapPass = null, this.matrix = new ue(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new co(), this._frameExtents = new at(1, 1), this._viewportCount = 1, this._viewports = [
      new le(0, 0, 1, 1)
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
    Mc.setFromMatrixPosition(t.matrixWorld), e.position.copy(Mc), yc.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(yc), e.updateMatrixWorld(), Ja.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Ja), n.set(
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
    ), n.multiply(Ja);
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
const Sc = /* @__PURE__ */ new ue(), Is = /* @__PURE__ */ new T(), Qa = /* @__PURE__ */ new T();
class i0 extends sh {
  constructor() {
    super(new cn(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new at(4, 2), this._viewportCount = 6, this._viewports = [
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
      new le(2, 1, 1, 1),
      // negative X
      new le(0, 1, 1, 1),
      // positive Z
      new le(3, 1, 1, 1),
      // negative Z
      new le(1, 1, 1, 1),
      // positive Y
      new le(3, 0, 1, 1),
      // negative Y
      new le(1, 0, 1, 1)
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
    const n = this.camera, i = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), Is.setFromMatrixPosition(t.matrixWorld), n.position.copy(Is), Qa.copy(n.position), Qa.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Qa), n.updateMatrixWorld(), i.makeTranslation(-Is.x, -Is.y, -Is.z), Sc.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Sc);
  }
}
class An extends yo {
  constructor(t, e, n = 0, i = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new i0();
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
class s0 extends sh {
  constructor() {
    super(new ho(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class wc extends yo {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(De.DEFAULT_UP), this.updateMatrix(), this.target = new De(), this.shadow = new s0();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class r0 {
  constructor(t = !0) {
    this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = !1;
  }
  start() {
    this.startTime = Ec(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0;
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
      const e = Ec();
      t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
    }
    return t;
  }
}
function Ec() {
  return performance.now();
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "170"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "170");
const rh = {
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
class Ws {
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
const a0 = new ho(-1, 1, 1, -1, 0, 1);
class o0 extends Ce {
  constructor() {
    super(), this.setAttribute("position", new ce([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new ce([0, 2, 0, 0, 2, 0], 2));
  }
}
const l0 = new o0();
class ah {
  constructor(t) {
    this._mesh = new O(l0, t);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(t) {
    t.render(this._mesh, a0);
  }
  get material() {
    return this._mesh.material;
  }
  set material(t) {
    this._mesh.material = t;
  }
}
class c0 extends Ws {
  constructor(t, e) {
    super(), this.textureID = e !== void 0 ? e : "tDiffuse", t instanceof Re ? (this.uniforms = t.uniforms, this.material = t) : t && (this.uniforms = Wr.clone(t.uniforms), this.material = new Re({
      name: t.name !== void 0 ? t.name : "unspecified",
      defines: Object.assign({}, t.defines),
      uniforms: this.uniforms,
      vertexShader: t.vertexShader,
      fragmentShader: t.fragmentShader
    })), this.fsQuad = new ah(this.material);
  }
  render(t, e, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this.fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this.fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this.fsQuad.dispose();
  }
}
class bc extends Ws {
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
class h0 extends Ws {
  constructor() {
    super(), this.needsSwap = !1;
  }
  render(t) {
    t.state.buffers.stencil.setLocked(!1), t.state.buffers.stencil.setTest(!1);
  }
}
class u0 {
  constructor(t, e) {
    if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
      const n = t.getSize(new at());
      this._width = n.width, this._height = n.height, e = new pn(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: 1016 }), e.texture.name = "EffectComposer.rt1";
    } else
      this._width = e.width, this._height = e.height;
    this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new c0(rh), this.copyPass.material.blending = 0, this.clock = new r0();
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
        bc !== void 0 && (a instanceof bc ? n = !0 : a instanceof h0 && (n = !1));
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
class d0 extends Ws {
  constructor(t, e, n = null, i = null, r = null) {
    super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = i, this.clearAlpha = r, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new ct();
  }
  render(t, e, n) {
    const i = t.autoClear;
    t.autoClear = !1;
    let r, a;
    this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (t.getClearColor(this._oldClearColor), t.setClearColor(this.clearColor, t.getClearAlpha())), this.clearAlpha !== null && (r = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)), this.clearDepth == !0 && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor), this.clearAlpha !== null && t.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), t.autoClear = i;
  }
}
const f0 = {
  uniforms: {
    tDiffuse: { value: null },
    luminosityThreshold: { value: 1 },
    smoothWidth: { value: 1 },
    defaultColor: { value: new ct(0) },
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
class as extends Ws {
  constructor(t, e, n, i) {
    super(), this.strength = e !== void 0 ? e : 1, this.radius = n, this.threshold = i, this.resolution = t !== void 0 ? new at(t.x, t.y) : new at(256, 256), this.clearColor = new ct(0, 0, 0), this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new pn(r, a, { type: 1016 }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
    for (let u = 0; u < this.nMips; u++) {
      const d = new pn(r, a, { type: 1016 });
      d.texture.name = "UnrealBloomPass.h" + u, d.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(d);
      const f = new pn(r, a, { type: 1016 });
      f.texture.name = "UnrealBloomPass.v" + u, f.texture.generateMipmaps = !1, this.renderTargetsVertical.push(f), r = Math.round(r / 2), a = Math.round(a / 2);
    }
    const o = f0;
    this.highPassUniforms = Wr.clone(o.uniforms), this.highPassUniforms.luminosityThreshold.value = i, this.highPassUniforms.smoothWidth.value = 0.01, this.materialHighPassFilter = new Re({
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
    this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [new T(1, 1, 1), new T(1, 1, 1), new T(1, 1, 1), new T(1, 1, 1), new T(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors;
    const h = rh;
    this.copyUniforms = Wr.clone(h.uniforms), this.blendMaterial = new Re({
      uniforms: this.copyUniforms,
      vertexShader: h.vertexShader,
      fragmentShader: h.fragmentShader,
      blending: 2,
      depthTest: !1,
      depthWrite: !1,
      transparent: !0
    }), this.enabled = !0, this.needsSwap = !1, this._oldClearColor = new ct(), this.oldClearAlpha = 1, this.basic = new Qt(), this.fsQuad = new ah(null);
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
      this.fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = o.texture, this.separableBlurMaterials[l].uniforms.direction.value = as.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[l]), t.clear(), this.fsQuad.render(t), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = as.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[l]), t.clear(), this.fsQuad.render(t), o = this.renderTargetsVertical[l];
    this.fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this.fsQuad.render(t), this.fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, r && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(n), this.fsQuad.render(t)), t.setClearColor(this._oldClearColor, this.oldClearAlpha), t.autoClear = a;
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
as.BlurDirectionX = new at(1, 0);
as.BlurDirectionY = new at(0, 1);
class p0 {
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
    for (let f = 0; f < n; f++) {
      const v = Math.random() * 2 - 1;
      a = 0.99886 * a + v * 0.0555179, o = 0.99332 * o + v * 0.0750759, l = 0.969 * l + v * 0.153852, c = 0.8665 * c + v * 0.3104856, h = 0.55 * h + v * 0.5329522, u = -0.7616 * u - v * 0.016898, r[f] = (a + o + l + c + h + u + d + v * 0.5362) * 0.04, d = v * 0.115926;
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
const Hr = 1.72, m0 = 0.48, es = { x: 0, y: 0.4, z: 16.5 };
class g0 {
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
    const r = Math.min(n, 0.05), l = e.sprint ? 10.6 : 6.2, c = Math.sin(t.yaw), h = Math.cos(t.yaw), u = -c, d = -h, f = h, v = -c;
    let g = u * e.forward + f * e.right, m = d * e.forward + v * e.right;
    const p = Math.hypot(g, m);
    p > 1 && (g /= p, m /= p);
    const w = t.grounded ? 13.5 : 5.2, y = t.grounded ? 10.2 : 1.6;
    p > 0.01 ? (t.vx += (g * l - t.vx) * Math.min(1, w * r), t.vz += (m * l - t.vz) * Math.min(1, w * r)) : (t.vx -= t.vx * Math.min(1, y * r), t.vz -= t.vz * Math.min(1, y * r), Math.abs(t.vx) < 0.02 && (t.vx = 0), Math.abs(t.vz) < 0.02 && (t.vz = 0)), e.jumpPressed ? t.jumpBufferTimer = 0.14 : t.jumpBufferTimer = Math.max(0, t.jumpBufferTimer - r), t.grounded ? t.coyoteTimer = 0.15 : t.coyoteTimer = Math.max(0, t.coyoteTimer - r), t.jumpBufferTimer > 0 && t.coyoteTimer > 0 && (t.vy = 7.4, t.grounded = !1, t.coyoteTimer = 0, t.jumpBufferTimer = 0);
    const x = t.vy > 0 ? 11.2 : 10;
    t.vy = Math.max(-24, t.vy - x * r);
    let I = t.x + t.vx * r, C = t.z + t.vz * r, R = t.y + t.vy * r;
    for (const b of this.colliders) {
      if (R + Hr < b.minY || R > b.maxY) continue;
      const S = I - b.x, L = C - b.z, W = Math.hypot(S, L), H = b.radius + m0;
      if (W < H)
        if (W > 1e-4) {
          const K = S / W, nt = L / W;
          I = b.x + K * H, C = b.z + nt * H;
        } else
          I = b.x + H;
    }
    const D = this.getGroundHeightAt(I, C, t.y);
    D !== null && R <= D + 0.08 && t.vy <= 0.1 ? (R = D, t.vy = 0, t.grounded = !0) : D !== null && t.grounded && R - D < 0.65 && t.vy <= 0 ? (R = D, t.vy = 0) : t.grounded = !1, t.x = I, t.y = R, t.z = C, t.movingSpeed = Math.hypot(t.vx, t.vz), t.grounded && t.movingSpeed > 0.5 && (t.bobPhase += r * (e.sprint ? 11.5 : 7.8)), t.y < -14 && !t.respawning && (t.respawning = !0, i());
  }
}
function yi(s, t, e, n) {
  const i = (s % e + e) % e, r = (t % e + e) % e, a = Math.sin(i * 127.1 + r * 311.7 + n * 74.7) * 43758.5453123;
  return a - Math.floor(a);
}
function So(s, t, e, n) {
  const i = s * e, r = t * e, a = Math.floor(i), o = Math.floor(r), l = i - a, c = r - o, h = l * l * (3 - 2 * l), u = c * c * (3 - 2 * c), d = yi(a, o, e, n), f = yi(a + 1, o, e, n), v = yi(a, o + 1, e, n), g = yi(a + 1, o + 1, e, n);
  return (d * (1 - h) + f * h) * (1 - u) + (v * (1 - h) + g * h) * u;
}
function nn(s, t, e, n, i) {
  let r = 0, a = 0.5, o = 0, l = e;
  for (let c = 0; c < n; c++)
    r += a * So(s, t, l, i + c * 19.3), o += a, a *= 0.5, l *= 2;
  return r / Math.max(o, 1e-4);
}
function hs(s, t, e, n) {
  const i = document.createElement("canvas");
  i.width = t, i.height = e;
  const r = i.getContext("2d"), a = r.createImageData(t, e), o = a.data, l = (h, u) => s[(u + e) % e * t + (h + t) % t];
  for (let h = 0; h < e; h++)
    for (let u = 0; u < t; u++) {
      const d = (l(u + 1, h) - l(u - 1, h)) * n, f = (l(u, h + 1) - l(u, h - 1)) * n, v = 1 / Math.hypot(d, f, 1), g = (h * t + u) * 4;
      o[g] = Math.round((-d * v * 0.5 + 0.5) * 255), o[g + 1] = Math.round((-f * v * 0.5 + 0.5) * 255), o[g + 2] = Math.round((v * 0.5 + 0.5) * 255), o[g + 3] = 255;
    }
  r.putImageData(a, 0, 0);
  const c = new ke(i);
  return c.wrapS = c.wrapT = 1e3, c.anisotropy = 4, c.needsUpdate = !0, c;
}
function v0() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, v = u / 256, g = f + (nn(f, v, 4, 3, 1.3) - 0.5) * 0.12, m = v + (nn(f, v, 6, 3, 7.1) - 0.5) * 0.09, p = nn(g * 0.5, m * 2.2, 6, 4, 2.7), w = Math.abs(So(g, m * 3, 8, 11.2) - 0.5) * 2, y = Math.max(0, Math.min(1, p * 0.72 + Math.pow(w, 0.75) * 0.32 - 0.08));
      o[u * 256 + d] = y;
      const x = Math.max(0, nn(f, v, 5, 3, 33.4) - 0.56) * 2.2, I = (u * 256 + d) * 4;
      n.data[I] = Math.round(44 + y * 46 - x * 12), n.data[I + 1] = Math.round(46 + y * 48 + x * 42), n.data[I + 2] = Math.round(40 + y * 36 + x * 20), n.data[I + 3] = 255;
      const C = Math.round(218 + (1 - y) * 34);
      a.data[I] = a.data[I + 1] = a.data[I + 2] = C, a.data[I + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new ke(t);
  l.colorSpace = Pe, l.wrapS = l.wrapT = 1e3, l.repeat.set(2, 2), l.anisotropy = 4;
  const c = new ke(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(2, 2);
  const h = hs(o, 256, 256, 1.8);
  return h.repeat.set(2, 2), { map: l, normalMap: h, roughnessMap: c };
}
function _0() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, v = u / 256, g = nn(f, v, 4, 4, 14.5), m = nn(f, v, 16, 2, 41.2), p = Math.max(0, nn(f, v, 6, 3, 21.8) - 0.62) * 1.9, w = Math.max(0, Math.min(1, g * 0.72 + m * 0.28));
      o[u * 256 + d] = w;
      const y = (u * 256 + d) * 4;
      n.data[y] = Math.round(52 + w * 46 - p * 10), n.data[y + 1] = Math.round(60 + w * 50 + p * 28), n.data[y + 2] = Math.round(70 + w * 56 + p * 16), n.data[y + 3] = 255;
      const x = Math.round(212 + (1 - w) * 38);
      a.data[y] = a.data[y + 1] = a.data[y + 2] = x, a.data[y + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new ke(t);
  l.colorSpace = Pe, l.wrapS = l.wrapT = 1e3, l.repeat.set(1, 1), l.anisotropy = 4;
  const c = new ke(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(1, 1);
  const h = hs(o, 256, 256, 0.9);
  return h.repeat.set(1, 1), { map: l, normalMap: h, roughnessMap: c };
}
function x0() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, v = u / 256, g = nn(f, v, 3, 4, 52.1), m = So(f, v, 32, 9.4) * 0.08, p = Math.min(1, Math.hypot(f - 0.5, v - 0.5) * 2), w = Math.max(0, (p - 0.58) * 1.4) * nn(f, v, 6, 2, 18.7), y = Math.max(0, Math.min(1, g * 0.85 + m));
      o[u * 256 + d] = y;
      const x = (u * 256 + d) * 4;
      n.data[x] = Math.round(58 + y * 42 - w * 22), n.data[x + 1] = Math.round(70 + y * 46 + w * 18), n.data[x + 2] = Math.round(82 + y * 48 - w * 14), n.data[x + 3] = 255;
      const I = Math.round(220 + (1 - y) * 30);
      a.data[x] = a.data[x + 1] = a.data[x + 2] = I, a.data[x + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new ke(t);
  l.colorSpace = Pe, l.wrapS = l.wrapT = 1e3, l.anisotropy = 4;
  const c = new ke(i);
  c.wrapS = c.wrapT = 1e3;
  const h = hs(o, 256, 256, 0.55);
  return { map: l, normalMap: h, roughnessMap: c };
}
function M0() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, v = u / 256, g = nn(f, v, 5, 4, 3.3), m = 1 - Math.abs(nn(f, v, 9, 3, 27.6) * 2 - 1), p = Math.max(0, Math.min(1, g * 0.68 + m * 0.32));
      o[u * 256 + d] = p;
      const w = (u * 256 + d) * 4;
      n.data[w] = Math.round(34 + p * 36), n.data[w + 1] = Math.round(44 + p * 42), n.data[w + 2] = Math.round(54 + p * 46), n.data[w + 3] = 255;
      const y = Math.round(168 + (1 - p) * 74);
      a.data[w] = a.data[w + 1] = a.data[w + 2] = y, a.data[w + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new ke(t);
  l.colorSpace = Pe, l.wrapS = l.wrapT = 1e3, l.repeat.set(2, 2), l.anisotropy = 4;
  const c = new ke(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(2, 2);
  const h = hs(o, 256, 256, 1.3);
  return h.repeat.set(2, 2), { map: l, normalMap: h, roughnessMap: c };
}
function y0() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, v = u / 256, g = nn(f, v, 3, 4, 88.2), m = nn(f, v, 8, 3, 19.9), p = Math.max(0, Math.min(1, g * 0.65 + m * 0.35));
      o[u * 256 + d] = p;
      const w = (u * 256 + d) * 4;
      n.data[w] = Math.round(12 + p * 24), n.data[w + 1] = Math.round(30 + p * 48), n.data[w + 2] = Math.round(24 + p * 34), n.data[w + 3] = 255;
      const y = Math.round(236 + (1 - p) * 18);
      a.data[w] = a.data[w + 1] = a.data[w + 2] = y, a.data[w + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new ke(t);
  l.colorSpace = Pe, l.wrapS = l.wrapT = 1e3, l.repeat.set(3, 3), l.anisotropy = 4;
  const c = new ke(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(3, 3);
  const h = hs(o, 256, 256, 0.45);
  return h.repeat.set(3, 3), { map: l, normalMap: h, roughnessMap: c };
}
function S0() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256), l = Array.from({ length: 14 }, (d, f) => ({
    x: yi(f, 1, 99, 3.1),
    y: yi(f, 2, 99, 7.3),
    r: 0.04 + yi(f, 3, 99, 11.7) * 0.09
  }));
  for (let d = 0; d < 256; d++)
    for (let f = 0; f < 256; f++) {
      const v = f / 256, g = d / 256;
      let m = nn(v, g, 5, 3, 62.4) * 0.6 + 0.25;
      for (const y of l) {
        const x = Math.min(Math.abs(v - y.x), 1 - Math.abs(v - y.x)), I = Math.min(Math.abs(g - y.y), 1 - Math.abs(g - y.y)), C = Math.hypot(x, I) / y.r;
        C < 1.25 && (m += C < 0.8 ? -0.18 * (1 - C * C) : Math.exp(-Math.pow((C - 0.96) * 6.5, 2)) * 0.14);
      }
      m = Math.max(0, Math.min(1, m)), o[d * 256 + f] = m;
      const p = (d * 256 + f) * 4;
      n.data[p] = Math.round(52 + m * 54), n.data[p + 1] = Math.round(62 + m * 56), n.data[p + 2] = Math.round(74 + m * 58), n.data[p + 3] = 255;
      const w = Math.round(230 + (1 - m) * 24);
      a.data[p] = a.data[p + 1] = a.data[p + 2] = w, a.data[p + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const c = new ke(t);
  c.colorSpace = Pe, c.wrapS = c.wrapT = 1e3, c.anisotropy = 4;
  const h = new ke(i);
  h.wrapS = h.wrapT = 1e3;
  const u = hs(o, 256, 256, 0.9);
  return { map: c, normalMap: u, roughnessMap: h };
}
function w0() {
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
    const r = i / e * Math.PI * 2 + (Math.random() - 0.5) * 0.4, a = 14 + Math.random() * 82, o = 128 + Math.cos(r) * a, l = 128 + Math.sin(r) * a, c = 18 + Math.random() * 20, h = 8 + Math.random() * 9;
    t.save(), t.translate(o, l), t.rotate(r + (Math.random() - 0.5) * 0.5), t.fillStyle = i % 5 === 0 ? "#4AA68B" : i % 3 === 0 ? "#277059" : i % 2 === 0 ? "#184F3E" : "#10362B", t.beginPath(), t.moveTo(-c * 0.45, 0), t.quadraticCurveTo(0, -h, c, 0), t.quadraticCurveTo(0, h, -c * 0.45, 0), t.fill(), t.restore();
  }
  const n = new ke(s);
  return n.colorSpace = Pe, n.needsUpdate = !0, n;
}
function E0() {
  const s = document.createElement("canvas");
  s.width = 128, s.height = 128;
  const t = s.getContext("2d");
  t.clearRect(0, 0, 128, 128);
  const e = t.createLinearGradient(8, 64, 120, 20);
  e.addColorStop(0, "rgba(255, 230, 163, 0.94)"), e.addColorStop(0.45, "rgba(120, 220, 232, 0.85)"), e.addColorStop(1, "rgba(61, 224, 168, 0.68)"), t.fillStyle = e, t.beginPath(), t.moveTo(8, 66), t.bezierCurveTo(20, 12, 108, 4, 118, 40), t.bezierCurveTo(124, 62, 74, 70, 54, 72), t.bezierCurveTo(96, 86, 84, 122, 42, 108), t.bezierCurveTo(18, 98, 12, 82, 8, 66), t.fill(), t.strokeStyle = "rgba(10, 28, 34, 0.55)", t.lineWidth = 2, t.stroke(), t.strokeStyle = "rgba(228, 245, 255, 0.65)", t.lineWidth = 1.4, t.beginPath(), t.moveTo(10, 66), t.quadraticCurveTo(64, 34, 108, 40), t.moveTo(12, 68), t.quadraticCurveTo(56, 56, 94, 58), t.moveTo(14, 70), t.quadraticCurveTo(46, 88, 66, 102), t.stroke();
  const n = new ke(s);
  return n.colorSpace = Pe, n.needsUpdate = !0, n;
}
function b0(s) {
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
  e.font = '500 18px "JetBrains Mono", monospace', i[s % 3].forEach((a, o) => {
    const l = 84 + o * 30;
    e.fillStyle = "rgba(228,245,255,0.22)", e.fillText(String(o + 1).padStart(2, " "), 8, l);
    let c = 46;
    for (let h = 0; h < a.length; h += 2)
      e.fillStyle = a[h + 1] || "#E4F5FF", e.fillText(a[h], c, l), c += e.measureText(a[h]).width;
  }), e.strokeStyle = "rgba(61, 224, 168, 0.45)", e.lineWidth = 3, e.strokeRect(2, 2, 636, 396);
  const r = new ke(t);
  return r.colorSpace = Pe, r.needsUpdate = !0, r;
}
function T0() {
  const s = new Kc();
  s.background = new ct("#0C1E2E"), s.add(new O(new We(20, 16, 12), new Qt({ color: "#143044", side: 1 })));
  const t = new O(new Ie(18, 18), new Qt({ color: "#9BD6EE", side: 2 }));
  t.position.set(0, 11, -8), t.rotation.x = Math.PI * 0.4, s.add(t);
  const e = new O(new Ie(24, 24), new Qt({ color: "#1D6450", side: 2 }));
  e.position.set(0, -10, 0), e.rotation.x = -Math.PI * 0.5, s.add(e);
  const n = new O(new We(3.2, 10, 10), new Qt({ color: "#FFE6A3" }));
  n.position.set(10, 5, 8), s.add(n);
  const i = new O(new We(2.6, 10, 10), new Qt({ color: "#78DCE8" }));
  return i.position.set(-10, 4, -6), s.add(i), s;
}
function A0(s) {
  return new Re({
    side: 1,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: s.clone().normalize() },
      uDeepSpace: { value: new ct("#040912") },
      uMidnight: { value: new ct("#0D2038") },
      uEmerald: { value: new ct("#195443") },
      uMoonlight: { value: new ct("#E4F5FF") },
      uCyan: { value: new ct("#78DCE8") },
      uJade: { value: new ct("#3DE0A8") },
      uGold: { value: new ct("#FFE6A3") },
      uSapphire: { value: new ct("#2E5EAA") },
      uAmber: { value: new ct("#D98F4E") },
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
function C0() {
  return new Re({
    transparent: !0,
    depthWrite: !1,
    fog: !1,
    uniforms: {
      uLightDir: { value: new T(0.68, 0.32, 0.65).normalize() },
      uLitColor: { value: new ct("#E4F5FF") },
      uAtmoColor: { value: new ct("#78DCE8") },
      uGoldTint: { value: new ct("#FFE6A3") },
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
function R0() {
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
function P0() {
  return new Re({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new ct("#B5EFE8") },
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
function D0() {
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
function L0() {
  return new Re({
    transparent: !0,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new ct("#78DCE8") },
      uMoon: { value: new ct("#E4F5FF") }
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
        float ring = 0.5 + 0.5 * sin(r * 24.0 - uTime * 3.4);
        float edge = smoothstep(1.0, 0.25, r);
        vec3 col = mix(vec3(0.04, 0.16, 0.24), uCyan * 0.85, ring * 0.48 * edge);
        col = mix(col, uMoon * 0.82, smoothstep(0.45, 0.0, r) * 0.35);
        gl_FragColor = vec4(col, edge * 0.78);
      }
    `
    )
  });
}
function F0(s) {
  const t = [
    new le(0, 0, -100, 0),
    new le(0, 0, -100, 0),
    new le(0, 0, -100, 0),
    new le(0, 0, -100, 0)
  ];
  return new Re({
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: s.clone().normalize() },
      uDeep: { value: new ct("#040A14") },
      uShallow: { value: new ct("#0D2733") },
      uCyan: { value: new ct("#78DCE8") },
      uMoon: { value: new ct("#E4F5FF") },
      uGold: { value: new ct("#FFE6A3") },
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
function I0() {
  return new Re({
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new T(0, 0, 0) },
      uBaseColor: { value: new ct("#091B15") },
      uMidColor: { value: new ct("#195240") },
      uTipColor: { value: new ct("#42947E") },
      uMoonTip: { value: new ct("#B5EAD4") },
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
function U0() {
  return new Re({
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
function N0() {
  return new Re({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new ct("#78DCE8") },
      uMoon: { value: new ct("#E4F5FF") },
      uDeep: { value: new ct("#0E2F42") },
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
        float alpha = (0.36 + streak * 0.34 + foamTop * 0.24) * edgeFade * (1.0 - foamBot * 0.36);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
      }
    `
    )
  });
}
function Gr(s = "#E4F5FF", t = "rgba(120,220,232,0)") {
  const e = document.createElement("canvas");
  e.width = e.height = 128;
  const n = e.getContext("2d"), i = n.createRadialGradient(64, 64, 2, 64, 64, 64);
  i.addColorStop(0, s), i.addColorStop(0.26, s + "AA"), i.addColorStop(0.58, t), i.addColorStop(1, "rgba(0,0,0,0)"), n.fillStyle = i, n.fillRect(0, 0, 128, 128);
  const r = new ke(e);
  return r.needsUpdate = !0, r;
}
const oh = "pixelhaus_beyond_the_iris_v1", ln = ["frag-origin", "frag-archive", "frag-waterfall", "frag-workshop", "frag-astronaut"], ks = {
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
function B0() {
  if (typeof window > "u") return "medium";
  const s = window.matchMedia?.("(pointer: coarse)").matches ?? !1, t = navigator.deviceMemory ?? 8, e = navigator.hardwareConcurrency ?? 4;
  return s || t <= 4 || e <= 4 ? "medium" : "high";
}
function z0() {
  const s = {
    fragments: [],
    secretUnlocked: !1,
    secretSeen: !1,
    quality: B0(),
    muted: !1,
    wishesSent: 0,
    lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  try {
    const t = window.localStorage.getItem(oh);
    if (!t) return s;
    const e = JSON.parse(t), n = Array.isArray(e.fragments) ? Array.from(new Set(e.fragments.filter((r) => ln.includes(r)))) : [], i = e.quality === "low" || e.quality === "medium" || e.quality === "high" ? e.quality : s.quality;
    return {
      fragments: n,
      secretUnlocked: !!(e.secretUnlocked || n.length >= ln.length),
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
function gi(s) {
  try {
    s.lastPlayedAt = (/* @__PURE__ */ new Date()).toISOString(), window.localStorage.setItem(oh, JSON.stringify(s));
  } catch {
  }
}
function Ee(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const Tc = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>', Ac = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>', O0 = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>', k0 = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="#080F21"/><circle cx="15" cy="17" r="2.2" fill="#080F21"/></svg>', Cc = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
function Rc(s) {
  const n = 2 * Math.PI * 8.5, i = n / 5, r = 2.6;
  return `<svg class="bti-iris-ring" viewBox="0 0 24 24" aria-hidden="true">${Array.from({ length: 5 }, (o, l) => {
    const c = l < s, h = -l * i;
    return `<circle cx="12" cy="12" r="${8.5}" fill="none" stroke="${c ? "#78DCE8" : "rgba(228,245,255,0.22)"}" stroke-width="${c ? "2.2" : "1.4"}" stroke-dasharray="${(i - r).toFixed(2)} ${n.toFixed(2)}" stroke-dashoffset="${h.toFixed(2)}" stroke-linecap="round"/>`;
  }).join("")}<circle cx="12" cy="12" r="2.2" fill="${s >= 5 ? "#FFE6A3" : "#E4F5FF"}"/></svg>`;
}
class G0 {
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
      <div class="bti-top-scrim" aria-hidden="true"></div>

      <div class="bti-arrival" aria-hidden="true" hidden>
        <div class="bti-arrival__text"></div>
        <canvas class="bti-arrival__canvas"></canvas>
      </div>

      <div class="bti-hud-top">
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--icon" data-act="mute" title="${i ? "Unmute Audio" : "Mute Audio"}" aria-label="${i ? "Unmute audio" : "Mute audio"}">${i ? Ac : Tc}</button>
          <button type="button" class="bti-pill bti-pill--iris" data-act="fragments" title="Iris Fragments" aria-label="Iris fragments collected (${r} of ${ln.length})">
            ${Rc(r)}
            <span class="bti-frag-count">${r}/${ln.length}</span>
          </button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="map" title="Map (M)" aria-label="Toggle celestial constellation map">${O0}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="settings" title="Atmosphere Settings" aria-label="Open dream world settings">${k0}</button>
        </div>
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--wake" data-act="wake">
            <span>Wake Up</span>
            ${Cc}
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
          <button type="button" class="bti-touch-btn bti-touch-btn--act" data-touch="interact">Use</button>
          <button type="button" class="bti-touch-btn" data-touch="jump">Jump</button>
          <button type="button" class="bti-touch-btn" data-touch="sprint">Run</button>
        </div>
      </div>

      <div class="bti-modal-wrap" hidden role="dialog" aria-modal="true">
        <div class="bti-modal">
          <button type="button" class="bti-modal__close" aria-label="Close overlay">${Cc}</button>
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
      const f = Array.from(this.modalWrap.querySelectorAll('button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])')).filter((m) => !m.hasAttribute("disabled") && m.offsetParent !== null);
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
        for (const f of o) {
          if (f.age += u, f.age >= f.life) continue;
          d++, f.x += f.vx * u, f.y += f.vy * u, f.vy -= 12 * u;
          const v = 1 - f.age / f.life;
          a.globalAlpha = v * 0.9, a.fillStyle = f.c, a.beginPath(), a.arc(f.x, f.y, f.r, 0, Math.PI * 2), a.fill();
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
    this.currentMuted = t, this.muteBtn.innerHTML = t ? Ac : Tc, this.muteBtn.setAttribute("aria-label", t ? "Unmute audio" : "Mute audio");
    const e = this.el.querySelector('[data-act="mute-mirror"]');
    e && (e.textContent = t ? "Muted" : "Enabled");
  }
  setQuality(t) {
    this.currentQuality = t, this.el.querySelectorAll("[data-q]").forEach((e) => {
      e.classList.toggle("is-on", e.getAttribute("data-q") === t);
    });
  }
  setFragmentCount(t, e) {
    this.fragBtn.innerHTML = `${Rc(t)}<span class="bti-frag-count">${t}/${ln.length}</span>`, this.fragBtn.setAttribute("aria-label", `Iris fragments collected (${t} of ${ln.length})`), this.fragBtn.onclick = () => this.showFragmentLog(e);
    const n = [
      { id: "frag-origin", x: -3.4, z: -3.8 },
      { id: "frag-archive", x: -55.5, z: -34 },
      { id: "frag-waterfall", x: -24, z: -57.5 },
      { id: "frag-workshop", x: 54, z: -22.2 },
      { id: "frag-astronaut", x: 48.3, z: -1.4 }
    ];
    this.mapFragsGroup.innerHTML = n.filter((i) => !e.includes(i.id)).map((i) => `<circle cx="${i.x}" cy="${i.z}" r="2.0" fill="#FFE6A3" opacity="0.92"/>`).join("");
  }
  setTargetInteractable(t) {
    const e = !!(t && !this.modalOpen);
    this.reticle.classList.toggle("is-active", e), this.promptBtn.hidden = !e, this.promptBtn.classList.toggle("is-visible", e), e && t && (this.promptText.textContent = t.prompt);
  }
  showZoneBanner(t) {
    !t || t.id === this.lastZoneId || (this.lastZoneId = t.id, t.id === "sanctuary" && (this.toastEl.classList.remove("is-visible"), this.toastTimer !== null && window.clearTimeout(this.toastTimer)), this.zoneTitle.textContent = t.label, this.zoneSub.textContent = t.subtitle, this.zoneLabel.classList.add("is-visible"), this.zoneLabel.classList.remove("is-settled"), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.zoneTimer = window.setTimeout(() => {
      this.zoneLabel.classList.add("is-settled");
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
    const e = ln.map((n) => {
      const i = ks[n], r = t.includes(n);
      return `<div class="bti-list-item ${r ? "is-found" : ""}"><strong>${Ee(i.name)} ${r ? "— Collected" : ""}</strong><span>${r ? "Resonating inside the Unknown Gate." : Ee(i.clue)}</span></div>`;
    }).join("");
    this.openModal(`
      <div class="bti-modal__eyebrow">Iris Ring · ${t.length} of ${ln.length}</div>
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
      <ul class="bti-tags">${(t.tags || []).map((i) => `<li>${Ee(i)}</li>`).join("")}</ul>
      <div class="bti-note"><strong>${Ee(t.badge ?? "Concept Project")}:</strong> Interactive demonstration showcase from dakshit.xyz.</div>
      <div class="bti-btn-row">
        <a class="bti-btn bti-btn--primary" href="${Ee(t.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Website</a>
        <button type="button" class="bti-btn bti-btn--ghost" data-mclose>Return to Archive</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  showWorkshopModal(t) {
    const e = (t?.services ?? []).map((i) => `<div class="bti-list-item"><strong>${Ee(i.num)} · ${Ee(i.title)}</strong><span>${Ee(i.short)}</span></div>`).join(""), n = (t?.techStack ?? []).map((i) => `<li>${Ee(i.name)}</li>`).join("");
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
      <p style="font-size:12px;margin-top:12px;">Or message <a href="${Ee(n)}" target="_blank" rel="noopener noreferrer" style="color:#78DCE8">${Ee(i)}</a> on Instagram.</p>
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
    const e = ln.filter((n) => !t.includes(n));
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 05 · The Unknown</div>
      <h2>The Five-Socket Iris Seal</h2>
      <p>${t.length} of ${ln.length} segments burn dimly. Gather the remaining fragments to open the gate.</p>
      <div class="bti-list">
        ${e.map((n) => `<div class="bti-list-item"><strong>${Ee(ks[n].name)}</strong><span>${Ee(ks[n].clue)}</span></div>`).join("")}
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
function Qn(s, t, e) {
  const n = document.createElement("canvas");
  n.width = s, n.height = t;
  const i = n.getContext("2d");
  e(i, s, t);
  const r = new ke(n);
  return r.colorSpace = Pe, r.needsUpdate = !0, r;
}
function ei(s, t, e, n, i = 10) {
  const r = new rs(s, t, 1, i, !1), a = r.attributes.position, o = new T(), l = new T();
  for (let c = 0; c <= t; c++) {
    const h = c / t, u = e + (n - e) * Math.pow(h, 0.85) + (h < 0.14 ? (1 - h / 0.14) * e * 0.35 : 0);
    s.getPointAt(h, l);
    for (let d = 0; d <= i; d++) {
      const f = c * (i + 1) + d;
      o.fromBufferAttribute(a, f).sub(l).normalize().multiplyScalar(u).add(l), a.setXYZ(f, o.x, o.y, o.z);
    }
  }
  return r.computeVertexNormals(), r;
}
function Pc(s, t) {
  const e = new me(s, s * 0.85, 1.5, 48, 3);
  e.translate(0, -0.75, 0);
  const n = e.attributes.position;
  for (let i = 0; i < n.count; i++) {
    const r = n.getX(i), a = n.getY(i), o = n.getZ(i), l = Math.atan2(o, r), c = Math.hypot(r, o), h = Math.sin(l * 5 + t) * 0.068 + Math.cos(l * 9 - t * 1.4) * 0.036 + Math.sin(l * 13 + t * 0.7) * 0.016;
    if (c > 0.2 && (n.setX(i, r * (1 + h)), n.setZ(i, o * (1 + h))), a > -0.1) {
      const u = Math.min(1, c / s);
      n.setY(i, Math.cos(u * Math.PI * 0.5) * 0.35 + Math.sin(r * 0.2 + o * 0.16 + t) * 0.05 * u);
    }
  }
  return e.computeVertexNormals(), e;
}
function Dc(s, t, e) {
  const n = new kn(s * 0.88, t, 32, 8);
  n.rotateX(Math.PI), n.translate(0, -1.4 - t * 0.5, 0);
  const i = n.attributes.position;
  for (let r = 0; r < i.count; r++) {
    const a = i.getX(r), o = i.getY(r), l = i.getZ(r), c = Math.max(0, Math.min(1, (-o - 1.4) / t)), h = Math.atan2(l, a), u = (Math.sin(h * 4 + o * 0.3 + e) * 0.2 + Math.cos(h * 7 - o * 0.26 + e * 2.1) * 0.1 + Math.sin(h * 11 + e) * 0.04) * (1 - c * 0.58);
    i.setX(r, a * (1 + u)), i.setZ(r, l * (1 + u)), i.setY(r, o + Math.sin(c * Math.PI * 4 + e) * 0.42 * (1 - c));
  }
  return n.computeVertexNormals(), n;
}
function Lc(s, t, e) {
  const i = new me(s, s * 1.02, t, 128, 1, !0), r = i.attributes.position;
  for (let a = 0; a < r.count; a++) {
    const o = r.getY(a);
    if (o > 0) {
      const l = r.getX(a), c = r.getZ(a), h = Math.atan2(c, l), u = Math.sin(h * 5 + e) * 14 + Math.cos(h * 11 - e * 1.4) * 9 + Math.sin(h * 23 + e * 0.8) * 5.2 + Math.cos(h * 37 + e) * 2.6;
      r.setY(a, o + u);
    }
  }
  return i.computeVertexNormals(), i;
}
function to(s, t, e = 3) {
  const n = new xo(s, e), i = n.attributes.position;
  for (let r = 0; r < i.count; r++) {
    const a = i.getX(r), o = i.getY(r), l = i.getZ(r), c = 1 + Math.sin(a * 1.6 + t) * 0.13 + Math.cos(o * 2 - t) * 0.09 + Math.sin(l * 1.7 + t * 2) * 0.11;
    i.setXYZ(r, a * c, o * c * 0.82, l * c);
  }
  return n.computeVertexNormals(), n;
}
function V0(s, t) {
  const e = new we(), n = t(new Te({ color: "#4E6275", emissive: "#0E2428", emissiveIntensity: 0.35, roughness: 0.26, metalness: 0.86 })), i = t(new Te({ color: "#DCE9F2", emissive: "#162832", emissiveIntensity: 0.22, roughness: 0.16, metalness: 0.96 })), r = t(new Te({ color: "#1B2229", roughness: 0.86, metalness: 0.08 })), a = t(new Te({ color: "#5A3A28", roughness: 0.8 })), o = s(new be(0.42, 0.038, 12, 36)), l = s(new be(0.382, 0.016, 10, 36)), c = s(new me(0.04, 0.04, 0.1, 10));
  c.rotateX(Math.PI / 2), [-0.58, 0.58].forEach((I) => {
    const C = new we();
    C.position.set(I, 0.42, 0), C.add(new O(o, r)), C.add(new O(l, i)), C.add(new O(c, i));
    for (let R = 0; R < 8; R++) {
      const D = new O(s(new me(8e-3, 8e-3, 0.76, 5)), i);
      D.rotation.z = R / 8 * Math.PI, C.add(D);
    }
    e.add(C);
  });
  const h = (I, C, R = 0.025, D = n) => {
    e.add(new O(s(new rs(new th(I, C), 2, R, 8, !1)), D));
  }, u = new T(-0.58, 0.42, 0), d = new T(0.58, 0.42, 0), f = new T(-0.1, 0.34, 0), v = new T(-0.26, 0.94, 0), g = new T(0.38, 0.96, 0), m = new T(0.43, 0.82, 0);
  h(u, f, 0.02), h(u, v, 0.018), h(f, v, 0.026), h(f, m, 0.028), h(v, g, 0.024), h(m, g, 0.028), h(m, d, 0.02, i);
  const p = new T(0.41, 1.12, 0);
  h(g, p, 0.02, i);
  const w = new Sn([
    new T(0.35, 1.11, -0.26),
    new T(0.42, 1.13, -0.14),
    p,
    new T(0.42, 1.13, 0.14),
    new T(0.35, 1.11, 0.26)
  ]);
  e.add(new O(s(new rs(w, 14, 0.018, 8, !1)), i)), h(v, new T(-0.29, 1.06, 0), 0.018, i);
  const y = new O(s(new Xt(0.24, 0.048, 0.13)), a);
  y.position.set(-0.31, 1.07, 0), e.add(y);
  const x = new O(s(new We(0.056, 12, 10)), t(new Qt({ color: "#FFE6A3" })));
  return x.position.set(0.48, 0.99, 0), e.add(x), e;
}
function lh(s, t, e, n, i, r, a) {
  const o = new ro(r, a, i), l = new De(), c = new ct(), h = ["#194E3E", "#266D57", "#388570", "#63A896"];
  for (let u = 0; u < i; u++) {
    const d = Math.random() * Math.PI * 2, f = Math.pow(Math.random(), 0.65) * e, v = t + Math.cos(f / Math.max(0.1, e) * Math.PI * 0.5) * n + (Math.random() - 0.5) * 1.8;
    l.position.set(Math.cos(d) * f, v, Math.sin(d) * f), l.rotation.set((Math.random() - 0.5) * 1.15, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.75);
    const g = 0.85 + Math.random() * 0.95;
    l.scale.set(g * 1.15, g, g), l.updateMatrix(), o.setMatrixAt(u, l.matrix), c.set(h[u % h.length]), o.setColorAt(u, c);
  }
  return o.instanceMatrix.needsUpdate = !0, o.instanceColor && (o.instanceColor.needsUpdate = !0), s.add(o), o;
}
function H0(s, t, e, n, i, r, a) {
  const o = new we(), l = new Sn([
    new T(0, -0.35, 0),
    new T(Math.sin(t) * 0.44, s * 0.34, Math.cos(t) * 0.3),
    new T(-Math.cos(t) * 0.46, s * 0.68, Math.sin(t * 2) * 0.34),
    new T(Math.sin(t * 1.4) * 0.22, s * 0.9, -Math.cos(t) * 0.16)
  ]);
  o.add(new O(r(ei(l, 16, 0.46, 0.15, 10)), e));
  for (let c = 0; c < 5; c++) {
    const h = c / 5 * Math.PI * 2 + t, u = new Sn([
      new T(Math.cos(h) * 0.08, 1, Math.sin(h) * 0.08),
      new T(Math.cos(h) * 0.62, 0.28, Math.sin(h) * 0.62),
      new T(Math.cos(h) * 1.38, -0.18, Math.sin(h) * 1.38)
    ]);
    o.add(new O(r(ei(u, 8, 0.22, 0.04, 7)), e));
  }
  for (let c = 0; c < 4; c++) {
    const h = c / 4 * Math.PI * 2 + t * 1.3, u = new T(Math.cos(h) * (1.85 + c % 2 * 0.6), s * (0.82 + c % 2 * 0.08), Math.sin(h) * (1.85 + c % 2 * 0.5)), d = new Sn([
      new T(Math.sin(t) * 0.1, s * 0.62, Math.cos(t) * 0.08),
      u.clone().multiplyScalar(0.55).setY(s * 0.77),
      u
    ]);
    o.add(new O(r(ei(d, 8, 0.16, 0.03, 7)), e));
  }
  return lh(o, s * 0.85, 3.2, 1.8, a === "low" ? 18 : 30, n, i), o;
}
function W0(s, t, e, n, i = "./") {
  const r = new we(), a = [], o = [], l = [], c = [], h = [], u = [], d = [], f = [], v = (_) => (u.push(_), _), g = (_) => (d.push(_), _), m = (_) => (f.push(_), _), p = v0(), w = M0(), y = _0(), x = x0(), I = y0(), C = S0();
  [p, w, y, x, I, C].forEach((_) => {
    v(_.map), v(_.normalMap), v(_.roughnessMap);
  });
  const R = v(w0()), D = v(E0()), b = v(Gr("#E4F5FF", "rgba(120,220,232,0)")), S = v(Gr("#FFE6A3", "rgba(255,230,163,0)")), L = v(Gr("#78DCE8", "rgba(120,220,232,0)")), W = v(Gr("#3DE0A8", "rgba(61,224,168,0)")), H = v(
    Qn(128, 128, (_, P, F) => {
      const V = _.createRadialGradient(P / 2, F / 2, 4, P / 2, F / 2, P / 2);
      V.addColorStop(0, "rgba(2, 5, 8, 0.72)"), V.addColorStop(0.55, "rgba(2, 5, 8, 0.34)"), V.addColorStop(1, "rgba(2, 5, 8, 0)"), _.fillStyle = V, _.fillRect(0, 0, P, F);
    })
  ), K = new T(0.32, 0.34, -0.88).normalize(), nt = m(A0(K)), Z = m(C0()), ot = m(F0(K)), Y = m(I0()), ht = m(U0()), _t = m(N0()), Dt = m(L0()), Kt = m(P0()), he = m(D0()), j = m(R0()), st = m(new Te({
    color: "#D2DCE4",
    map: w.map,
    normalMap: w.normalMap,
    normalScale: new at(0.75, 0.75),
    roughnessMap: w.roughnessMap,
    roughness: 0.78,
    metalness: 0.04,
    flatShading: !1
  })), Ct = m(new Te({
    color: "#95B5A9",
    map: I.map,
    normalMap: I.normalMap,
    normalScale: new at(0.28, 0.28),
    roughnessMap: I.roughnessMap,
    roughness: 0.98,
    metalness: 0
  })), mt = m(new Te({
    color: "#CBD4DF",
    map: C.map,
    normalMap: C.normalMap,
    normalScale: new at(0.55, 0.55),
    roughnessMap: C.roughnessMap,
    roughness: 0.95,
    metalness: 0
  })), It = m(new Te({
    color: "#B5B0A4",
    emissive: "#10241E",
    emissiveIntensity: 0.22,
    map: p.map,
    normalMap: p.normalMap,
    normalScale: new at(0.85, 0.85),
    roughnessMap: p.roughnessMap,
    roughness: 0.94,
    metalness: 0.02
  })), Gt = g(new Ie(3.4, 3)), Zt = m(new Te({
    map: R,
    alphaTest: 0.28,
    side: 2,
    emissive: "#143D30",
    emissiveIntensity: 0.42,
    roughness: 0.88,
    metalness: 0
  })), ge = m(new Te({
    color: "#CBD6DF",
    map: x.map,
    normalMap: x.normalMap,
    normalScale: new at(0.24, 0.24),
    roughnessMap: x.roughnessMap,
    roughness: 0.92,
    metalness: 0.04
  })), qt = m(new Te({
    color: "#CCD6DF",
    map: y.map,
    normalMap: y.normalMap,
    normalScale: new at(0.42, 0.42),
    roughnessMap: y.roughnessMap,
    roughness: 0.88,
    metalness: 0.05
  })), Yt = m(new Te({ color: "#293542", roughness: 0.32, metalness: 0.86 })), z = m(new Te({ color: "#3E3228", roughness: 0.9, metalness: 0.04 })), ie = m(new Te({
    color: "#EBD395",
    emissive: "#62502A",
    emissiveIntensity: 0.28,
    roughness: 0.26,
    metalness: 0.92
  })), Ht = m(new Te({ color: "#78DCE8", emissive: "#78DCE8", emissiveIntensity: 1.05, roughness: 0.22 })), Bt = (_, P, F, V, tt = V, At = 0.65) => {
    const Mt = new O(
      g(new Ie(V * 2, tt * 2)),
      m(new Qt({ map: H, transparent: !0, opacity: At, depthWrite: !1 }))
    );
    Mt.rotation.x = -Math.PI / 2, Mt.position.set(_, P + 0.04, F), r.add(Mt);
  };
  r.add(new n0("#8DC7E2", "#1B4638", 1.18));
  const Et = new wc("#D2EEFF", 1.95);
  Et.position.set(42, 68, -110), t === "high" && (Et.castShadow = !0, Et.shadow.mapSize.set(2048, 2048), Et.shadow.camera.near = 20, Et.shadow.camera.far = 260, Et.shadow.camera.left = -80, Et.shadow.camera.right = 80, Et.shadow.camera.top = 80, Et.shadow.camera.bottom = -80, Et.shadow.bias = -5e-4, Et.shadow.normalBias = 0.04), r.add(Et);
  const ve = new wc("#84C2D4", 0.56);
  ve.position.set(-28, 32, 80), r.add(ve), r.add(new O(g(new We(360, 48, 32)), nt));
  const Lt = new O(g(new We(36, 48, 36)), Z);
  Lt.position.copy(K.clone().multiplyScalar(252)).add(new T(-4, 28, 0)), Lt.renderOrder = -2, r.add(Lt);
  const A = new Qi(
    m(new xi({ map: b, color: "#78DCE8", transparent: !0, opacity: 0.16, depthWrite: !1, fog: !1, blending: 2 }))
  );
  A.position.copy(Lt.position), A.scale.set(164, 164, 1), r.add(A);
  const M = t === "low" ? 1100 : t === "medium" ? 1850 : 2800, G = new Float32Array(M * 3), J = new Float32Array(M * 3), it = new Float32Array(M * 3), Q = [new ct("#E4F5FF"), new ct("#FFE6A3"), new ct("#78DCE8"), new ct("#3DE0A8")];
  for (let _ = 0; _ < M; _++) {
    const P = Math.random() * Math.PI * 2, F = Math.acos(Math.random() * 0.88 + 0.08), V = 235 + Math.random() * 92, tt = V * Math.sin(F) * Math.cos(P), At = V * Math.cos(F) + 12, Mt = V * Math.sin(F) * Math.sin(P);
    G[_ * 3] = J[_ * 3] = tt, G[_ * 3 + 1] = J[_ * 3 + 1] = At, G[_ * 3 + 2] = J[_ * 3 + 2] = Mt;
    const Nt = Q[_ % Q.length];
    it[_ * 3] = Nt.r, it[_ * 3 + 1] = Nt.g, it[_ * 3 + 2] = Nt.b;
  }
  const Tt = g(new Ce());
  Tt.setAttribute("position", new Le(G, 3)), Tt.setAttribute("color", new Le(it, 3));
  const pt = new Fs(
    Tt,
    m(new Bs({ size: 1.4, map: b, vertexColors: !0, transparent: !0, opacity: 0.92, depthWrite: !1, fog: !1, blending: 2 }))
  );
  r.add(pt);
  const xt = new we();
  xt.position.set(18, 88, -68), xt.rotation.x = 0.72;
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
  ], lt = m(new jc({ color: "#78DCE8", transparent: !0, opacity: 0.25, fog: !1 }));
  xt.add(new km(g(new Ce().setFromPoints(te)), lt)), xt.add(new Fs(g(new Ce().setFromPoints(te)), m(new Bs({ size: 1.9, map: L, color: "#E4F5FF", transparent: !0, opacity: 0.85, depthWrite: !1, fog: !1, blending: 2 })))), r.add(xt);
  const yt = [];
  for (let _ = 0; _ < 3; _++) {
    const P = new O(
      g(new me(0.02, 0.2, 16, 6)),
      m(new Qt({ color: _ === 1 ? "#FFE6A3" : "#E4F5FF", transparent: !0, opacity: 0, depthWrite: !1, fog: !1, blending: 2 }))
    );
    P.rotation.z = Math.PI * 0.36, r.add(P), yt.push({ mesh: P, vel: new T(-44, -14, -10), timer: -1, delay: 4.5 + _ * 6.5 });
  }
  const Ut = new T(0, 32, -212), Ft = new we();
  Ft.position.copy(Ut);
  const St = m(new Qt({ color: "#C2E4F0", transparent: !0, opacity: 0, fog: !0, depthWrite: !1 }));
  Ft.add(new O(g(new We(32, 48, 32)), St));
  const ee = v(
    Qn(512, 512, (_, P, F) => {
      const V = P / 2, tt = F / 2, At = _.createRadialGradient(V, tt, 18, V, tt, 248);
      At.addColorStop(0, "rgba(3,6,9,0.96)"), At.addColorStop(0.24, "rgba(5,20,16,0.9)"), At.addColorStop(0.42, "rgba(42,188,142,0.72)"), At.addColorStop(0.68, "rgba(18,75,58,0.42)"), At.addColorStop(0.9, "rgba(8,25,38,0.1)"), At.addColorStop(1, "rgba(3,6,9,0)"), _.fillStyle = At, _.fillRect(0, 0, P, F);
    })
  ), Wt = m(new Qt({ map: ee, transparent: !0, opacity: 0, fog: !0, depthWrite: !1 })), de = new O(g(new dn(21, 96)), Wt);
  de.position.z = 31.2, Ft.add(de), Ft.visible = !1, r.add(Ft);
  const U = new O(g(new Ie(760, 760, 72, 72)), ot);
  U.rotation.x = -Math.PI / 2, U.position.y = -24, r.add(U);
  const ut = new O(g(Lc(265, 58, 2.3)), m(new Qt({ color: "#091826", side: 1, transparent: !0, opacity: 0.85 })));
  ut.position.y = -6;
  const $ = new O(g(Lc(225, 38, 7.1)), m(new Qt({ color: "#0D262D", side: 1, transparent: !0, opacity: 0.65 })));
  $.position.y = -12, r.add(ut, $), [
    { x: -112, y: 18, z: -148, s: 1.45 },
    { x: 118, y: 22, z: -158, s: 1.25 }
  ].forEach((_, P) => {
    const F = new we();
    F.position.set(_.x, _.y, _.z), F.add(new O(g(Pc(14 * _.s, P + 12)), Ct)), F.add(new O(g(Dc(14 * _.s, 28 * _.s, P + 19)), st));
    const V = new O(g(new Ie(3.6 * _.s, 42)), _t);
    V.position.set(0, -21, 11.5 * _.s), V.lookAt(0, -21, 0), F.add(V), r.add(F);
  });
  const et = v(
    Qn(256, 256, (_, P, F) => {
      const V = _.createRadialGradient(P / 2, F / 2, 16, P / 2, F / 2, P / 2);
      V.addColorStop(0, "rgba(136,184,204,0.28)"), V.addColorStop(0.5, "rgba(24,54,68,0.18)"), V.addColorStop(1, "rgba(4,9,18,0)"), _.fillStyle = V, _.fillRect(0, 0, P, F);
    })
  ), gt = [], vt = t === "low" ? 28 : t === "medium" ? 50 : 72;
  for (let _ = 0; _ < vt; _++) {
    const P = new Qi(m(new xi({ map: et, color: _ % 3 === 0 ? "#78DCE8" : "#A9CADB", transparent: !0, opacity: 0.22 + Math.random() * 0.14, depthWrite: !1 }))), F = (Math.random() - 0.5) * 260, V = 36 + Math.random() * 44;
    P.position.set(F, -11.5 - Math.random() * 10, -30 + (Math.random() - 0.5) * 260), P.scale.set(V * 1.45, V * 0.48, 1), r.add(P), gt.push({ sprite: P, baseX: F, speed: 0.4 + Math.random() * 0.8, phase: Math.random() * 6.28 });
  }
  const Ot = new we();
  Ot.position.set(-72, -16.5, -88), Ot.rotation.set(-0.22, 0.55, 0.08);
  const Se = m(new Te({ color: "#1F3142", roughness: 0.94, metalness: 0.02 })), Ue = new O(g(new We(11, 24, 18)), Se);
  Ue.scale.set(1, 0.65, 1.35);
  const se = new O(g(new kn(2.6, 8, 8)), Se);
  se.position.set(0, 6.2, 1.5), se.rotation.x = 0.2;
  const tn = new O(g(new Xt(11, 2.2, 2.8)), Se);
  tn.position.set(0, 4.8, -3.5);
  const sn = new O(g(new We(17, 18, 14)), Se);
  sn.scale.set(1.5, 0.45, 0.95), sn.position.set(0, -3.5, -18), Ot.add(Ue, se, tn, sn), r.add(Ot);
  const rn = (_, P, F, V = Ct) => {
    a.push(_);
    const tt = new we();
    tt.position.set(_.x, _.y, _.z);
    const At = new O(g(Pc(_.radius, F)), V);
    At.receiveShadow = t === "high", tt.add(At), tt.add(new O(g(Dc(_.radius, P, F)), st));
    const Mt = Math.max(4, Math.min(8, Math.floor(_.radius * 0.4)));
    for (let Vt = 0; Vt < Mt; Vt++) {
      const k = Vt / Mt * Math.PI * 2 + F * 1.3, Jt = _.radius * (0.62 + Math.random() * 0.24), pe = 2.6 + Math.random() * 4.8, $e = new Sn([
        new T(Math.cos(k) * Jt, -1.1, Math.sin(k) * Jt),
        new T(Math.cos(k) * (Jt * 0.92), -1.1 - pe * 0.5, Math.sin(k) * (Jt * 0.92)),
        new T(Math.cos(k + 0.08) * (Jt * 0.85), -1.1 - pe, Math.sin(k + 0.08) * (Jt * 0.85))
      ]);
      tt.add(new O(g(ei($e, 6, 0.09, 0.025, 5)), It));
    }
    r.add(tt);
    const Nt = new T(_.x, 0, _.z);
    return Nt.lengthSq() > 0.1 && Nt.normalize(), o.push({ group: tt, base: new T(_.x, _.y, _.z), dir: Nt }), tt;
  }, si = (_, P, F, V, tt, At, Mt, Nt = 3.2, Vt = !0, k = "#2A3B48") => {
    const Jt = tt - P, pe = Mt - V, $e = Math.hypot(Jt, pe), bn = (P + tt) * 0.5, _n = (V + Mt) * 0.5, ci = (F + At) * 0.5, Ui = Math.atan2(-Jt, -pe), He = { id: _, cx: bn, cz: _n, halfW: Nt * 0.5, halfL: $e * 0.5, yaw: Ui, yStart: F, yEnd: At, active: Vt };
    l.push(He);
    const Ss = m(new Te({ color: k, map: x.map, emissive: "#14333C", emissiveIntensity: 0.24, roughness: 0.8, metalness: 0.12, transparent: !Vt, opacity: Vt ? 1 : 0 })), Tn = new O(g(new Xt(Nt, 0.42, $e + 0.35)), Ss);
    Tn.position.set(bn, ci - 0.21, _n), Tn.rotation.order = "YXZ", Tn.rotation.y = Ui, Tn.rotation.x = Math.atan2(At - F, $e);
    const gl = new O(g(new Xt(Nt + 0.05, 0.04, $e * 0.86)), m(new Qt({ color: "#78DCE8", transparent: !0, opacity: Vt ? 0.38 : 0.06 })));
    return gl.position.y = 0.22, Tn.add(gl), r.add(Tn), { mesh: Tn, slab: He };
  }, je = (_, P, F, V, tt, At, Mt, Nt, Vt = 3.2) => {
    for (let k = 0; k < Nt; k++) {
      const Jt = k / Nt, pe = (k + 0.86) / Nt;
      si(`${_}-${k}`, P + (tt - P) * Jt, F + (At - F) * Jt, V + (Mt - V) * Jt, P + (tt - P) * pe, F + (At - F) * pe, V + (Mt - V) * pe, Vt);
    }
  }, Ei = (_, P, F, V = !1) => {
    const tt = V ? "#FFE6A3" : "#A9F0E2", At = new O(g(new me(0.032, 0.052, 0.78, 8)), Yt);
    At.position.set(_, P + 0.39, F);
    const Mt = new O(g(new kn(0.18, 0.14, 6)), Yt);
    Mt.position.set(_, P + 0.98, F);
    const Nt = new O(g(new We(0.088, 12, 10)), m(new Qt({ color: tt })));
    Nt.position.set(_, P + 0.82, F);
    const Vt = new Qi(m(new xi({ map: V ? S : W, transparent: !0, opacity: 0.56, depthWrite: !1, blending: 2 })));
    Vt.position.set(_, P + 0.82, F), Vt.scale.set(0.8, 0.8, 1);
    const k = new O(g(new dn(1.4, 24)), m(new Qt({ map: V ? S : W, transparent: !0, opacity: 0.24, depthWrite: !1, blending: 2 })));
    k.rotation.x = -Math.PI / 2, k.position.set(_, P + 0.05, F), Bt(_, P, F, 0.38, 0.38, 0.58), r.add(At, Mt, Nt, Vt, k);
  }, Xs = (_, P, F = 1) => {
    const V = new we(), tt = _ === "frag-workshop" ? new _o(0.42 * F, 0) : _ === "frag-waterfall" ? new kn(0.32 * F, 0.92 * F, 6) : _ === "frag-archive" ? new ti(0.4 * F, 0) : new ti(0.46 * F, 1), At = new O(
      g(tt),
      m(new kr({ color: "#E4F5FF", emissive: P, emissiveIntensity: 0.45, roughness: 0.08, metalness: 0.25, clearcoat: 1, transparent: !0, opacity: 0.88 }))
    );
    At.scale.set(_ === "frag-origin" ? 0.85 : 0.72, _ === "frag-waterfall" ? 1.08 : 1.38, 0.72);
    const Mt = new O(g(new ti(0.18 * F, 0)), m(new Qt({ color: P }))), Nt = _ === "frag-waterfall" ? Ht : ie, Vt = new O(g(new be(0.76 * F, 0.022 * F, 10, 48)), Nt), k = new O(g(new be(0.95 * F, 0.015 * F, 10, 48)), _ === "frag-workshop" ? ie : Ht);
    if (k.rotation.x = _ === "frag-astronaut" ? Math.PI * 0.25 : Math.PI * 0.44, _ === "frag-workshop") {
      const pe = new O(g(new be(0.68 * F, 0.04 * F, 6, 12)), ie);
      Vt.add(pe);
    }
    const Jt = new Qi(m(new xi({ map: _ === "frag-workshop" ? S : _ === "frag-origin" ? W : L, transparent: !0, opacity: 0.42, depthWrite: !1, blending: 2 })));
    return Jt.scale.set(2.2 * F, 2.2 * F, 1), V.add(At, Mt, Vt, k, Jt), { group: V, ringA: Vt, ringB: k };
  };
  rn({ id: "origin", label: "The Origin", subtitle: "Identity & Ancient Tree", x: 0, y: 0, z: 0, radius: 22, color: "#3DE0A8" }, 18, 1.1);
  const us = [];
  for (let _ = 0; _ < 8; _++) {
    const P = 15 - _ * 1.92, F = Math.sin(_ * 0.58) * 0.48;
    us.push({ x: F, z: P });
    const V = new O(g(new me(0.82 + _ % 2 * 0.14, 0.96 + _ % 2 * 0.14, 0.14, 14)), ge);
    V.scale.set(1.06 + _ % 3 * 0.06, 1, 0.86 + (_ + 1) % 3 * 0.07), V.rotation.y = _ * 1.1 % Math.PI, V.position.set(F, 0.34, P), V.receiveShadow = t === "high", r.add(V), Bt(F, 0.27, P, 1.05, 0.92, 0.48), (_ === 1 || _ === 4 || _ === 6) && Ei(F + (_ === 4 ? -2.45 : 2.45), 0.28, P, _ === 4);
  }
  [
    { x: -6.2, z: 12, h: 7.4, s: 1.2 },
    { x: 6.2, z: 11.2, h: 7.8, s: 2.5 },
    { x: -8.6, z: 6.4, h: 8.2, s: 3.1 },
    { x: 8.4, z: 5.8, h: 8, s: 4.4 },
    { x: -13.2, z: 10.6, h: 6.5, s: 5 },
    { x: 13.8, z: 8.4, h: 6.8, s: 6.2 }
  ].forEach((_) => {
    const P = H0(_.h, _.s, It, Gt, Zt, g, t);
    P.position.set(_.x, 0.24, _.z), Bt(_.x, 0.28, _.z, 2.2, 2.2, 0.56), r.add(P);
  });
  const Vn = V0(g, m);
  Vn.position.set(-3.15, 0.3, 11.4), Vn.rotation.set(0.14, 0.54, -0.04), r.add(Vn), Bt(-3.15, 0.28, 11.4, 1.15, 0.55, 0.72);
  const ds = new An("#FFE6A3", 2.4, 9, 1.5);
  ds.position.set(-2.3, 1.65, 12.1), r.add(ds);
  const ri = new An("#78DCE8", 1.2, 7, 1.5);
  ri.position.set(-4.2, 1.4, 10.4), r.add(ri);
  const qs = v(
    Qn(512, 200, (_, P, F) => {
      _.clearRect(0, 0, P, F);
      const V = _.createLinearGradient(0, 0, 0, F);
      V.addColorStop(0, "rgba(10, 22, 28, 0.92)"), V.addColorStop(1, "rgba(5, 14, 18, 0.96)"), _.fillStyle = V, _.beginPath(), _.roundRect(10, 10, P - 20, F - 20, 10), _.fill(), _.strokeStyle = "rgba(120, 220, 232, 0.42)", _.lineWidth = 2, _.strokeRect(10, 10, P - 20, F - 20), _.strokeStyle = "rgba(255, 230, 163, 0.24)", _.lineWidth = 1, _.strokeRect(18, 18, P - 36, F - 36), _.fillStyle = "#E4F5FF", _.font = '500 22px "Space Grotesk", sans-serif', _.textAlign = "center", _.fillText("WELCOME TO THE WORLD", P / 2, 86), _.fillStyle = "#FFE6A3", _.font = '500 23px "Space Grotesk", sans-serif', _.fillText("BEHIND MY EYES", P / 2, 128);
    })
  ), ai = new we();
  ai.position.set(2.85, 0.3, 10.9), ai.rotation.y = -0.34;
  const Ys = new O(g(new Xt(2.3, 0.9, 0.08)), Yt);
  Ys.position.y = 1.48;
  const $s = new O(g(new Ie(2.22, 0.84)), m(new Qt({ map: qs, transparent: !0 })));
  $s.position.set(0, 1.48, 0.05);
  const fs = new O(g(new me(0.036, 0.045, 1.45, 8)), Yt);
  fs.position.set(-0.92, 0.72, 0);
  const E = fs.clone();
  E.position.x = 0.92, ai.add(Ys, $s, fs, E), Bt(2.85, 0.28, 10.9, 1.25, 0.55, 0.55), r.add(ai);
  const N = new we();
  N.position.set(0, 0.22, -2.5);
  const X = new Sn([
    new T(0, -0.55, 0),
    new T(0.38, 2.8, 0.24),
    new T(-0.28, 6.6, -0.18),
    new T(0.16, 9.4, 0.08)
  ]), q = new O(g(ei(X, 24, 1.85, 0.72, 16)), It);
  q.castShadow = t === "high", N.add(q), Bt(0, 0.14, -2.5, 5.2, 5.2, 0.68), c.push({ x: 0, z: -2.5, radius: 1.85, minY: 0, maxY: 13 });
  for (let _ = 0; _ < 7; _++) {
    const P = _ / 7 * Math.PI * 2, F = new Sn([
      new T(Math.cos(P) * 0.55, 1.85, Math.sin(P) * 0.55),
      new T(Math.cos(P) * 2.8, 0.52, Math.sin(P) * 2.8),
      new T(Math.cos(P) * 5.2, -0.32, Math.sin(P) * 5.2)
    ]);
    N.add(new O(g(ei(F, 12, 0.56, 0.09, 9)), It));
    const V = new Sn([
      new T(Math.cos(P) * 0.22, 6.8, Math.sin(P) * 0.22),
      new T(Math.cos(P) * 2.6, 8.9 + _ % 2 * 0.8, Math.sin(P) * 2.6),
      new T(Math.cos(P) * 4.8, 10.6 + _ % 3 * 0.5, Math.sin(P) * 4.8)
    ]);
    N.add(new O(g(ei(V, 12, 0.44, 0.08, 8)), It));
  }
  lh(N, 9.2, 8.8, 4.4, t === "low" ? 75 : t === "medium" ? 120 : 175, Gt, Zt);
  for (let _ = 0; _ < 3; _++) {
    const P = new O(g(new Ie(5.5 + _ * 2, 24)), Kt);
    P.position.set(-4 + _ * 4.2, 8.5, -1.5 + _ * 1.4), P.rotation.set(0.18, 0.35 - _ * 0.25, -0.34), N.add(P);
  }
  const B = t === "low" ? 120 : t === "medium" ? 240 : 380, rt = new Float32Array(B * 3), dt = new Float32Array(B * 3), Rt = [new ct("#FFE6A3"), new ct("#3DE0A8"), new ct("#E4F5FF")];
  for (let _ = 0; _ < B; _++) {
    const P = Math.random() * Math.PI * 2, F = 1.6 + Math.random() * 8.4;
    rt[_ * 3] = Math.cos(P) * F, rt[_ * 3 + 1] = 4.6 + Math.random() * 8.6, rt[_ * 3 + 2] = Math.sin(P) * F;
    const V = Rt[_ % 3];
    dt[_ * 3] = V.r, dt[_ * 3 + 1] = V.g, dt[_ * 3 + 2] = V.b;
  }
  const bt = g(new Ce());
  bt.setAttribute("position", new Le(rt, 3)), bt.setAttribute("color", new Le(dt, 3));
  const zt = new Fs(bt, m(new Bs({ size: 0.24, map: S, vertexColors: !0, transparent: !0, opacity: 0.85, depthWrite: !1, blending: 2 })));
  N.add(zt);
  const kt = new An("#3DE0A8", 2.9, 30, 1.4);
  kt.position.set(0, 6.2, 2.2), N.add(kt), r.add(N), h.push({ id: "origin-tree", label: "The Ancient Tree", prompt: "Commune with The Origin", x: 0, y: 1.8, z: 1.5, radius: 6.2, type: "origin-tree", active: !0 });
  const wt = new we();
  wt.position.set(-10.4, 2.6, -1.6), wt.rotation.y = 0.85, wt.add(new O(g(new be(2.15, 0.16, 14, 56)), Yt)), wt.add(new O(g(new be(2.02, 0.045, 10, 56)), ie)), wt.add(new O(g(new dn(1.98, 56)), j)), Bt(-10.4, 0.28, -1.6, 2, 1, 0.52), r.add(wt), h.push({ id: "alt-mirror", label: "The Memory Window", prompt: "Peer into the other dusk", x: -10.4, y: 1.8, z: -1.6, radius: 4.6, type: "mirror", active: !0 }), rn({ id: "archive", label: "The Archive", subtitle: "Projects & Portals", x: -42, y: 3.5, z: -24, radius: 16.5, color: "#78DCE8" }, 15, 2.4), je("br-origin-archive", -19.2, 0.25, -8.8, -28.5, 3.7, -18.5, 4, 3.6);
  const ne = s?.projects ?? [], _e = new e0(), xe = [];
  ne.forEach((_, P) => {
    const F = Math.max(ne.length - 1, 1), V = Math.PI * 0.24 + P / F * Math.PI * 0.52, tt = -42 - Math.cos(V) * 8.6, At = -24 - Math.sin(V) * 8.2;
    xe.push({ x: tt, z: At });
    const Mt = 5.65 + P % 2 * 0.25, Nt = new we();
    Nt.position.set(tt, Mt, At), Nt.lookAt(-38, Mt, -18);
    const Vt = _.accent || "#78DCE8";
    Nt.add(new O(g(new Xt(5.12, 3.2, 0.16)), Yt)), Nt.add(new O(g(new Xt(5, 3.08, 0.18)), m(new Qt({ color: Vt, transparent: !0, opacity: 0.45 }))));
    const k = m(new Qt({ color: "#101829" })), Jt = _.desktopWebp || _.desktopFallback;
    Jt && _e.load(Jt.startsWith("http") ? Jt : `${i}${Jt}`, (He) => {
      He.colorSpace = Pe, He.anisotropy = 4, k.map = He, k.color.set("#FFFFFF"), k.needsUpdate = !0, u.push(He);
    }, void 0, () => {
    });
    const pe = new O(g(new Ie(4.86, 2.94)), k);
    pe.position.z = 0.1, Nt.add(pe);
    const $e = v(Qn(512, 80, (He, Ss, Tn) => {
      He.fillStyle = "rgba(8,18,26,0.94)", He.fillRect(0, 0, Ss, Tn), He.strokeStyle = Vt, He.lineWidth = 3, He.strokeRect(2, 2, Ss - 4, Tn - 4), He.fillStyle = "#E4F5FF", He.font = '600 28px "Space Grotesk", sans-serif', He.textAlign = "center", He.fillText(_.title, Ss / 2, 50);
    })), bn = new O(g(new Ie(3.3, 0.54)), m(new Qt({ map: $e })));
    bn.position.set(0, -2.08, 0.1), Nt.add(bn);
    const _n = new O(g(new me(0.26, 0.58, 1.5, 14)), qt);
    _n.position.set(0, -2.4, -0.2), Nt.add(_n);
    const ci = new O(g(new Xt(2.1, 0.14, 0.18)), Yt);
    ci.position.set(0, -1.66, -0.14), Nt.add(ci), r.add(Nt), Bt(tt, 3.85, At, 2.2, 1.2, 0.6);
    const Ui = new O(g(new dn(3.2, 24)), m(new Qt({ map: b, color: Vt, transparent: !0, opacity: 0.2, depthWrite: !1, blending: 2 })));
    Ui.rotation.x = -Math.PI / 2, Ui.position.set(tt, 3.9, At), r.add(Ui), h.push({ id: `proj-${_.id}`, label: _.title, prompt: `Inspect ${_.title}`, x: tt, y: 4.5, z: At, radius: 4.8, type: "project", payload: { project: _ }, active: !0 });
  }), rn({ id: "archive-spire", label: "Archive Spire", subtitle: "High Pedestal", x: -55.5, y: 7.4, z: -34, radius: 3.4, color: "#FFE6A3" }, 9, 4.1), je("br-archive-spire", -49.5, 3.8, -29.5, -53.8, 7.5, -32.8, 3, 2.4), rn({ id: "workshop", label: "The Workshop", subtitle: "Creative Laboratory", x: 40, y: 2.5, z: -22, radius: 16, color: "#3DE0A8" }, 15, 3.7), je("br-origin-workshop", 19.2, 0.25, -8.8, 27.5, 2.7, -17.5, 4, 3.6), [-4.5, 0, 4.5].forEach((_, P) => {
    const F = v(b0(P)), V = new O(g(new Xt(3.85, 2.4, 0.1)), Yt);
    V.position.set(40 + _, 5.2 + (P === 1 ? 0.25 : 0), -25.6 + Math.abs(_) * 0.25), V.rotation.y = -_ * 0.09;
    const tt = new O(g(new Ie(3.68, 2.24)), m(new Qt({ map: F })));
    tt.position.z = 0.06, V.add(tt), r.add(V);
  });
  const Ge = new O(g(new Xt(6.4, 0.18, 2.6)), m(new kr({ color: "#1B3440", roughness: 0.18, metalness: 0.55, transparent: !0, opacity: 0.85 })));
  Ge.position.set(40, 3.7, -21.8), r.add(Ge);
  const re = new O(g(new me(0.28, 0.72, 1.05, 16)), Yt);
  re.position.set(40, 3.12, -21.8), r.add(re), Bt(40, 2.86, -21.8, 2.8, 1.4, 0.62);
  const Pt = v(Qn(512, 192, (_, P, F) => {
    _.fillStyle = "#0D1724", _.fillRect(0, 0, P, F);
    for (let V = 0; V < 5; V++) for (let tt = 0; tt < 14; tt++)
      _.fillStyle = (V + tt) % 7 === 0 ? "#3DE0A8" : (V + tt) % 5 === 0 ? "#FFE6A3" : "#263848", _.fillRect(20 + tt * 34, 22 + V * 30, 26, 22);
  })), hn = new O(g(new Xt(4.6, 0.12, 1.75)), m(new Te({ map: Pt, emissive: "#183C42", emissiveMap: Pt, emissiveIntensity: 0.55, roughness: 0.42 })));
  hn.position.set(40, 3.85, -21.8), r.add(hn);
  const ae = (s?.techStack ?? [
    { id: "react", name: "React", role: "UI" },
    { id: "ts", name: "TS", role: "Types" },
    { id: "css", name: "CSS3", role: "Motion" },
    { id: "js", name: "JS", role: "Core" },
    { id: "vite", name: "Vite", role: "Build" },
    { id: "git", name: "Git", role: "Ship" }
  ]).slice(0, 6);
  ae.forEach((_, P) => {
    const F = (P - (ae.length - 1) * 0.5) * 2.25, V = v(Qn(220, 72, (Vt, k, Jt) => {
      Vt.fillStyle = "rgba(8, 20, 30, 0.88)", Vt.beginPath(), Vt.roundRect(4, 4, k - 8, Jt - 8, 12), Vt.fill(), Vt.strokeStyle = P % 2 ? "rgba(255,230,163,0.55)" : "rgba(61,224,168,0.55)", Vt.lineWidth = 2.5, Vt.stroke(), Vt.fillStyle = "#E4F5FF", Vt.font = '600 24px "Space Grotesk", sans-serif', Vt.textAlign = "center", Vt.fillText(_.name, k / 2, 44);
    })), tt = 7.25 + P % 2 * 0.45, At = -26.8 - Math.abs(F) * 0.08, Mt = new O(g(new Ie(1.82, 0.6)), m(new Qt({ map: V, transparent: !0, side: 2 })));
    Mt.position.set(40 + F, tt, At), r.add(Mt);
    const Nt = new O(
      g(new me(0.015, 0.055, tt - 3.9, 6)),
      m(new Qt({ color: P % 2 ? "#FFE6A3" : "#3DE0A8", transparent: !0, opacity: 0.16, depthWrite: !1 }))
    );
    Nt.position.set(40 + F, 3.9 + (tt - 3.9) * 0.5, At), r.add(Nt);
  }), h.push({ id: "workshop-console", label: "The Workshop", prompt: "Explore Skills & Services", x: 40, y: 3.4, z: -21.8, radius: 5.5, type: "workshop", active: !0 });
  const Ae = new we();
  Ae.position.set(56.5, 6.8, -26.5), Ae.rotation.y = -0.9;
  const Hn = v(Qn(512, 512, (_, P, F) => {
    const V = P / 2, tt = F / 2, At = _.createRadialGradient(V, tt, 40, V, tt, 244);
    At.addColorStop(0, "#0C1826"), At.addColorStop(1, "#060D16"), _.fillStyle = At, _.beginPath(), _.arc(V, tt, 242, 0, Math.PI * 2), _.fill(), _.strokeStyle = "rgba(235,211,149,0.52)", _.lineWidth = 3, _.beginPath(), _.arc(V, tt, 212, 0, Math.PI * 2), _.stroke(), _.beginPath(), _.arc(V, tt, 148, 0, Math.PI * 2), _.stroke();
    for (let Mt = 0; Mt < 60; Mt++) {
      const Nt = Mt / 60 * Math.PI * 2, Vt = Mt % 5 === 0 ? 196 : 204;
      _.strokeStyle = Mt % 5 === 0 ? "#FFE6A3" : "rgba(228,245,255,0.45)", _.lineWidth = Mt % 5 === 0 ? 3.5 : 1.5, _.beginPath(), _.moveTo(V + Math.cos(Nt) * Vt, tt + Math.sin(Nt) * Vt), _.lineTo(V + Math.cos(Nt) * 212, tt + Math.sin(Nt) * 212), _.stroke();
    }
    _.fillStyle = "#E4F5FF", _.font = "700 30px Georgia, serif", _.textAlign = "center", _.textBaseline = "middle", ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"].forEach((Mt, Nt) => {
      const Vt = Nt / 12 * Math.PI * 2 - Math.PI / 2;
      _.fillText(Mt, V + Math.cos(Vt) * 173, tt + Math.sin(Vt) * 173);
    });
  }));
  Ae.add(new O(g(new dn(2.38, 48)), m(new Qt({ map: Hn, side: 2 })))), Ae.add(new O(g(new be(2.44, 0.14, 14, 56)), ie)), Ae.add(new O(g(new be(2.6, 0.06, 10, 56)), Yt));
  const qe = new O(g(new be(2.92, 0.032, 8, 56)), Ht);
  Ae.add(qe);
  const Ln = new O(g(new be(0.65, 0.08, 6, 12)), ie);
  Ln.position.set(-0.55, -0.35, 0.06);
  const fe = new O(g(new be(0.45, 0.06, 6, 10)), Ht);
  fe.position.set(0.5, 0.42, 0.06);
  const en = new O(g(new be(0.32, 0.05, 6, 8)), ie);
  en.position.set(0.65, -0.45, 0.06), Ae.add(Ln, fe, en);
  const wn = new O(g(new Xt(0.08, 1.5, 0.05)), m(new Qt({ color: "#FFE6A3" })));
  wn.geometry.translate(0, 0.65, 0), wn.position.z = 0.12;
  const Ve = new O(g(new Xt(0.11, 1.02, 0.05)), Ht);
  Ve.geometry.translate(0, 0.42, 0), Ve.position.z = 0.14, Ae.add(wn, Ve), Ae.add(new O(g(new me(0.1, 0.1, 0.22, 12)).rotateX(Math.PI / 2), ie));
  const mn = new O(g(new dn(2.38, 48)), m(new kr({ color: "#D2EEFF", roughness: 0.08, metalness: 0.1, transparent: !0, opacity: 0.12, clearcoat: 1 })));
  mn.position.z = 0.18, Ae.add(mn);
  const gn = new An("#FFE6A3", 2.1, 15, 1.5);
  gn.position.set(0, 0, 2.2), Ae.add(gn), r.add(Ae), h.push({ id: "backwards-clock", label: "Chrono-Reverse Dial", prompt: "Observe the backwards clock", x: 56.5, y: 5, z: -26.5, radius: 7.4, type: "clock", active: !0 }), rn({ id: "workshop-spire", label: "Clock Spire", subtitle: "Floating Shard", x: 56.5, y: 4, z: -26.5, radius: 3.8, color: "#FFE6A3" }, 8, 5.2), si("br-workshop-spire", 49.5, 2.8, -24.2, 53.5, 4.1, -25.8, 2.8, !0), rn({ id: "wishing-well", label: "The Wishing Well", subtitle: "Send a Message to the Sky", x: 0, y: 1.5, z: -56, radius: 14, color: "#FFE6A3" }, 14, 6.3), je("br-origin-well", 0, 0.25, -20.8, 0, 1.7, -43, 5, 3.6);
  const vn = new we();
  vn.position.set(0, 1.85, -56);
  const wo = new O(g(new me(2.55, 2.75, 1.55, 24)), qt);
  wo.position.y = 0.78;
  const ch = g(new Xt(0.68, 0.38, 0.42)), Zr = new ro(ch, qt, 48), Ks = new De();
  let hh = 0;
  for (let _ = 0; _ < 2; _++)
    for (let F = 0; F < 24; F++) {
      const V = F / 24 * Math.PI * 2 + _ * (Math.PI / 24);
      Ks.position.set(Math.cos(V) * 2.74, 0.3 + _ * 0.44, Math.sin(V) * 2.74), Ks.rotation.set(0, -V + Math.PI / 2, 0), Ks.updateMatrix(), Zr.setMatrixAt(hh++, Ks.matrix);
    }
  Zr.instanceMatrix.needsUpdate = !0;
  const jr = new O(g(new be(2.68, 0.28, 12, 36)), ge);
  jr.rotation.x = Math.PI / 2, jr.position.y = 1.58;
  const Jr = new O(g(new dn(2.5, 32)), Dt);
  Jr.rotation.x = -Math.PI / 2, Jr.position.y = 1.48;
  const Qr = new O(g(new me(0.08, 0.08, 5.2, 8)), z);
  Qr.rotation.z = Math.PI / 2, Qr.position.y = 4.55;
  const Eo = new O(g(new me(0.025, 0.025, 2, 6)), ie);
  Eo.position.y = 3.55;
  const bo = new O(g(new me(0.32, 0.24, 0.48, 10)), z);
  bo.position.y = 2.4;
  const To = new O(g(new me(0.015, 0.015, 0.65, 6)), Yt);
  To.position.set(0, 4.18, 0.9);
  const Ao = new O(g(new ti(0.18, 0)), m(new Qt({ color: "#FFE6A3" })));
  Ao.position.set(0, 3.82, 0.9);
  const Co = new O(g(new kn(0.24, 0.16, 6)), Yt);
  Co.position.set(0, 3.98, 0.9), vn.add(wo, Zr, jr, Jr, Qr, Eo, bo, To, Ao, Co), [-2.5, 2.5].forEach((_) => {
    const P = new O(g(new Xt(0.36, 3.7, 0.36)), z);
    P.position.set(_, 3.25, 0), vn.add(P);
    const F = new O(g(new Xt(0.18, 1.1, 0.18)), z);
    F.position.set(_ * 0.85, 4.25, 0), F.rotation.z = _ > 0 ? 0.68 : -0.68, vn.add(F);
  });
  const Ro = new O(g(new kn(4.05, 1.85, 6)), z);
  Ro.position.y = 5.45;
  const Zs = new O(g(new be(3.88, 0.07, 6, 6)), ie);
  Zs.rotation.x = Math.PI / 2, Zs.rotation.z = Math.PI / 6, Zs.position.y = 4.58, vn.add(Ro, Zs);
  const Po = new An("#78DCE8", 2.8, 18, 1.4);
  Po.position.y = 2.4, vn.add(Po);
  const Do = new An("#FFE6A3", 3.4, 22, 1.3);
  Do.position.set(0, 3.7, 1.2), vn.add(Do), Bt(0, 1.84, -56, 4.2, 4.2, 0.68), r.add(vn);
  const Lo = [];
  for (let _ = 0; _ < 22; _++) {
    const P = new O(g(new me(0.18, 0.14, 0.34, 8)), m(new Qt({ color: "#FFE6A3", transparent: !0, opacity: 0.78 }))), F = _ / 22 * Math.PI * 2, V = 5.2 + _ % 4 * 3.1, tt = Math.cos(F) * V, At = -56 + Math.sin(F) * V;
    P.position.set(tt, 3.5 + _ % 6 * 2.4, At), r.add(P), Lo.push({ mesh: P, baseX: tt, baseZ: At, offset: _ * 1.15, speed: 0.42 + Math.random() * 0.45 });
  }
  c.push({ x: 0, z: -56, radius: 2.9, minY: 1, maxY: 6 }), h.push({ id: "wishing-well", label: "The Wishing Well", prompt: "Leave a wish (Email / Brief)", x: 0, y: 2.8, z: -56, radius: 5.5, type: "wishing-well", active: !0 }), rn({ id: "waterfall-ledge", label: "Misty Waterfall", subtitle: "Something Hides Behind It", x: -24, y: 2, z: -48, radius: 9.2, color: "#78DCE8" }, 12, 7.8), je("br-origin-wf", -14.5, 0.3, -17.5, -21, 2.2, -40.5, 6, 3);
  const ta = new O(g(new be(5.1, 1.35, 18, 36, Math.PI)), st);
  ta.position.set(-24, 2.1, -52.2), ta.scale.set(1.12, 1.08, 1.65), r.add(ta), [-30.2, -17.8].forEach((_, P) => {
    const F = new O(g(to(2.6, 5.2 + P * 2.1, 3)), st);
    F.scale.set(1.15, 1.35, 1.4), F.position.set(_, 3.6, -52.2), r.add(F);
  });
  const ea = new O(g(to(3.2, 8.8, 3)), st);
  ea.scale.set(2.4, 0.42, 0.9), ea.position.set(-24, 7.85, -52.4), r.add(ea);
  const Fo = new O(g(new Ie(9.6, 20.4, 8, 16)), _t);
  Fo.position.set(-24, -2, -50.1);
  const na = new O(g(new Ie(7.2, 10.6, 6, 12)), _t);
  na.position.set(-24, 2.9, -49.7), na.rotation.y = 0.04;
  for (let _ = 0; _ < 4; _++) {
    const P = new Qi(m(new xi({ map: L, transparent: !0, opacity: 0.36, depthWrite: !1, blending: 2 })));
    P.position.set(-26.8 + _ * 1.85, 2.6 + _ % 2 * 0.45, -49.4), P.scale.set(5.4, 3.4, 1), r.add(P);
  }
  const ia = new O(g(new dn(5.6, 40)), Dt);
  ia.rotation.x = -Math.PI / 2, ia.position.set(-24, 2.38, -46.8), r.add(Fo, na, ia), rn({ id: "hidden-grotto", label: "Hidden Grotto", subtitle: "Behind the Waterfall", x: -24, y: 2.1, z: -57.5, radius: 5.8, color: "#FFE6A3" }, 10, 8.5, st), si("wf-pass", -24, 2.2, -48.5, -24, 2.3, -53.8, 4.6, !0, "#253642");
  const Io = new An("#3DE0A8", 3.4, 20, 1.4);
  Io.position.set(-24, 4.2, -57.5), r.add(Io), [
    { x: -26.4, z: -56.4, h: 0.65, r: 0.28, c: "#3DE0A8", tilt: 0.14 },
    { x: -26, z: -56.7, h: 0.38, r: 0.16, c: "#78DCE8", tilt: -0.18 },
    { x: -21.6, z: -56.6, h: 0.58, r: 0.24, c: "#78DCE8", tilt: -0.12 },
    { x: -22.1, z: -56.9, h: 0.34, r: 0.14, c: "#3DE0A8", tilt: 0.22 }
  ].forEach((_) => {
    const P = new Sn([
      new T(0, 0, 0),
      new T(Math.sin(_.tilt) * _.h * 0.4, _.h * 0.5, 0),
      new T(Math.sin(_.tilt) * _.h * 0.85, _.h, 0)
    ]), F = new we();
    F.position.set(_.x, 2.32, _.z), F.add(new O(g(ei(P, 6, _.r * 0.22, _.r * 0.12, 7)), m(new Te({ color: "#B4CFD8", roughness: 0.7 }))));
    const V = new O(g(new kn(_.r, _.r * 0.58, 12, 1, !0)), m(new Te({ color: _.c, emissive: _.c, emissiveIntensity: 0.55, roughness: 0.4, side: 2 })));
    V.position.set(Math.sin(_.tilt) * _.h * 0.85, _.h + _.r * 0.18, 0), V.rotation.z = -_.tilt * 0.6;
    const tt = new O(g(new dn(_.r * 0.94, 12)), m(new Qt({ color: "#E4F5FF", transparent: !0, opacity: 0.5 })));
    tt.rotation.x = Math.PI / 2, tt.position.set(V.position.x, _.h + 0.04, 0), F.add(V, tt), r.add(F), Bt(_.x, 2.28, _.z, _.r * 1.4, _.r * 1.4, 0.5);
  }), rn({ id: "unknown", label: "The Unknown", subtitle: "Sanctuary Behind the Mist", x: 0, y: 9.5, z: -108, radius: 17, color: "#78DCE8" }, 20, 9.2), je("br-well-unknown", 0, 1.85, -69.5, 0, 9.7, -92.5, 8, 3.8);
  const sa = [];
  for (let _ = 0; _ < 6; _++) {
    const P = _ / 6, F = (_ + 0.85) / 6;
    sa.push({ ...si(`quantum-${_}`, -42 + 26 * P, 4 + 5.7 * P, -38 - 58 * P, -42 + 26 * F, 4 + 5.7 * F, -38 - 58 * F, 3, !1, "#2E4354"), visibleAlpha: 0 });
  }
  const Wn = new we();
  Wn.position.set(0, 9.8, -108.5);
  const Uo = new O(g(new Xt(11.8, 0.32, 5.2)), qt);
  Uo.position.set(0, 0.16, 1.1);
  const No = new O(g(new Xt(10.6, 0.32, 4)), ge);
  No.position.set(0, 0.48, 0.6);
  const ra = new O(g(new Xt(1.65, 8.6, 1.65)), qt);
  ra.position.set(-3.55, 4.5, 0);
  const Bo = ra.clone();
  Bo.position.x = 3.55;
  const aa = new O(g(new Xt(0.42, 8, 1.95)), Yt);
  aa.position.set(-3.55, 4.5, 0.08);
  const zo = aa.clone();
  zo.position.x = 3.55;
  const Oo = new O(g(new Xt(10.2, 1.65, 2)), qt);
  Oo.position.set(0, 8.65, 0);
  const ko = new O(g(new Xt(11, 0.32, 2.55)), Yt);
  ko.position.set(0, 9.55, 0.05);
  const Go = new O(g(new Xt(9.8, 0.12, 2.1)), ie);
  Go.position.set(0, 7.82, 0.05);
  const oa = new O(g(new Xt(0.1, 7.6, 0.1)), Ht);
  oa.position.set(-2.74, 4.2, 0.88);
  const Vo = oa.clone();
  Vo.position.x = 2.74;
  const js = new O(g(new Xt(0.24, 7.4, 0.55)), ie);
  js.position.set(0, 4.1, 0.12), Wn.add(Uo, No, ra, Bo, aa, zo, Oo, ko, Go, oa, Vo, js), [-5.6, 5.6].forEach((_) => Ei(_, 9.8, -105.8, !0));
  const Ho = m(new Te({ color: "#1B2C3E", emissive: "#0E2034", emissiveIntensity: 0.35, roughness: 0.5, metalness: 0.54 })), bi = new O(g(new Xt(2.78, 7.6, 0.52)), Ho);
  bi.position.set(-1.39, 4.1, 0);
  const Ti = new O(g(new Xt(2.78, 7.6, 0.52)), Ho);
  Ti.position.set(1.39, 4.1, 0), Wn.add(bi, Ti);
  const la = [];
  for (let _ = 0; _ < 5; _++) {
    const P = (_ - 2) * 1.48, F = new O(g(new be(0.36, 0.05, 8, 24)), ie);
    F.position.set(P, 8.65, 1.02), Wn.add(F);
    const V = new O(
      g(new ti(0.28, 1)),
      m(new Te({ color: "#263A4A", emissive: "#3DE0A8", emissiveIntensity: e.length > _ ? 1.8 : 0.1, roughness: 0.18 }))
    );
    V.position.set(P, 8.65, 1.06), Wn.add(V), la.push(V);
  }
  const ps = new An("#78DCE8", n ? 4.2 : 2.6, 32, 1.3);
  ps.position.set(0, 4.8, 4.2), Wn.add(ps);
  for (let _ = 0; _ < 4; _++) {
    const P = new Qi(m(new xi({ map: et, color: "#78DCE8", transparent: !0, opacity: 0.34, depthWrite: !1 })));
    P.position.set((_ - 1.5) * 4.2, 1.3, 2.5 + _ % 2 * 1.2), P.scale.set(10, 4, 1), Wn.add(P);
  }
  r.add(Wn);
  const Wo = { x: 0, z: -108.5, radius: 3.1, minY: 9, maxY: 19 };
  n ? js.visible = !1 : c.push(Wo), h.push({ id: "unknown-door", label: "The Locked Iris Gate", prompt: "Inspect the 5-Socket Seal", x: 0, y: 11.2, z: -106.5, radius: 5.5, type: "unknown-door", active: !n });
  const Fn = new we();
  Fn.position.set(0, 9.8, -118);
  const Xo = new O(g(new me(5.2, 5.6, 0.45, 40)), qt);
  Xo.position.y = 0.22;
  const qo = new O(g(new me(3.8, 4.2, 0.45, 40)), ge);
  qo.position.y = 0.65;
  const Ai = 4.55;
  [-2.62, 2.62].forEach((_) => {
    const P = new O(g(new Xt(0.28, 3.8, 0.38)), Yt);
    P.position.set(_, 2.75, 0);
    const F = new O(g(new Xt(0.1, 3.4, 0.42)), ie);
    F.position.set(_, 2.75, 0);
    const V = new O(g(new me(0.32, 0.44, 0.36, 10)), ie);
    V.position.set(_, 1, 0);
    const tt = new O(g(new me(0.24, 0.24, 0.32, 12)).rotateZ(Math.PI / 2), ie);
    tt.position.set(_ * 0.94, Ai, 0), Fn.add(P, F, V, tt);
  });
  const Yo = new O(g(new dn(2.15, 64)), he);
  Yo.position.y = Ai;
  const ca = new O(g(new be(2.18, 0.075, 12, 64)), ie);
  ca.position.y = Ai;
  const Js = new O(g(new be(2.44, 0.048, 12, 64)), Ht);
  Js.position.y = Ai, Js.rotation.x = Math.PI * 0.42;
  const Qs = new O(g(new be(2.7, 0.036, 10, 64)), ie);
  Qs.position.y = Ai, Qs.rotation.y = Math.PI * 0.35;
  const $o = new An("#3DE0A8", 2.8, 24, 1.4);
  $o.position.y = Ai;
  for (let _ = 0; _ < 4; _++) {
    const P = _ * (Math.PI * 0.5) + Math.PI * 0.25, F = new O(g(new Xt(0.55, 2.6 + _ % 2 * 0.8, 0.55)), qt);
    F.position.set(Math.cos(P) * 5.9, 1.3 + _ % 2 * 0.4, Math.sin(P) * 5.9);
    const V = new O(g(new We(0.14, 10, 8)), m(new Qt({ color: _ % 2 ? "#FFE6A3" : "#3DE0A8" })));
    V.position.set(F.position.x, F.position.y * 2 + 0.3, F.position.z), Fn.add(F, V);
  }
  Fn.add(Xo, qo, Yo, ca, Js, Qs, $o), Fn.visible = n, r.add(Fn), h.push({ id: "sanctuary-core", label: "Heart of the Iris", prompt: "Awaken the Universe (Secret Ending)", x: 0, y: 11.4, z: -115.5, radius: 5.5, type: "sanctuary-core", active: n }), rn({ id: "astronaut-ledge", label: "Outer Drift Ledge", subtitle: "Quiet Orbit", x: 46, y: 4.5, z: -2, radius: 5.4, color: "#78DCE8" }, 10, 10.4, mt), je("br-workshop-astro", 42.5, 2.7, -9.5, 45.2, 4.7, -3.5, 3, 2.4);
  const oi = new we();
  oi.position.set(46.2, 7.6, -2);
  const ms = m(new Te({ color: "#DAE4EE", roughness: 0.62, metalness: 0.14 })), tr = m(new Te({ color: "#394654", roughness: 0.55, metalness: 0.45 })), uh = new O(g(new me(0.46, 0.42, 1.05, 16)), ms), Ko = new O(g(new Xt(0.56, 0.42, 0.16)), Yt);
  Ko.position.set(0, 0.16, 0.42), ["#3DE0A8", "#FFE6A3", "#78DCE8"].forEach((_, P) => {
    const F = new O(g(new Xt(0.08, 0.08, 0.04)), m(new Qt({ color: _ })));
    F.position.set((P - 1) * 0.14, 0.22, 0.52), oi.add(F);
  });
  const Zo = new O(g(new We(0.48, 24, 20)), ms);
  Zo.position.y = 0.96;
  const ha = new O(g(new be(0.43, 0.06, 10, 24)), ie);
  ha.rotation.x = Math.PI / 2, ha.position.y = 0.56;
  const ua = new O(g(new We(0.39, 24, 18)), m(new kr({ color: "#0A2230", roughness: 0.04, metalness: 0.96, clearcoat: 1, envMapIntensity: 2.2 })));
  ua.position.set(0, 0.98, 0.24), ua.scale.set(0.95, 0.78, 0.76);
  const jo = new O(g(new Xt(0.76, 0.96, 0.46)), ms);
  jo.position.set(0, 0.1, -0.52);
  const Jo = new O(g(new Xt(0.62, 0.36, 0.5)), Yt);
  Jo.position.set(0, 0.28, -0.54);
  const Qo = new O(g(new me(0.015, 0.015, 0.92, 6)), Yt);
  Qo.position.set(-0.28, 0.98, -0.52);
  const tl = new O(g(new We(0.07, 8, 8)), m(new Qt({ color: "#FFE6A3" })));
  tl.position.set(-0.28, 1.44, -0.52), [-1, 1].forEach((_) => {
    const P = new O(g(new We(0.2, 12, 10)), tr);
    P.position.set(_ * 0.54, 0.38, 0);
    const F = new O(g(new me(0.13, 0.11, 0.62, 10)), ms);
    F.position.set(_ * 0.68, 0.15, 0.16), F.rotation.set(0.32, 0, _ * -0.45);
    const V = new O(g(new Xt(0.18, 0.2, 0.18)), tr);
    V.position.set(_ * 0.84, -0.06, 0.28);
    const tt = new O(g(new me(0.16, 0.14, 0.72, 10)), ms);
    tt.position.set(_ * 0.24, -0.84, 0.08 * _), tt.rotation.x = _ * 0.18;
    const At = new O(g(new be(0.155, 0.032, 8, 16)), tr);
    At.position.set(_ * 0.24, -0.84, 0.08 * _), At.rotation.x = Math.PI / 2;
    const Mt = new O(g(new Xt(0.26, 0.2, 0.38)), tr);
    Mt.position.set(_ * 0.24, -1.24, 0.12 + 0.08 * _), oi.add(P, F, V, tt, At, Mt);
  });
  const dh = new O(g(new rs(new Sn([
    new T(-0.32, -0.1, -0.35),
    new T(-1.3, -1.2, 0.3),
    new T(-2.1, -2.55, 0.65)
  ]), 14, 0.02, 6, !1)), ie), da = new O(g(new be(1.1, 0.016, 8, 40)), Ht);
  da.position.set(-0.28, 1.44, -0.52), da.rotation.x = Math.PI * 0.35;
  const el = new An("#78DCE8", 2.8, 14, 1.4);
  el.position.set(0.8, 1.4, 2.2), oi.add(uh, Ko, Zo, ha, ua, jo, Jo, Qo, tl, dh, da, el), r.add(oi), Bt(46.2, 4.82, -2, 1.25, 1.25, 0.45), h.push({ id: "floating-astronaut", label: "The Drifting Astronaut", prompt: "Listen to the radio signal", x: 46.2, y: 6.2, z: -2, radius: 6.2, type: "astronaut", active: !0 });
  const In = [new T(14.2, 0.35, 6.2), new T(-15.5, 0.35, 7.4), new T(31, 2.8, -14.5)], Xn = new we();
  Xn.position.copy(In[0]), Xn.rotation.y = -0.85;
  const nl = new O(g(new Xt(2.35, 3.8, 0.24)), ie);
  nl.position.y = 1.9;
  const il = new O(g(new Xt(1.75, 3.3, 0.28)), Yt);
  il.position.y = 1.85, Xn.add(nl, il), r.add(Xn);
  const gs = { id: "shifting-door", label: "The Restless Door", prompt: "Step closer to the shifting door", x: In[0].x, y: In[0].y + 1.5, z: In[0].z, radius: 4, type: "shifting-door", active: !0 };
  h.push(gs);
  const fh = [
    { id: "frag-origin", x: -3.4, y: 1.9, z: -3.8, hex: "#3DE0A8" },
    { id: "frag-archive", x: -55.5, y: 9.2, z: -34, hex: "#78DCE8" },
    { id: "frag-waterfall", x: -24, y: 3.8, z: -57.5, hex: "#5AE8F5" },
    { id: "frag-workshop", x: 54, y: 5.4, z: -22.2, hex: "#FFE6A3" },
    { id: "frag-astronaut", x: 48.3, y: 6, z: -1.4, hex: "#3DE0A8" }
  ], vs = /* @__PURE__ */ new Map();
  fh.forEach((_) => {
    const P = e.includes(_.id), F = Xs(_.id, _.hex, 0.88);
    F.group.position.set(_.x, _.y, _.z), F.group.visible = !P, r.add(F.group), vs.set(_.id, { id: _.id, group: F.group, ringA: F.ringA, ringB: F.ringB, baseY: _.y, collected: P }), h.push({ id: _.id, label: ks[_.id]?.name ?? "Iris Fragment", prompt: `Collect ${ks[_.id]?.name ?? "Iris Fragment"}`, x: _.x, y: _.y, z: _.z, radius: 3.5, type: "fragment", payload: { fragmentId: _.id }, active: !P });
  });
  const sl = [];
  for (let _ = 0; _ < 24; _++) {
    const P = _ / 24 * Math.PI * 2 + _ * 0.45, F = 56 + Math.random() * 82;
    let V = Math.cos(P) * F, tt = -36 + Math.sin(P) * F;
    Math.abs(V + 24) < 15 && tt > -64 && tt < -28 && (V += 22);
    const At = -6 + Math.random() * 28, Mt = new O(g(to(0.9 + Math.random() * 1.7, _ * 1.7, 3)), st);
    Mt.position.set(V, At, tt), Mt.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), r.add(Mt), sl.push({ mesh: Mt, baseY: At, phase: Math.random() * 6.28 });
  }
  const _s = t === "low" ? 2400 : t === "medium" ? 4800 : 8400, er = g(new Ie(0.11, 0.54, 1, 3));
  er.translate(0, 0.27, 0);
  const nr = er.attributes.position;
  for (let _ = 0; _ < nr.count; _++) nr.setX(_, nr.getX(_) * (1 - nr.getY(_) / 0.54 * 0.85));
  const rl = new Float32Array(_s);
  for (let _ = 0; _ < _s; _++) rl[_] = Math.random();
  er.setAttribute("aSeed", new so(rl, 1));
  const ir = new ro(er, Y, _s), xs = new De(), sr = new ct();
  let fa = 0;
  const rr = a.filter((_) => ["origin", "archive", "workshop", "wishing-well", "unknown"].includes(_.id)), ph = Math.floor(_s / rr.length), mh = (_, P) => {
    for (const F of us) if (Math.hypot(_ - F.x, P - F.z) < 1.25) return !0;
    for (const F of xe) if (Math.hypot(_ - F.x, P - F.z) < 2.2) return !0;
    return Math.hypot(_ - 40, P + 21.8) < 3.8 || Math.hypot(_ - 0, P + 56) < 3.6 || Math.hypot(_ - 0, P + 118) < 6.4 || Math.abs(_) < 5.2 && P < -105.5 && P > -110.8 || Math.hypot(_ - 56.5, P + 26.5) < 2.8;
  };
  rr.forEach((_) => {
    for (let P = 0; P < ph && fa < _s; P++) {
      const F = Math.random() * Math.PI * 2, V = Math.sqrt(Math.random()) * (_.radius - 1.3), tt = _.x + Math.cos(F) * V, At = _.z + Math.sin(F) * V;
      if (mh(tt, At)) continue;
      xs.position.set(tt, _.y + Math.cos(V / _.radius * Math.PI * 0.5) * 0.35, At), xs.rotation.set(0, Math.random() * Math.PI, 0);
      const Mt = 0.65 + Math.random() * 0.72;
      xs.scale.set(Mt, Mt, Mt), xs.updateMatrix(), ir.setMatrixAt(fa++, xs.matrix);
    }
  }), ir.count = fa, ir.instanceMatrix.needsUpdate = !0, r.add(ir);
  const qn = t === "low" ? 1100 : t === "medium" ? 2400 : 3800, ar = new Float32Array(qn * 3), or = new Float32Array(qn * 3), al = new Float32Array(qn), ol = new Float32Array(qn), ll = ["#FFE6A3", "#3DE0A8", "#78DCE8", "#E4F5FF"];
  let Ye = 0;
  const cl = (_, P, F, V, tt) => {
    ar[Ye * 3] = _, ar[Ye * 3 + 1] = P, ar[Ye * 3 + 2] = F, sr.set(V), or[Ye * 3] = sr.r, or[Ye * 3 + 1] = sr.g, or[Ye * 3 + 2] = sr.b, al[Ye] = Math.random(), ol[Ye] = tt, Ye++;
  }, hl = Math.floor(qn * 0.48);
  for (let _ = 0; _ < hl && Ye < qn; _++) {
    const P = 18 - Math.random() * 24, V = (Math.random() < 0.5 ? -1 : 1) * (1.2 + Math.pow(Math.random(), 0.75) * 10.5), tt = Math.min(1, Math.hypot(V, P) / 22);
    cl(V, Math.cos(tt * Math.PI * 0.5) * 0.35 + 0.14 + Math.random() * 0.16, P, ll[_ % 4], 0.34 + Math.random() * 0.4);
  }
  rr.forEach((_) => {
    const P = Math.floor((qn - hl) / rr.length);
    for (let F = 0; F < P && Ye < qn; F++) {
      const V = Math.random() * Math.PI * 2, tt = 1.6 + Math.sqrt(Math.random()) * (_.radius - 2.2);
      cl(_.x + Math.cos(V) * tt, _.y + Math.cos(tt / _.radius * Math.PI * 0.5) * 0.35 + 0.16 + Math.random() * 0.16, _.z + Math.sin(V) * tt, ll[(F + Ye) % 4], 0.34 + Math.random() * 0.38);
    }
  });
  const Ms = g(new Ce());
  Ms.setAttribute("position", new Le(ar.subarray(0, Ye * 3), 3)), Ms.setAttribute("aColor", new Le(or.subarray(0, Ye * 3), 3)), Ms.setAttribute("aSeed", new Le(al.subarray(0, Ye), 1)), Ms.setAttribute("aSize", new Le(ol.subarray(0, Ye), 1)), r.add(new Fs(Ms, ht));
  const pa = g(new Ie(0.28, 0.28));
  pa.translate(0.14, 0, 0);
  const ul = [], dl = t === "low" ? 12 : 20;
  for (let _ = 0; _ < dl; _++) {
    const P = _ === 0, F = new we(), V = new O(g(new vo(0.015, 0.12, 4, 6)).rotateX(Math.PI / 2), Yt), tt = m(new Qt({ map: D, color: P ? "#FFE6A3" : _ % 2 ? "#78DCE8" : "#3DE0A8", side: 2, transparent: !0, opacity: P ? 0.94 : 0.78, depthWrite: !1 })), At = new O(pa, tt), Mt = new O(pa, tt);
    Mt.scale.x = -1, F.add(V, Mt, At);
    const Nt = P ? new T(0.35, 2, 12.2) : _ > dl * 0.65 ? new T((Math.random() - 0.5) * 14, 3.2 + Math.random() * 2.5, -56 + (Math.random() - 0.5) * 14) : new T((Math.random() - 0.5) * 26, 1.6 + Math.random() * 4.2, 1 + (Math.random() - 0.5) * 24);
    F.position.copy(Nt), r.add(F), ul.push({ group: F, leftWing: Mt, rightWing: At, origin: Nt, pos: Nt.clone(), scatterVel: new T(), phase: Math.random() * 6.28, speed: 0.36 + Math.random() * 0.45, radius: 1.8 + Math.random() * 3.8, isGuide: P });
  }
  const ys = t === "low" ? 75 : t === "medium" ? 140 : 210, lr = new Float32Array(ys * 3), Ci = new Float32Array(ys * 3), cr = new Float32Array(ys * 3);
  for (let _ = 0; _ < ys; _++) {
    const P = (Math.random() - 0.5) * 110, F = 0.9 + Math.random() * 14, V = -34 + (Math.random() - 0.5) * 120;
    lr[_ * 3] = Ci[_ * 3] = P, lr[_ * 3 + 1] = Ci[_ * 3 + 1] = F, lr[_ * 3 + 2] = Ci[_ * 3 + 2] = V;
    const tt = _ % 2 === 0 ? new ct("#FFE6A3") : new ct("#3DE0A8");
    cr[_ * 3] = tt.r, cr[_ * 3 + 1] = tt.g, cr[_ * 3 + 2] = tt.b;
  }
  const hr = g(new Ce());
  hr.setAttribute("position", new Le(lr, 3)), hr.setAttribute("color", new Le(cr, 3)), r.add(new Fs(hr, m(new Bs({ size: 0.24, map: S, vertexColors: !0, transparent: !0, opacity: 0.78, depthWrite: !1, blending: 2 }))));
  const fl = [], gh = (_ = 1) => {
    for (let P = 0; P < Math.min(3, Math.max(1, _)); P++) {
      const F = new O(g(new ti(0.36, 1)), m(new Qt({ color: P % 2 ? "#FFE6A3" : "#E4F5FF" }))), V = new T(0, 3.6, -56), tt = new T((Math.random() - 0.5) * 160, 75 + Math.random() * 65, -100 - Math.random() * 90);
      F.position.copy(V), r.add(F), fl.push({ mesh: F, startPos: V, targetPos: tt, progress: -P * 0.12, settled: !1 });
    }
  };
  let Ri = n ? 1 : 0, pl = !1, li = 0, ma = 0, ml = 0, Pi = e.length / 5, Di = 0, Li = 0, En = 0;
  const ga = (_) => {
    Pi = Math.max(0, Math.min(1, _)), nt.uniforms.uFragmentRatio.value = Pi, Z.uniforms.uFragmentRatio.value = Pi, A.material.opacity = 0.14 + Pi * 0.16;
  };
  ga(Pi);
  const vh = (_) => {
    const P = vs.get(_);
    P && (P.collected = !0, P.group.visible = !1);
    const F = h.find((tt) => tt.id === _);
    F && (F.active = !1);
    const V = Array.from(vs.values()).filter((tt) => tt.collected).length;
    ga(V / 5), Di = 1, la.forEach((tt, At) => {
      const Mt = tt.material;
      Mt.emissiveIntensity = At < V ? 2 : 0.1, Mt.color.set(At < V ? "#3DE0A8" : "#263A4A");
    });
  }, _h = (_, P, F = 1) => {
    ot.uniforms.uRipples.value[ma].set(_, P, ml, F), ma = (ma + 1) % 4;
  }, xh = (_) => {
    const P = Math.max(0, Math.min(1, _));
    [nt, Z, ot, Y, _t, ht, he, j].forEach((tt) => {
      tt.uniforms.uDesaturate && (tt.uniforms.uDesaturate.value = P);
    }), ht.uniforms.uCollapse.value = P;
    const F = Tt.attributes.position, V = P * P;
    for (let tt = 0; tt < M; tt++)
      F.setXYZ(tt, J[tt * 3] * (1 - V), J[tt * 3 + 1] + (14 - J[tt * 3 + 1]) * V, J[tt * 3 + 2] + (-45 - J[tt * 3 + 2]) * V);
    F.needsUpdate = !0;
  }, Mh = (_) => {
    En = Math.max(0, Math.min(1, _)), ht.uniforms.uAscend.value = En, Ft.visible = En > 0.01, o.forEach((P, F) => {
      if (F === 0) return;
      const V = En * 18;
      P.group.position.set(P.base.x + P.dir.x * V, P.base.y + Math.sin(En * Math.PI * 0.5 + F) * En * 12, P.base.z + P.dir.z * V);
    }), St.opacity = En * 0.92, Wt.opacity = En * 0.96, Ft.scale.setScalar(1 + En * 1.45);
  }, yh = (_ = !0) => {
    pl = !0, Fn.visible = !0, js.visible = !1;
    const P = c.indexOf(Wo);
    P >= 0 && c.splice(P, 1);
    const F = h.find((tt) => tt.id === "unknown-door");
    F && (F.active = !1);
    const V = h.find((tt) => tt.id === "sanctuary-core");
    V && (V.active = !0), _ || (Ri = 1, bi.visible = !1, Ti.visible = !1), ps.intensity = 4.2, ps.color.set("#3DE0A8");
  }, Fi = { group: Xn, interactable: gs, spotIdx: 0, cooldown: 0 }, va = new T(), Ii = new T();
  return {
    root: r,
    islands: a,
    slabs: l,
    colliders: c,
    interactables: h,
    grassMat: Y,
    skyMat: nt,
    oceanMat: ot,
    waterfallMat: _t,
    flowerMat: ht,
    fragments: vs,
    doorSockets: la,
    doorLeft: bi,
    doorRight: Ti,
    sanctuaryGroup: Fn,
    quantumSteps: sa,
    shiftingDoor: Fi,
    unknownGateLight: ps,
    giantEyeWorldPos: Ut,
    update: (_, P, F, V, tt = 0) => {
      ml = _, [nt, ot, _t, Y, ht, Kt, he, Dt, j].forEach((k) => {
        k.uniforms.uTime && (k.uniforms.uTime.value = _);
      }), Y.uniforms.uPlayerPos.value.copy(F), ht.uniforms.uPlayerPos.value.copy(F), Di > 0 ? (Di = Math.max(0, Di - P * 0.55), kt.intensity = 2.9 + Di * 3.8, Et.intensity = 1.95 + Di * 0.85) : (kt.intensity = 2.9 + Math.sin(_ * 0.8) * 0.25, Et.intensity = 1.95 + Pi * 0.35), pt.rotation.y = _ * 5e-3, lt.opacity = 0.2 + Math.sin(_ * 0.7) * 0.1, En > 0.01 && Ft.lookAt(F.x, Math.max(8, F.y), F.z);
      for (const k of gt) k.sprite.position.x = k.baseX + Math.sin(_ * 0.036 * k.speed + k.phase) * 14;
      for (const k of Lo) {
        const Jt = (_ * k.speed + k.offset) % 18;
        k.mesh.position.set(k.baseX + Math.sin(_ * 0.65 + k.offset) * 0.7, 3 + Jt, k.baseZ + Math.cos(_ * 0.55 + k.offset) * 0.7);
      }
      for (const k of yt)
        k.delay -= P, k.delay <= 0 && k.timer < 0 && (k.timer = 1.5, k.mesh.position.set(110 + Math.random() * 40, 76 + Math.random() * 38, -135 + Math.random() * 35)), k.timer >= 0 && (k.timer -= P, k.mesh.position.addScaledVector(k.vel, P), k.mesh.material.opacity = Math.sin(k.timer / 1.5 * Math.PI) * 0.85, k.timer < 0 && (k.mesh.material.opacity = 0, k.delay = 7 + Math.random() * 11));
      for (const k of sl)
        k.mesh.position.y = k.baseY + Math.sin(_ * 0.48 + k.phase) * 0.65, k.mesh.rotation.y += P * 0.04;
      wn.rotation.z = _ * 0.58, Ve.rotation.z = _ * 0.075, qe.rotation.z = -_ * 0.18, Ln.rotation.z = _ * 0.55, fe.rotation.z = -_ * 0.85, en.rotation.z = _ * 1.1, oi.position.y = 7.45 + Math.sin(_ * 0.72) * 0.45, oi.rotation.y = -0.85 + Math.sin(_ * 0.24) * 0.26, Fn.visible && (ca.rotation.z = _ * 0.42, Js.rotation.y = -_ * 0.35, Qs.rotation.x = _ * 0.26);
      let At = 0;
      vs.forEach((k) => {
        k.collected || (k.group.position.y = k.baseY + Math.sin(_ * 2 + At++) * 0.2, k.group.rotation.y = _ * 0.88, k.ringA.rotation.x = _ * 1.35, k.ringB.rotation.z = -_ * 1.05);
      });
      for (const k of ul) {
        if (k.isGuide) {
          Li = Math.min(1, Li + P * 0.08);
          const pe = 12.2 - Li * 10.6, $e = Math.sin(_ * 1.15) * 1.15 * (1 - Li * 0.5), bn = 1.9 + Math.sin(_ * 2.6) * 0.45 + Li * 1.1;
          k.pos.lerp(Li >= 1 ? new T(Math.cos(_ * 0.85) * 3.8, 3.2 + Math.sin(_ * 1.6) * 0.6, -2.5 + Math.sin(_ * 0.85) * 3.8) : new T($e, bn, pe), Math.min(1, P * 3)), k.group.position.copy(k.pos), k.group.rotation.y = Math.atan2(F.x - k.pos.x, F.z - k.pos.z) + Math.PI;
        } else {
          const pe = _ * k.speed + k.phase, $e = k.pos.x - F.x, bn = k.pos.z - F.z, _n = Math.hypot($e, bn);
          if (_n < 4.2 && _n > 0.05) {
            const ci = (1 - _n / 4.2) * 14 * P;
            k.scatterVel.x += $e / _n * ci, k.scatterVel.z += bn / _n * ci, k.scatterVel.y += 4.2 * P;
          }
          k.scatterVel.multiplyScalar(Math.pow(0.25, P)), k.pos.x += (k.origin.x + Math.cos(pe) * k.radius - k.pos.x) * Math.min(1, P * 1.6) + k.scatterVel.x * P, k.pos.y += (k.origin.y + Math.sin(pe * 1.8) * 0.7 - k.pos.y) * Math.min(1, P * 1.6) + k.scatterVel.y * P, k.pos.z += (k.origin.z + Math.sin(pe * 0.7) * k.radius - k.pos.z) * Math.min(1, P * 1.6) + k.scatterVel.z * P, k.group.position.copy(k.pos), k.group.rotation.y = -pe;
        }
        const Jt = Math.sin(_ * 15 + k.phase) * 0.9;
        k.leftWing.rotation.y = Jt, k.rightWing.rotation.y = -Jt;
      }
      const Mt = hr.attributes.position, Nt = Math.max(0, Math.min(1, (tt - 1.2) / 3.5));
      for (let k = 0; k < ys; k++) {
        const Jt = k * 3;
        if (k < 24 && Nt > 0.01) {
          const pe = _ * 0.55 + k * 2.39, $e = 2 + k % 5 * 0.65;
          Mt.setXYZ(k, Mt.getX(k) + (F.x + Math.cos(pe) * $e - Mt.getX(k)) * P * 1.5 * Nt, Mt.getY(k) + (F.y + 1.1 + Math.sin(_ * 1.4 + k) * 0.85 - Mt.getY(k)) * P * 1.5 * Nt, Mt.getZ(k) + (F.z + Math.sin(pe) * $e - Mt.getZ(k)) * P * 1.5 * Nt);
        } else
          Mt.setXYZ(k, Mt.getX(k) + (Ci[Jt] + Math.sin(_ * 0.25 + k) * 1.6 - Mt.getX(k)) * P * 0.6, Mt.getY(k) + (Ci[Jt + 1] + Math.sin(_ * 0.4 + k * 1.7) * 0.7 - Mt.getY(k)) * P * 0.6, Mt.getZ(k) + (Ci[Jt + 2] + Math.cos(_ * 0.22 + k * 0.9) * 1.6 - Mt.getZ(k)) * P * 0.6);
      }
      Mt.needsUpdate = !0, zt.rotation.y = _ * 0.025, va.set(-Math.sin(V), 0, -Math.cos(V)).normalize();
      for (const k of sa) {
        Ii.set(k.slab.cx - F.x, 0, k.slab.cz - F.z).normalize();
        const Jt = va.dot(Ii) < 0.35 || Math.hypot(k.slab.cx - F.x, k.slab.cz - F.z) < 10;
        k.visibleAlpha += ((Jt ? 1 : 0) - k.visibleAlpha) * Math.min(1, P * 4.5), k.slab.active = k.visibleAlpha > 0.3;
        const pe = k.mesh.material;
        pe.opacity = k.visibleAlpha, pe.transparent = k.visibleAlpha < 0.99, k.mesh.visible = k.visibleAlpha > 0.03;
      }
      Fi.cooldown = Math.max(0, Fi.cooldown - P), Ii.set(Xn.position.x - F.x, 0, Xn.position.z - F.z);
      const Vt = Ii.length();
      if (Vt > 1 && (Ii.divideScalar(Vt), va.dot(Ii) < -0.35 && Fi.cooldown <= 0 && Vt < 42 && (li = (li + 1) % In.length, Xn.position.copy(In[li]), gs.x = In[li].x, gs.y = In[li].y + 1.5, gs.z = In[li].z, Fi.spotIdx = li, Fi.cooldown = 8)), pl && Ri < 1) {
        Ri = Math.min(1, Ri + P * 0.42);
        const k = 1 - Math.pow(1 - Ri, 3);
        bi.position.x = -1.39 - k * 3.1, Ti.position.x = 1.39 + k * 3.1, Ri >= 1 && (bi.visible = !1, Ti.visible = !1);
      }
      for (const k of fl) {
        if (k.settled) {
          k.mesh.scale.setScalar(0.7 + Math.sin(_ * 2.5 + k.targetPos.x) * 0.25);
          continue;
        }
        if (k.progress += P * 0.24, k.progress < 0) continue;
        const Jt = Math.min(1, k.progress), pe = 1 - Math.pow(1 - Jt, 2.2);
        k.mesh.position.lerpVectors(k.startPos, k.targetPos, pe), k.mesh.position.x += Math.sin(Jt * Math.PI * 3) * (1 - Jt) * 2.8, Jt >= 1 && (k.settled = !0);
      }
    },
    setFragmentCollected: vh,
    setFragmentRatio: ga,
    triggerRipple: _h,
    setWakeProgress: xh,
    setEndingProgress: Mh,
    unlockUnknownDoor: yh,
    launchWishStar: gh,
    dispose: () => {
      d.forEach((_) => _.dispose()), f.forEach((_) => _.dispose()), u.forEach((_) => _.dispose());
    }
  };
}
class X0 {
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
    this.opts = t, this.save = z0(), typeof t.initialMuted == "boolean" && (this.save.muted = t.initialMuted), this.physics = new g0(), this.audio = new p0(this.save.muted), t.silentMount || (this.audio.init(), this.audio.playPortalWhoosh(!1)), this.player = {
      x: es.x,
      y: es.y,
      z: es.z,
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
    }, this.scene = new Kc(), this.scene.fog = new fo("#0A1826", 72e-4), this.camera = new cn(68, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 480), this.camera.rotation.order = "YXZ", this.world = W0(t.config, this.save.quality, this.save.fragments, this.save.secretUnlocked, t.assetBase ?? "./"), this.scene.add(this.world.root), this.physics.islands = this.world.islands, this.physics.slabs = this.world.slabs, this.physics.colliders = this.world.colliders, this.ui = new G0(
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
      this.renderer = new Um({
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
      const a = new no(this.renderer), o = T0();
      this.envRT = a.fromScene(o, 0.04), this.scene.environment = this.envRT.texture, this.scene.environmentIntensity = 0.85, a.dispose();
    } catch {
    }
    this.save.quality === "high" && !r && (this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = 2), r || this.setupPostProcessing(), this.onResize(), this.bindEvents(), this.camera.position.set(this.player.x, this.player.y + Hr, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch, this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(0, 0.016, this.tmpPos, this.player.yaw, 0), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), t.silentMount || this.presentWorld(), window.__IRIS_WORLD__ = {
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
      collectAll: () => ln.forEach((a) => this.collectFragment(a)),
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
    this.save.muted = !!t, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), gi(this.save);
  }
  startSecretEnding() {
    this.disposed || this.secretEnding || this.wakingUp || (this.secretEnding = !0, this.endingStart = performance.now(), this.save.secretSeen = !0, gi(this.save), window.__IRIS_MARK_AWAKENED__?.(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.showSpawnControlsHint(!1), this.audio.fadeToSilence(4.5), this.ui.playArrivalTitle("Everything lived behind this eye.", !!this.opts.reducedMotion));
  }
  setupPostProcessing() {
    if (this.composer && (this.composer.dispose(), this.composer = null, this.bloomPass = null), this.save.quality === "low" || this.opts.reducedMotion) return;
    const t = new pn(window.innerWidth, window.innerHeight, {
      type: 1016
    }), e = new u0(this.renderer, t);
    e.addPass(new d0(this.scene, this.camera));
    const n = new as(
      new at(window.innerWidth, window.innerHeight),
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
    let a = null, o = { x: 0, y: 0 };
    this.ui.joystick.addEventListener("touchstart", (c) => {
      this.audio.init();
      const h = this.ui.joystick.getBoundingClientRect();
      o = { x: h.left + h.width / 2, y: h.top + h.height / 2 }, a = c.changedTouches[0]?.identifier ?? null;
    }, { passive: !0 }), this.ui.joystick.addEventListener("touchmove", (c) => {
      for (let h = 0; h < c.changedTouches.length; h++) {
        const u = c.changedTouches[h];
        if (u.identifier === a) {
          const d = Math.max(-40, Math.min(40, u.clientX - o.x)), f = Math.max(-40, Math.min(40, u.clientY - o.y));
          this.ui.joystickKnob.style.transform = `translate(${d}px, ${f}px)`, this.joyVec.x = d / 40, this.joyVec.y = -f / 40, this.markMoved();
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
    this.save.muted = !this.save.muted, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), gi(this.save), this.opts.onMuteChange?.(this.save.muted);
  }
  setQuality(t) {
    this.save.quality = t, this.dprScale = 1, this.ui.setQuality(t), this.setupPostProcessing(), this.onResize(), gi(this.save), this.ui.showToast(`Graphics: ${t.toUpperCase()}`);
  }
  resetProgress() {
    this.save.fragments = [], this.save.secretUnlocked = !1, this.save.secretSeen = !1, this.save.wishesSent = 0, gi(this.save), this.ui.setFragmentCount(0, []), this.ui.showToast("Fragment progress reset — re-enter to restore every orb.");
  }
  collectFragment(t) {
    this.save.fragments.includes(t) || (this.save.fragments.push(t), this.world.setFragmentCollected(t), this.world.triggerRipple(this.player.x, this.player.z, 1.4), this.audio.playFragmentUnlock(), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments), this.save.fragments.length >= ln.length ? (this.save.secretUnlocked = !0, this.world.unlockUnknownDoor(!0), this.ui.showToast("All 5 Iris Fragments gathered — enter The Unknown Gate.", 4500)) : this.ui.showToast(`Iris Fragment collected (${this.save.fragments.length} / ${ln.length})`), gi(this.save));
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
    }), this.ui.showToast(`Copied for ${i} — wish released into the stars.`)), this.save.wishesSent += 1, gi(this.save), this.audio.playWishRise(), this.world.launchWishStar(1), this.world.triggerRipple(0, -56, 1.2), this.ui.closeModal();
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
          this.player.x = es.x, this.player.y = es.y, this.player.z = es.z, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.respawning = !1, this.ui.revealScene();
        }, 520);
      });
    }
    this.stillSeconds = this.player.movingSpeed < 0.25 && this.presented ? this.stillSeconds + e : 0, this.rippleTimer += e, this.rippleTimer > 1.8 && this.player.movingSpeed > 1 && (this.rippleTimer = 0, this.world.triggerRipple(this.player.x, this.player.z, 0.72));
    const i = this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion ? Math.sin(this.player.bobPhase) * 0.055 : Math.sin(n * 1.1) * 0.02;
    this.camera.position.set(this.player.x, this.player.y + Hr + i, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch;
    const r = this.player.movingSpeed > 8.5 ? this.baseFov + 6 : this.baseFov;
    if (Math.abs(this.camera.fov - r) > 0.1 && (this.camera.fov += (r - this.camera.fov) * Math.min(1, e * 6), this.camera.updateProjectionMatrix()), this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw, this.stillSeconds), this.presented) {
      this.audio.updateListener(this.player.x, this.player.y + Hr, this.player.z, -Math.sin(this.player.yaw), -Math.cos(this.player.yaw)), this.audio.tickFootsteps(e, this.player.movingSpeed, this.player.grounded);
      let a = null, o = 1 / 0;
      for (const h of this.world.islands) {
        const u = Math.hypot(this.player.x - h.x, this.player.z - h.z);
        u <= h.radius + 2.5 && u < o && (o = u, a = h);
      }
      this.save.secretUnlocked && this.player.z < -108.5 && Math.abs(this.player.x) < 12 ? a = { id: "sanctuary", label: "Lucid Sanctuary", subtitle: "Heart of the Iris", x: 0, y: 9.8, z: -118, radius: 10, color: "#3DE0A8" } : Math.hypot(this.player.x - 56.5, this.player.z + 26.5) < 9.5 && (a = { id: "workshop-spire", label: "Chrono-Reverse Dial", subtitle: "Where Time Runs Backwards", x: 56.5, y: 4, z: -26.5, radius: 4, color: "#FFE6A3" }), a && this.ui.showZoneBanner(a), this.ui.updateMap(this.player.x, this.player.z, this.player.yaw), this.lookFwd.set(-Math.sin(this.player.yaw), 0, -Math.cos(this.player.yaw)).normalize();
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
      this.activeInteractable = l, this.ui.setTargetInteractable(l);
    }
    this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), this.readyFired || (this.readyFired = !0, this.opts.onReady?.()), this.rafId = window.requestAnimationFrame((a) => this.loop(a));
  }
  wakeUp() {
    this.disposed || this.wakingUp || this.secretEnding || (this.wakingUp = !0, this.wakeStart = performance.now(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.audio.playPortalWhoosh(!0), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.fadeToDark());
  }
  dispose() {
    this.disposed || (this.disposed = !0, window.cancelAnimationFrame(this.rafId), this.clockHintTimer !== null && window.clearTimeout(this.clockHintTimer), this.arrivalTimer !== null && window.clearTimeout(this.arrivalTimer), window.removeEventListener("keydown", this.boundKeyDown), window.removeEventListener("keyup", this.boundKeyUp), window.removeEventListener("resize", this.boundResize), document.removeEventListener("pointerlockchange", this.boundPointerLockChange), document.removeEventListener("mousemove", this.boundMouseMove), window.removeEventListener("mouseup", this.boundMouseUp), this.ui.canvas.removeEventListener("webglcontextlost", this.boundContextLost), this.envRT?.dispose(), this.world.dispose(), this.audio.dispose(), this.composer?.dispose(), this.renderer.dispose(), this.ui.dispose(), delete window.__IRIS_WORLD__);
  }
}
function q0() {
  if (typeof window > "u" || typeof document > "u") return !1;
  try {
    const t = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: !1 });
    return !!(t && typeof WebGL2RenderingContext < "u" && t instanceof WebGL2RenderingContext);
  } catch {
    return !1;
  }
}
function Z0() {
  return q0();
}
function j0(s) {
  return new X0(s);
}
export {
  q0 as isWebGL2Available,
  Z0 as isWebGLAvailable,
  j0 as launchDreamWorld
};
