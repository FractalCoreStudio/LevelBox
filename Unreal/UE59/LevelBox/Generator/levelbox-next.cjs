"use strict";
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};

// node_modules/three/build/three.core.js
function generateUUID() {
  const d0 = Math.random() * 4294967295 | 0;
  const d1 = Math.random() * 4294967295 | 0;
  const d2 = Math.random() * 4294967295 | 0;
  const d3 = Math.random() * 4294967295 | 0;
  const uuid = _lut[d0 & 255] + _lut[d0 >> 8 & 255] + _lut[d0 >> 16 & 255] + _lut[d0 >> 24 & 255] + "-" + _lut[d1 & 255] + _lut[d1 >> 8 & 255] + "-" + _lut[d1 >> 16 & 15 | 64] + _lut[d1 >> 24 & 255] + "-" + _lut[d2 & 63 | 128] + _lut[d2 >> 8 & 255] + "-" + _lut[d2 >> 16 & 255] + _lut[d2 >> 24 & 255] + _lut[d3 & 255] + _lut[d3 >> 8 & 255] + _lut[d3 >> 16 & 255] + _lut[d3 >> 24 & 255];
  return uuid.toLowerCase();
}
function clamp2(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
function euclideanModulo(n, m2) {
  return (n % m2 + m2) % m2;
}
function lerp2(x, y, t) {
  return (1 - t) * x + t * y;
}
function denormalize(value, array) {
  switch (array.constructor) {
    case Float32Array:
      return value;
    case Uint32Array:
      return value / 4294967295;
    case Uint16Array:
      return value / 65535;
    case Uint8Array:
      return value / 255;
    case Int32Array:
      return Math.max(value / 2147483647, -1);
    case Int16Array:
      return Math.max(value / 32767, -1);
    case Int8Array:
      return Math.max(value / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function normalize(value, array) {
  switch (array.constructor) {
    case Float32Array:
      return value;
    case Uint32Array:
      return Math.round(value * 4294967295);
    case Uint16Array:
      return Math.round(value * 65535);
    case Uint8Array:
      return Math.round(value * 255);
    case Int32Array:
      return Math.round(value * 2147483647);
    case Int16Array:
      return Math.round(value * 32767);
    case Int8Array:
      return Math.round(value * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
function arrayNeedsUint32(array) {
  for (let i = array.length - 1; i >= 0; --i) {
    if (array[i] >= 65535) return true;
  }
  return false;
}
function createElementNS(name) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", name);
}
function warnOnce(message) {
  if (message in _cache) return;
  _cache[message] = true;
  console.warn(message);
}
function createColorManagement() {
  const ColorManagement2 = {
    enabled: true,
    workingColorSpace: LinearSRGBColorSpace,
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
     *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace, toneMappingMode: 'extended' | 'standard' }
     *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
     *
     * Reference:
     * - https://www.russellcottrell.com/photo/matrixCalculator.htm
     */
    spaces: {},
    convert: function(color2, sourceColorSpace, targetColorSpace) {
      if (this.enabled === false || sourceColorSpace === targetColorSpace || !sourceColorSpace || !targetColorSpace) {
        return color2;
      }
      if (this.spaces[sourceColorSpace].transfer === SRGBTransfer) {
        color2.r = SRGBToLinear(color2.r);
        color2.g = SRGBToLinear(color2.g);
        color2.b = SRGBToLinear(color2.b);
      }
      if (this.spaces[sourceColorSpace].primaries !== this.spaces[targetColorSpace].primaries) {
        color2.applyMatrix3(this.spaces[sourceColorSpace].toXYZ);
        color2.applyMatrix3(this.spaces[targetColorSpace].fromXYZ);
      }
      if (this.spaces[targetColorSpace].transfer === SRGBTransfer) {
        color2.r = LinearToSRGB(color2.r);
        color2.g = LinearToSRGB(color2.g);
        color2.b = LinearToSRGB(color2.b);
      }
      return color2;
    },
    workingToColorSpace: function(color2, targetColorSpace) {
      return this.convert(color2, this.workingColorSpace, targetColorSpace);
    },
    colorSpaceToWorking: function(color2, sourceColorSpace) {
      return this.convert(color2, sourceColorSpace, this.workingColorSpace);
    },
    getPrimaries: function(colorSpace) {
      return this.spaces[colorSpace].primaries;
    },
    getTransfer: function(colorSpace) {
      if (colorSpace === NoColorSpace) return LinearTransfer;
      return this.spaces[colorSpace].transfer;
    },
    getToneMappingMode: function(colorSpace) {
      return this.spaces[colorSpace].outputColorSpaceConfig.toneMappingMode || "standard";
    },
    getLuminanceCoefficients: function(target, colorSpace = this.workingColorSpace) {
      return target.fromArray(this.spaces[colorSpace].luminanceCoefficients);
    },
    define: function(colorSpaces) {
      Object.assign(this.spaces, colorSpaces);
    },
    // Internal APIs
    _getMatrix: function(targetMatrix, sourceColorSpace, targetColorSpace) {
      return targetMatrix.copy(this.spaces[sourceColorSpace].toXYZ).multiply(this.spaces[targetColorSpace].fromXYZ);
    },
    _getDrawingBufferColorSpace: function(colorSpace) {
      return this.spaces[colorSpace].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(colorSpace = this.workingColorSpace) {
      return this.spaces[colorSpace].workingColorSpaceConfig.unpackColorSpace;
    },
    // Deprecated
    fromWorkingColorSpace: function(color2, targetColorSpace) {
      warnOnce("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().");
      return ColorManagement2.workingToColorSpace(color2, targetColorSpace);
    },
    toWorkingColorSpace: function(color2, sourceColorSpace) {
      warnOnce("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().");
      return ColorManagement2.colorSpaceToWorking(color2, sourceColorSpace);
    }
  };
  const REC709_PRIMARIES = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06];
  const REC709_LUMINANCE_COEFFICIENTS = [0.2126, 0.7152, 0.0722];
  const D65 = [0.3127, 0.329];
  ColorManagement2.define({
    [LinearSRGBColorSpace]: {
      primaries: REC709_PRIMARIES,
      whitePoint: D65,
      transfer: LinearTransfer,
      toXYZ: LINEAR_REC709_TO_XYZ,
      fromXYZ: XYZ_TO_LINEAR_REC709,
      luminanceCoefficients: REC709_LUMINANCE_COEFFICIENTS,
      workingColorSpaceConfig: { unpackColorSpace: SRGBColorSpace },
      outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace }
    },
    [SRGBColorSpace]: {
      primaries: REC709_PRIMARIES,
      whitePoint: D65,
      transfer: SRGBTransfer,
      toXYZ: LINEAR_REC709_TO_XYZ,
      fromXYZ: XYZ_TO_LINEAR_REC709,
      luminanceCoefficients: REC709_LUMINANCE_COEFFICIENTS,
      outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace }
    }
  });
  return ColorManagement2;
}
function SRGBToLinear(c) {
  return c < 0.04045 ? c * 0.0773993808 : Math.pow(c * 0.9478672986 + 0.0521327014, 2.4);
}
function LinearToSRGB(c) {
  return c < 31308e-7 ? c * 12.92 : 1.055 * Math.pow(c, 0.41666) - 0.055;
}
function serializeImage(image) {
  if (typeof HTMLImageElement !== "undefined" && image instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && image instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap) {
    return ImageUtils.getDataURL(image);
  } else {
    if (image.data) {
      return {
        data: Array.from(image.data),
        width: image.width,
        height: image.height,
        type: image.data.constructor.name
      };
    } else {
      console.warn("THREE.Texture: Unable to serialize Texture.");
      return {};
    }
  }
}
function satForAxes(axes, v0, v1, v2, extents) {
  for (let i = 0, j = axes.length - 3; i <= j; i += 3) {
    _testAxis.fromArray(axes, i);
    const r = extents.x * Math.abs(_testAxis.x) + extents.y * Math.abs(_testAxis.y) + extents.z * Math.abs(_testAxis.z);
    const p0 = v0.dot(_testAxis);
    const p1 = v1.dot(_testAxis);
    const p2 = v2.dot(_testAxis);
    if (Math.max(-Math.max(p0, p1, p2), Math.min(p0, p1, p2)) > r) {
      return false;
    }
  }
  return true;
}
function hue2rgb(p, q, t) {
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * 6 * (2 / 3 - t);
  return p;
}
function checkIntersection$1(object, material, raycaster, ray, pA, pB, pC, point2) {
  let intersect;
  if (material.side === BackSide) {
    intersect = ray.intersectTriangle(pC, pB, pA, true, point2);
  } else {
    intersect = ray.intersectTriangle(pA, pB, pC, material.side === FrontSide, point2);
  }
  if (intersect === null) return null;
  _intersectionPointWorld.copy(point2);
  _intersectionPointWorld.applyMatrix4(object.matrixWorld);
  const distance = raycaster.ray.origin.distanceTo(_intersectionPointWorld);
  if (distance < raycaster.near || distance > raycaster.far) return null;
  return {
    distance,
    point: _intersectionPointWorld.clone(),
    object
  };
}
function checkGeometryIntersection(object, material, raycaster, ray, uv, uv1, normal, a, b, c) {
  object.getVertexPosition(a, _vA$1);
  object.getVertexPosition(b, _vB$1);
  object.getVertexPosition(c, _vC$1);
  const intersection = checkIntersection$1(object, material, raycaster, ray, _vA$1, _vB$1, _vC$1, _intersectionPoint);
  if (intersection) {
    const barycoord = new Vector3();
    Triangle.getBarycoord(_intersectionPoint, _vA$1, _vB$1, _vC$1, barycoord);
    if (uv) {
      intersection.uv = Triangle.getInterpolatedAttribute(uv, a, b, c, barycoord, new Vector2());
    }
    if (uv1) {
      intersection.uv1 = Triangle.getInterpolatedAttribute(uv1, a, b, c, barycoord, new Vector2());
    }
    if (normal) {
      intersection.normal = Triangle.getInterpolatedAttribute(normal, a, b, c, barycoord, new Vector3());
      if (intersection.normal.dot(ray.direction) > 0) {
        intersection.normal.multiplyScalar(-1);
      }
    }
    const face = {
      a,
      b,
      c,
      normal: new Vector3(),
      materialIndex: 0
    };
    Triangle.getNormal(_vA$1, _vB$1, _vC$1, face.normal);
    intersection.face = face;
    intersection.barycoord = barycoord;
  }
  return intersection;
}
function cloneUniforms(src) {
  const dst = {};
  for (const u in src) {
    dst[u] = {};
    for (const p in src[u]) {
      const property = src[u][p];
      if (property && (property.isColor || property.isMatrix3 || property.isMatrix4 || property.isVector2 || property.isVector3 || property.isVector4 || property.isTexture || property.isQuaternion)) {
        if (property.isRenderTargetTexture) {
          console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().");
          dst[u][p] = null;
        } else {
          dst[u][p] = property.clone();
        }
      } else if (Array.isArray(property)) {
        dst[u][p] = property.slice();
      } else {
        dst[u][p] = property;
      }
    }
  }
  return dst;
}
function mergeUniforms(uniforms) {
  const merged = {};
  for (let u = 0; u < uniforms.length; u++) {
    const tmp = cloneUniforms(uniforms[u]);
    for (const p in tmp) {
      merged[p] = tmp[p];
    }
  }
  return merged;
}
function convertArray(array, type) {
  if (!array || array.constructor === type) return array;
  if (typeof type.BYTES_PER_ELEMENT === "number") {
    return new type(array);
  }
  return Array.prototype.slice.call(array);
}
function isTypedArray(object) {
  return ArrayBuffer.isView(object) && !(object instanceof DataView);
}
var REVISION, FrontSide, BackSide, DoubleSide, NormalBlending, AddEquation, SrcAlphaFactor, OneMinusSrcAlphaFactor, NeverDepth, AlwaysDepth, LessDepth, LessEqualDepth, EqualDepth, GreaterEqualDepth, GreaterDepth, NotEqualDepth, MultiplyOperation, UVMapping, RepeatWrapping, ClampToEdgeWrapping, MirroredRepeatWrapping, NearestFilter, LinearFilter, LinearMipmapLinearFilter, UnsignedByteType, FloatType, RGBAFormat, RedFormat, InterpolateDiscrete, InterpolateLinear, InterpolateSmooth, ZeroCurvatureEnding, ZeroSlopeEnding, WrapAroundEnding, TangentSpaceNormalMap, NoColorSpace, SRGBColorSpace, LinearSRGBColorSpace, LinearTransfer, SRGBTransfer, KeepStencilOp, AlwaysStencilFunc, StaticDrawUsage, WebGLCoordinateSystem, WebGPUCoordinateSystem, EventDispatcher, _lut, DEG2RAD, RAD2DEG, Vector2, Quaternion, Vector3, _vector$c, _quaternion$4, Matrix3, _m3, _cache, LINEAR_REC709_TO_XYZ, XYZ_TO_LINEAR_REC709, ColorManagement, _canvas, ImageUtils, _sourceId, Source, _textureId, _tempVec3, Texture, Vector4, Box3, _points, _vector$b, _box$4, _v0$2, _v1$7, _v2$4, _f0, _f1, _f2, _center, _extents, _triangleNormal, _testAxis, _box$3, _v1$6, _v2$3, Sphere, _vector$a, _segCenter, _segDir, _diff, _edge1, _edge2, _normal$1, Ray, Matrix4, _v1$5, _m1$2, _zero, _one, _x, _y, _z, _matrix$2, _quaternion$3, Euler, Layers, _object3DId, _v1$4, _q1, _m1$1, _target, _position$3, _scale$2, _quaternion$2, _xAxis, _yAxis, _zAxis, _addedEvent, _removedEvent, _childaddedEvent, _childremovedEvent, Object3D, _v0$1, _v1$3, _v2$2, _v3$2, _vab, _vac, _vbc, _vap, _vbp, _vcp, _v40, _v41, _v42, Triangle, _colorKeywords, _hslA, _hslB, Color, _color, _materialId, Material, MeshBasicMaterial, _vector$9, _vector2$1, _id$2, BufferAttribute, Uint16BufferAttribute, Uint32BufferAttribute, Float32BufferAttribute, _id$1, _m1, _obj, _offset, _box$2, _boxMorphTargets, _vector$8, BufferGeometry, _inverseMatrix$3, _ray$3, _sphere$6, _sphereHitAt, _vA$1, _vB$1, _vC$1, _tempA, _morphA, _intersectionPoint, _intersectionPointWorld, Mesh, Group, DataTexture, InstancedBufferAttribute, _instanceLocalMatrix, _instanceWorldMatrix, _instanceIntersects, _box3, _identity, _mesh$1, _sphere$4, InstancedMesh, MeshLambertMaterial, Interpolant, CubicInterpolant, LinearInterpolant, DiscreteInterpolant, KeyframeTrack, BooleanKeyframeTrack, ColorKeyframeTrack, NumberKeyframeTrack, QuaternionLinearInterpolant, QuaternionKeyframeTrack, StringKeyframeTrack, VectorKeyframeTrack, LoadingManager, DefaultLoadingManager, Loader, _RESERVED_CHARS_RE, _reservedRe, _wordChar, _wordCharOrDot, _directoryRe, _nodeRe, _objectRe, _propertyRe, _trackRe, _supportedObjectNames, Composite, PropertyBinding, _controlInterpolantsResultBuffer;
var init_three_core = __esm({
  "node_modules/three/build/three.core.js"() {
    REVISION = "180";
    FrontSide = 0;
    BackSide = 1;
    DoubleSide = 2;
    NormalBlending = 1;
    AddEquation = 100;
    SrcAlphaFactor = 204;
    OneMinusSrcAlphaFactor = 205;
    NeverDepth = 0;
    AlwaysDepth = 1;
    LessDepth = 2;
    LessEqualDepth = 3;
    EqualDepth = 4;
    GreaterEqualDepth = 5;
    GreaterDepth = 6;
    NotEqualDepth = 7;
    MultiplyOperation = 0;
    UVMapping = 300;
    RepeatWrapping = 1e3;
    ClampToEdgeWrapping = 1001;
    MirroredRepeatWrapping = 1002;
    NearestFilter = 1003;
    LinearFilter = 1006;
    LinearMipmapLinearFilter = 1008;
    UnsignedByteType = 1009;
    FloatType = 1015;
    RGBAFormat = 1023;
    RedFormat = 1028;
    InterpolateDiscrete = 2300;
    InterpolateLinear = 2301;
    InterpolateSmooth = 2302;
    ZeroCurvatureEnding = 2400;
    ZeroSlopeEnding = 2401;
    WrapAroundEnding = 2402;
    TangentSpaceNormalMap = 0;
    NoColorSpace = "";
    SRGBColorSpace = "srgb";
    LinearSRGBColorSpace = "srgb-linear";
    LinearTransfer = "linear";
    SRGBTransfer = "srgb";
    KeepStencilOp = 7680;
    AlwaysStencilFunc = 519;
    StaticDrawUsage = 35044;
    WebGLCoordinateSystem = 2e3;
    WebGPUCoordinateSystem = 2001;
    EventDispatcher = class {
      /**
       * Adds the given event listener to the given event type.
       *
       * @param {string} type - The type of event to listen to.
       * @param {Function} listener - The function that gets called when the event is fired.
       */
      addEventListener(type, listener) {
        if (this._listeners === void 0) this._listeners = {};
        const listeners = this._listeners;
        if (listeners[type] === void 0) {
          listeners[type] = [];
        }
        if (listeners[type].indexOf(listener) === -1) {
          listeners[type].push(listener);
        }
      }
      /**
       * Returns `true` if the given event listener has been added to the given event type.
       *
       * @param {string} type - The type of event.
       * @param {Function} listener - The listener to check.
       * @return {boolean} Whether the given event listener has been added to the given event type.
       */
      hasEventListener(type, listener) {
        const listeners = this._listeners;
        if (listeners === void 0) return false;
        return listeners[type] !== void 0 && listeners[type].indexOf(listener) !== -1;
      }
      /**
       * Removes the given event listener from the given event type.
       *
       * @param {string} type - The type of event.
       * @param {Function} listener - The listener to remove.
       */
      removeEventListener(type, listener) {
        const listeners = this._listeners;
        if (listeners === void 0) return;
        const listenerArray = listeners[type];
        if (listenerArray !== void 0) {
          const index = listenerArray.indexOf(listener);
          if (index !== -1) {
            listenerArray.splice(index, 1);
          }
        }
      }
      /**
       * Dispatches an event object.
       *
       * @param {Object} event - The event that gets fired.
       */
      dispatchEvent(event) {
        const listeners = this._listeners;
        if (listeners === void 0) return;
        const listenerArray = listeners[event.type];
        if (listenerArray !== void 0) {
          event.target = this;
          const array = listenerArray.slice(0);
          for (let i = 0, l = array.length; i < l; i++) {
            array[i].call(this, event);
          }
          event.target = null;
        }
      }
    };
    _lut = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
    DEG2RAD = Math.PI / 180;
    RAD2DEG = 180 / Math.PI;
    Vector2 = class _Vector2 {
      /**
       * Constructs a new 2D vector.
       *
       * @param {number} [x=0] - The x value of this vector.
       * @param {number} [y=0] - The y value of this vector.
       */
      constructor(x = 0, y = 0) {
        _Vector2.prototype.isVector2 = true;
        this.x = x;
        this.y = y;
      }
      /**
       * Alias for {@link Vector2#x}.
       *
       * @type {number}
       */
      get width() {
        return this.x;
      }
      set width(value) {
        this.x = value;
      }
      /**
       * Alias for {@link Vector2#y}.
       *
       * @type {number}
       */
      get height() {
        return this.y;
      }
      set height(value) {
        this.y = value;
      }
      /**
       * Sets the vector components.
       *
       * @param {number} x - The value of the x component.
       * @param {number} y - The value of the y component.
       * @return {Vector2} A reference to this vector.
       */
      set(x, y) {
        this.x = x;
        this.y = y;
        return this;
      }
      /**
       * Sets the vector components to the same value.
       *
       * @param {number} scalar - The value to set for all vector components.
       * @return {Vector2} A reference to this vector.
       */
      setScalar(scalar) {
        this.x = scalar;
        this.y = scalar;
        return this;
      }
      /**
       * Sets the vector's x component to the given value
       *
       * @param {number} x - The value to set.
       * @return {Vector2} A reference to this vector.
       */
      setX(x) {
        this.x = x;
        return this;
      }
      /**
       * Sets the vector's y component to the given value
       *
       * @param {number} y - The value to set.
       * @return {Vector2} A reference to this vector.
       */
      setY(y) {
        this.y = y;
        return this;
      }
      /**
       * Allows to set a vector component with an index.
       *
       * @param {number} index - The component index. `0` equals to x, `1` equals to y.
       * @param {number} value - The value to set.
       * @return {Vector2} A reference to this vector.
       */
      setComponent(index, value) {
        switch (index) {
          case 0:
            this.x = value;
            break;
          case 1:
            this.y = value;
            break;
          default:
            throw new Error("index is out of range: " + index);
        }
        return this;
      }
      /**
       * Returns the value of the vector component which matches the given index.
       *
       * @param {number} index - The component index. `0` equals to x, `1` equals to y.
       * @return {number} A vector component value.
       */
      getComponent(index) {
        switch (index) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          default:
            throw new Error("index is out of range: " + index);
        }
      }
      /**
       * Returns a new vector with copied values from this instance.
       *
       * @return {Vector2} A clone of this instance.
       */
      clone() {
        return new this.constructor(this.x, this.y);
      }
      /**
       * Copies the values of the given vector to this instance.
       *
       * @param {Vector2} v - The vector to copy.
       * @return {Vector2} A reference to this vector.
       */
      copy(v) {
        this.x = v.x;
        this.y = v.y;
        return this;
      }
      /**
       * Adds the given vector to this instance.
       *
       * @param {Vector2} v - The vector to add.
       * @return {Vector2} A reference to this vector.
       */
      add(v) {
        this.x += v.x;
        this.y += v.y;
        return this;
      }
      /**
       * Adds the given scalar value to all components of this instance.
       *
       * @param {number} s - The scalar to add.
       * @return {Vector2} A reference to this vector.
       */
      addScalar(s) {
        this.x += s;
        this.y += s;
        return this;
      }
      /**
       * Adds the given vectors and stores the result in this instance.
       *
       * @param {Vector2} a - The first vector.
       * @param {Vector2} b - The second vector.
       * @return {Vector2} A reference to this vector.
       */
      addVectors(a, b) {
        this.x = a.x + b.x;
        this.y = a.y + b.y;
        return this;
      }
      /**
       * Adds the given vector scaled by the given factor to this instance.
       *
       * @param {Vector2} v - The vector.
       * @param {number} s - The factor that scales `v`.
       * @return {Vector2} A reference to this vector.
       */
      addScaledVector(v, s) {
        this.x += v.x * s;
        this.y += v.y * s;
        return this;
      }
      /**
       * Subtracts the given vector from this instance.
       *
       * @param {Vector2} v - The vector to subtract.
       * @return {Vector2} A reference to this vector.
       */
      sub(v) {
        this.x -= v.x;
        this.y -= v.y;
        return this;
      }
      /**
       * Subtracts the given scalar value from all components of this instance.
       *
       * @param {number} s - The scalar to subtract.
       * @return {Vector2} A reference to this vector.
       */
      subScalar(s) {
        this.x -= s;
        this.y -= s;
        return this;
      }
      /**
       * Subtracts the given vectors and stores the result in this instance.
       *
       * @param {Vector2} a - The first vector.
       * @param {Vector2} b - The second vector.
       * @return {Vector2} A reference to this vector.
       */
      subVectors(a, b) {
        this.x = a.x - b.x;
        this.y = a.y - b.y;
        return this;
      }
      /**
       * Multiplies the given vector with this instance.
       *
       * @param {Vector2} v - The vector to multiply.
       * @return {Vector2} A reference to this vector.
       */
      multiply(v) {
        this.x *= v.x;
        this.y *= v.y;
        return this;
      }
      /**
       * Multiplies the given scalar value with all components of this instance.
       *
       * @param {number} scalar - The scalar to multiply.
       * @return {Vector2} A reference to this vector.
       */
      multiplyScalar(scalar) {
        this.x *= scalar;
        this.y *= scalar;
        return this;
      }
      /**
       * Divides this instance by the given vector.
       *
       * @param {Vector2} v - The vector to divide.
       * @return {Vector2} A reference to this vector.
       */
      divide(v) {
        this.x /= v.x;
        this.y /= v.y;
        return this;
      }
      /**
       * Divides this vector by the given scalar.
       *
       * @param {number} scalar - The scalar to divide.
       * @return {Vector2} A reference to this vector.
       */
      divideScalar(scalar) {
        return this.multiplyScalar(1 / scalar);
      }
      /**
       * Multiplies this vector (with an implicit 1 as the 3rd component) by
       * the given 3x3 matrix.
       *
       * @param {Matrix3} m - The matrix to apply.
       * @return {Vector2} A reference to this vector.
       */
      applyMatrix3(m2) {
        const x = this.x, y = this.y;
        const e = m2.elements;
        this.x = e[0] * x + e[3] * y + e[6];
        this.y = e[1] * x + e[4] * y + e[7];
        return this;
      }
      /**
       * If this vector's x or y value is greater than the given vector's x or y
       * value, replace that value with the corresponding min value.
       *
       * @param {Vector2} v - The vector.
       * @return {Vector2} A reference to this vector.
       */
      min(v) {
        this.x = Math.min(this.x, v.x);
        this.y = Math.min(this.y, v.y);
        return this;
      }
      /**
       * If this vector's x or y value is less than the given vector's x or y
       * value, replace that value with the corresponding max value.
       *
       * @param {Vector2} v - The vector.
       * @return {Vector2} A reference to this vector.
       */
      max(v) {
        this.x = Math.max(this.x, v.x);
        this.y = Math.max(this.y, v.y);
        return this;
      }
      /**
       * If this vector's x or y value is greater than the max vector's x or y
       * value, it is replaced by the corresponding value.
       * If this vector's x or y value is less than the min vector's x or y value,
       * it is replaced by the corresponding value.
       *
       * @param {Vector2} min - The minimum x and y values.
       * @param {Vector2} max - The maximum x and y values in the desired range.
       * @return {Vector2} A reference to this vector.
       */
      clamp(min, max) {
        this.x = clamp2(this.x, min.x, max.x);
        this.y = clamp2(this.y, min.y, max.y);
        return this;
      }
      /**
       * If this vector's x or y values are greater than the max value, they are
       * replaced by the max value.
       * If this vector's x or y values are less than the min value, they are
       * replaced by the min value.
       *
       * @param {number} minVal - The minimum value the components will be clamped to.
       * @param {number} maxVal - The maximum value the components will be clamped to.
       * @return {Vector2} A reference to this vector.
       */
      clampScalar(minVal, maxVal) {
        this.x = clamp2(this.x, minVal, maxVal);
        this.y = clamp2(this.y, minVal, maxVal);
        return this;
      }
      /**
       * If this vector's length is greater than the max value, it is replaced by
       * the max value.
       * If this vector's length is less than the min value, it is replaced by the
       * min value.
       *
       * @param {number} min - The minimum value the vector length will be clamped to.
       * @param {number} max - The maximum value the vector length will be clamped to.
       * @return {Vector2} A reference to this vector.
       */
      clampLength(min, max) {
        const length2 = this.length();
        return this.divideScalar(length2 || 1).multiplyScalar(clamp2(length2, min, max));
      }
      /**
       * The components of this vector are rounded down to the nearest integer value.
       *
       * @return {Vector2} A reference to this vector.
       */
      floor() {
        this.x = Math.floor(this.x);
        this.y = Math.floor(this.y);
        return this;
      }
      /**
       * The components of this vector are rounded up to the nearest integer value.
       *
       * @return {Vector2} A reference to this vector.
       */
      ceil() {
        this.x = Math.ceil(this.x);
        this.y = Math.ceil(this.y);
        return this;
      }
      /**
       * The components of this vector are rounded to the nearest integer value
       *
       * @return {Vector2} A reference to this vector.
       */
      round() {
        this.x = Math.round(this.x);
        this.y = Math.round(this.y);
        return this;
      }
      /**
       * The components of this vector are rounded towards zero (up if negative,
       * down if positive) to an integer value.
       *
       * @return {Vector2} A reference to this vector.
       */
      roundToZero() {
        this.x = Math.trunc(this.x);
        this.y = Math.trunc(this.y);
        return this;
      }
      /**
       * Inverts this vector - i.e. sets x = -x and y = -y.
       *
       * @return {Vector2} A reference to this vector.
       */
      negate() {
        this.x = -this.x;
        this.y = -this.y;
        return this;
      }
      /**
       * Calculates the dot product of the given vector with this instance.
       *
       * @param {Vector2} v - The vector to compute the dot product with.
       * @return {number} The result of the dot product.
       */
      dot(v) {
        return this.x * v.x + this.y * v.y;
      }
      /**
       * Calculates the cross product of the given vector with this instance.
       *
       * @param {Vector2} v - The vector to compute the cross product with.
       * @return {number} The result of the cross product.
       */
      cross(v) {
        return this.x * v.y - this.y * v.x;
      }
      /**
       * Computes the square of the Euclidean length (straight-line length) from
       * (0, 0) to (x, y). If you are comparing the lengths of vectors, you should
       * compare the length squared instead as it is slightly more efficient to calculate.
       *
       * @return {number} The square length of this vector.
       */
      lengthSq() {
        return this.x * this.x + this.y * this.y;
      }
      /**
       * Computes the  Euclidean length (straight-line length) from (0, 0) to (x, y).
       *
       * @return {number} The length of this vector.
       */
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
      }
      /**
       * Computes the Manhattan length of this vector.
       *
       * @return {number} The length of this vector.
       */
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y);
      }
      /**
       * Converts this vector to a unit vector - that is, sets it equal to a vector
       * with the same direction as this one, but with a vector length of `1`.
       *
       * @return {Vector2} A reference to this vector.
       */
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      /**
       * Computes the angle in radians of this vector with respect to the positive x-axis.
       *
       * @return {number} The angle in radians.
       */
      angle() {
        const angle = Math.atan2(-this.y, -this.x) + Math.PI;
        return angle;
      }
      /**
       * Returns the angle between the given vector and this instance in radians.
       *
       * @param {Vector2} v - The vector to compute the angle with.
       * @return {number} The angle in radians.
       */
      angleTo(v) {
        const denominator = Math.sqrt(this.lengthSq() * v.lengthSq());
        if (denominator === 0) return Math.PI / 2;
        const theta = this.dot(v) / denominator;
        return Math.acos(clamp2(theta, -1, 1));
      }
      /**
       * Computes the distance from the given vector to this instance.
       *
       * @param {Vector2} v - The vector to compute the distance to.
       * @return {number} The distance.
       */
      distanceTo(v) {
        return Math.sqrt(this.distanceToSquared(v));
      }
      /**
       * Computes the squared distance from the given vector to this instance.
       * If you are just comparing the distance with another distance, you should compare
       * the distance squared instead as it is slightly more efficient to calculate.
       *
       * @param {Vector2} v - The vector to compute the squared distance to.
       * @return {number} The squared distance.
       */
      distanceToSquared(v) {
        const dx = this.x - v.x, dy = this.y - v.y;
        return dx * dx + dy * dy;
      }
      /**
       * Computes the Manhattan distance from the given vector to this instance.
       *
       * @param {Vector2} v - The vector to compute the Manhattan distance to.
       * @return {number} The Manhattan distance.
       */
      manhattanDistanceTo(v) {
        return Math.abs(this.x - v.x) + Math.abs(this.y - v.y);
      }
      /**
       * Sets this vector to a vector with the same direction as this one, but
       * with the specified length.
       *
       * @param {number} length - The new length of this vector.
       * @return {Vector2} A reference to this vector.
       */
      setLength(length2) {
        return this.normalize().multiplyScalar(length2);
      }
      /**
       * Linearly interpolates between the given vector and this instance, where
       * alpha is the percent distance along the line - alpha = 0 will be this
       * vector, and alpha = 1 will be the given one.
       *
       * @param {Vector2} v - The vector to interpolate towards.
       * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
       * @return {Vector2} A reference to this vector.
       */
      lerp(v, alpha) {
        this.x += (v.x - this.x) * alpha;
        this.y += (v.y - this.y) * alpha;
        return this;
      }
      /**
       * Linearly interpolates between the given vectors, where alpha is the percent
       * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
       * be the second one. The result is stored in this instance.
       *
       * @param {Vector2} v1 - The first vector.
       * @param {Vector2} v2 - The second vector.
       * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
       * @return {Vector2} A reference to this vector.
       */
      lerpVectors(v1, v2, alpha) {
        this.x = v1.x + (v2.x - v1.x) * alpha;
        this.y = v1.y + (v2.y - v1.y) * alpha;
        return this;
      }
      /**
       * Returns `true` if this vector is equal with the given one.
       *
       * @param {Vector2} v - The vector to test for equality.
       * @return {boolean} Whether this vector is equal with the given one.
       */
      equals(v) {
        return v.x === this.x && v.y === this.y;
      }
      /**
       * Sets this vector's x value to be `array[ offset ]` and y
       * value to be `array[ offset + 1 ]`.
       *
       * @param {Array<number>} array - An array holding the vector component values.
       * @param {number} [offset=0] - The offset into the array.
       * @return {Vector2} A reference to this vector.
       */
      fromArray(array, offset = 0) {
        this.x = array[offset];
        this.y = array[offset + 1];
        return this;
      }
      /**
       * Writes the components of this vector to the given array. If no array is provided,
       * the method returns a new instance.
       *
       * @param {Array<number>} [array=[]] - The target array holding the vector components.
       * @param {number} [offset=0] - Index of the first element in the array.
       * @return {Array<number>} The vector components.
       */
      toArray(array = [], offset = 0) {
        array[offset] = this.x;
        array[offset + 1] = this.y;
        return array;
      }
      /**
       * Sets the components of this vector from the given buffer attribute.
       *
       * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
       * @param {number} index - The index into the attribute.
       * @return {Vector2} A reference to this vector.
       */
      fromBufferAttribute(attribute, index) {
        this.x = attribute.getX(index);
        this.y = attribute.getY(index);
        return this;
      }
      /**
       * Rotates this vector around the given center by the given angle.
       *
       * @param {Vector2} center - The point around which to rotate.
       * @param {number} angle - The angle to rotate, in radians.
       * @return {Vector2} A reference to this vector.
       */
      rotateAround(center, angle) {
        const c = Math.cos(angle), s = Math.sin(angle);
        const x = this.x - center.x;
        const y = this.y - center.y;
        this.x = x * c - y * s + center.x;
        this.y = x * s + y * c + center.y;
        return this;
      }
      /**
       * Sets each component of this vector to a pseudo-random value between `0` and
       * `1`, excluding `1`.
       *
       * @return {Vector2} A reference to this vector.
       */
      random() {
        this.x = Math.random();
        this.y = Math.random();
        return this;
      }
      *[Symbol.iterator]() {
        yield this.x;
        yield this.y;
      }
    };
    Quaternion = class {
      /**
       * Constructs a new quaternion.
       *
       * @param {number} [x=0] - The x value of this quaternion.
       * @param {number} [y=0] - The y value of this quaternion.
       * @param {number} [z=0] - The z value of this quaternion.
       * @param {number} [w=1] - The w value of this quaternion.
       */
      constructor(x = 0, y = 0, z = 0, w = 1) {
        this.isQuaternion = true;
        this._x = x;
        this._y = y;
        this._z = z;
        this._w = w;
      }
      /**
       * Interpolates between two quaternions via SLERP. This implementation assumes the
       * quaternion data are managed  in flat arrays.
       *
       * @param {Array<number>} dst - The destination array.
       * @param {number} dstOffset - An offset into the destination array.
       * @param {Array<number>} src0 - The source array of the first quaternion.
       * @param {number} srcOffset0 - An offset into the first source array.
       * @param {Array<number>} src1 -  The source array of the second quaternion.
       * @param {number} srcOffset1 - An offset into the second source array.
       * @param {number} t - The interpolation factor in the range `[0,1]`.
       * @see {@link Quaternion#slerp}
       */
      static slerpFlat(dst, dstOffset, src0, srcOffset0, src1, srcOffset1, t) {
        let x0 = src0[srcOffset0 + 0], y0 = src0[srcOffset0 + 1], z0 = src0[srcOffset0 + 2], w0 = src0[srcOffset0 + 3];
        const x1 = src1[srcOffset1 + 0], y1 = src1[srcOffset1 + 1], z1 = src1[srcOffset1 + 2], w1 = src1[srcOffset1 + 3];
        if (t === 0) {
          dst[dstOffset + 0] = x0;
          dst[dstOffset + 1] = y0;
          dst[dstOffset + 2] = z0;
          dst[dstOffset + 3] = w0;
          return;
        }
        if (t === 1) {
          dst[dstOffset + 0] = x1;
          dst[dstOffset + 1] = y1;
          dst[dstOffset + 2] = z1;
          dst[dstOffset + 3] = w1;
          return;
        }
        if (w0 !== w1 || x0 !== x1 || y0 !== y1 || z0 !== z1) {
          let s = 1 - t;
          const cos = x0 * x1 + y0 * y1 + z0 * z1 + w0 * w1, dir2 = cos >= 0 ? 1 : -1, sqrSin = 1 - cos * cos;
          if (sqrSin > Number.EPSILON) {
            const sin = Math.sqrt(sqrSin), len = Math.atan2(sin, cos * dir2);
            s = Math.sin(s * len) / sin;
            t = Math.sin(t * len) / sin;
          }
          const tDir = t * dir2;
          x0 = x0 * s + x1 * tDir;
          y0 = y0 * s + y1 * tDir;
          z0 = z0 * s + z1 * tDir;
          w0 = w0 * s + w1 * tDir;
          if (s === 1 - t) {
            const f = 1 / Math.sqrt(x0 * x0 + y0 * y0 + z0 * z0 + w0 * w0);
            x0 *= f;
            y0 *= f;
            z0 *= f;
            w0 *= f;
          }
        }
        dst[dstOffset] = x0;
        dst[dstOffset + 1] = y0;
        dst[dstOffset + 2] = z0;
        dst[dstOffset + 3] = w0;
      }
      /**
       * Multiplies two quaternions. This implementation assumes the quaternion data are managed
       * in flat arrays.
       *
       * @param {Array<number>} dst - The destination array.
       * @param {number} dstOffset - An offset into the destination array.
       * @param {Array<number>} src0 - The source array of the first quaternion.
       * @param {number} srcOffset0 - An offset into the first source array.
       * @param {Array<number>} src1 -  The source array of the second quaternion.
       * @param {number} srcOffset1 - An offset into the second source array.
       * @return {Array<number>} The destination array.
       * @see {@link Quaternion#multiplyQuaternions}.
       */
      static multiplyQuaternionsFlat(dst, dstOffset, src0, srcOffset0, src1, srcOffset1) {
        const x0 = src0[srcOffset0];
        const y0 = src0[srcOffset0 + 1];
        const z0 = src0[srcOffset0 + 2];
        const w0 = src0[srcOffset0 + 3];
        const x1 = src1[srcOffset1];
        const y1 = src1[srcOffset1 + 1];
        const z1 = src1[srcOffset1 + 2];
        const w1 = src1[srcOffset1 + 3];
        dst[dstOffset] = x0 * w1 + w0 * x1 + y0 * z1 - z0 * y1;
        dst[dstOffset + 1] = y0 * w1 + w0 * y1 + z0 * x1 - x0 * z1;
        dst[dstOffset + 2] = z0 * w1 + w0 * z1 + x0 * y1 - y0 * x1;
        dst[dstOffset + 3] = w0 * w1 - x0 * x1 - y0 * y1 - z0 * z1;
        return dst;
      }
      /**
       * The x value of this quaternion.
       *
       * @type {number}
       * @default 0
       */
      get x() {
        return this._x;
      }
      set x(value) {
        this._x = value;
        this._onChangeCallback();
      }
      /**
       * The y value of this quaternion.
       *
       * @type {number}
       * @default 0
       */
      get y() {
        return this._y;
      }
      set y(value) {
        this._y = value;
        this._onChangeCallback();
      }
      /**
       * The z value of this quaternion.
       *
       * @type {number}
       * @default 0
       */
      get z() {
        return this._z;
      }
      set z(value) {
        this._z = value;
        this._onChangeCallback();
      }
      /**
       * The w value of this quaternion.
       *
       * @type {number}
       * @default 1
       */
      get w() {
        return this._w;
      }
      set w(value) {
        this._w = value;
        this._onChangeCallback();
      }
      /**
       * Sets the quaternion components.
       *
       * @param {number} x - The x value of this quaternion.
       * @param {number} y - The y value of this quaternion.
       * @param {number} z - The z value of this quaternion.
       * @param {number} w - The w value of this quaternion.
       * @return {Quaternion} A reference to this quaternion.
       */
      set(x, y, z, w) {
        this._x = x;
        this._y = y;
        this._z = z;
        this._w = w;
        this._onChangeCallback();
        return this;
      }
      /**
       * Returns a new quaternion with copied values from this instance.
       *
       * @return {Quaternion} A clone of this instance.
       */
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._w);
      }
      /**
       * Copies the values of the given quaternion to this instance.
       *
       * @param {Quaternion} quaternion - The quaternion to copy.
       * @return {Quaternion} A reference to this quaternion.
       */
      copy(quaternion) {
        this._x = quaternion.x;
        this._y = quaternion.y;
        this._z = quaternion.z;
        this._w = quaternion.w;
        this._onChangeCallback();
        return this;
      }
      /**
       * Sets this quaternion from the rotation specified by the given
       * Euler angles.
       *
       * @param {Euler} euler - The Euler angles.
       * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
       * @return {Quaternion} A reference to this quaternion.
       */
      setFromEuler(euler, update = true) {
        const x = euler._x, y = euler._y, z = euler._z, order = euler._order;
        const cos = Math.cos;
        const sin = Math.sin;
        const c1 = cos(x / 2);
        const c2 = cos(y / 2);
        const c3 = cos(z / 2);
        const s1 = sin(x / 2);
        const s2 = sin(y / 2);
        const s3 = sin(z / 2);
        switch (order) {
          case "XYZ":
            this._x = s1 * c2 * c3 + c1 * s2 * s3;
            this._y = c1 * s2 * c3 - s1 * c2 * s3;
            this._z = c1 * c2 * s3 + s1 * s2 * c3;
            this._w = c1 * c2 * c3 - s1 * s2 * s3;
            break;
          case "YXZ":
            this._x = s1 * c2 * c3 + c1 * s2 * s3;
            this._y = c1 * s2 * c3 - s1 * c2 * s3;
            this._z = c1 * c2 * s3 - s1 * s2 * c3;
            this._w = c1 * c2 * c3 + s1 * s2 * s3;
            break;
          case "ZXY":
            this._x = s1 * c2 * c3 - c1 * s2 * s3;
            this._y = c1 * s2 * c3 + s1 * c2 * s3;
            this._z = c1 * c2 * s3 + s1 * s2 * c3;
            this._w = c1 * c2 * c3 - s1 * s2 * s3;
            break;
          case "ZYX":
            this._x = s1 * c2 * c3 - c1 * s2 * s3;
            this._y = c1 * s2 * c3 + s1 * c2 * s3;
            this._z = c1 * c2 * s3 - s1 * s2 * c3;
            this._w = c1 * c2 * c3 + s1 * s2 * s3;
            break;
          case "YZX":
            this._x = s1 * c2 * c3 + c1 * s2 * s3;
            this._y = c1 * s2 * c3 + s1 * c2 * s3;
            this._z = c1 * c2 * s3 - s1 * s2 * c3;
            this._w = c1 * c2 * c3 - s1 * s2 * s3;
            break;
          case "XZY":
            this._x = s1 * c2 * c3 - c1 * s2 * s3;
            this._y = c1 * s2 * c3 - s1 * c2 * s3;
            this._z = c1 * c2 * s3 + s1 * s2 * c3;
            this._w = c1 * c2 * c3 + s1 * s2 * s3;
            break;
          default:
            console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + order);
        }
        if (update === true) this._onChangeCallback();
        return this;
      }
      /**
       * Sets this quaternion from the given axis and angle.
       *
       * @param {Vector3} axis - The normalized axis.
       * @param {number} angle - The angle in radians.
       * @return {Quaternion} A reference to this quaternion.
       */
      setFromAxisAngle(axis, angle) {
        const halfAngle = angle / 2, s = Math.sin(halfAngle);
        this._x = axis.x * s;
        this._y = axis.y * s;
        this._z = axis.z * s;
        this._w = Math.cos(halfAngle);
        this._onChangeCallback();
        return this;
      }
      /**
       * Sets this quaternion from the given rotation matrix.
       *
       * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
       * @return {Quaternion} A reference to this quaternion.
       */
      setFromRotationMatrix(m2) {
        const te = m2.elements, m11 = te[0], m12 = te[4], m13 = te[8], m21 = te[1], m22 = te[5], m23 = te[9], m31 = te[2], m32 = te[6], m33 = te[10], trace = m11 + m22 + m33;
        if (trace > 0) {
          const s = 0.5 / Math.sqrt(trace + 1);
          this._w = 0.25 / s;
          this._x = (m32 - m23) * s;
          this._y = (m13 - m31) * s;
          this._z = (m21 - m12) * s;
        } else if (m11 > m22 && m11 > m33) {
          const s = 2 * Math.sqrt(1 + m11 - m22 - m33);
          this._w = (m32 - m23) / s;
          this._x = 0.25 * s;
          this._y = (m12 + m21) / s;
          this._z = (m13 + m31) / s;
        } else if (m22 > m33) {
          const s = 2 * Math.sqrt(1 + m22 - m11 - m33);
          this._w = (m13 - m31) / s;
          this._x = (m12 + m21) / s;
          this._y = 0.25 * s;
          this._z = (m23 + m32) / s;
        } else {
          const s = 2 * Math.sqrt(1 + m33 - m11 - m22);
          this._w = (m21 - m12) / s;
          this._x = (m13 + m31) / s;
          this._y = (m23 + m32) / s;
          this._z = 0.25 * s;
        }
        this._onChangeCallback();
        return this;
      }
      /**
       * Sets this quaternion to the rotation required to rotate the direction vector
       * `vFrom` to the direction vector `vTo`.
       *
       * @param {Vector3} vFrom - The first (normalized) direction vector.
       * @param {Vector3} vTo - The second (normalized) direction vector.
       * @return {Quaternion} A reference to this quaternion.
       */
      setFromUnitVectors(vFrom, vTo) {
        let r = vFrom.dot(vTo) + 1;
        if (r < 1e-8) {
          r = 0;
          if (Math.abs(vFrom.x) > Math.abs(vFrom.z)) {
            this._x = -vFrom.y;
            this._y = vFrom.x;
            this._z = 0;
            this._w = r;
          } else {
            this._x = 0;
            this._y = -vFrom.z;
            this._z = vFrom.y;
            this._w = r;
          }
        } else {
          this._x = vFrom.y * vTo.z - vFrom.z * vTo.y;
          this._y = vFrom.z * vTo.x - vFrom.x * vTo.z;
          this._z = vFrom.x * vTo.y - vFrom.y * vTo.x;
          this._w = r;
        }
        return this.normalize();
      }
      /**
       * Returns the angle between this quaternion and the given one in radians.
       *
       * @param {Quaternion} q - The quaternion to compute the angle with.
       * @return {number} The angle in radians.
       */
      angleTo(q) {
        return 2 * Math.acos(Math.abs(clamp2(this.dot(q), -1, 1)));
      }
      /**
       * Rotates this quaternion by a given angular step to the given quaternion.
       * The method ensures that the final quaternion will not overshoot `q`.
       *
       * @param {Quaternion} q - The target quaternion.
       * @param {number} step - The angular step in radians.
       * @return {Quaternion} A reference to this quaternion.
       */
      rotateTowards(q, step) {
        const angle = this.angleTo(q);
        if (angle === 0) return this;
        const t = Math.min(1, step / angle);
        this.slerp(q, t);
        return this;
      }
      /**
       * Sets this quaternion to the identity quaternion; that is, to the
       * quaternion that represents "no rotation".
       *
       * @return {Quaternion} A reference to this quaternion.
       */
      identity() {
        return this.set(0, 0, 0, 1);
      }
      /**
       * Inverts this quaternion via {@link Quaternion#conjugate}. The
       * quaternion is assumed to have unit length.
       *
       * @return {Quaternion} A reference to this quaternion.
       */
      invert() {
        return this.conjugate();
      }
      /**
       * Returns the rotational conjugate of this quaternion. The conjugate of a
       * quaternion represents the same rotation in the opposite direction about
       * the rotational axis.
       *
       * @return {Quaternion} A reference to this quaternion.
       */
      conjugate() {
        this._x *= -1;
        this._y *= -1;
        this._z *= -1;
        this._onChangeCallback();
        return this;
      }
      /**
       * Calculates the dot product of this quaternion and the given one.
       *
       * @param {Quaternion} v - The quaternion to compute the dot product with.
       * @return {number} The result of the dot product.
       */
      dot(v) {
        return this._x * v._x + this._y * v._y + this._z * v._z + this._w * v._w;
      }
      /**
       * Computes the squared Euclidean length (straight-line length) of this quaternion,
       * considered as a 4 dimensional vector. This can be useful if you are comparing the
       * lengths of two quaternions, as this is a slightly more efficient calculation than
       * {@link Quaternion#length}.
       *
       * @return {number} The squared Euclidean length.
       */
      lengthSq() {
        return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
      }
      /**
       * Computes the Euclidean length (straight-line length) of this quaternion,
       * considered as a 4 dimensional vector.
       *
       * @return {number} The Euclidean length.
       */
      length() {
        return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
      }
      /**
       * Normalizes this quaternion - that is, calculated the quaternion that performs
       * the same rotation as this one, but has a length equal to `1`.
       *
       * @return {Quaternion} A reference to this quaternion.
       */
      normalize() {
        let l = this.length();
        if (l === 0) {
          this._x = 0;
          this._y = 0;
          this._z = 0;
          this._w = 1;
        } else {
          l = 1 / l;
          this._x = this._x * l;
          this._y = this._y * l;
          this._z = this._z * l;
          this._w = this._w * l;
        }
        this._onChangeCallback();
        return this;
      }
      /**
       * Multiplies this quaternion by the given one.
       *
       * @param {Quaternion} q - The quaternion.
       * @return {Quaternion} A reference to this quaternion.
       */
      multiply(q) {
        return this.multiplyQuaternions(this, q);
      }
      /**
       * Pre-multiplies this quaternion by the given one.
       *
       * @param {Quaternion} q - The quaternion.
       * @return {Quaternion} A reference to this quaternion.
       */
      premultiply(q) {
        return this.multiplyQuaternions(q, this);
      }
      /**
       * Multiplies the given quaternions and stores the result in this instance.
       *
       * @param {Quaternion} a - The first quaternion.
       * @param {Quaternion} b - The second quaternion.
       * @return {Quaternion} A reference to this quaternion.
       */
      multiplyQuaternions(a, b) {
        const qax = a._x, qay = a._y, qaz = a._z, qaw = a._w;
        const qbx = b._x, qby = b._y, qbz = b._z, qbw = b._w;
        this._x = qax * qbw + qaw * qbx + qay * qbz - qaz * qby;
        this._y = qay * qbw + qaw * qby + qaz * qbx - qax * qbz;
        this._z = qaz * qbw + qaw * qbz + qax * qby - qay * qbx;
        this._w = qaw * qbw - qax * qbx - qay * qby - qaz * qbz;
        this._onChangeCallback();
        return this;
      }
      /**
       * Performs a spherical linear interpolation between quaternions.
       *
       * @param {Quaternion} qb - The target quaternion.
       * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
       * @return {Quaternion} A reference to this quaternion.
       */
      slerp(qb, t) {
        if (t === 0) return this;
        if (t === 1) return this.copy(qb);
        const x = this._x, y = this._y, z = this._z, w = this._w;
        let cosHalfTheta = w * qb._w + x * qb._x + y * qb._y + z * qb._z;
        if (cosHalfTheta < 0) {
          this._w = -qb._w;
          this._x = -qb._x;
          this._y = -qb._y;
          this._z = -qb._z;
          cosHalfTheta = -cosHalfTheta;
        } else {
          this.copy(qb);
        }
        if (cosHalfTheta >= 1) {
          this._w = w;
          this._x = x;
          this._y = y;
          this._z = z;
          return this;
        }
        const sqrSinHalfTheta = 1 - cosHalfTheta * cosHalfTheta;
        if (sqrSinHalfTheta <= Number.EPSILON) {
          const s = 1 - t;
          this._w = s * w + t * this._w;
          this._x = s * x + t * this._x;
          this._y = s * y + t * this._y;
          this._z = s * z + t * this._z;
          this.normalize();
          return this;
        }
        const sinHalfTheta = Math.sqrt(sqrSinHalfTheta);
        const halfTheta = Math.atan2(sinHalfTheta, cosHalfTheta);
        const ratioA = Math.sin((1 - t) * halfTheta) / sinHalfTheta, ratioB = Math.sin(t * halfTheta) / sinHalfTheta;
        this._w = w * ratioA + this._w * ratioB;
        this._x = x * ratioA + this._x * ratioB;
        this._y = y * ratioA + this._y * ratioB;
        this._z = z * ratioA + this._z * ratioB;
        this._onChangeCallback();
        return this;
      }
      /**
       * Performs a spherical linear interpolation between the given quaternions
       * and stores the result in this quaternion.
       *
       * @param {Quaternion} qa - The source quaternion.
       * @param {Quaternion} qb - The target quaternion.
       * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
       * @return {Quaternion} A reference to this quaternion.
       */
      slerpQuaternions(qa, qb, t) {
        return this.copy(qa).slerp(qb, t);
      }
      /**
       * Sets this quaternion to a uniformly random, normalized quaternion.
       *
       * @return {Quaternion} A reference to this quaternion.
       */
      random() {
        const theta1 = 2 * Math.PI * Math.random();
        const theta2 = 2 * Math.PI * Math.random();
        const x0 = Math.random();
        const r1 = Math.sqrt(1 - x0);
        const r2 = Math.sqrt(x0);
        return this.set(
          r1 * Math.sin(theta1),
          r1 * Math.cos(theta1),
          r2 * Math.sin(theta2),
          r2 * Math.cos(theta2)
        );
      }
      /**
       * Returns `true` if this quaternion is equal with the given one.
       *
       * @param {Quaternion} quaternion - The quaternion to test for equality.
       * @return {boolean} Whether this quaternion is equal with the given one.
       */
      equals(quaternion) {
        return quaternion._x === this._x && quaternion._y === this._y && quaternion._z === this._z && quaternion._w === this._w;
      }
      /**
       * Sets this quaternion's components from the given array.
       *
       * @param {Array<number>} array - An array holding the quaternion component values.
       * @param {number} [offset=0] - The offset into the array.
       * @return {Quaternion} A reference to this quaternion.
       */
      fromArray(array, offset = 0) {
        this._x = array[offset];
        this._y = array[offset + 1];
        this._z = array[offset + 2];
        this._w = array[offset + 3];
        this._onChangeCallback();
        return this;
      }
      /**
       * Writes the components of this quaternion to the given array. If no array is provided,
       * the method returns a new instance.
       *
       * @param {Array<number>} [array=[]] - The target array holding the quaternion components.
       * @param {number} [offset=0] - Index of the first element in the array.
       * @return {Array<number>} The quaternion components.
       */
      toArray(array = [], offset = 0) {
        array[offset] = this._x;
        array[offset + 1] = this._y;
        array[offset + 2] = this._z;
        array[offset + 3] = this._w;
        return array;
      }
      /**
       * Sets the components of this quaternion from the given buffer attribute.
       *
       * @param {BufferAttribute} attribute - The buffer attribute holding quaternion data.
       * @param {number} index - The index into the attribute.
       * @return {Quaternion} A reference to this quaternion.
       */
      fromBufferAttribute(attribute, index) {
        this._x = attribute.getX(index);
        this._y = attribute.getY(index);
        this._z = attribute.getZ(index);
        this._w = attribute.getW(index);
        this._onChangeCallback();
        return this;
      }
      /**
       * This methods defines the serialization result of this class. Returns the
       * numerical elements of this quaternion in an array of format `[x, y, z, w]`.
       *
       * @return {Array<number>} The serialized quaternion.
       */
      toJSON() {
        return this.toArray();
      }
      _onChange(callback) {
        this._onChangeCallback = callback;
        return this;
      }
      _onChangeCallback() {
      }
      *[Symbol.iterator]() {
        yield this._x;
        yield this._y;
        yield this._z;
        yield this._w;
      }
    };
    Vector3 = class _Vector3 {
      /**
       * Constructs a new 3D vector.
       *
       * @param {number} [x=0] - The x value of this vector.
       * @param {number} [y=0] - The y value of this vector.
       * @param {number} [z=0] - The z value of this vector.
       */
      constructor(x = 0, y = 0, z = 0) {
        _Vector3.prototype.isVector3 = true;
        this.x = x;
        this.y = y;
        this.z = z;
      }
      /**
       * Sets the vector components.
       *
       * @param {number} x - The value of the x component.
       * @param {number} y - The value of the y component.
       * @param {number} z - The value of the z component.
       * @return {Vector3} A reference to this vector.
       */
      set(x, y, z) {
        if (z === void 0) z = this.z;
        this.x = x;
        this.y = y;
        this.z = z;
        return this;
      }
      /**
       * Sets the vector components to the same value.
       *
       * @param {number} scalar - The value to set for all vector components.
       * @return {Vector3} A reference to this vector.
       */
      setScalar(scalar) {
        this.x = scalar;
        this.y = scalar;
        this.z = scalar;
        return this;
      }
      /**
       * Sets the vector's x component to the given value
       *
       * @param {number} x - The value to set.
       * @return {Vector3} A reference to this vector.
       */
      setX(x) {
        this.x = x;
        return this;
      }
      /**
       * Sets the vector's y component to the given value
       *
       * @param {number} y - The value to set.
       * @return {Vector3} A reference to this vector.
       */
      setY(y) {
        this.y = y;
        return this;
      }
      /**
       * Sets the vector's z component to the given value
       *
       * @param {number} z - The value to set.
       * @return {Vector3} A reference to this vector.
       */
      setZ(z) {
        this.z = z;
        return this;
      }
      /**
       * Allows to set a vector component with an index.
       *
       * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
       * @param {number} value - The value to set.
       * @return {Vector3} A reference to this vector.
       */
      setComponent(index, value) {
        switch (index) {
          case 0:
            this.x = value;
            break;
          case 1:
            this.y = value;
            break;
          case 2:
            this.z = value;
            break;
          default:
            throw new Error("index is out of range: " + index);
        }
        return this;
      }
      /**
       * Returns the value of the vector component which matches the given index.
       *
       * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
       * @return {number} A vector component value.
       */
      getComponent(index) {
        switch (index) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          default:
            throw new Error("index is out of range: " + index);
        }
      }
      /**
       * Returns a new vector with copied values from this instance.
       *
       * @return {Vector3} A clone of this instance.
       */
      clone() {
        return new this.constructor(this.x, this.y, this.z);
      }
      /**
       * Copies the values of the given vector to this instance.
       *
       * @param {Vector3} v - The vector to copy.
       * @return {Vector3} A reference to this vector.
       */
      copy(v) {
        this.x = v.x;
        this.y = v.y;
        this.z = v.z;
        return this;
      }
      /**
       * Adds the given vector to this instance.
       *
       * @param {Vector3} v - The vector to add.
       * @return {Vector3} A reference to this vector.
       */
      add(v) {
        this.x += v.x;
        this.y += v.y;
        this.z += v.z;
        return this;
      }
      /**
       * Adds the given scalar value to all components of this instance.
       *
       * @param {number} s - The scalar to add.
       * @return {Vector3} A reference to this vector.
       */
      addScalar(s) {
        this.x += s;
        this.y += s;
        this.z += s;
        return this;
      }
      /**
       * Adds the given vectors and stores the result in this instance.
       *
       * @param {Vector3} a - The first vector.
       * @param {Vector3} b - The second vector.
       * @return {Vector3} A reference to this vector.
       */
      addVectors(a, b) {
        this.x = a.x + b.x;
        this.y = a.y + b.y;
        this.z = a.z + b.z;
        return this;
      }
      /**
       * Adds the given vector scaled by the given factor to this instance.
       *
       * @param {Vector3|Vector4} v - The vector.
       * @param {number} s - The factor that scales `v`.
       * @return {Vector3} A reference to this vector.
       */
      addScaledVector(v, s) {
        this.x += v.x * s;
        this.y += v.y * s;
        this.z += v.z * s;
        return this;
      }
      /**
       * Subtracts the given vector from this instance.
       *
       * @param {Vector3} v - The vector to subtract.
       * @return {Vector3} A reference to this vector.
       */
      sub(v) {
        this.x -= v.x;
        this.y -= v.y;
        this.z -= v.z;
        return this;
      }
      /**
       * Subtracts the given scalar value from all components of this instance.
       *
       * @param {number} s - The scalar to subtract.
       * @return {Vector3} A reference to this vector.
       */
      subScalar(s) {
        this.x -= s;
        this.y -= s;
        this.z -= s;
        return this;
      }
      /**
       * Subtracts the given vectors and stores the result in this instance.
       *
       * @param {Vector3} a - The first vector.
       * @param {Vector3} b - The second vector.
       * @return {Vector3} A reference to this vector.
       */
      subVectors(a, b) {
        this.x = a.x - b.x;
        this.y = a.y - b.y;
        this.z = a.z - b.z;
        return this;
      }
      /**
       * Multiplies the given vector with this instance.
       *
       * @param {Vector3} v - The vector to multiply.
       * @return {Vector3} A reference to this vector.
       */
      multiply(v) {
        this.x *= v.x;
        this.y *= v.y;
        this.z *= v.z;
        return this;
      }
      /**
       * Multiplies the given scalar value with all components of this instance.
       *
       * @param {number} scalar - The scalar to multiply.
       * @return {Vector3} A reference to this vector.
       */
      multiplyScalar(scalar) {
        this.x *= scalar;
        this.y *= scalar;
        this.z *= scalar;
        return this;
      }
      /**
       * Multiplies the given vectors and stores the result in this instance.
       *
       * @param {Vector3} a - The first vector.
       * @param {Vector3} b - The second vector.
       * @return {Vector3} A reference to this vector.
       */
      multiplyVectors(a, b) {
        this.x = a.x * b.x;
        this.y = a.y * b.y;
        this.z = a.z * b.z;
        return this;
      }
      /**
       * Applies the given Euler rotation to this vector.
       *
       * @param {Euler} euler - The Euler angles.
       * @return {Vector3} A reference to this vector.
       */
      applyEuler(euler) {
        return this.applyQuaternion(_quaternion$4.setFromEuler(euler));
      }
      /**
       * Applies a rotation specified by an axis and an angle to this vector.
       *
       * @param {Vector3} axis - A normalized vector representing the rotation axis.
       * @param {number} angle - The angle in radians.
       * @return {Vector3} A reference to this vector.
       */
      applyAxisAngle(axis, angle) {
        return this.applyQuaternion(_quaternion$4.setFromAxisAngle(axis, angle));
      }
      /**
       * Multiplies this vector with the given 3x3 matrix.
       *
       * @param {Matrix3} m - The 3x3 matrix.
       * @return {Vector3} A reference to this vector.
       */
      applyMatrix3(m2) {
        const x = this.x, y = this.y, z = this.z;
        const e = m2.elements;
        this.x = e[0] * x + e[3] * y + e[6] * z;
        this.y = e[1] * x + e[4] * y + e[7] * z;
        this.z = e[2] * x + e[5] * y + e[8] * z;
        return this;
      }
      /**
       * Multiplies this vector by the given normal matrix and normalizes
       * the result.
       *
       * @param {Matrix3} m - The normal matrix.
       * @return {Vector3} A reference to this vector.
       */
      applyNormalMatrix(m2) {
        return this.applyMatrix3(m2).normalize();
      }
      /**
       * Multiplies this vector (with an implicit 1 in the 4th dimension) by m, and
       * divides by perspective.
       *
       * @param {Matrix4} m - The matrix to apply.
       * @return {Vector3} A reference to this vector.
       */
      applyMatrix4(m2) {
        const x = this.x, y = this.y, z = this.z;
        const e = m2.elements;
        const w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
        this.x = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w;
        this.y = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w;
        this.z = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;
        return this;
      }
      /**
       * Applies the given Quaternion to this vector.
       *
       * @param {Quaternion} q - The Quaternion.
       * @return {Vector3} A reference to this vector.
       */
      applyQuaternion(q) {
        const vx = this.x, vy = this.y, vz = this.z;
        const qx = q.x, qy = q.y, qz = q.z, qw = q.w;
        const tx = 2 * (qy * vz - qz * vy);
        const ty = 2 * (qz * vx - qx * vz);
        const tz = 2 * (qx * vy - qy * vx);
        this.x = vx + qw * tx + qy * tz - qz * ty;
        this.y = vy + qw * ty + qz * tx - qx * tz;
        this.z = vz + qw * tz + qx * ty - qy * tx;
        return this;
      }
      /**
       * Projects this vector from world space into the camera's normalized
       * device coordinate (NDC) space.
       *
       * @param {Camera} camera - The camera.
       * @return {Vector3} A reference to this vector.
       */
      project(camera) {
        return this.applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
      }
      /**
       * Unprojects this vector from the camera's normalized device coordinate (NDC)
       * space into world space.
       *
       * @param {Camera} camera - The camera.
       * @return {Vector3} A reference to this vector.
       */
      unproject(camera) {
        return this.applyMatrix4(camera.projectionMatrixInverse).applyMatrix4(camera.matrixWorld);
      }
      /**
       * Transforms the direction of this vector by a matrix (the upper left 3 x 3
       * subset of the given 4x4 matrix and then normalizes the result.
       *
       * @param {Matrix4} m - The matrix.
       * @return {Vector3} A reference to this vector.
       */
      transformDirection(m2) {
        const x = this.x, y = this.y, z = this.z;
        const e = m2.elements;
        this.x = e[0] * x + e[4] * y + e[8] * z;
        this.y = e[1] * x + e[5] * y + e[9] * z;
        this.z = e[2] * x + e[6] * y + e[10] * z;
        return this.normalize();
      }
      /**
       * Divides this instance by the given vector.
       *
       * @param {Vector3} v - The vector to divide.
       * @return {Vector3} A reference to this vector.
       */
      divide(v) {
        this.x /= v.x;
        this.y /= v.y;
        this.z /= v.z;
        return this;
      }
      /**
       * Divides this vector by the given scalar.
       *
       * @param {number} scalar - The scalar to divide.
       * @return {Vector3} A reference to this vector.
       */
      divideScalar(scalar) {
        return this.multiplyScalar(1 / scalar);
      }
      /**
       * If this vector's x, y or z value is greater than the given vector's x, y or z
       * value, replace that value with the corresponding min value.
       *
       * @param {Vector3} v - The vector.
       * @return {Vector3} A reference to this vector.
       */
      min(v) {
        this.x = Math.min(this.x, v.x);
        this.y = Math.min(this.y, v.y);
        this.z = Math.min(this.z, v.z);
        return this;
      }
      /**
       * If this vector's x, y or z value is less than the given vector's x, y or z
       * value, replace that value with the corresponding max value.
       *
       * @param {Vector3} v - The vector.
       * @return {Vector3} A reference to this vector.
       */
      max(v) {
        this.x = Math.max(this.x, v.x);
        this.y = Math.max(this.y, v.y);
        this.z = Math.max(this.z, v.z);
        return this;
      }
      /**
       * If this vector's x, y or z value is greater than the max vector's x, y or z
       * value, it is replaced by the corresponding value.
       * If this vector's x, y or z value is less than the min vector's x, y or z value,
       * it is replaced by the corresponding value.
       *
       * @param {Vector3} min - The minimum x, y and z values.
       * @param {Vector3} max - The maximum x, y and z values in the desired range.
       * @return {Vector3} A reference to this vector.
       */
      clamp(min, max) {
        this.x = clamp2(this.x, min.x, max.x);
        this.y = clamp2(this.y, min.y, max.y);
        this.z = clamp2(this.z, min.z, max.z);
        return this;
      }
      /**
       * If this vector's x, y or z values are greater than the max value, they are
       * replaced by the max value.
       * If this vector's x, y or z values are less than the min value, they are
       * replaced by the min value.
       *
       * @param {number} minVal - The minimum value the components will be clamped to.
       * @param {number} maxVal - The maximum value the components will be clamped to.
       * @return {Vector3} A reference to this vector.
       */
      clampScalar(minVal, maxVal) {
        this.x = clamp2(this.x, minVal, maxVal);
        this.y = clamp2(this.y, minVal, maxVal);
        this.z = clamp2(this.z, minVal, maxVal);
        return this;
      }
      /**
       * If this vector's length is greater than the max value, it is replaced by
       * the max value.
       * If this vector's length is less than the min value, it is replaced by the
       * min value.
       *
       * @param {number} min - The minimum value the vector length will be clamped to.
       * @param {number} max - The maximum value the vector length will be clamped to.
       * @return {Vector3} A reference to this vector.
       */
      clampLength(min, max) {
        const length2 = this.length();
        return this.divideScalar(length2 || 1).multiplyScalar(clamp2(length2, min, max));
      }
      /**
       * The components of this vector are rounded down to the nearest integer value.
       *
       * @return {Vector3} A reference to this vector.
       */
      floor() {
        this.x = Math.floor(this.x);
        this.y = Math.floor(this.y);
        this.z = Math.floor(this.z);
        return this;
      }
      /**
       * The components of this vector are rounded up to the nearest integer value.
       *
       * @return {Vector3} A reference to this vector.
       */
      ceil() {
        this.x = Math.ceil(this.x);
        this.y = Math.ceil(this.y);
        this.z = Math.ceil(this.z);
        return this;
      }
      /**
       * The components of this vector are rounded to the nearest integer value
       *
       * @return {Vector3} A reference to this vector.
       */
      round() {
        this.x = Math.round(this.x);
        this.y = Math.round(this.y);
        this.z = Math.round(this.z);
        return this;
      }
      /**
       * The components of this vector are rounded towards zero (up if negative,
       * down if positive) to an integer value.
       *
       * @return {Vector3} A reference to this vector.
       */
      roundToZero() {
        this.x = Math.trunc(this.x);
        this.y = Math.trunc(this.y);
        this.z = Math.trunc(this.z);
        return this;
      }
      /**
       * Inverts this vector - i.e. sets x = -x, y = -y and z = -z.
       *
       * @return {Vector3} A reference to this vector.
       */
      negate() {
        this.x = -this.x;
        this.y = -this.y;
        this.z = -this.z;
        return this;
      }
      /**
       * Calculates the dot product of the given vector with this instance.
       *
       * @param {Vector3} v - The vector to compute the dot product with.
       * @return {number} The result of the dot product.
       */
      dot(v) {
        return this.x * v.x + this.y * v.y + this.z * v.z;
      }
      // TODO lengthSquared?
      /**
       * Computes the square of the Euclidean length (straight-line length) from
       * (0, 0, 0) to (x, y, z). If you are comparing the lengths of vectors, you should
       * compare the length squared instead as it is slightly more efficient to calculate.
       *
       * @return {number} The square length of this vector.
       */
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
      }
      /**
       * Computes the  Euclidean length (straight-line length) from (0, 0, 0) to (x, y, z).
       *
       * @return {number} The length of this vector.
       */
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
      }
      /**
       * Computes the Manhattan length of this vector.
       *
       * @return {number} The length of this vector.
       */
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
      }
      /**
       * Converts this vector to a unit vector - that is, sets it equal to a vector
       * with the same direction as this one, but with a vector length of `1`.
       *
       * @return {Vector3} A reference to this vector.
       */
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      /**
       * Sets this vector to a vector with the same direction as this one, but
       * with the specified length.
       *
       * @param {number} length - The new length of this vector.
       * @return {Vector3} A reference to this vector.
       */
      setLength(length2) {
        return this.normalize().multiplyScalar(length2);
      }
      /**
       * Linearly interpolates between the given vector and this instance, where
       * alpha is the percent distance along the line - alpha = 0 will be this
       * vector, and alpha = 1 will be the given one.
       *
       * @param {Vector3} v - The vector to interpolate towards.
       * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
       * @return {Vector3} A reference to this vector.
       */
      lerp(v, alpha) {
        this.x += (v.x - this.x) * alpha;
        this.y += (v.y - this.y) * alpha;
        this.z += (v.z - this.z) * alpha;
        return this;
      }
      /**
       * Linearly interpolates between the given vectors, where alpha is the percent
       * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
       * be the second one. The result is stored in this instance.
       *
       * @param {Vector3} v1 - The first vector.
       * @param {Vector3} v2 - The second vector.
       * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
       * @return {Vector3} A reference to this vector.
       */
      lerpVectors(v1, v2, alpha) {
        this.x = v1.x + (v2.x - v1.x) * alpha;
        this.y = v1.y + (v2.y - v1.y) * alpha;
        this.z = v1.z + (v2.z - v1.z) * alpha;
        return this;
      }
      /**
       * Calculates the cross product of the given vector with this instance.
       *
       * @param {Vector3} v - The vector to compute the cross product with.
       * @return {Vector3} The result of the cross product.
       */
      cross(v) {
        return this.crossVectors(this, v);
      }
      /**
       * Calculates the cross product of the given vectors and stores the result
       * in this instance.
       *
       * @param {Vector3} a - The first vector.
       * @param {Vector3} b - The second vector.
       * @return {Vector3} A reference to this vector.
       */
      crossVectors(a, b) {
        const ax = a.x, ay = a.y, az = a.z;
        const bx = b.x, by = b.y, bz = b.z;
        this.x = ay * bz - az * by;
        this.y = az * bx - ax * bz;
        this.z = ax * by - ay * bx;
        return this;
      }
      /**
       * Projects this vector onto the given one.
       *
       * @param {Vector3} v - The vector to project to.
       * @return {Vector3} A reference to this vector.
       */
      projectOnVector(v) {
        const denominator = v.lengthSq();
        if (denominator === 0) return this.set(0, 0, 0);
        const scalar = v.dot(this) / denominator;
        return this.copy(v).multiplyScalar(scalar);
      }
      /**
       * Projects this vector onto a plane by subtracting this
       * vector projected onto the plane's normal from this vector.
       *
       * @param {Vector3} planeNormal - The plane normal.
       * @return {Vector3} A reference to this vector.
       */
      projectOnPlane(planeNormal) {
        _vector$c.copy(this).projectOnVector(planeNormal);
        return this.sub(_vector$c);
      }
      /**
       * Reflects this vector off a plane orthogonal to the given normal vector.
       *
       * @param {Vector3} normal - The (normalized) normal vector.
       * @return {Vector3} A reference to this vector.
       */
      reflect(normal) {
        return this.sub(_vector$c.copy(normal).multiplyScalar(2 * this.dot(normal)));
      }
      /**
       * Returns the angle between the given vector and this instance in radians.
       *
       * @param {Vector3} v - The vector to compute the angle with.
       * @return {number} The angle in radians.
       */
      angleTo(v) {
        const denominator = Math.sqrt(this.lengthSq() * v.lengthSq());
        if (denominator === 0) return Math.PI / 2;
        const theta = this.dot(v) / denominator;
        return Math.acos(clamp2(theta, -1, 1));
      }
      /**
       * Computes the distance from the given vector to this instance.
       *
       * @param {Vector3} v - The vector to compute the distance to.
       * @return {number} The distance.
       */
      distanceTo(v) {
        return Math.sqrt(this.distanceToSquared(v));
      }
      /**
       * Computes the squared distance from the given vector to this instance.
       * If you are just comparing the distance with another distance, you should compare
       * the distance squared instead as it is slightly more efficient to calculate.
       *
       * @param {Vector3} v - The vector to compute the squared distance to.
       * @return {number} The squared distance.
       */
      distanceToSquared(v) {
        const dx = this.x - v.x, dy = this.y - v.y, dz = this.z - v.z;
        return dx * dx + dy * dy + dz * dz;
      }
      /**
       * Computes the Manhattan distance from the given vector to this instance.
       *
       * @param {Vector3} v - The vector to compute the Manhattan distance to.
       * @return {number} The Manhattan distance.
       */
      manhattanDistanceTo(v) {
        return Math.abs(this.x - v.x) + Math.abs(this.y - v.y) + Math.abs(this.z - v.z);
      }
      /**
       * Sets the vector components from the given spherical coordinates.
       *
       * @param {Spherical} s - The spherical coordinates.
       * @return {Vector3} A reference to this vector.
       */
      setFromSpherical(s) {
        return this.setFromSphericalCoords(s.radius, s.phi, s.theta);
      }
      /**
       * Sets the vector components from the given spherical coordinates.
       *
       * @param {number} radius - The radius.
       * @param {number} phi - The phi angle in radians.
       * @param {number} theta - The theta angle in radians.
       * @return {Vector3} A reference to this vector.
       */
      setFromSphericalCoords(radius, phi, theta) {
        const sinPhiRadius = Math.sin(phi) * radius;
        this.x = sinPhiRadius * Math.sin(theta);
        this.y = Math.cos(phi) * radius;
        this.z = sinPhiRadius * Math.cos(theta);
        return this;
      }
      /**
       * Sets the vector components from the given cylindrical coordinates.
       *
       * @param {Cylindrical} c - The cylindrical coordinates.
       * @return {Vector3} A reference to this vector.
       */
      setFromCylindrical(c) {
        return this.setFromCylindricalCoords(c.radius, c.theta, c.y);
      }
      /**
       * Sets the vector components from the given cylindrical coordinates.
       *
       * @param {number} radius - The radius.
       * @param {number} theta - The theta angle in radians.
       * @param {number} y - The y value.
       * @return {Vector3} A reference to this vector.
       */
      setFromCylindricalCoords(radius, theta, y) {
        this.x = radius * Math.sin(theta);
        this.y = y;
        this.z = radius * Math.cos(theta);
        return this;
      }
      /**
       * Sets the vector components to the position elements of the
       * given transformation matrix.
       *
       * @param {Matrix4} m - The 4x4 matrix.
       * @return {Vector3} A reference to this vector.
       */
      setFromMatrixPosition(m2) {
        const e = m2.elements;
        this.x = e[12];
        this.y = e[13];
        this.z = e[14];
        return this;
      }
      /**
       * Sets the vector components to the scale elements of the
       * given transformation matrix.
       *
       * @param {Matrix4} m - The 4x4 matrix.
       * @return {Vector3} A reference to this vector.
       */
      setFromMatrixScale(m2) {
        const sx = this.setFromMatrixColumn(m2, 0).length();
        const sy = this.setFromMatrixColumn(m2, 1).length();
        const sz = this.setFromMatrixColumn(m2, 2).length();
        this.x = sx;
        this.y = sy;
        this.z = sz;
        return this;
      }
      /**
       * Sets the vector components from the specified matrix column.
       *
       * @param {Matrix4} m - The 4x4 matrix.
       * @param {number} index - The column index.
       * @return {Vector3} A reference to this vector.
       */
      setFromMatrixColumn(m2, index) {
        return this.fromArray(m2.elements, index * 4);
      }
      /**
       * Sets the vector components from the specified matrix column.
       *
       * @param {Matrix3} m - The 3x3 matrix.
       * @param {number} index - The column index.
       * @return {Vector3} A reference to this vector.
       */
      setFromMatrix3Column(m2, index) {
        return this.fromArray(m2.elements, index * 3);
      }
      /**
       * Sets the vector components from the given Euler angles.
       *
       * @param {Euler} e - The Euler angles to set.
       * @return {Vector3} A reference to this vector.
       */
      setFromEuler(e) {
        this.x = e._x;
        this.y = e._y;
        this.z = e._z;
        return this;
      }
      /**
       * Sets the vector components from the RGB components of the
       * given color.
       *
       * @param {Color} c - The color to set.
       * @return {Vector3} A reference to this vector.
       */
      setFromColor(c) {
        this.x = c.r;
        this.y = c.g;
        this.z = c.b;
        return this;
      }
      /**
       * Returns `true` if this vector is equal with the given one.
       *
       * @param {Vector3} v - The vector to test for equality.
       * @return {boolean} Whether this vector is equal with the given one.
       */
      equals(v) {
        return v.x === this.x && v.y === this.y && v.z === this.z;
      }
      /**
       * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`
       * and z value to be `array[ offset + 2 ]`.
       *
       * @param {Array<number>} array - An array holding the vector component values.
       * @param {number} [offset=0] - The offset into the array.
       * @return {Vector3} A reference to this vector.
       */
      fromArray(array, offset = 0) {
        this.x = array[offset];
        this.y = array[offset + 1];
        this.z = array[offset + 2];
        return this;
      }
      /**
       * Writes the components of this vector to the given array. If no array is provided,
       * the method returns a new instance.
       *
       * @param {Array<number>} [array=[]] - The target array holding the vector components.
       * @param {number} [offset=0] - Index of the first element in the array.
       * @return {Array<number>} The vector components.
       */
      toArray(array = [], offset = 0) {
        array[offset] = this.x;
        array[offset + 1] = this.y;
        array[offset + 2] = this.z;
        return array;
      }
      /**
       * Sets the components of this vector from the given buffer attribute.
       *
       * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
       * @param {number} index - The index into the attribute.
       * @return {Vector3} A reference to this vector.
       */
      fromBufferAttribute(attribute, index) {
        this.x = attribute.getX(index);
        this.y = attribute.getY(index);
        this.z = attribute.getZ(index);
        return this;
      }
      /**
       * Sets each component of this vector to a pseudo-random value between `0` and
       * `1`, excluding `1`.
       *
       * @return {Vector3} A reference to this vector.
       */
      random() {
        this.x = Math.random();
        this.y = Math.random();
        this.z = Math.random();
        return this;
      }
      /**
       * Sets this vector to a uniformly random point on a unit sphere.
       *
       * @return {Vector3} A reference to this vector.
       */
      randomDirection() {
        const theta = Math.random() * Math.PI * 2;
        const u = Math.random() * 2 - 1;
        const c = Math.sqrt(1 - u * u);
        this.x = c * Math.cos(theta);
        this.y = u;
        this.z = c * Math.sin(theta);
        return this;
      }
      *[Symbol.iterator]() {
        yield this.x;
        yield this.y;
        yield this.z;
      }
    };
    _vector$c = /* @__PURE__ */ new Vector3();
    _quaternion$4 = /* @__PURE__ */ new Quaternion();
    Matrix3 = class _Matrix3 {
      /**
       * Constructs a new 3x3 matrix. The arguments are supposed to be
       * in row-major order. If no arguments are provided, the constructor
       * initializes the matrix as an identity matrix.
       *
       * @param {number} [n11] - 1-1 matrix element.
       * @param {number} [n12] - 1-2 matrix element.
       * @param {number} [n13] - 1-3 matrix element.
       * @param {number} [n21] - 2-1 matrix element.
       * @param {number} [n22] - 2-2 matrix element.
       * @param {number} [n23] - 2-3 matrix element.
       * @param {number} [n31] - 3-1 matrix element.
       * @param {number} [n32] - 3-2 matrix element.
       * @param {number} [n33] - 3-3 matrix element.
       */
      constructor(n11, n12, n13, n21, n22, n23, n31, n32, n33) {
        _Matrix3.prototype.isMatrix3 = true;
        this.elements = [
          1,
          0,
          0,
          0,
          1,
          0,
          0,
          0,
          1
        ];
        if (n11 !== void 0) {
          this.set(n11, n12, n13, n21, n22, n23, n31, n32, n33);
        }
      }
      /**
       * Sets the elements of the matrix.The arguments are supposed to be
       * in row-major order.
       *
       * @param {number} [n11] - 1-1 matrix element.
       * @param {number} [n12] - 1-2 matrix element.
       * @param {number} [n13] - 1-3 matrix element.
       * @param {number} [n21] - 2-1 matrix element.
       * @param {number} [n22] - 2-2 matrix element.
       * @param {number} [n23] - 2-3 matrix element.
       * @param {number} [n31] - 3-1 matrix element.
       * @param {number} [n32] - 3-2 matrix element.
       * @param {number} [n33] - 3-3 matrix element.
       * @return {Matrix3} A reference to this matrix.
       */
      set(n11, n12, n13, n21, n22, n23, n31, n32, n33) {
        const te = this.elements;
        te[0] = n11;
        te[1] = n21;
        te[2] = n31;
        te[3] = n12;
        te[4] = n22;
        te[5] = n32;
        te[6] = n13;
        te[7] = n23;
        te[8] = n33;
        return this;
      }
      /**
       * Sets this matrix to the 3x3 identity matrix.
       *
       * @return {Matrix3} A reference to this matrix.
       */
      identity() {
        this.set(
          1,
          0,
          0,
          0,
          1,
          0,
          0,
          0,
          1
        );
        return this;
      }
      /**
       * Copies the values of the given matrix to this instance.
       *
       * @param {Matrix3} m - The matrix to copy.
       * @return {Matrix3} A reference to this matrix.
       */
      copy(m2) {
        const te = this.elements;
        const me = m2.elements;
        te[0] = me[0];
        te[1] = me[1];
        te[2] = me[2];
        te[3] = me[3];
        te[4] = me[4];
        te[5] = me[5];
        te[6] = me[6];
        te[7] = me[7];
        te[8] = me[8];
        return this;
      }
      /**
       * Extracts the basis of this matrix into the three axis vectors provided.
       *
       * @param {Vector3} xAxis - The basis's x axis.
       * @param {Vector3} yAxis - The basis's y axis.
       * @param {Vector3} zAxis - The basis's z axis.
       * @return {Matrix3} A reference to this matrix.
       */
      extractBasis(xAxis, yAxis, zAxis) {
        xAxis.setFromMatrix3Column(this, 0);
        yAxis.setFromMatrix3Column(this, 1);
        zAxis.setFromMatrix3Column(this, 2);
        return this;
      }
      /**
       * Set this matrix to the upper 3x3 matrix of the given 4x4 matrix.
       *
       * @param {Matrix4} m - The 4x4 matrix.
       * @return {Matrix3} A reference to this matrix.
       */
      setFromMatrix4(m2) {
        const me = m2.elements;
        this.set(
          me[0],
          me[4],
          me[8],
          me[1],
          me[5],
          me[9],
          me[2],
          me[6],
          me[10]
        );
        return this;
      }
      /**
       * Post-multiplies this matrix by the given 3x3 matrix.
       *
       * @param {Matrix3} m - The matrix to multiply with.
       * @return {Matrix3} A reference to this matrix.
       */
      multiply(m2) {
        return this.multiplyMatrices(this, m2);
      }
      /**
       * Pre-multiplies this matrix by the given 3x3 matrix.
       *
       * @param {Matrix3} m - The matrix to multiply with.
       * @return {Matrix3} A reference to this matrix.
       */
      premultiply(m2) {
        return this.multiplyMatrices(m2, this);
      }
      /**
       * Multiples the given 3x3 matrices and stores the result
       * in this matrix.
       *
       * @param {Matrix3} a - The first matrix.
       * @param {Matrix3} b - The second matrix.
       * @return {Matrix3} A reference to this matrix.
       */
      multiplyMatrices(a, b) {
        const ae = a.elements;
        const be = b.elements;
        const te = this.elements;
        const a11 = ae[0], a12 = ae[3], a13 = ae[6];
        const a21 = ae[1], a22 = ae[4], a23 = ae[7];
        const a31 = ae[2], a32 = ae[5], a33 = ae[8];
        const b11 = be[0], b12 = be[3], b13 = be[6];
        const b21 = be[1], b22 = be[4], b23 = be[7];
        const b31 = be[2], b32 = be[5], b33 = be[8];
        te[0] = a11 * b11 + a12 * b21 + a13 * b31;
        te[3] = a11 * b12 + a12 * b22 + a13 * b32;
        te[6] = a11 * b13 + a12 * b23 + a13 * b33;
        te[1] = a21 * b11 + a22 * b21 + a23 * b31;
        te[4] = a21 * b12 + a22 * b22 + a23 * b32;
        te[7] = a21 * b13 + a22 * b23 + a23 * b33;
        te[2] = a31 * b11 + a32 * b21 + a33 * b31;
        te[5] = a31 * b12 + a32 * b22 + a33 * b32;
        te[8] = a31 * b13 + a32 * b23 + a33 * b33;
        return this;
      }
      /**
       * Multiplies every component of the matrix by the given scalar.
       *
       * @param {number} s - The scalar.
       * @return {Matrix3} A reference to this matrix.
       */
      multiplyScalar(s) {
        const te = this.elements;
        te[0] *= s;
        te[3] *= s;
        te[6] *= s;
        te[1] *= s;
        te[4] *= s;
        te[7] *= s;
        te[2] *= s;
        te[5] *= s;
        te[8] *= s;
        return this;
      }
      /**
       * Computes and returns the determinant of this matrix.
       *
       * @return {number} The determinant.
       */
      determinant() {
        const te = this.elements;
        const a = te[0], b = te[1], c = te[2], d = te[3], e = te[4], f = te[5], g = te[6], h = te[7], i = te[8];
        return a * e * i - a * f * h - b * d * i + b * f * g + c * d * h - c * e * g;
      }
      /**
       * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
       * You can not invert with a determinant of zero. If you attempt this, the method produces
       * a zero matrix instead.
       *
       * @return {Matrix3} A reference to this matrix.
       */
      invert() {
        const te = this.elements, n11 = te[0], n21 = te[1], n31 = te[2], n12 = te[3], n22 = te[4], n32 = te[5], n13 = te[6], n23 = te[7], n33 = te[8], t11 = n33 * n22 - n32 * n23, t12 = n32 * n13 - n33 * n12, t13 = n23 * n12 - n22 * n13, det = n11 * t11 + n21 * t12 + n31 * t13;
        if (det === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
        const detInv = 1 / det;
        te[0] = t11 * detInv;
        te[1] = (n31 * n23 - n33 * n21) * detInv;
        te[2] = (n32 * n21 - n31 * n22) * detInv;
        te[3] = t12 * detInv;
        te[4] = (n33 * n11 - n31 * n13) * detInv;
        te[5] = (n31 * n12 - n32 * n11) * detInv;
        te[6] = t13 * detInv;
        te[7] = (n21 * n13 - n23 * n11) * detInv;
        te[8] = (n22 * n11 - n21 * n12) * detInv;
        return this;
      }
      /**
       * Transposes this matrix in place.
       *
       * @return {Matrix3} A reference to this matrix.
       */
      transpose() {
        let tmp;
        const m2 = this.elements;
        tmp = m2[1];
        m2[1] = m2[3];
        m2[3] = tmp;
        tmp = m2[2];
        m2[2] = m2[6];
        m2[6] = tmp;
        tmp = m2[5];
        m2[5] = m2[7];
        m2[7] = tmp;
        return this;
      }
      /**
       * Computes the normal matrix which is the inverse transpose of the upper
       * left 3x3 portion of the given 4x4 matrix.
       *
       * @param {Matrix4} matrix4 - The 4x4 matrix.
       * @return {Matrix3} A reference to this matrix.
       */
      getNormalMatrix(matrix4) {
        return this.setFromMatrix4(matrix4).invert().transpose();
      }
      /**
       * Transposes this matrix into the supplied array, and returns itself unchanged.
       *
       * @param {Array<number>} r - An array to store the transposed matrix elements.
       * @return {Matrix3} A reference to this matrix.
       */
      transposeIntoArray(r) {
        const m2 = this.elements;
        r[0] = m2[0];
        r[1] = m2[3];
        r[2] = m2[6];
        r[3] = m2[1];
        r[4] = m2[4];
        r[5] = m2[7];
        r[6] = m2[2];
        r[7] = m2[5];
        r[8] = m2[8];
        return this;
      }
      /**
       * Sets the UV transform matrix from offset, repeat, rotation, and center.
       *
       * @param {number} tx - Offset x.
       * @param {number} ty - Offset y.
       * @param {number} sx - Repeat x.
       * @param {number} sy - Repeat y.
       * @param {number} rotation - Rotation, in radians. Positive values rotate counterclockwise.
       * @param {number} cx - Center x of rotation.
       * @param {number} cy - Center y of rotation
       * @return {Matrix3} A reference to this matrix.
       */
      setUvTransform(tx, ty, sx, sy, rotation, cx, cy) {
        const c = Math.cos(rotation);
        const s = Math.sin(rotation);
        this.set(
          sx * c,
          sx * s,
          -sx * (c * cx + s * cy) + cx + tx,
          -sy * s,
          sy * c,
          -sy * (-s * cx + c * cy) + cy + ty,
          0,
          0,
          1
        );
        return this;
      }
      /**
       * Scales this matrix with the given scalar values.
       *
       * @param {number} sx - The amount to scale in the X axis.
       * @param {number} sy - The amount to scale in the Y axis.
       * @return {Matrix3} A reference to this matrix.
       */
      scale(sx, sy) {
        this.premultiply(_m3.makeScale(sx, sy));
        return this;
      }
      /**
       * Rotates this matrix by the given angle.
       *
       * @param {number} theta - The rotation in radians.
       * @return {Matrix3} A reference to this matrix.
       */
      rotate(theta) {
        this.premultiply(_m3.makeRotation(-theta));
        return this;
      }
      /**
       * Translates this matrix by the given scalar values.
       *
       * @param {number} tx - The amount to translate in the X axis.
       * @param {number} ty - The amount to translate in the Y axis.
       * @return {Matrix3} A reference to this matrix.
       */
      translate(tx, ty) {
        this.premultiply(_m3.makeTranslation(tx, ty));
        return this;
      }
      // for 2D Transforms
      /**
       * Sets this matrix as a 2D translation transform.
       *
       * @param {number|Vector2} x - The amount to translate in the X axis or alternatively a translation vector.
       * @param {number} y - The amount to translate in the Y axis.
       * @return {Matrix3} A reference to this matrix.
       */
      makeTranslation(x, y) {
        if (x.isVector2) {
          this.set(
            1,
            0,
            x.x,
            0,
            1,
            x.y,
            0,
            0,
            1
          );
        } else {
          this.set(
            1,
            0,
            x,
            0,
            1,
            y,
            0,
            0,
            1
          );
        }
        return this;
      }
      /**
       * Sets this matrix as a 2D rotational transformation.
       *
       * @param {number} theta - The rotation in radians.
       * @return {Matrix3} A reference to this matrix.
       */
      makeRotation(theta) {
        const c = Math.cos(theta);
        const s = Math.sin(theta);
        this.set(
          c,
          -s,
          0,
          s,
          c,
          0,
          0,
          0,
          1
        );
        return this;
      }
      /**
       * Sets this matrix as a 2D scale transform.
       *
       * @param {number} x - The amount to scale in the X axis.
       * @param {number} y - The amount to scale in the Y axis.
       * @return {Matrix3} A reference to this matrix.
       */
      makeScale(x, y) {
        this.set(
          x,
          0,
          0,
          0,
          y,
          0,
          0,
          0,
          1
        );
        return this;
      }
      /**
       * Returns `true` if this matrix is equal with the given one.
       *
       * @param {Matrix3} matrix - The matrix to test for equality.
       * @return {boolean} Whether this matrix is equal with the given one.
       */
      equals(matrix) {
        const te = this.elements;
        const me = matrix.elements;
        for (let i = 0; i < 9; i++) {
          if (te[i] !== me[i]) return false;
        }
        return true;
      }
      /**
       * Sets the elements of the matrix from the given array.
       *
       * @param {Array<number>} array - The matrix elements in column-major order.
       * @param {number} [offset=0] - Index of the first element in the array.
       * @return {Matrix3} A reference to this matrix.
       */
      fromArray(array, offset = 0) {
        for (let i = 0; i < 9; i++) {
          this.elements[i] = array[i + offset];
        }
        return this;
      }
      /**
       * Writes the elements of this matrix to the given array. If no array is provided,
       * the method returns a new instance.
       *
       * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
       * @param {number} [offset=0] - Index of the first element in the array.
       * @return {Array<number>} The matrix elements in column-major order.
       */
      toArray(array = [], offset = 0) {
        const te = this.elements;
        array[offset] = te[0];
        array[offset + 1] = te[1];
        array[offset + 2] = te[2];
        array[offset + 3] = te[3];
        array[offset + 4] = te[4];
        array[offset + 5] = te[5];
        array[offset + 6] = te[6];
        array[offset + 7] = te[7];
        array[offset + 8] = te[8];
        return array;
      }
      /**
       * Returns a matrix with copied values from this instance.
       *
       * @return {Matrix3} A clone of this instance.
       */
      clone() {
        return new this.constructor().fromArray(this.elements);
      }
    };
    _m3 = /* @__PURE__ */ new Matrix3();
    _cache = {};
    LINEAR_REC709_TO_XYZ = /* @__PURE__ */ new Matrix3().set(
      0.4123908,
      0.3575843,
      0.1804808,
      0.212639,
      0.7151687,
      0.0721923,
      0.0193308,
      0.1191948,
      0.9505322
    );
    XYZ_TO_LINEAR_REC709 = /* @__PURE__ */ new Matrix3().set(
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
    ColorManagement = /* @__PURE__ */ createColorManagement();
    ImageUtils = class {
      /**
       * Returns a data URI containing a representation of the given image.
       *
       * @param {(HTMLImageElement|HTMLCanvasElement)} image - The image object.
       * @param {string} [type='image/png'] - Indicates the image format.
       * @return {string} The data URI.
       */
      static getDataURL(image, type = "image/png") {
        if (/^data:/i.test(image.src)) {
          return image.src;
        }
        if (typeof HTMLCanvasElement === "undefined") {
          return image.src;
        }
        let canvas;
        if (image instanceof HTMLCanvasElement) {
          canvas = image;
        } else {
          if (_canvas === void 0) _canvas = createElementNS("canvas");
          _canvas.width = image.width;
          _canvas.height = image.height;
          const context = _canvas.getContext("2d");
          if (image instanceof ImageData) {
            context.putImageData(image, 0, 0);
          } else {
            context.drawImage(image, 0, 0, image.width, image.height);
          }
          canvas = _canvas;
        }
        return canvas.toDataURL(type);
      }
      /**
       * Converts the given sRGB image data to linear color space.
       *
       * @param {(HTMLImageElement|HTMLCanvasElement|ImageBitmap|Object)} image - The image object.
       * @return {HTMLCanvasElement|Object} The converted image.
       */
      static sRGBToLinear(image) {
        if (typeof HTMLImageElement !== "undefined" && image instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && image instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap) {
          const canvas = createElementNS("canvas");
          canvas.width = image.width;
          canvas.height = image.height;
          const context = canvas.getContext("2d");
          context.drawImage(image, 0, 0, image.width, image.height);
          const imageData = context.getImageData(0, 0, image.width, image.height);
          const data = imageData.data;
          for (let i = 0; i < data.length; i++) {
            data[i] = SRGBToLinear(data[i] / 255) * 255;
          }
          context.putImageData(imageData, 0, 0);
          return canvas;
        } else if (image.data) {
          const data = image.data.slice(0);
          for (let i = 0; i < data.length; i++) {
            if (data instanceof Uint8Array || data instanceof Uint8ClampedArray) {
              data[i] = Math.floor(SRGBToLinear(data[i] / 255) * 255);
            } else {
              data[i] = SRGBToLinear(data[i]);
            }
          }
          return {
            data,
            width: image.width,
            height: image.height
          };
        } else {
          console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.");
          return image;
        }
      }
    };
    _sourceId = 0;
    Source = class {
      /**
       * Constructs a new video texture.
       *
       * @param {any} [data=null] - The data definition of a texture.
       */
      constructor(data = null) {
        this.isSource = true;
        Object.defineProperty(this, "id", { value: _sourceId++ });
        this.uuid = generateUUID();
        this.data = data;
        this.dataReady = true;
        this.version = 0;
      }
      /**
       * Returns the dimensions of the source into the given target vector.
       *
       * @param {(Vector2|Vector3)} target - The target object the result is written into.
       * @return {(Vector2|Vector3)} The dimensions of the source.
       */
      getSize(target) {
        const data = this.data;
        if (typeof HTMLVideoElement !== "undefined" && data instanceof HTMLVideoElement) {
          target.set(data.videoWidth, data.videoHeight, 0);
        } else if (data instanceof VideoFrame) {
          target.set(data.displayHeight, data.displayWidth, 0);
        } else if (data !== null) {
          target.set(data.width, data.height, data.depth || 0);
        } else {
          target.set(0, 0, 0);
        }
        return target;
      }
      /**
       * When the property is set to `true`, the engine allocates the memory
       * for the texture (if necessary) and triggers the actual texture upload
       * to the GPU next time the source is used.
       *
       * @type {boolean}
       * @default false
       * @param {boolean} value
       */
      set needsUpdate(value) {
        if (value === true) this.version++;
      }
      /**
       * Serializes the source into JSON.
       *
       * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
       * @return {Object} A JSON object representing the serialized source.
       * @see {@link ObjectLoader#parse}
       */
      toJSON(meta) {
        const isRootObject = meta === void 0 || typeof meta === "string";
        if (!isRootObject && meta.images[this.uuid] !== void 0) {
          return meta.images[this.uuid];
        }
        const output = {
          uuid: this.uuid,
          url: ""
        };
        const data = this.data;
        if (data !== null) {
          let url;
          if (Array.isArray(data)) {
            url = [];
            for (let i = 0, l = data.length; i < l; i++) {
              if (data[i].isDataTexture) {
                url.push(serializeImage(data[i].image));
              } else {
                url.push(serializeImage(data[i]));
              }
            }
          } else {
            url = serializeImage(data);
          }
          output.url = url;
        }
        if (!isRootObject) {
          meta.images[this.uuid] = output;
        }
        return output;
      }
    };
    _textureId = 0;
    _tempVec3 = /* @__PURE__ */ new Vector3();
    Texture = class _Texture extends EventDispatcher {
      /**
       * Constructs a new texture.
       *
       * @param {?Object} [image=Texture.DEFAULT_IMAGE] - The image holding the texture data.
       * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
       * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
       * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
       * @param {number} [magFilter=LinearFilter] - The mag filter value.
       * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
       * @param {number} [format=RGBAFormat] - The texture format.
       * @param {number} [type=UnsignedByteType] - The texture type.
       * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
       * @param {string} [colorSpace=NoColorSpace] - The color space.
       */
      constructor(image = _Texture.DEFAULT_IMAGE, mapping = _Texture.DEFAULT_MAPPING, wrapS = ClampToEdgeWrapping, wrapT = ClampToEdgeWrapping, magFilter = LinearFilter, minFilter = LinearMipmapLinearFilter, format = RGBAFormat, type = UnsignedByteType, anisotropy = _Texture.DEFAULT_ANISOTROPY, colorSpace = NoColorSpace) {
        super();
        this.isTexture = true;
        Object.defineProperty(this, "id", { value: _textureId++ });
        this.uuid = generateUUID();
        this.name = "";
        this.source = new Source(image);
        this.mipmaps = [];
        this.mapping = mapping;
        this.channel = 0;
        this.wrapS = wrapS;
        this.wrapT = wrapT;
        this.magFilter = magFilter;
        this.minFilter = minFilter;
        this.anisotropy = anisotropy;
        this.format = format;
        this.internalFormat = null;
        this.type = type;
        this.offset = new Vector2(0, 0);
        this.repeat = new Vector2(1, 1);
        this.center = new Vector2(0, 0);
        this.rotation = 0;
        this.matrixAutoUpdate = true;
        this.matrix = new Matrix3();
        this.generateMipmaps = true;
        this.premultiplyAlpha = false;
        this.flipY = true;
        this.unpackAlignment = 4;
        this.colorSpace = colorSpace;
        this.userData = {};
        this.updateRanges = [];
        this.version = 0;
        this.onUpdate = null;
        this.renderTarget = null;
        this.isRenderTargetTexture = false;
        this.isArrayTexture = image && image.depth && image.depth > 1 ? true : false;
        this.pmremVersion = 0;
      }
      /**
       * The width of the texture in pixels.
       */
      get width() {
        return this.source.getSize(_tempVec3).x;
      }
      /**
       * The height of the texture in pixels.
       */
      get height() {
        return this.source.getSize(_tempVec3).y;
      }
      /**
       * The depth of the texture in pixels.
       */
      get depth() {
        return this.source.getSize(_tempVec3).z;
      }
      /**
       * The image object holding the texture data.
       *
       * @type {?Object}
       */
      get image() {
        return this.source.data;
      }
      set image(value = null) {
        this.source.data = value;
      }
      /**
       * Updates the texture transformation matrix from the from the properties {@link Texture#offset},
       * {@link Texture#repeat}, {@link Texture#rotation}, and {@link Texture#center}.
       */
      updateMatrix() {
        this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
      }
      /**
       * Adds a range of data in the data texture to be updated on the GPU.
       *
       * @param {number} start - Position at which to start update.
       * @param {number} count - The number of components to update.
       */
      addUpdateRange(start, count) {
        this.updateRanges.push({ start, count });
      }
      /**
       * Clears the update ranges.
       */
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      /**
       * Returns a new texture with copied values from this instance.
       *
       * @return {Texture} A clone of this instance.
       */
      clone() {
        return new this.constructor().copy(this);
      }
      /**
       * Copies the values of the given texture to this instance.
       *
       * @param {Texture} source - The texture to copy.
       * @return {Texture} A reference to this instance.
       */
      copy(source) {
        this.name = source.name;
        this.source = source.source;
        this.mipmaps = source.mipmaps.slice(0);
        this.mapping = source.mapping;
        this.channel = source.channel;
        this.wrapS = source.wrapS;
        this.wrapT = source.wrapT;
        this.magFilter = source.magFilter;
        this.minFilter = source.minFilter;
        this.anisotropy = source.anisotropy;
        this.format = source.format;
        this.internalFormat = source.internalFormat;
        this.type = source.type;
        this.offset.copy(source.offset);
        this.repeat.copy(source.repeat);
        this.center.copy(source.center);
        this.rotation = source.rotation;
        this.matrixAutoUpdate = source.matrixAutoUpdate;
        this.matrix.copy(source.matrix);
        this.generateMipmaps = source.generateMipmaps;
        this.premultiplyAlpha = source.premultiplyAlpha;
        this.flipY = source.flipY;
        this.unpackAlignment = source.unpackAlignment;
        this.colorSpace = source.colorSpace;
        this.renderTarget = source.renderTarget;
        this.isRenderTargetTexture = source.isRenderTargetTexture;
        this.isArrayTexture = source.isArrayTexture;
        this.userData = JSON.parse(JSON.stringify(source.userData));
        this.needsUpdate = true;
        return this;
      }
      /**
       * Sets this texture's properties based on `values`.
       * @param {Object} values - A container with texture parameters.
       */
      setValues(values) {
        for (const key in values) {
          const newValue = values[key];
          if (newValue === void 0) {
            console.warn(`THREE.Texture.setValues(): parameter '${key}' has value of undefined.`);
            continue;
          }
          const currentValue = this[key];
          if (currentValue === void 0) {
            console.warn(`THREE.Texture.setValues(): property '${key}' does not exist.`);
            continue;
          }
          if (currentValue && newValue && (currentValue.isVector2 && newValue.isVector2)) {
            currentValue.copy(newValue);
          } else if (currentValue && newValue && (currentValue.isVector3 && newValue.isVector3)) {
            currentValue.copy(newValue);
          } else if (currentValue && newValue && (currentValue.isMatrix3 && newValue.isMatrix3)) {
            currentValue.copy(newValue);
          } else {
            this[key] = newValue;
          }
        }
      }
      /**
       * Serializes the texture into JSON.
       *
       * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
       * @return {Object} A JSON object representing the serialized texture.
       * @see {@link ObjectLoader#parse}
       */
      toJSON(meta) {
        const isRootObject = meta === void 0 || typeof meta === "string";
        if (!isRootObject && meta.textures[this.uuid] !== void 0) {
          return meta.textures[this.uuid];
        }
        const output = {
          metadata: {
            version: 4.7,
            type: "Texture",
            generator: "Texture.toJSON"
          },
          uuid: this.uuid,
          name: this.name,
          image: this.source.toJSON(meta).uuid,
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
        if (Object.keys(this.userData).length > 0) output.userData = this.userData;
        if (!isRootObject) {
          meta.textures[this.uuid] = output;
        }
        return output;
      }
      /**
       * Frees the GPU-related resources allocated by this instance. Call this
       * method whenever this instance is no longer used in your app.
       *
       * @fires Texture#dispose
       */
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      /**
       * Transforms the given uv vector with the textures uv transformation matrix.
       *
       * @param {Vector2} uv - The uv vector.
       * @return {Vector2} The transformed uv vector.
       */
      transformUv(uv) {
        if (this.mapping !== UVMapping) return uv;
        uv.applyMatrix3(this.matrix);
        if (uv.x < 0 || uv.x > 1) {
          switch (this.wrapS) {
            case RepeatWrapping:
              uv.x = uv.x - Math.floor(uv.x);
              break;
            case ClampToEdgeWrapping:
              uv.x = uv.x < 0 ? 0 : 1;
              break;
            case MirroredRepeatWrapping:
              if (Math.abs(Math.floor(uv.x) % 2) === 1) {
                uv.x = Math.ceil(uv.x) - uv.x;
              } else {
                uv.x = uv.x - Math.floor(uv.x);
              }
              break;
          }
        }
        if (uv.y < 0 || uv.y > 1) {
          switch (this.wrapT) {
            case RepeatWrapping:
              uv.y = uv.y - Math.floor(uv.y);
              break;
            case ClampToEdgeWrapping:
              uv.y = uv.y < 0 ? 0 : 1;
              break;
            case MirroredRepeatWrapping:
              if (Math.abs(Math.floor(uv.y) % 2) === 1) {
                uv.y = Math.ceil(uv.y) - uv.y;
              } else {
                uv.y = uv.y - Math.floor(uv.y);
              }
              break;
          }
        }
        if (this.flipY) {
          uv.y = 1 - uv.y;
        }
        return uv;
      }
      /**
       * Setting this property to `true` indicates the engine the texture
       * must be updated in the next render. This triggers a texture upload
       * to the GPU and ensures correct texture parameter configuration.
       *
       * @type {boolean}
       * @default false
       * @param {boolean} value
       */
      set needsUpdate(value) {
        if (value === true) {
          this.version++;
          this.source.needsUpdate = true;
        }
      }
      /**
       * Setting this property to `true` indicates the engine the PMREM
       * must be regenerated.
       *
       * @type {boolean}
       * @default false
       * @param {boolean} value
       */
      set needsPMREMUpdate(value) {
        if (value === true) {
          this.pmremVersion++;
        }
      }
    };
    Texture.DEFAULT_IMAGE = null;
    Texture.DEFAULT_MAPPING = UVMapping;
    Texture.DEFAULT_ANISOTROPY = 1;
    Vector4 = class _Vector4 {
      /**
       * Constructs a new 4D vector.
       *
       * @param {number} [x=0] - The x value of this vector.
       * @param {number} [y=0] - The y value of this vector.
       * @param {number} [z=0] - The z value of this vector.
       * @param {number} [w=1] - The w value of this vector.
       */
      constructor(x = 0, y = 0, z = 0, w = 1) {
        _Vector4.prototype.isVector4 = true;
        this.x = x;
        this.y = y;
        this.z = z;
        this.w = w;
      }
      /**
       * Alias for {@link Vector4#z}.
       *
       * @type {number}
       */
      get width() {
        return this.z;
      }
      set width(value) {
        this.z = value;
      }
      /**
       * Alias for {@link Vector4#w}.
       *
       * @type {number}
       */
      get height() {
        return this.w;
      }
      set height(value) {
        this.w = value;
      }
      /**
       * Sets the vector components.
       *
       * @param {number} x - The value of the x component.
       * @param {number} y - The value of the y component.
       * @param {number} z - The value of the z component.
       * @param {number} w - The value of the w component.
       * @return {Vector4} A reference to this vector.
       */
      set(x, y, z, w) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.w = w;
        return this;
      }
      /**
       * Sets the vector components to the same value.
       *
       * @param {number} scalar - The value to set for all vector components.
       * @return {Vector4} A reference to this vector.
       */
      setScalar(scalar) {
        this.x = scalar;
        this.y = scalar;
        this.z = scalar;
        this.w = scalar;
        return this;
      }
      /**
       * Sets the vector's x component to the given value
       *
       * @param {number} x - The value to set.
       * @return {Vector4} A reference to this vector.
       */
      setX(x) {
        this.x = x;
        return this;
      }
      /**
       * Sets the vector's y component to the given value
       *
       * @param {number} y - The value to set.
       * @return {Vector4} A reference to this vector.
       */
      setY(y) {
        this.y = y;
        return this;
      }
      /**
       * Sets the vector's z component to the given value
       *
       * @param {number} z - The value to set.
       * @return {Vector4} A reference to this vector.
       */
      setZ(z) {
        this.z = z;
        return this;
      }
      /**
       * Sets the vector's w component to the given value
       *
       * @param {number} w - The value to set.
       * @return {Vector4} A reference to this vector.
       */
      setW(w) {
        this.w = w;
        return this;
      }
      /**
       * Allows to set a vector component with an index.
       *
       * @param {number} index - The component index. `0` equals to x, `1` equals to y,
       * `2` equals to z, `3` equals to w.
       * @param {number} value - The value to set.
       * @return {Vector4} A reference to this vector.
       */
      setComponent(index, value) {
        switch (index) {
          case 0:
            this.x = value;
            break;
          case 1:
            this.y = value;
            break;
          case 2:
            this.z = value;
            break;
          case 3:
            this.w = value;
            break;
          default:
            throw new Error("index is out of range: " + index);
        }
        return this;
      }
      /**
       * Returns the value of the vector component which matches the given index.
       *
       * @param {number} index - The component index. `0` equals to x, `1` equals to y,
       * `2` equals to z, `3` equals to w.
       * @return {number} A vector component value.
       */
      getComponent(index) {
        switch (index) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          case 3:
            return this.w;
          default:
            throw new Error("index is out of range: " + index);
        }
      }
      /**
       * Returns a new vector with copied values from this instance.
       *
       * @return {Vector4} A clone of this instance.
       */
      clone() {
        return new this.constructor(this.x, this.y, this.z, this.w);
      }
      /**
       * Copies the values of the given vector to this instance.
       *
       * @param {Vector3|Vector4} v - The vector to copy.
       * @return {Vector4} A reference to this vector.
       */
      copy(v) {
        this.x = v.x;
        this.y = v.y;
        this.z = v.z;
        this.w = v.w !== void 0 ? v.w : 1;
        return this;
      }
      /**
       * Adds the given vector to this instance.
       *
       * @param {Vector4} v - The vector to add.
       * @return {Vector4} A reference to this vector.
       */
      add(v) {
        this.x += v.x;
        this.y += v.y;
        this.z += v.z;
        this.w += v.w;
        return this;
      }
      /**
       * Adds the given scalar value to all components of this instance.
       *
       * @param {number} s - The scalar to add.
       * @return {Vector4} A reference to this vector.
       */
      addScalar(s) {
        this.x += s;
        this.y += s;
        this.z += s;
        this.w += s;
        return this;
      }
      /**
       * Adds the given vectors and stores the result in this instance.
       *
       * @param {Vector4} a - The first vector.
       * @param {Vector4} b - The second vector.
       * @return {Vector4} A reference to this vector.
       */
      addVectors(a, b) {
        this.x = a.x + b.x;
        this.y = a.y + b.y;
        this.z = a.z + b.z;
        this.w = a.w + b.w;
        return this;
      }
      /**
       * Adds the given vector scaled by the given factor to this instance.
       *
       * @param {Vector4} v - The vector.
       * @param {number} s - The factor that scales `v`.
       * @return {Vector4} A reference to this vector.
       */
      addScaledVector(v, s) {
        this.x += v.x * s;
        this.y += v.y * s;
        this.z += v.z * s;
        this.w += v.w * s;
        return this;
      }
      /**
       * Subtracts the given vector from this instance.
       *
       * @param {Vector4} v - The vector to subtract.
       * @return {Vector4} A reference to this vector.
       */
      sub(v) {
        this.x -= v.x;
        this.y -= v.y;
        this.z -= v.z;
        this.w -= v.w;
        return this;
      }
      /**
       * Subtracts the given scalar value from all components of this instance.
       *
       * @param {number} s - The scalar to subtract.
       * @return {Vector4} A reference to this vector.
       */
      subScalar(s) {
        this.x -= s;
        this.y -= s;
        this.z -= s;
        this.w -= s;
        return this;
      }
      /**
       * Subtracts the given vectors and stores the result in this instance.
       *
       * @param {Vector4} a - The first vector.
       * @param {Vector4} b - The second vector.
       * @return {Vector4} A reference to this vector.
       */
      subVectors(a, b) {
        this.x = a.x - b.x;
        this.y = a.y - b.y;
        this.z = a.z - b.z;
        this.w = a.w - b.w;
        return this;
      }
      /**
       * Multiplies the given vector with this instance.
       *
       * @param {Vector4} v - The vector to multiply.
       * @return {Vector4} A reference to this vector.
       */
      multiply(v) {
        this.x *= v.x;
        this.y *= v.y;
        this.z *= v.z;
        this.w *= v.w;
        return this;
      }
      /**
       * Multiplies the given scalar value with all components of this instance.
       *
       * @param {number} scalar - The scalar to multiply.
       * @return {Vector4} A reference to this vector.
       */
      multiplyScalar(scalar) {
        this.x *= scalar;
        this.y *= scalar;
        this.z *= scalar;
        this.w *= scalar;
        return this;
      }
      /**
       * Multiplies this vector with the given 4x4 matrix.
       *
       * @param {Matrix4} m - The 4x4 matrix.
       * @return {Vector4} A reference to this vector.
       */
      applyMatrix4(m2) {
        const x = this.x, y = this.y, z = this.z, w = this.w;
        const e = m2.elements;
        this.x = e[0] * x + e[4] * y + e[8] * z + e[12] * w;
        this.y = e[1] * x + e[5] * y + e[9] * z + e[13] * w;
        this.z = e[2] * x + e[6] * y + e[10] * z + e[14] * w;
        this.w = e[3] * x + e[7] * y + e[11] * z + e[15] * w;
        return this;
      }
      /**
       * Divides this instance by the given vector.
       *
       * @param {Vector4} v - The vector to divide.
       * @return {Vector4} A reference to this vector.
       */
      divide(v) {
        this.x /= v.x;
        this.y /= v.y;
        this.z /= v.z;
        this.w /= v.w;
        return this;
      }
      /**
       * Divides this vector by the given scalar.
       *
       * @param {number} scalar - The scalar to divide.
       * @return {Vector4} A reference to this vector.
       */
      divideScalar(scalar) {
        return this.multiplyScalar(1 / scalar);
      }
      /**
       * Sets the x, y and z components of this
       * vector to the quaternion's axis and w to the angle.
       *
       * @param {Quaternion} q - The Quaternion to set.
       * @return {Vector4} A reference to this vector.
       */
      setAxisAngleFromQuaternion(q) {
        this.w = 2 * Math.acos(q.w);
        const s = Math.sqrt(1 - q.w * q.w);
        if (s < 1e-4) {
          this.x = 1;
          this.y = 0;
          this.z = 0;
        } else {
          this.x = q.x / s;
          this.y = q.y / s;
          this.z = q.z / s;
        }
        return this;
      }
      /**
       * Sets the x, y and z components of this
       * vector to the axis of rotation and w to the angle.
       *
       * @param {Matrix4} m - A 4x4 matrix of which the upper left 3x3 matrix is a pure rotation matrix.
       * @return {Vector4} A reference to this vector.
       */
      setAxisAngleFromRotationMatrix(m2) {
        let angle, x, y, z;
        const epsilon = 0.01, epsilon2 = 0.1, te = m2.elements, m11 = te[0], m12 = te[4], m13 = te[8], m21 = te[1], m22 = te[5], m23 = te[9], m31 = te[2], m32 = te[6], m33 = te[10];
        if (Math.abs(m12 - m21) < epsilon && Math.abs(m13 - m31) < epsilon && Math.abs(m23 - m32) < epsilon) {
          if (Math.abs(m12 + m21) < epsilon2 && Math.abs(m13 + m31) < epsilon2 && Math.abs(m23 + m32) < epsilon2 && Math.abs(m11 + m22 + m33 - 3) < epsilon2) {
            this.set(1, 0, 0, 0);
            return this;
          }
          angle = Math.PI;
          const xx = (m11 + 1) / 2;
          const yy = (m22 + 1) / 2;
          const zz = (m33 + 1) / 2;
          const xy = (m12 + m21) / 4;
          const xz = (m13 + m31) / 4;
          const yz = (m23 + m32) / 4;
          if (xx > yy && xx > zz) {
            if (xx < epsilon) {
              x = 0;
              y = 0.707106781;
              z = 0.707106781;
            } else {
              x = Math.sqrt(xx);
              y = xy / x;
              z = xz / x;
            }
          } else if (yy > zz) {
            if (yy < epsilon) {
              x = 0.707106781;
              y = 0;
              z = 0.707106781;
            } else {
              y = Math.sqrt(yy);
              x = xy / y;
              z = yz / y;
            }
          } else {
            if (zz < epsilon) {
              x = 0.707106781;
              y = 0.707106781;
              z = 0;
            } else {
              z = Math.sqrt(zz);
              x = xz / z;
              y = yz / z;
            }
          }
          this.set(x, y, z, angle);
          return this;
        }
        let s = Math.sqrt((m32 - m23) * (m32 - m23) + (m13 - m31) * (m13 - m31) + (m21 - m12) * (m21 - m12));
        if (Math.abs(s) < 1e-3) s = 1;
        this.x = (m32 - m23) / s;
        this.y = (m13 - m31) / s;
        this.z = (m21 - m12) / s;
        this.w = Math.acos((m11 + m22 + m33 - 1) / 2);
        return this;
      }
      /**
       * Sets the vector components to the position elements of the
       * given transformation matrix.
       *
       * @param {Matrix4} m - The 4x4 matrix.
       * @return {Vector4} A reference to this vector.
       */
      setFromMatrixPosition(m2) {
        const e = m2.elements;
        this.x = e[12];
        this.y = e[13];
        this.z = e[14];
        this.w = e[15];
        return this;
      }
      /**
       * If this vector's x, y, z or w value is greater than the given vector's x, y, z or w
       * value, replace that value with the corresponding min value.
       *
       * @param {Vector4} v - The vector.
       * @return {Vector4} A reference to this vector.
       */
      min(v) {
        this.x = Math.min(this.x, v.x);
        this.y = Math.min(this.y, v.y);
        this.z = Math.min(this.z, v.z);
        this.w = Math.min(this.w, v.w);
        return this;
      }
      /**
       * If this vector's x, y, z or w value is less than the given vector's x, y, z or w
       * value, replace that value with the corresponding max value.
       *
       * @param {Vector4} v - The vector.
       * @return {Vector4} A reference to this vector.
       */
      max(v) {
        this.x = Math.max(this.x, v.x);
        this.y = Math.max(this.y, v.y);
        this.z = Math.max(this.z, v.z);
        this.w = Math.max(this.w, v.w);
        return this;
      }
      /**
       * If this vector's x, y, z or w value is greater than the max vector's x, y, z or w
       * value, it is replaced by the corresponding value.
       * If this vector's x, y, z or w value is less than the min vector's x, y, z or w value,
       * it is replaced by the corresponding value.
       *
       * @param {Vector4} min - The minimum x, y and z values.
       * @param {Vector4} max - The maximum x, y and z values in the desired range.
       * @return {Vector4} A reference to this vector.
       */
      clamp(min, max) {
        this.x = clamp2(this.x, min.x, max.x);
        this.y = clamp2(this.y, min.y, max.y);
        this.z = clamp2(this.z, min.z, max.z);
        this.w = clamp2(this.w, min.w, max.w);
        return this;
      }
      /**
       * If this vector's x, y, z or w values are greater than the max value, they are
       * replaced by the max value.
       * If this vector's x, y, z or w values are less than the min value, they are
       * replaced by the min value.
       *
       * @param {number} minVal - The minimum value the components will be clamped to.
       * @param {number} maxVal - The maximum value the components will be clamped to.
       * @return {Vector4} A reference to this vector.
       */
      clampScalar(minVal, maxVal) {
        this.x = clamp2(this.x, minVal, maxVal);
        this.y = clamp2(this.y, minVal, maxVal);
        this.z = clamp2(this.z, minVal, maxVal);
        this.w = clamp2(this.w, minVal, maxVal);
        return this;
      }
      /**
       * If this vector's length is greater than the max value, it is replaced by
       * the max value.
       * If this vector's length is less than the min value, it is replaced by the
       * min value.
       *
       * @param {number} min - The minimum value the vector length will be clamped to.
       * @param {number} max - The maximum value the vector length will be clamped to.
       * @return {Vector4} A reference to this vector.
       */
      clampLength(min, max) {
        const length2 = this.length();
        return this.divideScalar(length2 || 1).multiplyScalar(clamp2(length2, min, max));
      }
      /**
       * The components of this vector are rounded down to the nearest integer value.
       *
       * @return {Vector4} A reference to this vector.
       */
      floor() {
        this.x = Math.floor(this.x);
        this.y = Math.floor(this.y);
        this.z = Math.floor(this.z);
        this.w = Math.floor(this.w);
        return this;
      }
      /**
       * The components of this vector are rounded up to the nearest integer value.
       *
       * @return {Vector4} A reference to this vector.
       */
      ceil() {
        this.x = Math.ceil(this.x);
        this.y = Math.ceil(this.y);
        this.z = Math.ceil(this.z);
        this.w = Math.ceil(this.w);
        return this;
      }
      /**
       * The components of this vector are rounded to the nearest integer value
       *
       * @return {Vector4} A reference to this vector.
       */
      round() {
        this.x = Math.round(this.x);
        this.y = Math.round(this.y);
        this.z = Math.round(this.z);
        this.w = Math.round(this.w);
        return this;
      }
      /**
       * The components of this vector are rounded towards zero (up if negative,
       * down if positive) to an integer value.
       *
       * @return {Vector4} A reference to this vector.
       */
      roundToZero() {
        this.x = Math.trunc(this.x);
        this.y = Math.trunc(this.y);
        this.z = Math.trunc(this.z);
        this.w = Math.trunc(this.w);
        return this;
      }
      /**
       * Inverts this vector - i.e. sets x = -x, y = -y, z = -z, w = -w.
       *
       * @return {Vector4} A reference to this vector.
       */
      negate() {
        this.x = -this.x;
        this.y = -this.y;
        this.z = -this.z;
        this.w = -this.w;
        return this;
      }
      /**
       * Calculates the dot product of the given vector with this instance.
       *
       * @param {Vector4} v - The vector to compute the dot product with.
       * @return {number} The result of the dot product.
       */
      dot(v) {
        return this.x * v.x + this.y * v.y + this.z * v.z + this.w * v.w;
      }
      /**
       * Computes the square of the Euclidean length (straight-line length) from
       * (0, 0, 0, 0) to (x, y, z, w). If you are comparing the lengths of vectors, you should
       * compare the length squared instead as it is slightly more efficient to calculate.
       *
       * @return {number} The square length of this vector.
       */
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
      }
      /**
       * Computes the  Euclidean length (straight-line length) from (0, 0, 0, 0) to (x, y, z, w).
       *
       * @return {number} The length of this vector.
       */
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
      }
      /**
       * Computes the Manhattan length of this vector.
       *
       * @return {number} The length of this vector.
       */
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
      }
      /**
       * Converts this vector to a unit vector - that is, sets it equal to a vector
       * with the same direction as this one, but with a vector length of `1`.
       *
       * @return {Vector4} A reference to this vector.
       */
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      /**
       * Sets this vector to a vector with the same direction as this one, but
       * with the specified length.
       *
       * @param {number} length - The new length of this vector.
       * @return {Vector4} A reference to this vector.
       */
      setLength(length2) {
        return this.normalize().multiplyScalar(length2);
      }
      /**
       * Linearly interpolates between the given vector and this instance, where
       * alpha is the percent distance along the line - alpha = 0 will be this
       * vector, and alpha = 1 will be the given one.
       *
       * @param {Vector4} v - The vector to interpolate towards.
       * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
       * @return {Vector4} A reference to this vector.
       */
      lerp(v, alpha) {
        this.x += (v.x - this.x) * alpha;
        this.y += (v.y - this.y) * alpha;
        this.z += (v.z - this.z) * alpha;
        this.w += (v.w - this.w) * alpha;
        return this;
      }
      /**
       * Linearly interpolates between the given vectors, where alpha is the percent
       * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
       * be the second one. The result is stored in this instance.
       *
       * @param {Vector4} v1 - The first vector.
       * @param {Vector4} v2 - The second vector.
       * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
       * @return {Vector4} A reference to this vector.
       */
      lerpVectors(v1, v2, alpha) {
        this.x = v1.x + (v2.x - v1.x) * alpha;
        this.y = v1.y + (v2.y - v1.y) * alpha;
        this.z = v1.z + (v2.z - v1.z) * alpha;
        this.w = v1.w + (v2.w - v1.w) * alpha;
        return this;
      }
      /**
       * Returns `true` if this vector is equal with the given one.
       *
       * @param {Vector4} v - The vector to test for equality.
       * @return {boolean} Whether this vector is equal with the given one.
       */
      equals(v) {
        return v.x === this.x && v.y === this.y && v.z === this.z && v.w === this.w;
      }
      /**
       * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`,
       * z value to be `array[ offset + 2 ]`, w value to be `array[ offset + 3 ]`.
       *
       * @param {Array<number>} array - An array holding the vector component values.
       * @param {number} [offset=0] - The offset into the array.
       * @return {Vector4} A reference to this vector.
       */
      fromArray(array, offset = 0) {
        this.x = array[offset];
        this.y = array[offset + 1];
        this.z = array[offset + 2];
        this.w = array[offset + 3];
        return this;
      }
      /**
       * Writes the components of this vector to the given array. If no array is provided,
       * the method returns a new instance.
       *
       * @param {Array<number>} [array=[]] - The target array holding the vector components.
       * @param {number} [offset=0] - Index of the first element in the array.
       * @return {Array<number>} The vector components.
       */
      toArray(array = [], offset = 0) {
        array[offset] = this.x;
        array[offset + 1] = this.y;
        array[offset + 2] = this.z;
        array[offset + 3] = this.w;
        return array;
      }
      /**
       * Sets the components of this vector from the given buffer attribute.
       *
       * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
       * @param {number} index - The index into the attribute.
       * @return {Vector4} A reference to this vector.
       */
      fromBufferAttribute(attribute, index) {
        this.x = attribute.getX(index);
        this.y = attribute.getY(index);
        this.z = attribute.getZ(index);
        this.w = attribute.getW(index);
        return this;
      }
      /**
       * Sets each component of this vector to a pseudo-random value between `0` and
       * `1`, excluding `1`.
       *
       * @return {Vector4} A reference to this vector.
       */
      random() {
        this.x = Math.random();
        this.y = Math.random();
        this.z = Math.random();
        this.w = Math.random();
        return this;
      }
      *[Symbol.iterator]() {
        yield this.x;
        yield this.y;
        yield this.z;
        yield this.w;
      }
    };
    Box3 = class {
      /**
       * Constructs a new bounding box.
       *
       * @param {Vector3} [min=(Infinity,Infinity,Infinity)] - A vector representing the lower boundary of the box.
       * @param {Vector3} [max=(-Infinity,-Infinity,-Infinity)] - A vector representing the upper boundary of the box.
       */
      constructor(min = new Vector3(Infinity, Infinity, Infinity), max = new Vector3(-Infinity, -Infinity, -Infinity)) {
        this.isBox3 = true;
        this.min = min;
        this.max = max;
      }
      /**
       * Sets the lower and upper boundaries of this box.
       * Please note that this method only copies the values from the given objects.
       *
       * @param {Vector3} min - The lower boundary of the box.
       * @param {Vector3} max - The upper boundary of the box.
       * @return {Box3} A reference to this bounding box.
       */
      set(min, max) {
        this.min.copy(min);
        this.max.copy(max);
        return this;
      }
      /**
       * Sets the upper and lower bounds of this box so it encloses the position data
       * in the given array.
       *
       * @param {Array<number>} array - An array holding 3D position data.
       * @return {Box3} A reference to this bounding box.
       */
      setFromArray(array) {
        this.makeEmpty();
        for (let i = 0, il = array.length; i < il; i += 3) {
          this.expandByPoint(_vector$b.fromArray(array, i));
        }
        return this;
      }
      /**
       * Sets the upper and lower bounds of this box so it encloses the position data
       * in the given buffer attribute.
       *
       * @param {BufferAttribute} attribute - A buffer attribute holding 3D position data.
       * @return {Box3} A reference to this bounding box.
       */
      setFromBufferAttribute(attribute) {
        this.makeEmpty();
        for (let i = 0, il = attribute.count; i < il; i++) {
          this.expandByPoint(_vector$b.fromBufferAttribute(attribute, i));
        }
        return this;
      }
      /**
       * Sets the upper and lower bounds of this box so it encloses the position data
       * in the given array.
       *
       * @param {Array<Vector3>} points - An array holding 3D position data as instances of {@link Vector3}.
       * @return {Box3} A reference to this bounding box.
       */
      setFromPoints(points) {
        this.makeEmpty();
        for (let i = 0, il = points.length; i < il; i++) {
          this.expandByPoint(points[i]);
        }
        return this;
      }
      /**
       * Centers this box on the given center vector and sets this box's width, height and
       * depth to the given size values.
       *
       * @param {Vector3} center - The center of the box.
       * @param {Vector3} size - The x, y and z dimensions of the box.
       * @return {Box3} A reference to this bounding box.
       */
      setFromCenterAndSize(center, size) {
        const halfSize = _vector$b.copy(size).multiplyScalar(0.5);
        this.min.copy(center).sub(halfSize);
        this.max.copy(center).add(halfSize);
        return this;
      }
      /**
       * Computes the world-axis-aligned bounding box for the given 3D object
       * (including its children), accounting for the object's, and children's,
       * world transforms. The function may result in a larger box than strictly necessary.
       *
       * @param {Object3D} object - The 3D object to compute the bounding box for.
       * @param {boolean} [precise=false] - If set to `true`, the method computes the smallest
       * world-axis-aligned bounding box at the expense of more computation.
       * @return {Box3} A reference to this bounding box.
       */
      setFromObject(object, precise = false) {
        this.makeEmpty();
        return this.expandByObject(object, precise);
      }
      /**
       * Returns a new box with copied values from this instance.
       *
       * @return {Box3} A clone of this instance.
       */
      clone() {
        return new this.constructor().copy(this);
      }
      /**
       * Copies the values of the given box to this instance.
       *
       * @param {Box3} box - The box to copy.
       * @return {Box3} A reference to this bounding box.
       */
      copy(box2) {
        this.min.copy(box2.min);
        this.max.copy(box2.max);
        return this;
      }
      /**
       * Makes this box empty which means in encloses a zero space in 3D.
       *
       * @return {Box3} A reference to this bounding box.
       */
      makeEmpty() {
        this.min.x = this.min.y = this.min.z = Infinity;
        this.max.x = this.max.y = this.max.z = -Infinity;
        return this;
      }
      /**
       * Returns true if this box includes zero points within its bounds.
       * Note that a box with equal lower and upper bounds still includes one
       * point, the one both bounds share.
       *
       * @return {boolean} Whether this box is empty or not.
       */
      isEmpty() {
        return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
      }
      /**
       * Returns the center point of this box.
       *
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} The center point.
       */
      getCenter(target) {
        return this.isEmpty() ? target.set(0, 0, 0) : target.addVectors(this.min, this.max).multiplyScalar(0.5);
      }
      /**
       * Returns the dimensions of this box.
       *
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} The size.
       */
      getSize(target) {
        return this.isEmpty() ? target.set(0, 0, 0) : target.subVectors(this.max, this.min);
      }
      /**
       * Expands the boundaries of this box to include the given point.
       *
       * @param {Vector3} point - The point that should be included by the bounding box.
       * @return {Box3} A reference to this bounding box.
       */
      expandByPoint(point2) {
        this.min.min(point2);
        this.max.max(point2);
        return this;
      }
      /**
       * Expands this box equilaterally by the given vector. The width of this
       * box will be expanded by the x component of the vector in both
       * directions. The height of this box will be expanded by the y component of
       * the vector in both directions. The depth of this box will be
       * expanded by the z component of the vector in both directions.
       *
       * @param {Vector3} vector - The vector that should expand the bounding box.
       * @return {Box3} A reference to this bounding box.
       */
      expandByVector(vector) {
        this.min.sub(vector);
        this.max.add(vector);
        return this;
      }
      /**
       * Expands each dimension of the box by the given scalar. If negative, the
       * dimensions of the box will be contracted.
       *
       * @param {number} scalar - The scalar value that should expand the bounding box.
       * @return {Box3} A reference to this bounding box.
       */
      expandByScalar(scalar) {
        this.min.addScalar(-scalar);
        this.max.addScalar(scalar);
        return this;
      }
      /**
       * Expands the boundaries of this box to include the given 3D object and
       * its children, accounting for the object's, and children's, world
       * transforms. The function may result in a larger box than strictly
       * necessary (unless the precise parameter is set to true).
       *
       * @param {Object3D} object - The 3D object that should expand the bounding box.
       * @param {boolean} precise - If set to `true`, the method expands the bounding box
       * as little as necessary at the expense of more computation.
       * @return {Box3} A reference to this bounding box.
       */
      expandByObject(object, precise = false) {
        object.updateWorldMatrix(false, false);
        const geometry = object.geometry;
        if (geometry !== void 0) {
          const positionAttribute = geometry.getAttribute("position");
          if (precise === true && positionAttribute !== void 0 && object.isInstancedMesh !== true) {
            for (let i = 0, l = positionAttribute.count; i < l; i++) {
              if (object.isMesh === true) {
                object.getVertexPosition(i, _vector$b);
              } else {
                _vector$b.fromBufferAttribute(positionAttribute, i);
              }
              _vector$b.applyMatrix4(object.matrixWorld);
              this.expandByPoint(_vector$b);
            }
          } else {
            if (object.boundingBox !== void 0) {
              if (object.boundingBox === null) {
                object.computeBoundingBox();
              }
              _box$4.copy(object.boundingBox);
            } else {
              if (geometry.boundingBox === null) {
                geometry.computeBoundingBox();
              }
              _box$4.copy(geometry.boundingBox);
            }
            _box$4.applyMatrix4(object.matrixWorld);
            this.union(_box$4);
          }
        }
        const children = object.children;
        for (let i = 0, l = children.length; i < l; i++) {
          this.expandByObject(children[i], precise);
        }
        return this;
      }
      /**
       * Returns `true` if the given point lies within or on the boundaries of this box.
       *
       * @param {Vector3} point - The point to test.
       * @return {boolean} Whether the bounding box contains the given point or not.
       */
      containsPoint(point2) {
        return point2.x >= this.min.x && point2.x <= this.max.x && point2.y >= this.min.y && point2.y <= this.max.y && point2.z >= this.min.z && point2.z <= this.max.z;
      }
      /**
       * Returns `true` if this bounding box includes the entirety of the given bounding box.
       * If this box and the given one are identical, this function also returns `true`.
       *
       * @param {Box3} box - The bounding box to test.
       * @return {boolean} Whether the bounding box contains the given bounding box or not.
       */
      containsBox(box2) {
        return this.min.x <= box2.min.x && box2.max.x <= this.max.x && this.min.y <= box2.min.y && box2.max.y <= this.max.y && this.min.z <= box2.min.z && box2.max.z <= this.max.z;
      }
      /**
       * Returns a point as a proportion of this box's width, height and depth.
       *
       * @param {Vector3} point - A point in 3D space.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} A point as a proportion of this box's width, height and depth.
       */
      getParameter(point2, target) {
        return target.set(
          (point2.x - this.min.x) / (this.max.x - this.min.x),
          (point2.y - this.min.y) / (this.max.y - this.min.y),
          (point2.z - this.min.z) / (this.max.z - this.min.z)
        );
      }
      /**
       * Returns `true` if the given bounding box intersects with this bounding box.
       *
       * @param {Box3} box - The bounding box to test.
       * @return {boolean} Whether the given bounding box intersects with this bounding box.
       */
      intersectsBox(box2) {
        return box2.max.x >= this.min.x && box2.min.x <= this.max.x && box2.max.y >= this.min.y && box2.min.y <= this.max.y && box2.max.z >= this.min.z && box2.min.z <= this.max.z;
      }
      /**
       * Returns `true` if the given bounding sphere intersects with this bounding box.
       *
       * @param {Sphere} sphere - The bounding sphere to test.
       * @return {boolean} Whether the given bounding sphere intersects with this bounding box.
       */
      intersectsSphere(sphere) {
        this.clampPoint(sphere.center, _vector$b);
        return _vector$b.distanceToSquared(sphere.center) <= sphere.radius * sphere.radius;
      }
      /**
       * Returns `true` if the given plane intersects with this bounding box.
       *
       * @param {Plane} plane - The plane to test.
       * @return {boolean} Whether the given plane intersects with this bounding box.
       */
      intersectsPlane(plane) {
        let min, max;
        if (plane.normal.x > 0) {
          min = plane.normal.x * this.min.x;
          max = plane.normal.x * this.max.x;
        } else {
          min = plane.normal.x * this.max.x;
          max = plane.normal.x * this.min.x;
        }
        if (plane.normal.y > 0) {
          min += plane.normal.y * this.min.y;
          max += plane.normal.y * this.max.y;
        } else {
          min += plane.normal.y * this.max.y;
          max += plane.normal.y * this.min.y;
        }
        if (plane.normal.z > 0) {
          min += plane.normal.z * this.min.z;
          max += plane.normal.z * this.max.z;
        } else {
          min += plane.normal.z * this.max.z;
          max += plane.normal.z * this.min.z;
        }
        return min <= -plane.constant && max >= -plane.constant;
      }
      /**
       * Returns `true` if the given triangle intersects with this bounding box.
       *
       * @param {Triangle} triangle - The triangle to test.
       * @return {boolean} Whether the given triangle intersects with this bounding box.
       */
      intersectsTriangle(triangle) {
        if (this.isEmpty()) {
          return false;
        }
        this.getCenter(_center);
        _extents.subVectors(this.max, _center);
        _v0$2.subVectors(triangle.a, _center);
        _v1$7.subVectors(triangle.b, _center);
        _v2$4.subVectors(triangle.c, _center);
        _f0.subVectors(_v1$7, _v0$2);
        _f1.subVectors(_v2$4, _v1$7);
        _f2.subVectors(_v0$2, _v2$4);
        let axes = [
          0,
          -_f0.z,
          _f0.y,
          0,
          -_f1.z,
          _f1.y,
          0,
          -_f2.z,
          _f2.y,
          _f0.z,
          0,
          -_f0.x,
          _f1.z,
          0,
          -_f1.x,
          _f2.z,
          0,
          -_f2.x,
          -_f0.y,
          _f0.x,
          0,
          -_f1.y,
          _f1.x,
          0,
          -_f2.y,
          _f2.x,
          0
        ];
        if (!satForAxes(axes, _v0$2, _v1$7, _v2$4, _extents)) {
          return false;
        }
        axes = [1, 0, 0, 0, 1, 0, 0, 0, 1];
        if (!satForAxes(axes, _v0$2, _v1$7, _v2$4, _extents)) {
          return false;
        }
        _triangleNormal.crossVectors(_f0, _f1);
        axes = [_triangleNormal.x, _triangleNormal.y, _triangleNormal.z];
        return satForAxes(axes, _v0$2, _v1$7, _v2$4, _extents);
      }
      /**
       * Clamps the given point within the bounds of this box.
       *
       * @param {Vector3} point - The point to clamp.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} The clamped point.
       */
      clampPoint(point2, target) {
        return target.copy(point2).clamp(this.min, this.max);
      }
      /**
       * Returns the euclidean distance from any edge of this box to the specified point. If
       * the given point lies inside of this box, the distance will be `0`.
       *
       * @param {Vector3} point - The point to compute the distance to.
       * @return {number} The euclidean distance.
       */
      distanceToPoint(point2) {
        return this.clampPoint(point2, _vector$b).distanceTo(point2);
      }
      /**
       * Returns a bounding sphere that encloses this bounding box.
       *
       * @param {Sphere} target - The target sphere that is used to store the method's result.
       * @return {Sphere} The bounding sphere that encloses this bounding box.
       */
      getBoundingSphere(target) {
        if (this.isEmpty()) {
          target.makeEmpty();
        } else {
          this.getCenter(target.center);
          target.radius = this.getSize(_vector$b).length() * 0.5;
        }
        return target;
      }
      /**
       * Computes the intersection of this bounding box and the given one, setting the upper
       * bound of this box to the lesser of the two boxes' upper bounds and the
       * lower bound of this box to the greater of the two boxes' lower bounds. If
       * there's no overlap, makes this box empty.
       *
       * @param {Box3} box - The bounding box to intersect with.
       * @return {Box3} A reference to this bounding box.
       */
      intersect(box2) {
        this.min.max(box2.min);
        this.max.min(box2.max);
        if (this.isEmpty()) this.makeEmpty();
        return this;
      }
      /**
       * Computes the union of this box and another and the given one, setting the upper
       * bound of this box to the greater of the two boxes' upper bounds and the
       * lower bound of this box to the lesser of the two boxes' lower bounds.
       *
       * @param {Box3} box - The bounding box that will be unioned with this instance.
       * @return {Box3} A reference to this bounding box.
       */
      union(box2) {
        this.min.min(box2.min);
        this.max.max(box2.max);
        return this;
      }
      /**
       * Transforms this bounding box by the given 4x4 transformation matrix.
       *
       * @param {Matrix4} matrix - The transformation matrix.
       * @return {Box3} A reference to this bounding box.
       */
      applyMatrix4(matrix) {
        if (this.isEmpty()) return this;
        _points[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(matrix);
        _points[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(matrix);
        _points[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(matrix);
        _points[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(matrix);
        _points[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(matrix);
        _points[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(matrix);
        _points[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(matrix);
        _points[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(matrix);
        this.setFromPoints(_points);
        return this;
      }
      /**
       * Adds the given offset to both the upper and lower bounds of this bounding box,
       * effectively moving it in 3D space.
       *
       * @param {Vector3} offset - The offset that should be used to translate the bounding box.
       * @return {Box3} A reference to this bounding box.
       */
      translate(offset) {
        this.min.add(offset);
        this.max.add(offset);
        return this;
      }
      /**
       * Returns `true` if this bounding box is equal with the given one.
       *
       * @param {Box3} box - The box to test for equality.
       * @return {boolean} Whether this bounding box is equal with the given one.
       */
      equals(box2) {
        return box2.min.equals(this.min) && box2.max.equals(this.max);
      }
      /**
       * Returns a serialized structure of the bounding box.
       *
       * @return {Object} Serialized structure with fields representing the object state.
       */
      toJSON() {
        return {
          min: this.min.toArray(),
          max: this.max.toArray()
        };
      }
      /**
       * Returns a serialized structure of the bounding box.
       *
       * @param {Object} json - The serialized json to set the box from.
       * @return {Box3} A reference to this bounding box.
       */
      fromJSON(json) {
        this.min.fromArray(json.min);
        this.max.fromArray(json.max);
        return this;
      }
    };
    _points = [
      /* @__PURE__ */ new Vector3(),
      /* @__PURE__ */ new Vector3(),
      /* @__PURE__ */ new Vector3(),
      /* @__PURE__ */ new Vector3(),
      /* @__PURE__ */ new Vector3(),
      /* @__PURE__ */ new Vector3(),
      /* @__PURE__ */ new Vector3(),
      /* @__PURE__ */ new Vector3()
    ];
    _vector$b = /* @__PURE__ */ new Vector3();
    _box$4 = /* @__PURE__ */ new Box3();
    _v0$2 = /* @__PURE__ */ new Vector3();
    _v1$7 = /* @__PURE__ */ new Vector3();
    _v2$4 = /* @__PURE__ */ new Vector3();
    _f0 = /* @__PURE__ */ new Vector3();
    _f1 = /* @__PURE__ */ new Vector3();
    _f2 = /* @__PURE__ */ new Vector3();
    _center = /* @__PURE__ */ new Vector3();
    _extents = /* @__PURE__ */ new Vector3();
    _triangleNormal = /* @__PURE__ */ new Vector3();
    _testAxis = /* @__PURE__ */ new Vector3();
    _box$3 = /* @__PURE__ */ new Box3();
    _v1$6 = /* @__PURE__ */ new Vector3();
    _v2$3 = /* @__PURE__ */ new Vector3();
    Sphere = class {
      /**
       * Constructs a new sphere.
       *
       * @param {Vector3} [center=(0,0,0)] - The center of the sphere
       * @param {number} [radius=-1] - The radius of the sphere.
       */
      constructor(center = new Vector3(), radius = -1) {
        this.isSphere = true;
        this.center = center;
        this.radius = radius;
      }
      /**
       * Sets the sphere's components by copying the given values.
       *
       * @param {Vector3} center - The center.
       * @param {number} radius - The radius.
       * @return {Sphere} A reference to this sphere.
       */
      set(center, radius) {
        this.center.copy(center);
        this.radius = radius;
        return this;
      }
      /**
       * Computes the minimum bounding sphere for list of points.
       * If the optional center point is given, it is used as the sphere's
       * center. Otherwise, the center of the axis-aligned bounding box
       * encompassing the points is calculated.
       *
       * @param {Array<Vector3>} points - A list of points in 3D space.
       * @param {Vector3} [optionalCenter] - The center of the sphere.
       * @return {Sphere} A reference to this sphere.
       */
      setFromPoints(points, optionalCenter) {
        const center = this.center;
        if (optionalCenter !== void 0) {
          center.copy(optionalCenter);
        } else {
          _box$3.setFromPoints(points).getCenter(center);
        }
        let maxRadiusSq = 0;
        for (let i = 0, il = points.length; i < il; i++) {
          maxRadiusSq = Math.max(maxRadiusSq, center.distanceToSquared(points[i]));
        }
        this.radius = Math.sqrt(maxRadiusSq);
        return this;
      }
      /**
       * Copies the values of the given sphere to this instance.
       *
       * @param {Sphere} sphere - The sphere to copy.
       * @return {Sphere} A reference to this sphere.
       */
      copy(sphere) {
        this.center.copy(sphere.center);
        this.radius = sphere.radius;
        return this;
      }
      /**
       * Returns `true` if the sphere is empty (the radius set to a negative number).
       *
       * Spheres with a radius of `0` contain only their center point and are not
       * considered to be empty.
       *
       * @return {boolean} Whether this sphere is empty or not.
       */
      isEmpty() {
        return this.radius < 0;
      }
      /**
       * Makes this sphere empty which means in encloses a zero space in 3D.
       *
       * @return {Sphere} A reference to this sphere.
       */
      makeEmpty() {
        this.center.set(0, 0, 0);
        this.radius = -1;
        return this;
      }
      /**
       * Returns `true` if this sphere contains the given point inclusive of
       * the surface of the sphere.
       *
       * @param {Vector3} point - The point to check.
       * @return {boolean} Whether this sphere contains the given point or not.
       */
      containsPoint(point2) {
        return point2.distanceToSquared(this.center) <= this.radius * this.radius;
      }
      /**
       * Returns the closest distance from the boundary of the sphere to the
       * given point. If the sphere contains the point, the distance will
       * be negative.
       *
       * @param {Vector3} point - The point to compute the distance to.
       * @return {number} The distance to the point.
       */
      distanceToPoint(point2) {
        return point2.distanceTo(this.center) - this.radius;
      }
      /**
       * Returns `true` if this sphere intersects with the given one.
       *
       * @param {Sphere} sphere - The sphere to test.
       * @return {boolean} Whether this sphere intersects with the given one or not.
       */
      intersectsSphere(sphere) {
        const radiusSum = this.radius + sphere.radius;
        return sphere.center.distanceToSquared(this.center) <= radiusSum * radiusSum;
      }
      /**
       * Returns `true` if this sphere intersects with the given box.
       *
       * @param {Box3} box - The box to test.
       * @return {boolean} Whether this sphere intersects with the given box or not.
       */
      intersectsBox(box2) {
        return box2.intersectsSphere(this);
      }
      /**
       * Returns `true` if this sphere intersects with the given plane.
       *
       * @param {Plane} plane - The plane to test.
       * @return {boolean} Whether this sphere intersects with the given plane or not.
       */
      intersectsPlane(plane) {
        return Math.abs(plane.distanceToPoint(this.center)) <= this.radius;
      }
      /**
       * Clamps a point within the sphere. If the point is outside the sphere, it
       * will clamp it to the closest point on the edge of the sphere. Points
       * already inside the sphere will not be affected.
       *
       * @param {Vector3} point - The plane to clamp.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} The clamped point.
       */
      clampPoint(point2, target) {
        const deltaLengthSq = this.center.distanceToSquared(point2);
        target.copy(point2);
        if (deltaLengthSq > this.radius * this.radius) {
          target.sub(this.center).normalize();
          target.multiplyScalar(this.radius).add(this.center);
        }
        return target;
      }
      /**
       * Returns a bounding box that encloses this sphere.
       *
       * @param {Box3} target - The target box that is used to store the method's result.
       * @return {Box3} The bounding box that encloses this sphere.
       */
      getBoundingBox(target) {
        if (this.isEmpty()) {
          target.makeEmpty();
          return target;
        }
        target.set(this.center, this.center);
        target.expandByScalar(this.radius);
        return target;
      }
      /**
       * Transforms this sphere with the given 4x4 transformation matrix.
       *
       * @param {Matrix4} matrix - The transformation matrix.
       * @return {Sphere} A reference to this sphere.
       */
      applyMatrix4(matrix) {
        this.center.applyMatrix4(matrix);
        this.radius = this.radius * matrix.getMaxScaleOnAxis();
        return this;
      }
      /**
       * Translates the sphere's center by the given offset.
       *
       * @param {Vector3} offset - The offset.
       * @return {Sphere} A reference to this sphere.
       */
      translate(offset) {
        this.center.add(offset);
        return this;
      }
      /**
       * Expands the boundaries of this sphere to include the given point.
       *
       * @param {Vector3} point - The point to include.
       * @return {Sphere} A reference to this sphere.
       */
      expandByPoint(point2) {
        if (this.isEmpty()) {
          this.center.copy(point2);
          this.radius = 0;
          return this;
        }
        _v1$6.subVectors(point2, this.center);
        const lengthSq = _v1$6.lengthSq();
        if (lengthSq > this.radius * this.radius) {
          const length2 = Math.sqrt(lengthSq);
          const delta = (length2 - this.radius) * 0.5;
          this.center.addScaledVector(_v1$6, delta / length2);
          this.radius += delta;
        }
        return this;
      }
      /**
       * Expands this sphere to enclose both the original sphere and the given sphere.
       *
       * @param {Sphere} sphere - The sphere to include.
       * @return {Sphere} A reference to this sphere.
       */
      union(sphere) {
        if (sphere.isEmpty()) {
          return this;
        }
        if (this.isEmpty()) {
          this.copy(sphere);
          return this;
        }
        if (this.center.equals(sphere.center) === true) {
          this.radius = Math.max(this.radius, sphere.radius);
        } else {
          _v2$3.subVectors(sphere.center, this.center).setLength(sphere.radius);
          this.expandByPoint(_v1$6.copy(sphere.center).add(_v2$3));
          this.expandByPoint(_v1$6.copy(sphere.center).sub(_v2$3));
        }
        return this;
      }
      /**
       * Returns `true` if this sphere is equal with the given one.
       *
       * @param {Sphere} sphere - The sphere to test for equality.
       * @return {boolean} Whether this bounding sphere is equal with the given one.
       */
      equals(sphere) {
        return sphere.center.equals(this.center) && sphere.radius === this.radius;
      }
      /**
       * Returns a new sphere with copied values from this instance.
       *
       * @return {Sphere} A clone of this instance.
       */
      clone() {
        return new this.constructor().copy(this);
      }
      /**
       * Returns a serialized structure of the bounding sphere.
       *
       * @return {Object} Serialized structure with fields representing the object state.
       */
      toJSON() {
        return {
          radius: this.radius,
          center: this.center.toArray()
        };
      }
      /**
       * Returns a serialized structure of the bounding sphere.
       *
       * @param {Object} json - The serialized json to set the sphere from.
       * @return {Box3} A reference to this bounding sphere.
       */
      fromJSON(json) {
        this.radius = json.radius;
        this.center.fromArray(json.center);
        return this;
      }
    };
    _vector$a = /* @__PURE__ */ new Vector3();
    _segCenter = /* @__PURE__ */ new Vector3();
    _segDir = /* @__PURE__ */ new Vector3();
    _diff = /* @__PURE__ */ new Vector3();
    _edge1 = /* @__PURE__ */ new Vector3();
    _edge2 = /* @__PURE__ */ new Vector3();
    _normal$1 = /* @__PURE__ */ new Vector3();
    Ray = class {
      /**
       * Constructs a new ray.
       *
       * @param {Vector3} [origin=(0,0,0)] - The origin of the ray.
       * @param {Vector3} [direction=(0,0,-1)] - The (normalized) direction of the ray.
       */
      constructor(origin = new Vector3(), direction = new Vector3(0, 0, -1)) {
        this.origin = origin;
        this.direction = direction;
      }
      /**
       * Sets the ray's components by copying the given values.
       *
       * @param {Vector3} origin - The origin.
       * @param {Vector3} direction - The direction.
       * @return {Ray} A reference to this ray.
       */
      set(origin, direction) {
        this.origin.copy(origin);
        this.direction.copy(direction);
        return this;
      }
      /**
       * Copies the values of the given ray to this instance.
       *
       * @param {Ray} ray - The ray to copy.
       * @return {Ray} A reference to this ray.
       */
      copy(ray) {
        this.origin.copy(ray.origin);
        this.direction.copy(ray.direction);
        return this;
      }
      /**
       * Returns a vector that is located at a given distance along this ray.
       *
       * @param {number} t - The distance along the ray to retrieve a position for.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} A position on the ray.
       */
      at(t, target) {
        return target.copy(this.origin).addScaledVector(this.direction, t);
      }
      /**
       * Adjusts the direction of the ray to point at the given vector in world space.
       *
       * @param {Vector3} v - The target position.
       * @return {Ray} A reference to this ray.
       */
      lookAt(v) {
        this.direction.copy(v).sub(this.origin).normalize();
        return this;
      }
      /**
       * Shift the origin of this ray along its direction by the given distance.
       *
       * @param {number} t - The distance along the ray to interpolate.
       * @return {Ray} A reference to this ray.
       */
      recast(t) {
        this.origin.copy(this.at(t, _vector$a));
        return this;
      }
      /**
       * Returns the point along this ray that is closest to the given point.
       *
       * @param {Vector3} point - A point in 3D space to get the closet location on the ray for.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} The closest point on this ray.
       */
      closestPointToPoint(point2, target) {
        target.subVectors(point2, this.origin);
        const directionDistance = target.dot(this.direction);
        if (directionDistance < 0) {
          return target.copy(this.origin);
        }
        return target.copy(this.origin).addScaledVector(this.direction, directionDistance);
      }
      /**
       * Returns the distance of the closest approach between this ray and the given point.
       *
       * @param {Vector3} point - A point in 3D space to compute the distance to.
       * @return {number} The distance.
       */
      distanceToPoint(point2) {
        return Math.sqrt(this.distanceSqToPoint(point2));
      }
      /**
       * Returns the squared distance of the closest approach between this ray and the given point.
       *
       * @param {Vector3} point - A point in 3D space to compute the distance to.
       * @return {number} The squared distance.
       */
      distanceSqToPoint(point2) {
        const directionDistance = _vector$a.subVectors(point2, this.origin).dot(this.direction);
        if (directionDistance < 0) {
          return this.origin.distanceToSquared(point2);
        }
        _vector$a.copy(this.origin).addScaledVector(this.direction, directionDistance);
        return _vector$a.distanceToSquared(point2);
      }
      /**
       * Returns the squared distance between this ray and the given line segment.
       *
       * @param {Vector3} v0 - The start point of the line segment.
       * @param {Vector3} v1 - The end point of the line segment.
       * @param {Vector3} [optionalPointOnRay] - When provided, it receives the point on this ray that is closest to the segment.
       * @param {Vector3} [optionalPointOnSegment] - When provided, it receives the point on the line segment that is closest to this ray.
       * @return {number} The squared distance.
       */
      distanceSqToSegment(v0, v1, optionalPointOnRay, optionalPointOnSegment) {
        _segCenter.copy(v0).add(v1).multiplyScalar(0.5);
        _segDir.copy(v1).sub(v0).normalize();
        _diff.copy(this.origin).sub(_segCenter);
        const segExtent = v0.distanceTo(v1) * 0.5;
        const a01 = -this.direction.dot(_segDir);
        const b0 = _diff.dot(this.direction);
        const b1 = -_diff.dot(_segDir);
        const c = _diff.lengthSq();
        const det = Math.abs(1 - a01 * a01);
        let s0, s1, sqrDist, extDet;
        if (det > 0) {
          s0 = a01 * b1 - b0;
          s1 = a01 * b0 - b1;
          extDet = segExtent * det;
          if (s0 >= 0) {
            if (s1 >= -extDet) {
              if (s1 <= extDet) {
                const invDet = 1 / det;
                s0 *= invDet;
                s1 *= invDet;
                sqrDist = s0 * (s0 + a01 * s1 + 2 * b0) + s1 * (a01 * s0 + s1 + 2 * b1) + c;
              } else {
                s1 = segExtent;
                s0 = Math.max(0, -(a01 * s1 + b0));
                sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
              }
            } else {
              s1 = -segExtent;
              s0 = Math.max(0, -(a01 * s1 + b0));
              sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
            }
          } else {
            if (s1 <= -extDet) {
              s0 = Math.max(0, -(-a01 * segExtent + b0));
              s1 = s0 > 0 ? -segExtent : Math.min(Math.max(-segExtent, -b1), segExtent);
              sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
            } else if (s1 <= extDet) {
              s0 = 0;
              s1 = Math.min(Math.max(-segExtent, -b1), segExtent);
              sqrDist = s1 * (s1 + 2 * b1) + c;
            } else {
              s0 = Math.max(0, -(a01 * segExtent + b0));
              s1 = s0 > 0 ? segExtent : Math.min(Math.max(-segExtent, -b1), segExtent);
              sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
            }
          }
        } else {
          s1 = a01 > 0 ? -segExtent : segExtent;
          s0 = Math.max(0, -(a01 * s1 + b0));
          sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
        }
        if (optionalPointOnRay) {
          optionalPointOnRay.copy(this.origin).addScaledVector(this.direction, s0);
        }
        if (optionalPointOnSegment) {
          optionalPointOnSegment.copy(_segCenter).addScaledVector(_segDir, s1);
        }
        return sqrDist;
      }
      /**
       * Intersects this ray with the given sphere, returning the intersection
       * point or `null` if there is no intersection.
       *
       * @param {Sphere} sphere - The sphere to intersect.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {?Vector3} The intersection point.
       */
      intersectSphere(sphere, target) {
        _vector$a.subVectors(sphere.center, this.origin);
        const tca = _vector$a.dot(this.direction);
        const d2 = _vector$a.dot(_vector$a) - tca * tca;
        const radius2 = sphere.radius * sphere.radius;
        if (d2 > radius2) return null;
        const thc = Math.sqrt(radius2 - d2);
        const t0 = tca - thc;
        const t1 = tca + thc;
        if (t1 < 0) return null;
        if (t0 < 0) return this.at(t1, target);
        return this.at(t0, target);
      }
      /**
       * Returns `true` if this ray intersects with the given sphere.
       *
       * @param {Sphere} sphere - The sphere to intersect.
       * @return {boolean} Whether this ray intersects with the given sphere or not.
       */
      intersectsSphere(sphere) {
        if (sphere.radius < 0) return false;
        return this.distanceSqToPoint(sphere.center) <= sphere.radius * sphere.radius;
      }
      /**
       * Computes the distance from the ray's origin to the given plane. Returns `null` if the ray
       * does not intersect with the plane.
       *
       * @param {Plane} plane - The plane to compute the distance to.
       * @return {?number} Whether this ray intersects with the given sphere or not.
       */
      distanceToPlane(plane) {
        const denominator = plane.normal.dot(this.direction);
        if (denominator === 0) {
          if (plane.distanceToPoint(this.origin) === 0) {
            return 0;
          }
          return null;
        }
        const t = -(this.origin.dot(plane.normal) + plane.constant) / denominator;
        return t >= 0 ? t : null;
      }
      /**
       * Intersects this ray with the given plane, returning the intersection
       * point or `null` if there is no intersection.
       *
       * @param {Plane} plane - The plane to intersect.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {?Vector3} The intersection point.
       */
      intersectPlane(plane, target) {
        const t = this.distanceToPlane(plane);
        if (t === null) {
          return null;
        }
        return this.at(t, target);
      }
      /**
       * Returns `true` if this ray intersects with the given plane.
       *
       * @param {Plane} plane - The plane to intersect.
       * @return {boolean} Whether this ray intersects with the given plane or not.
       */
      intersectsPlane(plane) {
        const distToPoint = plane.distanceToPoint(this.origin);
        if (distToPoint === 0) {
          return true;
        }
        const denominator = plane.normal.dot(this.direction);
        if (denominator * distToPoint < 0) {
          return true;
        }
        return false;
      }
      /**
       * Intersects this ray with the given bounding box, returning the intersection
       * point or `null` if there is no intersection.
       *
       * @param {Box3} box - The box to intersect.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {?Vector3} The intersection point.
       */
      intersectBox(box2, target) {
        let tmin, tmax, tymin, tymax, tzmin, tzmax;
        const invdirx = 1 / this.direction.x, invdiry = 1 / this.direction.y, invdirz = 1 / this.direction.z;
        const origin = this.origin;
        if (invdirx >= 0) {
          tmin = (box2.min.x - origin.x) * invdirx;
          tmax = (box2.max.x - origin.x) * invdirx;
        } else {
          tmin = (box2.max.x - origin.x) * invdirx;
          tmax = (box2.min.x - origin.x) * invdirx;
        }
        if (invdiry >= 0) {
          tymin = (box2.min.y - origin.y) * invdiry;
          tymax = (box2.max.y - origin.y) * invdiry;
        } else {
          tymin = (box2.max.y - origin.y) * invdiry;
          tymax = (box2.min.y - origin.y) * invdiry;
        }
        if (tmin > tymax || tymin > tmax) return null;
        if (tymin > tmin || isNaN(tmin)) tmin = tymin;
        if (tymax < tmax || isNaN(tmax)) tmax = tymax;
        if (invdirz >= 0) {
          tzmin = (box2.min.z - origin.z) * invdirz;
          tzmax = (box2.max.z - origin.z) * invdirz;
        } else {
          tzmin = (box2.max.z - origin.z) * invdirz;
          tzmax = (box2.min.z - origin.z) * invdirz;
        }
        if (tmin > tzmax || tzmin > tmax) return null;
        if (tzmin > tmin || tmin !== tmin) tmin = tzmin;
        if (tzmax < tmax || tmax !== tmax) tmax = tzmax;
        if (tmax < 0) return null;
        return this.at(tmin >= 0 ? tmin : tmax, target);
      }
      /**
       * Returns `true` if this ray intersects with the given box.
       *
       * @param {Box3} box - The box to intersect.
       * @return {boolean} Whether this ray intersects with the given box or not.
       */
      intersectsBox(box2) {
        return this.intersectBox(box2, _vector$a) !== null;
      }
      /**
       * Intersects this ray with the given triangle, returning the intersection
       * point or `null` if there is no intersection.
       *
       * @param {Vector3} a - The first vertex of the triangle.
       * @param {Vector3} b - The second vertex of the triangle.
       * @param {Vector3} c - The third vertex of the triangle.
       * @param {boolean} backfaceCulling - Whether to use backface culling or not.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {?Vector3} The intersection point.
       */
      intersectTriangle(a, b, c, backfaceCulling, target) {
        _edge1.subVectors(b, a);
        _edge2.subVectors(c, a);
        _normal$1.crossVectors(_edge1, _edge2);
        let DdN = this.direction.dot(_normal$1);
        let sign;
        if (DdN > 0) {
          if (backfaceCulling) return null;
          sign = 1;
        } else if (DdN < 0) {
          sign = -1;
          DdN = -DdN;
        } else {
          return null;
        }
        _diff.subVectors(this.origin, a);
        const DdQxE2 = sign * this.direction.dot(_edge2.crossVectors(_diff, _edge2));
        if (DdQxE2 < 0) {
          return null;
        }
        const DdE1xQ = sign * this.direction.dot(_edge1.cross(_diff));
        if (DdE1xQ < 0) {
          return null;
        }
        if (DdQxE2 + DdE1xQ > DdN) {
          return null;
        }
        const QdN = -sign * _diff.dot(_normal$1);
        if (QdN < 0) {
          return null;
        }
        return this.at(QdN / DdN, target);
      }
      /**
       * Transforms this ray with the given 4x4 transformation matrix.
       *
       * @param {Matrix4} matrix4 - The transformation matrix.
       * @return {Ray} A reference to this ray.
       */
      applyMatrix4(matrix4) {
        this.origin.applyMatrix4(matrix4);
        this.direction.transformDirection(matrix4);
        return this;
      }
      /**
       * Returns `true` if this ray is equal with the given one.
       *
       * @param {Ray} ray - The ray to test for equality.
       * @return {boolean} Whether this ray is equal with the given one.
       */
      equals(ray) {
        return ray.origin.equals(this.origin) && ray.direction.equals(this.direction);
      }
      /**
       * Returns a new ray with copied values from this instance.
       *
       * @return {Ray} A clone of this instance.
       */
      clone() {
        return new this.constructor().copy(this);
      }
    };
    Matrix4 = class _Matrix4 {
      /**
       * Constructs a new 4x4 matrix. The arguments are supposed to be
       * in row-major order. If no arguments are provided, the constructor
       * initializes the matrix as an identity matrix.
       *
       * @param {number} [n11] - 1-1 matrix element.
       * @param {number} [n12] - 1-2 matrix element.
       * @param {number} [n13] - 1-3 matrix element.
       * @param {number} [n14] - 1-4 matrix element.
       * @param {number} [n21] - 2-1 matrix element.
       * @param {number} [n22] - 2-2 matrix element.
       * @param {number} [n23] - 2-3 matrix element.
       * @param {number} [n24] - 2-4 matrix element.
       * @param {number} [n31] - 3-1 matrix element.
       * @param {number} [n32] - 3-2 matrix element.
       * @param {number} [n33] - 3-3 matrix element.
       * @param {number} [n34] - 3-4 matrix element.
       * @param {number} [n41] - 4-1 matrix element.
       * @param {number} [n42] - 4-2 matrix element.
       * @param {number} [n43] - 4-3 matrix element.
       * @param {number} [n44] - 4-4 matrix element.
       */
      constructor(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44) {
        _Matrix4.prototype.isMatrix4 = true;
        this.elements = [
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
        ];
        if (n11 !== void 0) {
          this.set(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44);
        }
      }
      /**
       * Sets the elements of the matrix.The arguments are supposed to be
       * in row-major order.
       *
       * @param {number} [n11] - 1-1 matrix element.
       * @param {number} [n12] - 1-2 matrix element.
       * @param {number} [n13] - 1-3 matrix element.
       * @param {number} [n14] - 1-4 matrix element.
       * @param {number} [n21] - 2-1 matrix element.
       * @param {number} [n22] - 2-2 matrix element.
       * @param {number} [n23] - 2-3 matrix element.
       * @param {number} [n24] - 2-4 matrix element.
       * @param {number} [n31] - 3-1 matrix element.
       * @param {number} [n32] - 3-2 matrix element.
       * @param {number} [n33] - 3-3 matrix element.
       * @param {number} [n34] - 3-4 matrix element.
       * @param {number} [n41] - 4-1 matrix element.
       * @param {number} [n42] - 4-2 matrix element.
       * @param {number} [n43] - 4-3 matrix element.
       * @param {number} [n44] - 4-4 matrix element.
       * @return {Matrix4} A reference to this matrix.
       */
      set(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44) {
        const te = this.elements;
        te[0] = n11;
        te[4] = n12;
        te[8] = n13;
        te[12] = n14;
        te[1] = n21;
        te[5] = n22;
        te[9] = n23;
        te[13] = n24;
        te[2] = n31;
        te[6] = n32;
        te[10] = n33;
        te[14] = n34;
        te[3] = n41;
        te[7] = n42;
        te[11] = n43;
        te[15] = n44;
        return this;
      }
      /**
       * Sets this matrix to the 4x4 identity matrix.
       *
       * @return {Matrix4} A reference to this matrix.
       */
      identity() {
        this.set(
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
        );
        return this;
      }
      /**
       * Returns a matrix with copied values from this instance.
       *
       * @return {Matrix4} A clone of this instance.
       */
      clone() {
        return new _Matrix4().fromArray(this.elements);
      }
      /**
       * Copies the values of the given matrix to this instance.
       *
       * @param {Matrix4} m - The matrix to copy.
       * @return {Matrix4} A reference to this matrix.
       */
      copy(m2) {
        const te = this.elements;
        const me = m2.elements;
        te[0] = me[0];
        te[1] = me[1];
        te[2] = me[2];
        te[3] = me[3];
        te[4] = me[4];
        te[5] = me[5];
        te[6] = me[6];
        te[7] = me[7];
        te[8] = me[8];
        te[9] = me[9];
        te[10] = me[10];
        te[11] = me[11];
        te[12] = me[12];
        te[13] = me[13];
        te[14] = me[14];
        te[15] = me[15];
        return this;
      }
      /**
       * Copies the translation component of the given matrix
       * into this matrix's translation component.
       *
       * @param {Matrix4} m - The matrix to copy the translation component.
       * @return {Matrix4} A reference to this matrix.
       */
      copyPosition(m2) {
        const te = this.elements, me = m2.elements;
        te[12] = me[12];
        te[13] = me[13];
        te[14] = me[14];
        return this;
      }
      /**
       * Set the upper 3x3 elements of this matrix to the values of given 3x3 matrix.
       *
       * @param {Matrix3} m - The 3x3 matrix.
       * @return {Matrix4} A reference to this matrix.
       */
      setFromMatrix3(m2) {
        const me = m2.elements;
        this.set(
          me[0],
          me[3],
          me[6],
          0,
          me[1],
          me[4],
          me[7],
          0,
          me[2],
          me[5],
          me[8],
          0,
          0,
          0,
          0,
          1
        );
        return this;
      }
      /**
       * Extracts the basis of this matrix into the three axis vectors provided.
       *
       * @param {Vector3} xAxis - The basis's x axis.
       * @param {Vector3} yAxis - The basis's y axis.
       * @param {Vector3} zAxis - The basis's z axis.
       * @return {Matrix4} A reference to this matrix.
       */
      extractBasis(xAxis, yAxis, zAxis) {
        xAxis.setFromMatrixColumn(this, 0);
        yAxis.setFromMatrixColumn(this, 1);
        zAxis.setFromMatrixColumn(this, 2);
        return this;
      }
      /**
       * Sets the given basis vectors to this matrix.
       *
       * @param {Vector3} xAxis - The basis's x axis.
       * @param {Vector3} yAxis - The basis's y axis.
       * @param {Vector3} zAxis - The basis's z axis.
       * @return {Matrix4} A reference to this matrix.
       */
      makeBasis(xAxis, yAxis, zAxis) {
        this.set(
          xAxis.x,
          yAxis.x,
          zAxis.x,
          0,
          xAxis.y,
          yAxis.y,
          zAxis.y,
          0,
          xAxis.z,
          yAxis.z,
          zAxis.z,
          0,
          0,
          0,
          0,
          1
        );
        return this;
      }
      /**
       * Extracts the rotation component of the given matrix
       * into this matrix's rotation component.
       *
       * Note: This method does not support reflection matrices.
       *
       * @param {Matrix4} m - The matrix.
       * @return {Matrix4} A reference to this matrix.
       */
      extractRotation(m2) {
        const te = this.elements;
        const me = m2.elements;
        const scaleX = 1 / _v1$5.setFromMatrixColumn(m2, 0).length();
        const scaleY = 1 / _v1$5.setFromMatrixColumn(m2, 1).length();
        const scaleZ = 1 / _v1$5.setFromMatrixColumn(m2, 2).length();
        te[0] = me[0] * scaleX;
        te[1] = me[1] * scaleX;
        te[2] = me[2] * scaleX;
        te[3] = 0;
        te[4] = me[4] * scaleY;
        te[5] = me[5] * scaleY;
        te[6] = me[6] * scaleY;
        te[7] = 0;
        te[8] = me[8] * scaleZ;
        te[9] = me[9] * scaleZ;
        te[10] = me[10] * scaleZ;
        te[11] = 0;
        te[12] = 0;
        te[13] = 0;
        te[14] = 0;
        te[15] = 1;
        return this;
      }
      /**
       * Sets the rotation component (the upper left 3x3 matrix) of this matrix to
       * the rotation specified by the given Euler angles. The rest of
       * the matrix is set to the identity. Depending on the {@link Euler#order},
       * there are six possible outcomes. See [this page]{@link https://en.wikipedia.org/wiki/Euler_angles#Rotation_matrix}
       * for a complete list.
       *
       * @param {Euler} euler - The Euler angles.
       * @return {Matrix4} A reference to this matrix.
       */
      makeRotationFromEuler(euler) {
        const te = this.elements;
        const x = euler.x, y = euler.y, z = euler.z;
        const a = Math.cos(x), b = Math.sin(x);
        const c = Math.cos(y), d = Math.sin(y);
        const e = Math.cos(z), f = Math.sin(z);
        if (euler.order === "XYZ") {
          const ae = a * e, af = a * f, be = b * e, bf = b * f;
          te[0] = c * e;
          te[4] = -c * f;
          te[8] = d;
          te[1] = af + be * d;
          te[5] = ae - bf * d;
          te[9] = -b * c;
          te[2] = bf - ae * d;
          te[6] = be + af * d;
          te[10] = a * c;
        } else if (euler.order === "YXZ") {
          const ce = c * e, cf = c * f, de = d * e, df = d * f;
          te[0] = ce + df * b;
          te[4] = de * b - cf;
          te[8] = a * d;
          te[1] = a * f;
          te[5] = a * e;
          te[9] = -b;
          te[2] = cf * b - de;
          te[6] = df + ce * b;
          te[10] = a * c;
        } else if (euler.order === "ZXY") {
          const ce = c * e, cf = c * f, de = d * e, df = d * f;
          te[0] = ce - df * b;
          te[4] = -a * f;
          te[8] = de + cf * b;
          te[1] = cf + de * b;
          te[5] = a * e;
          te[9] = df - ce * b;
          te[2] = -a * d;
          te[6] = b;
          te[10] = a * c;
        } else if (euler.order === "ZYX") {
          const ae = a * e, af = a * f, be = b * e, bf = b * f;
          te[0] = c * e;
          te[4] = be * d - af;
          te[8] = ae * d + bf;
          te[1] = c * f;
          te[5] = bf * d + ae;
          te[9] = af * d - be;
          te[2] = -d;
          te[6] = b * c;
          te[10] = a * c;
        } else if (euler.order === "YZX") {
          const ac = a * c, ad = a * d, bc = b * c, bd = b * d;
          te[0] = c * e;
          te[4] = bd - ac * f;
          te[8] = bc * f + ad;
          te[1] = f;
          te[5] = a * e;
          te[9] = -b * e;
          te[2] = -d * e;
          te[6] = ad * f + bc;
          te[10] = ac - bd * f;
        } else if (euler.order === "XZY") {
          const ac = a * c, ad = a * d, bc = b * c, bd = b * d;
          te[0] = c * e;
          te[4] = -f;
          te[8] = d * e;
          te[1] = ac * f + bd;
          te[5] = a * e;
          te[9] = ad * f - bc;
          te[2] = bc * f - ad;
          te[6] = b * e;
          te[10] = bd * f + ac;
        }
        te[3] = 0;
        te[7] = 0;
        te[11] = 0;
        te[12] = 0;
        te[13] = 0;
        te[14] = 0;
        te[15] = 1;
        return this;
      }
      /**
       * Sets the rotation component of this matrix to the rotation specified by
       * the given Quaternion as outlined [here]{@link https://en.wikipedia.org/wiki/Rotation_matrix#Quaternion}
       * The rest of the matrix is set to the identity.
       *
       * @param {Quaternion} q - The Quaternion.
       * @return {Matrix4} A reference to this matrix.
       */
      makeRotationFromQuaternion(q) {
        return this.compose(_zero, q, _one);
      }
      /**
       * Sets the rotation component of the transformation matrix, looking from `eye` towards
       * `target`, and oriented by the up-direction.
       *
       * @param {Vector3} eye - The eye vector.
       * @param {Vector3} target - The target vector.
       * @param {Vector3} up - The up vector.
       * @return {Matrix4} A reference to this matrix.
       */
      lookAt(eye, target, up) {
        const te = this.elements;
        _z.subVectors(eye, target);
        if (_z.lengthSq() === 0) {
          _z.z = 1;
        }
        _z.normalize();
        _x.crossVectors(up, _z);
        if (_x.lengthSq() === 0) {
          if (Math.abs(up.z) === 1) {
            _z.x += 1e-4;
          } else {
            _z.z += 1e-4;
          }
          _z.normalize();
          _x.crossVectors(up, _z);
        }
        _x.normalize();
        _y.crossVectors(_z, _x);
        te[0] = _x.x;
        te[4] = _y.x;
        te[8] = _z.x;
        te[1] = _x.y;
        te[5] = _y.y;
        te[9] = _z.y;
        te[2] = _x.z;
        te[6] = _y.z;
        te[10] = _z.z;
        return this;
      }
      /**
       * Post-multiplies this matrix by the given 4x4 matrix.
       *
       * @param {Matrix4} m - The matrix to multiply with.
       * @return {Matrix4} A reference to this matrix.
       */
      multiply(m2) {
        return this.multiplyMatrices(this, m2);
      }
      /**
       * Pre-multiplies this matrix by the given 4x4 matrix.
       *
       * @param {Matrix4} m - The matrix to multiply with.
       * @return {Matrix4} A reference to this matrix.
       */
      premultiply(m2) {
        return this.multiplyMatrices(m2, this);
      }
      /**
       * Multiples the given 4x4 matrices and stores the result
       * in this matrix.
       *
       * @param {Matrix4} a - The first matrix.
       * @param {Matrix4} b - The second matrix.
       * @return {Matrix4} A reference to this matrix.
       */
      multiplyMatrices(a, b) {
        const ae = a.elements;
        const be = b.elements;
        const te = this.elements;
        const a11 = ae[0], a12 = ae[4], a13 = ae[8], a14 = ae[12];
        const a21 = ae[1], a22 = ae[5], a23 = ae[9], a24 = ae[13];
        const a31 = ae[2], a32 = ae[6], a33 = ae[10], a34 = ae[14];
        const a41 = ae[3], a42 = ae[7], a43 = ae[11], a44 = ae[15];
        const b11 = be[0], b12 = be[4], b13 = be[8], b14 = be[12];
        const b21 = be[1], b22 = be[5], b23 = be[9], b24 = be[13];
        const b31 = be[2], b32 = be[6], b33 = be[10], b34 = be[14];
        const b41 = be[3], b42 = be[7], b43 = be[11], b44 = be[15];
        te[0] = a11 * b11 + a12 * b21 + a13 * b31 + a14 * b41;
        te[4] = a11 * b12 + a12 * b22 + a13 * b32 + a14 * b42;
        te[8] = a11 * b13 + a12 * b23 + a13 * b33 + a14 * b43;
        te[12] = a11 * b14 + a12 * b24 + a13 * b34 + a14 * b44;
        te[1] = a21 * b11 + a22 * b21 + a23 * b31 + a24 * b41;
        te[5] = a21 * b12 + a22 * b22 + a23 * b32 + a24 * b42;
        te[9] = a21 * b13 + a22 * b23 + a23 * b33 + a24 * b43;
        te[13] = a21 * b14 + a22 * b24 + a23 * b34 + a24 * b44;
        te[2] = a31 * b11 + a32 * b21 + a33 * b31 + a34 * b41;
        te[6] = a31 * b12 + a32 * b22 + a33 * b32 + a34 * b42;
        te[10] = a31 * b13 + a32 * b23 + a33 * b33 + a34 * b43;
        te[14] = a31 * b14 + a32 * b24 + a33 * b34 + a34 * b44;
        te[3] = a41 * b11 + a42 * b21 + a43 * b31 + a44 * b41;
        te[7] = a41 * b12 + a42 * b22 + a43 * b32 + a44 * b42;
        te[11] = a41 * b13 + a42 * b23 + a43 * b33 + a44 * b43;
        te[15] = a41 * b14 + a42 * b24 + a43 * b34 + a44 * b44;
        return this;
      }
      /**
       * Multiplies every component of the matrix by the given scalar.
       *
       * @param {number} s - The scalar.
       * @return {Matrix4} A reference to this matrix.
       */
      multiplyScalar(s) {
        const te = this.elements;
        te[0] *= s;
        te[4] *= s;
        te[8] *= s;
        te[12] *= s;
        te[1] *= s;
        te[5] *= s;
        te[9] *= s;
        te[13] *= s;
        te[2] *= s;
        te[6] *= s;
        te[10] *= s;
        te[14] *= s;
        te[3] *= s;
        te[7] *= s;
        te[11] *= s;
        te[15] *= s;
        return this;
      }
      /**
       * Computes and returns the determinant of this matrix.
       *
       * Based on the method outlined [here]{@link http://www.euclideanspace.com/maths/algebra/matrix/functions/inverse/fourD/index.html}.
       *
       * @return {number} The determinant.
       */
      determinant() {
        const te = this.elements;
        const n11 = te[0], n12 = te[4], n13 = te[8], n14 = te[12];
        const n21 = te[1], n22 = te[5], n23 = te[9], n24 = te[13];
        const n31 = te[2], n32 = te[6], n33 = te[10], n34 = te[14];
        const n41 = te[3], n42 = te[7], n43 = te[11], n44 = te[15];
        return n41 * (+n14 * n23 * n32 - n13 * n24 * n32 - n14 * n22 * n33 + n12 * n24 * n33 + n13 * n22 * n34 - n12 * n23 * n34) + n42 * (+n11 * n23 * n34 - n11 * n24 * n33 + n14 * n21 * n33 - n13 * n21 * n34 + n13 * n24 * n31 - n14 * n23 * n31) + n43 * (+n11 * n24 * n32 - n11 * n22 * n34 - n14 * n21 * n32 + n12 * n21 * n34 + n14 * n22 * n31 - n12 * n24 * n31) + n44 * (-n13 * n22 * n31 - n11 * n23 * n32 + n11 * n22 * n33 + n13 * n21 * n32 - n12 * n21 * n33 + n12 * n23 * n31);
      }
      /**
       * Transposes this matrix in place.
       *
       * @return {Matrix4} A reference to this matrix.
       */
      transpose() {
        const te = this.elements;
        let tmp;
        tmp = te[1];
        te[1] = te[4];
        te[4] = tmp;
        tmp = te[2];
        te[2] = te[8];
        te[8] = tmp;
        tmp = te[6];
        te[6] = te[9];
        te[9] = tmp;
        tmp = te[3];
        te[3] = te[12];
        te[12] = tmp;
        tmp = te[7];
        te[7] = te[13];
        te[13] = tmp;
        tmp = te[11];
        te[11] = te[14];
        te[14] = tmp;
        return this;
      }
      /**
       * Sets the position component for this matrix from the given vector,
       * without affecting the rest of the matrix.
       *
       * @param {number|Vector3} x - The x component of the vector or alternatively the vector object.
       * @param {number} y - The y component of the vector.
       * @param {number} z - The z component of the vector.
       * @return {Matrix4} A reference to this matrix.
       */
      setPosition(x, y, z) {
        const te = this.elements;
        if (x.isVector3) {
          te[12] = x.x;
          te[13] = x.y;
          te[14] = x.z;
        } else {
          te[12] = x;
          te[13] = y;
          te[14] = z;
        }
        return this;
      }
      /**
       * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
       * You can not invert with a determinant of zero. If you attempt this, the method produces
       * a zero matrix instead.
       *
       * @return {Matrix4} A reference to this matrix.
       */
      invert() {
        const te = this.elements, n11 = te[0], n21 = te[1], n31 = te[2], n41 = te[3], n12 = te[4], n22 = te[5], n32 = te[6], n42 = te[7], n13 = te[8], n23 = te[9], n33 = te[10], n43 = te[11], n14 = te[12], n24 = te[13], n34 = te[14], n44 = te[15], t11 = n23 * n34 * n42 - n24 * n33 * n42 + n24 * n32 * n43 - n22 * n34 * n43 - n23 * n32 * n44 + n22 * n33 * n44, t12 = n14 * n33 * n42 - n13 * n34 * n42 - n14 * n32 * n43 + n12 * n34 * n43 + n13 * n32 * n44 - n12 * n33 * n44, t13 = n13 * n24 * n42 - n14 * n23 * n42 + n14 * n22 * n43 - n12 * n24 * n43 - n13 * n22 * n44 + n12 * n23 * n44, t14 = n14 * n23 * n32 - n13 * n24 * n32 - n14 * n22 * n33 + n12 * n24 * n33 + n13 * n22 * n34 - n12 * n23 * n34;
        const det = n11 * t11 + n21 * t12 + n31 * t13 + n41 * t14;
        if (det === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        const detInv = 1 / det;
        te[0] = t11 * detInv;
        te[1] = (n24 * n33 * n41 - n23 * n34 * n41 - n24 * n31 * n43 + n21 * n34 * n43 + n23 * n31 * n44 - n21 * n33 * n44) * detInv;
        te[2] = (n22 * n34 * n41 - n24 * n32 * n41 + n24 * n31 * n42 - n21 * n34 * n42 - n22 * n31 * n44 + n21 * n32 * n44) * detInv;
        te[3] = (n23 * n32 * n41 - n22 * n33 * n41 - n23 * n31 * n42 + n21 * n33 * n42 + n22 * n31 * n43 - n21 * n32 * n43) * detInv;
        te[4] = t12 * detInv;
        te[5] = (n13 * n34 * n41 - n14 * n33 * n41 + n14 * n31 * n43 - n11 * n34 * n43 - n13 * n31 * n44 + n11 * n33 * n44) * detInv;
        te[6] = (n14 * n32 * n41 - n12 * n34 * n41 - n14 * n31 * n42 + n11 * n34 * n42 + n12 * n31 * n44 - n11 * n32 * n44) * detInv;
        te[7] = (n12 * n33 * n41 - n13 * n32 * n41 + n13 * n31 * n42 - n11 * n33 * n42 - n12 * n31 * n43 + n11 * n32 * n43) * detInv;
        te[8] = t13 * detInv;
        te[9] = (n14 * n23 * n41 - n13 * n24 * n41 - n14 * n21 * n43 + n11 * n24 * n43 + n13 * n21 * n44 - n11 * n23 * n44) * detInv;
        te[10] = (n12 * n24 * n41 - n14 * n22 * n41 + n14 * n21 * n42 - n11 * n24 * n42 - n12 * n21 * n44 + n11 * n22 * n44) * detInv;
        te[11] = (n13 * n22 * n41 - n12 * n23 * n41 - n13 * n21 * n42 + n11 * n23 * n42 + n12 * n21 * n43 - n11 * n22 * n43) * detInv;
        te[12] = t14 * detInv;
        te[13] = (n13 * n24 * n31 - n14 * n23 * n31 + n14 * n21 * n33 - n11 * n24 * n33 - n13 * n21 * n34 + n11 * n23 * n34) * detInv;
        te[14] = (n14 * n22 * n31 - n12 * n24 * n31 - n14 * n21 * n32 + n11 * n24 * n32 + n12 * n21 * n34 - n11 * n22 * n34) * detInv;
        te[15] = (n12 * n23 * n31 - n13 * n22 * n31 + n13 * n21 * n32 - n11 * n23 * n32 - n12 * n21 * n33 + n11 * n22 * n33) * detInv;
        return this;
      }
      /**
       * Multiplies the columns of this matrix by the given vector.
       *
       * @param {Vector3} v - The scale vector.
       * @return {Matrix4} A reference to this matrix.
       */
      scale(v) {
        const te = this.elements;
        const x = v.x, y = v.y, z = v.z;
        te[0] *= x;
        te[4] *= y;
        te[8] *= z;
        te[1] *= x;
        te[5] *= y;
        te[9] *= z;
        te[2] *= x;
        te[6] *= y;
        te[10] *= z;
        te[3] *= x;
        te[7] *= y;
        te[11] *= z;
        return this;
      }
      /**
       * Gets the maximum scale value of the three axes.
       *
       * @return {number} The maximum scale.
       */
      getMaxScaleOnAxis() {
        const te = this.elements;
        const scaleXSq = te[0] * te[0] + te[1] * te[1] + te[2] * te[2];
        const scaleYSq = te[4] * te[4] + te[5] * te[5] + te[6] * te[6];
        const scaleZSq = te[8] * te[8] + te[9] * te[9] + te[10] * te[10];
        return Math.sqrt(Math.max(scaleXSq, scaleYSq, scaleZSq));
      }
      /**
       * Sets this matrix as a translation transform from the given vector.
       *
       * @param {number|Vector3} x - The amount to translate in the X axis or alternatively a translation vector.
       * @param {number} y - The amount to translate in the Y axis.
       * @param {number} z - The amount to translate in the z axis.
       * @return {Matrix4} A reference to this matrix.
       */
      makeTranslation(x, y, z) {
        if (x.isVector3) {
          this.set(
            1,
            0,
            0,
            x.x,
            0,
            1,
            0,
            x.y,
            0,
            0,
            1,
            x.z,
            0,
            0,
            0,
            1
          );
        } else {
          this.set(
            1,
            0,
            0,
            x,
            0,
            1,
            0,
            y,
            0,
            0,
            1,
            z,
            0,
            0,
            0,
            1
          );
        }
        return this;
      }
      /**
       * Sets this matrix as a rotational transformation around the X axis by
       * the given angle.
       *
       * @param {number} theta - The rotation in radians.
       * @return {Matrix4} A reference to this matrix.
       */
      makeRotationX(theta) {
        const c = Math.cos(theta), s = Math.sin(theta);
        this.set(
          1,
          0,
          0,
          0,
          0,
          c,
          -s,
          0,
          0,
          s,
          c,
          0,
          0,
          0,
          0,
          1
        );
        return this;
      }
      /**
       * Sets this matrix as a rotational transformation around the Y axis by
       * the given angle.
       *
       * @param {number} theta - The rotation in radians.
       * @return {Matrix4} A reference to this matrix.
       */
      makeRotationY(theta) {
        const c = Math.cos(theta), s = Math.sin(theta);
        this.set(
          c,
          0,
          s,
          0,
          0,
          1,
          0,
          0,
          -s,
          0,
          c,
          0,
          0,
          0,
          0,
          1
        );
        return this;
      }
      /**
       * Sets this matrix as a rotational transformation around the Z axis by
       * the given angle.
       *
       * @param {number} theta - The rotation in radians.
       * @return {Matrix4} A reference to this matrix.
       */
      makeRotationZ(theta) {
        const c = Math.cos(theta), s = Math.sin(theta);
        this.set(
          c,
          -s,
          0,
          0,
          s,
          c,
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
        );
        return this;
      }
      /**
       * Sets this matrix as a rotational transformation around the given axis by
       * the given angle.
       *
       * This is a somewhat controversial but mathematically sound alternative to
       * rotating via Quaternions. See the discussion [here]{@link https://www.gamedev.net/articles/programming/math-and-physics/do-we-really-need-quaternions-r1199}.
       *
       * @param {Vector3} axis - The normalized rotation axis.
       * @param {number} angle - The rotation in radians.
       * @return {Matrix4} A reference to this matrix.
       */
      makeRotationAxis(axis, angle) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        const t = 1 - c;
        const x = axis.x, y = axis.y, z = axis.z;
        const tx = t * x, ty = t * y;
        this.set(
          tx * x + c,
          tx * y - s * z,
          tx * z + s * y,
          0,
          tx * y + s * z,
          ty * y + c,
          ty * z - s * x,
          0,
          tx * z - s * y,
          ty * z + s * x,
          t * z * z + c,
          0,
          0,
          0,
          0,
          1
        );
        return this;
      }
      /**
       * Sets this matrix as a scale transformation.
       *
       * @param {number} x - The amount to scale in the X axis.
       * @param {number} y - The amount to scale in the Y axis.
       * @param {number} z - The amount to scale in the Z axis.
       * @return {Matrix4} A reference to this matrix.
       */
      makeScale(x, y, z) {
        this.set(
          x,
          0,
          0,
          0,
          0,
          y,
          0,
          0,
          0,
          0,
          z,
          0,
          0,
          0,
          0,
          1
        );
        return this;
      }
      /**
       * Sets this matrix as a shear transformation.
       *
       * @param {number} xy - The amount to shear X by Y.
       * @param {number} xz - The amount to shear X by Z.
       * @param {number} yx - The amount to shear Y by X.
       * @param {number} yz - The amount to shear Y by Z.
       * @param {number} zx - The amount to shear Z by X.
       * @param {number} zy - The amount to shear Z by Y.
       * @return {Matrix4} A reference to this matrix.
       */
      makeShear(xy, xz, yx, yz, zx, zy) {
        this.set(
          1,
          yx,
          zx,
          0,
          xy,
          1,
          zy,
          0,
          xz,
          yz,
          1,
          0,
          0,
          0,
          0,
          1
        );
        return this;
      }
      /**
       * Sets this matrix to the transformation composed of the given position,
       * rotation (Quaternion) and scale.
       *
       * @param {Vector3} position - The position vector.
       * @param {Quaternion} quaternion - The rotation as a Quaternion.
       * @param {Vector3} scale - The scale vector.
       * @return {Matrix4} A reference to this matrix.
       */
      compose(position, quaternion, scale) {
        const te = this.elements;
        const x = quaternion._x, y = quaternion._y, z = quaternion._z, w = quaternion._w;
        const x2 = x + x, y2 = y + y, z2 = z + z;
        const xx = x * x2, xy = x * y2, xz = x * z2;
        const yy = y * y2, yz = y * z2, zz = z * z2;
        const wx = w * x2, wy = w * y2, wz = w * z2;
        const sx = scale.x, sy = scale.y, sz = scale.z;
        te[0] = (1 - (yy + zz)) * sx;
        te[1] = (xy + wz) * sx;
        te[2] = (xz - wy) * sx;
        te[3] = 0;
        te[4] = (xy - wz) * sy;
        te[5] = (1 - (xx + zz)) * sy;
        te[6] = (yz + wx) * sy;
        te[7] = 0;
        te[8] = (xz + wy) * sz;
        te[9] = (yz - wx) * sz;
        te[10] = (1 - (xx + yy)) * sz;
        te[11] = 0;
        te[12] = position.x;
        te[13] = position.y;
        te[14] = position.z;
        te[15] = 1;
        return this;
      }
      /**
       * Decomposes this matrix into its position, rotation and scale components
       * and provides the result in the given objects.
       *
       * Note: Not all matrices are decomposable in this way. For example, if an
       * object has a non-uniformly scaled parent, then the object's world matrix
       * may not be decomposable, and this method may not be appropriate.
       *
       * @param {Vector3} position - The position vector.
       * @param {Quaternion} quaternion - The rotation as a Quaternion.
       * @param {Vector3} scale - The scale vector.
       * @return {Matrix4} A reference to this matrix.
       */
      decompose(position, quaternion, scale) {
        const te = this.elements;
        let sx = _v1$5.set(te[0], te[1], te[2]).length();
        const sy = _v1$5.set(te[4], te[5], te[6]).length();
        const sz = _v1$5.set(te[8], te[9], te[10]).length();
        const det = this.determinant();
        if (det < 0) sx = -sx;
        position.x = te[12];
        position.y = te[13];
        position.z = te[14];
        _m1$2.copy(this);
        const invSX = 1 / sx;
        const invSY = 1 / sy;
        const invSZ = 1 / sz;
        _m1$2.elements[0] *= invSX;
        _m1$2.elements[1] *= invSX;
        _m1$2.elements[2] *= invSX;
        _m1$2.elements[4] *= invSY;
        _m1$2.elements[5] *= invSY;
        _m1$2.elements[6] *= invSY;
        _m1$2.elements[8] *= invSZ;
        _m1$2.elements[9] *= invSZ;
        _m1$2.elements[10] *= invSZ;
        quaternion.setFromRotationMatrix(_m1$2);
        scale.x = sx;
        scale.y = sy;
        scale.z = sz;
        return this;
      }
      /**
      	 * Creates a perspective projection matrix. This is used internally by
      	 * {@link PerspectiveCamera#updateProjectionMatrix}.
      
      	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
      	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
      	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
      	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
      	 * @param {number} near - The distance from the camera to the near plane.
      	 * @param {number} far - The distance from the camera to the far plane.
      	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
      	 * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
      	 * @return {Matrix4} A reference to this matrix.
      	 */
      makePerspective(left, right, top, bottom, near, far, coordinateSystem = WebGLCoordinateSystem, reversedDepth = false) {
        const te = this.elements;
        const x = 2 * near / (right - left);
        const y = 2 * near / (top - bottom);
        const a = (right + left) / (right - left);
        const b = (top + bottom) / (top - bottom);
        let c, d;
        if (reversedDepth) {
          c = near / (far - near);
          d = far * near / (far - near);
        } else {
          if (coordinateSystem === WebGLCoordinateSystem) {
            c = -(far + near) / (far - near);
            d = -2 * far * near / (far - near);
          } else if (coordinateSystem === WebGPUCoordinateSystem) {
            c = -far / (far - near);
            d = -far * near / (far - near);
          } else {
            throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + coordinateSystem);
          }
        }
        te[0] = x;
        te[4] = 0;
        te[8] = a;
        te[12] = 0;
        te[1] = 0;
        te[5] = y;
        te[9] = b;
        te[13] = 0;
        te[2] = 0;
        te[6] = 0;
        te[10] = c;
        te[14] = d;
        te[3] = 0;
        te[7] = 0;
        te[11] = -1;
        te[15] = 0;
        return this;
      }
      /**
      	 * Creates a orthographic projection matrix. This is used internally by
      	 * {@link OrthographicCamera#updateProjectionMatrix}.
      
      	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
      	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
      	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
      	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
      	 * @param {number} near - The distance from the camera to the near plane.
      	 * @param {number} far - The distance from the camera to the far plane.
      	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
      	 * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
      	 * @return {Matrix4} A reference to this matrix.
      	 */
      makeOrthographic(left, right, top, bottom, near, far, coordinateSystem = WebGLCoordinateSystem, reversedDepth = false) {
        const te = this.elements;
        const x = 2 / (right - left);
        const y = 2 / (top - bottom);
        const a = -(right + left) / (right - left);
        const b = -(top + bottom) / (top - bottom);
        let c, d;
        if (reversedDepth) {
          c = 1 / (far - near);
          d = far / (far - near);
        } else {
          if (coordinateSystem === WebGLCoordinateSystem) {
            c = -2 / (far - near);
            d = -(far + near) / (far - near);
          } else if (coordinateSystem === WebGPUCoordinateSystem) {
            c = -1 / (far - near);
            d = -near / (far - near);
          } else {
            throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + coordinateSystem);
          }
        }
        te[0] = x;
        te[4] = 0;
        te[8] = 0;
        te[12] = a;
        te[1] = 0;
        te[5] = y;
        te[9] = 0;
        te[13] = b;
        te[2] = 0;
        te[6] = 0;
        te[10] = c;
        te[14] = d;
        te[3] = 0;
        te[7] = 0;
        te[11] = 0;
        te[15] = 1;
        return this;
      }
      /**
       * Returns `true` if this matrix is equal with the given one.
       *
       * @param {Matrix4} matrix - The matrix to test for equality.
       * @return {boolean} Whether this matrix is equal with the given one.
       */
      equals(matrix) {
        const te = this.elements;
        const me = matrix.elements;
        for (let i = 0; i < 16; i++) {
          if (te[i] !== me[i]) return false;
        }
        return true;
      }
      /**
       * Sets the elements of the matrix from the given array.
       *
       * @param {Array<number>} array - The matrix elements in column-major order.
       * @param {number} [offset=0] - Index of the first element in the array.
       * @return {Matrix4} A reference to this matrix.
       */
      fromArray(array, offset = 0) {
        for (let i = 0; i < 16; i++) {
          this.elements[i] = array[i + offset];
        }
        return this;
      }
      /**
       * Writes the elements of this matrix to the given array. If no array is provided,
       * the method returns a new instance.
       *
       * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
       * @param {number} [offset=0] - Index of the first element in the array.
       * @return {Array<number>} The matrix elements in column-major order.
       */
      toArray(array = [], offset = 0) {
        const te = this.elements;
        array[offset] = te[0];
        array[offset + 1] = te[1];
        array[offset + 2] = te[2];
        array[offset + 3] = te[3];
        array[offset + 4] = te[4];
        array[offset + 5] = te[5];
        array[offset + 6] = te[6];
        array[offset + 7] = te[7];
        array[offset + 8] = te[8];
        array[offset + 9] = te[9];
        array[offset + 10] = te[10];
        array[offset + 11] = te[11];
        array[offset + 12] = te[12];
        array[offset + 13] = te[13];
        array[offset + 14] = te[14];
        array[offset + 15] = te[15];
        return array;
      }
    };
    _v1$5 = /* @__PURE__ */ new Vector3();
    _m1$2 = /* @__PURE__ */ new Matrix4();
    _zero = /* @__PURE__ */ new Vector3(0, 0, 0);
    _one = /* @__PURE__ */ new Vector3(1, 1, 1);
    _x = /* @__PURE__ */ new Vector3();
    _y = /* @__PURE__ */ new Vector3();
    _z = /* @__PURE__ */ new Vector3();
    _matrix$2 = /* @__PURE__ */ new Matrix4();
    _quaternion$3 = /* @__PURE__ */ new Quaternion();
    Euler = class _Euler {
      /**
       * Constructs a new euler instance.
       *
       * @param {number} [x=0] - The angle of the x axis in radians.
       * @param {number} [y=0] - The angle of the y axis in radians.
       * @param {number} [z=0] - The angle of the z axis in radians.
       * @param {string} [order=Euler.DEFAULT_ORDER] - A string representing the order that the rotations are applied.
       */
      constructor(x = 0, y = 0, z = 0, order = _Euler.DEFAULT_ORDER) {
        this.isEuler = true;
        this._x = x;
        this._y = y;
        this._z = z;
        this._order = order;
      }
      /**
       * The angle of the x axis in radians.
       *
       * @type {number}
       * @default 0
       */
      get x() {
        return this._x;
      }
      set x(value) {
        this._x = value;
        this._onChangeCallback();
      }
      /**
       * The angle of the y axis in radians.
       *
       * @type {number}
       * @default 0
       */
      get y() {
        return this._y;
      }
      set y(value) {
        this._y = value;
        this._onChangeCallback();
      }
      /**
       * The angle of the z axis in radians.
       *
       * @type {number}
       * @default 0
       */
      get z() {
        return this._z;
      }
      set z(value) {
        this._z = value;
        this._onChangeCallback();
      }
      /**
       * A string representing the order that the rotations are applied.
       *
       * @type {string}
       * @default 'XYZ'
       */
      get order() {
        return this._order;
      }
      set order(value) {
        this._order = value;
        this._onChangeCallback();
      }
      /**
       * Sets the Euler components.
       *
       * @param {number} x - The angle of the x axis in radians.
       * @param {number} y - The angle of the y axis in radians.
       * @param {number} z - The angle of the z axis in radians.
       * @param {string} [order] - A string representing the order that the rotations are applied.
       * @return {Euler} A reference to this Euler instance.
       */
      set(x, y, z, order = this._order) {
        this._x = x;
        this._y = y;
        this._z = z;
        this._order = order;
        this._onChangeCallback();
        return this;
      }
      /**
       * Returns a new Euler instance with copied values from this instance.
       *
       * @return {Euler} A clone of this instance.
       */
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._order);
      }
      /**
       * Copies the values of the given Euler instance to this instance.
       *
       * @param {Euler} euler - The Euler instance to copy.
       * @return {Euler} A reference to this Euler instance.
       */
      copy(euler) {
        this._x = euler._x;
        this._y = euler._y;
        this._z = euler._z;
        this._order = euler._order;
        this._onChangeCallback();
        return this;
      }
      /**
       * Sets the angles of this Euler instance from a pure rotation matrix.
       *
       * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
       * @param {string} [order] - A string representing the order that the rotations are applied.
       * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
       * @return {Euler} A reference to this Euler instance.
       */
      setFromRotationMatrix(m2, order = this._order, update = true) {
        const te = m2.elements;
        const m11 = te[0], m12 = te[4], m13 = te[8];
        const m21 = te[1], m22 = te[5], m23 = te[9];
        const m31 = te[2], m32 = te[6], m33 = te[10];
        switch (order) {
          case "XYZ":
            this._y = Math.asin(clamp2(m13, -1, 1));
            if (Math.abs(m13) < 0.9999999) {
              this._x = Math.atan2(-m23, m33);
              this._z = Math.atan2(-m12, m11);
            } else {
              this._x = Math.atan2(m32, m22);
              this._z = 0;
            }
            break;
          case "YXZ":
            this._x = Math.asin(-clamp2(m23, -1, 1));
            if (Math.abs(m23) < 0.9999999) {
              this._y = Math.atan2(m13, m33);
              this._z = Math.atan2(m21, m22);
            } else {
              this._y = Math.atan2(-m31, m11);
              this._z = 0;
            }
            break;
          case "ZXY":
            this._x = Math.asin(clamp2(m32, -1, 1));
            if (Math.abs(m32) < 0.9999999) {
              this._y = Math.atan2(-m31, m33);
              this._z = Math.atan2(-m12, m22);
            } else {
              this._y = 0;
              this._z = Math.atan2(m21, m11);
            }
            break;
          case "ZYX":
            this._y = Math.asin(-clamp2(m31, -1, 1));
            if (Math.abs(m31) < 0.9999999) {
              this._x = Math.atan2(m32, m33);
              this._z = Math.atan2(m21, m11);
            } else {
              this._x = 0;
              this._z = Math.atan2(-m12, m22);
            }
            break;
          case "YZX":
            this._z = Math.asin(clamp2(m21, -1, 1));
            if (Math.abs(m21) < 0.9999999) {
              this._x = Math.atan2(-m23, m22);
              this._y = Math.atan2(-m31, m11);
            } else {
              this._x = 0;
              this._y = Math.atan2(m13, m33);
            }
            break;
          case "XZY":
            this._z = Math.asin(-clamp2(m12, -1, 1));
            if (Math.abs(m12) < 0.9999999) {
              this._x = Math.atan2(m32, m22);
              this._y = Math.atan2(m13, m11);
            } else {
              this._x = Math.atan2(-m23, m33);
              this._y = 0;
            }
            break;
          default:
            console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + order);
        }
        this._order = order;
        if (update === true) this._onChangeCallback();
        return this;
      }
      /**
       * Sets the angles of this Euler instance from a normalized quaternion.
       *
       * @param {Quaternion} q - A normalized Quaternion.
       * @param {string} [order] - A string representing the order that the rotations are applied.
       * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
       * @return {Euler} A reference to this Euler instance.
       */
      setFromQuaternion(q, order, update) {
        _matrix$2.makeRotationFromQuaternion(q);
        return this.setFromRotationMatrix(_matrix$2, order, update);
      }
      /**
       * Sets the angles of this Euler instance from the given vector.
       *
       * @param {Vector3} v - The vector.
       * @param {string} [order] - A string representing the order that the rotations are applied.
       * @return {Euler} A reference to this Euler instance.
       */
      setFromVector3(v, order = this._order) {
        return this.set(v.x, v.y, v.z, order);
      }
      /**
       * Resets the euler angle with a new order by creating a quaternion from this
       * euler angle and then setting this euler angle with the quaternion and the
       * new order.
       *
       * Warning: This discards revolution information.
       *
       * @param {string} [newOrder] - A string representing the new order that the rotations are applied.
       * @return {Euler} A reference to this Euler instance.
       */
      reorder(newOrder) {
        _quaternion$3.setFromEuler(this);
        return this.setFromQuaternion(_quaternion$3, newOrder);
      }
      /**
       * Returns `true` if this Euler instance is equal with the given one.
       *
       * @param {Euler} euler - The Euler instance to test for equality.
       * @return {boolean} Whether this Euler instance is equal with the given one.
       */
      equals(euler) {
        return euler._x === this._x && euler._y === this._y && euler._z === this._z && euler._order === this._order;
      }
      /**
       * Sets this Euler instance's components to values from the given array. The first three
       * entries of the array are assign to the x,y and z components. An optional fourth entry
       * defines the Euler order.
       *
       * @param {Array<number,number,number,?string>} array - An array holding the Euler component values.
       * @return {Euler} A reference to this Euler instance.
       */
      fromArray(array) {
        this._x = array[0];
        this._y = array[1];
        this._z = array[2];
        if (array[3] !== void 0) this._order = array[3];
        this._onChangeCallback();
        return this;
      }
      /**
       * Writes the components of this Euler instance to the given array. If no array is provided,
       * the method returns a new instance.
       *
       * @param {Array<number,number,number,string>} [array=[]] - The target array holding the Euler components.
       * @param {number} [offset=0] - Index of the first element in the array.
       * @return {Array<number,number,number,string>} The Euler components.
       */
      toArray(array = [], offset = 0) {
        array[offset] = this._x;
        array[offset + 1] = this._y;
        array[offset + 2] = this._z;
        array[offset + 3] = this._order;
        return array;
      }
      _onChange(callback) {
        this._onChangeCallback = callback;
        return this;
      }
      _onChangeCallback() {
      }
      *[Symbol.iterator]() {
        yield this._x;
        yield this._y;
        yield this._z;
        yield this._order;
      }
    };
    Euler.DEFAULT_ORDER = "XYZ";
    Layers = class {
      /**
       * Constructs a new layers instance, with membership
       * initially set to layer `0`.
       */
      constructor() {
        this.mask = 1 | 0;
      }
      /**
       * Sets membership to the given layer, and remove membership all other layers.
       *
       * @param {number} layer - The layer to set.
       */
      set(layer) {
        this.mask = (1 << layer | 0) >>> 0;
      }
      /**
       * Adds membership of the given layer.
       *
       * @param {number} layer - The layer to enable.
       */
      enable(layer) {
        this.mask |= 1 << layer | 0;
      }
      /**
       * Adds membership to all layers.
       */
      enableAll() {
        this.mask = 4294967295 | 0;
      }
      /**
       * Toggles the membership of the given layer.
       *
       * @param {number} layer - The layer to toggle.
       */
      toggle(layer) {
        this.mask ^= 1 << layer | 0;
      }
      /**
       * Removes membership of the given layer.
       *
       * @param {number} layer - The layer to enable.
       */
      disable(layer) {
        this.mask &= ~(1 << layer | 0);
      }
      /**
       * Removes the membership from all layers.
       */
      disableAll() {
        this.mask = 0;
      }
      /**
       * Returns `true` if this and the given layers object have at least one
       * layer in common.
       *
       * @param {Layers} layers - The layers to test.
       * @return {boolean } Whether this and the given layers object have at least one layer in common or not.
       */
      test(layers2) {
        return (this.mask & layers2.mask) !== 0;
      }
      /**
       * Returns `true` if the given layer is enabled.
       *
       * @param {number} layer - The layer to test.
       * @return {boolean } Whether the given layer is enabled or not.
       */
      isEnabled(layer) {
        return (this.mask & (1 << layer | 0)) !== 0;
      }
    };
    _object3DId = 0;
    _v1$4 = /* @__PURE__ */ new Vector3();
    _q1 = /* @__PURE__ */ new Quaternion();
    _m1$1 = /* @__PURE__ */ new Matrix4();
    _target = /* @__PURE__ */ new Vector3();
    _position$3 = /* @__PURE__ */ new Vector3();
    _scale$2 = /* @__PURE__ */ new Vector3();
    _quaternion$2 = /* @__PURE__ */ new Quaternion();
    _xAxis = /* @__PURE__ */ new Vector3(1, 0, 0);
    _yAxis = /* @__PURE__ */ new Vector3(0, 1, 0);
    _zAxis = /* @__PURE__ */ new Vector3(0, 0, 1);
    _addedEvent = { type: "added" };
    _removedEvent = { type: "removed" };
    _childaddedEvent = { type: "childadded", child: null };
    _childremovedEvent = { type: "childremoved", child: null };
    Object3D = class _Object3D extends EventDispatcher {
      /**
       * Constructs a new 3D object.
       */
      constructor() {
        super();
        this.isObject3D = true;
        Object.defineProperty(this, "id", { value: _object3DId++ });
        this.uuid = generateUUID();
        this.name = "";
        this.type = "Object3D";
        this.parent = null;
        this.children = [];
        this.up = _Object3D.DEFAULT_UP.clone();
        const position = new Vector3();
        const rotation = new Euler();
        const quaternion = new Quaternion();
        const scale = new Vector3(1, 1, 1);
        function onRotationChange() {
          quaternion.setFromEuler(rotation, false);
        }
        function onQuaternionChange() {
          rotation.setFromQuaternion(quaternion, void 0, false);
        }
        rotation._onChange(onRotationChange);
        quaternion._onChange(onQuaternionChange);
        Object.defineProperties(this, {
          /**
           * Represents the object's local position.
           *
           * @name Object3D#position
           * @type {Vector3}
           * @default (0,0,0)
           */
          position: {
            configurable: true,
            enumerable: true,
            value: position
          },
          /**
           * Represents the object's local rotation as Euler angles, in radians.
           *
           * @name Object3D#rotation
           * @type {Euler}
           * @default (0,0,0)
           */
          rotation: {
            configurable: true,
            enumerable: true,
            value: rotation
          },
          /**
           * Represents the object's local rotation as Quaternions.
           *
           * @name Object3D#quaternion
           * @type {Quaternion}
           */
          quaternion: {
            configurable: true,
            enumerable: true,
            value: quaternion
          },
          /**
           * Represents the object's local scale.
           *
           * @name Object3D#scale
           * @type {Vector3}
           * @default (1,1,1)
           */
          scale: {
            configurable: true,
            enumerable: true,
            value: scale
          },
          /**
           * Represents the object's model-view matrix.
           *
           * @name Object3D#modelViewMatrix
           * @type {Matrix4}
           */
          modelViewMatrix: {
            value: new Matrix4()
          },
          /**
           * Represents the object's normal matrix.
           *
           * @name Object3D#normalMatrix
           * @type {Matrix3}
           */
          normalMatrix: {
            value: new Matrix3()
          }
        });
        this.matrix = new Matrix4();
        this.matrixWorld = new Matrix4();
        this.matrixAutoUpdate = _Object3D.DEFAULT_MATRIX_AUTO_UPDATE;
        this.matrixWorldAutoUpdate = _Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE;
        this.matrixWorldNeedsUpdate = false;
        this.layers = new Layers();
        this.visible = true;
        this.castShadow = false;
        this.receiveShadow = false;
        this.frustumCulled = true;
        this.renderOrder = 0;
        this.animations = [];
        this.customDepthMaterial = void 0;
        this.customDistanceMaterial = void 0;
        this.userData = {};
      }
      /**
       * A callback that is executed immediately before a 3D object is rendered to a shadow map.
       *
       * @param {Renderer|WebGLRenderer} renderer - The renderer.
       * @param {Object3D} object - The 3D object.
       * @param {Camera} camera - The camera that is used to render the scene.
       * @param {Camera} shadowCamera - The shadow camera.
       * @param {BufferGeometry} geometry - The 3D object's geometry.
       * @param {Material} depthMaterial - The depth material.
       * @param {Object} group - The geometry group data.
       */
      onBeforeShadow() {
      }
      /**
       * A callback that is executed immediately after a 3D object is rendered to a shadow map.
       *
       * @param {Renderer|WebGLRenderer} renderer - The renderer.
       * @param {Object3D} object - The 3D object.
       * @param {Camera} camera - The camera that is used to render the scene.
       * @param {Camera} shadowCamera - The shadow camera.
       * @param {BufferGeometry} geometry - The 3D object's geometry.
       * @param {Material} depthMaterial - The depth material.
       * @param {Object} group - The geometry group data.
       */
      onAfterShadow() {
      }
      /**
       * A callback that is executed immediately before a 3D object is rendered.
       *
       * @param {Renderer|WebGLRenderer} renderer - The renderer.
       * @param {Object3D} object - The 3D object.
       * @param {Camera} camera - The camera that is used to render the scene.
       * @param {BufferGeometry} geometry - The 3D object's geometry.
       * @param {Material} material - The 3D object's material.
       * @param {Object} group - The geometry group data.
       */
      onBeforeRender() {
      }
      /**
       * A callback that is executed immediately after a 3D object is rendered.
       *
       * @param {Renderer|WebGLRenderer} renderer - The renderer.
       * @param {Object3D} object - The 3D object.
       * @param {Camera} camera - The camera that is used to render the scene.
       * @param {BufferGeometry} geometry - The 3D object's geometry.
       * @param {Material} material - The 3D object's material.
       * @param {Object} group - The geometry group data.
       */
      onAfterRender() {
      }
      /**
       * Applies the given transformation matrix to the object and updates the object's position,
       * rotation and scale.
       *
       * @param {Matrix4} matrix - The transformation matrix.
       */
      applyMatrix4(matrix) {
        if (this.matrixAutoUpdate) this.updateMatrix();
        this.matrix.premultiply(matrix);
        this.matrix.decompose(this.position, this.quaternion, this.scale);
      }
      /**
       * Applies a rotation represented by given the quaternion to the 3D object.
       *
       * @param {Quaternion} q - The quaternion.
       * @return {Object3D} A reference to this instance.
       */
      applyQuaternion(q) {
        this.quaternion.premultiply(q);
        return this;
      }
      /**
       * Sets the given rotation represented as an axis/angle couple to the 3D object.
       *
       * @param {Vector3} axis - The (normalized) axis vector.
       * @param {number} angle - The angle in radians.
       */
      setRotationFromAxisAngle(axis, angle) {
        this.quaternion.setFromAxisAngle(axis, angle);
      }
      /**
       * Sets the given rotation represented as Euler angles to the 3D object.
       *
       * @param {Euler} euler - The Euler angles.
       */
      setRotationFromEuler(euler) {
        this.quaternion.setFromEuler(euler, true);
      }
      /**
       * Sets the given rotation represented as rotation matrix to the 3D object.
       *
       * @param {Matrix4} m - Although a 4x4 matrix is expected, the upper 3x3 portion must be
       * a pure rotation matrix (i.e, unscaled).
       */
      setRotationFromMatrix(m2) {
        this.quaternion.setFromRotationMatrix(m2);
      }
      /**
       * Sets the given rotation represented as a Quaternion to the 3D object.
       *
       * @param {Quaternion} q - The Quaternion
       */
      setRotationFromQuaternion(q) {
        this.quaternion.copy(q);
      }
      /**
       * Rotates the 3D object along an axis in local space.
       *
       * @param {Vector3} axis - The (normalized) axis vector.
       * @param {number} angle - The angle in radians.
       * @return {Object3D} A reference to this instance.
       */
      rotateOnAxis(axis, angle) {
        _q1.setFromAxisAngle(axis, angle);
        this.quaternion.multiply(_q1);
        return this;
      }
      /**
       * Rotates the 3D object along an axis in world space.
       *
       * @param {Vector3} axis - The (normalized) axis vector.
       * @param {number} angle - The angle in radians.
       * @return {Object3D} A reference to this instance.
       */
      rotateOnWorldAxis(axis, angle) {
        _q1.setFromAxisAngle(axis, angle);
        this.quaternion.premultiply(_q1);
        return this;
      }
      /**
       * Rotates the 3D object around its X axis in local space.
       *
       * @param {number} angle - The angle in radians.
       * @return {Object3D} A reference to this instance.
       */
      rotateX(angle) {
        return this.rotateOnAxis(_xAxis, angle);
      }
      /**
       * Rotates the 3D object around its Y axis in local space.
       *
       * @param {number} angle - The angle in radians.
       * @return {Object3D} A reference to this instance.
       */
      rotateY(angle) {
        return this.rotateOnAxis(_yAxis, angle);
      }
      /**
       * Rotates the 3D object around its Z axis in local space.
       *
       * @param {number} angle - The angle in radians.
       * @return {Object3D} A reference to this instance.
       */
      rotateZ(angle) {
        return this.rotateOnAxis(_zAxis, angle);
      }
      /**
       * Translate the 3D object by a distance along the given axis in local space.
       *
       * @param {Vector3} axis - The (normalized) axis vector.
       * @param {number} distance - The distance in world units.
       * @return {Object3D} A reference to this instance.
       */
      translateOnAxis(axis, distance) {
        _v1$4.copy(axis).applyQuaternion(this.quaternion);
        this.position.add(_v1$4.multiplyScalar(distance));
        return this;
      }
      /**
       * Translate the 3D object by a distance along its X-axis in local space.
       *
       * @param {number} distance - The distance in world units.
       * @return {Object3D} A reference to this instance.
       */
      translateX(distance) {
        return this.translateOnAxis(_xAxis, distance);
      }
      /**
       * Translate the 3D object by a distance along its Y-axis in local space.
       *
       * @param {number} distance - The distance in world units.
       * @return {Object3D} A reference to this instance.
       */
      translateY(distance) {
        return this.translateOnAxis(_yAxis, distance);
      }
      /**
       * Translate the 3D object by a distance along its Z-axis in local space.
       *
       * @param {number} distance - The distance in world units.
       * @return {Object3D} A reference to this instance.
       */
      translateZ(distance) {
        return this.translateOnAxis(_zAxis, distance);
      }
      /**
       * Converts the given vector from this 3D object's local space to world space.
       *
       * @param {Vector3} vector - The vector to convert.
       * @return {Vector3} The converted vector.
       */
      localToWorld(vector) {
        this.updateWorldMatrix(true, false);
        return vector.applyMatrix4(this.matrixWorld);
      }
      /**
       * Converts the given vector from this 3D object's word space to local space.
       *
       * @param {Vector3} vector - The vector to convert.
       * @return {Vector3} The converted vector.
       */
      worldToLocal(vector) {
        this.updateWorldMatrix(true, false);
        return vector.applyMatrix4(_m1$1.copy(this.matrixWorld).invert());
      }
      /**
       * Rotates the object to face a point in world space.
       *
       * This method does not support objects having non-uniformly-scaled parent(s).
       *
       * @param {number|Vector3} x - The x coordinate in world space. Alternatively, a vector representing a position in world space
       * @param {number} [y] - The y coordinate in world space.
       * @param {number} [z] - The z coordinate in world space.
       */
      lookAt(x, y, z) {
        if (x.isVector3) {
          _target.copy(x);
        } else {
          _target.set(x, y, z);
        }
        const parent = this.parent;
        this.updateWorldMatrix(true, false);
        _position$3.setFromMatrixPosition(this.matrixWorld);
        if (this.isCamera || this.isLight) {
          _m1$1.lookAt(_position$3, _target, this.up);
        } else {
          _m1$1.lookAt(_target, _position$3, this.up);
        }
        this.quaternion.setFromRotationMatrix(_m1$1);
        if (parent) {
          _m1$1.extractRotation(parent.matrixWorld);
          _q1.setFromRotationMatrix(_m1$1);
          this.quaternion.premultiply(_q1.invert());
        }
      }
      /**
       * Adds the given 3D object as a child to this 3D object. An arbitrary number of
       * objects may be added. Any current parent on an object passed in here will be
       * removed, since an object can have at most one parent.
       *
       * @fires Object3D#added
       * @fires Object3D#childadded
       * @param {Object3D} object - The 3D object to add.
       * @return {Object3D} A reference to this instance.
       */
      add(object) {
        if (arguments.length > 1) {
          for (let i = 0; i < arguments.length; i++) {
            this.add(arguments[i]);
          }
          return this;
        }
        if (object === this) {
          console.error("THREE.Object3D.add: object can't be added as a child of itself.", object);
          return this;
        }
        if (object && object.isObject3D) {
          object.removeFromParent();
          object.parent = this;
          this.children.push(object);
          object.dispatchEvent(_addedEvent);
          _childaddedEvent.child = object;
          this.dispatchEvent(_childaddedEvent);
          _childaddedEvent.child = null;
        } else {
          console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", object);
        }
        return this;
      }
      /**
       * Removes the given 3D object as child from this 3D object.
       * An arbitrary number of objects may be removed.
       *
       * @fires Object3D#removed
       * @fires Object3D#childremoved
       * @param {Object3D} object - The 3D object to remove.
       * @return {Object3D} A reference to this instance.
       */
      remove(object) {
        if (arguments.length > 1) {
          for (let i = 0; i < arguments.length; i++) {
            this.remove(arguments[i]);
          }
          return this;
        }
        const index = this.children.indexOf(object);
        if (index !== -1) {
          object.parent = null;
          this.children.splice(index, 1);
          object.dispatchEvent(_removedEvent);
          _childremovedEvent.child = object;
          this.dispatchEvent(_childremovedEvent);
          _childremovedEvent.child = null;
        }
        return this;
      }
      /**
       * Removes this 3D object from its current parent.
       *
       * @fires Object3D#removed
       * @fires Object3D#childremoved
       * @return {Object3D} A reference to this instance.
       */
      removeFromParent() {
        const parent = this.parent;
        if (parent !== null) {
          parent.remove(this);
        }
        return this;
      }
      /**
       * Removes all child objects.
       *
       * @fires Object3D#removed
       * @fires Object3D#childremoved
       * @return {Object3D} A reference to this instance.
       */
      clear() {
        return this.remove(...this.children);
      }
      /**
       * Adds the given 3D object as a child of this 3D object, while maintaining the object's world
       * transform. This method does not support scene graphs having non-uniformly-scaled nodes(s).
       *
       * @fires Object3D#added
       * @fires Object3D#childadded
       * @param {Object3D} object - The 3D object to attach.
       * @return {Object3D} A reference to this instance.
       */
      attach(object) {
        this.updateWorldMatrix(true, false);
        _m1$1.copy(this.matrixWorld).invert();
        if (object.parent !== null) {
          object.parent.updateWorldMatrix(true, false);
          _m1$1.multiply(object.parent.matrixWorld);
        }
        object.applyMatrix4(_m1$1);
        object.removeFromParent();
        object.parent = this;
        this.children.push(object);
        object.updateWorldMatrix(false, true);
        object.dispatchEvent(_addedEvent);
        _childaddedEvent.child = object;
        this.dispatchEvent(_childaddedEvent);
        _childaddedEvent.child = null;
        return this;
      }
      /**
       * Searches through the 3D object and its children, starting with the 3D object
       * itself, and returns the first with a matching ID.
       *
       * @param {number} id - The id.
       * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
       */
      getObjectById(id) {
        return this.getObjectByProperty("id", id);
      }
      /**
       * Searches through the 3D object and its children, starting with the 3D object
       * itself, and returns the first with a matching name.
       *
       * @param {string} name - The name.
       * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
       */
      getObjectByName(name) {
        return this.getObjectByProperty("name", name);
      }
      /**
       * Searches through the 3D object and its children, starting with the 3D object
       * itself, and returns the first with a matching property value.
       *
       * @param {string} name - The name of the property.
       * @param {any} value - The value.
       * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
       */
      getObjectByProperty(name, value) {
        if (this[name] === value) return this;
        for (let i = 0, l = this.children.length; i < l; i++) {
          const child = this.children[i];
          const object = child.getObjectByProperty(name, value);
          if (object !== void 0) {
            return object;
          }
        }
        return void 0;
      }
      /**
       * Searches through the 3D object and its children, starting with the 3D object
       * itself, and returns all 3D objects with a matching property value.
       *
       * @param {string} name - The name of the property.
       * @param {any} value - The value.
       * @param {Array<Object3D>} result - The method stores the result in this array.
       * @return {Array<Object3D>} The found 3D objects.
       */
      getObjectsByProperty(name, value, result = []) {
        if (this[name] === value) result.push(this);
        const children = this.children;
        for (let i = 0, l = children.length; i < l; i++) {
          children[i].getObjectsByProperty(name, value, result);
        }
        return result;
      }
      /**
       * Returns a vector representing the position of the 3D object in world space.
       *
       * @param {Vector3} target - The target vector the result is stored to.
       * @return {Vector3} The 3D object's position in world space.
       */
      getWorldPosition(target) {
        this.updateWorldMatrix(true, false);
        return target.setFromMatrixPosition(this.matrixWorld);
      }
      /**
       * Returns a Quaternion representing the position of the 3D object in world space.
       *
       * @param {Quaternion} target - The target Quaternion the result is stored to.
       * @return {Quaternion} The 3D object's rotation in world space.
       */
      getWorldQuaternion(target) {
        this.updateWorldMatrix(true, false);
        this.matrixWorld.decompose(_position$3, target, _scale$2);
        return target;
      }
      /**
       * Returns a vector representing the scale of the 3D object in world space.
       *
       * @param {Vector3} target - The target vector the result is stored to.
       * @return {Vector3} The 3D object's scale in world space.
       */
      getWorldScale(target) {
        this.updateWorldMatrix(true, false);
        this.matrixWorld.decompose(_position$3, _quaternion$2, target);
        return target;
      }
      /**
       * Returns a vector representing the ("look") direction of the 3D object in world space.
       *
       * @param {Vector3} target - The target vector the result is stored to.
       * @return {Vector3} The 3D object's direction in world space.
       */
      getWorldDirection(target) {
        this.updateWorldMatrix(true, false);
        const e = this.matrixWorld.elements;
        return target.set(e[8], e[9], e[10]).normalize();
      }
      /**
       * Abstract method to get intersections between a casted ray and this
       * 3D object. Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
       * implement this method in order to use raycasting.
       *
       * @abstract
       * @param {Raycaster} raycaster - The raycaster.
       * @param {Array<Object>} intersects - An array holding the result of the method.
       */
      raycast() {
      }
      /**
       * Executes the callback on this 3D object and all descendants.
       *
       * Note: Modifying the scene graph inside the callback is discouraged.
       *
       * @param {Function} callback - A callback function that allows to process the current 3D object.
       */
      traverse(callback) {
        callback(this);
        const children = this.children;
        for (let i = 0, l = children.length; i < l; i++) {
          children[i].traverse(callback);
        }
      }
      /**
       * Like {@link Object3D#traverse}, but the callback will only be executed for visible 3D objects.
       * Descendants of invisible 3D objects are not traversed.
       *
       * Note: Modifying the scene graph inside the callback is discouraged.
       *
       * @param {Function} callback - A callback function that allows to process the current 3D object.
       */
      traverseVisible(callback) {
        if (this.visible === false) return;
        callback(this);
        const children = this.children;
        for (let i = 0, l = children.length; i < l; i++) {
          children[i].traverseVisible(callback);
        }
      }
      /**
       * Like {@link Object3D#traverse}, but the callback will only be executed for all ancestors.
       *
       * Note: Modifying the scene graph inside the callback is discouraged.
       *
       * @param {Function} callback - A callback function that allows to process the current 3D object.
       */
      traverseAncestors(callback) {
        const parent = this.parent;
        if (parent !== null) {
          callback(parent);
          parent.traverseAncestors(callback);
        }
      }
      /**
       * Updates the transformation matrix in local space by computing it from the current
       * position, rotation and scale values.
       */
      updateMatrix() {
        this.matrix.compose(this.position, this.quaternion, this.scale);
        this.matrixWorldNeedsUpdate = true;
      }
      /**
       * Updates the transformation matrix in world space of this 3D objects and its descendants.
       *
       * To ensure correct results, this method also recomputes the 3D object's transformation matrix in
       * local space. The computation of the local and world matrix can be controlled with the
       * {@link Object3D#matrixAutoUpdate} and {@link Object3D#matrixWorldAutoUpdate} flags which are both
       * `true` by default.  Set these flags to `false` if you need more control over the update matrix process.
       *
       * @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
       * when {@link Object3D#matrixWorldAutoUpdate} is set to `false`.
       */
      updateMatrixWorld(force) {
        if (this.matrixAutoUpdate) this.updateMatrix();
        if (this.matrixWorldNeedsUpdate || force) {
          if (this.matrixWorldAutoUpdate === true) {
            if (this.parent === null) {
              this.matrixWorld.copy(this.matrix);
            } else {
              this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
            }
          }
          this.matrixWorldNeedsUpdate = false;
          force = true;
        }
        const children = this.children;
        for (let i = 0, l = children.length; i < l; i++) {
          const child = children[i];
          child.updateMatrixWorld(force);
        }
      }
      /**
       * An alternative version of {@link Object3D#updateMatrixWorld} with more control over the
       * update of ancestor and descendant nodes.
       *
       * @param {boolean} [updateParents=false] Whether ancestor nodes should be updated or not.
       * @param {boolean} [updateChildren=false] Whether descendant nodes should be updated or not.
       */
      updateWorldMatrix(updateParents, updateChildren) {
        const parent = this.parent;
        if (updateParents === true && parent !== null) {
          parent.updateWorldMatrix(true, false);
        }
        if (this.matrixAutoUpdate) this.updateMatrix();
        if (this.matrixWorldAutoUpdate === true) {
          if (this.parent === null) {
            this.matrixWorld.copy(this.matrix);
          } else {
            this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
          }
        }
        if (updateChildren === true) {
          const children = this.children;
          for (let i = 0, l = children.length; i < l; i++) {
            const child = children[i];
            child.updateWorldMatrix(false, true);
          }
        }
      }
      /**
       * Serializes the 3D object into JSON.
       *
       * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
       * @return {Object} A JSON object representing the serialized 3D object.
       * @see {@link ObjectLoader#parse}
       */
      toJSON(meta) {
        const isRootObject = meta === void 0 || typeof meta === "string";
        const output = {};
        if (isRootObject) {
          meta = {
            geometries: {},
            materials: {},
            textures: {},
            images: {},
            shapes: {},
            skeletons: {},
            animations: {},
            nodes: {}
          };
          output.metadata = {
            version: 4.7,
            type: "Object",
            generator: "Object3D.toJSON"
          };
        }
        const object = {};
        object.uuid = this.uuid;
        object.type = this.type;
        if (this.name !== "") object.name = this.name;
        if (this.castShadow === true) object.castShadow = true;
        if (this.receiveShadow === true) object.receiveShadow = true;
        if (this.visible === false) object.visible = false;
        if (this.frustumCulled === false) object.frustumCulled = false;
        if (this.renderOrder !== 0) object.renderOrder = this.renderOrder;
        if (Object.keys(this.userData).length > 0) object.userData = this.userData;
        object.layers = this.layers.mask;
        object.matrix = this.matrix.toArray();
        object.up = this.up.toArray();
        if (this.matrixAutoUpdate === false) object.matrixAutoUpdate = false;
        if (this.isInstancedMesh) {
          object.type = "InstancedMesh";
          object.count = this.count;
          object.instanceMatrix = this.instanceMatrix.toJSON();
          if (this.instanceColor !== null) object.instanceColor = this.instanceColor.toJSON();
        }
        if (this.isBatchedMesh) {
          object.type = "BatchedMesh";
          object.perObjectFrustumCulled = this.perObjectFrustumCulled;
          object.sortObjects = this.sortObjects;
          object.drawRanges = this._drawRanges;
          object.reservedRanges = this._reservedRanges;
          object.geometryInfo = this._geometryInfo.map((info) => ({
            ...info,
            boundingBox: info.boundingBox ? info.boundingBox.toJSON() : void 0,
            boundingSphere: info.boundingSphere ? info.boundingSphere.toJSON() : void 0
          }));
          object.instanceInfo = this._instanceInfo.map((info) => ({ ...info }));
          object.availableInstanceIds = this._availableInstanceIds.slice();
          object.availableGeometryIds = this._availableGeometryIds.slice();
          object.nextIndexStart = this._nextIndexStart;
          object.nextVertexStart = this._nextVertexStart;
          object.geometryCount = this._geometryCount;
          object.maxInstanceCount = this._maxInstanceCount;
          object.maxVertexCount = this._maxVertexCount;
          object.maxIndexCount = this._maxIndexCount;
          object.geometryInitialized = this._geometryInitialized;
          object.matricesTexture = this._matricesTexture.toJSON(meta);
          object.indirectTexture = this._indirectTexture.toJSON(meta);
          if (this._colorsTexture !== null) {
            object.colorsTexture = this._colorsTexture.toJSON(meta);
          }
          if (this.boundingSphere !== null) {
            object.boundingSphere = this.boundingSphere.toJSON();
          }
          if (this.boundingBox !== null) {
            object.boundingBox = this.boundingBox.toJSON();
          }
        }
        function serialize(library, element) {
          if (library[element.uuid] === void 0) {
            library[element.uuid] = element.toJSON(meta);
          }
          return element.uuid;
        }
        if (this.isScene) {
          if (this.background) {
            if (this.background.isColor) {
              object.background = this.background.toJSON();
            } else if (this.background.isTexture) {
              object.background = this.background.toJSON(meta).uuid;
            }
          }
          if (this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true) {
            object.environment = this.environment.toJSON(meta).uuid;
          }
        } else if (this.isMesh || this.isLine || this.isPoints) {
          object.geometry = serialize(meta.geometries, this.geometry);
          const parameters = this.geometry.parameters;
          if (parameters !== void 0 && parameters.shapes !== void 0) {
            const shapes = parameters.shapes;
            if (Array.isArray(shapes)) {
              for (let i = 0, l = shapes.length; i < l; i++) {
                const shape = shapes[i];
                serialize(meta.shapes, shape);
              }
            } else {
              serialize(meta.shapes, shapes);
            }
          }
        }
        if (this.isSkinnedMesh) {
          object.bindMode = this.bindMode;
          object.bindMatrix = this.bindMatrix.toArray();
          if (this.skeleton !== void 0) {
            serialize(meta.skeletons, this.skeleton);
            object.skeleton = this.skeleton.uuid;
          }
        }
        if (this.material !== void 0) {
          if (Array.isArray(this.material)) {
            const uuids = [];
            for (let i = 0, l = this.material.length; i < l; i++) {
              uuids.push(serialize(meta.materials, this.material[i]));
            }
            object.material = uuids;
          } else {
            object.material = serialize(meta.materials, this.material);
          }
        }
        if (this.children.length > 0) {
          object.children = [];
          for (let i = 0; i < this.children.length; i++) {
            object.children.push(this.children[i].toJSON(meta).object);
          }
        }
        if (this.animations.length > 0) {
          object.animations = [];
          for (let i = 0; i < this.animations.length; i++) {
            const animation = this.animations[i];
            object.animations.push(serialize(meta.animations, animation));
          }
        }
        if (isRootObject) {
          const geometries = extractFromCache(meta.geometries);
          const materials = extractFromCache(meta.materials);
          const textures = extractFromCache(meta.textures);
          const images = extractFromCache(meta.images);
          const shapes = extractFromCache(meta.shapes);
          const skeletons = extractFromCache(meta.skeletons);
          const animations = extractFromCache(meta.animations);
          const nodes = extractFromCache(meta.nodes);
          if (geometries.length > 0) output.geometries = geometries;
          if (materials.length > 0) output.materials = materials;
          if (textures.length > 0) output.textures = textures;
          if (images.length > 0) output.images = images;
          if (shapes.length > 0) output.shapes = shapes;
          if (skeletons.length > 0) output.skeletons = skeletons;
          if (animations.length > 0) output.animations = animations;
          if (nodes.length > 0) output.nodes = nodes;
        }
        output.object = object;
        return output;
        function extractFromCache(cache) {
          const values = [];
          for (const key in cache) {
            const data = cache[key];
            delete data.metadata;
            values.push(data);
          }
          return values;
        }
      }
      /**
       * Returns a new 3D object with copied values from this instance.
       *
       * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are also cloned.
       * @return {Object3D} A clone of this instance.
       */
      clone(recursive) {
        return new this.constructor().copy(this, recursive);
      }
      /**
       * Copies the values of the given 3D object to this instance.
       *
       * @param {Object3D} source - The 3D object to copy.
       * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are cloned.
       * @return {Object3D} A reference to this instance.
       */
      copy(source, recursive = true) {
        this.name = source.name;
        this.up.copy(source.up);
        this.position.copy(source.position);
        this.rotation.order = source.rotation.order;
        this.quaternion.copy(source.quaternion);
        this.scale.copy(source.scale);
        this.matrix.copy(source.matrix);
        this.matrixWorld.copy(source.matrixWorld);
        this.matrixAutoUpdate = source.matrixAutoUpdate;
        this.matrixWorldAutoUpdate = source.matrixWorldAutoUpdate;
        this.matrixWorldNeedsUpdate = source.matrixWorldNeedsUpdate;
        this.layers.mask = source.layers.mask;
        this.visible = source.visible;
        this.castShadow = source.castShadow;
        this.receiveShadow = source.receiveShadow;
        this.frustumCulled = source.frustumCulled;
        this.renderOrder = source.renderOrder;
        this.animations = source.animations.slice();
        this.userData = JSON.parse(JSON.stringify(source.userData));
        if (recursive === true) {
          for (let i = 0; i < source.children.length; i++) {
            const child = source.children[i];
            this.add(child.clone());
          }
        }
        return this;
      }
    };
    Object3D.DEFAULT_UP = /* @__PURE__ */ new Vector3(0, 1, 0);
    Object3D.DEFAULT_MATRIX_AUTO_UPDATE = true;
    Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
    _v0$1 = /* @__PURE__ */ new Vector3();
    _v1$3 = /* @__PURE__ */ new Vector3();
    _v2$2 = /* @__PURE__ */ new Vector3();
    _v3$2 = /* @__PURE__ */ new Vector3();
    _vab = /* @__PURE__ */ new Vector3();
    _vac = /* @__PURE__ */ new Vector3();
    _vbc = /* @__PURE__ */ new Vector3();
    _vap = /* @__PURE__ */ new Vector3();
    _vbp = /* @__PURE__ */ new Vector3();
    _vcp = /* @__PURE__ */ new Vector3();
    _v40 = /* @__PURE__ */ new Vector4();
    _v41 = /* @__PURE__ */ new Vector4();
    _v42 = /* @__PURE__ */ new Vector4();
    Triangle = class _Triangle {
      /**
       * Constructs a new triangle.
       *
       * @param {Vector3} [a=(0,0,0)] - The first corner of the triangle.
       * @param {Vector3} [b=(0,0,0)] - The second corner of the triangle.
       * @param {Vector3} [c=(0,0,0)] - The third corner of the triangle.
       */
      constructor(a = new Vector3(), b = new Vector3(), c = new Vector3()) {
        this.a = a;
        this.b = b;
        this.c = c;
      }
      /**
       * Computes the normal vector of a triangle.
       *
       * @param {Vector3} a - The first corner of the triangle.
       * @param {Vector3} b - The second corner of the triangle.
       * @param {Vector3} c - The third corner of the triangle.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} The triangle's normal.
       */
      static getNormal(a, b, c, target) {
        target.subVectors(c, b);
        _v0$1.subVectors(a, b);
        target.cross(_v0$1);
        const targetLengthSq = target.lengthSq();
        if (targetLengthSq > 0) {
          return target.multiplyScalar(1 / Math.sqrt(targetLengthSq));
        }
        return target.set(0, 0, 0);
      }
      /**
       * Computes a barycentric coordinates from the given vector.
       * Returns `null` if the triangle is degenerate.
       *
       * @param {Vector3} point - A point in 3D space.
       * @param {Vector3} a - The first corner of the triangle.
       * @param {Vector3} b - The second corner of the triangle.
       * @param {Vector3} c - The third corner of the triangle.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {?Vector3} The barycentric coordinates for the given point
       */
      static getBarycoord(point2, a, b, c, target) {
        _v0$1.subVectors(c, a);
        _v1$3.subVectors(b, a);
        _v2$2.subVectors(point2, a);
        const dot00 = _v0$1.dot(_v0$1);
        const dot01 = _v0$1.dot(_v1$3);
        const dot02 = _v0$1.dot(_v2$2);
        const dot11 = _v1$3.dot(_v1$3);
        const dot12 = _v1$3.dot(_v2$2);
        const denom = dot00 * dot11 - dot01 * dot01;
        if (denom === 0) {
          target.set(0, 0, 0);
          return null;
        }
        const invDenom = 1 / denom;
        const u = (dot11 * dot02 - dot01 * dot12) * invDenom;
        const v = (dot00 * dot12 - dot01 * dot02) * invDenom;
        return target.set(1 - u - v, v, u);
      }
      /**
       * Returns `true` if the given point, when projected onto the plane of the
       * triangle, lies within the triangle.
       *
       * @param {Vector3} point - The point in 3D space to test.
       * @param {Vector3} a - The first corner of the triangle.
       * @param {Vector3} b - The second corner of the triangle.
       * @param {Vector3} c - The third corner of the triangle.
       * @return {boolean} Whether the given point, when projected onto the plane of the
       * triangle, lies within the triangle or not.
       */
      static containsPoint(point2, a, b, c) {
        if (this.getBarycoord(point2, a, b, c, _v3$2) === null) {
          return false;
        }
        return _v3$2.x >= 0 && _v3$2.y >= 0 && _v3$2.x + _v3$2.y <= 1;
      }
      /**
       * Computes the value barycentrically interpolated for the given point on the
       * triangle. Returns `null` if the triangle is degenerate.
       *
       * @param {Vector3} point - Position of interpolated point.
       * @param {Vector3} p1 - The first corner of the triangle.
       * @param {Vector3} p2 - The second corner of the triangle.
       * @param {Vector3} p3 - The third corner of the triangle.
       * @param {Vector3} v1 - Value to interpolate of first vertex.
       * @param {Vector3} v2 - Value to interpolate of second vertex.
       * @param {Vector3} v3 - Value to interpolate of third vertex.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {?Vector3} The interpolated value.
       */
      static getInterpolation(point2, p1, p2, p3, v1, v2, v3, target) {
        if (this.getBarycoord(point2, p1, p2, p3, _v3$2) === null) {
          target.x = 0;
          target.y = 0;
          if ("z" in target) target.z = 0;
          if ("w" in target) target.w = 0;
          return null;
        }
        target.setScalar(0);
        target.addScaledVector(v1, _v3$2.x);
        target.addScaledVector(v2, _v3$2.y);
        target.addScaledVector(v3, _v3$2.z);
        return target;
      }
      /**
       * Computes the value barycentrically interpolated for the given attribute and indices.
       *
       * @param {BufferAttribute} attr - The attribute to interpolate.
       * @param {number} i1 - Index of first vertex.
       * @param {number} i2 - Index of second vertex.
       * @param {number} i3 - Index of third vertex.
       * @param {Vector3} barycoord - The barycoordinate value to use to interpolate.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} The interpolated attribute value.
       */
      static getInterpolatedAttribute(attr, i1, i2, i3, barycoord, target) {
        _v40.setScalar(0);
        _v41.setScalar(0);
        _v42.setScalar(0);
        _v40.fromBufferAttribute(attr, i1);
        _v41.fromBufferAttribute(attr, i2);
        _v42.fromBufferAttribute(attr, i3);
        target.setScalar(0);
        target.addScaledVector(_v40, barycoord.x);
        target.addScaledVector(_v41, barycoord.y);
        target.addScaledVector(_v42, barycoord.z);
        return target;
      }
      /**
       * Returns `true` if the triangle is oriented towards the given direction.
       *
       * @param {Vector3} a - The first corner of the triangle.
       * @param {Vector3} b - The second corner of the triangle.
       * @param {Vector3} c - The third corner of the triangle.
       * @param {Vector3} direction - The (normalized) direction vector.
       * @return {boolean} Whether the triangle is oriented towards the given direction or not.
       */
      static isFrontFacing(a, b, c, direction) {
        _v0$1.subVectors(c, b);
        _v1$3.subVectors(a, b);
        return _v0$1.cross(_v1$3).dot(direction) < 0 ? true : false;
      }
      /**
       * Sets the triangle's vertices by copying the given values.
       *
       * @param {Vector3} a - The first corner of the triangle.
       * @param {Vector3} b - The second corner of the triangle.
       * @param {Vector3} c - The third corner of the triangle.
       * @return {Triangle} A reference to this triangle.
       */
      set(a, b, c) {
        this.a.copy(a);
        this.b.copy(b);
        this.c.copy(c);
        return this;
      }
      /**
       * Sets the triangle's vertices by copying the given array values.
       *
       * @param {Array<Vector3>} points - An array with 3D points.
       * @param {number} i0 - The array index representing the first corner of the triangle.
       * @param {number} i1 - The array index representing the second corner of the triangle.
       * @param {number} i2 - The array index representing the third corner of the triangle.
       * @return {Triangle} A reference to this triangle.
       */
      setFromPointsAndIndices(points, i0, i1, i2) {
        this.a.copy(points[i0]);
        this.b.copy(points[i1]);
        this.c.copy(points[i2]);
        return this;
      }
      /**
       * Sets the triangle's vertices by copying the given attribute values.
       *
       * @param {BufferAttribute} attribute - A buffer attribute with 3D points data.
       * @param {number} i0 - The attribute index representing the first corner of the triangle.
       * @param {number} i1 - The attribute index representing the second corner of the triangle.
       * @param {number} i2 - The attribute index representing the third corner of the triangle.
       * @return {Triangle} A reference to this triangle.
       */
      setFromAttributeAndIndices(attribute, i0, i1, i2) {
        this.a.fromBufferAttribute(attribute, i0);
        this.b.fromBufferAttribute(attribute, i1);
        this.c.fromBufferAttribute(attribute, i2);
        return this;
      }
      /**
       * Returns a new triangle with copied values from this instance.
       *
       * @return {Triangle} A clone of this instance.
       */
      clone() {
        return new this.constructor().copy(this);
      }
      /**
       * Copies the values of the given triangle to this instance.
       *
       * @param {Triangle} triangle - The triangle to copy.
       * @return {Triangle} A reference to this triangle.
       */
      copy(triangle) {
        this.a.copy(triangle.a);
        this.b.copy(triangle.b);
        this.c.copy(triangle.c);
        return this;
      }
      /**
       * Computes the area of the triangle.
       *
       * @return {number} The triangle's area.
       */
      getArea() {
        _v0$1.subVectors(this.c, this.b);
        _v1$3.subVectors(this.a, this.b);
        return _v0$1.cross(_v1$3).length() * 0.5;
      }
      /**
       * Computes the midpoint of the triangle.
       *
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} The triangle's midpoint.
       */
      getMidpoint(target) {
        return target.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
      }
      /**
       * Computes the normal of the triangle.
       *
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} The triangle's normal.
       */
      getNormal(target) {
        return _Triangle.getNormal(this.a, this.b, this.c, target);
      }
      /**
       * Computes a plane the triangle lies within.
       *
       * @param {Plane} target - The target vector that is used to store the method's result.
       * @return {Plane} The plane the triangle lies within.
       */
      getPlane(target) {
        return target.setFromCoplanarPoints(this.a, this.b, this.c);
      }
      /**
       * Computes a barycentric coordinates from the given vector.
       * Returns `null` if the triangle is degenerate.
       *
       * @param {Vector3} point - A point in 3D space.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {?Vector3} The barycentric coordinates for the given point
       */
      getBarycoord(point2, target) {
        return _Triangle.getBarycoord(point2, this.a, this.b, this.c, target);
      }
      /**
       * Computes the value barycentrically interpolated for the given point on the
       * triangle. Returns `null` if the triangle is degenerate.
       *
       * @param {Vector3} point - Position of interpolated point.
       * @param {Vector3} v1 - Value to interpolate of first vertex.
       * @param {Vector3} v2 - Value to interpolate of second vertex.
       * @param {Vector3} v3 - Value to interpolate of third vertex.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {?Vector3} The interpolated value.
       */
      getInterpolation(point2, v1, v2, v3, target) {
        return _Triangle.getInterpolation(point2, this.a, this.b, this.c, v1, v2, v3, target);
      }
      /**
       * Returns `true` if the given point, when projected onto the plane of the
       * triangle, lies within the triangle.
       *
       * @param {Vector3} point - The point in 3D space to test.
       * @return {boolean} Whether the given point, when projected onto the plane of the
       * triangle, lies within the triangle or not.
       */
      containsPoint(point2) {
        return _Triangle.containsPoint(point2, this.a, this.b, this.c);
      }
      /**
       * Returns `true` if the triangle is oriented towards the given direction.
       *
       * @param {Vector3} direction - The (normalized) direction vector.
       * @return {boolean} Whether the triangle is oriented towards the given direction or not.
       */
      isFrontFacing(direction) {
        return _Triangle.isFrontFacing(this.a, this.b, this.c, direction);
      }
      /**
       * Returns `true` if this triangle intersects with the given box.
       *
       * @param {Box3} box - The box to intersect.
       * @return {boolean} Whether this triangle intersects with the given box or not.
       */
      intersectsBox(box2) {
        return box2.intersectsTriangle(this);
      }
      /**
       * Returns the closest point on the triangle to the given point.
       *
       * @param {Vector3} p - The point to compute the closest point for.
       * @param {Vector3} target - The target vector that is used to store the method's result.
       * @return {Vector3} The closest point on the triangle.
       */
      closestPointToPoint(p, target) {
        const a = this.a, b = this.b, c = this.c;
        let v, w;
        _vab.subVectors(b, a);
        _vac.subVectors(c, a);
        _vap.subVectors(p, a);
        const d1 = _vab.dot(_vap);
        const d2 = _vac.dot(_vap);
        if (d1 <= 0 && d2 <= 0) {
          return target.copy(a);
        }
        _vbp.subVectors(p, b);
        const d3 = _vab.dot(_vbp);
        const d4 = _vac.dot(_vbp);
        if (d3 >= 0 && d4 <= d3) {
          return target.copy(b);
        }
        const vc = d1 * d4 - d3 * d2;
        if (vc <= 0 && d1 >= 0 && d3 <= 0) {
          v = d1 / (d1 - d3);
          return target.copy(a).addScaledVector(_vab, v);
        }
        _vcp.subVectors(p, c);
        const d5 = _vab.dot(_vcp);
        const d6 = _vac.dot(_vcp);
        if (d6 >= 0 && d5 <= d6) {
          return target.copy(c);
        }
        const vb = d5 * d2 - d1 * d6;
        if (vb <= 0 && d2 >= 0 && d6 <= 0) {
          w = d2 / (d2 - d6);
          return target.copy(a).addScaledVector(_vac, w);
        }
        const va = d3 * d6 - d5 * d4;
        if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) {
          _vbc.subVectors(c, b);
          w = (d4 - d3) / (d4 - d3 + (d5 - d6));
          return target.copy(b).addScaledVector(_vbc, w);
        }
        const denom = 1 / (va + vb + vc);
        v = vb * denom;
        w = vc * denom;
        return target.copy(a).addScaledVector(_vab, v).addScaledVector(_vac, w);
      }
      /**
       * Returns `true` if this triangle is equal with the given one.
       *
       * @param {Triangle} triangle - The triangle to test for equality.
       * @return {boolean} Whether this triangle is equal with the given one.
       */
      equals(triangle) {
        return triangle.a.equals(this.a) && triangle.b.equals(this.b) && triangle.c.equals(this.c);
      }
    };
    _colorKeywords = {
      "aliceblue": 15792383,
      "antiquewhite": 16444375,
      "aqua": 65535,
      "aquamarine": 8388564,
      "azure": 15794175,
      "beige": 16119260,
      "bisque": 16770244,
      "black": 0,
      "blanchedalmond": 16772045,
      "blue": 255,
      "blueviolet": 9055202,
      "brown": 10824234,
      "burlywood": 14596231,
      "cadetblue": 6266528,
      "chartreuse": 8388352,
      "chocolate": 13789470,
      "coral": 16744272,
      "cornflowerblue": 6591981,
      "cornsilk": 16775388,
      "crimson": 14423100,
      "cyan": 65535,
      "darkblue": 139,
      "darkcyan": 35723,
      "darkgoldenrod": 12092939,
      "darkgray": 11119017,
      "darkgreen": 25600,
      "darkgrey": 11119017,
      "darkkhaki": 12433259,
      "darkmagenta": 9109643,
      "darkolivegreen": 5597999,
      "darkorange": 16747520,
      "darkorchid": 10040012,
      "darkred": 9109504,
      "darksalmon": 15308410,
      "darkseagreen": 9419919,
      "darkslateblue": 4734347,
      "darkslategray": 3100495,
      "darkslategrey": 3100495,
      "darkturquoise": 52945,
      "darkviolet": 9699539,
      "deeppink": 16716947,
      "deepskyblue": 49151,
      "dimgray": 6908265,
      "dimgrey": 6908265,
      "dodgerblue": 2003199,
      "firebrick": 11674146,
      "floralwhite": 16775920,
      "forestgreen": 2263842,
      "fuchsia": 16711935,
      "gainsboro": 14474460,
      "ghostwhite": 16316671,
      "gold": 16766720,
      "goldenrod": 14329120,
      "gray": 8421504,
      "green": 32768,
      "greenyellow": 11403055,
      "grey": 8421504,
      "honeydew": 15794160,
      "hotpink": 16738740,
      "indianred": 13458524,
      "indigo": 4915330,
      "ivory": 16777200,
      "khaki": 15787660,
      "lavender": 15132410,
      "lavenderblush": 16773365,
      "lawngreen": 8190976,
      "lemonchiffon": 16775885,
      "lightblue": 11393254,
      "lightcoral": 15761536,
      "lightcyan": 14745599,
      "lightgoldenrodyellow": 16448210,
      "lightgray": 13882323,
      "lightgreen": 9498256,
      "lightgrey": 13882323,
      "lightpink": 16758465,
      "lightsalmon": 16752762,
      "lightseagreen": 2142890,
      "lightskyblue": 8900346,
      "lightslategray": 7833753,
      "lightslategrey": 7833753,
      "lightsteelblue": 11584734,
      "lightyellow": 16777184,
      "lime": 65280,
      "limegreen": 3329330,
      "linen": 16445670,
      "magenta": 16711935,
      "maroon": 8388608,
      "mediumaquamarine": 6737322,
      "mediumblue": 205,
      "mediumorchid": 12211667,
      "mediumpurple": 9662683,
      "mediumseagreen": 3978097,
      "mediumslateblue": 8087790,
      "mediumspringgreen": 64154,
      "mediumturquoise": 4772300,
      "mediumvioletred": 13047173,
      "midnightblue": 1644912,
      "mintcream": 16121850,
      "mistyrose": 16770273,
      "moccasin": 16770229,
      "navajowhite": 16768685,
      "navy": 128,
      "oldlace": 16643558,
      "olive": 8421376,
      "olivedrab": 7048739,
      "orange": 16753920,
      "orangered": 16729344,
      "orchid": 14315734,
      "palegoldenrod": 15657130,
      "palegreen": 10025880,
      "paleturquoise": 11529966,
      "palevioletred": 14381203,
      "papayawhip": 16773077,
      "peachpuff": 16767673,
      "peru": 13468991,
      "pink": 16761035,
      "plum": 14524637,
      "powderblue": 11591910,
      "purple": 8388736,
      "rebeccapurple": 6697881,
      "red": 16711680,
      "rosybrown": 12357519,
      "royalblue": 4286945,
      "saddlebrown": 9127187,
      "salmon": 16416882,
      "sandybrown": 16032864,
      "seagreen": 3050327,
      "seashell": 16774638,
      "sienna": 10506797,
      "silver": 12632256,
      "skyblue": 8900331,
      "slateblue": 6970061,
      "slategray": 7372944,
      "slategrey": 7372944,
      "snow": 16775930,
      "springgreen": 65407,
      "steelblue": 4620980,
      "tan": 13808780,
      "teal": 32896,
      "thistle": 14204888,
      "tomato": 16737095,
      "turquoise": 4251856,
      "violet": 15631086,
      "wheat": 16113331,
      "white": 16777215,
      "whitesmoke": 16119285,
      "yellow": 16776960,
      "yellowgreen": 10145074
    };
    _hslA = { h: 0, s: 0, l: 0 };
    _hslB = { h: 0, s: 0, l: 0 };
    Color = class {
      /**
       * Constructs a new color.
       *
       * Note that standard method of specifying color in three.js is with a hexadecimal triplet,
       * and that method is used throughout the rest of the documentation.
       *
       * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
       * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
       * @param {number} [g] - The green component.
       * @param {number} [b] - The blue component.
       */
      constructor(r, g, b) {
        this.isColor = true;
        this.r = 1;
        this.g = 1;
        this.b = 1;
        return this.set(r, g, b);
      }
      /**
       * Sets the colors's components from the given values.
       *
       * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
       * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
       * @param {number} [g] - The green component.
       * @param {number} [b] - The blue component.
       * @return {Color} A reference to this color.
       */
      set(r, g, b) {
        if (g === void 0 && b === void 0) {
          const value = r;
          if (value && value.isColor) {
            this.copy(value);
          } else if (typeof value === "number") {
            this.setHex(value);
          } else if (typeof value === "string") {
            this.setStyle(value);
          }
        } else {
          this.setRGB(r, g, b);
        }
        return this;
      }
      /**
       * Sets the colors's components to the given scalar value.
       *
       * @param {number} scalar - The scalar value.
       * @return {Color} A reference to this color.
       */
      setScalar(scalar) {
        this.r = scalar;
        this.g = scalar;
        this.b = scalar;
        return this;
      }
      /**
       * Sets this color from a hexadecimal value.
       *
       * @param {number} hex - The hexadecimal value.
       * @param {string} [colorSpace=SRGBColorSpace] - The color space.
       * @return {Color} A reference to this color.
       */
      setHex(hex, colorSpace = SRGBColorSpace) {
        hex = Math.floor(hex);
        this.r = (hex >> 16 & 255) / 255;
        this.g = (hex >> 8 & 255) / 255;
        this.b = (hex & 255) / 255;
        ColorManagement.colorSpaceToWorking(this, colorSpace);
        return this;
      }
      /**
       * Sets this color from RGB values.
       *
       * @param {number} r - Red channel value between `0.0` and `1.0`.
       * @param {number} g - Green channel value between `0.0` and `1.0`.
       * @param {number} b - Blue channel value between `0.0` and `1.0`.
       * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
       * @return {Color} A reference to this color.
       */
      setRGB(r, g, b, colorSpace = ColorManagement.workingColorSpace) {
        this.r = r;
        this.g = g;
        this.b = b;
        ColorManagement.colorSpaceToWorking(this, colorSpace);
        return this;
      }
      /**
       * Sets this color from RGB values.
       *
       * @param {number} h - Hue value between `0.0` and `1.0`.
       * @param {number} s - Saturation value between `0.0` and `1.0`.
       * @param {number} l - Lightness value between `0.0` and `1.0`.
       * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
       * @return {Color} A reference to this color.
       */
      setHSL(h, s, l, colorSpace = ColorManagement.workingColorSpace) {
        h = euclideanModulo(h, 1);
        s = clamp2(s, 0, 1);
        l = clamp2(l, 0, 1);
        if (s === 0) {
          this.r = this.g = this.b = l;
        } else {
          const p = l <= 0.5 ? l * (1 + s) : l + s - l * s;
          const q = 2 * l - p;
          this.r = hue2rgb(q, p, h + 1 / 3);
          this.g = hue2rgb(q, p, h);
          this.b = hue2rgb(q, p, h - 1 / 3);
        }
        ColorManagement.colorSpaceToWorking(this, colorSpace);
        return this;
      }
      /**
       * Sets this color from a CSS-style string. For example, `rgb(250, 0,0)`,
       * `rgb(100%, 0%, 0%)`, `hsl(0, 100%, 50%)`, `#ff0000`, `#f00`, or `red` ( or
       * any [X11 color name]{@link https://en.wikipedia.org/wiki/X11_color_names#Color_name_chart} -
       * all 140 color names are supported).
       *
       * @param {string} style - Color as a CSS-style string.
       * @param {string} [colorSpace=SRGBColorSpace] - The color space.
       * @return {Color} A reference to this color.
       */
      setStyle(style, colorSpace = SRGBColorSpace) {
        function handleAlpha(string) {
          if (string === void 0) return;
          if (parseFloat(string) < 1) {
            console.warn("THREE.Color: Alpha component of " + style + " will be ignored.");
          }
        }
        let m2;
        if (m2 = /^(\w+)\(([^\)]*)\)/.exec(style)) {
          let color2;
          const name = m2[1];
          const components = m2[2];
          switch (name) {
            case "rgb":
            case "rgba":
              if (color2 = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(components)) {
                handleAlpha(color2[4]);
                return this.setRGB(
                  Math.min(255, parseInt(color2[1], 10)) / 255,
                  Math.min(255, parseInt(color2[2], 10)) / 255,
                  Math.min(255, parseInt(color2[3], 10)) / 255,
                  colorSpace
                );
              }
              if (color2 = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(components)) {
                handleAlpha(color2[4]);
                return this.setRGB(
                  Math.min(100, parseInt(color2[1], 10)) / 100,
                  Math.min(100, parseInt(color2[2], 10)) / 100,
                  Math.min(100, parseInt(color2[3], 10)) / 100,
                  colorSpace
                );
              }
              break;
            case "hsl":
            case "hsla":
              if (color2 = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(components)) {
                handleAlpha(color2[4]);
                return this.setHSL(
                  parseFloat(color2[1]) / 360,
                  parseFloat(color2[2]) / 100,
                  parseFloat(color2[3]) / 100,
                  colorSpace
                );
              }
              break;
            default:
              console.warn("THREE.Color: Unknown color model " + style);
          }
        } else if (m2 = /^\#([A-Fa-f\d]+)$/.exec(style)) {
          const hex = m2[1];
          const size = hex.length;
          if (size === 3) {
            return this.setRGB(
              parseInt(hex.charAt(0), 16) / 15,
              parseInt(hex.charAt(1), 16) / 15,
              parseInt(hex.charAt(2), 16) / 15,
              colorSpace
            );
          } else if (size === 6) {
            return this.setHex(parseInt(hex, 16), colorSpace);
          } else {
            console.warn("THREE.Color: Invalid hex color " + style);
          }
        } else if (style && style.length > 0) {
          return this.setColorName(style, colorSpace);
        }
        return this;
      }
      /**
       * Sets this color from a color name. Faster than {@link Color#setStyle} if
       * you don't need the other CSS-style formats.
       *
       * For convenience, the list of names is exposed in `Color.NAMES` as a hash.
       * ```js
       * Color.NAMES.aliceblue // returns 0xF0F8FF
       * ```
       *
       * @param {string} style - The color name.
       * @param {string} [colorSpace=SRGBColorSpace] - The color space.
       * @return {Color} A reference to this color.
       */
      setColorName(style, colorSpace = SRGBColorSpace) {
        const hex = _colorKeywords[style.toLowerCase()];
        if (hex !== void 0) {
          this.setHex(hex, colorSpace);
        } else {
          console.warn("THREE.Color: Unknown color " + style);
        }
        return this;
      }
      /**
       * Returns a new color with copied values from this instance.
       *
       * @return {Color} A clone of this instance.
       */
      clone() {
        return new this.constructor(this.r, this.g, this.b);
      }
      /**
       * Copies the values of the given color to this instance.
       *
       * @param {Color} color - The color to copy.
       * @return {Color} A reference to this color.
       */
      copy(color2) {
        this.r = color2.r;
        this.g = color2.g;
        this.b = color2.b;
        return this;
      }
      /**
       * Copies the given color into this color, and then converts this color from
       * `SRGBColorSpace` to `LinearSRGBColorSpace`.
       *
       * @param {Color} color - The color to copy/convert.
       * @return {Color} A reference to this color.
       */
      copySRGBToLinear(color2) {
        this.r = SRGBToLinear(color2.r);
        this.g = SRGBToLinear(color2.g);
        this.b = SRGBToLinear(color2.b);
        return this;
      }
      /**
       * Copies the given color into this color, and then converts this color from
       * `LinearSRGBColorSpace` to `SRGBColorSpace`.
       *
       * @param {Color} color - The color to copy/convert.
       * @return {Color} A reference to this color.
       */
      copyLinearToSRGB(color2) {
        this.r = LinearToSRGB(color2.r);
        this.g = LinearToSRGB(color2.g);
        this.b = LinearToSRGB(color2.b);
        return this;
      }
      /**
       * Converts this color from `SRGBColorSpace` to `LinearSRGBColorSpace`.
       *
       * @return {Color} A reference to this color.
       */
      convertSRGBToLinear() {
        this.copySRGBToLinear(this);
        return this;
      }
      /**
       * Converts this color from `LinearSRGBColorSpace` to `SRGBColorSpace`.
       *
       * @return {Color} A reference to this color.
       */
      convertLinearToSRGB() {
        this.copyLinearToSRGB(this);
        return this;
      }
      /**
       * Returns the hexadecimal value of this color.
       *
       * @param {string} [colorSpace=SRGBColorSpace] - The color space.
       * @return {number} The hexadecimal value.
       */
      getHex(colorSpace = SRGBColorSpace) {
        ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
        return Math.round(clamp2(_color.r * 255, 0, 255)) * 65536 + Math.round(clamp2(_color.g * 255, 0, 255)) * 256 + Math.round(clamp2(_color.b * 255, 0, 255));
      }
      /**
       * Returns the hexadecimal value of this color as a string (for example, 'FFFFFF').
       *
       * @param {string} [colorSpace=SRGBColorSpace] - The color space.
       * @return {string} The hexadecimal value as a string.
       */
      getHexString(colorSpace = SRGBColorSpace) {
        return ("000000" + this.getHex(colorSpace).toString(16)).slice(-6);
      }
      /**
       * Converts the colors RGB values into the HSL format and stores them into the
       * given target object.
       *
       * @param {{h:number,s:number,l:number}} target - The target object that is used to store the method's result.
       * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
       * @return {{h:number,s:number,l:number}} The HSL representation of this color.
       */
      getHSL(target, colorSpace = ColorManagement.workingColorSpace) {
        ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
        const r = _color.r, g = _color.g, b = _color.b;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let hue, saturation;
        const lightness = (min + max) / 2;
        if (min === max) {
          hue = 0;
          saturation = 0;
        } else {
          const delta = max - min;
          saturation = lightness <= 0.5 ? delta / (max + min) : delta / (2 - max - min);
          switch (max) {
            case r:
              hue = (g - b) / delta + (g < b ? 6 : 0);
              break;
            case g:
              hue = (b - r) / delta + 2;
              break;
            case b:
              hue = (r - g) / delta + 4;
              break;
          }
          hue /= 6;
        }
        target.h = hue;
        target.s = saturation;
        target.l = lightness;
        return target;
      }
      /**
       * Returns the RGB values of this color and stores them into the given target object.
       *
       * @param {Color} target - The target color that is used to store the method's result.
       * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
       * @return {Color} The RGB representation of this color.
       */
      getRGB(target, colorSpace = ColorManagement.workingColorSpace) {
        ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
        target.r = _color.r;
        target.g = _color.g;
        target.b = _color.b;
        return target;
      }
      /**
       * Returns the value of this color as a CSS style string. Example: `rgb(255,0,0)`.
       *
       * @param {string} [colorSpace=SRGBColorSpace] - The color space.
       * @return {string} The CSS representation of this color.
       */
      getStyle(colorSpace = SRGBColorSpace) {
        ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
        const r = _color.r, g = _color.g, b = _color.b;
        if (colorSpace !== SRGBColorSpace) {
          return `color(${colorSpace} ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)})`;
        }
        return `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;
      }
      /**
       * Adds the given HSL values to this color's values.
       * Internally, this converts the color's RGB values to HSL, adds HSL
       * and then converts the color back to RGB.
       *
       * @param {number} h - Hue value between `0.0` and `1.0`.
       * @param {number} s - Saturation value between `0.0` and `1.0`.
       * @param {number} l - Lightness value between `0.0` and `1.0`.
       * @return {Color} A reference to this color.
       */
      offsetHSL(h, s, l) {
        this.getHSL(_hslA);
        return this.setHSL(_hslA.h + h, _hslA.s + s, _hslA.l + l);
      }
      /**
       * Adds the RGB values of the given color to the RGB values of this color.
       *
       * @param {Color} color - The color to add.
       * @return {Color} A reference to this color.
       */
      add(color2) {
        this.r += color2.r;
        this.g += color2.g;
        this.b += color2.b;
        return this;
      }
      /**
       * Adds the RGB values of the given colors and stores the result in this instance.
       *
       * @param {Color} color1 - The first color.
       * @param {Color} color2 - The second color.
       * @return {Color} A reference to this color.
       */
      addColors(color1, color2) {
        this.r = color1.r + color2.r;
        this.g = color1.g + color2.g;
        this.b = color1.b + color2.b;
        return this;
      }
      /**
       * Adds the given scalar value to the RGB values of this color.
       *
       * @param {number} s - The scalar to add.
       * @return {Color} A reference to this color.
       */
      addScalar(s) {
        this.r += s;
        this.g += s;
        this.b += s;
        return this;
      }
      /**
       * Subtracts the RGB values of the given color from the RGB values of this color.
       *
       * @param {Color} color - The color to subtract.
       * @return {Color} A reference to this color.
       */
      sub(color2) {
        this.r = Math.max(0, this.r - color2.r);
        this.g = Math.max(0, this.g - color2.g);
        this.b = Math.max(0, this.b - color2.b);
        return this;
      }
      /**
       * Multiplies the RGB values of the given color with the RGB values of this color.
       *
       * @param {Color} color - The color to multiply.
       * @return {Color} A reference to this color.
       */
      multiply(color2) {
        this.r *= color2.r;
        this.g *= color2.g;
        this.b *= color2.b;
        return this;
      }
      /**
       * Multiplies the given scalar value with the RGB values of this color.
       *
       * @param {number} s - The scalar to multiply.
       * @return {Color} A reference to this color.
       */
      multiplyScalar(s) {
        this.r *= s;
        this.g *= s;
        this.b *= s;
        return this;
      }
      /**
       * Linearly interpolates this color's RGB values toward the RGB values of the
       * given color. The alpha argument can be thought of as the ratio between
       * the two colors, where `0.0` is this color and `1.0` is the first argument.
       *
       * @param {Color} color - The color to converge on.
       * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
       * @return {Color} A reference to this color.
       */
      lerp(color2, alpha) {
        this.r += (color2.r - this.r) * alpha;
        this.g += (color2.g - this.g) * alpha;
        this.b += (color2.b - this.b) * alpha;
        return this;
      }
      /**
       * Linearly interpolates between the given colors and stores the result in this instance.
       * The alpha argument can be thought of as the ratio between the two colors, where `0.0`
       * is the first and `1.0` is the second color.
       *
       * @param {Color} color1 - The first color.
       * @param {Color} color2 - The second color.
       * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
       * @return {Color} A reference to this color.
       */
      lerpColors(color1, color2, alpha) {
        this.r = color1.r + (color2.r - color1.r) * alpha;
        this.g = color1.g + (color2.g - color1.g) * alpha;
        this.b = color1.b + (color2.b - color1.b) * alpha;
        return this;
      }
      /**
       * Linearly interpolates this color's HSL values toward the HSL values of the
       * given color. It differs from {@link Color#lerp} by not interpolating straight
       * from one color to the other, but instead going through all the hues in between
       * those two colors. The alpha argument can be thought of as the ratio between
       * the two colors, where 0.0 is this color and 1.0 is the first argument.
       *
       * @param {Color} color - The color to converge on.
       * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
       * @return {Color} A reference to this color.
       */
      lerpHSL(color2, alpha) {
        this.getHSL(_hslA);
        color2.getHSL(_hslB);
        const h = lerp2(_hslA.h, _hslB.h, alpha);
        const s = lerp2(_hslA.s, _hslB.s, alpha);
        const l = lerp2(_hslA.l, _hslB.l, alpha);
        this.setHSL(h, s, l);
        return this;
      }
      /**
       * Sets the color's RGB components from the given 3D vector.
       *
       * @param {Vector3} v - The vector to set.
       * @return {Color} A reference to this color.
       */
      setFromVector3(v) {
        this.r = v.x;
        this.g = v.y;
        this.b = v.z;
        return this;
      }
      /**
       * Transforms this color with the given 3x3 matrix.
       *
       * @param {Matrix3} m - The matrix.
       * @return {Color} A reference to this color.
       */
      applyMatrix3(m2) {
        const r = this.r, g = this.g, b = this.b;
        const e = m2.elements;
        this.r = e[0] * r + e[3] * g + e[6] * b;
        this.g = e[1] * r + e[4] * g + e[7] * b;
        this.b = e[2] * r + e[5] * g + e[8] * b;
        return this;
      }
      /**
       * Returns `true` if this color is equal with the given one.
       *
       * @param {Color} c - The color to test for equality.
       * @return {boolean} Whether this bounding color is equal with the given one.
       */
      equals(c) {
        return c.r === this.r && c.g === this.g && c.b === this.b;
      }
      /**
       * Sets this color's RGB components from the given array.
       *
       * @param {Array<number>} array - An array holding the RGB values.
       * @param {number} [offset=0] - The offset into the array.
       * @return {Color} A reference to this color.
       */
      fromArray(array, offset = 0) {
        this.r = array[offset];
        this.g = array[offset + 1];
        this.b = array[offset + 2];
        return this;
      }
      /**
       * Writes the RGB components of this color to the given array. If no array is provided,
       * the method returns a new instance.
       *
       * @param {Array<number>} [array=[]] - The target array holding the color components.
       * @param {number} [offset=0] - Index of the first element in the array.
       * @return {Array<number>} The color components.
       */
      toArray(array = [], offset = 0) {
        array[offset] = this.r;
        array[offset + 1] = this.g;
        array[offset + 2] = this.b;
        return array;
      }
      /**
       * Sets the components of this color from the given buffer attribute.
       *
       * @param {BufferAttribute} attribute - The buffer attribute holding color data.
       * @param {number} index - The index into the attribute.
       * @return {Color} A reference to this color.
       */
      fromBufferAttribute(attribute, index) {
        this.r = attribute.getX(index);
        this.g = attribute.getY(index);
        this.b = attribute.getZ(index);
        return this;
      }
      /**
       * This methods defines the serialization result of this class. Returns the color
       * as a hexadecimal value.
       *
       * @return {number} The hexadecimal value.
       */
      toJSON() {
        return this.getHex();
      }
      *[Symbol.iterator]() {
        yield this.r;
        yield this.g;
        yield this.b;
      }
    };
    _color = /* @__PURE__ */ new Color();
    Color.NAMES = _colorKeywords;
    _materialId = 0;
    Material = class extends EventDispatcher {
      /**
       * Constructs a new material.
       */
      constructor() {
        super();
        this.isMaterial = true;
        Object.defineProperty(this, "id", { value: _materialId++ });
        this.uuid = generateUUID();
        this.name = "";
        this.type = "Material";
        this.blending = NormalBlending;
        this.side = FrontSide;
        this.vertexColors = false;
        this.opacity = 1;
        this.transparent = false;
        this.alphaHash = false;
        this.blendSrc = SrcAlphaFactor;
        this.blendDst = OneMinusSrcAlphaFactor;
        this.blendEquation = AddEquation;
        this.blendSrcAlpha = null;
        this.blendDstAlpha = null;
        this.blendEquationAlpha = null;
        this.blendColor = new Color(0, 0, 0);
        this.blendAlpha = 0;
        this.depthFunc = LessEqualDepth;
        this.depthTest = true;
        this.depthWrite = true;
        this.stencilWriteMask = 255;
        this.stencilFunc = AlwaysStencilFunc;
        this.stencilRef = 0;
        this.stencilFuncMask = 255;
        this.stencilFail = KeepStencilOp;
        this.stencilZFail = KeepStencilOp;
        this.stencilZPass = KeepStencilOp;
        this.stencilWrite = false;
        this.clippingPlanes = null;
        this.clipIntersection = false;
        this.clipShadows = false;
        this.shadowSide = null;
        this.colorWrite = true;
        this.precision = null;
        this.polygonOffset = false;
        this.polygonOffsetFactor = 0;
        this.polygonOffsetUnits = 0;
        this.dithering = false;
        this.alphaToCoverage = false;
        this.premultipliedAlpha = false;
        this.forceSinglePass = false;
        this.allowOverride = true;
        this.visible = true;
        this.toneMapped = true;
        this.userData = {};
        this.version = 0;
        this._alphaTest = 0;
      }
      /**
       * Sets the alpha value to be used when running an alpha test. The material
       * will not be rendered if the opacity is lower than this value.
       *
       * @type {number}
       * @readonly
       * @default 0
       */
      get alphaTest() {
        return this._alphaTest;
      }
      set alphaTest(value) {
        if (this._alphaTest > 0 !== value > 0) {
          this.version++;
        }
        this._alphaTest = value;
      }
      /**
       * An optional callback that is executed immediately before the material is used to render a 3D object.
       *
       * This method can only be used when rendering with {@link WebGLRenderer}.
       *
       * @param {WebGLRenderer} renderer - The renderer.
       * @param {Scene} scene - The scene.
       * @param {Camera} camera - The camera that is used to render the scene.
       * @param {BufferGeometry} geometry - The 3D object's geometry.
       * @param {Object3D} object - The 3D object.
       * @param {Object} group - The geometry group data.
       */
      onBeforeRender() {
      }
      /**
       * An optional callback that is executed immediately before the shader
       * program is compiled. This function is called with the shader source code
       * as a parameter. Useful for the modification of built-in materials.
       *
       * This method can only be used when rendering with {@link WebGLRenderer}. The
       * recommended approach when customizing materials is to use `WebGPURenderer` with the new
       * Node Material system and [TSL]{@link https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language}.
       *
       * @param {{vertexShader:string,fragmentShader:string,uniforms:Object}} shaderobject - The object holds the uniforms and the vertex and fragment shader source.
       * @param {WebGLRenderer} renderer - A reference to the renderer.
       */
      onBeforeCompile() {
      }
      /**
       * In case {@link Material#onBeforeCompile} is used, this callback can be used to identify
       * values of settings used in `onBeforeCompile()`, so three.js can reuse a cached
       * shader or recompile the shader for this material as needed.
       *
       * This method can only be used when rendering with {@link WebGLRenderer}.
       *
       * @return {string} The custom program cache key.
       */
      customProgramCacheKey() {
        return this.onBeforeCompile.toString();
      }
      /**
       * This method can be used to set default values from parameter objects.
       * It is a generic implementation so it can be used with different types
       * of materials.
       *
       * @param {Object} [values] - The material values to set.
       */
      setValues(values) {
        if (values === void 0) return;
        for (const key in values) {
          const newValue = values[key];
          if (newValue === void 0) {
            console.warn(`THREE.Material: parameter '${key}' has value of undefined.`);
            continue;
          }
          const currentValue = this[key];
          if (currentValue === void 0) {
            console.warn(`THREE.Material: '${key}' is not a property of THREE.${this.type}.`);
            continue;
          }
          if (currentValue && currentValue.isColor) {
            currentValue.set(newValue);
          } else if (currentValue && currentValue.isVector3 && (newValue && newValue.isVector3)) {
            currentValue.copy(newValue);
          } else {
            this[key] = newValue;
          }
        }
      }
      /**
       * Serializes the material into JSON.
       *
       * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
       * @return {Object} A JSON object representing the serialized material.
       * @see {@link ObjectLoader#parse}
       */
      toJSON(meta) {
        const isRootObject = meta === void 0 || typeof meta === "string";
        if (isRootObject) {
          meta = {
            textures: {},
            images: {}
          };
        }
        const data = {
          metadata: {
            version: 4.7,
            type: "Material",
            generator: "Material.toJSON"
          }
        };
        data.uuid = this.uuid;
        data.type = this.type;
        if (this.name !== "") data.name = this.name;
        if (this.color && this.color.isColor) data.color = this.color.getHex();
        if (this.roughness !== void 0) data.roughness = this.roughness;
        if (this.metalness !== void 0) data.metalness = this.metalness;
        if (this.sheen !== void 0) data.sheen = this.sheen;
        if (this.sheenColor && this.sheenColor.isColor) data.sheenColor = this.sheenColor.getHex();
        if (this.sheenRoughness !== void 0) data.sheenRoughness = this.sheenRoughness;
        if (this.emissive && this.emissive.isColor) data.emissive = this.emissive.getHex();
        if (this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1) data.emissiveIntensity = this.emissiveIntensity;
        if (this.specular && this.specular.isColor) data.specular = this.specular.getHex();
        if (this.specularIntensity !== void 0) data.specularIntensity = this.specularIntensity;
        if (this.specularColor && this.specularColor.isColor) data.specularColor = this.specularColor.getHex();
        if (this.shininess !== void 0) data.shininess = this.shininess;
        if (this.clearcoat !== void 0) data.clearcoat = this.clearcoat;
        if (this.clearcoatRoughness !== void 0) data.clearcoatRoughness = this.clearcoatRoughness;
        if (this.clearcoatMap && this.clearcoatMap.isTexture) {
          data.clearcoatMap = this.clearcoatMap.toJSON(meta).uuid;
        }
        if (this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture) {
          data.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(meta).uuid;
        }
        if (this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture) {
          data.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(meta).uuid;
          data.clearcoatNormalScale = this.clearcoatNormalScale.toArray();
        }
        if (this.sheenColorMap && this.sheenColorMap.isTexture) {
          data.sheenColorMap = this.sheenColorMap.toJSON(meta).uuid;
        }
        if (this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture) {
          data.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(meta).uuid;
        }
        if (this.dispersion !== void 0) data.dispersion = this.dispersion;
        if (this.iridescence !== void 0) data.iridescence = this.iridescence;
        if (this.iridescenceIOR !== void 0) data.iridescenceIOR = this.iridescenceIOR;
        if (this.iridescenceThicknessRange !== void 0) data.iridescenceThicknessRange = this.iridescenceThicknessRange;
        if (this.iridescenceMap && this.iridescenceMap.isTexture) {
          data.iridescenceMap = this.iridescenceMap.toJSON(meta).uuid;
        }
        if (this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture) {
          data.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(meta).uuid;
        }
        if (this.anisotropy !== void 0) data.anisotropy = this.anisotropy;
        if (this.anisotropyRotation !== void 0) data.anisotropyRotation = this.anisotropyRotation;
        if (this.anisotropyMap && this.anisotropyMap.isTexture) {
          data.anisotropyMap = this.anisotropyMap.toJSON(meta).uuid;
        }
        if (this.map && this.map.isTexture) data.map = this.map.toJSON(meta).uuid;
        if (this.matcap && this.matcap.isTexture) data.matcap = this.matcap.toJSON(meta).uuid;
        if (this.alphaMap && this.alphaMap.isTexture) data.alphaMap = this.alphaMap.toJSON(meta).uuid;
        if (this.lightMap && this.lightMap.isTexture) {
          data.lightMap = this.lightMap.toJSON(meta).uuid;
          data.lightMapIntensity = this.lightMapIntensity;
        }
        if (this.aoMap && this.aoMap.isTexture) {
          data.aoMap = this.aoMap.toJSON(meta).uuid;
          data.aoMapIntensity = this.aoMapIntensity;
        }
        if (this.bumpMap && this.bumpMap.isTexture) {
          data.bumpMap = this.bumpMap.toJSON(meta).uuid;
          data.bumpScale = this.bumpScale;
        }
        if (this.normalMap && this.normalMap.isTexture) {
          data.normalMap = this.normalMap.toJSON(meta).uuid;
          data.normalMapType = this.normalMapType;
          data.normalScale = this.normalScale.toArray();
        }
        if (this.displacementMap && this.displacementMap.isTexture) {
          data.displacementMap = this.displacementMap.toJSON(meta).uuid;
          data.displacementScale = this.displacementScale;
          data.displacementBias = this.displacementBias;
        }
        if (this.roughnessMap && this.roughnessMap.isTexture) data.roughnessMap = this.roughnessMap.toJSON(meta).uuid;
        if (this.metalnessMap && this.metalnessMap.isTexture) data.metalnessMap = this.metalnessMap.toJSON(meta).uuid;
        if (this.emissiveMap && this.emissiveMap.isTexture) data.emissiveMap = this.emissiveMap.toJSON(meta).uuid;
        if (this.specularMap && this.specularMap.isTexture) data.specularMap = this.specularMap.toJSON(meta).uuid;
        if (this.specularIntensityMap && this.specularIntensityMap.isTexture) data.specularIntensityMap = this.specularIntensityMap.toJSON(meta).uuid;
        if (this.specularColorMap && this.specularColorMap.isTexture) data.specularColorMap = this.specularColorMap.toJSON(meta).uuid;
        if (this.envMap && this.envMap.isTexture) {
          data.envMap = this.envMap.toJSON(meta).uuid;
          if (this.combine !== void 0) data.combine = this.combine;
        }
        if (this.envMapRotation !== void 0) data.envMapRotation = this.envMapRotation.toArray();
        if (this.envMapIntensity !== void 0) data.envMapIntensity = this.envMapIntensity;
        if (this.reflectivity !== void 0) data.reflectivity = this.reflectivity;
        if (this.refractionRatio !== void 0) data.refractionRatio = this.refractionRatio;
        if (this.gradientMap && this.gradientMap.isTexture) {
          data.gradientMap = this.gradientMap.toJSON(meta).uuid;
        }
        if (this.transmission !== void 0) data.transmission = this.transmission;
        if (this.transmissionMap && this.transmissionMap.isTexture) data.transmissionMap = this.transmissionMap.toJSON(meta).uuid;
        if (this.thickness !== void 0) data.thickness = this.thickness;
        if (this.thicknessMap && this.thicknessMap.isTexture) data.thicknessMap = this.thicknessMap.toJSON(meta).uuid;
        if (this.attenuationDistance !== void 0 && this.attenuationDistance !== Infinity) data.attenuationDistance = this.attenuationDistance;
        if (this.attenuationColor !== void 0) data.attenuationColor = this.attenuationColor.getHex();
        if (this.size !== void 0) data.size = this.size;
        if (this.shadowSide !== null) data.shadowSide = this.shadowSide;
        if (this.sizeAttenuation !== void 0) data.sizeAttenuation = this.sizeAttenuation;
        if (this.blending !== NormalBlending) data.blending = this.blending;
        if (this.side !== FrontSide) data.side = this.side;
        if (this.vertexColors === true) data.vertexColors = true;
        if (this.opacity < 1) data.opacity = this.opacity;
        if (this.transparent === true) data.transparent = true;
        if (this.blendSrc !== SrcAlphaFactor) data.blendSrc = this.blendSrc;
        if (this.blendDst !== OneMinusSrcAlphaFactor) data.blendDst = this.blendDst;
        if (this.blendEquation !== AddEquation) data.blendEquation = this.blendEquation;
        if (this.blendSrcAlpha !== null) data.blendSrcAlpha = this.blendSrcAlpha;
        if (this.blendDstAlpha !== null) data.blendDstAlpha = this.blendDstAlpha;
        if (this.blendEquationAlpha !== null) data.blendEquationAlpha = this.blendEquationAlpha;
        if (this.blendColor && this.blendColor.isColor) data.blendColor = this.blendColor.getHex();
        if (this.blendAlpha !== 0) data.blendAlpha = this.blendAlpha;
        if (this.depthFunc !== LessEqualDepth) data.depthFunc = this.depthFunc;
        if (this.depthTest === false) data.depthTest = this.depthTest;
        if (this.depthWrite === false) data.depthWrite = this.depthWrite;
        if (this.colorWrite === false) data.colorWrite = this.colorWrite;
        if (this.stencilWriteMask !== 255) data.stencilWriteMask = this.stencilWriteMask;
        if (this.stencilFunc !== AlwaysStencilFunc) data.stencilFunc = this.stencilFunc;
        if (this.stencilRef !== 0) data.stencilRef = this.stencilRef;
        if (this.stencilFuncMask !== 255) data.stencilFuncMask = this.stencilFuncMask;
        if (this.stencilFail !== KeepStencilOp) data.stencilFail = this.stencilFail;
        if (this.stencilZFail !== KeepStencilOp) data.stencilZFail = this.stencilZFail;
        if (this.stencilZPass !== KeepStencilOp) data.stencilZPass = this.stencilZPass;
        if (this.stencilWrite === true) data.stencilWrite = this.stencilWrite;
        if (this.rotation !== void 0 && this.rotation !== 0) data.rotation = this.rotation;
        if (this.polygonOffset === true) data.polygonOffset = true;
        if (this.polygonOffsetFactor !== 0) data.polygonOffsetFactor = this.polygonOffsetFactor;
        if (this.polygonOffsetUnits !== 0) data.polygonOffsetUnits = this.polygonOffsetUnits;
        if (this.linewidth !== void 0 && this.linewidth !== 1) data.linewidth = this.linewidth;
        if (this.dashSize !== void 0) data.dashSize = this.dashSize;
        if (this.gapSize !== void 0) data.gapSize = this.gapSize;
        if (this.scale !== void 0) data.scale = this.scale;
        if (this.dithering === true) data.dithering = true;
        if (this.alphaTest > 0) data.alphaTest = this.alphaTest;
        if (this.alphaHash === true) data.alphaHash = true;
        if (this.alphaToCoverage === true) data.alphaToCoverage = true;
        if (this.premultipliedAlpha === true) data.premultipliedAlpha = true;
        if (this.forceSinglePass === true) data.forceSinglePass = true;
        if (this.wireframe === true) data.wireframe = true;
        if (this.wireframeLinewidth > 1) data.wireframeLinewidth = this.wireframeLinewidth;
        if (this.wireframeLinecap !== "round") data.wireframeLinecap = this.wireframeLinecap;
        if (this.wireframeLinejoin !== "round") data.wireframeLinejoin = this.wireframeLinejoin;
        if (this.flatShading === true) data.flatShading = true;
        if (this.visible === false) data.visible = false;
        if (this.toneMapped === false) data.toneMapped = false;
        if (this.fog === false) data.fog = false;
        if (Object.keys(this.userData).length > 0) data.userData = this.userData;
        function extractFromCache(cache) {
          const values = [];
          for (const key in cache) {
            const data2 = cache[key];
            delete data2.metadata;
            values.push(data2);
          }
          return values;
        }
        if (isRootObject) {
          const textures = extractFromCache(meta.textures);
          const images = extractFromCache(meta.images);
          if (textures.length > 0) data.textures = textures;
          if (images.length > 0) data.images = images;
        }
        return data;
      }
      /**
       * Returns a new material with copied values from this instance.
       *
       * @return {Material} A clone of this instance.
       */
      clone() {
        return new this.constructor().copy(this);
      }
      /**
       * Copies the values of the given material to this instance.
       *
       * @param {Material} source - The material to copy.
       * @return {Material} A reference to this instance.
       */
      copy(source) {
        this.name = source.name;
        this.blending = source.blending;
        this.side = source.side;
        this.vertexColors = source.vertexColors;
        this.opacity = source.opacity;
        this.transparent = source.transparent;
        this.blendSrc = source.blendSrc;
        this.blendDst = source.blendDst;
        this.blendEquation = source.blendEquation;
        this.blendSrcAlpha = source.blendSrcAlpha;
        this.blendDstAlpha = source.blendDstAlpha;
        this.blendEquationAlpha = source.blendEquationAlpha;
        this.blendColor.copy(source.blendColor);
        this.blendAlpha = source.blendAlpha;
        this.depthFunc = source.depthFunc;
        this.depthTest = source.depthTest;
        this.depthWrite = source.depthWrite;
        this.stencilWriteMask = source.stencilWriteMask;
        this.stencilFunc = source.stencilFunc;
        this.stencilRef = source.stencilRef;
        this.stencilFuncMask = source.stencilFuncMask;
        this.stencilFail = source.stencilFail;
        this.stencilZFail = source.stencilZFail;
        this.stencilZPass = source.stencilZPass;
        this.stencilWrite = source.stencilWrite;
        const srcPlanes = source.clippingPlanes;
        let dstPlanes = null;
        if (srcPlanes !== null) {
          const n = srcPlanes.length;
          dstPlanes = new Array(n);
          for (let i = 0; i !== n; ++i) {
            dstPlanes[i] = srcPlanes[i].clone();
          }
        }
        this.clippingPlanes = dstPlanes;
        this.clipIntersection = source.clipIntersection;
        this.clipShadows = source.clipShadows;
        this.shadowSide = source.shadowSide;
        this.colorWrite = source.colorWrite;
        this.precision = source.precision;
        this.polygonOffset = source.polygonOffset;
        this.polygonOffsetFactor = source.polygonOffsetFactor;
        this.polygonOffsetUnits = source.polygonOffsetUnits;
        this.dithering = source.dithering;
        this.alphaTest = source.alphaTest;
        this.alphaHash = source.alphaHash;
        this.alphaToCoverage = source.alphaToCoverage;
        this.premultipliedAlpha = source.premultipliedAlpha;
        this.forceSinglePass = source.forceSinglePass;
        this.visible = source.visible;
        this.toneMapped = source.toneMapped;
        this.userData = JSON.parse(JSON.stringify(source.userData));
        return this;
      }
      /**
       * Frees the GPU-related resources allocated by this instance. Call this
       * method whenever this instance is no longer used in your app.
       *
       * @fires Material#dispose
       */
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      /**
       * Setting this property to `true` indicates the engine the material
       * needs to be recompiled.
       *
       * @type {boolean}
       * @default false
       * @param {boolean} value
       */
      set needsUpdate(value) {
        if (value === true) this.version++;
      }
    };
    MeshBasicMaterial = class extends Material {
      /**
       * Constructs a new mesh basic material.
       *
       * @param {Object} [parameters] - An object with one or more properties
       * defining the material's appearance. Any property of the material
       * (including any property from inherited materials) can be passed
       * in here. Color values can be passed any type of value accepted
       * by {@link Color#set}.
       */
      constructor(parameters) {
        super();
        this.isMeshBasicMaterial = true;
        this.type = "MeshBasicMaterial";
        this.color = new Color(16777215);
        this.map = null;
        this.lightMap = null;
        this.lightMapIntensity = 1;
        this.aoMap = null;
        this.aoMapIntensity = 1;
        this.specularMap = null;
        this.alphaMap = null;
        this.envMap = null;
        this.envMapRotation = new Euler();
        this.combine = MultiplyOperation;
        this.reflectivity = 1;
        this.refractionRatio = 0.98;
        this.wireframe = false;
        this.wireframeLinewidth = 1;
        this.wireframeLinecap = "round";
        this.wireframeLinejoin = "round";
        this.fog = true;
        this.setValues(parameters);
      }
      copy(source) {
        super.copy(source);
        this.color.copy(source.color);
        this.map = source.map;
        this.lightMap = source.lightMap;
        this.lightMapIntensity = source.lightMapIntensity;
        this.aoMap = source.aoMap;
        this.aoMapIntensity = source.aoMapIntensity;
        this.specularMap = source.specularMap;
        this.alphaMap = source.alphaMap;
        this.envMap = source.envMap;
        this.envMapRotation.copy(source.envMapRotation);
        this.combine = source.combine;
        this.reflectivity = source.reflectivity;
        this.refractionRatio = source.refractionRatio;
        this.wireframe = source.wireframe;
        this.wireframeLinewidth = source.wireframeLinewidth;
        this.wireframeLinecap = source.wireframeLinecap;
        this.wireframeLinejoin = source.wireframeLinejoin;
        this.fog = source.fog;
        return this;
      }
    };
    _vector$9 = /* @__PURE__ */ new Vector3();
    _vector2$1 = /* @__PURE__ */ new Vector2();
    _id$2 = 0;
    BufferAttribute = class {
      /**
       * Constructs a new buffer attribute.
       *
       * @param {TypedArray} array - The array holding the attribute data.
       * @param {number} itemSize - The item size.
       * @param {boolean} [normalized=false] - Whether the data are normalized or not.
       */
      constructor(array, itemSize, normalized = false) {
        if (Array.isArray(array)) {
          throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
        }
        this.isBufferAttribute = true;
        Object.defineProperty(this, "id", { value: _id$2++ });
        this.name = "";
        this.array = array;
        this.itemSize = itemSize;
        this.count = array !== void 0 ? array.length / itemSize : 0;
        this.normalized = normalized;
        this.usage = StaticDrawUsage;
        this.updateRanges = [];
        this.gpuType = FloatType;
        this.version = 0;
      }
      /**
       * A callback function that is executed after the renderer has transferred the attribute
       * array data to the GPU.
       */
      onUploadCallback() {
      }
      /**
       * Flag to indicate that this attribute has changed and should be re-sent to
       * the GPU. Set this to `true` when you modify the value of the array.
       *
       * @type {number}
       * @default false
       * @param {boolean} value
       */
      set needsUpdate(value) {
        if (value === true) this.version++;
      }
      /**
       * Sets the usage of this buffer attribute.
       *
       * @param {(StaticDrawUsage|DynamicDrawUsage|StreamDrawUsage|StaticReadUsage|DynamicReadUsage|StreamReadUsage|StaticCopyUsage|DynamicCopyUsage|StreamCopyUsage)} value - The usage to set.
       * @return {BufferAttribute} A reference to this buffer attribute.
       */
      setUsage(value) {
        this.usage = value;
        return this;
      }
      /**
       * Adds a range of data in the data array to be updated on the GPU.
       *
       * @param {number} start - Position at which to start update.
       * @param {number} count - The number of components to update.
       */
      addUpdateRange(start, count) {
        this.updateRanges.push({ start, count });
      }
      /**
       * Clears the update ranges.
       */
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      /**
       * Copies the values of the given buffer attribute to this instance.
       *
       * @param {BufferAttribute} source - The buffer attribute to copy.
       * @return {BufferAttribute} A reference to this instance.
       */
      copy(source) {
        this.name = source.name;
        this.array = new source.array.constructor(source.array);
        this.itemSize = source.itemSize;
        this.count = source.count;
        this.normalized = source.normalized;
        this.usage = source.usage;
        this.gpuType = source.gpuType;
        return this;
      }
      /**
       * Copies a vector from the given buffer attribute to this one. The start
       * and destination position in the attribute buffers are represented by the
       * given indices.
       *
       * @param {number} index1 - The destination index into this buffer attribute.
       * @param {BufferAttribute} attribute - The buffer attribute to copy from.
       * @param {number} index2 - The source index into the given buffer attribute.
       * @return {BufferAttribute} A reference to this instance.
       */
      copyAt(index1, attribute, index2) {
        index1 *= this.itemSize;
        index2 *= attribute.itemSize;
        for (let i = 0, l = this.itemSize; i < l; i++) {
          this.array[index1 + i] = attribute.array[index2 + i];
        }
        return this;
      }
      /**
       * Copies the given array data into this buffer attribute.
       *
       * @param {(TypedArray|Array)} array - The array to copy.
       * @return {BufferAttribute} A reference to this instance.
       */
      copyArray(array) {
        this.array.set(array);
        return this;
      }
      /**
       * Applies the given 3x3 matrix to the given attribute. Works with
       * item size `2` and `3`.
       *
       * @param {Matrix3} m - The matrix to apply.
       * @return {BufferAttribute} A reference to this instance.
       */
      applyMatrix3(m2) {
        if (this.itemSize === 2) {
          for (let i = 0, l = this.count; i < l; i++) {
            _vector2$1.fromBufferAttribute(this, i);
            _vector2$1.applyMatrix3(m2);
            this.setXY(i, _vector2$1.x, _vector2$1.y);
          }
        } else if (this.itemSize === 3) {
          for (let i = 0, l = this.count; i < l; i++) {
            _vector$9.fromBufferAttribute(this, i);
            _vector$9.applyMatrix3(m2);
            this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z);
          }
        }
        return this;
      }
      /**
       * Applies the given 4x4 matrix to the given attribute. Only works with
       * item size `3`.
       *
       * @param {Matrix4} m - The matrix to apply.
       * @return {BufferAttribute} A reference to this instance.
       */
      applyMatrix4(m2) {
        for (let i = 0, l = this.count; i < l; i++) {
          _vector$9.fromBufferAttribute(this, i);
          _vector$9.applyMatrix4(m2);
          this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z);
        }
        return this;
      }
      /**
       * Applies the given 3x3 normal matrix to the given attribute. Only works with
       * item size `3`.
       *
       * @param {Matrix3} m - The normal matrix to apply.
       * @return {BufferAttribute} A reference to this instance.
       */
      applyNormalMatrix(m2) {
        for (let i = 0, l = this.count; i < l; i++) {
          _vector$9.fromBufferAttribute(this, i);
          _vector$9.applyNormalMatrix(m2);
          this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z);
        }
        return this;
      }
      /**
       * Applies the given 4x4 matrix to the given attribute. Only works with
       * item size `3` and with direction vectors.
       *
       * @param {Matrix4} m - The matrix to apply.
       * @return {BufferAttribute} A reference to this instance.
       */
      transformDirection(m2) {
        for (let i = 0, l = this.count; i < l; i++) {
          _vector$9.fromBufferAttribute(this, i);
          _vector$9.transformDirection(m2);
          this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z);
        }
        return this;
      }
      /**
       * Sets the given array data in the buffer attribute.
       *
       * @param {(TypedArray|Array)} value - The array data to set.
       * @param {number} [offset=0] - The offset in this buffer attribute's array.
       * @return {BufferAttribute} A reference to this instance.
       */
      set(value, offset = 0) {
        this.array.set(value, offset);
        return this;
      }
      /**
       * Returns the given component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @param {number} component - The component index.
       * @return {number} The returned value.
       */
      getComponent(index, component) {
        let value = this.array[index * this.itemSize + component];
        if (this.normalized) value = denormalize(value, this.array);
        return value;
      }
      /**
       * Sets the given value to the given component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @param {number} component - The component index.
       * @param {number} value - The value to set.
       * @return {BufferAttribute} A reference to this instance.
       */
      setComponent(index, component, value) {
        if (this.normalized) value = normalize(value, this.array);
        this.array[index * this.itemSize + component] = value;
        return this;
      }
      /**
       * Returns the x component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @return {number} The x component.
       */
      getX(index) {
        let x = this.array[index * this.itemSize];
        if (this.normalized) x = denormalize(x, this.array);
        return x;
      }
      /**
       * Sets the x component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @param {number} x - The value to set.
       * @return {BufferAttribute} A reference to this instance.
       */
      setX(index, x) {
        if (this.normalized) x = normalize(x, this.array);
        this.array[index * this.itemSize] = x;
        return this;
      }
      /**
       * Returns the y component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @return {number} The y component.
       */
      getY(index) {
        let y = this.array[index * this.itemSize + 1];
        if (this.normalized) y = denormalize(y, this.array);
        return y;
      }
      /**
       * Sets the y component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @param {number} y - The value to set.
       * @return {BufferAttribute} A reference to this instance.
       */
      setY(index, y) {
        if (this.normalized) y = normalize(y, this.array);
        this.array[index * this.itemSize + 1] = y;
        return this;
      }
      /**
       * Returns the z component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @return {number} The z component.
       */
      getZ(index) {
        let z = this.array[index * this.itemSize + 2];
        if (this.normalized) z = denormalize(z, this.array);
        return z;
      }
      /**
       * Sets the z component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @param {number} z - The value to set.
       * @return {BufferAttribute} A reference to this instance.
       */
      setZ(index, z) {
        if (this.normalized) z = normalize(z, this.array);
        this.array[index * this.itemSize + 2] = z;
        return this;
      }
      /**
       * Returns the w component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @return {number} The w component.
       */
      getW(index) {
        let w = this.array[index * this.itemSize + 3];
        if (this.normalized) w = denormalize(w, this.array);
        return w;
      }
      /**
       * Sets the w component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @param {number} w - The value to set.
       * @return {BufferAttribute} A reference to this instance.
       */
      setW(index, w) {
        if (this.normalized) w = normalize(w, this.array);
        this.array[index * this.itemSize + 3] = w;
        return this;
      }
      /**
       * Sets the x and y component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @param {number} x - The value for the x component to set.
       * @param {number} y - The value for the y component to set.
       * @return {BufferAttribute} A reference to this instance.
       */
      setXY(index, x, y) {
        index *= this.itemSize;
        if (this.normalized) {
          x = normalize(x, this.array);
          y = normalize(y, this.array);
        }
        this.array[index + 0] = x;
        this.array[index + 1] = y;
        return this;
      }
      /**
       * Sets the x, y and z component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @param {number} x - The value for the x component to set.
       * @param {number} y - The value for the y component to set.
       * @param {number} z - The value for the z component to set.
       * @return {BufferAttribute} A reference to this instance.
       */
      setXYZ(index, x, y, z) {
        index *= this.itemSize;
        if (this.normalized) {
          x = normalize(x, this.array);
          y = normalize(y, this.array);
          z = normalize(z, this.array);
        }
        this.array[index + 0] = x;
        this.array[index + 1] = y;
        this.array[index + 2] = z;
        return this;
      }
      /**
       * Sets the x, y, z and w component of the vector at the given index.
       *
       * @param {number} index - The index into the buffer attribute.
       * @param {number} x - The value for the x component to set.
       * @param {number} y - The value for the y component to set.
       * @param {number} z - The value for the z component to set.
       * @param {number} w - The value for the w component to set.
       * @return {BufferAttribute} A reference to this instance.
       */
      setXYZW(index, x, y, z, w) {
        index *= this.itemSize;
        if (this.normalized) {
          x = normalize(x, this.array);
          y = normalize(y, this.array);
          z = normalize(z, this.array);
          w = normalize(w, this.array);
        }
        this.array[index + 0] = x;
        this.array[index + 1] = y;
        this.array[index + 2] = z;
        this.array[index + 3] = w;
        return this;
      }
      /**
       * Sets the given callback function that is executed after the Renderer has transferred
       * the attribute array data to the GPU. Can be used to perform clean-up operations after
       * the upload when attribute data are not needed anymore on the CPU side.
       *
       * @param {Function} callback - The `onUpload()` callback.
       * @return {BufferAttribute} A reference to this instance.
       */
      onUpload(callback) {
        this.onUploadCallback = callback;
        return this;
      }
      /**
       * Returns a new buffer attribute with copied values from this instance.
       *
       * @return {BufferAttribute} A clone of this instance.
       */
      clone() {
        return new this.constructor(this.array, this.itemSize).copy(this);
      }
      /**
       * Serializes the buffer attribute into JSON.
       *
       * @return {Object} A JSON object representing the serialized buffer attribute.
       */
      toJSON() {
        const data = {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: Array.from(this.array),
          normalized: this.normalized
        };
        if (this.name !== "") data.name = this.name;
        if (this.usage !== StaticDrawUsage) data.usage = this.usage;
        return data;
      }
    };
    Uint16BufferAttribute = class extends BufferAttribute {
      /**
       * Constructs a new buffer attribute.
       *
       * @param {(Array<number>|Uint16Array)} array - The array holding the attribute data.
       * @param {number} itemSize - The item size.
       * @param {boolean} [normalized=false] - Whether the data are normalized or not.
       */
      constructor(array, itemSize, normalized) {
        super(new Uint16Array(array), itemSize, normalized);
      }
    };
    Uint32BufferAttribute = class extends BufferAttribute {
      /**
       * Constructs a new buffer attribute.
       *
       * @param {(Array<number>|Uint32Array)} array - The array holding the attribute data.
       * @param {number} itemSize - The item size.
       * @param {boolean} [normalized=false] - Whether the data are normalized or not.
       */
      constructor(array, itemSize, normalized) {
        super(new Uint32Array(array), itemSize, normalized);
      }
    };
    Float32BufferAttribute = class extends BufferAttribute {
      /**
       * Constructs a new buffer attribute.
       *
       * @param {(Array<number>|Float32Array)} array - The array holding the attribute data.
       * @param {number} itemSize - The item size.
       * @param {boolean} [normalized=false] - Whether the data are normalized or not.
       */
      constructor(array, itemSize, normalized) {
        super(new Float32Array(array), itemSize, normalized);
      }
    };
    _id$1 = 0;
    _m1 = /* @__PURE__ */ new Matrix4();
    _obj = /* @__PURE__ */ new Object3D();
    _offset = /* @__PURE__ */ new Vector3();
    _box$2 = /* @__PURE__ */ new Box3();
    _boxMorphTargets = /* @__PURE__ */ new Box3();
    _vector$8 = /* @__PURE__ */ new Vector3();
    BufferGeometry = class _BufferGeometry extends EventDispatcher {
      /**
       * Constructs a new geometry.
       */
      constructor() {
        super();
        this.isBufferGeometry = true;
        Object.defineProperty(this, "id", { value: _id$1++ });
        this.uuid = generateUUID();
        this.name = "";
        this.type = "BufferGeometry";
        this.index = null;
        this.indirect = null;
        this.attributes = {};
        this.morphAttributes = {};
        this.morphTargetsRelative = false;
        this.groups = [];
        this.boundingBox = null;
        this.boundingSphere = null;
        this.drawRange = { start: 0, count: Infinity };
        this.userData = {};
      }
      /**
       * Returns the index of this geometry.
       *
       * @return {?BufferAttribute} The index. Returns `null` if no index is defined.
       */
      getIndex() {
        return this.index;
      }
      /**
       * Sets the given index to this geometry.
       *
       * @param {Array<number>|BufferAttribute} index - The index to set.
       * @return {BufferGeometry} A reference to this instance.
       */
      setIndex(index) {
        if (Array.isArray(index)) {
          this.index = new (arrayNeedsUint32(index) ? Uint32BufferAttribute : Uint16BufferAttribute)(index, 1);
        } else {
          this.index = index;
        }
        return this;
      }
      /**
       * Sets the given indirect attribute to this geometry.
       *
       * @param {BufferAttribute} indirect - The attribute holding indirect draw calls.
       * @return {BufferGeometry} A reference to this instance.
       */
      setIndirect(indirect) {
        this.indirect = indirect;
        return this;
      }
      /**
       * Returns the indirect attribute of this geometry.
       *
       * @return {?BufferAttribute} The indirect attribute. Returns `null` if no indirect attribute is defined.
       */
      getIndirect() {
        return this.indirect;
      }
      /**
       * Returns the buffer attribute for the given name.
       *
       * @param {string} name - The attribute name.
       * @return {BufferAttribute|InterleavedBufferAttribute|undefined} The buffer attribute.
       * Returns `undefined` if not attribute has been found.
       */
      getAttribute(name) {
        return this.attributes[name];
      }
      /**
       * Sets the given attribute for the given name.
       *
       * @param {string} name - The attribute name.
       * @param {BufferAttribute|InterleavedBufferAttribute} attribute - The attribute to set.
       * @return {BufferGeometry} A reference to this instance.
       */
      setAttribute(name, attribute) {
        this.attributes[name] = attribute;
        return this;
      }
      /**
       * Deletes the attribute for the given name.
       *
       * @param {string} name - The attribute name to delete.
       * @return {BufferGeometry} A reference to this instance.
       */
      deleteAttribute(name) {
        delete this.attributes[name];
        return this;
      }
      /**
       * Returns `true` if this geometry has an attribute for the given name.
       *
       * @param {string} name - The attribute name.
       * @return {boolean} Whether this geometry has an attribute for the given name or not.
       */
      hasAttribute(name) {
        return this.attributes[name] !== void 0;
      }
      /**
       * Adds a group to this geometry.
       *
       * @param {number} start - The first element in this draw call. That is the first
       * vertex for non-indexed geometry, otherwise the first triangle index.
       * @param {number} count - Specifies how many vertices (or indices) are part of this group.
       * @param {number} [materialIndex=0] - The material array index to use.
       */
      addGroup(start, count, materialIndex = 0) {
        this.groups.push({
          start,
          count,
          materialIndex
        });
      }
      /**
       * Clears all groups.
       */
      clearGroups() {
        this.groups = [];
      }
      /**
       * Sets the draw range for this geometry.
       *
       * @param {number} start - The first vertex for non-indexed geometry, otherwise the first triangle index.
       * @param {number} count - For non-indexed BufferGeometry, `count` is the number of vertices to render.
       * For indexed BufferGeometry, `count` is the number of indices to render.
       */
      setDrawRange(start, count) {
        this.drawRange.start = start;
        this.drawRange.count = count;
      }
      /**
       * Applies the given 4x4 transformation matrix to the geometry.
       *
       * @param {Matrix4} matrix - The matrix to apply.
       * @return {BufferGeometry} A reference to this instance.
       */
      applyMatrix4(matrix) {
        const position = this.attributes.position;
        if (position !== void 0) {
          position.applyMatrix4(matrix);
          position.needsUpdate = true;
        }
        const normal = this.attributes.normal;
        if (normal !== void 0) {
          const normalMatrix = new Matrix3().getNormalMatrix(matrix);
          normal.applyNormalMatrix(normalMatrix);
          normal.needsUpdate = true;
        }
        const tangent = this.attributes.tangent;
        if (tangent !== void 0) {
          tangent.transformDirection(matrix);
          tangent.needsUpdate = true;
        }
        if (this.boundingBox !== null) {
          this.computeBoundingBox();
        }
        if (this.boundingSphere !== null) {
          this.computeBoundingSphere();
        }
        return this;
      }
      /**
       * Applies the rotation represented by the Quaternion to the geometry.
       *
       * @param {Quaternion} q - The Quaternion to apply.
       * @return {BufferGeometry} A reference to this instance.
       */
      applyQuaternion(q) {
        _m1.makeRotationFromQuaternion(q);
        this.applyMatrix4(_m1);
        return this;
      }
      /**
       * Rotates the geometry about the X axis. This is typically done as a one time
       * operation, and not during a loop. Use {@link Object3D#rotation} for typical
       * real-time mesh rotation.
       *
       * @param {number} angle - The angle in radians.
       * @return {BufferGeometry} A reference to this instance.
       */
      rotateX(angle) {
        _m1.makeRotationX(angle);
        this.applyMatrix4(_m1);
        return this;
      }
      /**
       * Rotates the geometry about the Y axis. This is typically done as a one time
       * operation, and not during a loop. Use {@link Object3D#rotation} for typical
       * real-time mesh rotation.
       *
       * @param {number} angle - The angle in radians.
       * @return {BufferGeometry} A reference to this instance.
       */
      rotateY(angle) {
        _m1.makeRotationY(angle);
        this.applyMatrix4(_m1);
        return this;
      }
      /**
       * Rotates the geometry about the Z axis. This is typically done as a one time
       * operation, and not during a loop. Use {@link Object3D#rotation} for typical
       * real-time mesh rotation.
       *
       * @param {number} angle - The angle in radians.
       * @return {BufferGeometry} A reference to this instance.
       */
      rotateZ(angle) {
        _m1.makeRotationZ(angle);
        this.applyMatrix4(_m1);
        return this;
      }
      /**
       * Translates the geometry. This is typically done as a one time
       * operation, and not during a loop. Use {@link Object3D#position} for typical
       * real-time mesh rotation.
       *
       * @param {number} x - The x offset.
       * @param {number} y - The y offset.
       * @param {number} z - The z offset.
       * @return {BufferGeometry} A reference to this instance.
       */
      translate(x, y, z) {
        _m1.makeTranslation(x, y, z);
        this.applyMatrix4(_m1);
        return this;
      }
      /**
       * Scales the geometry. This is typically done as a one time
       * operation, and not during a loop. Use {@link Object3D#scale} for typical
       * real-time mesh rotation.
       *
       * @param {number} x - The x scale.
       * @param {number} y - The y scale.
       * @param {number} z - The z scale.
       * @return {BufferGeometry} A reference to this instance.
       */
      scale(x, y, z) {
        _m1.makeScale(x, y, z);
        this.applyMatrix4(_m1);
        return this;
      }
      /**
       * Rotates the geometry to face a point in 3D space. This is typically done as a one time
       * operation, and not during a loop. Use {@link Object3D#lookAt} for typical
       * real-time mesh rotation.
       *
       * @param {Vector3} vector - The target point.
       * @return {BufferGeometry} A reference to this instance.
       */
      lookAt(vector) {
        _obj.lookAt(vector);
        _obj.updateMatrix();
        this.applyMatrix4(_obj.matrix);
        return this;
      }
      /**
       * Center the geometry based on its bounding box.
       *
       * @return {BufferGeometry} A reference to this instance.
       */
      center() {
        this.computeBoundingBox();
        this.boundingBox.getCenter(_offset).negate();
        this.translate(_offset.x, _offset.y, _offset.z);
        return this;
      }
      /**
       * Defines a geometry by creating a `position` attribute based on the given array of points. The array
       * can hold 2D or 3D vectors. When using two-dimensional data, the `z` coordinate for all vertices is
       * set to `0`.
       *
       * If the method is used with an existing `position` attribute, the vertex data are overwritten with the
       * data from the array. The length of the array must match the vertex count.
       *
       * @param {Array<Vector2>|Array<Vector3>} points - The points.
       * @return {BufferGeometry} A reference to this instance.
       */
      setFromPoints(points) {
        const positionAttribute = this.getAttribute("position");
        if (positionAttribute === void 0) {
          const position = [];
          for (let i = 0, l = points.length; i < l; i++) {
            const point2 = points[i];
            position.push(point2.x, point2.y, point2.z || 0);
          }
          this.setAttribute("position", new Float32BufferAttribute(position, 3));
        } else {
          const l = Math.min(points.length, positionAttribute.count);
          for (let i = 0; i < l; i++) {
            const point2 = points[i];
            positionAttribute.setXYZ(i, point2.x, point2.y, point2.z || 0);
          }
          if (points.length > positionAttribute.count) {
            console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");
          }
          positionAttribute.needsUpdate = true;
        }
        return this;
      }
      /**
       * Computes the bounding box of the geometry, and updates the `boundingBox` member.
       * The bounding box is not computed by the engine; it must be computed by your app.
       * You may need to recompute the bounding box if the geometry vertices are modified.
       */
      computeBoundingBox() {
        if (this.boundingBox === null) {
          this.boundingBox = new Box3();
        }
        const position = this.attributes.position;
        const morphAttributesPosition = this.morphAttributes.position;
        if (position && position.isGLBufferAttribute) {
          console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this);
          this.boundingBox.set(
            new Vector3(-Infinity, -Infinity, -Infinity),
            new Vector3(Infinity, Infinity, Infinity)
          );
          return;
        }
        if (position !== void 0) {
          this.boundingBox.setFromBufferAttribute(position);
          if (morphAttributesPosition) {
            for (let i = 0, il = morphAttributesPosition.length; i < il; i++) {
              const morphAttribute = morphAttributesPosition[i];
              _box$2.setFromBufferAttribute(morphAttribute);
              if (this.morphTargetsRelative) {
                _vector$8.addVectors(this.boundingBox.min, _box$2.min);
                this.boundingBox.expandByPoint(_vector$8);
                _vector$8.addVectors(this.boundingBox.max, _box$2.max);
                this.boundingBox.expandByPoint(_vector$8);
              } else {
                this.boundingBox.expandByPoint(_box$2.min);
                this.boundingBox.expandByPoint(_box$2.max);
              }
            }
          }
        } else {
          this.boundingBox.makeEmpty();
        }
        if (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) {
          console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
        }
      }
      /**
       * Computes the bounding sphere of the geometry, and updates the `boundingSphere` member.
       * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
       * You may need to recompute the bounding sphere if the geometry vertices are modified.
       */
      computeBoundingSphere() {
        if (this.boundingSphere === null) {
          this.boundingSphere = new Sphere();
        }
        const position = this.attributes.position;
        const morphAttributesPosition = this.morphAttributes.position;
        if (position && position.isGLBufferAttribute) {
          console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this);
          this.boundingSphere.set(new Vector3(), Infinity);
          return;
        }
        if (position) {
          const center = this.boundingSphere.center;
          _box$2.setFromBufferAttribute(position);
          if (morphAttributesPosition) {
            for (let i = 0, il = morphAttributesPosition.length; i < il; i++) {
              const morphAttribute = morphAttributesPosition[i];
              _boxMorphTargets.setFromBufferAttribute(morphAttribute);
              if (this.morphTargetsRelative) {
                _vector$8.addVectors(_box$2.min, _boxMorphTargets.min);
                _box$2.expandByPoint(_vector$8);
                _vector$8.addVectors(_box$2.max, _boxMorphTargets.max);
                _box$2.expandByPoint(_vector$8);
              } else {
                _box$2.expandByPoint(_boxMorphTargets.min);
                _box$2.expandByPoint(_boxMorphTargets.max);
              }
            }
          }
          _box$2.getCenter(center);
          let maxRadiusSq = 0;
          for (let i = 0, il = position.count; i < il; i++) {
            _vector$8.fromBufferAttribute(position, i);
            maxRadiusSq = Math.max(maxRadiusSq, center.distanceToSquared(_vector$8));
          }
          if (morphAttributesPosition) {
            for (let i = 0, il = morphAttributesPosition.length; i < il; i++) {
              const morphAttribute = morphAttributesPosition[i];
              const morphTargetsRelative = this.morphTargetsRelative;
              for (let j = 0, jl = morphAttribute.count; j < jl; j++) {
                _vector$8.fromBufferAttribute(morphAttribute, j);
                if (morphTargetsRelative) {
                  _offset.fromBufferAttribute(position, j);
                  _vector$8.add(_offset);
                }
                maxRadiusSq = Math.max(maxRadiusSq, center.distanceToSquared(_vector$8));
              }
            }
          }
          this.boundingSphere.radius = Math.sqrt(maxRadiusSq);
          if (isNaN(this.boundingSphere.radius)) {
            console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
          }
        }
      }
      /**
       * Calculates and adds a tangent attribute to this geometry.
       *
       * The computation is only supported for indexed geometries and if position, normal, and uv attributes
       * are defined. When using a tangent space normal map, prefer the MikkTSpace algorithm provided by
       * {@link BufferGeometryUtils#computeMikkTSpaceTangents} instead.
       */
      computeTangents() {
        const index = this.index;
        const attributes = this.attributes;
        if (index === null || attributes.position === void 0 || attributes.normal === void 0 || attributes.uv === void 0) {
          console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
          return;
        }
        const positionAttribute = attributes.position;
        const normalAttribute = attributes.normal;
        const uvAttribute = attributes.uv;
        if (this.hasAttribute("tangent") === false) {
          this.setAttribute("tangent", new BufferAttribute(new Float32Array(4 * positionAttribute.count), 4));
        }
        const tangentAttribute = this.getAttribute("tangent");
        const tan1 = [], tan2 = [];
        for (let i = 0; i < positionAttribute.count; i++) {
          tan1[i] = new Vector3();
          tan2[i] = new Vector3();
        }
        const vA = new Vector3(), vB = new Vector3(), vC = new Vector3(), uvA = new Vector2(), uvB = new Vector2(), uvC = new Vector2(), sdir = new Vector3(), tdir = new Vector3();
        function handleTriangle(a, b, c) {
          vA.fromBufferAttribute(positionAttribute, a);
          vB.fromBufferAttribute(positionAttribute, b);
          vC.fromBufferAttribute(positionAttribute, c);
          uvA.fromBufferAttribute(uvAttribute, a);
          uvB.fromBufferAttribute(uvAttribute, b);
          uvC.fromBufferAttribute(uvAttribute, c);
          vB.sub(vA);
          vC.sub(vA);
          uvB.sub(uvA);
          uvC.sub(uvA);
          const r = 1 / (uvB.x * uvC.y - uvC.x * uvB.y);
          if (!isFinite(r)) return;
          sdir.copy(vB).multiplyScalar(uvC.y).addScaledVector(vC, -uvB.y).multiplyScalar(r);
          tdir.copy(vC).multiplyScalar(uvB.x).addScaledVector(vB, -uvC.x).multiplyScalar(r);
          tan1[a].add(sdir);
          tan1[b].add(sdir);
          tan1[c].add(sdir);
          tan2[a].add(tdir);
          tan2[b].add(tdir);
          tan2[c].add(tdir);
        }
        let groups = this.groups;
        if (groups.length === 0) {
          groups = [{
            start: 0,
            count: index.count
          }];
        }
        for (let i = 0, il = groups.length; i < il; ++i) {
          const group = groups[i];
          const start = group.start;
          const count = group.count;
          for (let j = start, jl = start + count; j < jl; j += 3) {
            handleTriangle(
              index.getX(j + 0),
              index.getX(j + 1),
              index.getX(j + 2)
            );
          }
        }
        const tmp = new Vector3(), tmp2 = new Vector3();
        const n = new Vector3(), n2 = new Vector3();
        function handleVertex(v) {
          n.fromBufferAttribute(normalAttribute, v);
          n2.copy(n);
          const t = tan1[v];
          tmp.copy(t);
          tmp.sub(n.multiplyScalar(n.dot(t))).normalize();
          tmp2.crossVectors(n2, t);
          const test = tmp2.dot(tan2[v]);
          const w = test < 0 ? -1 : 1;
          tangentAttribute.setXYZW(v, tmp.x, tmp.y, tmp.z, w);
        }
        for (let i = 0, il = groups.length; i < il; ++i) {
          const group = groups[i];
          const start = group.start;
          const count = group.count;
          for (let j = start, jl = start + count; j < jl; j += 3) {
            handleVertex(index.getX(j + 0));
            handleVertex(index.getX(j + 1));
            handleVertex(index.getX(j + 2));
          }
        }
      }
      /**
       * Computes vertex normals for the given vertex data. For indexed geometries, the method sets
       * each vertex normal to be the average of the face normals of the faces that share that vertex.
       * For non-indexed geometries, vertices are not shared, and the method sets each vertex normal
       * to be the same as the face normal.
       */
      computeVertexNormals() {
        const index = this.index;
        const positionAttribute = this.getAttribute("position");
        if (positionAttribute !== void 0) {
          let normalAttribute = this.getAttribute("normal");
          if (normalAttribute === void 0) {
            normalAttribute = new BufferAttribute(new Float32Array(positionAttribute.count * 3), 3);
            this.setAttribute("normal", normalAttribute);
          } else {
            for (let i = 0, il = normalAttribute.count; i < il; i++) {
              normalAttribute.setXYZ(i, 0, 0, 0);
            }
          }
          const pA = new Vector3(), pB = new Vector3(), pC = new Vector3();
          const nA = new Vector3(), nB = new Vector3(), nC = new Vector3();
          const cb = new Vector3(), ab = new Vector3();
          if (index) {
            for (let i = 0, il = index.count; i < il; i += 3) {
              const vA = index.getX(i + 0);
              const vB = index.getX(i + 1);
              const vC = index.getX(i + 2);
              pA.fromBufferAttribute(positionAttribute, vA);
              pB.fromBufferAttribute(positionAttribute, vB);
              pC.fromBufferAttribute(positionAttribute, vC);
              cb.subVectors(pC, pB);
              ab.subVectors(pA, pB);
              cb.cross(ab);
              nA.fromBufferAttribute(normalAttribute, vA);
              nB.fromBufferAttribute(normalAttribute, vB);
              nC.fromBufferAttribute(normalAttribute, vC);
              nA.add(cb);
              nB.add(cb);
              nC.add(cb);
              normalAttribute.setXYZ(vA, nA.x, nA.y, nA.z);
              normalAttribute.setXYZ(vB, nB.x, nB.y, nB.z);
              normalAttribute.setXYZ(vC, nC.x, nC.y, nC.z);
            }
          } else {
            for (let i = 0, il = positionAttribute.count; i < il; i += 3) {
              pA.fromBufferAttribute(positionAttribute, i + 0);
              pB.fromBufferAttribute(positionAttribute, i + 1);
              pC.fromBufferAttribute(positionAttribute, i + 2);
              cb.subVectors(pC, pB);
              ab.subVectors(pA, pB);
              cb.cross(ab);
              normalAttribute.setXYZ(i + 0, cb.x, cb.y, cb.z);
              normalAttribute.setXYZ(i + 1, cb.x, cb.y, cb.z);
              normalAttribute.setXYZ(i + 2, cb.x, cb.y, cb.z);
            }
          }
          this.normalizeNormals();
          normalAttribute.needsUpdate = true;
        }
      }
      /**
       * Ensures every normal vector in a geometry will have a magnitude of `1`. This will
       * correct lighting on the geometry surfaces.
       */
      normalizeNormals() {
        const normals = this.attributes.normal;
        for (let i = 0, il = normals.count; i < il; i++) {
          _vector$8.fromBufferAttribute(normals, i);
          _vector$8.normalize();
          normals.setXYZ(i, _vector$8.x, _vector$8.y, _vector$8.z);
        }
      }
      /**
       * Return a new non-index version of this indexed geometry. If the geometry
       * is already non-indexed, the method is a NOOP.
       *
       * @return {BufferGeometry} The non-indexed version of this indexed geometry.
       */
      toNonIndexed() {
        function convertBufferAttribute(attribute, indices2) {
          const array = attribute.array;
          const itemSize = attribute.itemSize;
          const normalized = attribute.normalized;
          const array2 = new array.constructor(indices2.length * itemSize);
          let index = 0, index2 = 0;
          for (let i = 0, l = indices2.length; i < l; i++) {
            if (attribute.isInterleavedBufferAttribute) {
              index = indices2[i] * attribute.data.stride + attribute.offset;
            } else {
              index = indices2[i] * itemSize;
            }
            for (let j = 0; j < itemSize; j++) {
              array2[index2++] = array[index++];
            }
          }
          return new BufferAttribute(array2, itemSize, normalized);
        }
        if (this.index === null) {
          console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.");
          return this;
        }
        const geometry2 = new _BufferGeometry();
        const indices = this.index.array;
        const attributes = this.attributes;
        for (const name in attributes) {
          const attribute = attributes[name];
          const newAttribute = convertBufferAttribute(attribute, indices);
          geometry2.setAttribute(name, newAttribute);
        }
        const morphAttributes = this.morphAttributes;
        for (const name in morphAttributes) {
          const morphArray = [];
          const morphAttribute = morphAttributes[name];
          for (let i = 0, il = morphAttribute.length; i < il; i++) {
            const attribute = morphAttribute[i];
            const newAttribute = convertBufferAttribute(attribute, indices);
            morphArray.push(newAttribute);
          }
          geometry2.morphAttributes[name] = morphArray;
        }
        geometry2.morphTargetsRelative = this.morphTargetsRelative;
        const groups = this.groups;
        for (let i = 0, l = groups.length; i < l; i++) {
          const group = groups[i];
          geometry2.addGroup(group.start, group.count, group.materialIndex);
        }
        return geometry2;
      }
      /**
       * Serializes the geometry into JSON.
       *
       * @return {Object} A JSON object representing the serialized geometry.
       */
      toJSON() {
        const data = {
          metadata: {
            version: 4.7,
            type: "BufferGeometry",
            generator: "BufferGeometry.toJSON"
          }
        };
        data.uuid = this.uuid;
        data.type = this.type;
        if (this.name !== "") data.name = this.name;
        if (Object.keys(this.userData).length > 0) data.userData = this.userData;
        if (this.parameters !== void 0) {
          const parameters = this.parameters;
          for (const key in parameters) {
            if (parameters[key] !== void 0) data[key] = parameters[key];
          }
          return data;
        }
        data.data = { attributes: {} };
        const index = this.index;
        if (index !== null) {
          data.data.index = {
            type: index.array.constructor.name,
            array: Array.prototype.slice.call(index.array)
          };
        }
        const attributes = this.attributes;
        for (const key in attributes) {
          const attribute = attributes[key];
          data.data.attributes[key] = attribute.toJSON(data.data);
        }
        const morphAttributes = {};
        let hasMorphAttributes = false;
        for (const key in this.morphAttributes) {
          const attributeArray = this.morphAttributes[key];
          const array = [];
          for (let i = 0, il = attributeArray.length; i < il; i++) {
            const attribute = attributeArray[i];
            array.push(attribute.toJSON(data.data));
          }
          if (array.length > 0) {
            morphAttributes[key] = array;
            hasMorphAttributes = true;
          }
        }
        if (hasMorphAttributes) {
          data.data.morphAttributes = morphAttributes;
          data.data.morphTargetsRelative = this.morphTargetsRelative;
        }
        const groups = this.groups;
        if (groups.length > 0) {
          data.data.groups = JSON.parse(JSON.stringify(groups));
        }
        const boundingSphere = this.boundingSphere;
        if (boundingSphere !== null) {
          data.data.boundingSphere = boundingSphere.toJSON();
        }
        return data;
      }
      /**
       * Returns a new geometry with copied values from this instance.
       *
       * @return {BufferGeometry} A clone of this instance.
       */
      clone() {
        return new this.constructor().copy(this);
      }
      /**
       * Copies the values of the given geometry to this instance.
       *
       * @param {BufferGeometry} source - The geometry to copy.
       * @return {BufferGeometry} A reference to this instance.
       */
      copy(source) {
        this.index = null;
        this.attributes = {};
        this.morphAttributes = {};
        this.groups = [];
        this.boundingBox = null;
        this.boundingSphere = null;
        const data = {};
        this.name = source.name;
        const index = source.index;
        if (index !== null) {
          this.setIndex(index.clone());
        }
        const attributes = source.attributes;
        for (const name in attributes) {
          const attribute = attributes[name];
          this.setAttribute(name, attribute.clone(data));
        }
        const morphAttributes = source.morphAttributes;
        for (const name in morphAttributes) {
          const array = [];
          const morphAttribute = morphAttributes[name];
          for (let i = 0, l = morphAttribute.length; i < l; i++) {
            array.push(morphAttribute[i].clone(data));
          }
          this.morphAttributes[name] = array;
        }
        this.morphTargetsRelative = source.morphTargetsRelative;
        const groups = source.groups;
        for (let i = 0, l = groups.length; i < l; i++) {
          const group = groups[i];
          this.addGroup(group.start, group.count, group.materialIndex);
        }
        const boundingBox = source.boundingBox;
        if (boundingBox !== null) {
          this.boundingBox = boundingBox.clone();
        }
        const boundingSphere = source.boundingSphere;
        if (boundingSphere !== null) {
          this.boundingSphere = boundingSphere.clone();
        }
        this.drawRange.start = source.drawRange.start;
        this.drawRange.count = source.drawRange.count;
        this.userData = source.userData;
        return this;
      }
      /**
       * Frees the GPU-related resources allocated by this instance. Call this
       * method whenever this instance is no longer used in your app.
       *
       * @fires BufferGeometry#dispose
       */
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    };
    _inverseMatrix$3 = /* @__PURE__ */ new Matrix4();
    _ray$3 = /* @__PURE__ */ new Ray();
    _sphere$6 = /* @__PURE__ */ new Sphere();
    _sphereHitAt = /* @__PURE__ */ new Vector3();
    _vA$1 = /* @__PURE__ */ new Vector3();
    _vB$1 = /* @__PURE__ */ new Vector3();
    _vC$1 = /* @__PURE__ */ new Vector3();
    _tempA = /* @__PURE__ */ new Vector3();
    _morphA = /* @__PURE__ */ new Vector3();
    _intersectionPoint = /* @__PURE__ */ new Vector3();
    _intersectionPointWorld = /* @__PURE__ */ new Vector3();
    Mesh = class extends Object3D {
      /**
       * Constructs a new mesh.
       *
       * @param {BufferGeometry} [geometry] - The mesh geometry.
       * @param {Material|Array<Material>} [material] - The mesh material.
       */
      constructor(geometry = new BufferGeometry(), material = new MeshBasicMaterial()) {
        super();
        this.isMesh = true;
        this.type = "Mesh";
        this.geometry = geometry;
        this.material = material;
        this.morphTargetDictionary = void 0;
        this.morphTargetInfluences = void 0;
        this.count = 1;
        this.updateMorphTargets();
      }
      copy(source, recursive) {
        super.copy(source, recursive);
        if (source.morphTargetInfluences !== void 0) {
          this.morphTargetInfluences = source.morphTargetInfluences.slice();
        }
        if (source.morphTargetDictionary !== void 0) {
          this.morphTargetDictionary = Object.assign({}, source.morphTargetDictionary);
        }
        this.material = Array.isArray(source.material) ? source.material.slice() : source.material;
        this.geometry = source.geometry;
        return this;
      }
      /**
       * Sets the values of {@link Mesh#morphTargetDictionary} and {@link Mesh#morphTargetInfluences}
       * to make sure existing morph targets can influence this 3D object.
       */
      updateMorphTargets() {
        const geometry = this.geometry;
        const morphAttributes = geometry.morphAttributes;
        const keys = Object.keys(morphAttributes);
        if (keys.length > 0) {
          const morphAttribute = morphAttributes[keys[0]];
          if (morphAttribute !== void 0) {
            this.morphTargetInfluences = [];
            this.morphTargetDictionary = {};
            for (let m2 = 0, ml = morphAttribute.length; m2 < ml; m2++) {
              const name = morphAttribute[m2].name || String(m2);
              this.morphTargetInfluences.push(0);
              this.morphTargetDictionary[name] = m2;
            }
          }
        }
      }
      /**
       * Returns the local-space position of the vertex at the given index, taking into
       * account the current animation state of both morph targets and skinning.
       *
       * @param {number} index - The vertex index.
       * @param {Vector3} target - The target object that is used to store the method's result.
       * @return {Vector3} The vertex position in local space.
       */
      getVertexPosition(index, target) {
        const geometry = this.geometry;
        const position = geometry.attributes.position;
        const morphPosition = geometry.morphAttributes.position;
        const morphTargetsRelative = geometry.morphTargetsRelative;
        target.fromBufferAttribute(position, index);
        const morphInfluences = this.morphTargetInfluences;
        if (morphPosition && morphInfluences) {
          _morphA.set(0, 0, 0);
          for (let i = 0, il = morphPosition.length; i < il; i++) {
            const influence = morphInfluences[i];
            const morphAttribute = morphPosition[i];
            if (influence === 0) continue;
            _tempA.fromBufferAttribute(morphAttribute, index);
            if (morphTargetsRelative) {
              _morphA.addScaledVector(_tempA, influence);
            } else {
              _morphA.addScaledVector(_tempA.sub(target), influence);
            }
          }
          target.add(_morphA);
        }
        return target;
      }
      /**
       * Computes intersection points between a casted ray and this line.
       *
       * @param {Raycaster} raycaster - The raycaster.
       * @param {Array<Object>} intersects - The target array that holds the intersection points.
       */
      raycast(raycaster, intersects) {
        const geometry = this.geometry;
        const material = this.material;
        const matrixWorld = this.matrixWorld;
        if (material === void 0) return;
        if (geometry.boundingSphere === null) geometry.computeBoundingSphere();
        _sphere$6.copy(geometry.boundingSphere);
        _sphere$6.applyMatrix4(matrixWorld);
        _ray$3.copy(raycaster.ray).recast(raycaster.near);
        if (_sphere$6.containsPoint(_ray$3.origin) === false) {
          if (_ray$3.intersectSphere(_sphere$6, _sphereHitAt) === null) return;
          if (_ray$3.origin.distanceToSquared(_sphereHitAt) > (raycaster.far - raycaster.near) ** 2) return;
        }
        _inverseMatrix$3.copy(matrixWorld).invert();
        _ray$3.copy(raycaster.ray).applyMatrix4(_inverseMatrix$3);
        if (geometry.boundingBox !== null) {
          if (_ray$3.intersectsBox(geometry.boundingBox) === false) return;
        }
        this._computeIntersections(raycaster, intersects, _ray$3);
      }
      _computeIntersections(raycaster, intersects, rayLocalSpace) {
        let intersection;
        const geometry = this.geometry;
        const material = this.material;
        const index = geometry.index;
        const position = geometry.attributes.position;
        const uv = geometry.attributes.uv;
        const uv1 = geometry.attributes.uv1;
        const normal = geometry.attributes.normal;
        const groups = geometry.groups;
        const drawRange = geometry.drawRange;
        if (index !== null) {
          if (Array.isArray(material)) {
            for (let i = 0, il = groups.length; i < il; i++) {
              const group = groups[i];
              const groupMaterial = material[group.materialIndex];
              const start = Math.max(group.start, drawRange.start);
              const end = Math.min(index.count, Math.min(group.start + group.count, drawRange.start + drawRange.count));
              for (let j = start, jl = end; j < jl; j += 3) {
                const a = index.getX(j);
                const b = index.getX(j + 1);
                const c = index.getX(j + 2);
                intersection = checkGeometryIntersection(this, groupMaterial, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
                if (intersection) {
                  intersection.faceIndex = Math.floor(j / 3);
                  intersection.face.materialIndex = group.materialIndex;
                  intersects.push(intersection);
                }
              }
            }
          } else {
            const start = Math.max(0, drawRange.start);
            const end = Math.min(index.count, drawRange.start + drawRange.count);
            for (let i = start, il = end; i < il; i += 3) {
              const a = index.getX(i);
              const b = index.getX(i + 1);
              const c = index.getX(i + 2);
              intersection = checkGeometryIntersection(this, material, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
              if (intersection) {
                intersection.faceIndex = Math.floor(i / 3);
                intersects.push(intersection);
              }
            }
          }
        } else if (position !== void 0) {
          if (Array.isArray(material)) {
            for (let i = 0, il = groups.length; i < il; i++) {
              const group = groups[i];
              const groupMaterial = material[group.materialIndex];
              const start = Math.max(group.start, drawRange.start);
              const end = Math.min(position.count, Math.min(group.start + group.count, drawRange.start + drawRange.count));
              for (let j = start, jl = end; j < jl; j += 3) {
                const a = j;
                const b = j + 1;
                const c = j + 2;
                intersection = checkGeometryIntersection(this, groupMaterial, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
                if (intersection) {
                  intersection.faceIndex = Math.floor(j / 3);
                  intersection.face.materialIndex = group.materialIndex;
                  intersects.push(intersection);
                }
              }
            }
          } else {
            const start = Math.max(0, drawRange.start);
            const end = Math.min(position.count, drawRange.start + drawRange.count);
            for (let i = start, il = end; i < il; i += 3) {
              const a = i;
              const b = i + 1;
              const c = i + 2;
              intersection = checkGeometryIntersection(this, material, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
              if (intersection) {
                intersection.faceIndex = Math.floor(i / 3);
                intersects.push(intersection);
              }
            }
          }
        }
      }
    };
    Group = class extends Object3D {
      constructor() {
        super();
        this.isGroup = true;
        this.type = "Group";
      }
    };
    DataTexture = class extends Texture {
      /**
       * Constructs a new data texture.
       *
       * @param {?TypedArray} [data=null] - The buffer data.
       * @param {number} [width=1] - The width of the texture.
       * @param {number} [height=1] - The height of the texture.
       * @param {number} [format=RGBAFormat] - The texture format.
       * @param {number} [type=UnsignedByteType] - The texture type.
       * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
       * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
       * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
       * @param {number} [magFilter=NearestFilter] - The mag filter value.
       * @param {number} [minFilter=NearestFilter] - The min filter value.
       * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
       * @param {string} [colorSpace=NoColorSpace] - The color space.
       */
      constructor(data = null, width = 1, height2 = 1, format, type, mapping, wrapS, wrapT, magFilter = NearestFilter, minFilter = NearestFilter, anisotropy, colorSpace) {
        super(null, mapping, wrapS, wrapT, magFilter, minFilter, format, type, anisotropy, colorSpace);
        this.isDataTexture = true;
        this.image = { data, width, height: height2 };
        this.generateMipmaps = false;
        this.flipY = false;
        this.unpackAlignment = 1;
      }
    };
    InstancedBufferAttribute = class extends BufferAttribute {
      /**
       * Constructs a new instanced buffer attribute.
       *
       * @param {TypedArray} array - The array holding the attribute data.
       * @param {number} itemSize - The item size.
       * @param {boolean} [normalized=false] - Whether the data are normalized or not.
       * @param {number} [meshPerAttribute=1] - How often a value of this buffer attribute should be repeated.
       */
      constructor(array, itemSize, normalized, meshPerAttribute = 1) {
        super(array, itemSize, normalized);
        this.isInstancedBufferAttribute = true;
        this.meshPerAttribute = meshPerAttribute;
      }
      copy(source) {
        super.copy(source);
        this.meshPerAttribute = source.meshPerAttribute;
        return this;
      }
      toJSON() {
        const data = super.toJSON();
        data.meshPerAttribute = this.meshPerAttribute;
        data.isInstancedBufferAttribute = true;
        return data;
      }
    };
    _instanceLocalMatrix = /* @__PURE__ */ new Matrix4();
    _instanceWorldMatrix = /* @__PURE__ */ new Matrix4();
    _instanceIntersects = [];
    _box3 = /* @__PURE__ */ new Box3();
    _identity = /* @__PURE__ */ new Matrix4();
    _mesh$1 = /* @__PURE__ */ new Mesh();
    _sphere$4 = /* @__PURE__ */ new Sphere();
    InstancedMesh = class extends Mesh {
      /**
       * Constructs a new instanced mesh.
       *
       * @param {BufferGeometry} [geometry] - The mesh geometry.
       * @param {Material|Array<Material>} [material] - The mesh material.
       * @param {number} count - The number of instances.
       */
      constructor(geometry, material, count) {
        super(geometry, material);
        this.isInstancedMesh = true;
        this.instanceMatrix = new InstancedBufferAttribute(new Float32Array(count * 16), 16);
        this.instanceColor = null;
        this.morphTexture = null;
        this.count = count;
        this.boundingBox = null;
        this.boundingSphere = null;
        for (let i = 0; i < count; i++) {
          this.setMatrixAt(i, _identity);
        }
      }
      /**
       * Computes the bounding box of the instanced mesh, and updates {@link InstancedMesh#boundingBox}.
       * The bounding box is not automatically computed by the engine; this method must be called by your app.
       * You may need to recompute the bounding box if an instance is transformed via {@link InstancedMesh#setMatrixAt}.
       */
      computeBoundingBox() {
        const geometry = this.geometry;
        const count = this.count;
        if (this.boundingBox === null) {
          this.boundingBox = new Box3();
        }
        if (geometry.boundingBox === null) {
          geometry.computeBoundingBox();
        }
        this.boundingBox.makeEmpty();
        for (let i = 0; i < count; i++) {
          this.getMatrixAt(i, _instanceLocalMatrix);
          _box3.copy(geometry.boundingBox).applyMatrix4(_instanceLocalMatrix);
          this.boundingBox.union(_box3);
        }
      }
      /**
       * Computes the bounding sphere of the instanced mesh, and updates {@link InstancedMesh#boundingSphere}
       * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
       * You may need to recompute the bounding sphere if an instance is transformed via {@link InstancedMesh#setMatrixAt}.
       */
      computeBoundingSphere() {
        const geometry = this.geometry;
        const count = this.count;
        if (this.boundingSphere === null) {
          this.boundingSphere = new Sphere();
        }
        if (geometry.boundingSphere === null) {
          geometry.computeBoundingSphere();
        }
        this.boundingSphere.makeEmpty();
        for (let i = 0; i < count; i++) {
          this.getMatrixAt(i, _instanceLocalMatrix);
          _sphere$4.copy(geometry.boundingSphere).applyMatrix4(_instanceLocalMatrix);
          this.boundingSphere.union(_sphere$4);
        }
      }
      copy(source, recursive) {
        super.copy(source, recursive);
        this.instanceMatrix.copy(source.instanceMatrix);
        if (source.morphTexture !== null) this.morphTexture = source.morphTexture.clone();
        if (source.instanceColor !== null) this.instanceColor = source.instanceColor.clone();
        this.count = source.count;
        if (source.boundingBox !== null) this.boundingBox = source.boundingBox.clone();
        if (source.boundingSphere !== null) this.boundingSphere = source.boundingSphere.clone();
        return this;
      }
      /**
       * Gets the color of the defined instance.
       *
       * @param {number} index - The instance index.
       * @param {Color} color - The target object that is used to store the method's result.
       */
      getColorAt(index, color2) {
        color2.fromArray(this.instanceColor.array, index * 3);
      }
      /**
       * Gets the local transformation matrix of the defined instance.
       *
       * @param {number} index - The instance index.
       * @param {Matrix4} matrix - The target object that is used to store the method's result.
       */
      getMatrixAt(index, matrix) {
        matrix.fromArray(this.instanceMatrix.array, index * 16);
      }
      /**
       * Gets the morph target weights of the defined instance.
       *
       * @param {number} index - The instance index.
       * @param {Mesh} object - The target object that is used to store the method's result.
       */
      getMorphAt(index, object) {
        const objectInfluences = object.morphTargetInfluences;
        const array = this.morphTexture.source.data.data;
        const len = objectInfluences.length + 1;
        const dataIndex = index * len + 1;
        for (let i = 0; i < objectInfluences.length; i++) {
          objectInfluences[i] = array[dataIndex + i];
        }
      }
      raycast(raycaster, intersects) {
        const matrixWorld = this.matrixWorld;
        const raycastTimes = this.count;
        _mesh$1.geometry = this.geometry;
        _mesh$1.material = this.material;
        if (_mesh$1.material === void 0) return;
        if (this.boundingSphere === null) this.computeBoundingSphere();
        _sphere$4.copy(this.boundingSphere);
        _sphere$4.applyMatrix4(matrixWorld);
        if (raycaster.ray.intersectsSphere(_sphere$4) === false) return;
        for (let instanceId = 0; instanceId < raycastTimes; instanceId++) {
          this.getMatrixAt(instanceId, _instanceLocalMatrix);
          _instanceWorldMatrix.multiplyMatrices(matrixWorld, _instanceLocalMatrix);
          _mesh$1.matrixWorld = _instanceWorldMatrix;
          _mesh$1.raycast(raycaster, _instanceIntersects);
          for (let i = 0, l = _instanceIntersects.length; i < l; i++) {
            const intersect = _instanceIntersects[i];
            intersect.instanceId = instanceId;
            intersect.object = this;
            intersects.push(intersect);
          }
          _instanceIntersects.length = 0;
        }
      }
      /**
       * Sets the given color to the defined instance. Make sure you set the `needsUpdate` flag of
       * {@link InstancedMesh#instanceColor} to `true` after updating all the colors.
       *
       * @param {number} index - The instance index.
       * @param {Color} color - The instance color.
       */
      setColorAt(index, color2) {
        if (this.instanceColor === null) {
          this.instanceColor = new InstancedBufferAttribute(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3);
        }
        color2.toArray(this.instanceColor.array, index * 3);
      }
      /**
       * Sets the given local transformation matrix to the defined instance. Make sure you set the `needsUpdate` flag of
       * {@link InstancedMesh#instanceMatrix} to `true` after updating all the colors.
       *
       * @param {number} index - The instance index.
       * @param {Matrix4} matrix - The local transformation.
       */
      setMatrixAt(index, matrix) {
        matrix.toArray(this.instanceMatrix.array, index * 16);
      }
      /**
       * Sets the morph target weights to the defined instance. Make sure you set the `needsUpdate` flag of
       * {@link InstancedMesh#morphTexture} to `true` after updating all the influences.
       *
       * @param {number} index - The instance index.
       * @param {Mesh} object -  A mesh which `morphTargetInfluences` property containing the morph target weights
       * of a single instance.
       */
      setMorphAt(index, object) {
        const objectInfluences = object.morphTargetInfluences;
        const len = objectInfluences.length + 1;
        if (this.morphTexture === null) {
          this.morphTexture = new DataTexture(new Float32Array(len * this.count), len, this.count, RedFormat, FloatType);
        }
        const array = this.morphTexture.source.data.data;
        let morphInfluencesSum = 0;
        for (let i = 0; i < objectInfluences.length; i++) {
          morphInfluencesSum += objectInfluences[i];
        }
        const morphBaseInfluence = this.geometry.morphTargetsRelative ? 1 : 1 - morphInfluencesSum;
        const dataIndex = len * index;
        array[dataIndex] = morphBaseInfluence;
        array.set(objectInfluences, dataIndex + 1);
      }
      updateMorphTargets() {
      }
      /**
       * Frees the GPU-related resources allocated by this instance. Call this
       * method whenever this instance is no longer used in your app.
       */
      dispose() {
        this.dispatchEvent({ type: "dispose" });
        if (this.morphTexture !== null) {
          this.morphTexture.dispose();
          this.morphTexture = null;
        }
      }
    };
    MeshLambertMaterial = class extends Material {
      /**
       * Constructs a new mesh lambert material.
       *
       * @param {Object} [parameters] - An object with one or more properties
       * defining the material's appearance. Any property of the material
       * (including any property from inherited materials) can be passed
       * in here. Color values can be passed any type of value accepted
       * by {@link Color#set}.
       */
      constructor(parameters) {
        super();
        this.isMeshLambertMaterial = true;
        this.type = "MeshLambertMaterial";
        this.color = new Color(16777215);
        this.map = null;
        this.lightMap = null;
        this.lightMapIntensity = 1;
        this.aoMap = null;
        this.aoMapIntensity = 1;
        this.emissive = new Color(0);
        this.emissiveIntensity = 1;
        this.emissiveMap = null;
        this.bumpMap = null;
        this.bumpScale = 1;
        this.normalMap = null;
        this.normalMapType = TangentSpaceNormalMap;
        this.normalScale = new Vector2(1, 1);
        this.displacementMap = null;
        this.displacementScale = 1;
        this.displacementBias = 0;
        this.specularMap = null;
        this.alphaMap = null;
        this.envMap = null;
        this.envMapRotation = new Euler();
        this.combine = MultiplyOperation;
        this.reflectivity = 1;
        this.refractionRatio = 0.98;
        this.wireframe = false;
        this.wireframeLinewidth = 1;
        this.wireframeLinecap = "round";
        this.wireframeLinejoin = "round";
        this.flatShading = false;
        this.fog = true;
        this.setValues(parameters);
      }
      copy(source) {
        super.copy(source);
        this.color.copy(source.color);
        this.map = source.map;
        this.lightMap = source.lightMap;
        this.lightMapIntensity = source.lightMapIntensity;
        this.aoMap = source.aoMap;
        this.aoMapIntensity = source.aoMapIntensity;
        this.emissive.copy(source.emissive);
        this.emissiveMap = source.emissiveMap;
        this.emissiveIntensity = source.emissiveIntensity;
        this.bumpMap = source.bumpMap;
        this.bumpScale = source.bumpScale;
        this.normalMap = source.normalMap;
        this.normalMapType = source.normalMapType;
        this.normalScale.copy(source.normalScale);
        this.displacementMap = source.displacementMap;
        this.displacementScale = source.displacementScale;
        this.displacementBias = source.displacementBias;
        this.specularMap = source.specularMap;
        this.alphaMap = source.alphaMap;
        this.envMap = source.envMap;
        this.envMapRotation.copy(source.envMapRotation);
        this.combine = source.combine;
        this.reflectivity = source.reflectivity;
        this.refractionRatio = source.refractionRatio;
        this.wireframe = source.wireframe;
        this.wireframeLinewidth = source.wireframeLinewidth;
        this.wireframeLinecap = source.wireframeLinecap;
        this.wireframeLinejoin = source.wireframeLinejoin;
        this.flatShading = source.flatShading;
        this.fog = source.fog;
        return this;
      }
    };
    Interpolant = class {
      /**
       * Constructs a new interpolant.
       *
       * @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
       * @param {TypedArray} sampleValues - The sample values.
       * @param {number} sampleSize - The sample size
       * @param {TypedArray} [resultBuffer] - The result buffer.
       */
      constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
        this.parameterPositions = parameterPositions;
        this._cachedIndex = 0;
        this.resultBuffer = resultBuffer !== void 0 ? resultBuffer : new sampleValues.constructor(sampleSize);
        this.sampleValues = sampleValues;
        this.valueSize = sampleSize;
        this.settings = null;
        this.DefaultSettings_ = {};
      }
      /**
       * Evaluate the interpolant at position `t`.
       *
       * @param {number} t - The interpolation factor.
       * @return {TypedArray} The result buffer.
       */
      evaluate(t) {
        const pp = this.parameterPositions;
        let i1 = this._cachedIndex, t1 = pp[i1], t0 = pp[i1 - 1];
        validate_interval: {
          seek: {
            let right;
            linear_scan: {
              forward_scan: if (!(t < t1)) {
                for (let giveUpAt = i1 + 2; ; ) {
                  if (t1 === void 0) {
                    if (t < t0) break forward_scan;
                    i1 = pp.length;
                    this._cachedIndex = i1;
                    return this.copySampleValue_(i1 - 1);
                  }
                  if (i1 === giveUpAt) break;
                  t0 = t1;
                  t1 = pp[++i1];
                  if (t < t1) {
                    break seek;
                  }
                }
                right = pp.length;
                break linear_scan;
              }
              if (!(t >= t0)) {
                const t1global = pp[1];
                if (t < t1global) {
                  i1 = 2;
                  t0 = t1global;
                }
                for (let giveUpAt = i1 - 2; ; ) {
                  if (t0 === void 0) {
                    this._cachedIndex = 0;
                    return this.copySampleValue_(0);
                  }
                  if (i1 === giveUpAt) break;
                  t1 = t0;
                  t0 = pp[--i1 - 1];
                  if (t >= t0) {
                    break seek;
                  }
                }
                right = i1;
                i1 = 0;
                break linear_scan;
              }
              break validate_interval;
            }
            while (i1 < right) {
              const mid = i1 + right >>> 1;
              if (t < pp[mid]) {
                right = mid;
              } else {
                i1 = mid + 1;
              }
            }
            t1 = pp[i1];
            t0 = pp[i1 - 1];
            if (t0 === void 0) {
              this._cachedIndex = 0;
              return this.copySampleValue_(0);
            }
            if (t1 === void 0) {
              i1 = pp.length;
              this._cachedIndex = i1;
              return this.copySampleValue_(i1 - 1);
            }
          }
          this._cachedIndex = i1;
          this.intervalChanged_(i1, t0, t1);
        }
        return this.interpolate_(i1, t0, t, t1);
      }
      /**
       * Returns the interpolation settings.
       *
       * @return {Object} The interpolation settings.
       */
      getSettings_() {
        return this.settings || this.DefaultSettings_;
      }
      /**
       * Copies a sample value to the result buffer.
       *
       * @param {number} index - An index into the sample value buffer.
       * @return {TypedArray} The result buffer.
       */
      copySampleValue_(index) {
        const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, offset = index * stride;
        for (let i = 0; i !== stride; ++i) {
          result[i] = values[offset + i];
        }
        return result;
      }
      /**
       * Copies a sample value to the result buffer.
       *
       * @abstract
       * @param {number} i1 - An index into the sample value buffer.
       * @param {number} t0 - The previous interpolation factor.
       * @param {number} t - The current interpolation factor.
       * @param {number} t1 - The next interpolation factor.
       * @return {TypedArray} The result buffer.
       */
      interpolate_() {
        throw new Error("call to abstract method");
      }
      /**
       * Optional method that is executed when the interval has changed.
       *
       * @param {number} i1 - An index into the sample value buffer.
       * @param {number} t0 - The previous interpolation factor.
       * @param {number} t - The current interpolation factor.
       */
      intervalChanged_() {
      }
    };
    CubicInterpolant = class extends Interpolant {
      /**
       * Constructs a new cubic interpolant.
       *
       * @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
       * @param {TypedArray} sampleValues - The sample values.
       * @param {number} sampleSize - The sample size
       * @param {TypedArray} [resultBuffer] - The result buffer.
       */
      constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
        super(parameterPositions, sampleValues, sampleSize, resultBuffer);
        this._weightPrev = -0;
        this._offsetPrev = -0;
        this._weightNext = -0;
        this._offsetNext = -0;
        this.DefaultSettings_ = {
          endingStart: ZeroCurvatureEnding,
          endingEnd: ZeroCurvatureEnding
        };
      }
      intervalChanged_(i1, t0, t1) {
        const pp = this.parameterPositions;
        let iPrev = i1 - 2, iNext = i1 + 1, tPrev = pp[iPrev], tNext = pp[iNext];
        if (tPrev === void 0) {
          switch (this.getSettings_().endingStart) {
            case ZeroSlopeEnding:
              iPrev = i1;
              tPrev = 2 * t0 - t1;
              break;
            case WrapAroundEnding:
              iPrev = pp.length - 2;
              tPrev = t0 + pp[iPrev] - pp[iPrev + 1];
              break;
            default:
              iPrev = i1;
              tPrev = t1;
          }
        }
        if (tNext === void 0) {
          switch (this.getSettings_().endingEnd) {
            case ZeroSlopeEnding:
              iNext = i1;
              tNext = 2 * t1 - t0;
              break;
            case WrapAroundEnding:
              iNext = 1;
              tNext = t1 + pp[1] - pp[0];
              break;
            default:
              iNext = i1 - 1;
              tNext = t0;
          }
        }
        const halfDt = (t1 - t0) * 0.5, stride = this.valueSize;
        this._weightPrev = halfDt / (t0 - tPrev);
        this._weightNext = halfDt / (tNext - t1);
        this._offsetPrev = iPrev * stride;
        this._offsetNext = iNext * stride;
      }
      interpolate_(i1, t0, t, t1) {
        const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, o1 = i1 * stride, o0 = o1 - stride, oP = this._offsetPrev, oN = this._offsetNext, wP = this._weightPrev, wN = this._weightNext, p = (t - t0) / (t1 - t0), pp = p * p, ppp = pp * p;
        const sP = -wP * ppp + 2 * wP * pp - wP * p;
        const s0 = (1 + wP) * ppp + (-1.5 - 2 * wP) * pp + (-0.5 + wP) * p + 1;
        const s1 = (-1 - wN) * ppp + (1.5 + wN) * pp + 0.5 * p;
        const sN = wN * ppp - wN * pp;
        for (let i = 0; i !== stride; ++i) {
          result[i] = sP * values[oP + i] + s0 * values[o0 + i] + s1 * values[o1 + i] + sN * values[oN + i];
        }
        return result;
      }
    };
    LinearInterpolant = class extends Interpolant {
      /**
       * Constructs a new linear interpolant.
       *
       * @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
       * @param {TypedArray} sampleValues - The sample values.
       * @param {number} sampleSize - The sample size
       * @param {TypedArray} [resultBuffer] - The result buffer.
       */
      constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
        super(parameterPositions, sampleValues, sampleSize, resultBuffer);
      }
      interpolate_(i1, t0, t, t1) {
        const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, offset1 = i1 * stride, offset0 = offset1 - stride, weight1 = (t - t0) / (t1 - t0), weight0 = 1 - weight1;
        for (let i = 0; i !== stride; ++i) {
          result[i] = values[offset0 + i] * weight0 + values[offset1 + i] * weight1;
        }
        return result;
      }
    };
    DiscreteInterpolant = class extends Interpolant {
      /**
       * Constructs a new discrete interpolant.
       *
       * @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
       * @param {TypedArray} sampleValues - The sample values.
       * @param {number} sampleSize - The sample size
       * @param {TypedArray} [resultBuffer] - The result buffer.
       */
      constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
        super(parameterPositions, sampleValues, sampleSize, resultBuffer);
      }
      interpolate_(i1) {
        return this.copySampleValue_(i1 - 1);
      }
    };
    KeyframeTrack = class {
      /**
       * Constructs a new keyframe track.
       *
       * @param {string} name - The keyframe track's name.
       * @param {Array<number>} times - A list of keyframe times.
       * @param {Array<number|string|boolean>} values - A list of keyframe values.
       * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
       */
      constructor(name, times, values, interpolation) {
        if (name === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
        if (times === void 0 || times.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + name);
        this.name = name;
        this.times = convertArray(times, this.TimeBufferType);
        this.values = convertArray(values, this.ValueBufferType);
        this.setInterpolation(interpolation || this.DefaultInterpolation);
      }
      /**
       * Converts the keyframe track to JSON.
       *
       * @static
       * @param {KeyframeTrack} track - The keyframe track to serialize.
       * @return {Object} The serialized keyframe track as JSON.
       */
      static toJSON(track) {
        const trackType = track.constructor;
        let json;
        if (trackType.toJSON !== this.toJSON) {
          json = trackType.toJSON(track);
        } else {
          json = {
            "name": track.name,
            "times": convertArray(track.times, Array),
            "values": convertArray(track.values, Array)
          };
          const interpolation = track.getInterpolation();
          if (interpolation !== track.DefaultInterpolation) {
            json.interpolation = interpolation;
          }
        }
        json.type = track.ValueTypeName;
        return json;
      }
      /**
       * Factory method for creating a new discrete interpolant.
       *
       * @static
       * @param {TypedArray} [result] - The result buffer.
       * @return {DiscreteInterpolant} The new interpolant.
       */
      InterpolantFactoryMethodDiscrete(result) {
        return new DiscreteInterpolant(this.times, this.values, this.getValueSize(), result);
      }
      /**
       * Factory method for creating a new linear interpolant.
       *
       * @static
       * @param {TypedArray} [result] - The result buffer.
       * @return {LinearInterpolant} The new interpolant.
       */
      InterpolantFactoryMethodLinear(result) {
        return new LinearInterpolant(this.times, this.values, this.getValueSize(), result);
      }
      /**
       * Factory method for creating a new smooth interpolant.
       *
       * @static
       * @param {TypedArray} [result] - The result buffer.
       * @return {CubicInterpolant} The new interpolant.
       */
      InterpolantFactoryMethodSmooth(result) {
        return new CubicInterpolant(this.times, this.values, this.getValueSize(), result);
      }
      /**
       * Defines the interpolation factor method for this keyframe track.
       *
       * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} interpolation - The interpolation type.
       * @return {KeyframeTrack} A reference to this keyframe track.
       */
      setInterpolation(interpolation) {
        let factoryMethod;
        switch (interpolation) {
          case InterpolateDiscrete:
            factoryMethod = this.InterpolantFactoryMethodDiscrete;
            break;
          case InterpolateLinear:
            factoryMethod = this.InterpolantFactoryMethodLinear;
            break;
          case InterpolateSmooth:
            factoryMethod = this.InterpolantFactoryMethodSmooth;
            break;
        }
        if (factoryMethod === void 0) {
          const message = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
          if (this.createInterpolant === void 0) {
            if (interpolation !== this.DefaultInterpolation) {
              this.setInterpolation(this.DefaultInterpolation);
            } else {
              throw new Error(message);
            }
          }
          console.warn("THREE.KeyframeTrack:", message);
          return this;
        }
        this.createInterpolant = factoryMethod;
        return this;
      }
      /**
       * Returns the current interpolation type.
       *
       * @return {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} The interpolation type.
       */
      getInterpolation() {
        switch (this.createInterpolant) {
          case this.InterpolantFactoryMethodDiscrete:
            return InterpolateDiscrete;
          case this.InterpolantFactoryMethodLinear:
            return InterpolateLinear;
          case this.InterpolantFactoryMethodSmooth:
            return InterpolateSmooth;
        }
      }
      /**
       * Returns the value size.
       *
       * @return {number} The value size.
       */
      getValueSize() {
        return this.values.length / this.times.length;
      }
      /**
       * Moves all keyframes either forward or backward in time.
       *
       * @param {number} timeOffset - The offset to move the time values.
       * @return {KeyframeTrack} A reference to this keyframe track.
       */
      shift(timeOffset) {
        if (timeOffset !== 0) {
          const times = this.times;
          for (let i = 0, n = times.length; i !== n; ++i) {
            times[i] += timeOffset;
          }
        }
        return this;
      }
      /**
       * Scale all keyframe times by a factor (useful for frame - seconds conversions).
       *
       * @param {number} timeScale - The time scale.
       * @return {KeyframeTrack} A reference to this keyframe track.
       */
      scale(timeScale) {
        if (timeScale !== 1) {
          const times = this.times;
          for (let i = 0, n = times.length; i !== n; ++i) {
            times[i] *= timeScale;
          }
        }
        return this;
      }
      /**
       * Removes keyframes before and after animation without changing any values within the defined time range.
       *
       * Note: The method does not shift around keys to the start of the track time, because for interpolated
       * keys this will change their values
       *
       * @param {number} startTime - The start time.
       * @param {number} endTime - The end time.
       * @return {KeyframeTrack} A reference to this keyframe track.
       */
      trim(startTime, endTime) {
        const times = this.times, nKeys = times.length;
        let from = 0, to = nKeys - 1;
        while (from !== nKeys && times[from] < startTime) {
          ++from;
        }
        while (to !== -1 && times[to] > endTime) {
          --to;
        }
        ++to;
        if (from !== 0 || to !== nKeys) {
          if (from >= to) {
            to = Math.max(to, 1);
            from = to - 1;
          }
          const stride = this.getValueSize();
          this.times = times.slice(from, to);
          this.values = this.values.slice(from * stride, to * stride);
        }
        return this;
      }
      /**
       * Performs minimal validation on the keyframe track. Returns `true` if the values
       * are valid.
       *
       * @return {boolean} Whether the keyframes are valid or not.
       */
      validate() {
        let valid = true;
        const valueSize = this.getValueSize();
        if (valueSize - Math.floor(valueSize) !== 0) {
          console.error("THREE.KeyframeTrack: Invalid value size in track.", this);
          valid = false;
        }
        const times = this.times, values = this.values, nKeys = times.length;
        if (nKeys === 0) {
          console.error("THREE.KeyframeTrack: Track is empty.", this);
          valid = false;
        }
        let prevTime = null;
        for (let i = 0; i !== nKeys; i++) {
          const currTime = times[i];
          if (typeof currTime === "number" && isNaN(currTime)) {
            console.error("THREE.KeyframeTrack: Time is not a valid number.", this, i, currTime);
            valid = false;
            break;
          }
          if (prevTime !== null && prevTime > currTime) {
            console.error("THREE.KeyframeTrack: Out of order keys.", this, i, currTime, prevTime);
            valid = false;
            break;
          }
          prevTime = currTime;
        }
        if (values !== void 0) {
          if (isTypedArray(values)) {
            for (let i = 0, n = values.length; i !== n; ++i) {
              const value = values[i];
              if (isNaN(value)) {
                console.error("THREE.KeyframeTrack: Value is not a valid number.", this, i, value);
                valid = false;
                break;
              }
            }
          }
        }
        return valid;
      }
      /**
       * Optimizes this keyframe track by removing equivalent sequential keys (which are
       * common in morph target sequences).
       *
       * @return {AnimationClip} A reference to this animation clip.
       */
      optimize() {
        const times = this.times.slice(), values = this.values.slice(), stride = this.getValueSize(), smoothInterpolation = this.getInterpolation() === InterpolateSmooth, lastIndex = times.length - 1;
        let writeIndex = 1;
        for (let i = 1; i < lastIndex; ++i) {
          let keep = false;
          const time = times[i];
          const timeNext = times[i + 1];
          if (time !== timeNext && (i !== 1 || time !== times[0])) {
            if (!smoothInterpolation) {
              const offset = i * stride, offsetP = offset - stride, offsetN = offset + stride;
              for (let j = 0; j !== stride; ++j) {
                const value = values[offset + j];
                if (value !== values[offsetP + j] || value !== values[offsetN + j]) {
                  keep = true;
                  break;
                }
              }
            } else {
              keep = true;
            }
          }
          if (keep) {
            if (i !== writeIndex) {
              times[writeIndex] = times[i];
              const readOffset = i * stride, writeOffset = writeIndex * stride;
              for (let j = 0; j !== stride; ++j) {
                values[writeOffset + j] = values[readOffset + j];
              }
            }
            ++writeIndex;
          }
        }
        if (lastIndex > 0) {
          times[writeIndex] = times[lastIndex];
          for (let readOffset = lastIndex * stride, writeOffset = writeIndex * stride, j = 0; j !== stride; ++j) {
            values[writeOffset + j] = values[readOffset + j];
          }
          ++writeIndex;
        }
        if (writeIndex !== times.length) {
          this.times = times.slice(0, writeIndex);
          this.values = values.slice(0, writeIndex * stride);
        } else {
          this.times = times;
          this.values = values;
        }
        return this;
      }
      /**
       * Returns a new keyframe track with copied values from this instance.
       *
       * @return {KeyframeTrack} A clone of this instance.
       */
      clone() {
        const times = this.times.slice();
        const values = this.values.slice();
        const TypedKeyframeTrack = this.constructor;
        const track = new TypedKeyframeTrack(this.name, times, values);
        track.createInterpolant = this.createInterpolant;
        return track;
      }
    };
    KeyframeTrack.prototype.ValueTypeName = "";
    KeyframeTrack.prototype.TimeBufferType = Float32Array;
    KeyframeTrack.prototype.ValueBufferType = Float32Array;
    KeyframeTrack.prototype.DefaultInterpolation = InterpolateLinear;
    BooleanKeyframeTrack = class extends KeyframeTrack {
      /**
       * Constructs a new boolean keyframe track.
       *
       * This keyframe track type has no `interpolation` parameter because the
       * interpolation is always discrete.
       *
       * @param {string} name - The keyframe track's name.
       * @param {Array<number>} times - A list of keyframe times.
       * @param {Array<boolean>} values - A list of keyframe values.
       */
      constructor(name, times, values) {
        super(name, times, values);
      }
    };
    BooleanKeyframeTrack.prototype.ValueTypeName = "bool";
    BooleanKeyframeTrack.prototype.ValueBufferType = Array;
    BooleanKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
    BooleanKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
    BooleanKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
    ColorKeyframeTrack = class extends KeyframeTrack {
      /**
       * Constructs a new color keyframe track.
       *
       * @param {string} name - The keyframe track's name.
       * @param {Array<number>} times - A list of keyframe times.
       * @param {Array<number>} values - A list of keyframe values.
       * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
       */
      constructor(name, times, values, interpolation) {
        super(name, times, values, interpolation);
      }
    };
    ColorKeyframeTrack.prototype.ValueTypeName = "color";
    NumberKeyframeTrack = class extends KeyframeTrack {
      /**
       * Constructs a new number keyframe track.
       *
       * @param {string} name - The keyframe track's name.
       * @param {Array<number>} times - A list of keyframe times.
       * @param {Array<number>} values - A list of keyframe values.
       * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
       */
      constructor(name, times, values, interpolation) {
        super(name, times, values, interpolation);
      }
    };
    NumberKeyframeTrack.prototype.ValueTypeName = "number";
    QuaternionLinearInterpolant = class extends Interpolant {
      /**
       * Constructs a new SLERP interpolant.
       *
       * @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
       * @param {TypedArray} sampleValues - The sample values.
       * @param {number} sampleSize - The sample size
       * @param {TypedArray} [resultBuffer] - The result buffer.
       */
      constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
        super(parameterPositions, sampleValues, sampleSize, resultBuffer);
      }
      interpolate_(i1, t0, t, t1) {
        const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, alpha = (t - t0) / (t1 - t0);
        let offset = i1 * stride;
        for (let end = offset + stride; offset !== end; offset += 4) {
          Quaternion.slerpFlat(result, 0, values, offset - stride, values, offset, alpha);
        }
        return result;
      }
    };
    QuaternionKeyframeTrack = class extends KeyframeTrack {
      /**
       * Constructs a new Quaternion keyframe track.
       *
       * @param {string} name - The keyframe track's name.
       * @param {Array<number>} times - A list of keyframe times.
       * @param {Array<number>} values - A list of keyframe values.
       * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
       */
      constructor(name, times, values, interpolation) {
        super(name, times, values, interpolation);
      }
      /**
       * Overwritten so the method returns Quaternion based interpolant.
       *
       * @static
       * @param {TypedArray} [result] - The result buffer.
       * @return {QuaternionLinearInterpolant} The new interpolant.
       */
      InterpolantFactoryMethodLinear(result) {
        return new QuaternionLinearInterpolant(this.times, this.values, this.getValueSize(), result);
      }
    };
    QuaternionKeyframeTrack.prototype.ValueTypeName = "quaternion";
    QuaternionKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
    StringKeyframeTrack = class extends KeyframeTrack {
      /**
       * Constructs a new string keyframe track.
       *
       * This keyframe track type has no `interpolation` parameter because the
       * interpolation is always discrete.
       *
       * @param {string} name - The keyframe track's name.
       * @param {Array<number>} times - A list of keyframe times.
       * @param {Array<string>} values - A list of keyframe values.
       */
      constructor(name, times, values) {
        super(name, times, values);
      }
    };
    StringKeyframeTrack.prototype.ValueTypeName = "string";
    StringKeyframeTrack.prototype.ValueBufferType = Array;
    StringKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
    StringKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
    StringKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
    VectorKeyframeTrack = class extends KeyframeTrack {
      /**
       * Constructs a new vector keyframe track.
       *
       * @param {string} name - The keyframe track's name.
       * @param {Array<number>} times - A list of keyframe times.
       * @param {Array<number>} values - A list of keyframe values.
       * @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
       */
      constructor(name, times, values, interpolation) {
        super(name, times, values, interpolation);
      }
    };
    VectorKeyframeTrack.prototype.ValueTypeName = "vector";
    LoadingManager = class {
      /**
       * Constructs a new loading manager.
       *
       * @param {Function} [onLoad] - Executes when all items have been loaded.
       * @param {Function} [onProgress] - Executes when single items have been loaded.
       * @param {Function} [onError] - Executes when an error occurs.
       */
      constructor(onLoad, onProgress, onError) {
        const scope = this;
        let isLoading = false;
        let itemsLoaded = 0;
        let itemsTotal = 0;
        let urlModifier = void 0;
        const handlers = [];
        this.onStart = void 0;
        this.onLoad = onLoad;
        this.onProgress = onProgress;
        this.onError = onError;
        this.abortController = new AbortController();
        this.itemStart = function(url) {
          itemsTotal++;
          if (isLoading === false) {
            if (scope.onStart !== void 0) {
              scope.onStart(url, itemsLoaded, itemsTotal);
            }
          }
          isLoading = true;
        };
        this.itemEnd = function(url) {
          itemsLoaded++;
          if (scope.onProgress !== void 0) {
            scope.onProgress(url, itemsLoaded, itemsTotal);
          }
          if (itemsLoaded === itemsTotal) {
            isLoading = false;
            if (scope.onLoad !== void 0) {
              scope.onLoad();
            }
          }
        };
        this.itemError = function(url) {
          if (scope.onError !== void 0) {
            scope.onError(url);
          }
        };
        this.resolveURL = function(url) {
          if (urlModifier) {
            return urlModifier(url);
          }
          return url;
        };
        this.setURLModifier = function(transform) {
          urlModifier = transform;
          return this;
        };
        this.addHandler = function(regex, loader) {
          handlers.push(regex, loader);
          return this;
        };
        this.removeHandler = function(regex) {
          const index = handlers.indexOf(regex);
          if (index !== -1) {
            handlers.splice(index, 2);
          }
          return this;
        };
        this.getHandler = function(file) {
          for (let i = 0, l = handlers.length; i < l; i += 2) {
            const regex = handlers[i];
            const loader = handlers[i + 1];
            if (regex.global) regex.lastIndex = 0;
            if (regex.test(file)) {
              return loader;
            }
          }
          return null;
        };
        this.abort = function() {
          this.abortController.abort();
          this.abortController = new AbortController();
          return this;
        };
      }
    };
    DefaultLoadingManager = /* @__PURE__ */ new LoadingManager();
    Loader = class {
      /**
       * Constructs a new loader.
       *
       * @param {LoadingManager} [manager] - The loading manager.
       */
      constructor(manager) {
        this.manager = manager !== void 0 ? manager : DefaultLoadingManager;
        this.crossOrigin = "anonymous";
        this.withCredentials = false;
        this.path = "";
        this.resourcePath = "";
        this.requestHeader = {};
      }
      /**
       * This method needs to be implemented by all concrete loaders. It holds the
       * logic for loading assets from the backend.
       *
       * @abstract
       * @param {string} url - The path/URL of the file to be loaded.
       * @param {Function} onLoad - Executed when the loading process has been finished.
       * @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
       * @param {onErrorCallback} [onError] - Executed when errors occur.
       */
      load() {
      }
      /**
       * A async version of {@link Loader#load}.
       *
       * @param {string} url - The path/URL of the file to be loaded.
       * @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
       * @return {Promise} A Promise that resolves when the asset has been loaded.
       */
      loadAsync(url, onProgress) {
        const scope = this;
        return new Promise(function(resolve, reject) {
          scope.load(url, resolve, onProgress, reject);
        });
      }
      /**
       * This method needs to be implemented by all concrete loaders. It holds the
       * logic for parsing the asset into three.js entities.
       *
       * @abstract
       * @param {any} data - The data to parse.
       */
      parse() {
      }
      /**
       * Sets the `crossOrigin` String to implement CORS for loading the URL
       * from a different domain that allows CORS.
       *
       * @param {string} crossOrigin - The `crossOrigin` value.
       * @return {Loader} A reference to this instance.
       */
      setCrossOrigin(crossOrigin) {
        this.crossOrigin = crossOrigin;
        return this;
      }
      /**
       * Whether the XMLHttpRequest uses credentials such as cookies, authorization
       * headers or TLS client certificates, see [XMLHttpRequest.withCredentials]{@link https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest/withCredentials}.
       *
       * Note: This setting has no effect if you are loading files locally or from the same domain.
       *
       * @param {boolean} value - The `withCredentials` value.
       * @return {Loader} A reference to this instance.
       */
      setWithCredentials(value) {
        this.withCredentials = value;
        return this;
      }
      /**
       * Sets the base path for the asset.
       *
       * @param {string} path - The base path.
       * @return {Loader} A reference to this instance.
       */
      setPath(path) {
        this.path = path;
        return this;
      }
      /**
       * Sets the base path for dependent resources like textures.
       *
       * @param {string} resourcePath - The resource path.
       * @return {Loader} A reference to this instance.
       */
      setResourcePath(resourcePath) {
        this.resourcePath = resourcePath;
        return this;
      }
      /**
       * Sets the given request header.
       *
       * @param {Object} requestHeader - A [request header]{@link https://developer.mozilla.org/en-US/docs/Glossary/Request_header}
       * for configuring the HTTP request.
       * @return {Loader} A reference to this instance.
       */
      setRequestHeader(requestHeader) {
        this.requestHeader = requestHeader;
        return this;
      }
      /**
       * This method can be implemented in loaders for aborting ongoing requests.
       *
       * @abstract
       * @return {Loader} A reference to this instance.
       */
      abort() {
        return this;
      }
    };
    Loader.DEFAULT_MATERIAL_NAME = "__DEFAULT";
    _RESERVED_CHARS_RE = "\\[\\]\\.:\\/";
    _reservedRe = new RegExp("[" + _RESERVED_CHARS_RE + "]", "g");
    _wordChar = "[^" + _RESERVED_CHARS_RE + "]";
    _wordCharOrDot = "[^" + _RESERVED_CHARS_RE.replace("\\.", "") + "]";
    _directoryRe = /* @__PURE__ */ /((?:WC+[\/:])*)/.source.replace("WC", _wordChar);
    _nodeRe = /* @__PURE__ */ /(WCOD+)?/.source.replace("WCOD", _wordCharOrDot);
    _objectRe = /* @__PURE__ */ /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", _wordChar);
    _propertyRe = /* @__PURE__ */ /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", _wordChar);
    _trackRe = new RegExp(
      "^" + _directoryRe + _nodeRe + _objectRe + _propertyRe + "$"
    );
    _supportedObjectNames = ["material", "materials", "bones", "map"];
    Composite = class {
      constructor(targetGroup, path, optionalParsedPath) {
        const parsedPath = optionalParsedPath || PropertyBinding.parseTrackName(path);
        this._targetGroup = targetGroup;
        this._bindings = targetGroup.subscribe_(path, parsedPath);
      }
      getValue(array, offset) {
        this.bind();
        const firstValidIndex = this._targetGroup.nCachedObjects_, binding = this._bindings[firstValidIndex];
        if (binding !== void 0) binding.getValue(array, offset);
      }
      setValue(array, offset) {
        const bindings = this._bindings;
        for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) {
          bindings[i].setValue(array, offset);
        }
      }
      bind() {
        const bindings = this._bindings;
        for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) {
          bindings[i].bind();
        }
      }
      unbind() {
        const bindings = this._bindings;
        for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) {
          bindings[i].unbind();
        }
      }
    };
    PropertyBinding = class _PropertyBinding {
      /**
       * Constructs a new property binding.
       *
       * @param {Object} rootNode - The root node.
       * @param {string} path - The path.
       * @param {?Object} [parsedPath] - The parsed path.
       */
      constructor(rootNode, path, parsedPath) {
        this.path = path;
        this.parsedPath = parsedPath || _PropertyBinding.parseTrackName(path);
        this.node = _PropertyBinding.findNode(rootNode, this.parsedPath.nodeName);
        this.rootNode = rootNode;
        this.getValue = this._getValue_unbound;
        this.setValue = this._setValue_unbound;
      }
      /**
       * Factory method for creating a property binding from the given parameters.
       *
       * @static
       * @param {Object} root - The root node.
       * @param {string} path - The path.
       * @param {?Object} [parsedPath] - The parsed path.
       * @return {PropertyBinding|Composite} The created property binding or composite.
       */
      static create(root, path, parsedPath) {
        if (!(root && root.isAnimationObjectGroup)) {
          return new _PropertyBinding(root, path, parsedPath);
        } else {
          return new _PropertyBinding.Composite(root, path, parsedPath);
        }
      }
      /**
       * Replaces spaces with underscores and removes unsupported characters from
       * node names, to ensure compatibility with parseTrackName().
       *
       * @param {string} name - Node name to be sanitized.
       * @return {string} The sanitized node name.
       */
      static sanitizeNodeName(name) {
        return name.replace(/\s/g, "_").replace(_reservedRe, "");
      }
      /**
       * Parses the given track name (an object path to an animated property) and
       * returns an object with information about the path. Matches strings in the following forms:
       *
       * - nodeName.property
       * - nodeName.property[accessor]
       * - nodeName.material.property[accessor]
       * - uuid.property[accessor]
       * - uuid.objectName[objectIndex].propertyName[propertyIndex]
       * - parentName/nodeName.property
       * - parentName/parentName/nodeName.property[index]
       * - .bone[Armature.DEF_cog].position
       * - scene:helium_balloon_model:helium_balloon_model.position
       *
       * @static
       * @param {string} trackName - The track name to parse.
       * @return {Object} The parsed track name as an object.
       */
      static parseTrackName(trackName) {
        const matches = _trackRe.exec(trackName);
        if (matches === null) {
          throw new Error("PropertyBinding: Cannot parse trackName: " + trackName);
        }
        const results = {
          // directoryName: matches[ 1 ], // (tschw) currently unused
          nodeName: matches[2],
          objectName: matches[3],
          objectIndex: matches[4],
          propertyName: matches[5],
          // required
          propertyIndex: matches[6]
        };
        const lastDot = results.nodeName && results.nodeName.lastIndexOf(".");
        if (lastDot !== void 0 && lastDot !== -1) {
          const objectName = results.nodeName.substring(lastDot + 1);
          if (_supportedObjectNames.indexOf(objectName) !== -1) {
            results.nodeName = results.nodeName.substring(0, lastDot);
            results.objectName = objectName;
          }
        }
        if (results.propertyName === null || results.propertyName.length === 0) {
          throw new Error("PropertyBinding: can not parse propertyName from trackName: " + trackName);
        }
        return results;
      }
      /**
       * Searches for a node in the hierarchy of the given root object by the given
       * node name.
       *
       * @static
       * @param {Object} root - The root object.
       * @param {string|number} nodeName - The name of the node.
       * @return {?Object} The found node. Returns `null` if no object was found.
       */
      static findNode(root, nodeName) {
        if (nodeName === void 0 || nodeName === "" || nodeName === "." || nodeName === -1 || nodeName === root.name || nodeName === root.uuid) {
          return root;
        }
        if (root.skeleton) {
          const bone = root.skeleton.getBoneByName(nodeName);
          if (bone !== void 0) {
            return bone;
          }
        }
        if (root.children) {
          const searchNodeSubtree = function(children) {
            for (let i = 0; i < children.length; i++) {
              const childNode = children[i];
              if (childNode.name === nodeName || childNode.uuid === nodeName) {
                return childNode;
              }
              const result = searchNodeSubtree(childNode.children);
              if (result) return result;
            }
            return null;
          };
          const subTreeNode = searchNodeSubtree(root.children);
          if (subTreeNode) {
            return subTreeNode;
          }
        }
        return null;
      }
      // these are used to "bind" a nonexistent property
      _getValue_unavailable() {
      }
      _setValue_unavailable() {
      }
      // Getters
      _getValue_direct(buffer, offset) {
        buffer[offset] = this.targetObject[this.propertyName];
      }
      _getValue_array(buffer, offset) {
        const source = this.resolvedProperty;
        for (let i = 0, n = source.length; i !== n; ++i) {
          buffer[offset++] = source[i];
        }
      }
      _getValue_arrayElement(buffer, offset) {
        buffer[offset] = this.resolvedProperty[this.propertyIndex];
      }
      _getValue_toArray(buffer, offset) {
        this.resolvedProperty.toArray(buffer, offset);
      }
      // Direct
      _setValue_direct(buffer, offset) {
        this.targetObject[this.propertyName] = buffer[offset];
      }
      _setValue_direct_setNeedsUpdate(buffer, offset) {
        this.targetObject[this.propertyName] = buffer[offset];
        this.targetObject.needsUpdate = true;
      }
      _setValue_direct_setMatrixWorldNeedsUpdate(buffer, offset) {
        this.targetObject[this.propertyName] = buffer[offset];
        this.targetObject.matrixWorldNeedsUpdate = true;
      }
      // EntireArray
      _setValue_array(buffer, offset) {
        const dest = this.resolvedProperty;
        for (let i = 0, n = dest.length; i !== n; ++i) {
          dest[i] = buffer[offset++];
        }
      }
      _setValue_array_setNeedsUpdate(buffer, offset) {
        const dest = this.resolvedProperty;
        for (let i = 0, n = dest.length; i !== n; ++i) {
          dest[i] = buffer[offset++];
        }
        this.targetObject.needsUpdate = true;
      }
      _setValue_array_setMatrixWorldNeedsUpdate(buffer, offset) {
        const dest = this.resolvedProperty;
        for (let i = 0, n = dest.length; i !== n; ++i) {
          dest[i] = buffer[offset++];
        }
        this.targetObject.matrixWorldNeedsUpdate = true;
      }
      // ArrayElement
      _setValue_arrayElement(buffer, offset) {
        this.resolvedProperty[this.propertyIndex] = buffer[offset];
      }
      _setValue_arrayElement_setNeedsUpdate(buffer, offset) {
        this.resolvedProperty[this.propertyIndex] = buffer[offset];
        this.targetObject.needsUpdate = true;
      }
      _setValue_arrayElement_setMatrixWorldNeedsUpdate(buffer, offset) {
        this.resolvedProperty[this.propertyIndex] = buffer[offset];
        this.targetObject.matrixWorldNeedsUpdate = true;
      }
      // HasToFromArray
      _setValue_fromArray(buffer, offset) {
        this.resolvedProperty.fromArray(buffer, offset);
      }
      _setValue_fromArray_setNeedsUpdate(buffer, offset) {
        this.resolvedProperty.fromArray(buffer, offset);
        this.targetObject.needsUpdate = true;
      }
      _setValue_fromArray_setMatrixWorldNeedsUpdate(buffer, offset) {
        this.resolvedProperty.fromArray(buffer, offset);
        this.targetObject.matrixWorldNeedsUpdate = true;
      }
      _getValue_unbound(targetArray, offset) {
        this.bind();
        this.getValue(targetArray, offset);
      }
      _setValue_unbound(sourceArray, offset) {
        this.bind();
        this.setValue(sourceArray, offset);
      }
      /**
       * Creates a getter / setter pair for the property tracked by this binding.
       */
      bind() {
        let targetObject = this.node;
        const parsedPath = this.parsedPath;
        const objectName = parsedPath.objectName;
        const propertyName = parsedPath.propertyName;
        let propertyIndex = parsedPath.propertyIndex;
        if (!targetObject) {
          targetObject = _PropertyBinding.findNode(this.rootNode, parsedPath.nodeName);
          this.node = targetObject;
        }
        this.getValue = this._getValue_unavailable;
        this.setValue = this._setValue_unavailable;
        if (!targetObject) {
          console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
          return;
        }
        if (objectName) {
          let objectIndex = parsedPath.objectIndex;
          switch (objectName) {
            case "materials":
              if (!targetObject.material) {
                console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                return;
              }
              if (!targetObject.material.materials) {
                console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
                return;
              }
              targetObject = targetObject.material.materials;
              break;
            case "bones":
              if (!targetObject.skeleton) {
                console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
                return;
              }
              targetObject = targetObject.skeleton.bones;
              for (let i = 0; i < targetObject.length; i++) {
                if (targetObject[i].name === objectIndex) {
                  objectIndex = i;
                  break;
                }
              }
              break;
            case "map":
              if ("map" in targetObject) {
                targetObject = targetObject.map;
                break;
              }
              if (!targetObject.material) {
                console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                return;
              }
              if (!targetObject.material.map) {
                console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
                return;
              }
              targetObject = targetObject.material.map;
              break;
            default:
              if (targetObject[objectName] === void 0) {
                console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
                return;
              }
              targetObject = targetObject[objectName];
          }
          if (objectIndex !== void 0) {
            if (targetObject[objectIndex] === void 0) {
              console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, targetObject);
              return;
            }
            targetObject = targetObject[objectIndex];
          }
        }
        const nodeProperty = targetObject[propertyName];
        if (nodeProperty === void 0) {
          const nodeName = parsedPath.nodeName;
          console.error("THREE.PropertyBinding: Trying to update property for track: " + nodeName + "." + propertyName + " but it wasn't found.", targetObject);
          return;
        }
        let versioning = this.Versioning.None;
        this.targetObject = targetObject;
        if (targetObject.isMaterial === true) {
          versioning = this.Versioning.NeedsUpdate;
        } else if (targetObject.isObject3D === true) {
          versioning = this.Versioning.MatrixWorldNeedsUpdate;
        }
        let bindingType = this.BindingType.Direct;
        if (propertyIndex !== void 0) {
          if (propertyName === "morphTargetInfluences") {
            if (!targetObject.geometry) {
              console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
              return;
            }
            if (!targetObject.geometry.morphAttributes) {
              console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
              return;
            }
            if (targetObject.morphTargetDictionary[propertyIndex] !== void 0) {
              propertyIndex = targetObject.morphTargetDictionary[propertyIndex];
            }
          }
          bindingType = this.BindingType.ArrayElement;
          this.resolvedProperty = nodeProperty;
          this.propertyIndex = propertyIndex;
        } else if (nodeProperty.fromArray !== void 0 && nodeProperty.toArray !== void 0) {
          bindingType = this.BindingType.HasFromToArray;
          this.resolvedProperty = nodeProperty;
        } else if (Array.isArray(nodeProperty)) {
          bindingType = this.BindingType.EntireArray;
          this.resolvedProperty = nodeProperty;
        } else {
          this.propertyName = propertyName;
        }
        this.getValue = this.GetterByBindingType[bindingType];
        this.setValue = this.SetterByBindingTypeAndVersioning[bindingType][versioning];
      }
      /**
       * Unbinds the property.
       */
      unbind() {
        this.node = null;
        this.getValue = this._getValue_unbound;
        this.setValue = this._setValue_unbound;
      }
    };
    PropertyBinding.Composite = Composite;
    PropertyBinding.prototype.BindingType = {
      Direct: 0,
      EntireArray: 1,
      ArrayElement: 2,
      HasFromToArray: 3
    };
    PropertyBinding.prototype.Versioning = {
      None: 0,
      NeedsUpdate: 1,
      MatrixWorldNeedsUpdate: 2
    };
    PropertyBinding.prototype.GetterByBindingType = [
      PropertyBinding.prototype._getValue_direct,
      PropertyBinding.prototype._getValue_array,
      PropertyBinding.prototype._getValue_arrayElement,
      PropertyBinding.prototype._getValue_toArray
    ];
    PropertyBinding.prototype.SetterByBindingTypeAndVersioning = [
      [
        // Direct
        PropertyBinding.prototype._setValue_direct,
        PropertyBinding.prototype._setValue_direct_setNeedsUpdate,
        PropertyBinding.prototype._setValue_direct_setMatrixWorldNeedsUpdate
      ],
      [
        // EntireArray
        PropertyBinding.prototype._setValue_array,
        PropertyBinding.prototype._setValue_array_setNeedsUpdate,
        PropertyBinding.prototype._setValue_array_setMatrixWorldNeedsUpdate
      ],
      [
        // ArrayElement
        PropertyBinding.prototype._setValue_arrayElement,
        PropertyBinding.prototype._setValue_arrayElement_setNeedsUpdate,
        PropertyBinding.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
      ],
      [
        // HasToFromArray
        PropertyBinding.prototype._setValue_fromArray,
        PropertyBinding.prototype._setValue_fromArray_setNeedsUpdate,
        PropertyBinding.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
      ]
    ];
    _controlInterpolantsResultBuffer = new Float32Array(1);
    if (typeof __THREE_DEVTOOLS__ !== "undefined") {
      __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
        revision: REVISION
      } }));
    }
    if (typeof window !== "undefined") {
      if (window.__THREE__) {
        console.warn("WARNING: Multiple instances of Three.js being imported.");
      } else {
        window.__THREE__ = REVISION;
      }
    }
  }
});

// node_modules/three/build/three.module.js
var alphahash_fragment, alphahash_pars_fragment, alphamap_fragment, alphamap_pars_fragment, alphatest_fragment, alphatest_pars_fragment, aomap_fragment, aomap_pars_fragment, batching_pars_vertex, batching_vertex, begin_vertex, beginnormal_vertex, bsdfs, iridescence_fragment, bumpmap_pars_fragment, clipping_planes_fragment, clipping_planes_pars_fragment, clipping_planes_pars_vertex, clipping_planes_vertex, color_fragment, color_pars_fragment, color_pars_vertex, color_vertex, common, cube_uv_reflection_fragment, defaultnormal_vertex, displacementmap_pars_vertex, displacementmap_vertex, emissivemap_fragment, emissivemap_pars_fragment, colorspace_fragment, colorspace_pars_fragment, envmap_fragment, envmap_common_pars_fragment, envmap_pars_fragment, envmap_pars_vertex, envmap_vertex, fog_vertex, fog_pars_vertex, fog_fragment, fog_pars_fragment, gradientmap_pars_fragment, lightmap_pars_fragment, lights_lambert_fragment, lights_lambert_pars_fragment, lights_pars_begin, envmap_physical_pars_fragment, lights_toon_fragment, lights_toon_pars_fragment, lights_phong_fragment, lights_phong_pars_fragment, lights_physical_fragment, lights_physical_pars_fragment, lights_fragment_begin, lights_fragment_maps, lights_fragment_end, logdepthbuf_fragment, logdepthbuf_pars_fragment, logdepthbuf_pars_vertex, logdepthbuf_vertex, map_fragment, map_pars_fragment, map_particle_fragment, map_particle_pars_fragment, metalnessmap_fragment, metalnessmap_pars_fragment, morphinstance_vertex, morphcolor_vertex, morphnormal_vertex, morphtarget_pars_vertex, morphtarget_vertex, normal_fragment_begin, normal_fragment_maps, normal_pars_fragment, normal_pars_vertex, normal_vertex, normalmap_pars_fragment, clearcoat_normal_fragment_begin, clearcoat_normal_fragment_maps, clearcoat_pars_fragment, iridescence_pars_fragment, opaque_fragment, packing, premultiplied_alpha_fragment, project_vertex, dithering_fragment, dithering_pars_fragment, roughnessmap_fragment, roughnessmap_pars_fragment, shadowmap_pars_fragment, shadowmap_pars_vertex, shadowmap_vertex, shadowmask_pars_fragment, skinbase_vertex, skinning_pars_vertex, skinning_vertex, skinnormal_vertex, specularmap_fragment, specularmap_pars_fragment, tonemapping_fragment, tonemapping_pars_fragment, transmission_fragment, transmission_pars_fragment, uv_pars_fragment, uv_pars_vertex, uv_vertex, worldpos_vertex, vertex$h, fragment$h, vertex$g, fragment$g, vertex$f, fragment$f, vertex$e, fragment$e, vertex$d, fragment$d, vertex$c, fragment$c, vertex$b, fragment$b, vertex$a, fragment$a, vertex$9, fragment$9, vertex$8, fragment$8, vertex$7, fragment$7, vertex$6, fragment$6, vertex$5, fragment$5, vertex$4, fragment$4, vertex$3, fragment$3, vertex$2, fragment$2, vertex$1, fragment$1, ShaderChunk, UniformsLib, ShaderLib, PHI, INV_PHI, _axisDirections, mat4array, mat3array, mat2array, reversedFuncs;
var init_three_module = __esm({
  "node_modules/three/build/three.module.js"() {
    init_three_core();
    init_three_core();
    alphahash_fragment = "#ifdef USE_ALPHAHASH\n	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif";
    alphahash_pars_fragment = "#ifdef USE_ALPHAHASH\n	const float ALPHA_HASH_SCALE = 0.05;\n	float hash2D( vec2 value ) {\n		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n	}\n	float hash3D( vec3 value ) {\n		return hash2D( vec2( hash2D( value.xy ), value.z ) );\n	}\n	float getAlphaHashThreshold( vec3 position ) {\n		float maxDeriv = max(\n			length( dFdx( position.xyz ) ),\n			length( dFdy( position.xyz ) )\n		);\n		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n		vec2 pixScales = vec2(\n			exp2( floor( log2( pixScale ) ) ),\n			exp2( ceil( log2( pixScale ) ) )\n		);\n		vec2 alpha = vec2(\n			hash3D( floor( pixScales.x * position.xyz ) ),\n			hash3D( floor( pixScales.y * position.xyz ) )\n		);\n		float lerpFactor = fract( log2( pixScale ) );\n		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n		float a = min( lerpFactor, 1.0 - lerpFactor );\n		vec3 cases = vec3(\n			x * x / ( 2.0 * a * ( 1.0 - a ) ),\n			( x - 0.5 * a ) / ( 1.0 - a ),\n			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n		);\n		float threshold = ( x < ( 1.0 - a ) )\n			? ( ( x < a ) ? cases.x : cases.y )\n			: cases.z;\n		return clamp( threshold , 1.0e-6, 1.0 );\n	}\n#endif";
    alphamap_fragment = "#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif";
    alphamap_pars_fragment = "#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif";
    alphatest_fragment = "#ifdef USE_ALPHATEST\n	#ifdef ALPHA_TO_COVERAGE\n	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n	if ( diffuseColor.a == 0.0 ) discard;\n	#else\n	if ( diffuseColor.a < alphaTest ) discard;\n	#endif\n#endif";
    alphatest_pars_fragment = "#ifdef USE_ALPHATEST\n	uniform float alphaTest;\n#endif";
    aomap_fragment = "#ifdef USE_AOMAP\n	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n	reflectedLight.indirectDiffuse *= ambientOcclusion;\n	#if defined( USE_CLEARCOAT ) \n		clearcoatSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_SHEEN ) \n		sheenSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD )\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n	#endif\n#endif";
    aomap_pars_fragment = "#ifdef USE_AOMAP\n	uniform sampler2D aoMap;\n	uniform float aoMapIntensity;\n#endif";
    batching_pars_vertex = "#ifdef USE_BATCHING\n	#if ! defined( GL_ANGLE_multi_draw )\n	#define gl_DrawID _gl_DrawID\n	uniform int _gl_DrawID;\n	#endif\n	uniform highp sampler2D batchingTexture;\n	uniform highp usampler2D batchingIdTexture;\n	mat4 getBatchingMatrix( const in float i ) {\n		int size = textureSize( batchingTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n	float getIndirectIndex( const in int i ) {\n		int size = textureSize( batchingIdTexture, 0 ).x;\n		int x = i % size;\n		int y = i / size;\n		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n	}\n#endif\n#ifdef USE_BATCHING_COLOR\n	uniform sampler2D batchingColorTexture;\n	vec3 getBatchingColor( const in float i ) {\n		int size = textureSize( batchingColorTexture, 0 ).x;\n		int j = int( i );\n		int x = j % size;\n		int y = j / size;\n		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;\n	}\n#endif";
    batching_vertex = "#ifdef USE_BATCHING\n	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif";
    begin_vertex = "vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n	vPosition = vec3( position );\n#endif";
    beginnormal_vertex = "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n	vec3 objectTangent = vec3( tangent.xyz );\n#endif";
    bsdfs = "float G_BlinnPhong_Implicit( ) {\n	return 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( specularColor, 1.0, dotVH );\n	float G = G_BlinnPhong_Implicit( );\n	float D = D_BlinnPhong( shininess, dotNH );\n	return F * ( G * D );\n} // validated";
    iridescence_fragment = "#ifdef USE_IRIDESCENCE\n	const mat3 XYZ_TO_REC709 = mat3(\n		 3.2404542, -0.9692660,  0.0556434,\n		-1.5371385,  1.8760108, -0.2040259,\n		-0.4985314,  0.0415560,  1.0572252\n	);\n	vec3 Fresnel0ToIor( vec3 fresnel0 ) {\n		vec3 sqrtF0 = sqrt( fresnel0 );\n		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n	}\n	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n	}\n	float IorToFresnel0( float transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n	}\n	vec3 evalSensitivity( float OPD, vec3 shift ) {\n		float phase = 2.0 * PI * OPD * 1.0e-9;\n		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n		xyz /= 1.0685e-7;\n		vec3 rgb = XYZ_TO_REC709 * xyz;\n		return rgb;\n	}\n	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n		vec3 I;\n		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n		float cosTheta2Sq = 1.0 - sinTheta2Sq;\n		if ( cosTheta2Sq < 0.0 ) {\n			return vec3( 1.0 );\n		}\n		float cosTheta2 = sqrt( cosTheta2Sq );\n		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n		float R12 = F_Schlick( R0, 1.0, cosTheta1 );\n		float T121 = 1.0 - R12;\n		float phi12 = 0.0;\n		if ( iridescenceIOR < outsideIOR ) phi12 = PI;\n		float phi21 = PI - phi12;\n		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n		vec3 phi23 = vec3( 0.0 );\n		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n		vec3 phi = vec3( phi21 ) + phi23;\n		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n		vec3 r123 = sqrt( R123 );\n		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n		vec3 C0 = R12 + Rs;\n		I = C0;\n		vec3 Cm = Rs - T121;\n		for ( int m = 1; m <= 2; ++ m ) {\n			Cm *= r123;\n			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n			I += Cm * Sm;\n		}\n		return max( I, vec3( 0.0 ) );\n	}\n#endif";
    bumpmap_pars_fragment = "#ifdef USE_BUMPMAP\n	uniform sampler2D bumpMap;\n	uniform float bumpScale;\n	vec2 dHdxy_fwd() {\n		vec2 dSTdx = dFdx( vBumpMapUv );\n		vec2 dSTdy = dFdy( vBumpMapUv );\n		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n		return vec2( dBx, dBy );\n	}\n	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n		vec3 vN = surf_norm;\n		vec3 R1 = cross( vSigmaY, vN );\n		vec3 R2 = cross( vN, vSigmaX );\n		float fDet = dot( vSigmaX, R1 ) * faceDirection;\n		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n		return normalize( abs( fDet ) * surf_norm - vGrad );\n	}\n#endif";
    clipping_planes_fragment = "#if NUM_CLIPPING_PLANES > 0\n	vec4 plane;\n	#ifdef ALPHA_TO_COVERAGE\n		float distanceToPlane, distanceGradient;\n		float clipOpacity = 1.0;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n			distanceGradient = fwidth( distanceToPlane ) / 2.0;\n			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			if ( clipOpacity == 0.0 ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			float unionClipOpacity = 1.0;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n				distanceGradient = fwidth( distanceToPlane ) / 2.0;\n				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			}\n			#pragma unroll_loop_end\n			clipOpacity *= 1.0 - unionClipOpacity;\n		#endif\n		diffuseColor.a *= clipOpacity;\n		if ( diffuseColor.a == 0.0 ) discard;\n	#else\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			bool clipped = true;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n			}\n			#pragma unroll_loop_end\n			if ( clipped ) discard;\n		#endif\n	#endif\n#endif";
    clipping_planes_pars_fragment = "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif";
    clipping_planes_pars_vertex = "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n#endif";
    clipping_planes_vertex = "#if NUM_CLIPPING_PLANES > 0\n	vClipPosition = - mvPosition.xyz;\n#endif";
    color_fragment = "#if defined( USE_COLOR_ALPHA )\n	diffuseColor *= vColor;\n#elif defined( USE_COLOR )\n	diffuseColor.rgb *= vColor;\n#endif";
    color_pars_fragment = "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR )\n	varying vec3 vColor;\n#endif";
    color_pars_vertex = "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	varying vec3 vColor;\n#endif";
    color_vertex = "#if defined( USE_COLOR_ALPHA )\n	vColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	vColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n	vColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n	vColor.xyz *= instanceColor.xyz;\n#endif\n#ifdef USE_BATCHING_COLOR\n	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );\n	vColor.xyz *= batchingColor.xyz;\n#endif";
    common = "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n	const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n	return fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n	float precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n	float precisionSafeLength( vec3 v ) {\n		float maxComponent = max3( abs( v ) );\n		return length( v / maxComponent ) * maxComponent;\n	}\n#endif\nstruct IncidentLight {\n	vec3 color;\n	vec3 direction;\n	bool visible;\n};\nstruct ReflectedLight {\n	vec3 directDiffuse;\n	vec3 directSpecular;\n	vec3 indirectDiffuse;\n	vec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n	varying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n	mat3 tmp;\n	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n	return tmp;\n}\nbool isPerspectiveMatrix( mat4 m ) {\n	return m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n	return vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n	return RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated";
    cube_uv_reflection_fragment = "#ifdef ENVMAP_TYPE_CUBE_UV\n	#define cubeUV_minMipLevel 4.0\n	#define cubeUV_minTileSize 16.0\n	float getFace( vec3 direction ) {\n		vec3 absDirection = abs( direction );\n		float face = - 1.0;\n		if ( absDirection.x > absDirection.z ) {\n			if ( absDirection.x > absDirection.y )\n				face = direction.x > 0.0 ? 0.0 : 3.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		} else {\n			if ( absDirection.z > absDirection.y )\n				face = direction.z > 0.0 ? 2.0 : 5.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		}\n		return face;\n	}\n	vec2 getUV( vec3 direction, float face ) {\n		vec2 uv;\n		if ( face == 0.0 ) {\n			uv = vec2( direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 1.0 ) {\n			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n		} else if ( face == 2.0 ) {\n			uv = vec2( - direction.x, direction.y ) / abs( direction.z );\n		} else if ( face == 3.0 ) {\n			uv = vec2( - direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 4.0 ) {\n			uv = vec2( - direction.x, direction.z ) / abs( direction.y );\n		} else {\n			uv = vec2( direction.x, direction.y ) / abs( direction.z );\n		}\n		return 0.5 * ( uv + 1.0 );\n	}\n	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n		float face = getFace( direction );\n		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n		mipInt = max( mipInt, cubeUV_minMipLevel );\n		float faceSize = exp2( mipInt );\n		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n		if ( face > 2.0 ) {\n			uv.y += faceSize;\n			face -= 3.0;\n		}\n		uv.x += face * faceSize;\n		uv.x += filterInt * 3.0 * cubeUV_minTileSize;\n		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n		uv.x *= CUBEUV_TEXEL_WIDTH;\n		uv.y *= CUBEUV_TEXEL_HEIGHT;\n		#ifdef texture2DGradEXT\n			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n		#else\n			return texture2D( envMap, uv ).rgb;\n		#endif\n	}\n	#define cubeUV_r0 1.0\n	#define cubeUV_m0 - 2.0\n	#define cubeUV_r1 0.8\n	#define cubeUV_m1 - 1.0\n	#define cubeUV_r4 0.4\n	#define cubeUV_m4 2.0\n	#define cubeUV_r5 0.305\n	#define cubeUV_m5 3.0\n	#define cubeUV_r6 0.21\n	#define cubeUV_m6 4.0\n	float roughnessToMip( float roughness ) {\n		float mip = 0.0;\n		if ( roughness >= cubeUV_r1 ) {\n			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n		} else if ( roughness >= cubeUV_r4 ) {\n			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n		} else if ( roughness >= cubeUV_r5 ) {\n			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n		} else if ( roughness >= cubeUV_r6 ) {\n			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n		} else {\n			mip = - 2.0 * log2( 1.16 * roughness );		}\n		return mip;\n	}\n	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n		float mipF = fract( mip );\n		float mipInt = floor( mip );\n		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n		if ( mipF == 0.0 ) {\n			return vec4( color0, 1.0 );\n		} else {\n			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n			return vec4( mix( color0, color1, mipF ), 1.0 );\n		}\n	}\n#endif";
    defaultnormal_vertex = "vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n	vec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n	mat3 bm = mat3( batchingMatrix );\n	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n	transformedNormal = bm * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = bm * transformedTangent;\n	#endif\n#endif\n#ifdef USE_INSTANCING\n	mat3 im = mat3( instanceMatrix );\n	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n	transformedNormal = im * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = im * transformedTangent;\n	#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n	transformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n	#ifdef FLIP_SIDED\n		transformedTangent = - transformedTangent;\n	#endif\n#endif";
    displacementmap_pars_vertex = "#ifdef USE_DISPLACEMENTMAP\n	uniform sampler2D displacementMap;\n	uniform float displacementScale;\n	uniform float displacementBias;\n#endif";
    displacementmap_vertex = "#ifdef USE_DISPLACEMENTMAP\n	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif";
    emissivemap_fragment = "#ifdef USE_EMISSIVEMAP\n	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n		emissiveColor = sRGBTransferEOTF( emissiveColor );\n	#endif\n	totalEmissiveRadiance *= emissiveColor.rgb;\n#endif";
    emissivemap_pars_fragment = "#ifdef USE_EMISSIVEMAP\n	uniform sampler2D emissiveMap;\n#endif";
    colorspace_fragment = "gl_FragColor = linearToOutputTexel( gl_FragColor );";
    colorspace_pars_fragment = "vec4 LinearTransferOETF( in vec4 value ) {\n	return value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}";
    envmap_fragment = "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vec3 cameraToFrag;\n		if ( isOrthographic ) {\n			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToFrag = normalize( vWorldPosition - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( cameraToFrag, worldNormal );\n		#else\n			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n		#endif\n	#else\n		vec3 reflectVec = vReflect;\n	#endif\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n	#else\n		vec4 envColor = vec4( 0.0 );\n	#endif\n	#ifdef ENVMAP_BLENDING_MULTIPLY\n		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_MIX )\n		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_ADD )\n		outgoingLight += envColor.xyz * specularStrength * reflectivity;\n	#endif\n#endif";
    envmap_common_pars_fragment = "#ifdef USE_ENVMAP\n	uniform float envMapIntensity;\n	uniform float flipEnvMap;\n	uniform mat3 envMapRotation;\n	#ifdef ENVMAP_TYPE_CUBE\n		uniform samplerCube envMap;\n	#else\n		uniform sampler2D envMap;\n	#endif\n	\n#endif";
    envmap_pars_fragment = "#ifdef USE_ENVMAP\n	uniform float reflectivity;\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		varying vec3 vWorldPosition;\n		uniform float refractionRatio;\n	#else\n		varying vec3 vReflect;\n	#endif\n#endif";
    envmap_pars_vertex = "#ifdef USE_ENVMAP\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		\n		varying vec3 vWorldPosition;\n	#else\n		varying vec3 vReflect;\n		uniform float refractionRatio;\n	#endif\n#endif";
    envmap_vertex = "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vWorldPosition = worldPosition.xyz;\n	#else\n		vec3 cameraToVertex;\n		if ( isOrthographic ) {\n			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vReflect = reflect( cameraToVertex, worldNormal );\n		#else\n			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n		#endif\n	#endif\n#endif";
    fog_vertex = "#ifdef USE_FOG\n	vFogDepth = - mvPosition.z;\n#endif";
    fog_pars_vertex = "#ifdef USE_FOG\n	varying float vFogDepth;\n#endif";
    fog_fragment = "#ifdef USE_FOG\n	#ifdef FOG_EXP2\n		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n	#else\n		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n	#endif\n	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif";
    fog_pars_fragment = "#ifdef USE_FOG\n	uniform vec3 fogColor;\n	varying float vFogDepth;\n	#ifdef FOG_EXP2\n		uniform float fogDensity;\n	#else\n		uniform float fogNear;\n		uniform float fogFar;\n	#endif\n#endif";
    gradientmap_pars_fragment = "#ifdef USE_GRADIENTMAP\n	uniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n	float dotNL = dot( normal, lightDirection );\n	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n	#ifdef USE_GRADIENTMAP\n		return vec3( texture2D( gradientMap, coord ).r );\n	#else\n		vec2 fw = fwidth( coord ) * 0.5;\n		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n	#endif\n}";
    lightmap_pars_fragment = "#ifdef USE_LIGHTMAP\n	uniform sampler2D lightMap;\n	uniform float lightMapIntensity;\n#endif";
    lights_lambert_fragment = "LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;";
    lights_lambert_pars_fragment = "varying vec3 vViewPosition;\nstruct LambertMaterial {\n	vec3 diffuseColor;\n	float specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Lambert\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert";
    lights_pars_begin = "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n	uniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n	float x = normal.x, y = normal.y, z = normal.z;\n	vec3 result = shCoefficients[ 0 ] * 0.886227;\n	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n	return result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n	return irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n	vec3 irradiance = ambientLightColor;\n	return irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n	if ( cutoffDistance > 0.0 ) {\n		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n	}\n	return distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n	return smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n	struct DirectionalLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n		light.color = directionalLight.color;\n		light.direction = directionalLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_POINT_LIGHTS > 0\n	struct PointLight {\n		vec3 position;\n		vec3 color;\n		float distance;\n		float decay;\n	};\n	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = pointLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		light.color = pointLight.color;\n		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n		light.visible = ( light.color != vec3( 0.0 ) );\n	}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	struct SpotLight {\n		vec3 position;\n		vec3 direction;\n		vec3 color;\n		float distance;\n		float decay;\n		float coneCos;\n		float penumbraCos;\n	};\n	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = spotLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float angleCos = dot( light.direction, spotLight.direction );\n		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n		if ( spotAttenuation > 0.0 ) {\n			float lightDistance = length( lVector );\n			light.color = spotLight.color * spotAttenuation;\n			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n			light.visible = ( light.color != vec3( 0.0 ) );\n		} else {\n			light.color = vec3( 0.0 );\n			light.visible = false;\n		}\n	}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n	struct RectAreaLight {\n		vec3 color;\n		vec3 position;\n		vec3 halfWidth;\n		vec3 halfHeight;\n	};\n	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;\n	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	struct HemisphereLight {\n		vec3 direction;\n		vec3 skyColor;\n		vec3 groundColor;\n	};\n	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n		float dotNL = dot( normal, hemiLight.direction );\n		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n		return irradiance;\n	}\n#endif";
    envmap_physical_pars_fragment = "#ifdef USE_ENVMAP\n	vec3 getIBLIrradiance( const in vec3 normal ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );\n			return PI * envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 reflectVec = reflect( - viewDir, normal );\n			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n			return envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	#ifdef USE_ANISOTROPY\n		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n			#ifdef ENVMAP_TYPE_CUBE_UV\n				vec3 bentNormal = cross( bitangent, viewDir );\n				bentNormal = normalize( cross( bentNormal, bitangent ) );\n				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n				return getIBLRadiance( viewDir, bentNormal, roughness );\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n	#endif\n#endif";
    lights_toon_fragment = "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;";
    lights_toon_pars_fragment = "varying vec3 vViewPosition;\nstruct ToonMaterial {\n	vec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Toon\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon";
    lights_phong_fragment = "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;";
    lights_phong_pars_fragment = "varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n	vec3 diffuseColor;\n	vec3 specularColor;\n	float specularShininess;\n	float specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_BlinnPhong\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong";
    lights_physical_fragment = "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n	material.ior = ior;\n	#ifdef USE_SPECULAR\n		float specularIntensityFactor = specularIntensity;\n		vec3 specularColorFactor = specularColor;\n		#ifdef USE_SPECULAR_COLORMAP\n			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n		#endif\n		#ifdef USE_SPECULAR_INTENSITYMAP\n			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n		#endif\n		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n	#else\n		float specularIntensityFactor = 1.0;\n		vec3 specularColorFactor = vec3( 1.0 );\n		material.specularF90 = 1.0;\n	#endif\n	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n	material.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n	material.clearcoat = clearcoat;\n	material.clearcoatRoughness = clearcoatRoughness;\n	material.clearcoatF0 = vec3( 0.04 );\n	material.clearcoatF90 = 1.0;\n	#ifdef USE_CLEARCOATMAP\n		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n	#endif\n	#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n	#endif\n	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n	material.clearcoatRoughness += geometryRoughness;\n	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n	material.dispersion = dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	material.iridescence = iridescence;\n	material.iridescenceIOR = iridescenceIOR;\n	#ifdef USE_IRIDESCENCEMAP\n		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n	#endif\n	#ifdef USE_IRIDESCENCE_THICKNESSMAP\n		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n	#else\n		material.iridescenceThickness = iridescenceThicknessMaximum;\n	#endif\n#endif\n#ifdef USE_SHEEN\n	material.sheenColor = sheenColor;\n	#ifdef USE_SHEEN_COLORMAP\n		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n	#endif\n	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	#ifdef USE_ANISOTROPYMAP\n		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n	#else\n		vec2 anisotropyV = anisotropyVector;\n	#endif\n	material.anisotropy = length( anisotropyV );\n	if( material.anisotropy == 0.0 ) {\n		anisotropyV = vec2( 1.0, 0.0 );\n	} else {\n		anisotropyV /= material.anisotropy;\n		material.anisotropy = saturate( material.anisotropy );\n	}\n	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif";
    lights_physical_pars_fragment = "struct PhysicalMaterial {\n	vec3 diffuseColor;\n	float roughness;\n	vec3 specularColor;\n	float specularF90;\n	float dispersion;\n	#ifdef USE_CLEARCOAT\n		float clearcoat;\n		float clearcoatRoughness;\n		vec3 clearcoatF0;\n		float clearcoatF90;\n	#endif\n	#ifdef USE_IRIDESCENCE\n		float iridescence;\n		float iridescenceIOR;\n		float iridescenceThickness;\n		vec3 iridescenceFresnel;\n		vec3 iridescenceF0;\n	#endif\n	#ifdef USE_SHEEN\n		vec3 sheenColor;\n		float sheenRoughness;\n	#endif\n	#ifdef IOR\n		float ior;\n	#endif\n	#ifdef USE_TRANSMISSION\n		float transmission;\n		float transmissionAlpha;\n		float thickness;\n		float attenuationDistance;\n		vec3 attenuationColor;\n	#endif\n	#ifdef USE_ANISOTROPY\n		float anisotropy;\n		float alphaT;\n		vec3 anisotropyT;\n		vec3 anisotropyB;\n	#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	return 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n	float a2 = pow2( alpha );\n	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n	return RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n		float v = 0.5 / ( gv + gl );\n		return saturate(v);\n	}\n	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n		float a2 = alphaT * alphaB;\n		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n		highp float v2 = dot( v, v );\n		float w2 = a2 / v2;\n		return RECIPROCAL_PI * a2 * pow2 ( w2 );\n	}\n#endif\n#ifdef USE_CLEARCOAT\n	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n		vec3 f0 = material.clearcoatF0;\n		float f90 = material.clearcoatF90;\n		float roughness = material.clearcoatRoughness;\n		float alpha = pow2( roughness );\n		vec3 halfDir = normalize( lightDir + viewDir );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float dotNH = saturate( dot( normal, halfDir ) );\n		float dotVH = saturate( dot( viewDir, halfDir ) );\n		vec3 F = F_Schlick( f0, f90, dotVH );\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n		return F * ( V * D );\n	}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n	vec3 f0 = material.specularColor;\n	float f90 = material.specularF90;\n	float roughness = material.roughness;\n	float alpha = pow2( roughness );\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( f0, f90, dotVH );\n	#ifdef USE_IRIDESCENCE\n		F = mix( F, material.iridescenceFresnel, material.iridescence );\n	#endif\n	#ifdef USE_ANISOTROPY\n		float dotTL = dot( material.anisotropyT, lightDir );\n		float dotTV = dot( material.anisotropyT, viewDir );\n		float dotTH = dot( material.anisotropyT, halfDir );\n		float dotBL = dot( material.anisotropyB, lightDir );\n		float dotBV = dot( material.anisotropyB, viewDir );\n		float dotBH = dot( material.anisotropyB, halfDir );\n		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n	#else\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n	#endif\n	return F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n	const float LUT_SIZE = 64.0;\n	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n	const float LUT_BIAS = 0.5 / LUT_SIZE;\n	float dotNV = saturate( dot( N, V ) );\n	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n	uv = uv * LUT_SCALE + LUT_BIAS;\n	return uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n	float l = length( f );\n	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n	float x = dot( v1, v2 );\n	float y = abs( x );\n	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n	float b = 3.4175940 + ( 4.1616724 + y ) * y;\n	float v = a / b;\n	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n	return cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n	vec3 lightNormal = cross( v1, v2 );\n	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n	vec3 T1, T2;\n	T1 = normalize( V - N * dot( V, N ) );\n	T2 = - cross( N, T1 );\n	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n	vec3 coords[ 4 ];\n	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n	coords[ 0 ] = normalize( coords[ 0 ] );\n	coords[ 1 ] = normalize( coords[ 1 ] );\n	coords[ 2 ] = normalize( coords[ 2 ] );\n	coords[ 3 ] = normalize( coords[ 3 ] );\n	vec3 vectorFormFactor = vec3( 0.0 );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n	return vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n	float alpha = pow2( roughness );\n	float invAlpha = 1.0 / alpha;\n	float cos2h = dotNH * dotNH;\n	float sin2h = max( 1.0 - cos2h, 0.0078125 );\n	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float D = D_Charlie( sheenRoughness, dotNH );\n	float V = V_Neubelt( dotNV, dotNL );\n	return sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float r2 = roughness * roughness;\n	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n	return saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n	vec4 r = roughness * c0 + c1;\n	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n	return fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	return specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	#ifdef USE_IRIDESCENCE\n		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n	#else\n		vec3 Fr = specularColor;\n	#endif\n	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n	float Ess = fab.x + fab.y;\n	float Ems = 1.0 - Ess;\n	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n	singleScatter += FssEss;\n	multiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n		vec3 normal = geometryNormal;\n		vec3 viewDir = geometryViewDir;\n		vec3 position = geometryPosition;\n		vec3 lightPos = rectAreaLight.position;\n		vec3 halfWidth = rectAreaLight.halfWidth;\n		vec3 halfHeight = rectAreaLight.halfHeight;\n		vec3 lightColor = rectAreaLight.color;\n		float roughness = material.roughness;\n		vec3 rectCoords[ 4 ];\n		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n		vec2 uv = LTC_Uv( normal, viewDir, roughness );\n		vec4 t1 = texture2D( ltc_1, uv );\n		vec4 t2 = texture2D( ltc_2, uv );\n		mat3 mInv = mat3(\n			vec3( t1.x, 0, t1.y ),\n			vec3(    0, 1,    0 ),\n			vec3( t1.z, 0, t1.w )\n		);\n		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n	}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifdef USE_CLEARCOAT\n		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n		vec3 ccIrradiance = dotNLcc * directLight.color;\n		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n	#endif\n	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n	#ifdef USE_CLEARCOAT\n		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n	#endif\n	vec3 singleScattering = vec3( 0.0 );\n	vec3 multiScattering = vec3( 0.0 );\n	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n	#else\n		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n	#endif\n	vec3 totalScattering = singleScattering + multiScattering;\n	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n	reflectedLight.indirectSpecular += radiance * singleScattering;\n	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct				RE_Direct_Physical\n#define RE_Direct_RectArea		RE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular		RE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}";
    lights_fragment_begin = "\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n	geometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n	float dotNVi = saturate( dot( normal, geometryViewDir ) );\n	if ( material.iridescenceThickness == 0.0 ) {\n		material.iridescence = 0.0;\n	} else {\n		material.iridescence = saturate( material.iridescence );\n	}\n	if ( material.iridescence > 0.0 ) {\n		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n	}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n	PointLight pointLight;\n	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		pointLight = pointLights[ i ];\n		getPointLightInfo( pointLight, geometryPosition, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n		pointLightShadow = pointLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n	SpotLight spotLight;\n	vec4 spotColor;\n	vec3 spotLightCoord;\n	bool inSpotLightMap;\n	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		spotLight = spotLights[ i ];\n		getSpotLightInfo( spotLight, geometryPosition, directLight );\n		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n		#else\n		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#endif\n		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n		#endif\n		#undef SPOT_LIGHT_MAP_INDEX\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		spotLightShadow = spotLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n	DirectionalLight directionalLight;\n	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		directionalLight = directionalLights[ i ];\n		getDirectionalLightInfo( directionalLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n		directionalLightShadow = directionalLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n	RectAreaLight rectAreaLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n		rectAreaLight = rectAreaLights[ i ];\n		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n	vec3 iblIrradiance = vec3( 0.0 );\n	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n	#if defined( USE_LIGHT_PROBES )\n		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n	#endif\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if defined( RE_IndirectSpecular )\n	vec3 radiance = vec3( 0.0 );\n	vec3 clearcoatRadiance = vec3( 0.0 );\n#endif";
    lights_fragment_maps = "#if defined( RE_IndirectDiffuse )\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n		irradiance += lightMapIrradiance;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n		iblIrradiance += getIBLIrradiance( geometryNormal );\n	#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n	#ifdef USE_ANISOTROPY\n		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n	#else\n		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n	#endif\n	#ifdef USE_CLEARCOAT\n		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n	#endif\n#endif";
    lights_fragment_end = "#if defined( RE_IndirectDiffuse )\n	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif";
    logdepthbuf_fragment = "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif";
    logdepthbuf_pars_fragment = "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	uniform float logDepthBufFC;\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif";
    logdepthbuf_pars_vertex = "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif";
    logdepthbuf_vertex = "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	vFragDepth = 1.0 + gl_Position.w;\n	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif";
    map_fragment = "#ifdef USE_MAP\n	vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n	#endif\n	diffuseColor *= sampledDiffuseColor;\n#endif";
    map_pars_fragment = "#ifdef USE_MAP\n	uniform sampler2D map;\n#endif";
    map_particle_fragment = "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	#if defined( USE_POINTS_UV )\n		vec2 uv = vUv;\n	#else\n		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n	#endif\n#endif\n#ifdef USE_MAP\n	diffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif";
    map_particle_pars_fragment = "#if defined( USE_POINTS_UV )\n	varying vec2 vUv;\n#else\n	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n		uniform mat3 uvTransform;\n	#endif\n#endif\n#ifdef USE_MAP\n	uniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif";
    metalnessmap_fragment = "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n	metalnessFactor *= texelMetalness.b;\n#endif";
    metalnessmap_pars_fragment = "#ifdef USE_METALNESSMAP\n	uniform sampler2D metalnessMap;\n#endif";
    morphinstance_vertex = "#ifdef USE_INSTANCING_MORPH\n	float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n	}\n#endif";
    morphcolor_vertex = "#if defined( USE_MORPHCOLORS )\n	vColor *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		#if defined( USE_COLOR_ALPHA )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n		#elif defined( USE_COLOR )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n		#endif\n	}\n#endif";
    morphnormal_vertex = "#ifdef USE_MORPHNORMALS\n	objectNormal *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif";
    morphtarget_pars_vertex = "#ifdef USE_MORPHTARGETS\n	#ifndef USE_INSTANCING_MORPH\n		uniform float morphTargetBaseInfluence;\n		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	#endif\n	uniform sampler2DArray morphTargetsTexture;\n	uniform ivec2 morphTargetsTextureSize;\n	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n		int y = texelIndex / morphTargetsTextureSize.x;\n		int x = texelIndex - y * morphTargetsTextureSize.x;\n		ivec3 morphUV = ivec3( x, y, morphTargetIndex );\n		return texelFetch( morphTargetsTexture, morphUV, 0 );\n	}\n#endif";
    morphtarget_vertex = "#ifdef USE_MORPHTARGETS\n	transformed *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif";
    normal_fragment_begin = "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n	vec3 fdx = dFdx( vViewPosition );\n	vec3 fdy = dFdy( vViewPosition );\n	vec3 normal = normalize( cross( fdx, fdy ) );\n#else\n	vec3 normal = normalize( vNormal );\n	#ifdef DOUBLE_SIDED\n		normal *= faceDirection;\n	#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n	#ifdef USE_TANGENT\n		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn = getTangentFrame( - vViewPosition, normal,\n		#if defined( USE_NORMALMAP )\n			vNormalMapUv\n		#elif defined( USE_CLEARCOAT_NORMALMAP )\n			vClearcoatNormalMapUv\n		#else\n			vUv\n		#endif\n		);\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn[0] *= faceDirection;\n		tbn[1] *= faceDirection;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	#ifdef USE_TANGENT\n		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn2[0] *= faceDirection;\n		tbn2[1] *= faceDirection;\n	#endif\n#endif\nvec3 nonPerturbedNormal = normal;";
    normal_fragment_maps = "#ifdef USE_NORMALMAP_OBJECTSPACE\n	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#ifdef FLIP_SIDED\n		normal = - normal;\n	#endif\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	normal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	mapN.xy *= normalScale;\n	normal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif";
    normal_pars_fragment = "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif";
    normal_pars_vertex = "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif";
    normal_vertex = "#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n	#endif\n#endif";
    normalmap_pars_fragment = "#ifdef USE_NORMALMAP\n	uniform sampler2D normalMap;\n	uniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n	uniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n		vec3 q0 = dFdx( eye_pos.xyz );\n		vec3 q1 = dFdy( eye_pos.xyz );\n		vec2 st0 = dFdx( uv.st );\n		vec2 st1 = dFdy( uv.st );\n		vec3 N = surf_norm;\n		vec3 q1perp = cross( q1, N );\n		vec3 q0perp = cross( N, q0 );\n		vec3 T = q1perp * st0.x + q0perp * st1.x;\n		vec3 B = q1perp * st0.y + q0perp * st1.y;\n		float det = max( dot( T, T ), dot( B, B ) );\n		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n		return mat3( T * scale, B * scale, N );\n	}\n#endif";
    clearcoat_normal_fragment_begin = "#ifdef USE_CLEARCOAT\n	vec3 clearcoatNormal = nonPerturbedNormal;\n#endif";
    clearcoat_normal_fragment_maps = "#ifdef USE_CLEARCOAT_NORMALMAP\n	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n	clearcoatMapN.xy *= clearcoatNormalScale;\n	clearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif";
    clearcoat_pars_fragment = "#ifdef USE_CLEARCOATMAP\n	uniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform sampler2D clearcoatNormalMap;\n	uniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform sampler2D clearcoatRoughnessMap;\n#endif";
    iridescence_pars_fragment = "#ifdef USE_IRIDESCENCEMAP\n	uniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform sampler2D iridescenceThicknessMap;\n#endif";
    opaque_fragment = "#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );";
    packing = "vec3 packNormalToRGB( const in vec3 normal ) {\n	return normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n	return 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n	if( v <= 0.0 )\n		return vec4( 0., 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec4( 1., 1., 1., 1. );\n	float vuf;\n	float af = modf( v * PackFactors.a, vuf );\n	float bf = modf( vuf * ShiftRight8, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n	if( v <= 0.0 )\n		return vec3( 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec3( 1., 1., 1. );\n	float vuf;\n	float bf = modf( v * PackFactors.b, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n	if( v <= 0.0 )\n		return vec2( 0., 0. );\n	if( v >= 1.0 )\n		return vec2( 1., 1. );\n	float vuf;\n	float gf = modf( v * 256., vuf );\n	return vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n	return dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n	return dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return ( near * far ) / ( ( far - near ) * depth - far );\n}";
    premultiplied_alpha_fragment = "#ifdef PREMULTIPLIED_ALPHA\n	gl_FragColor.rgb *= gl_FragColor.a;\n#endif";
    project_vertex = "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n	mvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n	mvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;";
    dithering_fragment = "#ifdef DITHERING\n	gl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif";
    dithering_pars_fragment = "#ifdef DITHERING\n	vec3 dithering( vec3 color ) {\n		float grid_position = rand( gl_FragCoord.xy );\n		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n		return color + dither_shift_RGB;\n	}\n#endif";
    roughnessmap_fragment = "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n	roughnessFactor *= texelRoughness.g;\n#endif";
    roughnessmap_pars_fragment = "#ifdef USE_ROUGHNESSMAP\n	uniform sampler2D roughnessMap;\n#endif";
    shadowmap_pars_fragment = "#if NUM_SPOT_LIGHT_COORDS > 0\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );\n		#ifdef USE_REVERSED_DEPTH_BUFFER\n			return step( depth, compare );\n		#else\n			return step( compare, depth );\n		#endif\n	}\n	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n		return unpackRGBATo2Half( texture2D( shadow, uv ) );\n	}\n	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {\n		float occlusion = 1.0;\n		vec2 distribution = texture2DDistribution( shadow, uv );\n		#ifdef USE_REVERSED_DEPTH_BUFFER\n			float hard_shadow = step( distribution.x, compare );\n		#else\n			float hard_shadow = step( compare, distribution.x );\n		#endif\n		if ( hard_shadow != 1.0 ) {\n			float distance = compare - distribution.x;\n			float variance = max( 0.00000, distribution.y * distribution.y );\n			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n		}\n		return occlusion;\n	}\n	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n		float shadow = 1.0;\n		shadowCoord.xyz /= shadowCoord.w;\n		shadowCoord.z += shadowBias;\n		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n		if ( frustumTest ) {\n		#if defined( SHADOWMAP_TYPE_PCF )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx0 = - texelSize.x * shadowRadius;\n			float dy0 = - texelSize.y * shadowRadius;\n			float dx1 = + texelSize.x * shadowRadius;\n			float dy1 = + texelSize.y * shadowRadius;\n			float dx2 = dx0 / 2.0;\n			float dy2 = dy0 / 2.0;\n			float dx3 = dx1 / 2.0;\n			float dy3 = dy1 / 2.0;\n			shadow = (\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n			) * ( 1.0 / 17.0 );\n		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx = texelSize.x;\n			float dy = texelSize.y;\n			vec2 uv = shadowCoord.xy;\n			vec2 f = fract( uv * shadowMapSize + 0.5 );\n			uv -= f * texelSize;\n			shadow = (\n				texture2DCompare( shadowMap, uv, shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n						  f.x ),\n					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n						  f.x ),\n					 f.y )\n			) * ( 1.0 / 9.0 );\n		#elif defined( SHADOWMAP_TYPE_VSM )\n			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#else\n			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	vec2 cubeToUV( vec3 v, float texelSizeY ) {\n		vec3 absV = abs( v );\n		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n		absV *= scaleToCube;\n		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n		vec2 planar = v.xy;\n		float almostATexel = 1.5 * texelSizeY;\n		float almostOne = 1.0 - almostATexel;\n		if ( absV.z >= almostOne ) {\n			if ( v.z > 0.0 )\n				planar.x = 4.0 - v.x;\n		} else if ( absV.x >= almostOne ) {\n			float signX = sign( v.x );\n			planar.x = v.z * signX + 2.0 * signX;\n		} else if ( absV.y >= almostOne ) {\n			float signY = sign( v.y );\n			planar.x = v.x + 2.0 * signY + 2.0;\n			planar.y = v.z * signY - 2.0;\n		}\n		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n	}\n	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		\n		float lightToPositionLength = length( lightToPosition );\n		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {\n			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;\n			vec3 bd3D = normalize( lightToPosition );\n			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n				shadow = (\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n				) * ( 1.0 / 9.0 );\n			#else\n				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n			#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n#endif";
    shadowmap_pars_vertex = "#if NUM_SPOT_LIGHT_COORDS > 0\n	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n#endif";
    shadowmap_vertex = "#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n	vec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n		shadowWorldPosition = worldPosition;\n		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n		#endif\n		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n#endif";
    shadowmask_pars_fragment = "float getShadowMask() {\n	float shadow = 1.0;\n	#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		directionalLight = directionalLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		spotLight = spotLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		pointLight = pointLightShadows[ i ];\n		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#endif\n	return shadow;\n}";
    skinbase_vertex = "#ifdef USE_SKINNING\n	mat4 boneMatX = getBoneMatrix( skinIndex.x );\n	mat4 boneMatY = getBoneMatrix( skinIndex.y );\n	mat4 boneMatZ = getBoneMatrix( skinIndex.z );\n	mat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif";
    skinning_pars_vertex = "#ifdef USE_SKINNING\n	uniform mat4 bindMatrix;\n	uniform mat4 bindMatrixInverse;\n	uniform highp sampler2D boneTexture;\n	mat4 getBoneMatrix( const in float i ) {\n		int size = textureSize( boneTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n#endif";
    skinning_vertex = "#ifdef USE_SKINNING\n	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n	vec4 skinned = vec4( 0.0 );\n	skinned += boneMatX * skinVertex * skinWeight.x;\n	skinned += boneMatY * skinVertex * skinWeight.y;\n	skinned += boneMatZ * skinVertex * skinWeight.z;\n	skinned += boneMatW * skinVertex * skinWeight.w;\n	transformed = ( bindMatrixInverse * skinned ).xyz;\n#endif";
    skinnormal_vertex = "#ifdef USE_SKINNING\n	mat4 skinMatrix = mat4( 0.0 );\n	skinMatrix += skinWeight.x * boneMatX;\n	skinMatrix += skinWeight.y * boneMatY;\n	skinMatrix += skinWeight.z * boneMatZ;\n	skinMatrix += skinWeight.w * boneMatW;\n	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n	#ifdef USE_TANGENT\n		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#endif\n#endif";
    specularmap_fragment = "float specularStrength;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n	specularStrength = texelSpecular.r;\n#else\n	specularStrength = 1.0;\n#endif";
    specularmap_pars_fragment = "#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif";
    tonemapping_fragment = "#if defined( TONE_MAPPING )\n	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif";
    tonemapping_pars_fragment = "#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n	return saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	return saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	color = max( vec3( 0.0 ), color - 0.004 );\n	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n	return a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n	const mat3 ACESInputMat = mat3(\n		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),\n		vec3( 0.04823, 0.01566, 0.83777 )\n	);\n	const mat3 ACESOutputMat = mat3(\n		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),\n		vec3( -0.07367, -0.00605,  1.07602 )\n	);\n	color *= toneMappingExposure / 0.6;\n	color = ACESInputMat * color;\n	color = RRTAndODTFit( color );\n	color = ACESOutputMat * color;\n	return saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n	vec3( 1.6605, - 0.1246, - 0.0182 ),\n	vec3( - 0.5876, 1.1329, - 0.1006 ),\n	vec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n	vec3( 0.6274, 0.0691, 0.0164 ),\n	vec3( 0.3293, 0.9195, 0.0880 ),\n	vec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n	vec3 x2 = x * x;\n	vec3 x4 = x2 * x2;\n	return + 15.5 * x4 * x2\n		- 40.14 * x4 * x\n		+ 31.96 * x4\n		- 6.868 * x2 * x\n		+ 0.4298 * x2\n		+ 0.1191 * x\n		- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n	const mat3 AgXInsetMatrix = mat3(\n		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n	);\n	const mat3 AgXOutsetMatrix = mat3(\n		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n	);\n	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;\n	color *= toneMappingExposure;\n	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n	color = AgXInsetMatrix * color;\n	color = max( color, 1e-10 );	color = log2( color );\n	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n	color = clamp( color, 0.0, 1.0 );\n	color = agxDefaultContrastApprox( color );\n	color = AgXOutsetMatrix * color;\n	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n	color = clamp( color, 0.0, 1.0 );\n	return color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n	const float StartCompression = 0.8 - 0.04;\n	const float Desaturation = 0.15;\n	color *= toneMappingExposure;\n	float x = min( color.r, min( color.g, color.b ) );\n	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n	color -= offset;\n	float peak = max( color.r, max( color.g, color.b ) );\n	if ( peak < StartCompression ) return color;\n	float d = 1. - StartCompression;\n	float newPeak = 1. - d * d / ( peak + d - StartCompression );\n	color *= newPeak / peak;\n	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n	return mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }";
    transmission_fragment = "#ifdef USE_TRANSMISSION\n	material.transmission = transmission;\n	material.transmissionAlpha = 1.0;\n	material.thickness = thickness;\n	material.attenuationDistance = attenuationDistance;\n	material.attenuationColor = attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n	#endif\n	vec3 pos = vWorldPosition;\n	vec3 v = normalize( cameraPosition - pos );\n	vec3 n = inverseTransformDirection( normal, viewMatrix );\n	vec4 transmitted = getIBLVolumeRefraction(\n		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n		material.attenuationColor, material.attenuationDistance );\n	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif";
    transmission_pars_fragment = "#ifdef USE_TRANSMISSION\n	uniform float transmission;\n	uniform float thickness;\n	uniform float attenuationDistance;\n	uniform vec3 attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		uniform sampler2D transmissionMap;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		uniform sampler2D thicknessMap;\n	#endif\n	uniform vec2 transmissionSamplerSize;\n	uniform sampler2D transmissionSamplerMap;\n	uniform mat4 modelMatrix;\n	uniform mat4 projectionMatrix;\n	varying vec3 vWorldPosition;\n	float w0( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n	}\n	float w1( float a ) {\n		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n	}\n	float w2( float a ){\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n	}\n	float w3( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * a * a );\n	}\n	float g0( float a ) {\n		return w0( a ) + w1( a );\n	}\n	float g1( float a ) {\n		return w2( a ) + w3( a );\n	}\n	float h0( float a ) {\n		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n	}\n	float h1( float a ) {\n		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n	}\n	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n		uv = uv * texelSize.zw + 0.5;\n		vec2 iuv = floor( uv );\n		vec2 fuv = fract( uv );\n		float g0x = g0( fuv.x );\n		float g1x = g1( fuv.x );\n		float h0x = h0( fuv.x );\n		float h1x = h1( fuv.x );\n		float h0y = h0( fuv.y );\n		float h1y = h1( fuv.y );\n		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n	}\n	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n		vec2 fLodSizeInv = 1.0 / fLodSize;\n		vec2 cLodSizeInv = 1.0 / cLodSize;\n		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n		return mix( fSample, cSample, fract( lod ) );\n	}\n	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n		vec3 modelScale;\n		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n		return normalize( refractionVector ) * thickness * modelScale;\n	}\n	float applyIorToRoughness( const in float roughness, const in float ior ) {\n		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n	}\n	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n	}\n	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n		if ( isinf( attenuationDistance ) ) {\n			return vec3( 1.0 );\n		} else {\n			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;\n		}\n	}\n	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n		const in vec3 attenuationColor, const in float attenuationDistance ) {\n		vec4 transmittedLight;\n		vec3 transmittance;\n		#ifdef USE_DISPERSION\n			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n			for ( int i = 0; i < 3; i ++ ) {\n				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n				vec3 refractedRayExit = position + transmissionRay;\n				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n				vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n				refractionCoords += 1.0;\n				refractionCoords /= 2.0;\n				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n				transmittedLight[ i ] = transmissionSample[ i ];\n				transmittedLight.a += transmissionSample.a;\n				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n			}\n			transmittedLight.a /= 3.0;\n		#else\n			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n			vec3 refractedRayExit = position + transmissionRay;\n			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n			vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n			refractionCoords += 1.0;\n			refractionCoords /= 2.0;\n			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n		#endif\n		vec3 attenuatedColor = transmittance * transmittedLight.rgb;\n		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n	}\n#endif";
    uv_pars_fragment = "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif";
    uv_pars_vertex = "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	uniform mat3 mapTransform;\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform mat3 alphaMapTransform;\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	uniform mat3 lightMapTransform;\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	uniform mat3 aoMapTransform;\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	uniform mat3 bumpMapTransform;\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	uniform mat3 normalMapTransform;\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	uniform mat3 displacementMapTransform;\n	varying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	uniform mat3 emissiveMapTransform;\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	uniform mat3 metalnessMapTransform;\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	uniform mat3 roughnessMapTransform;\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	uniform mat3 anisotropyMapTransform;\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	uniform mat3 clearcoatMapTransform;\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform mat3 clearcoatNormalMapTransform;\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform mat3 clearcoatRoughnessMapTransform;\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	uniform mat3 sheenColorMapTransform;\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	uniform mat3 sheenRoughnessMapTransform;\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	uniform mat3 iridescenceMapTransform;\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform mat3 iridescenceThicknessMapTransform;\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	uniform mat3 specularMapTransform;\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	uniform mat3 specularColorMapTransform;\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	uniform mat3 specularIntensityMapTransform;\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif";
    uv_vertex = "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	vUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif";
    worldpos_vertex = "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n	vec4 worldPosition = vec4( transformed, 1.0 );\n	#ifdef USE_BATCHING\n		worldPosition = batchingMatrix * worldPosition;\n	#endif\n	#ifdef USE_INSTANCING\n		worldPosition = instanceMatrix * worldPosition;\n	#endif\n	worldPosition = modelMatrix * worldPosition;\n#endif";
    vertex$h = "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}";
    fragment$h = "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}";
    vertex$g = "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}";
    fragment$g = "#ifdef ENVMAP_TYPE_CUBE\n	uniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n	uniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n	#elif defined( ENVMAP_TYPE_CUBE_UV )\n		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );\n	#else\n		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}";
    vertex$f = "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}";
    fragment$f = "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}";
    vertex$e = "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}";
    fragment$e = "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];\n	#else\n		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;\n	#endif\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#elif DEPTH_PACKING == 3202\n		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n	#elif DEPTH_PACKING == 3203\n		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n	#endif\n}";
    vertex$d = "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}";
    fragment$d = "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = packDepthToRGBA( dist );\n}";
    vertex$c = "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}";
    fragment$c = "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}";
    vertex$b = "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}";
    fragment$b = "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}";
    vertex$a = "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}";
    fragment$a = "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
    vertex$9 = "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}";
    fragment$9 = "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
    vertex$8 = "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}";
    fragment$8 = "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
    vertex$7 = "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}";
    fragment$7 = "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}";
    vertex$6 = "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}";
    fragment$6 = "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
    vertex$5 = "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}";
    fragment$5 = "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
    vertex$4 = "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}";
    fragment$4 = "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}";
    vertex$3 = "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}";
    fragment$3 = "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}";
    vertex$2 = "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}";
    fragment$2 = "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}";
    vertex$1 = "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix[ 3 ];\n	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}";
    fragment$1 = "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}";
    ShaderChunk = {
      alphahash_fragment,
      alphahash_pars_fragment,
      alphamap_fragment,
      alphamap_pars_fragment,
      alphatest_fragment,
      alphatest_pars_fragment,
      aomap_fragment,
      aomap_pars_fragment,
      batching_pars_vertex,
      batching_vertex,
      begin_vertex,
      beginnormal_vertex,
      bsdfs,
      iridescence_fragment,
      bumpmap_pars_fragment,
      clipping_planes_fragment,
      clipping_planes_pars_fragment,
      clipping_planes_pars_vertex,
      clipping_planes_vertex,
      color_fragment,
      color_pars_fragment,
      color_pars_vertex,
      color_vertex,
      common,
      cube_uv_reflection_fragment,
      defaultnormal_vertex,
      displacementmap_pars_vertex,
      displacementmap_vertex,
      emissivemap_fragment,
      emissivemap_pars_fragment,
      colorspace_fragment,
      colorspace_pars_fragment,
      envmap_fragment,
      envmap_common_pars_fragment,
      envmap_pars_fragment,
      envmap_pars_vertex,
      envmap_physical_pars_fragment,
      envmap_vertex,
      fog_vertex,
      fog_pars_vertex,
      fog_fragment,
      fog_pars_fragment,
      gradientmap_pars_fragment,
      lightmap_pars_fragment,
      lights_lambert_fragment,
      lights_lambert_pars_fragment,
      lights_pars_begin,
      lights_toon_fragment,
      lights_toon_pars_fragment,
      lights_phong_fragment,
      lights_phong_pars_fragment,
      lights_physical_fragment,
      lights_physical_pars_fragment,
      lights_fragment_begin,
      lights_fragment_maps,
      lights_fragment_end,
      logdepthbuf_fragment,
      logdepthbuf_pars_fragment,
      logdepthbuf_pars_vertex,
      logdepthbuf_vertex,
      map_fragment,
      map_pars_fragment,
      map_particle_fragment,
      map_particle_pars_fragment,
      metalnessmap_fragment,
      metalnessmap_pars_fragment,
      morphinstance_vertex,
      morphcolor_vertex,
      morphnormal_vertex,
      morphtarget_pars_vertex,
      morphtarget_vertex,
      normal_fragment_begin,
      normal_fragment_maps,
      normal_pars_fragment,
      normal_pars_vertex,
      normal_vertex,
      normalmap_pars_fragment,
      clearcoat_normal_fragment_begin,
      clearcoat_normal_fragment_maps,
      clearcoat_pars_fragment,
      iridescence_pars_fragment,
      opaque_fragment,
      packing,
      premultiplied_alpha_fragment,
      project_vertex,
      dithering_fragment,
      dithering_pars_fragment,
      roughnessmap_fragment,
      roughnessmap_pars_fragment,
      shadowmap_pars_fragment,
      shadowmap_pars_vertex,
      shadowmap_vertex,
      shadowmask_pars_fragment,
      skinbase_vertex,
      skinning_pars_vertex,
      skinning_vertex,
      skinnormal_vertex,
      specularmap_fragment,
      specularmap_pars_fragment,
      tonemapping_fragment,
      tonemapping_pars_fragment,
      transmission_fragment,
      transmission_pars_fragment,
      uv_pars_fragment,
      uv_pars_vertex,
      uv_vertex,
      worldpos_vertex,
      background_vert: vertex$h,
      background_frag: fragment$h,
      backgroundCube_vert: vertex$g,
      backgroundCube_frag: fragment$g,
      cube_vert: vertex$f,
      cube_frag: fragment$f,
      depth_vert: vertex$e,
      depth_frag: fragment$e,
      distanceRGBA_vert: vertex$d,
      distanceRGBA_frag: fragment$d,
      equirect_vert: vertex$c,
      equirect_frag: fragment$c,
      linedashed_vert: vertex$b,
      linedashed_frag: fragment$b,
      meshbasic_vert: vertex$a,
      meshbasic_frag: fragment$a,
      meshlambert_vert: vertex$9,
      meshlambert_frag: fragment$9,
      meshmatcap_vert: vertex$8,
      meshmatcap_frag: fragment$8,
      meshnormal_vert: vertex$7,
      meshnormal_frag: fragment$7,
      meshphong_vert: vertex$6,
      meshphong_frag: fragment$6,
      meshphysical_vert: vertex$5,
      meshphysical_frag: fragment$5,
      meshtoon_vert: vertex$4,
      meshtoon_frag: fragment$4,
      points_vert: vertex$3,
      points_frag: fragment$3,
      shadow_vert: vertex$2,
      shadow_frag: fragment$2,
      sprite_vert: vertex$1,
      sprite_frag: fragment$1
    };
    UniformsLib = {
      common: {
        diffuse: { value: /* @__PURE__ */ new Color(16777215) },
        opacity: { value: 1 },
        map: { value: null },
        mapTransform: { value: /* @__PURE__ */ new Matrix3() },
        alphaMap: { value: null },
        alphaMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        alphaTest: { value: 0 }
      },
      specularmap: {
        specularMap: { value: null },
        specularMapTransform: { value: /* @__PURE__ */ new Matrix3() }
      },
      envmap: {
        envMap: { value: null },
        envMapRotation: { value: /* @__PURE__ */ new Matrix3() },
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
        aoMapTransform: { value: /* @__PURE__ */ new Matrix3() }
      },
      lightmap: {
        lightMap: { value: null },
        lightMapIntensity: { value: 1 },
        lightMapTransform: { value: /* @__PURE__ */ new Matrix3() }
      },
      bumpmap: {
        bumpMap: { value: null },
        bumpMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        bumpScale: { value: 1 }
      },
      normalmap: {
        normalMap: { value: null },
        normalMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        normalScale: { value: /* @__PURE__ */ new Vector2(1, 1) }
      },
      displacementmap: {
        displacementMap: { value: null },
        displacementMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        displacementScale: { value: 1 },
        displacementBias: { value: 0 }
      },
      emissivemap: {
        emissiveMap: { value: null },
        emissiveMapTransform: { value: /* @__PURE__ */ new Matrix3() }
      },
      metalnessmap: {
        metalnessMap: { value: null },
        metalnessMapTransform: { value: /* @__PURE__ */ new Matrix3() }
      },
      roughnessmap: {
        roughnessMap: { value: null },
        roughnessMapTransform: { value: /* @__PURE__ */ new Matrix3() }
      },
      gradientmap: {
        gradientMap: { value: null }
      },
      fog: {
        fogDensity: { value: 25e-5 },
        fogNear: { value: 1 },
        fogFar: { value: 2e3 },
        fogColor: { value: /* @__PURE__ */ new Color(16777215) }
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
        diffuse: { value: /* @__PURE__ */ new Color(16777215) },
        opacity: { value: 1 },
        size: { value: 1 },
        scale: { value: 1 },
        map: { value: null },
        alphaMap: { value: null },
        alphaMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        alphaTest: { value: 0 },
        uvTransform: { value: /* @__PURE__ */ new Matrix3() }
      },
      sprite: {
        diffuse: { value: /* @__PURE__ */ new Color(16777215) },
        opacity: { value: 1 },
        center: { value: /* @__PURE__ */ new Vector2(0.5, 0.5) },
        rotation: { value: 0 },
        map: { value: null },
        mapTransform: { value: /* @__PURE__ */ new Matrix3() },
        alphaMap: { value: null },
        alphaMapTransform: { value: /* @__PURE__ */ new Matrix3() },
        alphaTest: { value: 0 }
      }
    };
    ShaderLib = {
      basic: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.common,
          UniformsLib.specularmap,
          UniformsLib.envmap,
          UniformsLib.aomap,
          UniformsLib.lightmap,
          UniformsLib.fog
        ]),
        vertexShader: ShaderChunk.meshbasic_vert,
        fragmentShader: ShaderChunk.meshbasic_frag
      },
      lambert: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.common,
          UniformsLib.specularmap,
          UniformsLib.envmap,
          UniformsLib.aomap,
          UniformsLib.lightmap,
          UniformsLib.emissivemap,
          UniformsLib.bumpmap,
          UniformsLib.normalmap,
          UniformsLib.displacementmap,
          UniformsLib.fog,
          UniformsLib.lights,
          {
            emissive: { value: /* @__PURE__ */ new Color(0) }
          }
        ]),
        vertexShader: ShaderChunk.meshlambert_vert,
        fragmentShader: ShaderChunk.meshlambert_frag
      },
      phong: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.common,
          UniformsLib.specularmap,
          UniformsLib.envmap,
          UniformsLib.aomap,
          UniformsLib.lightmap,
          UniformsLib.emissivemap,
          UniformsLib.bumpmap,
          UniformsLib.normalmap,
          UniformsLib.displacementmap,
          UniformsLib.fog,
          UniformsLib.lights,
          {
            emissive: { value: /* @__PURE__ */ new Color(0) },
            specular: { value: /* @__PURE__ */ new Color(1118481) },
            shininess: { value: 30 }
          }
        ]),
        vertexShader: ShaderChunk.meshphong_vert,
        fragmentShader: ShaderChunk.meshphong_frag
      },
      standard: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.common,
          UniformsLib.envmap,
          UniformsLib.aomap,
          UniformsLib.lightmap,
          UniformsLib.emissivemap,
          UniformsLib.bumpmap,
          UniformsLib.normalmap,
          UniformsLib.displacementmap,
          UniformsLib.roughnessmap,
          UniformsLib.metalnessmap,
          UniformsLib.fog,
          UniformsLib.lights,
          {
            emissive: { value: /* @__PURE__ */ new Color(0) },
            roughness: { value: 1 },
            metalness: { value: 0 },
            envMapIntensity: { value: 1 }
          }
        ]),
        vertexShader: ShaderChunk.meshphysical_vert,
        fragmentShader: ShaderChunk.meshphysical_frag
      },
      toon: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.common,
          UniformsLib.aomap,
          UniformsLib.lightmap,
          UniformsLib.emissivemap,
          UniformsLib.bumpmap,
          UniformsLib.normalmap,
          UniformsLib.displacementmap,
          UniformsLib.gradientmap,
          UniformsLib.fog,
          UniformsLib.lights,
          {
            emissive: { value: /* @__PURE__ */ new Color(0) }
          }
        ]),
        vertexShader: ShaderChunk.meshtoon_vert,
        fragmentShader: ShaderChunk.meshtoon_frag
      },
      matcap: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.common,
          UniformsLib.bumpmap,
          UniformsLib.normalmap,
          UniformsLib.displacementmap,
          UniformsLib.fog,
          {
            matcap: { value: null }
          }
        ]),
        vertexShader: ShaderChunk.meshmatcap_vert,
        fragmentShader: ShaderChunk.meshmatcap_frag
      },
      points: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.points,
          UniformsLib.fog
        ]),
        vertexShader: ShaderChunk.points_vert,
        fragmentShader: ShaderChunk.points_frag
      },
      dashed: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.common,
          UniformsLib.fog,
          {
            scale: { value: 1 },
            dashSize: { value: 1 },
            totalSize: { value: 2 }
          }
        ]),
        vertexShader: ShaderChunk.linedashed_vert,
        fragmentShader: ShaderChunk.linedashed_frag
      },
      depth: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.common,
          UniformsLib.displacementmap
        ]),
        vertexShader: ShaderChunk.depth_vert,
        fragmentShader: ShaderChunk.depth_frag
      },
      normal: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.common,
          UniformsLib.bumpmap,
          UniformsLib.normalmap,
          UniformsLib.displacementmap,
          {
            opacity: { value: 1 }
          }
        ]),
        vertexShader: ShaderChunk.meshnormal_vert,
        fragmentShader: ShaderChunk.meshnormal_frag
      },
      sprite: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.sprite,
          UniformsLib.fog
        ]),
        vertexShader: ShaderChunk.sprite_vert,
        fragmentShader: ShaderChunk.sprite_frag
      },
      background: {
        uniforms: {
          uvTransform: { value: /* @__PURE__ */ new Matrix3() },
          t2D: { value: null },
          backgroundIntensity: { value: 1 }
        },
        vertexShader: ShaderChunk.background_vert,
        fragmentShader: ShaderChunk.background_frag
      },
      backgroundCube: {
        uniforms: {
          envMap: { value: null },
          flipEnvMap: { value: -1 },
          backgroundBlurriness: { value: 0 },
          backgroundIntensity: { value: 1 },
          backgroundRotation: { value: /* @__PURE__ */ new Matrix3() }
        },
        vertexShader: ShaderChunk.backgroundCube_vert,
        fragmentShader: ShaderChunk.backgroundCube_frag
      },
      cube: {
        uniforms: {
          tCube: { value: null },
          tFlip: { value: -1 },
          opacity: { value: 1 }
        },
        vertexShader: ShaderChunk.cube_vert,
        fragmentShader: ShaderChunk.cube_frag
      },
      equirect: {
        uniforms: {
          tEquirect: { value: null }
        },
        vertexShader: ShaderChunk.equirect_vert,
        fragmentShader: ShaderChunk.equirect_frag
      },
      distanceRGBA: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.common,
          UniformsLib.displacementmap,
          {
            referencePosition: { value: /* @__PURE__ */ new Vector3() },
            nearDistance: { value: 1 },
            farDistance: { value: 1e3 }
          }
        ]),
        vertexShader: ShaderChunk.distanceRGBA_vert,
        fragmentShader: ShaderChunk.distanceRGBA_frag
      },
      shadow: {
        uniforms: /* @__PURE__ */ mergeUniforms([
          UniformsLib.lights,
          UniformsLib.fog,
          {
            color: { value: /* @__PURE__ */ new Color(0) },
            opacity: { value: 1 }
          }
        ]),
        vertexShader: ShaderChunk.shadow_vert,
        fragmentShader: ShaderChunk.shadow_frag
      }
    };
    ShaderLib.physical = {
      uniforms: /* @__PURE__ */ mergeUniforms([
        ShaderLib.standard.uniforms,
        {
          clearcoat: { value: 0 },
          clearcoatMap: { value: null },
          clearcoatMapTransform: { value: /* @__PURE__ */ new Matrix3() },
          clearcoatNormalMap: { value: null },
          clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Matrix3() },
          clearcoatNormalScale: { value: /* @__PURE__ */ new Vector2(1, 1) },
          clearcoatRoughness: { value: 0 },
          clearcoatRoughnessMap: { value: null },
          clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Matrix3() },
          dispersion: { value: 0 },
          iridescence: { value: 0 },
          iridescenceMap: { value: null },
          iridescenceMapTransform: { value: /* @__PURE__ */ new Matrix3() },
          iridescenceIOR: { value: 1.3 },
          iridescenceThicknessMinimum: { value: 100 },
          iridescenceThicknessMaximum: { value: 400 },
          iridescenceThicknessMap: { value: null },
          iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Matrix3() },
          sheen: { value: 0 },
          sheenColor: { value: /* @__PURE__ */ new Color(0) },
          sheenColorMap: { value: null },
          sheenColorMapTransform: { value: /* @__PURE__ */ new Matrix3() },
          sheenRoughness: { value: 1 },
          sheenRoughnessMap: { value: null },
          sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Matrix3() },
          transmission: { value: 0 },
          transmissionMap: { value: null },
          transmissionMapTransform: { value: /* @__PURE__ */ new Matrix3() },
          transmissionSamplerSize: { value: /* @__PURE__ */ new Vector2() },
          transmissionSamplerMap: { value: null },
          thickness: { value: 0 },
          thicknessMap: { value: null },
          thicknessMapTransform: { value: /* @__PURE__ */ new Matrix3() },
          attenuationDistance: { value: 0 },
          attenuationColor: { value: /* @__PURE__ */ new Color(0) },
          specularColor: { value: /* @__PURE__ */ new Color(1, 1, 1) },
          specularColorMap: { value: null },
          specularColorMapTransform: { value: /* @__PURE__ */ new Matrix3() },
          specularIntensity: { value: 1 },
          specularIntensityMap: { value: null },
          specularIntensityMapTransform: { value: /* @__PURE__ */ new Matrix3() },
          anisotropyVector: { value: /* @__PURE__ */ new Vector2() },
          anisotropyMap: { value: null },
          anisotropyMapTransform: { value: /* @__PURE__ */ new Matrix3() }
        }
      ]),
      vertexShader: ShaderChunk.meshphysical_vert,
      fragmentShader: ShaderChunk.meshphysical_frag
    };
    PHI = (1 + Math.sqrt(5)) / 2;
    INV_PHI = 1 / PHI;
    _axisDirections = [
      /* @__PURE__ */ new Vector3(-PHI, INV_PHI, 0),
      /* @__PURE__ */ new Vector3(PHI, INV_PHI, 0),
      /* @__PURE__ */ new Vector3(-INV_PHI, 0, PHI),
      /* @__PURE__ */ new Vector3(INV_PHI, 0, PHI),
      /* @__PURE__ */ new Vector3(0, PHI, -INV_PHI),
      /* @__PURE__ */ new Vector3(0, PHI, INV_PHI),
      /* @__PURE__ */ new Vector3(-1, 1, -1),
      /* @__PURE__ */ new Vector3(1, 1, -1),
      /* @__PURE__ */ new Vector3(-1, 1, 1),
      /* @__PURE__ */ new Vector3(1, 1, 1)
    ];
    mat4array = new Float32Array(16);
    mat3array = new Float32Array(9);
    mat2array = new Float32Array(4);
    reversedFuncs = {
      [NeverDepth]: AlwaysDepth,
      [LessDepth]: GreaterDepth,
      [EqualDepth]: NotEqualDepth,
      [LessEqualDepth]: GreaterEqualDepth,
      [AlwaysDepth]: NeverDepth,
      [GreaterDepth]: LessDepth,
      [NotEqualDepth]: EqualDepth,
      [GreaterEqualDepth]: LessEqualDepth
    };
  }
});

// src/profiles.ts
function smoothProfile(track, values, radius) {
  const end = track.length - 1;
  return track.map((point2, i) => {
    if (i === 0 || i === end) return values[i];
    let sum = 0, total = 0;
    const add = (y, x, ds) => {
      const w = ds * Math.max(0, 1 - ((x - point2.length) / radius) ** 2) ** 3;
      total += w;
      sum += (y - values[i]) * w;
    };
    const sample2 = (j) => {
      const ds = (track[Math.min(end, j + 1)].length - track[Math.max(0, j - 1)].length) / 2;
      add(values[j], track[j].length, ds);
      if (point2.length < radius) add(2 * values[0] - values[j], -track[j].length, ds);
      if (track[end].length - point2.length < radius) add(2 * values[end] - values[j], 2 * track[end].length - track[j].length, ds);
    };
    for (let j = i; j >= 0 && point2.length - track[j].length < radius; j--) sample2(j);
    for (let j = i + 1; j <= end && track[j].length - point2.length < radius; j++) sample2(j);
    return total ? values[i] + sum / total : values[i];
  });
}

// src/tunnels.ts
function arch(width, extra = 0) {
  const half = width * 0.51 + extra, shoulder = width * 0.25;
  const p = [[-half, -0.28]];
  for (let i = 0; i <= 12; i++) {
    const angle = Math.PI * i / 12;
    p.push([-half * Math.cos(angle), shoulder + (width * 0.4 + extra) * Math.sin(angle)]);
  }
  p.push([half, -0.28]);
  return p;
}
var portalY = (m2, p) => Math.max(0, height(m2, p.x, p.z)) + 0.2;
function boreRailSpan(r) {
  const half = (r.w ?? 16) * 0.5;
  const left = -half + (r.tunnelWays === "both" || r.tunnelWays === "foot" ? 3.5 : 1);
  const right = half - (r.tunnelWays === "both" || r.tunnelWays === "bike" ? 3.5 : 1);
  const count = r.boreTracks ?? clamp(Math.floor((right - left) / 5), 1, 4);
  return { count, pitch: Math.min(5.5, (right - left) / count), center: (left + right) * 0.5 };
}
function daylightRuns(length2) {
  const count = Math.floor(length2 / 42);
  return Array.from({ length: count }, (_, i) => {
    const d = (i + 1) * length2 / (count + 1);
    return [d - 5, d + 5];
  });
}
function cuts(m2) {
  const list = [];
  for (const r of m2.routes) {
    if (r.kind !== "tunnel") continue;
    const a = r.points[0], b = r.points.at(-1);
    const total = r.points.reduce((n, p, i) => i ? n + dist(p, r.points[i - 1]) : 0, 0);
    if (!total) continue;
    const grade2 = (portalY(m2, b) - portalY(m2, a)) / total;
    let y = portalY(m2, a), distance = 0;
    for (let i = 1; i < r.points.length; i++) {
      const start = r.points[i - 1], end = r.points[i], len = dist(start, end);
      if (!len) continue;
      const ux = (end.x - start.x) / len, uz = (end.z - start.z) / len;
      const along = ([x, , z]) => (x - start.x) * ux + (z - start.z) * uz;
      const lateral = ([x, , z]) => (z - start.z) * ux - (x - start.x) * uz;
      const base = y;
      const above = (p) => p[1] - base - grade2 * along(p);
      y += len * grade2;
      const bisector = (a2, b2) => {
        const l = dist(a2, b2);
        if (!l) return 0;
        const dx = (b2.x - a2.x) / l, dz = (b2.z - a2.z) / l;
        return clamp((ux * dz - uz * dx) / Math.max(1e-3, 1 + ux * dx + uz * dz), -1, 1);
      };
      const fromSlope = i > 1 ? bisector(r.points[i - 2], start) : 0;
      const toSlope = i + 1 < r.points.length ? bisector(end, r.points[i + 1]) : 0;
      const planes = [
        (p) => along(p) + fromSlope * lateral(p),
        (p) => len - along(p) - toSlope * lateral(p),
        (p) => above(p) + 0.14
      ];
      const d = 0.52 * r.w * Math.hypot(1, Math.max(Math.abs(fromSlope), Math.abs(toSlope)));
      if (r.openCuts) {
        const travelled = distance;
        distance += len;
        const reach = r.w * 0.51;
        for (const [a2, b2] of daylightRuns(total)) {
          const from = a2 - travelled, to = b2 - travelled;
          if (to <= 0 || from >= len) continue;
          const daylight = [...planes, (p) => reach - lateral(p), (p) => reach + lateral(p)];
          if (from > 0) daylight.push((p) => along(p) - from);
          if (to < len) daylight.push((p) => to - along(p));
          list.push({
            planes: daylight,
            minX: Math.min(start.x, end.x) - d,
            maxX: Math.max(start.x, end.x) + d,
            minZ: Math.min(start.z, end.z) - d,
            maxZ: Math.max(start.z, end.z) + d
          });
        }
      }
      const section = arch(r.w);
      for (let j = 1; j < section.length; j++) {
        const [u, h] = section[j - 1], [v, k] = section[j];
        planes.push((p) => (v - u) * (h - above(p)) + (k - h) * (lateral(p) - u));
      }
      list.push({
        planes,
        minX: Math.min(start.x, end.x) - d,
        maxX: Math.max(start.x, end.x) + d,
        minZ: Math.min(start.z, end.z) - d,
        maxZ: Math.max(start.z, end.z) + d
      });
    }
  }
  return list;
}
function subtract(poly, planes) {
  if (planes.some((test) => poly.every((v) => test(v.p) < 0))) return [poly];
  const kept = [];
  for (const test of planes) {
    const outside = [], inside2 = [];
    for (let j = 0; j < poly.length; j++) {
      const a = poly[j], b = poly[(j + 1) % poly.length], u = test(a.p), v = test(b.p);
      if (u <= 0) outside.push(a);
      if (u >= 0) inside2.push(a);
      if (u * v < 0) {
        const t = u / (u - v);
        const hit = { p: a.p.map((q, k) => lerp(q, b.p[k], t)), c: a.c.clone().lerp(b.c, t) };
        outside.push(hit);
        inside2.push(hit);
      }
    }
    if (outside.length >= 3) kept.push(outside);
    if (inside2.length < 3) break;
    poly = inside2;
  }
  return kept;
}
function cutFace(solids, a, b, c, ca, cb, cc, emit) {
  const minX = Math.min(a[0], b[0], c[0]), maxX = Math.max(a[0], b[0], c[0]);
  const minZ = Math.min(a[2], b[2], c[2]), maxZ = Math.max(a[2], b[2], c[2]);
  let pieces;
  for (const cut of solids) {
    if (maxX < cut.minX || minX > cut.maxX || maxZ < cut.minZ || minZ > cut.maxZ) continue;
    pieces ??= [
      [
        { p: a, c: ca },
        { p: b, c: cb },
        { p: c, c: cc }
      ]
    ];
    pieces = pieces.flatMap((poly) => subtract(poly, cut.planes));
  }
  if (!pieces) return false;
  for (const poly of pieces)
    for (let j = 2; j < poly.length; j++) {
      const [u, v, w] = [poly[0], poly[j - 1], poly[j]];
      if (Math.abs((v.p[0] - u.p[0]) * (w.p[2] - u.p[2]) - (v.p[2] - u.p[2]) * (w.p[0] - u.p[0])) > 1e-8)
        emit(u, v, w);
    }
  return true;
}

// src/beach.ts
var beachProfile = (p) => ({ width: p.width ?? 28, shelf: p.shelf ?? 24, drop: p.drop ?? 3 });
function mixBeach(a, b, t) {
  const left = beachProfile(a), right = beachProfile(b);
  return { width: lerp(left.width, right.width, t), shelf: lerp(left.shelf, right.shelf, t), drop: lerp(left.drop, right.drop, t) };
}
function beachSample(profile, distance, ground, unit3) {
  const span = ground < 0 ? profile.shelf : profile.width;
  const blend = clamp(1 - (distance - span) / Math.max(span * 0.32, STEP));
  const target = ground < 0 ? -Math.max(0.06 / unit3, profile.drop * Math.min(distance / span, 1.3)) : Math.min(ground, (0.14 + Math.min(3.2, distance * unit3 * 0.07)) / unit3);
  return { mix: blend * blend * (3 - 2 * blend), target };
}
function beachReach(a, b) {
  const left = beachProfile(a), right = beachProfile(b);
  const span = Math.max(left.width, left.shelf, right.width, right.shelf);
  return span + Math.max(span * 0.32, STEP);
}
function beachBand(a, b, pad2, x0, z0, step, nx, nz, visit) {
  const dx = b.x - a.x, dz = b.z - a.z;
  for (let j = Math.max(0, Math.ceil((Math.min(a.z, b.z) - pad2 - z0) / step)); j <= Math.min(nz, (Math.max(a.z, b.z) + pad2 - z0) / step); j++) {
    const z = z0 + j * step, za = z - a.z;
    const t0 = dz ? clamp((za - Math.sign(dz) * pad2) / dz) : 0;
    const t1 = dz ? clamp((za + Math.sign(dz) * pad2) / dz) : 1;
    const x1 = a.x + t0 * dx, x2 = a.x + t1 * dx;
    for (let i = Math.max(0, Math.ceil((Math.min(x1, x2) - pad2 - x0) / step)); i <= Math.min(nx, (Math.max(x1, x2) + pad2 - x0) / step); i++) visit(i, j);
  }
}
function beachCells(m2, r, visit) {
  const { min, north, nx, nz } = boundsOf(m2), unit3 = m2.settings.size / 1e3;
  const ground = m2.ground ?? m2.heights;
  const occupied = m2.objects.filter((o) => isBuilding(o));
  const closest = /* @__PURE__ */ new Map();
  for (let s = 1; s < r.points.length; s++) {
    const a = r.points[s - 1], b = r.points[s], dx = b.x - a.x, dz = b.z - a.z, ll = dx * dx + dz * dz;
    const pad2 = beachReach(a, b);
    if (!ll || !Number.isFinite(pad2)) continue;
    beachBand(a, b, pad2, min, north, STEP, nx, nz, (i, j) => {
      const x = min + i * STEP, z = north + j * STEP, k = j * (nx + 1) + i, t = clamp(((x - a.x) * dx + (z - a.z) * dz) / ll);
      const distance = Math.hypot(x - a.x - t * dx, z - a.z - t * dz);
      if (distance > pad2 || distance >= (closest.get(k)?.distance ?? Infinity)) return;
      const { mix, target } = beachSample(mixBeach(a, b, t), distance, ground[k], unit3);
      if (!mix || !onMap(m2, x, z)) return;
      closest.set(k, { distance, target, mix });
    });
  }
  let affected = 0;
  for (const [k, v] of closest) {
    const p = { x: min + k % (nx + 1) * STEP, z: north + Math.floor(k / (nx + 1)) * STEP };
    if (nearRoad(m2, p, 2) || occupied.some((o) => footprint(o, p, 2))) continue;
    visit(k, v.mix, v.target);
    affected++;
  }
  return affected;
}

// src/planning.ts
var routeType = (r) => r.kind === "road" || r.kind === "rail";
var isBuilding = (o) => ["shop", "house", "tower", "konbini", "fuel", "station", "parking", "stop", "plaza"].includes(o.kind);
function preset(region) {
  return {
    region,
    traffic: ["jp", "gb"].includes(region) ? "left" : "right",
    limit: region === "jp" ? 40 : region === "gb" ? 48 : region === "us" ? 56 : 50,
    w: region === "jp" ? 10 : region === "us" ? 18 : region === "gb" ? 12 : 14,
    lanes: 2,
    forwardLanes: 1,
    left: "foot",
    right: "foot",
    parking: "none",
    parkAngle: 45,
    line: region === "us" ? "double" : region === "jp" ? "solid" : "dash",
    arrows: true,
    crosswalk: true,
    lamps: false
  };
}
var uid = () => Math.random().toString(36).slice(2, 12);
function identify(m2) {
  for (const r of m2.routes) r.id ??= "r" + uid();
  for (const o of m2.objects) {
    o.id ??= "o" + uid();
    if (isBuilding(o))
      o.role ??= o.kind === "shop" || o.kind === "konbini" ? "shop" : o.kind === "house" || o.kind === "tower" ? "home" : "service";
  }
}
function simple(p, eps = 2.2) {
  if (p.length <= 2) return p.map(({ x, z }) => ({ x, z }));
  const keep = /* @__PURE__ */ new Set([0, p.length - 1]), work = [[0, p.length - 1]];
  while (work.length) {
    const [a, b] = work.pop();
    let best = eps, split = 0;
    const line = { kind: "road", points: [p[a], p[b]], w: 1 };
    for (let i = a + 1; i < b; i++) {
      const d = nearest(p[i], line).d;
      if (d > best) {
        best = d;
        split = i;
      }
    }
    if (split) {
      keep.add(split);
      work.push([a, split], [split, b]);
    }
  }
  return p.filter((_, i) => keep.has(i)).map(({ x, z }) => ({ x, z }));
}
function knots(r) {
  return r.knots ?? simple(r.points);
}
function lever(k, i, side, smooth2 = true) {
  const a = k[i], sign = side === "incoming" ? -1 : 1, b = k[i + sign] ?? a, c = smooth2 ? k[i - sign] ?? a : a;
  const factor = dist(a, b) / Math.max(1e-3, 3 * dist(c, b));
  const v = a[side] ?? { x: (b.x - c.x) * factor, z: (b.z - c.z) * factor };
  return { x: a.x + v.x, z: a.z + v.z };
}
function cubic(k, i, u, smooth2 = true) {
  const a = k[i], d = k[i + 1], b = lever(k, i, "outgoing", smooth2), c = lever(k, i + 1, "incoming", smooth2), v = 1 - u;
  const left = -500 - Math.ceil(Math.max(0, -500 - Math.min(a.x, d.x)) / 1e3) * 1e3;
  const right = 500 + Math.ceil(Math.max(0, Math.max(a.x, d.x) - 500) / 1e3) * 1e3;
  const north = -500 - Math.ceil(Math.max(0, -500 - Math.min(a.z, d.z)) / 1e3) * 1e3;
  const south = 500 + Math.ceil(Math.max(0, Math.max(a.z, d.z) - 500) / 1e3) * 1e3;
  const val = (s) => clamp(
    a[s] * v ** 3 + 3 * b[s] * u * v * v + 3 * c[s] * u * u * v + d[s] * u ** 3,
    s === "x" ? left : north,
    s === "x" ? right : south
  );
  return { x: val("x"), z: val("z") };
}
function resample(r) {
  const k = r.knots;
  if (r.shape && r.shape !== "ridge" && r.shape !== "beach" && k.length >= 3) {
    const loop = [k.at(-1), ...k, k[0], k[1]];
    const step = clamp(Math.floor(600 / k.length), 2, 18);
    r.points = k.flatMap((_, i) => Array.from({ length: step }, (_2, j) => cubic(loop, i + 1, j / step, r.smooth)));
    r.points.push({ ...r.points[0] });
    return;
  }
  const p = [{ x: k[0].x, z: k[0].z }];
  if (r.shape === "beach") Object.assign(p[0], beachProfile(k[0]));
  if (r.shape === "ridge") p[0].peak = k[0].peak ?? r.rise ?? 60;
  if (r.kind === "river") p[0].width = k[0].width ?? r.w;
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[i], b = k[i + 1];
    const len = dist(a, b) + dist(a, lever(k, i, "outgoing", r.smooth)) + dist(b, lever(k, i + 1, "incoming", r.smooth));
    const count = a.outgoing || b.incoming || r.smooth !== false && (k.length > 2 || r.kind === "river") ? clamp(Math.ceil(len / 7), 6, 128) : 1;
    for (let j = 1; j <= count; j++) {
      const q = cubic(k, i, j / count, r.smooth);
      if (r.shape === "beach") Object.assign(q, mixBeach(a, b, j / count));
      if (r.kind === "river") {
        const t = j / count;
        q.width = lerp(a.width ?? r.w, b.width ?? r.w, r.smooth === false ? t : t * t * (3 - 2 * t));
      }
      if (r.shape === "ridge") {
        const t = j / count;
        q.peak = lerp(a.peak ?? r.rise ?? 60, b.peak ?? r.rise ?? 60, t * t * (3 - 2 * t));
      }
      if (dist(p.at(-1), q) > 3e-3) p.push(q);
    }
  }
  r.points = p;
}
function initKnots(r, pts, smooth2, reduce = false) {
  r.knots = reduce ? simple(pts) : structuredClone(pts);
  r.smooth = smooth2;
  resample(r);
}
function landing(m2, r, index) {
  const a = r.points.at(index), b = r.points.at(index === 0 ? 1 : -2);
  if (!a || !b) return false;
  const angle = Math.atan2(a.z - b.z, a.x - b.x);
  const side = index === 0 ? -1 : 1;
  const center = height(m2, a.x, a.z);
  if (center < 2) return false;
  for (const n of [-1, 1]) {
    const v = n * (edgeWidth(r, side * n) + 1);
    const floor = height(m2, a.x - v * Math.sin(angle), a.z + v * Math.cos(angle));
    if (floor < 0.7 || Math.abs(center - floor) > Math.max(4, Math.abs(v) * 0.48)) return false;
  }
  return true;
}
function trim(m2, r) {
  if (r.points.length < 2) return false;
  if (!landing(m2, r, 0) || !landing(m2, r, -1)) {
    const p = samplePath(r.points, 3);
    let a = 0, b = p.length - 1;
    const ok = (i, j) => landing(m2, { ...r, points: [p[i], p[j]] }, 0);
    while (a < b && !ok(a, a + 1)) a++;
    while (b > a && !landing(m2, { ...r, points: [p[b - 1], p[b]] }, -1)) b--;
    if (b <= a || dist(p[a], p[b]) < 4) return false;
    r.points = p.slice(a, b + 1);
    delete r.knots;
  }
  return true;
}
function length(r) {
  return r.points.reduce((n, p, i) => i ? n + dist(p, r.points[i - 1]) : 0, 0);
}
function fraction(r, p) {
  let l = 0, at = 0, best = Infinity;
  for (let i = 1; i < r.points.length; i++) {
    const a = r.points[i - 1], b = r.points[i], q = nearest(p, { ...r, points: [a, b] });
    if (q.d < best) {
      at = l + dist(a, q.point);
      best = q.d;
    }
    l += dist(a, b);
  }
  return at / (l || 1);
}
function sample(r, t) {
  let d = t * length(r);
  for (let i = 1; i < r.points.length; i++) {
    const a = r.points[i - 1], b = r.points[i], len = dist(a, b);
    if (d <= len || i === r.points.length - 1) {
      return {
        x: a.x + (b.x - a.x) * d / (len || 1),
        z: a.z + (b.z - a.z) * d / (len || 1),
        angle: Math.atan2(b.z - a.z, b.x - a.x)
      };
    }
    d -= len;
  }
  throw Error("Strecke ist zu kurz");
}
function attach(m2, r, old, reach = 10, previous) {
  if (!routeType(r)) return;
  const setEnd = (route, index, p) => {
    const point2 = { x: p.x, z: p.z };
    route.points[index === 0 ? 0 : route.points.length - 1] = point2;
    if (route.knots) {
      Object.assign(route.knots.at(index), point2);
      resample(route);
    }
  };
  if (reach > 0) for (const i of [0, -1]) {
    const p = r.points.at(i);
    let best = reach, target;
    for (const other of m2.routes) {
      if (r === other || r.kind !== other.kind) continue;
      const n = nearest(p, other);
      if (n.d < best && (!old || nearest(p, old).d > 0.01 || n.d < 0.01)) {
        best = n.d;
        target = n.point;
      }
    }
    if (target && best > 1e-4) setEnd(r, i, target);
  }
  if (!old || r.points.length < 2) return;
  for (const other of m2.routes) {
    if (r === other || r.kind !== other.kind) continue;
    for (const i of [0, -1]) {
      const p = other.points.at(i);
      if (nearest(p, old).d >= 0.02 || nearest(p, r).d <= 0.02) continue;
      if (previous && !previous.some((node) => dist(node, p) < 0.7 && node.links.some((l) => l.route === r) && node.links.some((l) => l.route === other))) continue;
      setEnd(other, i, sample(r, fraction(old, p)));
    }
  }
}
function drain(m2) {
  const { nx, nz, min, north } = boundsOf(m2);
  const stride = nx + 1, seen = /* @__PURE__ */ new Set();
  m2.heights.forEach((y, k) => {
    if (y > 0 || seen.has(k)) return;
    const pocket = [k];
    seen.add(k);
    let edge2 = false;
    for (const a of pocket) {
      if (a % stride === 0 || a % stride === nx || a < stride || a >= nz * stride) edge2 = true;
      for (const b of [a - 1, a + 1, a - stride, a + stride]) {
        if (!seen.has(b) && m2.heights[b] <= 0) {
          seen.add(b);
          pocket.push(b);
        }
      }
    }
    if (!edge2 && pocket.length < 165 && pocket.some(
      (i) => m2.routes.some(
        (r) => roadDistance(r, { x: i % stride * STEP + min, z: Math.floor(i / stride) * STEP + north }) < STEP
      )
    )) {
      for (const i of pocket) m2.heights[i] = 2.5;
    }
  });
}
function prepareTown(m2) {
  m2.routes.forEach((r, i) => {
    r.id = "r" + m2.settings.seed + "a" + i;
  });
  drain(m2);
  m2.routes = m2.routes.filter((r) => {
    if (!routeType(r)) return true;
    if (r.kind === "road") {
      r.left = "foot";
      r.right = "foot";
    }
    if (!trim(m2, r)) return false;
    const original = r.points;
    initKnots(r, original, true, true);
    if (!landing(m2, r, 0) || !landing(m2, r, -1)) {
      r.points = original;
      delete r.knots;
    }
    const { w, left, right, parking, ...profile } = preset(m2.settings.country ?? "de");
    Object.assign(r, profile, { frontage: "mixed", architecture: m2.settings.styleSet });
    return length(r) > 16;
  });
  for (const r of m2.routes) {
    if (!routeType(r)) continue;
    const backup = structuredClone(r);
    attach(m2, r, void 0, 18);
    if (!landing(m2, r, 0) || !landing(m2, r, -1)) Object.assign(r, backup);
  }
}
function footprint(o, p, margin = 0) {
  const c = Math.cos(o.angle), s = Math.sin(o.angle), x = p.x - o.x, z = p.z - o.z;
  return Math.abs(x * c + z * s) < o.w / 2 + margin && Math.abs(z * c - x * s) < o.d / 2 + margin;
}
function conflicts(o, r, m2) {
  if (!routeType(r) && r.kind !== "tunnel") return false;
  const boreLength = m2 && r.kind === "tunnel" ? length(r) : 0;
  let along = 0;
  const c = Math.cos(o.angle), s = Math.sin(o.angle);
  const U = (p) => (p.x - o.x) * c + (p.z - o.z) * s, V = (p) => (p.z - o.z) * c - (p.x - o.x) * s;
  for (let i = 1; i < r.points.length; i++) {
    const a = r.points[i - 1], b = r.points[i], dx = b.x - a.x, dz = b.z - a.z;
    const span = boreLength ? Math.hypot(dx, dz) : 0;
    along += span;
    const sign = (o.z - a.z) * dx - (o.x - a.x) * dz < 0 ? -1 : 1;
    const pad2 = edgeWidth(r, sign) + (o.source ? 1.7 : 0.65);
    const u = U(a), v = V(a), du = U(b) - u, dv = V(b) - v, w = o.w / 2 + pad2, d = o.d / 2 + pad2;
    if (Math.abs(u + du / 2) > w + Math.abs(du) / 2 || Math.abs(v + dv / 2) > d + Math.abs(dv) / 2) continue;
    if (Math.abs(u * dv - v * du) > w * Math.abs(dv) + d * Math.abs(du)) continue;
    if (m2 && boreLength) {
      const buried = (x, z) => {
        const t = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1));
        const progress = (along - span + t * span) / boreLength;
        return height(m2, x, z) > lerp(portalY(m2, r.points[0]), portalY(m2, r.points.at(-1)), progress) + 0.65 * r.w + 1;
      };
      if (buried(o.x, o.z) && [-1, 1].every(
        (l) => [-1, 1].every(
          (k) => buried(o.x + (l * o.w * c - k * o.d * s) / 2, o.z + (l * o.w * s + k * o.d * c) / 2)
        )
      ))
        continue;
    }
    return true;
  }
  return false;
}
function clear(m2, o) {
  const elevated = !!o.attached && (o.offset ?? 0) > 1;
  if (!onMap(m2, o.x, o.z) || !elevated && height(m2, o.x, o.z) < 1) return false;
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      const x = o.x + (a * o.w * Math.cos(o.angle) - b * o.d * Math.sin(o.angle)) / 2;
      const z = o.z + (b * o.d * Math.cos(o.angle) + a * o.w * Math.sin(o.angle)) / 2;
      if (!onMap(m2, x, z) || !elevated && height(m2, x, z) < 0.4) return false;
    }
  return !m2.routes.some((r) => conflicts(o, r, m2));
}
function arrange(m2, prev) {
  const old = new Map(prev?.routes.map((r) => [r.id, r]));
  const changed = new Set(
    m2.routes.filter((r) => {
      const ref = old.get(r.id);
      return ref && (JSON.stringify(r.points) !== JSON.stringify(ref.points) || edgeWidth(ref, -1) !== edgeWidth(r, -1) || edgeWidth(ref, 1) !== edgeWidth(r, 1) || r.base !== ref.base || r.startHeight !== ref.startHeight || r.endHeight !== ref.endHeight);
    })
  );
  const kept = [], removed = /* @__PURE__ */ new Set();
  let moved = 0;
  for (const o of [...m2.objects].sort((a, b) => Number(!!a.source) - Number(!!b.source))) {
    if (!isBuilding(o)) continue;
    const source = o.source ?? o.attached;
    const owner = source ? m2.routes.find((r) => r.id === source) : void 0;
    const ref = owner ? old.get(owner.id) : void 0;
    const original = { ...o };
    if (owner && ref && (changed.has(owner) || o.kind === "station" && prev?.objects.find((v) => v.id === o.id)?.d !== o.d)) {
      const n = nearest(o, ref), side = (o.z - n.point.z) * Math.cos(n.angle) - (o.x - n.point.x) * Math.sin(n.angle) > 0 ? 1 : -1;
      const f = fraction(ref, o), center = sample(owner, f), offset = side * (edgeWidth(owner, side) + o.d / 2 + (o.attached ? 1.5 : 4));
      Object.assign(o, {
        x: center.x - offset * Math.sin(center.angle),
        z: center.z + offset * Math.cos(center.angle),
        angle: center.angle + (side > 0 ? Math.PI : 0) + (o.yawOffset ?? 0)
      });
    }
    if (owner && o.attached && (o.kind === "station" || o.kind === "stop")) {
      const profile = roadProfile(m2, owner);
      o.offset = atDistance(profile, fraction(owner, o) * profile.at(-1).length).y - height(m2, o.x, o.z) - 0.65;
    }
    const valid = () => clear(m2, o) && !kept.some((q) => dist(o, q) < (Math.max(o.w, o.d) + Math.max(q.w, q.d)) * 0.49);
    if (owner && o.kind === "station" && !clear(m2, o)) return -1;
    if (!clear(m2, o) || o.source && !valid()) {
      let success = false;
      for (let ring = 1; ring <= 10 && !success; ring++)
        for (let i = 0; i < 16; i++) {
          const a = i * Math.PI / 8;
          const candidate = { ...o, x: o.x + ring * 6 * Math.cos(a), z: o.z + ring * 6 * Math.sin(a) };
          if (!clear(m2, candidate) || kept.some(
            (q) => dist(candidate, q) < (Math.max(candidate.w, candidate.d) + Math.max(q.w, q.d)) * 0.55
          ))
            continue;
          Object.assign(o, candidate);
          success = true;
          break;
        }
      if (!success) {
        if (!o.source || o.label || m2.quests?.some((q) => q.steps.includes(o.id)) || m2.people?.some((n) => n.home === o.id || n.goal === o.id))
          return -1;
        removed.add(o);
        continue;
      }
    }
    if (dist(o, original) > 0.05) moved++;
    kept.push(o);
  }
  m2.objects = m2.objects.filter(
    (o) => !removed.has(o) && (o.kind !== "tree" || treeSite(m2, o, o.w) && !kept.some((q) => footprint(q, o, o.w * 0.22)) && !m2.routes.some(
      (r) => routeType(r) && roadDistance(r, o) < o.w * 0.24 || r.kind === "tunnel" && conflicts(o, r, m2)
    ))
  );
  return moved;
}

// src/connections.ts
function streetLip(road, track, p, from) {
  const n = nearest(p, road);
  const lateral = (q) => (q.z - n.point.z) * Math.cos(n.angle) - (q.x - n.point.x) * Math.sin(n.angle);
  const side = Math.sign(Math.abs(lateral(p)) < 0.01 && from ? lateral(from) : lateral(p)) || 1;
  const width = edgeWidth(road, side) + 0.7;
  let best;
  let x = 0, z = 0;
  for (let i = 0; i < track.length; i++) {
    const b = track[i], a = track[i - 1];
    const X = b.x - side * width * Math.sin(b.angle), Z = b.z + side * width * Math.cos(b.angle);
    if (i) {
      const dx = X - x, dz = Z - z, len = Math.hypot(dx, dz);
      const t = clamp(((p.x - x) * dx + (p.z - z) * dz) / (len * len || 1));
      const q = { x: lerp(x, X, t), z: lerp(z, Z, t) }, gap = dist(p, q);
      if (len > 1e-3 && (!best || gap < best.gap)) {
        best = {
          ...q,
          road,
          side,
          width,
          gap,
          at: lerp(a.length, b.length, t),
          angle: Math.atan2(dz, dx),
          slope: (b.y - a.y) / len,
          y: lerp(a.y, b.y, t) + 0.18,
          bridge: road.base === "bridge" || !!a.bridge || !!b.bridge
        };
      }
    }
    x = X;
    z = Z;
  }
  return best;
}
function frontageLip(o, tracks, junctions, unit3 = 1) {
  if (o.kind === "stop" && !o.attached) return;
  const q = parkingLip(o, tracks);
  if (!q) return;
  const stop = o.kind === "stop", half = stop ? o.w / 2 : parkingMouthHalf(o, unit3);
  const along = q.at, length2 = tracks.get(q.road).at(-1).length;
  if (stop && (q.gap > 4 || Math.cos(o.angle - q.angle) * q.side > -0.97)) return;
  if (along < half || length2 - along < half) return;
  if (junctions.some((j) => (!stop || !j.continuation) && j.links.some((l) => l.route === q.road && Math.abs(l.at - along) < j.radius + half + 3))) return;
  return q;
}
var asphaltLift = 0.035;
var parkingMouthHalf = (o, unit3 = 1) => o.kind === "konbini" ? Math.min(5.2 * unit3, o.w * 0.28) : Math.min(2.6 * unit3, o.w * 0.22);
function shopRows(o, unit3) {
  const width = o.w * 0.32, depth = Math.min(5 * unit3, o.d * 0.3);
  return [-1, 1].map((side) => ({ center: side * o.w * 0.277, width, depth, count: Math.max(1, Math.floor(width / (3.2 * unit3))), v: o.d * 0.3 }));
}
var parkingPoint = (o, u, v) => ({
  x: o.x + Math.cos(o.angle) * u - Math.sin(o.angle) * v,
  z: o.z + Math.sin(o.angle) * u + Math.cos(o.angle) * v
});
function parkingStallRows(o, unit3 = 1) {
  const rows = [];
  const depth = 5 * unit3, aisle = 6 * unit3, margin = 0.45 * unit3;
  const add = (left, right, face) => {
    const count = Math.floor((right - left) / (2.55 * unit3));
    if (count > 0) rows.push({ left, right, edge: face * (o.d / 2 - margin), face, depth, count });
  };
  const edge2 = o.w / 2 - margin;
  if (o.d >= depth + aisle + 2 * margin) add(-edge2, edge2, -1);
  if (o.d >= 2 * depth + aisle + 2 * margin) {
    const neck = parkingMouthHalf(o, unit3) + margin;
    add(-edge2, -neck, 1);
    add(neck, edge2, 1);
  }
  return rows;
}
function parkingRamp(m2, o, lip) {
  const half = parkingMouthHalf(o, 1e3 / m2.settings.size);
  const c = Math.cos(lip.angle), s = Math.sin(lip.angle);
  const edges = [-half, half].map((u) => {
    const along = -lip.side * u;
    return {
      from: { x: lip.x + c * along, z: lip.z + s * along, y: lip.y + lip.slope * along + asphaltLift },
      to: { ...parkingPoint(o, u, o.d / 2), y: parkingHeight(m2, o, lip, u, o.d / 2) }
    };
  });
  const steps = Math.max(2, Math.ceil(Math.max(...edges.map((e) => dist(e.from, e.to))) / 1.2));
  return Array.from({ length: steps + 1 }, (_, i) => edges.map(({ from, to }) => {
    const t = i / steps, x = lerp(from.x, to.x, t), z = lerp(from.z, to.z, t);
    return { x, z, y: i === 0 || i === steps ? lerp(from.y, to.y, t) : Math.max(lerp(from.y, to.y, t), height(m2, x, z) + 0.085) };
  }));
}
function parkingAccess(m2, o, tracks, junctions) {
  const lip = frontageLip(o, tracks, junctions, 1e3 / m2.settings.size);
  if (!lip || lip.gap < 0.15 || Math.abs(lip.slope) > 0.14) return;
  const normal = outward(lip), nx = Math.cos(normal), nz = Math.sin(normal);
  const row = parkingRamp(m2, o, lip);
  if (row.at(-1).some((p) => (p.x - lip.x) * nx + (p.z - lip.z) * nz < 0.12)) return;
  const obstacles = m2.objects.filter((other) => other !== o && isBuilding(other) && dist(other, lip) < Math.hypot(other.w, other.d) / 2 + lip.gap + 5);
  for (let i = 0; i < row.length; i++) {
    for (let j = 0; j < 2; j++) {
      const p = row[i][j], prev = row[i - 1]?.[j];
      if (prev && Math.abs(p.y - prev.y) > 0.15 * dist(p, prev) + 0.012) return;
    }
    for (const t of [0, 0.25, 0.5, 0.75, 1]) {
      const p = { x: lerp(row[i][0].x, row[i][1].x, t), z: lerp(row[i][0].z, row[i][1].z, t) };
      if (!onMap(m2, p.x, p.z) || height(m2, p.x, p.z) < 0.1 || obstacles.some((other) => footprint(other, p, 0.3))) return;
    }
  }
  return lip;
}
function parkingHeight(m2, o, lip, u, v) {
  if (o.kind === "konbini") return height(m2, o.x, o.z) + (o.offset ?? 0) + 0.54;
  const { x, z } = parkingPoint(o, u, v);
  const floor = height(m2, x, z) + 0.085;
  if (!lip) return floor;
  const lateral = Math.max(0, Math.abs(u) - parkingMouthHalf(o, 1e3 / m2.settings.size));
  const run = Math.hypot(lip.gap + o.d / 2 - v, lateral);
  const aim = lip.y + asphaltLift - lip.side * u * lip.slope;
  return Math.max(floor, aim - 0.08 * run);
}
function parkingLip(o, tracks) {
  const { x, z } = parkingPoint(o, 0, o.d / 2);
  const owner = o.attached ?? o.source;
  let best;
  for (const [road, t] of tracks) {
    if (road.kind !== "road" || owner && owner !== road.id) continue;
    const q = streetLip(road, t, { x, z });
    if (!q || q.bridge || q.side * Math.cos(o.angle - q.angle) > -0.7 || q.gap > (owner ? 22 : 14)) continue;
    const normal = outward(q);
    if ((x - q.x) * Math.cos(normal) + (z - q.z) * Math.sin(normal) < -1e-3) continue;
    if (!best || best.gap > q.gap) best = q;
  }
  return best;
}
var outward = (q) => q.angle + q.side * Math.PI / 2;
function pathLip(tracks, p, from, reach = 1.25) {
  let best;
  for (const [road, t] of tracks) {
    if (road.kind !== "road" || nearest(p, road).d > road.w / 2 + 14 + reach) continue;
    const q = streetLip(road, t, p, from);
    if (!q || q.bridge || best && q.gap >= best.gap) continue;
    const normal = outward(q);
    const beyond = (v) => (v.x - q.x) * Math.cos(normal) + (v.z - q.z) * Math.sin(normal);
    if (beyond(p) > reach || q.gap > Math.max(reach, q.width + 0.25)) continue;
    if (beyond(from) <= Math.max(0.15, dist(from, p) * 0.14)) continue;
    best = q;
  }
  return best;
}

// src/paths.ts
var roadCapSegments = 20;
function pathEdge(p, offset) {
  offset *= p.widthFactor ?? 1;
  return {
    x: p.x - Math.sin(p.angle) * offset,
    y: p.y + (p.bank ?? 0) * offset,
    z: p.z + Math.cos(p.angle) * offset
  };
}
function cycleCap(tracks, start, from) {
  let best;
  for (const [road, track] of tracks) {
    if (road.kind !== "road" || road.base === "bridge") continue;
    for (const dir2 of [-1, 1]) {
      const tip = dir2 < 0 ? track[0] : track.at(-1);
      const outer = (side) => edgeWidth(road, side) + 0.7;
      if (tip.bridge || dist(start, tip) > Math.max(outer(-1), outer(1)) + 1.25) continue;
      const angle = tip.angle + (dir2 < 0 ? Math.PI : 0);
      const forward = (from.x - tip.x) * Math.cos(angle) + (from.z - tip.z) * Math.sin(angle);
      if (forward <= 0.15) continue;
      if ([...tracks].some(([other]) => other !== road && (other.kind === "road" || other.kind === "tunnel") && nearest(tip, other).d < other.w / 2 + 0.7)) continue;
      const aim = Math.atan2(from.z - tip.z, from.x - tip.x) - angle;
      const position = 0.5 + Math.atan2(Math.sin(aim), Math.cos(aim)) / Math.PI;
      const at = position * roadCapSegments;
      const k = Math.min(roadCapSegments - 1, Math.floor(at));
      const point2 = (i) => {
        const u = i / roadCapSegments, a2 = angle + (u - 0.5) * Math.PI;
        const width2 = lerp(outer(-dir2), outer(dir2), u);
        return { x: tip.x + width2 * Math.cos(a2), z: tip.z + width2 * Math.sin(a2) };
      };
      const a = point2(k), b = point2(k + 1);
      const q = { x: lerp(a.x, b.x, at - k), z: lerp(a.z, b.z, at - k) };
      const tangent = Math.atan2(a.z - b.z, a.x - b.x);
      const nx = -Math.sin(tangent), nz = Math.cos(tangent);
      const width = (q.x - tip.x) * nx + (q.z - tip.z) * nz;
      const gap = dist(q, start);
      if (gap > width + 1.25 || (from.x - q.x) * nx + (from.z - q.z) * nz <= 0.15 || best && gap >= best.gap) continue;
      best = {
        ...q,
        road,
        side: 1,
        angle: tangent,
        slope: 0,
        cap: { direction: dir2, position },
        bridge: false,
        y: tip.y + 0.18,
        width,
        gap,
        at: tip.length
      };
    }
  }
  return best;
}
function fitCycleWidth(profile, half) {
  for (let i = 1; i < profile.length; i++) {
    const a = profile[i - 1], b = profile[i];
    const dx = b.x - a.x, dz = b.z - a.z;
    const leverage = Math.abs(Math.sin(a.angle - b.angle)) * half;
    if (leverage < 1e-8) continue;
    a.widthFactor = Math.min(a.widthFactor ?? 1, 0.98 * Math.max(1e-4, dx * Math.cos(b.angle) + dz * Math.sin(b.angle)) / leverage);
    b.widthFactor = Math.min(b.widthFactor ?? 1, 0.98 * Math.max(1e-4, dx * Math.cos(a.angle) + dz * Math.sin(a.angle)) / leverage);
  }
}
function gradeCycle(profile, fixed) {
  const length2 = profile.at(-1).length;
  const minimum = fixed.length === 2 ? Math.max(0.18, Math.abs(fixed[1].y - fixed[0].y) / length2) : 0.18;
  const span = Math.min(56, length2), allowed = [0];
  const elevationAt = (at, index) => {
    while (index < profile.length - 2 && profile[index + 1].length < at) index++;
    const a = profile[index], b = profile[index + 1];
    return { index, y: lerp(a.y, b.y, (at - a.length) / (b.length - a.length || 1)) };
  };
  let startIndex = 0, endIndex = 0;
  for (let i = 1; i < profile.length; i++) {
    const a = profile[i - 1].length, b = profile[i].length;
    const at = clamp((a + b - span) / 2, 0, length2 - span);
    const start = elevationAt(at, startIndex), end = elevationAt(at + span, endIndex);
    startIndex = start.index;
    endIndex = end.index;
    allowed[i] = allowed[i - 1] + (b - a) * Math.max(minimum, Math.abs(end.y - start.y) / span);
  }
  const high = profile.map((p) => p.y), low = high.slice();
  for (const dir2 of [1, -1]) {
    for (let i = dir2 > 0 ? 1 : profile.length - 2; i >= 0 && i < profile.length; i += dir2) {
      const rise = Math.abs(allowed[i] - allowed[i - dir2]);
      high[i] = Math.max(high[i], high[i - dir2] - rise);
      low[i] = Math.min(low[i], low[i - dir2] + rise);
    }
  }
  const levels = fixed.map((p) => ({ rise: p.length ? allowed.at(-1) : 0, y: p.y }));
  const even = profile.map((_, i) => {
    let y = (low[i] + high[i]) / 2;
    for (const end of levels) {
      const rise = Math.abs(allowed[i] - end.rise);
      y = clamp(y, end.y - rise, end.y + rise);
    }
    return y;
  });
  const fair = smoothProfile(profile, even, 16);
  for (const [i, p] of profile.entries()) p.y = fair[i];
}
function pathProfile(m2, r, tracks, original = m2) {
  const bike = r.kind === "bike";
  const points = samplePath(r.points, bike ? 1.8 : 2.5);
  const source = r.accessFor && m2.objects.find((o) => o.id === r.accessFor);
  const ends = /* @__PURE__ */ new Map();
  if (tracks && r.stairs !== "manual") for (const reverse of [false, true]) {
    if (reverse) points.reverse();
    const from = points.find((p) => dist(p, points[0]) > 20) ?? points.at(-1);
    const door = reverse && source;
    const lip = door ? void 0 : pathLip(tracks, points[0], from) ?? (bike ? cycleCap(tracks, points[0], from) : void 0);
    const anchor = lip ?? points[0];
    if (lip || door) {
      const normal = door ? door.angle + Math.round((Math.atan2(anchor.z - door.z, anchor.x - door.x) - door.angle) / (Math.PI / 2)) * Math.PI / 2 : outward(lip);
      const nx = Math.cos(normal), nz = Math.sin(normal);
      const reach = Math.min(Math.max(5, r.w * 1.7), dist(points[0], points.at(-1)) * 0.4);
      const i = points.findIndex((p, k) => k > 0 && ((p.x - anchor.x) * nx + (p.z - anchor.z) * nz >= reach || k === points.length - 1));
      if (i > 0 && (points[i].x - anchor.x) * nx + (points[i].z - anchor.z) * nz > 0.15) {
        const to = points[i], len = dist(anchor, to), n = Math.max(2, Math.ceil(len / 1.8));
        const arm = Math.min(reach, len) * 0.55;
        const join = Array.from({ length: n }, (_, j) => {
          const u = j / n, v = 1 - u;
          return { x: lerp(anchor.x, to.x, u * u) + 2 * u * v * nx * arm, z: lerp(anchor.z, to.z, u * u) + 2 * u * v * nz * arm };
        });
        points.splice(0, i, ...join);
        if (lip) ends.set(points[0], lip);
        else points[1] = { x: anchor.x + nx * dist(anchor, points[1]), z: anchor.z + nz * dist(anchor, points[1]) };
      }
    }
    if (reverse) points.reverse();
  }
  const profile = [];
  const metres = m2.settings.size / 1e3;
  for (let i = 0; i < points.length; i++) {
    const p = points[i], a = points[Math.max(0, i - 1)], b = points[Math.min(points.length - 1, i + 1)];
    const lip = ends.get(p);
    const before = dist(a, p), after = dist(p, b);
    const angle = lip ? outward(lip) + (i ? Math.PI : 0) : bike && before > 0 && after > 0 ? Math.atan2((p.z - a.z) / before + (b.z - p.z) / after, (p.x - a.x) / before + (b.x - p.x) / after) : Math.atan2(b.z - a.z, b.x - a.x);
    const dx = Math.sin(angle) * r.w / 2, dz = Math.cos(angle) * r.w / 2;
    const ground = height(m2, p.x, p.z);
    const aGround = height(m2, p.x + dx, p.z - dz);
    const bGround = height(m2, p.x - dx, p.z + dz);
    const y = Math.max(0.6, lerp(ground, (aGround + bGround) / 2, 0.35)) + 0.18;
    const length3 = i ? profile[i - 1].length + dist(points[i - 1], p) : 0;
    profile.push({ ...p, y, ground, length: length3, angle, grade: 0, steps: 0, ...lip ? { lip } : {} });
  }
  if (bike) fitCycleWidth(profile, r.w / 2);
  const length2 = profile.at(-1).length;
  const manual = r.kind === "foot" && r.stairs === "manual";
  if (!manual && length2 > 0) {
    const radius = r.kind === "bike" ? 29 : 18;
    const values = smoothProfile(profile, profile.map((p) => p.y), radius);
    for (const [i, p] of profile.entries()) {
      p.y = r.kind === "bike" ? values[i] : p.y + clamp(values[i] - p.y, -2.2, 2.2);
    }
  }
  const first = profile[0], last = profile.at(-1);
  const fixed = [];
  const endLevels = [];
  for (const end of [first, last]) {
    const goal = end.lip?.y ?? (end === last && source ? height(["house", "shop", "tower"].includes(source.kind) ? m2 : original, source.x, source.z) + (source.offset ?? 0) + (source.kind === "station" || source.kind === "stop" ? 1.05 : ["house", "shop", "tower"].includes(source.kind) ? 0.22 : 0.63) : void 0);
    if (goal === void 0 || !length2) continue;
    fixed.push(end);
    endLevels.push(goal);
    const reach = Math.min(length2, Math.max(r.kind === "bike" ? 16 : 10, Math.abs(goal - end.y) * 7));
    for (const p of profile) {
      const f = clamp(Math.abs(p.length - end.length) / reach), blend = f * f * (3 - 2 * f);
      p.y = lerp(goal, p.y, blend);
      if (end.lip && f < 1) p.bank = (end === first ? -1 : 1) * end.lip.side * end.lip.slope * (1 - blend);
    }
  }
  if (bike && length2 > 0) {
    for (const [i, end] of fixed.entries()) {
      end.y = endLevels[i];
      if (end.lip) end.bank = (end === first ? -1 : 1) * end.lip.side * end.lip.slope;
    }
    gradeCycle(profile, fixed);
  }
  if (manual && length2 > 0) {
    for (const p of profile) p.y += (r.lift ?? 0) * p.length / (length2 * metres);
  }
  let maxGrade = 0;
  for (let i = 1; i < profile.length; i++) {
    const a = profile[i - 1], b = profile[i], run = b.length - a.length;
    if (run < 1e-6) continue;
    const rise = Math.abs(b.y - a.y) * metres;
    b.grade = 100 * rise / (run * metres);
    maxGrade = Math.max(maxGrade, b.grade);
  }
  let steps = 0;
  if (r.kind === "foot" && r.stairs !== "off") {
    const steep = (i) => profile[i].grade + 1e-6 >= (r.grade ?? defaultGrade);
    for (let start = 1; start < profile.length; ) {
      if (!manual && !steep(start)) {
        start++;
        continue;
      }
      const direction = Math.sign(profile[start].y - profile[start - 1].y);
      let end = start + 1;
      while (end < profile.length && (manual || steep(end) && direction === Math.sign(profile[end].y - profile[end - 1].y))) end++;
      const runLength = profile[end - 1].length - profile[start - 1].length;
      const riseMetres = Math.abs(profile[end - 1].y - profile[start - 1].y) * metres;
      if (manual || runLength >= 8 && riseMetres >= 0.68) {
        for (let i = start; i < end; i++) {
          const a = profile[i - 1], b = profile[i];
          const rise = Math.abs(b.y - a.y) * metres;
          const run = (b.length - a.length) * metres;
          if (rise < 1e-5) continue;
          b.steps = Math.max(1, Math.min(Math.round(rise / 0.17), Math.floor(run / 0.2)));
          steps += b.steps;
        }
      }
      start = end;
    }
  }
  return { profile, length: length2 * metres, maxGrade, steps };
}

// src/grading.ts
var ease = (v) => {
  const u = clamp(v);
  return u * u * (3 - 2 * u);
};
var grade = (r) => r.kind === "rail" ? 0.093 : 0.185;
function layGrade(t, r, scale) {
  if (t.length < 2) return;
  const n = t.length - 1, len = t[n].length;
  const limit = grade(r);
  const clearance = r.kind === "rail" ? 0.58 : 0.16;
  const raw = t.map((p) => Math.max(p.ground < 0.4 || r.base === "bridge" ? 3.2 : 0.55, p.ground + clearance));
  const ramp = (d) => lerp(r.startHeight ?? 0, r.endHeight ?? 0, d / len) / scale;
  if (r.base === "bridge") {
    for (const p of t) {
      p.y = lerp(raw[0], raw[n], p.length / len) + ramp(p.length);
      p.bridge = true;
    }
    return;
  }
  for (let i = 1; i < n; i++) {
    if (t[i].ground >= 2) continue;
    const j = i - 1;
    while (i < n && t[i].ground < 2) i++;
    for (let k = j + 1; k < i; k++)
      raw[k] = lerp(raw[j], raw[i], (t[k].length - t[j].length) / (t[i].length - t[j].length));
  }
  const radius = r.kind === "rail" ? 54 : 32;
  const upper = smoothProfile(t, raw, radius), lower = upper.slice();
  for (const dir2 of [1, -1]) {
    for (let i = dir2 === 1 ? 1 : n - 1; i >= 0 && i <= n; i += dir2) {
      const ds = Math.abs(t[i].length - t[i - dir2].length) * limit;
      upper[i] = Math.max(upper[i], upper[i - dir2] - ds);
      lower[i] = Math.min(lower[i], lower[i - dir2] + ds);
    }
  }
  const profile = smoothProfile(
    t,
    upper.map((y, i) => Math.max(t[i].ground <= 0 ? 2.4 : 0.55, lerp(lower[i], y, 0.32))),
    radius
  );
  t.forEach((v, i) => {
    v.y = profile[i] + ramp(v.length);
  });
  classify(t, r);
}
function classify(t, r) {
  if (r.base === "bridge" || r.base === "solid" || r.base === "slope") return;
  let last = -1;
  for (const p of t) p.bridge = false;
  for (let i = 0; i < t.length; i++) {
    const p = t[i];
    if (p.ground > 0 && p.y - p.ground < (r.kind === "rail" ? 8 : 10)) continue;
    let start = i, wet = false;
    while (start > 0 && t[start - 1].y - t[start - 1].ground > 2.7) start--;
    while (i < t.length && (t[i].ground <= 0 || t[i].y - t[i].ground > 2.7)) {
      if (t[i].ground <= 0) wet = true;
      i++;
    }
    if (!wet && t[i - 1].length - t[start].length < 27) continue;
    if (last >= 0 && t[start].length - t[last].length < 15) start = last;
    for (let j = start; j < i; j++) t[j].bridge = true;
    last = i - 1;
  }
}
function approachGrades(tracks, nodes) {
  const stops = /* @__PURE__ */ new Map();
  for (const node of nodes) {
    let total = 0, weight = 0;
    for (const { route, at } of node.links) {
      const t = tracks.get(route);
      const run = node.radius + 3;
      if (!stops.has(route)) stops.set(route, []);
      stops.get(route).push({ node, at, run });
      const w = route.base === "bridge" ? 8 : route.kind === "rail" ? 2 : 1;
      for (const p of t)
        if (Math.abs(p.length - at) < run) {
          total += p.y * w;
          weight += w;
        }
    }
    if (weight) node.y = total / weight;
  }
  for (const list of stops.values()) list.sort((a, b) => a.at - b.at);
  for (let k = 0; k < 64; k++) {
    let largest = 0;
    for (const [r, list] of stops)
      for (let i = 1; i < list.length; i++) {
        const a = list[i - 1], b = list[i];
        const limit = Math.max(0, b.at - a.at - a.run - b.run) * grade(r) * 0.64;
        const d = b.node.y - a.node.y, delta = (d - clamp(d, -limit, limit)) / 2;
        largest = Math.max(largest, Math.abs(delta));
        a.node.y += delta;
        b.node.y -= delta;
      }
    if (largest < 1e-5) break;
  }
  for (const [r, list] of stops) {
    const t = tracks.get(r);
    const original = t.map((p) => p.y);
    const radius = r.kind === "rail" ? 82 : 51;
    let i = 0;
    for (const [k, p] of t.entries()) {
      while (i < list.length && list[i].at < p.length) i++;
      const a = list[i - 1], b = list[i];
      const u = a ? p.length - a.at - a.run : Infinity, v = b ? b.at - p.length - b.run : Infinity;
      if (u <= 0 || v <= 0) {
        p.y = u < v ? a.node.y : b.node.y;
        continue;
      }
      const blend = (s, d) => ease(d / Math.max(radius, Math.abs(original[k] - s.node.y) * 1.6 / grade(r)));
      if (a && b) {
        const base = lerp(a.node.y, b.node.y, ease(u / (u + v)));
        p.y = lerp(base, original[k], blend(a, u) * blend(b, v));
      } else {
        const s = a ?? b;
        const travel = a ? t.at(-1).length - a.at - a.run : b.at - b.run;
        const f = Math.min(u, v);
        const fixed = a ? r.endHeight : r.startHeight;
        p.y = lerp(s.node.y, original[k], fixed ? Math.max(blend(s, f), ease(f / travel)) : blend(s, f));
      }
    }
    const fair = smoothProfile(
      t,
      t.map((p) => p.y),
      r.kind === "rail" ? 29 : 23
    );
    t.forEach((p, k) => {
      p.y = fair[k];
    });
    classify(t, r);
  }
}
function gradedSurface(m2, tracks, paths) {
  const surface = { ...m2, heights: m2.heights.slice() };
  const top = new Float64Array(m2.heights.length).fill(Infinity);
  const { min: xMin, nx, north, nz } = boundsOf(m2);
  const col = (v) => clamp(Math.round((v - xMin) / STEP), 0, nx);
  const index = (v) => clamp(Math.round((v - north) / STEP), 0, nz);
  for (const [r, t] of tracks) {
    if (r.kind !== "road" && r.kind !== "rail") continue;
    const left = edgeWidth(r, -1) + 0.7, right = edgeWidth(r, 1) + 0.7;
    const radius = Math.max(left, right) + STEP * 1.56;
    for (let i = 1; i < t.length; i++) {
      const a = t[i - 1], b = t[i], dx = b.x - a.x, dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      if (!len) continue;
      for (let j = index(a.z - radius); j <= index(a.z + radius); j++)
        for (let k = col(a.x - radius); k <= col(a.x + radius); k++) {
          const id = j * (nx + 1) + k, h = m2.heights[id];
          if (h <= 0) continue;
          const x = k * STEP + xMin - a.x, z = j * STEP + north - a.z;
          const d = (x * dx + z * dz) / len;
          if (d < -STEP * 1.55 || d > len + STEP * 1.55) continue;
          const u = (z * dx - x * dz) / len;
          const beyond = Math.max(0, Math.abs(u) - (u < 0 ? left : right));
          const margin = Math.hypot(beyond, d - clamp(d, 0, len));
          if (margin > STEP * 1.55) continue;
          const y = lerp(a.y, b.y, clamp(d / len));
          const weight = ease((margin - STEP * 1.27) / (STEP * 0.28));
          const slope = (b.y - a.y) / len;
          const pad2 = r.kind === "rail" ? 0.46 : 0.125;
          const atEnd = i === 1 && d < 0 || i === t.length - 1 && d > len;
          const profileY = y + (atEnd ? 0 : slope * (d - clamp(d, 0, len)));
          const under = lerp(profileY - pad2, h, weight);
          if (under >= top[id]) continue;
          top[id] = under;
          const bridge = a.bridge || b.bridge || r.base === "bridge";
          const target = bridge ? Math.min(h, under) : clamp(h, lerp(profileY - pad2 - 0.14, h, weight), under);
          surface.heights[id] = target;
        }
    }
  }
  for (const [r, t] of tracks)
    if (r.kind === "road" || r.kind === "rail")
      for (const [i, p] of t.entries()) {
        const a = t[Math.max(0, i - 1)], b = t[Math.min(i + 1, t.length - 1)];
        const slope = (b.y - a.y) / (b.length - a.length || 1);
        const max = edgeWidth(r, 1) + 0.8, min = -edgeWidth(r, -1) - 0.8;
        const steps = Math.ceil((max - min) / 2);
        for (let k = 0; k <= steps; k++) {
          const v = lerp(min, max, k / steps);
          const ix = clamp(Math.floor((p.x - v * Math.sin(p.angle) - xMin) / STEP), 0, nx - 1);
          const iz = clamp(Math.floor((p.z + v * Math.cos(p.angle) - north) / STEP), 0, nz - 1);
          for (const offset of [0, 1, nx + 1, nx + 2]) {
            const cell = iz * (nx + 1) + ix + offset;
            const dx = xMin + STEP * (cell % (nx + 1)) - p.x, dz = north + STEP * Math.floor(cell / (nx + 1)) - p.z;
            const tangent = dx * Math.cos(p.angle) + dz * Math.sin(p.angle);
            const boundary = ix === 0 || ix === nx - 1 || iz === 0 || iz === nz - 1;
            const limit = p.y + (boundary ? Math.min(0, slope * tangent) : slope * tangent) - 0.105;
            surface.heights[cell] = Math.min(surface.heights[cell], limit);
          }
        }
      }
  for (const [r, t] of tracks) if (r.kind === "road") for (const [p, dir2] of [[t[0], -1], [t.at(-1), 1]]) {
    const R = Math.max(edgeWidth(r, 1), edgeWidth(r, -1)) + 0.7 + STEP * Math.SQRT2;
    for (let j = index(p.z - R); j <= index(p.z + R); j++) for (let i = col(p.x - R); i <= col(p.x + R); i++) {
      const dx = xMin + i * STEP - p.x, dz = north + j * STEP - p.z, id = j * (nx + 1) + i;
      if (Math.hypot(dx, dz) > R || dir2 * (dx * Math.cos(p.angle) + dz * Math.sin(p.angle)) < -STEP) continue;
      top[id] = Math.min(top[id], p.y - 0.11);
      surface.heights[id] = Math.min(surface.heights[id], top[id]);
    }
  }
  const padHeights = surface.heights.slice();
  const best = new Float64Array(padHeights.length).fill(Infinity);
  for (const o of m2.objects) {
    if (!["house", "tower", "shop", "konbini", "fuel", "station", "stop", "parking"].includes(o.kind) || Math.abs(o.offset ?? 0) > 1e-3) continue;
    const radius = Math.hypot(o.w, o.d) * 0.5 + 3 * STEP, c = Math.cos(o.angle), s = Math.sin(o.angle);
    const cells = [], heights = [];
    for (let j = index(o.z - radius); j <= index(o.z + radius); j++) for (let i = col(o.x - radius); i <= col(o.x + radius); i++) {
      const x = i * STEP + xMin - o.x, z = j * STEP + north - o.z, id = j * (nx + 1) + i;
      const u = Math.abs(c * x + s * z) - o.w / 2, v = Math.abs(c * z - s * x) - o.d / 2;
      const d = Math.hypot(Math.max(0, u), Math.max(0, v)) + Math.min(0, Math.max(u, v));
      if (d > STEP * 2.35 || surface.heights[id] <= 0) continue;
      if (d <= STEP * 0.8) heights.push(surface.heights[id]);
      cells.push({ id, d });
    }
    if (!heights.length) continue;
    heights.sort((a, b) => a - b);
    const floor = heights[Math.floor((heights.length - 1) * 0.36)];
    for (const { id, d } of cells) {
      if (d >= best[id]) continue;
      best[id] = d;
      const h = surface.heights[id];
      const blend = ease((d - STEP * 1.12) / (STEP * 1.23));
      const graded = lerp(floor, h, blend);
      padHeights[id] = Number.isFinite(top[id]) ? h : graded;
    }
  }
  surface.heights = padHeights;
  const walkways = paths ? m2.routes.filter((r) => r.kind === "foot" || r.kind === "bike") : [];
  if (paths && walkways.length) {
    const adjusted = padHeights.slice();
    const touched = new Float64Array(padHeights.length).fill(Infinity);
    const protectDeck = (a, b, c, cycle) => {
      const dx = b.x - a.x, dz = b.z - a.z, ex = c.x - a.x, ez = c.z - a.z;
      const area = dx * ez - dz * ex;
      if (Math.abs(area) < 1e-8) return;
      const gx = ((b.y - a.y) * ez - (c.y - a.y) * dz) / area;
      const gz = (dx * (c.y - a.y) - ex * (b.y - a.y)) / area;
      const left = clamp(Math.floor((Math.min(a.x, b.x, c.x) - xMin) / STEP), 0, nx - 1);
      const right = clamp(Math.floor((Math.max(a.x, b.x, c.x) - xMin) / STEP), 0, nx - 1);
      const northRow = clamp(Math.floor((Math.min(a.z, b.z, c.z) - north) / STEP), 0, nz - 1);
      const southRow = clamp(Math.floor((Math.max(a.z, b.z, c.z) - north) / STEP), 0, nz - 1);
      for (let j = northRow; j <= southRow; j++) for (let k = left; k <= right; k++) {
        const x = xMin + k * STEP, z = north + j * STEP;
        const id = j * (nx + 1) + k, stride = nx + 1;
        for (const reverse of [false, true]) {
          const x0 = reverse ? x + STEP : x, z0 = reverse ? z + STEP : z, step = reverse ? -STEP : STEP;
          const corners2 = reverse ? [id + stride + 1, id + stride, id + 1] : [id, id + 1, id + stride];
          const movable = corners2.map((i) => padHeights[i] > 0 && top[i] === Infinity && best[i] > STEP);
          if (!cycle && !movable.some(Boolean)) continue;
          const ceiling = (u, v) => a.y + gx * (x0 + u * step - a.x) + gz * (z0 + v * step - a.z) - 0.12;
          if (adjusted[corners2[0]] <= ceiling(0, 0) && adjusted[corners2[1]] <= ceiling(1, 0) && adjusted[corners2[2]] <= ceiling(0, 1)) continue;
          let poly = [a, b, c].map((p) => ({ u: (p.x - x0) / step, v: (p.z - z0) / step }));
          const edges = [(p) => p.u, (p) => p.v, (p) => 1 - p.u - p.v];
          for (const edge2 of edges) {
            const input = poly;
            poly = [];
            for (const [i, p] of input.entries()) {
              const q = input[i + 1] ?? input[0], f = edge2(p), g = edge2(q);
              if (f >= 0) poly.push(p);
              if (f < 0 && g > 0 || f > 0 && g < 0) {
                const t = f / (f - g);
                poly.push({ u: lerp(p.u, q.u, t), v: lerp(p.v, q.v, t) });
              }
            }
          }
          for (const { u, v } of poly) {
            const weights = [Math.max(0, 1 - u - v), Math.max(0, u), Math.max(0, v)];
            const ground = corners2.reduce((sum, i, n) => sum + weights[n] * adjusted[i], 0);
            const cut = ground - ceiling(u, v);
            if (cut <= 0) continue;
            const free = weights.reduce((sum, w, n) => sum + (movable[n] ? w * w : 0), 0);
            const share = cycle && free < 0.5;
            const canCut = (n) => movable[n] || share && padHeights[corners2[n]] > 0;
            const total = share ? weights.reduce((sum, w, n) => sum + (canCut(n) ? w * w : 0), 0) : free;
            if (total < 0.025) continue;
            for (const [n, i] of corners2.entries()) if (canCut(n))
              adjusted[i] = cycle ? Math.max(0.01, adjusted[i] - cut * weights[n] / total) : adjusted[i] - cut * weights[n] / total;
          }
        }
      }
    };
    for (const r of walkways) {
      const { profile } = pathProfile(surface, r, tracks, m2);
      paths.set(r, profile);
      if (r.stairs === "manual") continue;
      const radius = r.w / 2 + STEP * 1.65;
      for (let i = 1; i < profile.length; i++) {
        const a = profile[i - 1], b = profile[i];
        const dx = b.x - a.x, dz = b.z - a.z, run = b.length - a.length;
        if (run < 1e-3) continue;
        for (let j = index(Math.min(a.z, b.z) - radius); j <= index(Math.max(a.z, b.z) + radius); j++) {
          for (let k = col(Math.min(a.x, b.x) - radius); k <= col(Math.max(a.x, b.x) + radius); k++) {
            const id = j * (nx + 1) + k;
            const h = padHeights[id];
            if (h <= 0 || top[id] < Infinity || best[id] <= STEP) continue;
            const x = k * STEP + xMin - a.x, z = j * STEP + north - a.z;
            const along = (x * dx + z * dz) / run;
            const across = (z * dx - x * dz) / run;
            const margin = Math.hypot(Math.max(0, Math.abs(across) - r.w / 2), along - clamp(along, 0, run));
            if (margin >= radius - r.w / 2 || margin >= touched[id]) continue;
            touched[id] = margin;
            const weight = ease((margin - STEP * 1.28) / (STEP * 0.37));
            const slope = (b.y - a.y) / run;
            const endpoint = r.kind === "bike" && (i === 1 && a.lip && along < 0 || i === profile.length - 1 && b.lip && along > run);
            const level = a.y + slope * (endpoint ? clamp(along, 0, run) : along) + lerp(a.bank ?? 0, b.bank ?? 0, clamp(along / run)) * across - 0.17;
            adjusted[id] = lerp(level, h, weight);
          }
        }
      }
    }
    for (const [r, profile] of paths) {
      if (r.stairs === "manual") continue;
      for (let i = 1; i < profile.length; i++) {
        const a = profile[i - 1], b = profile[i];
        const leftA = pathEdge(a, -r.w / 2), rightA = pathEdge(a, r.w / 2);
        const leftB = pathEdge(b, -r.w / 2), rightB = pathEdge(b, r.w / 2);
        protectDeck(leftA, rightA, rightB, r.kind === "bike");
        protectDeck(rightB, leftB, leftA, r.kind === "bike");
      }
    }
    surface.heights = adjusted;
  }
  return surface;
}

// src/network.ts
function roadProfile(m2, r) {
  const trackRoute = r.kind === "road" || r.kind === "rail";
  const path = samplePath(r.points, trackRoute ? 2.45 : 3.8), scale = m2.settings.size / 1e3;
  const track = [];
  for (let i = 0; i < path.length; i++) {
    const p = path[i], a = path[Math.max(0, i - 1)], c = path[Math.min(i + 1, path.length - 1)];
    const d1 = dist(a, p) || 1, d2 = dist(p, c) || 1;
    const angle = Math.atan2((c.z - p.z) / d2 + (p.z - a.z) / d1, (c.x - p.x) / d2 + (p.x - a.x) / d1);
    const ground = height(m2, p.x, p.z);
    const y = Math.max(ground + 1, 5);
    track.push({ ...p, ground, angle, y, length: i ? track[i - 1].length + dist(a, p) : 0 });
  }
  const first = track[0], last = track.at(-1);
  for (const node of track) {
    const u = node.length / (last.length || 1);
    if (r.kind === "tunnel") node.y = lerp(portalY(m2, first), portalY(m2, last), u);
    else if (r.kind === "pier") node.y = r.deck !== void 0 ? Math.max(r.deck, node.ground + 0.45) : Math.max(node.ground + 0.23, 1.15);
  }
  if (trackRoute) {
    const width = Math.max(edgeWidth(r, -1), edgeWidth(r, 1)) + 0.8;
    const angles = track.map((p, i) => {
      let a = i, b = i;
      const window2 = Math.min(width * 0.55, 9);
      while (a > 0 && p.length - track[a].length < window2) a--;
      while (b < track.length - 1 && track[b].length - p.length < window2) b++;
      return Math.atan2(track[b].z - track[a].z, track[b].x - track[a].x);
    });
    for (let i = 1; i < angles.length; i++) {
      const delta = angles[i] - angles[i - 1];
      angles[i] = angles[i - 1] + Math.atan2(Math.sin(delta), Math.cos(delta));
    }
    for (let pass = 0; pass < 8; pass++)
      for (let i = 1; i < angles.length; i++) {
        const cap = (track[i].length - track[i - 1].length) * 0.9 / width;
        const d = angles[i] - angles[i - 1], move = (d - Math.max(-cap, Math.min(cap, d))) / 2;
        angles[i] -= move;
        angles[i - 1] += move;
      }
    track.forEach((v, i) => v.angle = angles[i]);
    layGrade(track, r, scale);
  }
  return track;
}
function atDistance(track, d) {
  let low = 0, high = track.length - 1;
  while (low + 1 < high) {
    const mid = low + high >> 1;
    if (track[mid].length < d) low = mid;
    else high = mid;
  }
  const a = track[low], b = track[high], t = (d - a.length) / (b.length - a.length || 1);
  return {
    x: lerp(a.x, b.x, t),
    z: lerp(a.z, b.z, t),
    y: lerp(a.y, b.y, t),
    ground: lerp(a.ground, b.ground, t),
    length: d,
    angle: a.angle + t * Math.atan2(Math.sin(b.angle - a.angle), Math.cos(b.angle - a.angle)),
    bridge: t < 0.5 ? a.bridge : b.bridge
  };
}
function shift(p, u) {
  return { ...p, x: p.x - Math.sin(p.angle) * u, z: p.z + Math.cos(p.angle) * u };
}
function deckStrip(a, b, left, right) {
  return [shift(a, -left), shift(b, -left), shift(b, right), shift(a, right)];
}
function clipDeck(subject, clip2) {
  let polygon = subject;
  for (let i = 0; i < clip2.length && polygon.length; i++) {
    const a = clip2[i], b = clip2[(i + 1) % clip2.length];
    const signed = (p) => (b.x - a.x) * (p.z - a.z) - (b.z - a.z) * (p.x - a.x);
    const source = polygon;
    polygon = [];
    for (let k = 0; k < source.length; k++) {
      const p = source[k], q = source[(k + 1) % source.length], u = signed(p), v = signed(q);
      if (u >= 0) polygon.push(p);
      if (u < 0 && v > 0 || u > 0 && v < 0) {
        const f = u / (u - v);
        polygon.push({ x: lerp(p.x, q.x, f), z: lerp(p.z, q.z, f) });
      }
    }
  }
  return polygon;
}
function crossingSpans(node, tracks) {
  const spans = /* @__PURE__ */ new Map();
  const include = (route, a, b) => {
    const range = spans.get(route);
    spans.set(route, { from: Math.min(range?.from ?? Infinity, a.length), to: Math.max(range?.to ?? -Infinity, b.length) });
  };
  const index = (t, at) => Math.max(1, t.findIndex((p) => p.length >= at - 1e-6));
  for (const road of node.links.filter((l) => l.route.kind === "road")) {
    const rt = tracks.get(road.route);
    for (const rail of node.links.filter((l) => l.route.kind === "rail")) {
      const tt = tracks.get(rail.route);
      const pending = [[index(rt, road.at), index(tt, rail.at)]];
      const seen = /* @__PURE__ */ new Set();
      while (pending.length) {
        const [i, k] = pending.pop();
        if (i < 1 || i >= rt.length || k < 1 || k >= tt.length) continue;
        const key = i * tt.length + k;
        if (seen.has(key)) continue;
        seen.add(key);
        const roadway2 = deckStrip(rt[i - 1], rt[i], edgeWidth(road.route, -1) + 0.7, edgeWidth(road.route, 1) + 0.7);
        const ballast = deckStrip(tt[k - 1], tt[k], rail.route.w / 2, rail.route.w / 2);
        if (clipDeck(roadway2, ballast).length < 3) continue;
        include(road.route, rt[i - 1], rt[i]);
        include(rail.route, tt[k - 1], tt[k]);
        for (const dx of [-1, 0, 1]) for (const dz of [-1, 0, 1]) pending.push([i + dx, k + dz]);
      }
    }
  }
  return spans;
}
function crossingSpan(node, link) {
  return node.crossingSpans?.get(link.route) ?? { from: link.at - node.radius, to: link.at + node.radius };
}
function levelCrossingApproaches(node, road, track) {
  const { from, to } = crossingSpan(node, road);
  return [-1, 1].flatMap((dir2) => {
    const at = dir2 > 0 ? from - 2 : to + 2;
    if (at < 0 || at > track.at(-1).length) return [];
    const center = atDistance(track, at);
    const side = road.route.traffic === "left" ? -dir2 : dir2;
    const width = edgeWidth(road.route, side) + 1.4;
    return [{ center, side, width, post: shift(center, side * width) }];
  });
}
function crossingBands(route, nodes) {
  return nodes.flatMap((node) => node.kind === "crossing" ? node.links.filter((link) => link.route === route).map((link) => crossingSpan(node, link)) : []);
}
function crossingCurb(bounds, at) {
  return bounds.reduce((h, { from, to }) => Math.min(h, clamp(Math.max(from - at, at - to) / 3)), 1);
}
function sidewalkLift(route, crossings, at, curbHeight = 0.18) {
  return lerp(route.kind === "road" ? 8e-3 : 0.012, curbHeight, crossingCurb(crossings, at));
}
var isBridge = (r, p) => r.kind === "pier" || r.base === "bridge" || !!p.bridge && (!r.base || r.base === "auto");
function crossingApproach(m2, r, t, d) {
  if ([d - 1.4, d, d + 1.4].some((at) => isBridge(r, atDistance(t, at)))) return false;
  const p = atDistance(t, d);
  return [-1, 1].every((side) => {
    const q = shift(p, side * (edgeWidth(r, side) + 2.4));
    const ground = height(m2, q.x, q.z);
    return ground > 0.25 && p.y - ground < 1.8;
  });
}
function analyzeNetwork(tracks, scale) {
  const clearances = /* @__PURE__ */ new Map();
  const grid = /* @__PURE__ */ new Map(), nodes = [];
  const cross = (a, b) => a.x * b.z - a.z * b.x;
  const minus = (a, b) => ({ x: a.x - b.x, z: a.z - b.z });
  for (const [route, t] of tracks) {
    if (route.kind !== "rail" && route.kind !== "road") continue;
    for (let i = 1; i < t.length; i++) {
      const a = t[i - 1], b = t[i], span = { a, b, route }, v = minus(b, a);
      const seen = /* @__PURE__ */ new Set();
      for (let ix = Math.floor((Math.min(a.x, b.x) - 0.01) / 16); ix <= Math.floor((Math.max(a.x, b.x) + 0.01) / 16); ix++)
        for (let iz = Math.floor((Math.min(a.z, b.z) - 0.01) / 16); iz <= Math.floor((Math.max(a.z, b.z) + 0.01) / 16); iz++) {
          const key = ix + iz * 128, bucket = grid.get(key) ?? [];
          for (const other of bucket) {
            if (other.route === route || seen.has(other)) continue;
            seen.add(other);
            const w = minus(other.b, other.a), gap = minus(other.a, a), det = cross(v, w);
            let f, g;
            if (Math.abs(det) < 1e-7) {
              if (route.kind !== other.route.kind) continue;
              f = a === t[0] ? 0 : b === t.at(-1) ? 1 : -1;
              const ot = tracks.get(other.route);
              g = other.a === ot[0] ? 0 : other.b === ot.at(-1) ? 1 : -1;
              const dot = (p2, q) => p2.x * q.x + p2.z * q.z;
              const ab = f === 0 ? a : b, cd = g === 0 ? other.a : other.b;
              if (f >= 0 && g >= 0 && dist(ab, cd) < 1e-3 && dot(v, w) * (f === g ? 1 : -1) < 0) {
              } else if (route.kind === "rail" && route.branch && f >= 0 && dist(a, b) > 1e-3 && dot(w, w) > 1e-3) {
                g = dot(minus(ab, other.a), w) / dot(w, w);
                if (Math.abs(cross(minus(ab, other.a), w)) > 1e-3 * Math.sqrt(dot(w, w))) continue;
              } else if (other.route.kind === "rail" && other.route.branch && g >= 0 && dist(other.a, other.b) > 1e-3 && dot(v, v) > 1e-3) {
                f = dot(minus(cd, a), v) / dot(v, v);
                if (Math.abs(cross(minus(cd, a), v)) > 1e-3 * Math.sqrt(dot(v, v))) continue;
              } else continue;
            } else {
              f = cross(gap, w) / det;
              g = cross(gap, v) / det;
            }
            if (f < -1e-5 || f > 1.00001 || g < -1e-5 || g > 1.00001) continue;
            const ha = lerp(a.y, b.y, f), hb = lerp(other.a.y, other.b.y, g);
            const links = [
              { route, at: lerp(a.length, b.length, f) },
              { route: other.route, at: lerp(other.a.length, other.b.length, g) }
            ];
            const lift = (r, d) => lerp(r.startHeight ?? 0, r.endHeight ?? 0, d / (tracks.get(r).at(-1).length || 1));
            const landing2 = links.find((l) => l.route.approach && tracks.get(l.route).at(-1).length - l.at < 0.02);
            const raised = Math.abs(lift(route, links[0].at) - lift(other.route, links[1].at)) > 1.8;
            const bankJoin = !raised && links.every(({ route: route2, at }) => {
              const profile = tracks.get(route2);
              const end = at < 0.01 ? profile[0] : profile.at(-1);
              return Math.abs(at - end.length) < 0.01 && end.ground > 0.18;
            });
            if (!landing2 && !bankJoin && Math.abs(ha - hb) * scale > 1.8 && (raised || isBridge(route, atDistance(t, links[0].at)) || isBridge(other.route, atDistance(tracks.get(other.route), links[1].at)))) {
              if (Math.abs(det) < 1e-7) continue;
              const upper = links[ha > hb ? 0 : 1];
              const lower = links[ha > hb ? 1 : 0].route;
              const sin = Math.abs(det) / (dist(a, b) * dist(other.a, other.b));
              const cos = Math.sqrt(Math.max(0, 1 - sin * sin));
              const margin = Math.max(edgeWidth(lower, -1), edgeWidth(lower, 1)) + 2.5;
              const half = Math.max(edgeWidth(upper.route, -1), edgeWidth(upper.route, 1));
              const radius2 = (margin + half * cos) / Math.max(sin, 0.1);
              const clearance = Math.abs(ha - hb);
              const reserved = clearances.get(upper.route) ?? [];
              const prev2 = reserved.find((s) => Math.abs(s.at - upper.at) < 0.01);
              if (prev2) {
                prev2.radius = Math.max(prev2.radius, radius2);
                prev2.clearance = Math.min(prev2.clearance, clearance);
              } else reserved.push({ at: upper.at, radius: radius2, clearance });
              clearances.set(upper.route, reserved);
              continue;
            }
            const p = { x: lerp(a.x, b.x, f), z: lerp(a.z, b.z, f) };
            const y = Math.max(ha, hb);
            const prev = nodes.find((n) => dist(n, p) < 0.65 && Math.abs(n.y - y) * scale < 1.8);
            if (prev) {
              for (const link of links)
                if (!prev.links.some((l) => l.route === link.route)) prev.links.push(link);
              continue;
            }
            const radius = Math.max(...links.flatMap(({ route: r }) => [edgeWidth(r, -1), edgeWidth(r, 1)])) + 3.5;
            nodes.push({ ...p, y, radius, links, angle: Math.atan2(w.z, w.x), kind: "junction" });
          }
          bucket.push(span);
          grid.set(key, bucket);
        }
    }
  }
  for (const node of [...nodes]) {
    if (node.links.length !== 2) continue;
    const branch = node.links.find(({ route, at }) => route.kind === "rail" && route.branch && Math.min(at, tracks.get(route).at(-1).length - at) < 0.1);
    if (!branch) continue;
    const other = node.links.find((l) => l !== branch);
    if (other.route.kind !== "rail") continue;
    for (let i = nodes.length - 1; i >= 0; i--) {
      const overlap = nodes[i];
      if (overlap === node || overlap.links.length !== 2) continue;
      const link = overlap.links.find((l) => l.route === branch.route);
      const host = overlap.links.find((l) => l.route === other.route);
      if (!link || !host || Math.abs(link.at - branch.at) > 30 || Math.abs(host.at - other.at) > 30) continue;
      const a = atDistance(tracks.get(link.route), link.at), b = atDistance(tracks.get(host.route), host.at);
      if (Math.abs(Math.cos(a.angle - b.angle)) >= 0.97) nodes.splice(i, 1);
    }
  }
  for (const node of nodes) {
    const rail = node.links.filter((l) => l.route.kind === "rail").length;
    const arms = node.links.reduce(
      (sum, l) => sum + (Math.min(l.at, tracks.get(l.route).at(-1).length - l.at) < 0.5 ? 1 : 2),
      0
    );
    if (arms === 2 && rail !== 1) node.continuation = true;
    if (!rail && node.links.length === 2 && !node.continuation) {
      const theta = node.links.map((l) => atDistance(tracks.get(l.route), l.at).angle);
      const half = Math.acos(Math.min(1, Math.abs(Math.cos(theta[0] - theta[1])))) * 0.5;
      const outer = node.radius - 3.5;
      node.radius = Math.max(node.radius, Math.min(node.radius * 2.35, outer / Math.tan(half) + 3.5));
    }
    node.kind = rail && rail < node.links.length ? "crossing" : rail ? arms < 4 ? "switch" : "railcross" : arms >= 4 ? "junction" : node.links.some((l) => l.route.branch) ? "exit" : "fork";
    if (node.kind === "crossing") {
      node.crossingSpans = crossingSpans(node, tracks);
      for (const link of node.links) {
        const { from, to } = crossingSpan(node, link);
        node.radius = Math.max(node.radius, link.at - from, to - link.at);
      }
    }
  }
  approachGrades(tracks, nodes);
  for (const [bore, line] of tracks) {
    if (bore.kind !== "tunnel" || line.length < 2) continue;
    for (const portal of [line[0], line.at(-1)]) {
      for (const [road, t] of tracks) {
        if (road.kind !== (bore.interior ?? "road") || t.length < 2) continue;
        for (const tip of [t[0], t.at(-1)]) {
          if (dist(tip, portal) > 0.03) continue;
          const length2 = t.at(-1).length;
          const stop = nodes.flatMap((j) => j.links.filter((l) => l.route === road).map((l) => ({ j, d: Math.abs(l.at - tip.length) }))).sort((a, b) => a.d - b.d)[0];
          const room = stop ? Math.max(stop.d * 0.55, stop.d - stop.j.radius) : length2 * 0.5;
          const run = Math.min(room, Math.max(14, Math.abs(portal.y - tip.y) * 12));
          if (run < 1e-3) continue;
          const correction = portal.y - tip.y;
          for (const p of t) {
            const d = Math.abs(p.length - tip.length), f = clamp(d / run);
            if (road.approach && stop && d <= stop.d) {
              const u = clamp(d / room);
              p.y = lerp(portal.y, stop.j.y, u * u * (3 - 2 * u));
              p.bridge = p.ground < 0 || p.y - p.ground > 5;
            } else p.y += correction * (1 - f * f * (3 - 2 * f));
          }
          if (road.approach) tip.angle = portal.angle + (Math.cos(tip.angle - portal.angle) < 0 ? Math.PI : 0);
        }
      }
    }
  }
  for (const [pier, t] of tracks) if (pier.kind === "pier" && !pier.harbor) {
    for (const end of [t[0], t.at(-1)]) {
      const near = end === t[0] ? t[1] : t.at(-2);
      if (!near) continue;
      const lip = pathLip(tracks, end, near, 2);
      if (!lip || lip.gap > 2) continue;
      const { x, z, y } = lip;
      Object.assign(end, { x, z, angle: outward(lip) + (end === t[0] ? 0 : Math.PI) });
      const run = Math.min(t.at(-1).length, Math.max(9, Math.abs(y - t[Math.floor(t.length / 2)].y) * 6));
      for (const p of t) {
        if (!run) continue;
        const f = Math.min(1, Math.abs(p.length - end.length) / run);
        p.y = lerp(y, p.y, f * f * (3 - 2 * f));
      }
    }
  }
  for (const [r, spans] of clearances) if (!r.base || r.base === "auto") {
    for (const p of tracks.get(r))
      if (spans.some((s) => Math.abs(s.at - p.length) <= s.radius + 3.8 / scale)) p.bridge = true;
  }
  for (const node of nodes)
    for (const { route, at } of node.links) {
      const t = tracks.get(route);
      const crossing = node.kind === "crossing" ? crossingSpan(node, { route, at }) : void 0;
      for (const d of crossing ? [crossing.from - 3, crossing.from, crossing.to, crossing.to + 3] : [at - node.radius, at + node.radius]) {
        if (d <= 0 || d >= t.at(-1).length) continue;
        const i = t.findIndex((p) => p.length >= d);
        if (i > 0 && Math.min(t[i].length - d, d - t[i - 1].length) > 1e-3)
          t.splice(i, 0, atDistance(t, d));
      }
      if (crossing) {
        for (const p of t) if (p.length >= crossing.from && p.length <= crossing.to) p.y = node.y;
      }
    }
  return { junctions: nodes, clearances };
}
function parkingBays(r, t, joints, mouths = []) {
  const bays2 = [];
  const angle = (r.parkAngle ?? 45) * Math.PI / 180;
  const spacing = 3.1 / Math.sin(angle);
  for (const side of [-1, 1]) {
    if (!hasParking(r, side)) continue;
    for (let d = 5; d < t.at(-1).length - 5; d += spacing) {
      if (joints.some((j) => j.links.some((l) => l.route === r && Math.abs(l.at - d) < j.radius + 5)))
        continue;
      if (mouths.some((mouth) => mouth.side === side && Math.abs(mouth.at - d) < mouth.half + spacing / 2 + 2.8 * Math.abs(Math.cos(angle))))
        continue;
      const base = atDistance(t, d);
      if (isBridge(r, base)) continue;
      const p = shift(base, side * (r.w / 2 + 3.75));
      const divider = shift(atDistance(t, d + spacing / 2), side * (r.w / 2 + 3.75));
      divider.angle += side * angle;
      bays2.push({ ...p, divider, angle: p.angle + side * angle });
    }
  }
  return bays2;
}

// src/edges.ts
function bands(r, side) {
  const lane = side < 0 ? r.left : r.right;
  const kinds = lane === "both" ? ["bike", "foot"] : lane && lane !== "none" ? [lane] : [];
  return kinds.map((kind, i) => ({ kind, offset: r.w / 2 + 0.7 + (hasParking(r, side) ? 6.5 : 0) + i * 3 }));
}
function sideGap(tracks, j, r, a, b, side) {
  const l = j.links.find((l2) => l2.route === r);
  if (!l || Math.abs((a.length + b.length) / 2 - l.at) >= j.radius) return false;
  if (j.kind === "crossing" || j.kind === "switch" || j.kind === "railcross") return false;
  if (j.continuation) return true;
  const { angle } = atDistance(tracks.get(r), l.at);
  return junctionArms(tracks, j).some(({ route, p }) => route !== r && side * ((p.z - j.z) * Math.cos(angle) - (p.x - j.x) * Math.sin(angle)) > 0.01);
}
function junctionArms(tracks, j) {
  return j.links.flatMap(({ route, at }) => {
    const t = tracks.get(route);
    return [-1, 1].flatMap((dir2) => {
      const d = at + dir2 * j.radius;
      if (d < 0 || d > t.at(-1).length) return [];
      const p = atDistance(t, d);
      const angle = (p.angle + (dir2 < 0 ? Math.PI : 0) + 2 * Math.PI) % (2 * Math.PI);
      return [{ route, p, dir: dir2, angle }];
    });
  }).sort((a, b) => a.angle - b.angle);
}
function streetApproaches(m2, r, t, junctions) {
  if (r.kind !== "road") return [];
  const length2 = t.at(-1).length;
  const nodes = junctions.flatMap((node) => node.links.filter((l) => l.route === r).map((link) => ({ node, link })));
  const foot = (side) => bands(r, side).some((b) => b.kind === "foot");
  const crossings = r.crosswalk !== false && foot(-1) && foot(1);
  return nodes.flatMap(({ node, link }) => {
    if (node.kind === "crossing" || node.continuation) return [];
    return [-1, 1].flatMap((dir2) => {
      const d = link.at + dir2 * (node.radius + 1.6);
      const clear2 = (at, half) => at - half >= 0 && at + half <= length2 && !nodes.some((other) => other.node !== node && Math.abs(other.link.at - at) < other.node.radius + half);
      if (!clear2(d, 1.6)) return [];
      const arrows = d + dir2 * 4.5;
      return [{ node, dir: dir2, d, zebra: crossings && crossingApproach(m2, r, t, d), arrows: clear2(arrows, 3) ? arrows : void 0 }];
    });
  });
}
function fillet(start, end, a, b, reach) {
  const points = [];
  for (let u = 0; u <= 8; u++) {
    const f = u / 8, v = 1 - f;
    const axis = (k, trig) => lerp(start[k], end[k], f * f * (3 - 2 * f)) - 3 * f * v * reach * (v * trig(a) + f * trig(b));
    points.push({ ...start, x: axis("x", Math.cos), z: axis("z", Math.sin), y: lerp(start.y, end.y, f), angle: 0 });
  }
  points.forEach((p, k) => {
    const q = points[Math.max(0, k - 1)], e = points[Math.min(8, k + 1)];
    p.angle = k === 0 ? a + Math.PI : k === 8 ? b : Math.atan2(e.z - q.z, e.x - q.x);
  });
  return points;
}
var asphaltEdge = (r, side) => r.w / 2 + (hasParking(r, side) ? 6.5 : 0);
function streetSeams(tracks, junctions) {
  return junctions.map((j) => {
    if (j.continuation || j.links.length !== 2 || j.links.some((l) => l.route.kind !== "road")) return j;
    const arms = junctionArms(tracks, j);
    if (arms.length !== 2 || arms[0].route === arms[1].route) return j;
    if (Math.cos(arms[0].angle - arms[1].angle) > 0.75) return j;
    return { ...j, continuation: true };
  });
}
function streetRims(tracks, j) {
  const arms = junctionArms(tracks, j);
  return arms.flatMap((a, i) => {
    const b = arms[(i + 1) % arms.length];
    if (a.route === b.route && !j.continuation) return [];
    const theta = (b.angle - a.angle + 2 * Math.PI) % (2 * Math.PI);
    if (theta < 0.01 || theta > (j.continuation ? 2 * Math.PI - 0.01 : Math.PI + 0.32)) return [];
    function boundary(from, to) {
      const start = shift(a.p, a.dir * (asphaltEdge(a.route, a.dir) + from));
      const end = shift(b.p, -b.dir * (asphaltEdge(b.route, -b.dir) + to));
      return fillet(start, end, a.angle, b.angle, Math.min(dist(start, end) * 0.43, j.radius * 0.65));
    }
    return [{ a, b, asphalt: boundary(0, 0), curb: boundary(0.7, 0.7), boundary }];
  });
}
function corners(tracks, junctions) {
  const curves = [];
  for (const j of junctions) {
    if (!["junction", "fork", "exit"].includes(j.kind)) continue;
    const rims = streetRims(tracks, j).map((rim) => ({
      ...rim,
      first: bands(rim.a.route, rim.a.dir),
      last: bands(rim.b.route, -rim.b.dir)
    }));
    const hasBike = (lanes2) => lanes2.some((b) => b.kind === "bike");
    const changesSide = j.continuation && rims.length === 2 && rims.every(({ first, last }) => hasBike(first) !== hasBike(last)) && hasBike(rims[0].first) === hasBike(rims[1].first);
    const verges = [];
    for (const { a, b, curb, boundary, first, last } of rims) {
      let inner = curb, from = 0.7, to = 0.7;
      for (const kind of ["bike", "foot"]) {
        const left = first.some((v) => v.kind === kind), right = last.some((v) => v.kind === kind);
        if (!left && !right) continue;
        if (left) from += 3;
        if (right) to += 3;
        const outer = boundary(from, to);
        const points = inner.map((p, k) => ({ ...p, x: (p.x + outer[k].x) / 2, z: (p.z + outer[k].z) / 2 }));
        const verge = changesSide && kind === "bike";
        if (verge) verges.push(outer);
        curves.push({ route: left ? a.route : b.route, kind: verge ? "verge" : kind, points, inner, outer });
        inner = outer;
      }
    }
    if (changesSide) {
      const start = hasBike(rims[0].first);
      const inner = [], outer = [], points = [];
      for (const [i, a] of verges[0].entries()) {
        const b = verges[1][verges[1].length - 1 - i];
        const t = i / (verges[0].length - 1);
        const f = t * t * (3 - 2 * t);
        const width = Math.min(1, 3 / dist(a, b));
        const offset = (1 - width) * (start ? f : 1 - f);
        const point2 = (u) => ({ ...a, x: lerp(a.x, b.x, u), z: lerp(a.z, b.z, u) });
        outer.push(point2(offset));
        inner.push(point2(offset + width));
        points.push(point2(offset + width / 2));
      }
      curves.push({ route: rims[0].a.route, kind: "bike", points, inner, outer, crossing: true });
    }
  }
  return curves;
}

// src/access.ts
var facade = (o) => ["shop", "tower", "house"].includes(o.kind);
var wallAngles = { front: 0, right: -Math.PI / 2, back: Math.PI, left: Math.PI / 2 };
function entry(m2, o, face, percent = o.doorOffset ?? 0) {
  const side = face === "left" || face === "right";
  const angle = o.angle + wallAngles[face], dx = -Math.sin(angle), dz = Math.cos(angle);
  const offset = percent / 100 * (side ? o.d : o.w) / 2;
  const depth = (side ? o.w : o.d) / 2;
  const y = height(m2, o.x, o.z) + (o.offset ?? 0) + (["stop", "station", "plaza"].includes(o.kind) ? 1.05 : facade(o) ? 0.22 : 0.63);
  const door = { x: o.x + dx * depth + dz * offset, z: o.z + dz * depth - dx * offset, y };
  return { door, angle, face, offset: percent, step: { x: door.x + dx, z: door.z + dz, y }, length: 0 };
}
function walkAccess(m2, tracks, junctions, graded = m2, paths) {
  const doors = /* @__PURE__ */ new Map(), frontages = /* @__PURE__ */ new Map(), parkingMouths = /* @__PURE__ */ new Map(), spans = [];
  for (const route of m2.routes) {
    if (route.kind === "foot" || route.kind === "pier") {
      const path = route.kind === "foot" ? paths?.get(route) ?? pathProfile(graded, route, tracks, m2).profile : tracks.get(route);
      for (let j = 1; j < path.length; j++) {
        const a = path[j - 1], b = path[j];
        spans.push({ route, a, b, width: route.w, stairs: "steps" in b && !!b.steps });
      }
    }
    if (route.kind !== "road" && route.kind !== "rail") continue;
    const t = tracks.get(route);
    const nodes = junctions.filter((j) => j.links.some((l) => l.route === route));
    const crossings = crossingBands(route, nodes);
    const offsets = [];
    for (const side of [-1, 1]) {
      const lane = bands(route, side).find((l) => l.kind === "foot");
      if (!lane) continue;
      const u = side * (lane.offset + 1.5);
      offsets.push(u);
      const points = t.map((p) => ({ ...shift(p, u), y: p.y + sidewalkLift(route, crossings, p.length) }));
      for (let i = 1; i < t.length; i++) {
        if (nodes.some((j) => sideGap(tracks, j, route, t[i - 1], t[i], side))) continue;
        spans.push({ a: points[i - 1], b: points[i], width: 3, route, elevated: isBridge(route, t[i - 1]) || isBridge(route, t[i]) });
      }
    }
    for (const { d, zebra } of streetApproaches(graded, route, t, nodes)) {
      if (!zebra) continue;
      const base = atDistance(t, d);
      base.y += 0.18;
      spans.push({ a: shift(base, offsets[0]), b: shift(base, offsets[1]), width: 2.4, route, crossing: true });
    }
  }
  for (const c of corners(tracks, junctions))
    if (c.kind === "foot") {
      const pts = c.points.map((p) => ({ ...p, y: p.y + 0.18 }));
      for (let i = 1; i < pts.length; i++)
        spans.push({ route: c.route, a: pts[i - 1], b: pts[i], width: 3 });
    }
  const lots = m2.objects.filter(isBuilding);
  const roads = m2.routes.filter((r) => r.kind === "road" || r.kind === "rail");
  for (const o of lots) {
    const driveway2 = o.kind === "parking" || o.kind === "konbini";
    const carAccess = driveway2 ? parkingAccess(graded, o, tracks, junctions) : void 0;
    if (carAccess || o.kind === "parking" || o.kind === "stop" && o.attached) {
      const lip = driveway2 ? carAccess : frontageLip(o, tracks, junctions);
      if (!lip) continue;
      frontages.set(o, lip);
      if (driveway2) {
        const mouths = parkingMouths.get(lip.road) ?? [];
        mouths.push({ at: lip.at, side: lip.side, half: parkingMouthHalf(o, 1e3 / m2.settings.size) });
        parkingMouths.set(lip.road, mouths);
      }
      const walk = bands(lip.road, lip.side).find((b) => b.kind === "foot");
      if (!walk) continue;
      const center = shift(atDistance(tracks.get(lip.road), lip.at), lip.side * (walk.offset + 1.5));
      const link = { x: center.x, z: center.z, y: lip.y };
      const ent = entry(graded, o, "front", 0);
      if (o.kind === "konbini") {
        ent.door.x = o.x - Math.sin(o.angle) * o.d * 0.073;
        ent.door.z = o.z + Math.cos(o.angle) * o.d * 0.073;
      }
      ent.door.y = driveway2 ? parkingHeight(graded, o, lip, 0, o.d / 2) : lip.y;
      const step = { x: lip.x, z: lip.z, y: lip.y + (driveway2 ? asphaltLift : 0) };
      doors.set(o, { ...ent, step, link, route: lip.road, length: dist(ent.door, step) + dist(step, link) });
      continue;
    }
    const limit = (o.kind === "station" ? 65 : 42) + Math.hypot(o.w, o.d) / 2;
    const nearby = spans.filter(
      (s) => !s.crossing && !s.elevated && !s.stairs && Math.abs(o.x - s.a.x) < limit && Math.abs(o.z - s.a.z) < limit
    );
    const obstacles = lots.filter((t) => t !== o && dist(o, t) < limit + Math.hypot(t.w, t.d) / 2);
    const avoid = roads.filter((r) => nearest(o, r).d < limit + r.w / 2);
    const choices = o.face && o.face !== "auto" ? [o.face] : o.kind === "station" ? ["back", "left", "right"] : Object.keys(wallAngles);
    let best = Infinity, chosen = entry(facade(o) ? graded : m2, o, choices[0]);
    const offsets = o.doorOffset === void 0 ? [0, -35, 35, -65, 65] : [o.doorOffset];
    for (const offset of offsets) {
      if (offset !== 0 && chosen.link && chosen.offset === 0) break;
      for (const f of choices) {
        const door = entry(facade(o) ? graded : m2, o, f, offset), p = door.step;
        for (const s of nearby) {
          const { a, b } = s, dx = b.x - a.x, dz = b.z - a.z;
          const t = clamp(((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1));
          const link = { x: a.x + t * dx, z: a.z + t * dz, y: lerp(a.y, b.y, t) };
          const len = dist(p, link);
          const score = len + (s.route.accessFor && s.route.accessFor === o.id ? -12 : 0) + (f === (o.kind === "station" ? "back" : "front") ? 0 : 1.75) + ((o.source || o.attached) && s.route.id !== (o.source ?? o.attached) ? 6 : 0);
          if (score >= best || len > (o.kind === "station" ? 56 : 36) || Math.abs(link.y - p.y) > 0.75 + len * 0.34) continue;
          const outward2 = -(link.x - p.x) * Math.sin(door.angle) + (link.z - p.z) * Math.cos(door.angle);
          if (outward2 + 1e-3 < len * 0.28) continue;
          let valid = true;
          const n = Math.max(1, Math.ceil(len / 1.3)), approach = [];
          const arm = Math.min(4, len * 0.35);
          const step = { ...p, y: lerp(p.y, link.y, 1 / (1 + len)) };
          let length2 = 1, prev = step;
          for (let i = 0; i <= n; i++) {
            const u = i / n, v = 1 - u, t2 = u * u * (2 - u), lead = 3 * u * v * v * arm;
            const x = lerp(p.x, link.x, t2) - Math.sin(door.angle) * lead, z = lerp(p.z, link.z, t2) + Math.cos(door.angle) * lead, q = { x, z }, h = height(graded, x, z), y = lerp(step.y, link.y, u);
            if (!onMap(m2, x, z) || h < 0.1 || h > y + (i === 0 || i === n ? 0.12 : 1.6) || obstacles.some((lot) => footprint(lot, q, 0.95)) || avoid.some((r) => nearest(q, r).d < r.w / 2 + 0.38)) {
              valid = false;
              break;
            }
            if (i > 0 && i < n) approach.push({ x, z, y: Math.max(h + 0.11, y) });
            length2 += dist(prev, q);
            prev = { x, z, y };
          }
          if (!valid) continue;
          best = score;
          chosen = { ...door, step, approach, link, route: s.route, length: length2 };
        }
      }
    }
    doors.set(o, chosen);
  }
  return { doors, spans, frontages, parkingMouths };
}

// src/frontage.ts
function siteTown(m2) {
  const parcels = m2.objects.filter((o) => o.source && (facade(o) || o.kind === "parking"));
  if (!parcels.length) return;
  const tracks = /* @__PURE__ */ new Map();
  for (const r of m2.routes) if (r.kind === "road" || r.kind === "rail" || r.kind === "pier") tracks.set(r, roadProfile(m2, r));
  const { junctions } = analyzeNetwork(tracks, m2.settings.size / 1e3);
  function check() {
    const ground = gradedSurface(m2, tracks);
    const { doors, frontages } = walkAccess(m2, tracks, junctions, ground);
    return parcels.filter((o) => o.kind === "parking" ? !frontages.has(o) : !doors.get(o)?.link);
  }
  const pending = new Set(check());
  if (!pending.size) return;
  const taken = m2.objects.filter((o) => isBuilding(o) && !pending.has(o));
  const fronts = [];
  for (const [road, t] of tracks) if (road.kind === "road") {
    const nodes = junctions.filter((j) => j.links.some((l) => l.route === road));
    let next = 9;
    for (const p of t) {
      if (p.length < next || p.length > t.at(-1).length - 9 || p.bridge) continue;
      next = p.length + 4;
      if (nodes.some((j) => dist(p, j) < j.radius + 10)) continue;
      for (const side of [-1, 1]) {
        const way = side < 0 ? road.left : road.right;
        if (way === "foot" || way === "both") fronts.push({ p, road, side });
      }
    }
  }
  for (const o of pending) {
    const choices = fronts.filter((f) => dist(o, f.p) < 165).map((f) => ({ ...f, cost: dist(o, f.p) + (f.road.id === o.source ? 0 : 26) })).sort((a, b) => a.cost - b.cost);
    for (const { road, side, p } of choices) {
      const site = shift(p, side * (edgeWidth(road, side) + 4 + o.d / 2));
      const q = { ...o, x: site.x, z: site.z, angle: p.angle + (side > 0 ? Math.PI : 0), source: road.id };
      if (Math.abs(height(m2, q.x, q.z) - p.y) > 1.65 || q.kind === "parking" && !frontageLip(q, tracks, junctions, 1e3 / m2.settings.size) || taken.some((b) => dist(q, b) < 0.51 * (Math.hypot(q.w, q.d) + Math.hypot(b.w, b.d))) || !clear(m2, q)) continue;
      Object.assign(o, q);
      taken.push(o);
      break;
    }
  }
  const unreachable = new Set(check());
  m2.objects = m2.objects.filter((o) => !unreachable.has(o));
}

// src/landscape.ts
function makeShape(shape, anchors, seed, w = 100, rise = 70, cover = 75) {
  const r = { id: "area" + uid(), kind: "foot", shape, points: [], seed, w, rise, cover };
  initKnots(r, anchors, true);
  return r;
}
function inside(p, r) {
  let hit = false;
  const pts = r.points;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[j], b = pts[i];
    if (a.z > p.z !== b.z > p.z && p.x < (b.x - a.x) * (p.z - a.z) / (b.z - a.z) + a.x) hit = !hit;
  }
  return hit;
}
function box(r) {
  let x = Infinity, z = Infinity, u = -Infinity, v = -Infinity;
  for (const p of r.points) {
    x = Math.min(x, p.x);
    z = Math.min(z, p.z);
    u = Math.max(u, p.x);
    v = Math.max(v, p.z);
  }
  return { x, z, u, v };
}
function forZone(m2, r, visit) {
  const { min, north, nx, nz } = boundsOf(m2), b = box(r), pad2 = r.shape === "ridge" ? r.w : 0;
  for (let j = Math.max(0, Math.ceil((b.z - pad2 - north) / STEP)); j <= Math.min(nz, (b.v + pad2 - north) / STEP); j++)
    for (let i = Math.max(0, Math.ceil((b.x - pad2 - min) / STEP)); i <= Math.min(nx, (b.u + pad2 - min) / STEP); i++) {
      const p = { x: i * STEP + min, z: j * STEP + north };
      if (onMap(m2, p.x, p.z) && (pad2 || inside(p, r))) visit(p, j * (nx + 1) + i);
    }
}
function applyLandscape(m2) {
  const base = m2.ground ?? m2.heights;
  for (const [i, d] of m2.landDelta ?? []) base[i] = clamp(base[i] - d, -36, 390);
  const delta = /* @__PURE__ */ new Map();
  for (const r of m2.shapes ?? []) {
    if (r.shape !== "ridge" && r.shape !== "pond") continue;
    resample(r);
    forZone(m2, r, (p, i) => {
      if (r.shape === "pond") {
        if (nearRoad(m2, p, 5) || nearObject(m2, p, 3)) return;
        const f = clamp(nearest(p, r).d / (r.bank ?? 9));
        delta.set(i, lerp(base[i], -(r.depth ?? 7), f * (2 - f)) - base[i]);
        return;
      }
      if (base[i] <= 0) return;
      let nearestD = Infinity, h = 0;
      for (let j = 1; j < r.points.length; j++) {
        const a = r.points[j - 1], b = r.points[j], dx = b.x - a.x, dz = b.z - a.z;
        const t = clamp(((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1));
        const d = (p.x - a.x - t * dx) ** 2 + (p.z - a.z - t * dz) ** 2;
        if (d < nearestD) {
          nearestD = d;
          h = lerp(a.peak ?? 70, b.peak ?? 70, t);
        }
      }
      const n = (scale) => noise(p.x, p.z, scale, r.seed ?? 0);
      const k = clamp(1 - Math.sqrt(nearestD) / r.w);
      if (!k) return;
      const rough = 1 + (0.31 * n(79) + 0.14 * n(29) + 0.075 * n(12)) * clamp(h / 60) * (r.ruggedness ?? 100) / 100;
      const margin = r.tileFade && r.generatedPlot ? clamp((500 - Math.max(Math.abs(p.x - r.generatedPlot[0] * 1e3), Math.abs(p.z - r.generatedPlot[1] * 1e3))) / 70) : 1;
      const amount = h * k ** ((r.flank ?? 165) / 100) * rough * clamp(base[i] / 6) * margin * margin * (3 - 2 * margin);
      const other = delta.get(i) ?? 0;
      if (other >= 0 && amount > other) delta.set(i, amount);
    });
  }
  for (const r of m2.shapes ?? []) if (r.shape === "beach") {
    resample(r);
    beachCells(m2, r, (i, mix, target) => {
      const h = base[i] + (delta.get(i) ?? 0);
      delta.set(i, lerp(h, target, mix) - base[i]);
    });
  }
  m2.landDelta = [];
  for (const [i, d] of delta) {
    const y = clamp(+(base[i] + d).toFixed(3), -36, 390);
    if (y !== base[i]) m2.landDelta.push([i, y - base[i]]);
    base[i] = y;
  }
}
function cutouts(m2) {
  return (m2.shapes ?? []).filter((s) => s.shape === "clearing");
}

// src/rivers.ts
var minWidth = 12;
var maxWidth = 180;
function generatedRiver(s) {
  if (!["coast", "valley"].includes(s.land) || (s.riverWidth === void 0 ? s.water < 8 : !s.riverWidth)) return;
  const phase = s.seed === initial.seed ? 0 : rand(s.seed)() * 6.28;
  const w = Math.round(clamp(s.riverWidth ?? 53 + (s.water - 35) * 0.95, minWidth, 100));
  const r = {
    id: "river" + s.seed,
    kind: "river",
    w,
    depth: 13,
    bank: 26,
    smooth: true,
    knots: [],
    points: []
  };
  for (let z = -500; z <= (s.land === "coast" ? 400 : 500); z += 50) {
    const mouth = s.land === "coast" ? clamp((z - 80) / 240) : 0;
    const drift = Math.sin(z / 121 + phase) * 61 + Math.sin(z / 79 + phase * 0.6) * 11;
    const x = 20 + (drift + 10 * noise(0, z, 185, s.seed)) * (1 - mouth * mouth * 0.64) * ((s.riverWinding ?? 100) / 100);
    const reach = s.land === "coast" ? clamp((z - 140) / 222) : 0;
    const width = Math.round(
      clamp(w * (0.78 + 0.22 * (z + 500) / 1e3) + 6 * noise(x, z, 155, s.seed) + 64 * reach * reach * (3 - 2 * reach), minWidth, maxWidth)
    );
    r.knots.push({ x, z, width });
  }
  if (!reduceRiver(r, 5)) resample(r);
  return r;
}
function edge(r, i, x, z) {
  const a = r.points[i - 1], b = r.points[i], dx = b.x - a.x, dz = b.z - a.z;
  const u = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1));
  const radius = lerp(a.width ?? r.w, b.width ?? r.w, u) * 0.5;
  return { radius, d: Math.hypot(x - a.x - u * dx, z - a.z - u * dz) };
}
function composeRivers(m2) {
  const rivers = m2.routes.filter((r) => r.kind === "river");
  if (!rivers.length) {
    if (m2.ground) {
      m2.heights = m2.ground;
      delete m2.ground;
    }
    return;
  }
  const ground = m2.ground ??= m2.heights.slice();
  const out = m2.heights = ground.slice();
  for (const r of rivers) riverCells(m2, r, (idx, offset, radius) => {
    const h = ground[idx], bank = r.bank ?? 18, depth = r.depth ?? 12;
    const beach = r.shore === "sand" ? r.beach ?? 12 : 0;
    const t = clamp((offset - beach) / bank);
    const shelf = Math.min(h, 0.35 + Math.max(0, offset) * 0.09);
    const y = offset <= 0 ? -depth * (1 - ((offset + radius) / radius) ** 2) : beach > 0 ? lerp(shelf, h, t * t * (3 - 2 * t)) : r.shore === "rock" ? h * Math.sqrt(t) : h * t * (2 - t);
    let shaped = y;
    if (offset > 0 && r.shore && r.shore !== "natural") {
      const { nx, min, north } = boundsOf(m2), x = min + idx % (nx + 1) * STEP, z = Math.floor(idx / (nx + 1)) * STEP + north;
      const natural = clamp(offset / bank);
      let blend = 1;
      for (const path of m2.routes) if (path.kind === "road" || path.kind === "rail") {
        for (const v of [path.points[0], path.points.at(-1)]) {
          blend = Math.min(blend, clamp((Math.hypot(v.x - x, v.z - z) - path.w - 28) / 15));
        }
      }
      shaped = lerp(h * natural * (2 - natural), y, blend);
    }
    if (shaped < out[idx]) out[idx] = Math.round(shaped * 100) / 100;
  });
}
function riverCells(m2, r, visit) {
  const { min, nx, north, nz } = boundsOf(m2), bank = (r.bank ?? 18) + (r.shore === "sand" ? r.beach ?? 12 : 0);
  for (let i = 1; i < r.points.length; i++) {
    const a = r.points[i - 1], b = r.points[i];
    const margin = Math.max(a.width ?? r.w, b.width ?? r.w) * 0.5 + bank;
    const start = (u, v) => Math.max(0, Math.ceil((Math.min(u, v) - margin - north) / STEP));
    const end = (u, v) => Math.min(nz, Math.floor((Math.max(u, v) + margin - north) / STEP));
    const x0 = Math.max(0, Math.ceil((Math.min(a.x, b.x) - margin - min) / STEP)), x1 = Math.min(nx, Math.floor((Math.max(a.x, b.x) + margin - min) / STEP)), z0 = start(a.z, b.z), z1 = end(a.z, b.z);
    for (let j = z0; j <= z1; j++)
      for (let k = x0; k <= x1; k++) {
        const idx = j * (nx + 1) + k;
        const { d, radius } = edge(r, i, k * STEP + min, j * STEP + north);
        if (d < radius + bank) visit(idx, d - radius, radius);
      }
  }
}
function reduceRiver(r, tolerance = 12) {
  const k = r.knots;
  if (k.length < 3) return 0;
  const keep = /* @__PURE__ */ new Set([0, k.length - 1]), work = [[0, k.length - 1]];
  while (work.length) {
    const [a, b] = work.pop(), start = k[a], end = k[b], dx = end.x - start.x, dz = end.z - start.z;
    let best = tolerance, cut = -1;
    for (let i = a + 1; i < b; i++) {
      const v = k[i], u = clamp(((v.x - start.x) * dx + (v.z - start.z) * dz) / (dx * dx + dz * dz || 1));
      const deviation = Math.hypot(v.x - start.x - u * dx, v.z - start.z - u * dz);
      const widthError = Math.abs((v.width ?? r.w) - lerp(start.width ?? r.w, end.width ?? r.w, u)) / 2;
      const error = deviation + widthError;
      if (error > best) {
        best = error;
        cut = i;
      }
    }
    if (cut > 0) {
      keep.add(cut);
      work.push([a, cut], [cut, b]);
    }
  }
  if (keep.size === k.length) return 0;
  r.knots = k.filter((_, i) => keep.has(i));
  for (let i = 0; i < k.length; i++)
    if (keep.has(i)) {
      if (!keep.has(i - 1)) delete k[i].incoming;
      if (!keep.has(i + 1)) delete k[i].outgoing;
    }
  resample(r);
  return k.length - keep.size;
}

// src/model.ts
var regions = { de: "Deutschland", jp: "Japan", gb: "Gro\xDFbritannien", us: "USA", fr: "Frankreich" };
var styles = {
  modern: "Modern",
  alpine: "Alpin",
  japan: "Japan",
  med: "Mediterran",
  brick: "Backstein"
};
var roles = {
  decor: "Kulisse",
  home: "Bewohnbar",
  npc: "NPC-Geb\xE4ude",
  shop: "Gesch\xE4ft",
  quest: "Questort",
  service: "Infrastruktur"
};
var channels = {
  surface: "Fahrbahn",
  stripe: "Fahrstreifen",
  sign: "Pfeile & Zeichen",
  crosswalk: "Zebrastreifen",
  walk: "Gehweg"
};
var N = 180;
var STEP = 1e3 / N;
var bases = { auto: "Automatisch", bridge: "Br\xFCcke", solid: "Fundament", slope: "B\xF6schung" };
var parkingSides = { none: "Keine", left: "Links", right: "Rechts", both: "Beidseitig" };
var lanes = { none: "Keine", foot: "Gehweg", bike: "Radweg", both: "Rad + Gehweg" };
var stairModes = { auto: "Automatisch", manual: "Treppe", off: "Stufenlos" };
var defaultGrade = 22;
var laneWidth = (lane) => lane === "both" ? 6 : lane === "foot" || lane === "bike" ? 3 : 0;
var hasParking = (r, side) => r.parking === "both" || r.parking === (side < 0 ? "left" : "right");
var curbWidth = (r, side) => r.w / 2 + laneWidth(side < 0 ? r.left : r.right);
var edgeWidth = (r, side) => curbWidth(r, side) + (hasParking(r, side) ? 6.5 : 0);
var plotKinds = ["field", "meadow", "hedge"];
var isPlot = (kind) => plotKinds.includes(kind);
var crops = { grain: "Getreide", greens: "Gem\xFCse", lavender: "Lavendel", soil: "Ackerboden" };
var meadows = { wild: "Blumenwiese", grass: "Grasland", dry: "Sommerwiese" };
var faces = { auto: "Automatisch", front: "Vorne", right: "Rechts", back: "Hinten", left: "Links" };
var busTarget = (o) => o.kind === "stop" && !o.taxi || o.kind === "station" || o.kind === "konbini";
var tileLandscapes = { auto: "Zuf\xE4llig", coast: "K\xFCste", mountains: "Gebirge", valley: "Tal", hills: "H\xFCgelland", basin: "Seenplatte", flat: "Ebene" };
var tileBiomes = { auto: "Passend", temperate: "Gem\xE4\xDFigt", alpine: "Alpin", tropical: "Tropisch", dry: "Trocken" };
var initial = {
  land: "coast",
  seed: 28471,
  size: 1e3,
  relief: 65,
  coastWidth: 52,
  cliffs: 18,
  datum: 12,
  ranges: true,
  water: 35,
  density: 55,
  maxSlope: 32,
  town: true,
  autoLots: true,
  country: "de",
  styleSet: "modern"
};
var clamp = (n, lo = 0, hi = 1) => Math.max(lo, Math.min(n, hi));
var lerp = (a, b, t) => a + (b - a) * t;
var dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
function rand(seed) {
  return () => {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  };
}
function hash(x, y, seed) {
  let h = Math.imul(x, 1836311903) ^ Math.imul(y, 2971215073) ^ Math.imul(seed, 1234567);
  h = Math.imul(h ^ h >>> 16, 73244475);
  return ((h ^ h >>> 16) >>> 0) / 2147483648 - 1;
}
function smooth(q) {
  const t = clamp(q);
  return t * t * (3 - 2 * t);
}
function noise(x, z, scale, seed) {
  x /= scale;
  z /= scale;
  const i = Math.floor(x), j = Math.floor(z), u = smooth(x - i), v = smooth(z - j);
  return lerp(
    lerp(hash(i, j, seed), hash(i + 1, j, seed), u),
    lerp(hash(i, j + 1, seed), hash(i + 1, j + 1, seed), u),
    v
  );
}
function boundsOf(p) {
  const { left = 0, right = 0, top = 0, bottom = 0, plots } = p.tiles ?? {};
  const cols = 1 + left + right, rows = 1 + top + bottom;
  return {
    min: -500 - left * 1e3,
    max: 500 + right * 1e3,
    north: -500 - top * 1e3,
    south: 500 + bottom * 1e3,
    nx: N * cols,
    nz: N * rows,
    cols,
    rows,
    count: plots?.length ?? cols * rows,
    center: (right - left) * 500,
    centerZ: (bottom - top) * 500
  };
}
function plotsOf(p) {
  const { cols, rows } = boundsOf(p);
  return p.tiles?.plots ?? Array.from({ length: cols * rows }, (_, i) => [i % cols - (p.tiles?.left ?? 0), Math.floor(i / cols) - (p.tiles?.top ?? 0)]);
}
function onMap(m2, x, z) {
  if (!m2.tiles?.plots) {
    const { min, max, north, south } = boundsOf(m2);
    return x >= min && x <= max && z >= north && z <= south;
  }
  for (const [i, j] of m2.tiles.plots) if (Math.abs(x - i * 1e3) <= 500.000001 && Math.abs(z - j * 1e3) <= 500.000001) return true;
  return false;
}
var surfacePatches = /* @__PURE__ */ new WeakMap();
function height(p, x, z) {
  const { min, nx, north, nz } = boundsOf(p);
  const u = clamp((x - min) / STEP, 0, nx), v = clamp((z - north) / STEP, 0, nz);
  const i = Math.min(Math.floor(u), nx - 1), j = Math.min(Math.floor(v), nz - 1);
  const t = j * (nx + 1) + i;
  let a = u - i, b = v - j;
  const patches = surfacePatches.get(p);
  let patch = patches?.get(t);
  if (patches && !patch) {
    if (i > 0 && a < 1e-10 && (patch = patches.get(t - 1))) a = 1;
    else if (j > 0 && b < 1e-10 && (patch = patches.get(t - nx - 1))) b = 1;
  }
  if (patch) {
    const stride = Math.sqrt(patch.length), n = stride - 1;
    const u2 = a * n, v2 = b * n, i2 = Math.min(Math.floor(u2), n - 1), j2 = Math.min(Math.floor(v2), n - 1);
    return triangleHeight(patch, j2 * stride + i2, stride, u2 - i2, v2 - j2);
  }
  return triangleHeight(p.heights, t, nx + 1, u - i, v - j);
}
function triangleHeight(H, t, stride, a, b) {
  return a + b <= 1 ? H[t] + (H[t + 1] - H[t]) * a + (H[t + stride] - H[t]) * b : H[t + stride + 1] + (H[t + stride] - H[t + stride + 1]) * (1 - a) + (H[t + 1] - H[t + stride + 1]) * (1 - b);
}
function generateHeight(s, legacyRiver = false, shapes) {
  const { seed, land } = s, random = rand(seed), phase = seed === initial.seed ? 0 : random() * 6.28;
  const peaks = [];
  const peak = (x, z, r, h) => peaks.push([x + (random() - 0.5) * 95, z + (random() - 0.5) * 85, r, h * (0.86 + 0.25 * random())]);
  if (land === "coast") {
    peak(-388, -318, 306, 150);
    peak(-220, -398, 271, 211);
    peak(-90, -330, 185, 118);
    peak(283, -419, 275, 138);
    peak(452, -277, 188, 78);
    peak(-487, 34, 201, 57);
    peak(-356, 339, 139, 32);
  } else if (land === "valley") {
    for (let i = 0; i < 5; i++)
      for (const sign of [-1, 1])
        peak(sign * (383 + random() * 80), i * 223 - 441, 250 + random() * 100, 94 + random() * 105);
  } else if (land === "mountains") {
    for (let i = 0; i < 17; i++) {
      const t = i / 17 * Math.PI * 2;
      peak(Math.cos(t) * 431, Math.sin(t) * 429, 207 + random() * 155, 123 + random() * 166);
    }
  }
  if (shapes && s.ranges !== false && peaks.length && s.relief > 0) {
    const groups = land === "coast" ? [[0, 1, 2], [3, 4], [5, 6]] : land === "valley" ? [[0, 2, 4, 6, 8], [1, 3, 5, 7, 9]] : [[0, 1, 2, 3, 4], [4, 5, 6, 7, 8], [8, 9, 10, 11, 12], [12, 13, 14, 15, 16, 0]];
    groups.forEach((g, i) => {
      const anchors = g.map((idx) => {
        const [x, z, , h] = peaks[idx];
        return { x: clamp(x, -490, 490), z: clamp(z, -490, 490), peak: Math.round(h * s.relief / 65) };
      });
      const width = clamp(Math.round(g.reduce((v, k) => v + peaks[k][2], 0) / g.length * 0.82 * ((s.rangeWidth ?? 100) / 100)), 15, 350);
      const r = makeShape("ridge", anchors, seed + i, width, anchors[0].peak);
      r.id = "range" + seed + "a" + i;
      r.generatedPlot = [0, 0];
      shapes.push(r);
    });
    peaks.length = 0;
  }
  const heights = [];
  for (let j = 0; j <= N; j++)
    for (let i = 0; i <= N; i++) {
      const x = i * STEP - 500, z = j * STEP - 500;
      const n = (scale) => noise(x, z, scale, seed);
      const detail = n(26) * 0.55 + n(13) * 0.3 + n(7) * 0.15;
      const f = n(145) * 0.55 + n(65) * 0.32 + detail * 0.32;
      let m2 = 0;
      for (const [a, b, r, h] of peaks) {
        const k = clamp(1 - Math.hypot(x - a, z - b) / r);
        m2 = Math.max(m2, k ** 1.45 * h);
      }
      const ridge = m2 * (1 + 0.53 * f + 0.11 * detail) + smooth(m2 / 48) * (17 * n(62) + 6 * detail);
      const floor = (s.datum ?? 12) + (f * 10 + 5 * n(234) + detail * 1.1) * ((s.rolling ?? 100) / 100);
      let y = floor + (ridge + 5 * f) * s.relief / 65;
      if (land === "flat") y = s.datum ?? 12;
      else if (land === "mountains") {
        const d = Math.hypot((x - 100) * 1.12, z + 133) - 113 + n(63) * 15 + f * 23;
        y = lerp(-17, y, smooth((d + 62) / 113));
      } else {
        if (legacyRiver) {
          const stream = 20 + Math.sin(z / 89 + phase) * 75 + Math.sin(z / 44 + 0.5 * phase) * 18 + 27 * n(121);
          const reach = land === "coast" ? smooth((z - 140) / 222) : 0;
          const d = Math.abs(x - stream) - 27 - 7 * f - 63 * reach;
          y = lerp(-13, y, smooth((d + 21) / 52));
        }
        if (land === "coast") {
          const beach = Math.min(
            293 - z + 65 * Math.sin(x / 107 + 0.35 + phase) + 42 * n(125) + detail * 11,
            423 - x + 62 * Math.sin(z / 137 + phase) + 26 * f
          );
          const cliff = smooth(((s.cliffs ?? 18) * 0.018 - 1 + 0.95 * n(160) + 0.28 * f) * 1.8);
          const width = s.coastWidth ?? 52;
          const sandy = lerp(-17 + f * 3, 3, smooth((beach + 74) / 77)) + Math.max(0, y - 3) * smooth((beach - 2) / (width + 9));
          y = lerp(sandy, lerp(-22, y + 16, smooth((beach + 19) / 24)), cliff);
        }
      }
      heights.push(+clamp(y + (35 - s.water) * 0.48, -36, 360).toFixed(2));
    }
  return heights;
}
function nearest(p, r) {
  let best = Infinity, point2 = r.points[0], angle = 0;
  for (let i = 1; i < r.points.length; i++) {
    const a = r.points[i - 1], b = r.points[i], dx = b.x - a.x, dz = b.z - a.z;
    const t = clamp(((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1));
    const x = a.x + dx * t, z = a.z + dz * t, d = (x - p.x) ** 2 + (z - p.z) ** 2;
    if (d < best) {
      point2 = { x, z };
      best = d;
      angle = Math.atan2(dz, dx);
    }
  }
  return { point: point2, d: Math.sqrt(best), angle };
}
function pierLanding(m2, p, limit = 9) {
  let best;
  for (const route of m2.routes) {
    if (route.kind !== "road" && route.kind !== "foot") continue;
    const n = nearest(p, route), s = Math.sin(n.angle), c = Math.cos(n.angle);
    const side = (p.z - n.point.z) * c - (p.x - n.point.x) * s < 0 ? -1 : 1;
    const offset = side * (edgeWidth(route, side) + (route.kind === "road" ? 0.62 : -0.08));
    const point2 = { x: n.point.x - s * offset, z: n.point.z + c * offset };
    const d = dist(point2, p);
    if (d < limit && onMap(m2, point2.x, point2.z)) {
      best = { point: point2, route, side };
      limit = d;
    }
  }
  return best;
}
function roadDistance(r, p) {
  const n = nearest(p, r);
  const side = (p.z - n.point.z) * Math.cos(n.angle) - (p.x - n.point.x) * Math.sin(n.angle);
  return n.d - edgeWidth(r, side);
}
var nearRoad = (m2, p, margin) => m2.routes.some((r) => r.kind !== "river" && roadDistance(r, p) < margin);
var nearObject = (m2, p, margin) => m2.objects.some(
  (o) => o.kind !== "tree" && !isPlot(o.kind) && (o.x - p.x) ** 2 + (o.z - p.z) ** 2 < (Math.max(o.d, o.w) * 0.56 + margin) ** 2
);
function samplePath(points, gap = 4) {
  const out = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i], n = Math.ceil(dist(a, b) / gap);
    for (let j = 1; j <= n; j++) out.push({ x: lerp(a.x, b.x, j / n), z: lerp(a.z, b.z, j / n) });
  }
  return out;
}
function curve(points) {
  let out = points;
  for (let i = 0; i < 3; i++) {
    const next = [out[0]];
    for (let j = 1; j < out.length; j++) {
      const a = out[j - 1], b = out[j];
      for (const q of [0.25, 0.75]) next.push({ x: lerp(a.x, b.x, q), z: lerp(a.z, b.z, q) });
    }
    next.push(out[out.length - 1]);
    out = next;
  }
  return out;
}
function treeSite(m2, p, width) {
  const y = height(m2, p.x, p.z);
  const unit3 = 1e3 / m2.settings.size;
  const reach = clamp(width * 0.46, 3.8 * unit3, 10 * unit3);
  const limit = Math.tan((m2.settings.maxSlope ?? 32) * Math.PI / 180);
  if (y <= 0.45 * unit3 || !onMap(m2, p.x - reach, p.z) || !onMap(m2, p.x + reach, p.z) || !onMap(m2, p.x, p.z - reach) || !onMap(m2, p.x, p.z + reach)) return false;
  for (const radius of [reach * 0.38, reach]) {
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      const h = height(m2, p.x + Math.cos(a) * radius, p.z + Math.sin(a) * radius);
      if (h <= 0.18 * unit3 || Math.abs(h - y) > limit * radius) return false;
    }
  }
  return true;
}
function addTree(m2, p, rng, palm = false, zone) {
  const h = (palm ? 9 + rng() * 6 : 9 + rng() * 17) * 1e3 / m2.settings.size;
  if (!treeSite(m2, p, h * 0.5)) return;
  m2.objects.push({ ...p, ...palm ? { palm: true } : {}, ...zone ? { zone } : {}, kind: "tree", w: h * 0.5, d: h * 0.5, h, angle: rng() * 6.28, style: rng() });
}
function develop(m2, r, rng, kind = "mixed", center, maxElevation = 31) {
  const samples = samplePath(r.points, 3);
  for (const side of [1, -1]) {
    let left = 12;
    for (let j = 1; j < samples.length; j++) {
      const a = samples[j - 1], b = samples[j];
      left -= dist(a, b);
      if (left > 0) continue;
      const angle = Math.atan2(b.z - a.z, b.x - a.x);
      const w = 11 + rng() * 10, d = 12 + rng() * 8, offset = edgeWidth(r, side) + 4 + d * 0.5;
      const x = b.x - Math.sin(angle) * side * offset, z = b.z + Math.cos(angle) * side * offset;
      const t = center ? dist({ x, z }, center) : 180;
      left = w + 3 + 3 * rng();
      if (!onMap(m2, x - 22, z - 22) || !onMap(m2, x + 22, z + 22) || height(m2, x, z) < 6 || height(m2, x, z) > maxElevation || center && t > 238 || nearRoad(m2, { x, z }, Math.max(w, d) * 0.51 + 1) || nearObject(m2, { x, z }, w * 0.46) || rng() < 0.06)
        continue;
      const high = t < 104 && rng() < 0.32;
      m2.objects.push({
        kind: kind === "mixed" ? high ? "tower" : rng() < 0.14 ? "shop" : "house" : kind,
        source: r.id,
        architecture: r.architecture ?? m2.settings.styleSet,
        x,
        z,
        w,
        d,
        h: high ? 30 + rng() * 30 : kind === "shop" ? 10 : 9 + rng() * (t < 131 ? 20 : 11),
        style: rng(),
        angle: angle + (side > 0 ? Math.PI : 0)
      });
      const owner = m2.objects.at(-1);
      if (m2.settings.autoLots !== false && ["tower", "shop"].includes(owner.kind) && r.kind === "road") {
        const unit3 = 1e3 / m2.settings.size, width = 26 * unit3, depth = 18 * unit3;
        const at = w / 2 + width / 2 + 3, setback = edgeWidth(r, side) + 4 + depth / 2;
        const lot = { x: b.x + Math.cos(angle) * at - Math.sin(angle) * side * setback, z: b.z + Math.sin(angle) * at + Math.cos(angle) * side * setback };
        if (onMap(m2, lot.x, lot.z) && height(m2, lot.x, lot.z) > 2 && Math.abs(height(m2, lot.x, lot.z) - height(m2, x, z)) < 2 && !nearRoad(m2, lot, depth * 0.5 + 2) && !nearObject(m2, lot, width * 0.47)) {
          m2.objects.push({ ...lot, kind: "parking", w: width, d: depth, h: 1, angle: owner.angle, style: owner.style, source: r.id });
          left += width + 3;
        }
      }
    }
  }
}
function settlement(m2) {
  const rng = rand(m2.settings.seed), coast = m2.settings.land === "coast", flat = m2.settings.land === "flat";
  const path = (p, w = 14, bend = true, kind = "road") => {
    const pts = p.map(([x, z]) => ({ x, z }));
    let points = bend ? curve(pts) : pts;
    if (kind === "road") {
      if (height(m2, points[0].x, points[0].z) < 3 || height(m2, points.at(-1).x, points.at(-1).z) < 3) {
        points = samplePath(points, 5);
        for (let i = 0; i < 2; i++) {
          while (points.length && height(m2, points[0].x, points[0].z) < 3) points.shift();
          points.reverse();
        }
      }
      if (points.length < 2) return;
    }
    m2.routes.push({ kind, w, points });
  };
  if (coast) {
    path(
      [
        [-500, 240],
        [-371, 174],
        [-328, 109],
        [-292, 47],
        [-205, 27],
        [-76, 27],
        [63, 27],
        [143, 27],
        [236, 72],
        [312, 34],
        [340, -67],
        [280, -188],
        [320, -278],
        [500, -312]
      ],
      18
    );
    path(
      [
        [-214, 27],
        [-214, -137],
        [-200, -199],
        [-80, -228],
        [40, -287],
        [87, -400],
        [58, -500]
      ],
      14
    );
    path(
      [
        [-303, 52],
        [-316, -38],
        [-246, -122],
        [-148, -119],
        [-48, -114],
        [74, -115],
        [207, -132],
        [292, -155]
      ],
      13
    );
    path(
      [
        [-372, 174],
        [-226, 181],
        [-91, 193],
        [24, 138],
        [174, 139],
        [237, 162],
        [276, 251],
        [257, 354]
      ],
      13
    );
    path(
      [
        [142, 139],
        [142, 27],
        [142, -66],
        [183, -128],
        [239, -239],
        [246, -339]
      ],
      14
    );
    path(
      [
        [236, 72],
        [236, -52],
        [266, -145]
      ],
      11
    );
    path(
      [
        [151, -43],
        [332, -43]
      ],
      10,
      false
    );
    path(
      [
        [-214, 27],
        [-214, 181]
      ],
      13,
      false
    );
    path(
      [
        [-130, -116],
        [-130, 186]
      ],
      12,
      false
    );
    path(
      [
        [-298, 104],
        [-43, 104]
      ],
      11,
      false
    );
    path(
      [
        [-297, -47],
        [-130, -47]
      ],
      11,
      false
    );
    path(
      [
        [-77, 27],
        [-77, 104]
      ],
      11,
      false
    );
    path(
      [
        [-213, 181],
        [-217, 245],
        [-260, 302]
      ],
      3,
      true,
      "pier"
    );
  } else {
    path(
      [
        [-80, -500],
        [-114, -331],
        [-240, -193],
        [-176, -57],
        [-176, 168],
        [-59, 262],
        [-109, 393],
        [-60, 500]
      ],
      17
    );
    path(
      [
        [-405, 224],
        [-289, 110],
        [-185, 75],
        [288, 75],
        [322, 0],
        [263, -323]
      ],
      16
    );
    path(
      [
        [-212, -126],
        [-96, -143],
        [69, -56],
        [204, -36],
        [203, 173],
        [129, 213],
        [-175, 169]
      ],
      13
    );
    for (const x of [-96, -23, 121])
      path(
        [
          [x, x === 121 ? -43 : x === -96 ? -130 : -100],
          [x, x < 0 ? 180 : 206]
        ],
        12,
        false
      );
    path(
      [
        [-181, -9],
        [201, -9]
      ],
      12,
      false
    );
    if (flat)
      path(
        [
          [-500, -245],
          [500, -245]
        ],
        12,
        false
      );
  }
  for (const r of m2.routes) if (r.kind === "pier" && !r.harbor) {
    const landing2 = pierLanding(m2, r.points[0], 26);
    if (landing2) {
      const p = landing2.point, q = r.points.at(-1);
      const f = Math.min(1, 63 / dist(p, q));
      const end = { x: lerp(p.x, q.x, f), z: lerp(p.z, q.z, f) };
      r.points = [p, { x: lerp(p.x, end.x, 0.54), z: lerp(p.z, end.z, 0.54) }, end];
      delete r.knots;
    }
  }
  prepareTown(m2);
  for (const r of m2.routes) if (r.kind === "road") develop(m2, r, rng, "mixed", { x: -148, z: 35 });
  if (coast) for (const r of m2.routes.slice(0, 7)) develop(m2, r, rng, "mixed", { x: 233, z: -19 });
}
function generate(settings2, name = "Unbenannte Karte") {
  const shapes = [];
  const m2 = {
    format: "levelbox-1",
    settings: { ...settings2 },
    name,
    heights: generateHeight(settings2, false, shapes),
    shapes,
    routes: [],
    objects: []
  };
  applyLandscape(m2);
  const river = generatedRiver(settings2);
  if (river) {
    m2.routes.push(river);
    composeRivers(m2);
    m2.routes.pop();
  }
  if (settings2.town) {
    const before = m2.ground ? m2.heights.slice() : void 0;
    settlement(m2);
    if (before && m2.ground)
      m2.heights.forEach((v, i) => {
        if (v !== before[i]) m2.ground[i] = v;
      });
    arrange(m2);
  }
  if (river) m2.routes.push(river);
  if (settings2.town) siteTown(m2);
  const rng = rand(settings2.seed), { density, seed } = settings2;
  for (let i = 0; i < density * 119; i++) {
    const x = rng() * 990 - 495, z = rng() * 990 - 495, y = height(m2, x, z);
    if (y < 5 || y > 115 + rng() * 28) continue;
    const patch = noise(x, z, 87, seed + 7) + noise(x, z, 34, seed + 8) * 0.62 + noise(x, z, 14, seed + 9) * 0.28;
    if (patch < 0.38 - density * 5e-3 - (y > 24 ? 0.18 : 0) && rng() > 0.05) continue;
    if (nearRoad(m2, { x, z }, 6) || nearObject(m2, { x, z }, 6)) continue;
    addTree(m2, { x, z }, rng);
  }
  m2.objects.forEach((o, i) => {
    o.id = "o" + seed + "a" + i;
    if (o.kind === "tree") o.zone = "tile0x0tree";
  });
  identify(m2);
  return m2;
}

// src/railway.ts
var railSide = (r, p) => {
  const n = nearest(p, r);
  return (p.z - n.point.z) * Math.cos(n.angle) - (p.x - n.point.x) * Math.sin(n.angle) < 0 ? -1 : 1;
};
function platform(m2, r, t, p, w, d, side = railSide(r, p)) {
  const len = t.at(-1).length;
  const pad2 = Math.min(len / 2, w / 2 + 2);
  const center = atDistance(t, clamp(fraction(r, p) * len, pad2, len - pad2));
  const { x, z } = shift(center, side * (edgeWidth(r, side) + d / 2 + 1.5));
  return { x, z, angle: center.angle + (side > 0 ? Math.PI : 0), attached: r.id, offset: center.y - height(m2, x, z) - 0.65 };
}
function platformBerth(r, length2, o) {
  const width = Math.min(o.w * 0.85, length2 - 3);
  const pad2 = width / 2 + 1;
  return { width, center: clamp(fraction(r, o) * length2, pad2, length2 - pad2) };
}
function platforms(m2, r) {
  if (!r.id) return [];
  const length2 = r.points.reduce((sum, p, i) => i ? sum + dist(p, r.points[i - 1]) : sum, 0);
  return m2.objects.filter((o) => o.kind === "station" && (o.attached === r.id || o.lines?.includes(r.id) || r.yard && r.yard === o.id)).flatMap((o) => {
    let f = fraction(r, o);
    const side = r.yard ? -railSide(r, o) : railSide(r, o);
    if (o.attached !== r.id && length2 >= 11) f = platformBerth(r, length2, o).center / length2;
    const lane = side < 0 ? 0 : (r.tracks ?? 1) - 1;
    const stops = [{ o, f, lane }];
    if (o.attached === r.id && o.opposite && (r.tracks ?? 1) > 1)
      stops.push({ o, f, lane: (r.tracks ?? 1) - 1 - lane });
    return stops;
  }).sort((a, b) => a.f - b.f);
}
var carriesRail = (r) => r.kind === "rail" || r.kind === "tunnel" && r.interior === "rail";
var railCount = (r) => r.kind === "tunnel" ? boreRailSpan(r).count : r.tracks ?? 1;
function railDimensions(r, scale) {
  const pitch = r.kind === "tunnel" ? boreRailSpan(r).pitch : r.w / railCount(r);
  const unit3 = Math.min(1 / scale, pitch / 1.76);
  return {
    head: 0.07 * unit3,
    offset: (1.435 + 0.07) * 0.5 * unit3,
    tieLength: Math.min(2.6 / scale, pitch * 0.94),
    tieWidth: 0.26 / scale,
    tieSpacing: 0.62 / scale,
    carWidth: Math.min(3 / scale, pitch * 0.9)
  };
}
function levelPlatforms(m2, tracks, nodes) {
  for (const [r, t] of tracks) {
    if (r.kind !== "rail" || !r.id || t.length < 2) continue;
    const len = t.at(-1).length;
    const seen = /* @__PURE__ */ new Set();
    const platformsHere = platforms(m2, r).flatMap(({ o, f }) => {
      if (seen.has(o)) return [];
      seen.add(o);
      const center = f * len;
      const half = (r.id === o.attached ? o.w : platformBerth(r, len, o).width) / 2 + 0.05;
      return [{ start: Math.max(0, center - half), end: Math.min(len, center + half), y: atDistance(t, center).y }];
    });
    if (!platformsHere.length) continue;
    const limits = nodes.flatMap((node) => node.links.filter((l) => l.route === r).map((l) => {
      if (node.kind !== "crossing") return { start: l.at - node.radius, end: l.at + node.radius };
      const { from, to } = crossingSpan(node, l);
      return { start: from, end: to };
    }));
    for (const [i, section] of platformsHere.entries()) {
      const { start, end } = section;
      let left = platformsHere[i - 1]?.end ?? 0, right = platformsHere[i + 1]?.start ?? len;
      for (const q of limits) {
        if (q.end <= start) left = Math.max(left, q.end);
        if (q.start >= end) right = Math.min(right, q.start);
      }
      if (limits.some((q) => q.start < end && q.end > start)) continue;
      for (const at of [start, end]) {
        const i2 = t.findIndex((p) => p.length >= at);
        if (i2 > 0 && Math.min(t[i2].length - at, at - t[i2 - 1].length) > 1e-3) t.splice(i2, 0, atDistance(t, at));
      }
      const ease2 = (v) => {
        const u = clamp(v);
        return u * u * (3 - 2 * u);
      };
      const reach = clamp((end - start) * 1.25, 22, 82);
      for (const p of t) {
        const d = p.length;
        if (d < left || d > right) continue;
        const weight = d < start ? ease2((start - d) / Math.min(reach, start - left)) : d > end ? ease2((d - end) / Math.min(reach, right - end)) : 0;
        p.y = section.y + (p.y - section.y) * weight;
      }
    }
  }
}
var railCrossings = crossingBands;
function railHeadHeight(crossings, at, scale) {
  let k = 1;
  for (const { from, to } of crossings) k = Math.min(k, clamp(Math.max(from - at, at - to) * scale / 5));
  return 0.045 + (0.23 / scale - 0.045) * k;
}
function laneOffset(r, lane) {
  if (r.kind === "tunnel") {
    const { count, pitch, center } = boreRailSpan(r);
    return center + pitch * (lane - (count - 1) / 2);
  }
  return r.w * ((lane + 0.5) / railCount(r) - 0.5);
}
function portalNetwork(tracks, nodes) {
  const portals = [];
  for (const [tunnel, bore] of tracks) {
    if (tunnel.kind !== "tunnel" || !carriesRail(tunnel) || bore.length < 2) continue;
    for (const p of [bore[0], bore.at(-1)]) {
      const links = [{ route: tunnel, at: p.length }];
      for (const [route, t] of tracks) {
        if (route.kind !== "rail" || !t.length) continue;
        for (const q of [t[0], t.at(-1)]) {
          if (dist(p, q) > 0.45 || Math.abs(q.y - p.y) > 1.5) continue;
          const orientation = p === bore[0] === (q === t[0]) ? -1 : 1;
          if (orientation * Math.cos(p.angle - q.angle) < 0.25) continue;
          links.push({ route, at: q.length });
        }
      }
      if (links.length > 1) portals.push({ x: p.x, z: p.z, y: p.y, angle: p.angle, kind: "switch", links, radius: tunnel.w * 0.5 });
    }
  }
  return portals.length ? [...nodes, ...portals] : nodes;
}
function railJoins(tracks, nodes) {
  const joins = /* @__PURE__ */ new Map();
  for (const node of portalNetwork(tracks, nodes)) {
    if (node.kind !== "switch" || node.continuation) continue;
    const links = node.links.filter((l) => carriesRail(l.route));
    const host = links.find((l) => l.route.kind === "tunnel") ?? links.find((l) => Math.min(l.at, tracks.get(l.route).at(-1).length - l.at) >= 0.5);
    if (!host) continue;
    const center = atDistance(tracks.get(host.route), host.at);
    for (const link of links) {
      if (link === host) continue;
      const { route, at } = link, track = tracks.get(route), length2 = track.at(-1).length;
      if (Math.min(at, length2 - at) >= 0.5) continue;
      const dir2 = at < length2 / 2 ? 1 : -1;
      const run = Math.min(length2 * 0.45, 28);
      const p = atDistance(track, at), out = atDistance(track, clamp(at + dir2 * run, 0, length2));
      const cos = Math.cos(p.angle - center.angle);
      const count = railCount(route), hostCount = railCount(host.route);
      const nearestSide = (out.z - center.z) * Math.cos(center.angle) - (out.x - center.x) * Math.sin(center.angle);
      const sameOrientation = cos >= 0;
      const entries = joins.get(route) ?? [];
      for (let lane = 0; lane < count; lane++) {
        const aligned = sameOrientation ? lane : count - 1 - lane;
        const hostLane = count < hostCount && nearestSide >= 0 ? hostCount - count + aligned : Math.min(hostCount - 1, aligned);
        const target = shift(center, laneOffset(host.route, hostLane));
        if (!sameOrientation) target.angle += Math.PI;
        entries.push({ at, lane, host: host.route, hostLane, run, source: shift(p, laneOffset(route, lane)), target });
      }
      joins.set(route, entries);
    }
  }
  return joins;
}
function railLane(r, p, lane, joins = []) {
  const q = shift(p, laneOffset(r, lane));
  for (const joint of joins) {
    if (joint.lane !== lane) continue;
    const progress = clamp(Math.abs(p.length - joint.at) / joint.run);
    const mix = 1 - progress * progress * (3 - 2 * progress);
    const { source, target } = joint;
    q.x += (target.x - source.x) * mix;
    q.z += (target.z - source.z) * mix;
    q.y += (target.y - source.y) * mix;
    const delta = target.angle - source.angle;
    q.angle += Math.atan2(Math.sin(delta), Math.cos(delta)) * mix;
  }
  return q;
}

// src/lanes.ts
var railWidths = [0, 5.5, 11, 16.5, 22];
function lanePlan(r) {
  const count = r.lanes ?? 2;
  const forward = count === 1 ? 1 : clamp(r.forwardLanes ?? Math.ceil(count / 2), 1, count - 1);
  const back = count === 1 ? 1 : count - forward;
  const left = r.traffic === "left";
  return { count, forward, back, divider: left ? forward : back };
}
function laneOffset2(r, dir2, index) {
  const { count, forward, back } = lanePlan(r);
  const side = (r.traffic === "left" ? -1 : 1) * dir2;
  return side * r.w * (0.5 - (index % (dir2 > 0 ? forward : back) + 0.5) / count);
}

// src/hubs.ts
var stationOwner = (m2, o) => m2.routes.find((r) => r.kind === "rail" && !r.yard && r.id && r.id === o.attached);
var connections = (m2, o) => m2.routes.filter((r) => r.kind === "rail" && !r.yard && r.id && r.id !== o.attached && nearest(o, r).d < 115);
function overlaps(a, b, margin = 0.5) {
  return [a.angle, b.angle].every((angle) => [angle, angle + Math.PI / 2].every((t) => {
    const proj = (v) => (v.w * Math.abs(Math.cos(t - v.angle)) + v.d * Math.abs(Math.sin(t - v.angle))) / 2;
    return Math.abs(Math.cos(t) * (a.x - b.x) + Math.sin(t) * (a.z - b.z)) < proj(a) + proj(b) + margin;
  }));
}
function stationGround(m2, site) {
  const c = Math.cos(site.angle), s = Math.sin(site.angle);
  const cols = Math.max(2, Math.ceil(site.w / 5)), rows = Math.max(2, Math.ceil(site.d / 5));
  for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) {
    const u = (i / cols - 0.5) * site.w, v = (j / rows - 0.5) * site.d;
    const x = site.x + u * c - v * s, z = site.z + u * s + v * c;
    if (!onMap(m2, x, z) || height(m2, x, z) < 0.45) return false;
  }
  return true;
}
function stationSpan(r, t, center, width, nodes) {
  const a = atDistance(t, center);
  if (nodes.some((j) => (j.kind === "switch" || j.kind === "railcross" || j.kind === "crossing") && j.links.some((l) => l.route === r && Math.abs(center - l.at) < width / 2 + j.radius + 3))) return false;
  const first = center - width / 2, last = center + width / 2;
  return ![atDistance(t, first), ...t.filter((p) => p.length > first && p.length < last), atDistance(t, last)].some((b) => {
    const drift = (b.z - a.z) * Math.cos(a.angle) - (b.x - a.x) * Math.sin(a.angle);
    return isBridge(r, b) || Math.abs(drift) > 0.11 || Math.abs(b.y - a.y) > Math.max(1.25, width * 0.052);
  });
}
function boardingTrack(m2, r, t, p, width, nodes) {
  const len = t.at(-1).length, pad2 = width / 2 + 2;
  if (len < width + 2) return;
  const at = clamp(fraction(r, p) * len, pad2, len - pad2);
  const reach = pad2 + Math.max(7, r.w * 0.45);
  const left = Math.max(0, at - reach), right = Math.min(len, at + reach);
  const a = atDistance(t, left), b = atDistance(t, right), span = dist(a, b);
  if (span < (right - left) * 0.9) return;
  const dx = (b.x - a.x) / span, dz = (b.z - a.z) / span;
  const drift = (q) => (q.z - a.z) * dx - (q.x - a.x) * dz;
  if (t.every((q) => q.length < left || q.length > right || Math.abs(drift(q)) < 0.035)) return r;
  const blend = Math.max(16, r.w * 1.6);
  if (nodes.some((j) => !j.links.some((l) => l.route.yard) && j.links.some((l) => l.route === r && l.at > left - blend && l.at < right + blend))) return;
  const points = [];
  let inserted = false, original = 0;
  const add = (q) => {
    if (!points.length || dist(q, points.at(-1)) > 2e-3) points.push({ x: q.x, z: q.z });
  };
  for (const q of t) {
    const vertex = original < r.points.length && dist(q, r.points[original]) < 1e-3;
    if (vertex) original++;
    if (q.length >= left && q.length <= right) {
      if (Math.abs(drift(q)) > Math.min(11, width * 0.32) || isBridge(r, q)) return;
      continue;
    }
    if (q.length > right && !inserted) {
      add(a);
      add(b);
      inserted = true;
    }
    const run = Math.min(blend, q.length < left ? left : len - right);
    const f = clamp(1 - Math.max(left - q.length, q.length - right) / run);
    if (!vertex && !f) continue;
    const shift2 = drift(q) * f * f * (3 - 2 * f);
    if (q.length === 0 || q.length === len) add(q);
    else add({ x: q.x + shift2 * dz, z: q.z - shift2 * dx });
  }
  if (right === len) {
    add(a);
    add(b);
  }
  const candidate = { ...r, points };
  if (points.some((q) => !onMap(m2, q.x, q.z)) || m2.objects.some((o) => isBuilding(o) && o.attached !== r.id && conflicts(o, candidate, m2) && !conflicts(o, r, m2))) return;
  return candidate;
}
function alignPlatforms(m2, nodes) {
  for (const o of m2.objects) {
    if (o.kind !== "station") continue;
    for (const r of m2.routes) {
      if (r.kind !== "rail" || !r.id || r.yard || !(o.attached === r.id || o.lines?.includes(r.id))) continue;
      const t = roadProfile(m2, r), len = t.at(-1).length;
      if (t.length < 2 || len < 11) continue;
      const width = o.attached === r.id ? Math.min(o.w, len - 4) : platformBerth(r, len, o).width;
      const next = boardingTrack(m2, r, t, o, width, nodes);
      if (next && next !== r) r.points = next.points;
    }
  }
}
function fit(m2, r, t, p, w, d, side, nodes) {
  for (let width = Math.min(w, t.at(-1).length - 4); width >= 12; width -= 2) {
    const line = nodes ? boardingTrack(m2, r, t, p, width, nodes) : r;
    if (!line) continue;
    const profile = line === r ? t : roadProfile(m2, line);
    const len = profile.at(-1).length;
    if (len < width + 3.99) continue;
    const site = platform(m2, line, profile, p, width, d, side);
    const center = clamp(fraction(line, p) * len, width / 2 + 2, len - width / 2 - 2);
    if (nodes) {
      if (stationSpan(r, profile, center, width, nodes) && stationGround(m2, { ...site, w: width, d })) return { ...site, w: width };
      continue;
    }
    const a = atDistance(t, center);
    if ([-1, -0.5, 0.5, 1].some((v) => {
      const b = atDistance(t, center + v * width / 2);
      const drift = (b.z - a.z) * Math.cos(a.angle) - (b.x - a.x) * Math.sin(a.angle);
      return Math.abs(drift) > 0.11 || Math.abs(b.y - a.y) > Math.max(1.25, width * 0.052);
    })) continue;
    return { ...site, w: width };
  }
}
function siding(m2, o, r, t, index) {
  const sign = -railSide(r, o), len = t.at(-1).length, center = len * fraction(r, o);
  const offset = edgeWidth(r, sign) + ((r.tracks ?? 1) > 1 ? 9 : 7) + index * 11;
  const shoulder = o.w / 2 + 4, run = Math.max(26, offset * 1.65);
  const left = Math.max(0, center - shoulder - run), right = Math.min(len, center + shoulder + run);
  if (center - shoulder - left < 14 || right - center - shoulder < 14) return;
  const points = [];
  const n = Math.ceil((right - left) / 3);
  for (let i = 0; i <= n; i++) {
    const s = left + (right - left) * i / n;
    const f = clamp(Math.min((s - left) / (center - shoulder - left), (right - s) / (right - center - shoulder)));
    const q = atDistance(t, s), p = shift(q, sign * offset * f * f * (3 - 2 * f));
    if (!onMap(m2, p.x, p.z) || height(m2, p.x, p.z) < 0.5 || Math.abs(height(m2, p.x, p.z) - q.ground) > 3) return;
    if (m2.routes.some((other) => other !== r && !other.yard && ["rail", "road", "river"].includes(other.kind) && nearest(p, other).d < other.w / 2 + 3)) return;
    points.push({ x: p.x, z: p.z });
  }
  const route = {
    id: "y" + o.id + index,
    kind: "rail",
    w: railWidths[1],
    tracks: 1,
    branch: true,
    limit: 40,
    cars: r.cars,
    points,
    yard: o.id,
    startHeight: (r.startHeight ?? 0) * (1 - left / len) + (r.endHeight ?? 0) * left / len,
    endHeight: (r.startHeight ?? 0) * (1 - right / len) + (r.endHeight ?? 0) * right / len
  };
  if (m2.objects.some((b) => isBuilding(b) && conflicts(b, route, m2))) return;
  return route;
}
function stationLinesIssue(m2, station) {
  if (!station.lines?.length) return "";
  const allowed = connections(m2, station);
  if (station.lines.some((id) => !allowed.some((r) => r.id === id)))
    return "Anschluss zu weit entfernt. L\xF6se zuerst die Streckenverbindung.";
  for (const line of allowed.filter((r) => station.lines.includes(r.id))) {
    const profile = roadProfile(m2, line);
    const { width, center } = platformBerth(line, profile.at(-1).length, station);
    if (width < 8 || !stationSpan(line, profile, center, width, []))
      return "Die angeschlossene Strecke braucht am Bahnsteig einen freien Abschnitt an Land.";
  }
  return "";
}
function syncHubs(m2, prev) {
  m2.routes = m2.routes.filter((r) => !r.yard);
  const rails = m2.routes.filter((r) => r.kind === "rail");
  for (const o of m2.objects) {
    if (o.kind !== "station") continue;
    let r = stationOwner(m2, o);
    if (!r) {
      r = rails.filter((a) => nearest(o, a).d <= 45).sort((a, b) => nearest(o, a).d - nearest(o, b).d)[0];
      if (!r) continue;
    }
    const t = roadProfile(m2, r);
    if (t.length < 2) return "Das Gleis ist zu kurz.";
    const site = fit(m2, r, t, o, o.w, o.d, railSide(r, o));
    if (!site) return "Zu wenig gerades Gleis f\xFCr den Bahnhof.";
    Object.assign(o, site);
    delete o.yawOffset;
    const far = -railSide(r, o);
    const opposite = { ...o, ...platform(m2, r, t, o, o.w, 5, far), d: 5 };
    o.opposite = (r.tracks ?? 1) > 1 && stationGround(m2, opposite) && !m2.routes.some((q) => q !== r && !q.yard && conflicts(opposite, q, m2)) && !m2.objects.some((q) => q !== o && isBuilding(q) && overlaps(q, opposite));
    const issue = stationLinesIssue(m2, o);
    if (issue) return issue;
    for (let i = 0; i < (o.extra ?? 0); i++) {
      const branch = siding(m2, o, r, t, i);
      if (!branch || m2.routes.length >= 1e3) return "Kein freier Platz f\xFCr das Zusatzgleis. Mehr Anlauf an beiden Enden oder seitlichen Abstand lassen.";
      m2.routes.push(branch);
    }
  }
  if (prev) for (const route of m2.routes.filter((r) => r.accessFor)) {
    const o = m2.objects.find((v) => v.id === route.accessFor);
    const old = prev.objects.find((v) => v.id === route.accessFor);
    if (!o || !old || dist(o, old) < 0.05 && Math.abs(o.angle - old.angle) < 1e-3 && o.d === old.d && o.w === old.w) continue;
    m2.routes = m2.routes.filter((r) => r !== route);
    if (!amenity(m2, o, "walk")) {
      delete route.accessFor;
      m2.routes.push(route);
    } else m2.routes.at(-1).id = route.id;
  }
  return "";
}
function bays(m2, o, tracks) {
  const result = [];
  for (const [r, t] of tracks) {
    if (r.kind !== "rail") continue;
    const opposite = r.id === o.attached && o.opposite;
    if (!(opposite || r.yard === o.id && o.id || o.lines?.includes(r.id))) continue;
    const { width: length2, center } = platformBerth(r, t.at(-1).length, o);
    if (length2 < 8) continue;
    const p = atDistance(t, opposite ? fraction(r, o) * t.at(-1).length : center);
    const side = r.yard || opposite ? -railSide(r, o) : railSide(r, o);
    const outside = r.yard && r.id === "y" + o.id + ((o.extra ?? 1) - 1);
    const hall = !!(outside || opposite && !o.extra);
    const depth = hall ? 6.5 : 4.1;
    const lane = side === 1 ? r.right : r.left;
    const q = shift(p, side * (edgeWidth(r, side) + depth / 2 + (lane && lane !== "none" ? 0.7 : 0.18)));
    const bay = { x: q.x, z: q.z, y: q.y, angle: q.angle + (side > 0 ? Math.PI : 0), length: length2, depth, hall, route: r, side };
    const lot = { ...bay, w: length2, d: depth, h: 4, kind: "station", style: 0 };
    if (!stationGround(m2, lot) || m2.objects.some((v) => v !== o && isBuilding(v) && overlaps(v, lot, 0.1)) || m2.routes.some((v) => v !== r && conflicts(lot, v, m2))) continue;
    result.push(bay);
  }
  return result;
}
function freeLot(m2, o) {
  if (!onMap(m2, o.x, o.z) || height(m2, o.x, o.z) < 1) return false;
  for (const u of [-1, 1]) for (const v of [-1, 1]) {
    const x = o.x + (u * o.w * Math.cos(o.angle) - v * o.d * Math.sin(o.angle)) / 2;
    const z = o.z + (u * o.w * Math.sin(o.angle) + v * o.d * Math.cos(o.angle)) / 2;
    if (!onMap(m2, x, z) || height(m2, x, z) < 1 || Math.abs(height(m2, x, z) - height(m2, o.x, o.z)) > 3) return false;
  }
  return !m2.routes.some((r) => conflicts(o, r, m2) || r.kind === "foot" && roadProfile(m2, r).some((p) => footprint(o, p, r.w * 0.5))) && !m2.objects.some((b) => isBuilding(b) && overlaps(o, b, 1.5));
}
function amenity(m2, o, type) {
  if (!o.id || m2.objects.length >= 15e3 || m2.routes.length >= 1e3) return false;
  const halt = type === "bus" || type === "taxi";
  if (m2.objects.some((v) => v.parent === o.id && v.kind === (halt ? "stop" : type) && !!v.taxi === (type === "taxi") && m2.routes.some((r) => r.kind === "road" && r.id === v.attached)) || type === "walk" && m2.routes.some((v) => v.accessFor === o.id)) return true;
  const targets = m2.routes.filter((r) => r.kind === "road" || type === "walk" && r.kind === "foot" && !r.accessFor).filter((r) => nearest(o, r).d < 150).sort((a, b) => nearest(o, a).d - nearest(o, b).d);
  const tracks = /* @__PURE__ */ new Map();
  if (type !== "walk") {
    for (const r of m2.routes) if (r.kind === "road" || r.kind === "rail") tracks.set(r, roadProfile(m2, r));
  }
  const nodes = tracks.size ? analyzeNetwork(tracks, m2.settings.size / 1e3).junctions : [];
  for (const r of targets) {
    const t = tracks.get(r) ?? roadProfile(m2, r), len = t.at(-1).length;
    const side = railSide(r, o), origin = fraction(r, o) * len;
    const unit3 = 1e3 / m2.settings.size;
    const w = halt ? 14 : clamp(o.w * 0.8, 24 * unit3, 38 * unit3), d = halt ? 5 : 18 * unit3;
    for (const delta of [0, 1, -1, 2, -2, 3, -3, 4, -4]) {
      const at = origin + delta * (type === "walk" ? 8 : w * 0.68);
      if (at < 0 || at > len) continue;
      const p = atDistance(t, at);
      if (isBridge(r, p)) continue;
      if (type === "walk") {
        const q = shift(p, side * (r.kind === "foot" ? 0 : edgeWidth(r, side) + 0.7));
        const faces2 = { front: 0, right: -Math.PI / 2, back: Math.PI, left: Math.PI / 2 };
        const ray = Math.atan2(o.x - q.x, q.z - o.z) - o.angle;
        const turn = o.face && o.face !== "auto" ? faces2[o.face] : o.kind === "station" ? Math.PI : Math.round(ray * 2 / Math.PI) * Math.PI / 2;
        const v = o.angle + turn, sideWall = Math.abs(Math.sin(turn)) > 0.5;
        const reach = (sideWall ? o.w : o.d) / 2 + 1, offset = (o.doorOffset ?? 0) * (sideWall ? o.d : o.w) / 200;
        const start = { x: o.x - Math.sin(v) * reach + Math.cos(v) * offset, z: o.z + Math.cos(v) * reach + Math.sin(v) * offset };
        const span = dist(start, q);
        if (span < 2 || span > 145) continue;
        let valid = true;
        for (let i = 0; i <= Math.ceil(span); i++) {
          const f = i / Math.ceil(span), b = { x: start.x + (q.x - start.x) * f, z: start.z + (q.z - start.z) * f };
          if (!onMap(m2, b.x, b.z) || height(m2, b.x, b.z) < 0.35 || m2.objects.some((l) => isBuilding(l) && footprint(l, b, 0.65)) || m2.routes.some((l) => ["road", "rail"].includes(l.kind) && nearest(b, l).d < l.w / 2 + 0.3)) {
            valid = false;
            break;
          }
        }
        if (!valid) continue;
        const path = { kind: "foot", w: 3, id: "r" + uid(), stairs: "auto", grade: 8, points: [{ x: q.x, z: q.z }, start], accessFor: o.id };
        initKnots(path, path.points, false);
        m2.routes.push(path);
        return true;
      }
      if (at < w / 2 || len - at < w / 2) continue;
      if ([-1, 1].some((sign) => {
        const end = atDistance(t, at + sign * w / 2);
        const drift = (end.z - p.z) * Math.cos(p.angle) - (end.x - p.x) * Math.sin(p.angle);
        return isBridge(r, end) || Math.abs(drift) > 0.6 || Math.abs(end.y - p.y) > 0.75;
      })) continue;
      const { x, z } = shift(p, side * (edgeWidth(r, side) + d / 2 + 1.5));
      const lot = {
        id: "o" + uid(),
        kind: halt ? "stop" : "parking",
        angle: p.angle + (side > 0 ? Math.PI : 0),
        taxi: type === "taxi" || void 0,
        offset: halt ? p.y - height(m2, x, z) - 0.82 : void 0,
        label: halt ? (type === "taxi" ? "Taxistand" : "Bushalt") + " \xB7 " + (o.label ?? "Bahnhof") : void 0,
        x,
        z,
        w,
        d,
        h: type === "bus" ? 5 : 1,
        attached: r.id,
        style: 0.5,
        parent: o.id
      };
      const lip = frontageLip(lot, tracks, nodes, unit3);
      if (!lip || !freeLot(m2, lot)) continue;
      if (halt) lot.offset = lip.y - 1 - height(m2, x, z);
      m2.objects.push(lot);
      return true;
    }
  }
  return false;
}

// src/planting.ts
function clip(poly, signed) {
  const out = [];
  if (!poly.length) return out;
  let a = poly.at(-1), f = signed(a);
  for (const b of poly) {
    const g = signed(b);
    if (f < 0 !== g < 0) {
      const k = f / (f - g);
      out.push({ u: a.u + (b.u - a.u) * k, v: a.v + (b.v - a.v) * k, y: a.y + (b.y - a.y) * k });
    }
    if (g >= 0) out.push(b);
    a = b;
    f = g;
  }
  return out;
}
var palette = {
  grain: [11767878, 15056218, 16767875],
  greens: [8543296, 6788420, 10336584],
  lavender: [6642502, 7689367, 12292822],
  soil: [6965299, 9988169, 11435607],
  wild: [6856777, 7843416, 12243820],
  grass: [5804869, 7645519, 10275688],
  dry: [10398295, 12498777, 15914890]
};
function planting(m2) {
  const { min, nx, north, nz } = boundsOf(m2);
  const blocked = /* @__PURE__ */ new Set();
  const size = 2;
  const key = (x, z) => Math.round(x / size) + 8192 * Math.round(z / size);
  function mask(a, b, r) {
    const dx = b.x - a.x, dz = b.z - a.z, len = dx * dx + dz * dz || 1;
    const n = Math.max(1, Math.ceil(Math.sqrt(len) / 24));
    for (let i = 0; i < n; i++) {
      const x0 = a.x + dx * i / n, z0 = a.z + dz * i / n, x1 = x0 + dx / n, z1 = z0 + dz / n;
      for (let x = Math.floor((Math.min(x0, x1) - r) / size) * size; x <= Math.max(x0, x1) + r; x += size)
        for (let z = Math.floor((Math.min(z0, z1) - r) / size) * size; z <= Math.max(z0, z1) + r; z += size) {
          const t = clamp(((x - a.x) * dx + (z - a.z) * dz) / len);
          if ((x - a.x - t * dx) ** 2 + (z - a.z - t * dz) ** 2 < r * r) blocked.add(key(x, z));
        }
    }
  }
  for (const r of m2.routes) {
    if (r.kind === "tunnel") continue;
    for (let i = 1; i < r.points.length; i++) {
      const a = r.points[i - 1], b = r.points[i];
      mask(a, b, Math.max(a.width ?? r.w, b.width ?? r.w) / 2 + 2);
    }
  }
  for (const t of m2.objects) if (isBuilding(t)) {
    const radius = Math.hypot(t.w, t.d) / 2 + 2;
    for (let x = t.x - radius; x <= t.x + radius; x += size)
      for (let z = t.z - radius; z <= t.z + radius; z += size)
        if (footprint(t, { x, z }, 1.6)) blocked.add(key(x, z));
  }
  const free = (x, z) => onMap(m2, x, z) && !blocked.has(key(x, z));
  return (o, tri) => {
    if (!isPlot(o.kind)) return;
    const c = Math.cos(o.angle), s = Math.sin(o.angle);
    const rng = rand(o.style * 2147483647 >>> 0);
    const vertex = (u, v, y) => [o.x + c * u - s * v, y, o.z + s * u + c * v];
    function local(x, z) {
      return { u: (x - o.x) * c + (z - o.z) * s, v: (z - o.z) * c - (x - o.x) * s, y: height(m2, x, z) };
    }
    const field = o.kind === "field", hedge = o.kind === "hedge";
    const density = (o.cover ?? 75) / 100;
    const [ground, mid, tip] = palette[field ? o.crop ?? "grain" : o.meadow ?? "wild"];
    const gap = o.rowGap ?? 4;
    const rows = Math.max(1, Math.round(o.d / gap)), pitch = o.d / rows;
    const radius = Math.hypot(o.w, o.d) / 2 + STEP;
    const slope = Math.tan((m2.settings.maxSlope ?? 32) * Math.PI / 180);
    const inside2 = (u, v) => field || hedge || Math.hypot(u / o.w, v / o.d) <= 0.5;
    function fill(poly, shade, rise) {
      const pts = poly.map((p) => vertex(p.u, p.v, p.y + rise));
      for (let i = 2; i < pts.length; i++) tri(pts[0], pts[i - 1], pts[i], shade);
    }
    function face(a, b, d) {
      if (Math.min(a.y, b.y, d.y) < 0.2 || Math.max(a.y, b.y, d.y) - Math.min(a.y, b.y, d.y) > STEP * slope * 1.25) return;
      let poly = [a, b, d];
      for (const side of [-1, 1]) {
        poly = clip(poly, (p) => o.w / 2 - side * p.u);
        poly = clip(poly, (p) => o.d / 2 - side * p.v);
      }
      if (poly.length < 3) return;
      if (!field && !hedge) for (let i = 0; i < 24 && poly.length; i++) {
        const angle = i * Math.PI / 12;
        poly = clip(poly, (p) => 0.495 - Math.cos(angle) * p.u / o.w - Math.sin(angle) * p.v / o.d);
      }
      if (poly.length < 3) return;
      const u = poly.reduce((sum, p) => sum + p.u, 0) / poly.length;
      const v = poly.reduce((sum, p) => sum + p.v, 0) / poly.length;
      const [x, , z] = vertex(u, v, 0);
      if (!free(x, z)) return;
      fill(poly, hedge ? 3561268 : field ? ground : rng() < 0.8 ? ground : mid, 0.055);
      if (!field) return;
      const start = Math.floor((Math.min(...poly.map((p) => p.v)) + o.d / 2) / pitch);
      const end = Math.floor((Math.max(...poly.map((p) => p.v)) + o.d / 2) / pitch);
      for (let j = start; j <= end; j++) {
        const v2 = (j + 0.5) * pitch - o.d / 2, w = pitch * (0.1 + density * 0.32);
        const band = clip(clip(poly, (p) => p.v - v2 + w), (p) => v2 + w - p.v);
        if (band.length < 3) continue;
        fill(band, mid, 0.115);
        fill(clip(band, (p) => p.v - v2 - w * 0.56), tip, 0.155);
      }
    }
    for (let j = Math.max(0, Math.floor((o.z - radius - north) / STEP)); j < Math.min(nz, (o.z + radius - north) / STEP); j++)
      for (let i = Math.max(0, Math.floor((o.x - radius - min) / STEP)); i < Math.min(nx, (o.x + radius - min) / STEP); i++) {
        const x = i * STEP + min, z = j * STEP + north;
        const a = local(x, z), b = local(x + STEP, z), cc = local(x, z + STEP), d = local(x + STEP, z + STEP);
        face(a, cc, b);
        face(cc, d, b);
      }
    if (field && o.crop === "soil") return;
    const count = hedge ? Math.ceil(o.w / Math.max(0.7, o.d * 0.35)) : Math.min(3e3, Math.round(o.w * o.d * density / (field ? 5 : 7)));
    for (let i = 0; i < count; i++) {
      const u = ((hedge ? (i + 0.5) / count : rng()) - 0.5) * o.w;
      const v = field ? (Math.floor(rng() * rows) + 0.5) * pitch - o.d / 2 : hedge ? 0 : (rng() - 0.5) * o.d;
      if (!inside2(u, v)) continue;
      const [x, , z] = vertex(u, v, 0), y = height(m2, x, z);
      if (!free(x, z) || y < 0.45 || Math.max(Math.abs(height(m2, x + 1, z) - y), Math.abs(height(m2, x, z + 1) - y)) > slope) continue;
      const h = o.h * (0.67 + 0.33 * rng());
      if (hedge) {
        const radius2 = o.d * (0.42 + 0.08 * rng());
        const ring = (j, t, l) => vertex(u + Math.cos(j * Math.PI / 4) * radius2 * t, v + Math.sin(j * Math.PI / 4) * radius2 * t, y + l);
        for (let j = 0; j < 8; j++) {
          const a = ring(j, 0.84, -0.4), b = ring(j + 1, 0.84, -0.4), d = ring(j, 1, h * 0.61), e = ring(j + 1, 1, h * 0.61);
          tri(a, d, b, 3497273);
          tri(b, d, e, 4617025);
          tri(d, vertex(u, v, y + h), e, rng() < 0.55 ? 6525250 : 7446095);
        }
      } else {
        const w = Math.min(0.68, 0.24 + h * 0.24);
        const top = vertex(u + 0.18, v, y + h + 0.12);
        tri(vertex(u - w, v, y), top, vertex(u + w, v, y), mid);
        tri(vertex(u, v - w, y), top, vertex(u, v + w, y), tip);
        const flower = !field && (o.meadow ?? "wild") === "wild" && rng() < 0.22;
        const tone = flower ? [16774621, 16042820, 14775381, 11640285][Math.floor(rng() * 4)] : tip;
        const r = flower ? 0.45 : 0.24;
        tri(vertex(u + 0.18 - r, v - r, y + h), vertex(u + 0.18, v + r, y + h + 0.17), vertex(u + 0.18 + r, v - r, y + h), tone);
      }
    }
  };
}

// src/fixtures.ts
function lampAngle(m2, p, fallback = 0) {
  let angle = fallback, distance = Infinity;
  for (const r of m2.routes) {
    if (!["road", "foot", "bike"].includes(r.kind)) continue;
    const n = nearest(p, r), d = Math.max(0, n.d - r.w / 2);
    if (d >= distance) continue;
    distance = d;
    angle = n.d < 1e-3 ? n.angle : Math.atan2(p.x - n.point.x, n.point.z - p.z);
  }
  return angle;
}
function faceLamps(m2) {
  for (const o of m2.objects) if (o.kind === "lamp") {
    const offset = o.yawOffset ?? 0;
    const a = lampAngle(m2, o, o.angle - offset) + offset;
    o.angle = Math.atan2(Math.sin(a), Math.cos(a));
  }
}
var power = (hour) => 1 - clamp(Math.sin((hour - 6) * Math.PI / 12) * 2.7 + 0.23);
function lightData(m2, lights) {
  const cm = m2.settings.size / 10;
  return lights.map((f, i) => ({
    SourceId: f.id,
    Index: i,
    Type: "Point",
    Position: { X: f.x * cm, Y: f.z * cm, Z: f.y * cm },
    Yaw: f.angle * 180 / Math.PI,
    TemperatureK: 3e3,
    IntensityCd: 420,
    RadiusCm: Math.max(800, cm * 14),
    NightFactor: power(m2.hour ?? 14)
  }));
}

// src/ecology.ts
function climateField(m2, resolve) {
  const grid = /* @__PURE__ */ new Map();
  const key = (x, z) => x + z * 1024;
  for (const plot of plotsOf(m2)) grid.set(key(...plot), resolve(plot));
  const seed = m2.settings.seed;
  const blend = (v) => {
    const t = clamp((v - 0.315) / 0.37);
    return t * t * (3 - 2 * t);
  };
  return (x, z, visit) => {
    const a = (x + 75 * noise(x, z, 192, seed + 421) + 17 * noise(x, z, 55, seed + 681)) / 1e3;
    const b = (z + 75 * noise(x, z, 192, seed + 517) + 17 * noise(x, z, 55, seed + 783)) / 1e3;
    const i = Math.floor(a), j = Math.floor(b), u = blend(a - i), v = blend(b - j);
    const first = grid.get(key(i, j)), second = grid.get(key(i + 1, j));
    const third = grid.get(key(i, j + 1)), last = grid.get(key(i + 1, j + 1));
    const w = first ? (1 - u) * (1 - v) : 0, r = second ? u * (1 - v) : 0, s = third ? (1 - u) * v : 0, t = last ? u * v : 0;
    const sum = w + r + s + t;
    if (!sum) {
      visit("temperate", 1);
      return;
    }
    if (w) visit(first, w / sum);
    if (r) visit(second, r / sum);
    if (s) visit(third, s / sum);
    if (t) visit(last, t / sum);
  };
}

// src/tiles.ts
var landscapes = ["coast", "mountains", "valley", "hills", "basin", "flat"];
var biomePalette = {
  temperate: { low: 8954487, light: 12764562, high: 5536102, rock: 8751494 },
  alpine: { low: 7439206, light: 10725497, high: 5466469, rock: 10001818 },
  tropical: { low: 6986846, light: 11520372, high: 3694420, rock: 8227973 },
  dry: { low: 13017978, light: 14729100, high: 10782051, rock: 10191474 }
};
function tileProfile(settings2) {
  const rng = rand(Math.imul((settings2.seed ?? 0) + 1, 2654435761) >>> 0);
  const wanted = settings2.landscape ?? settings2.land ?? "auto";
  const roll = rng();
  const landscape = wanted === "auto" ? landscapes[Math.floor(roll * landscapes.length)] : wanted;
  const climate = rng();
  const biome = settings2.biome && settings2.biome !== "auto" ? settings2.biome : landscape === "mountains" ? "alpine" : landscape === "coast" ? climate < 0.64 ? "tropical" : "temperate" : landscape === "flat" || landscape === "hills" ? climate < 0.4 ? "dry" : "temperate" : "temperate";
  return { landscape, biome, rng };
}
var reaches = [2 * STEP, 48, 96, 192, 384];

// src/bridges.ts
var concrete = 11908005;
var fascia = 12960692;
var shadow = 9606285;
var steel = 5793130;
var galvanized = 8622741;
var kerb = 0.18;
var carriesBridge = (r, a, b) => (r.kind === "road" || r.kind === "rail") && (isBridge(r, a) || isBridge(r, b));
function point(p, u, h, d = 0) {
  const c = Math.cos(p.angle), s = Math.sin(p.angle);
  return [p.x + d * c - u * s, p.y + h, p.z + d * s + u * c];
}
function skin(out, track, outline, colors, caps = false) {
  const rows = track.map((p) => outline.map(([u, h]) => point(p, u, h)));
  for (let i = 1; i < rows.length; i++) {
    const a2 = rows[i - 1], b2 = rows[i];
    for (let j = 0; j < colors.length; j++) {
      const k = (j + 1) % outline.length;
      out.quad(a2[j], b2[j], b2[k], a2[k], colors[j]);
    }
  }
  if (!caps) return;
  const a = rows[0], b = rows.at(-1);
  for (let j = 1; j < outline.length - 1; j++) {
    out.tri(a[0], a[j], a[j + 1], shadow);
    out.tri(b[0], b[j + 1], b[j], shadow);
  }
}
function pad(p, u, y, d, w, chamfer) {
  return [
    [-d, -w + chamfer],
    [-d + chamfer, -w],
    [d - chamfer, -w],
    [d, -w + chamfer],
    [d, w - chamfer],
    [d - chamfer, w],
    [-d + chamfer, w],
    [-d, w - chamfer]
  ].map(([x, z]) => point(p, u + z, y - p.y, x));
}
function pierBlock(out, p, u, low, high, d, w, topD, topW, color2, top = false, bottom = false) {
  const a = pad(p, u, low, d, w, Math.min(d, w) * 0.32);
  const b = pad(p, u, high, topD, topW, Math.min(topD, topW) * 0.32);
  for (let i = 0; i < a.length; i++) {
    const j = (i + 1) % a.length;
    out.quad(a[i], b[i], b[j], a[j], i % 2 ? color2 : shadow);
  }
  if (top) for (let i = 1; i < b.length - 1; i++) out.tri(b[0], b[i + 1], b[i], color2);
  if (bottom) for (let i = 1; i < a.length - 1; i++) out.tri(a[0], a[i], a[i + 1], color2);
}
function girderTrack(track, max) {
  const rows = [track[0]];
  for (let i = 1; i < track.length - 1; i++) {
    const a = rows.at(-1), b = track[i], c = track[i + 1];
    if (c.length - a.length > max || Math.abs(c.angle - a.angle) > 0.086 || Math.abs(b.y - lerp(a.y, c.y, (b.length - a.length) / (c.length - a.length))) > 0.035)
      rows.push(b);
  }
  rows.push(track.at(-1));
  return rows;
}
function guardrail(out, track, u, side, walk, unit3) {
  const center = u - side * Math.min(0.25 * unit3, 0.26);
  const railHeight = (walk ? 1.12 : 0.8) * unit3;
  const concreteTop = kerb + 0.11 * unit3;
  const inner = u - side * Math.min(0.42 * unit3, 0.48);
  const inset = Math.min(inner, u), edge2 = Math.max(inner, u);
  skin(
    out,
    track,
    [[inset, -0.045], [edge2, -0.045], [edge2, concreteTop], [inset, concreteTop]],
    [shadow, concrete, fascia, concrete],
    true
  );
  const low = track[0].length, high = track.at(-1).length;
  const from = low + Math.min(0.16 * unit3, (high - low) * 0.2);
  const to = high - Math.min(0.16 * unit3, (high - low) * 0.2);
  const bars = girderTrack(track, 6 * unit3).filter((p) => p.length > from && p.length < to);
  bars.unshift(atDistance(track, from));
  bars.push(atDistance(track, to));
  const bar = (h, halfWidth, halfHeight, color2) => {
    const cap = h + railHeight;
    skin(out, bars, [
      [center - halfWidth, cap + halfHeight],
      [center - halfWidth, cap - halfHeight],
      [center + halfWidth, cap - halfHeight],
      [center + halfWidth, cap + halfHeight]
    ], [color2, steel, color2, galvanized], true);
  };
  bar(kerb, 0.055 * unit3, 0.042 * unit3, steel);
  bar(kerb - (walk ? 0.42 : 0.22) * unit3, 0.036 * unit3, (walk ? 0.026 : 0.063) * unit3, galvanized);
  const bays2 = Math.max(1, Math.ceil((to - from) / (3.15 * unit3)));
  for (let i = 0; i <= bays2; i++) {
    const p = atDistance(track, lerp(from, to, i / bays2)), width = (i === 0 || i === bays2 ? 0.093 : 0.055) * unit3;
    const a = { ...p, x: p.x - Math.cos(p.angle) * width, z: p.z - Math.sin(p.angle) * width };
    const b = { ...p, x: p.x + Math.cos(p.angle) * width, z: p.z + Math.sin(p.angle) * width };
    skin(out, [a, b], [
      [center - width, kerb + railHeight],
      [center - width, concreteTop - 0.02],
      [center + width, concreteTop - 0.02],
      [center + width, kerb + railHeight]
    ], [steel, steel, steel, steel]);
  }
}
function supportPositions(start, end, spacing, margin, spans, available, startSeat, endSeat) {
  const length2 = end - start;
  const bounds = [start + Math.min(margin, length2 / 4), end - Math.min(margin, length2 / 4)];
  const endBearings = Number(startSeat) + Number(endSeat);
  const minPiers = Math.min(2 - endBearings, length2 < spacing * 0.62 ? 1 : 2);
  const count = Math.max(minPiers, Math.round(length2 / spacing) - 1);
  const supports = [];
  for (let i = 0; i < count; i++) {
    const fraction2 = count === 1 && startSeat !== endSeat ? startSeat ? 0.74 : 0.26 : (i + 1) / (count + 1);
    const d = lerp(start, end, fraction2);
    let best;
    for (let n = 0; n <= 12 && best === void 0; n++) {
      for (const sign of [-1, 1]) {
        const x = d + sign * n * spacing / 16;
        if (x < bounds[0] || x > bounds[1] || supports.some((p) => Math.abs(p - x) < Math.min(spacing * 0.59, length2 * 0.35)) || spans.some((s) => Math.abs(s.at - x) <= s.radius + margin) || !available(x)) continue;
        best = x;
        break;
      }
    }
    if (best !== void 0) supports.push(best);
  }
  return supports.sort((a, b) => a - b);
}
function abutment(out, p, direction, left, right, unit3, soffit, ground, wing) {
  const span = right - left;
  const center = (left + right) * 0.5;
  const at = (u, y, d) => point(p, u, y - p.y, d * direction);
  const foundation = (v) => Math.min(v[1] - 0.1, ground(v[0], v[2]) - 0.46 * unit3);
  const face = (a, b, c, d, color2) => direction < 0 ? out.quad(a, b, c, d, color2) : out.quad(d, c, b, a, color2);
  const seat = p.y - soffit;
  const near = {
    ...p,
    x: p.x + Math.cos(p.angle) * direction * 0.53 * unit3,
    z: p.z + Math.sin(p.angle) * direction * 0.53 * unit3
  };
  const blockD = 1.04 * unit3, blockW = span * 0.47;
  const floor = Math.min(...pad(near, center, seat, blockD, blockW, 0.14 * unit3).map(foundation));
  pierBlock(out, near, center, floor, seat - 0.29 * unit3, blockD, blockW, blockD * 0.88, blockW * 0.97, concrete);
  pierBlock(
    out,
    near,
    center,
    seat - 0.29 * unit3,
    p.y - 0.24 * unit3,
    blockD * 0.94,
    blockW,
    blockD,
    blockW,
    fascia,
    true
  );
  if (!wing) return;
  for (const side of [-1, 1]) {
    const u = side < 0 ? left : right;
    const run = clamp((seat - floor) * 1.24, 2.45 * unit3, 8.5 * unit3);
    const a = at(u - side * 0.14 * unit3, p.y + 0.15, 0.16 * unit3);
    const c = at(u + side * run * 0.28, p.y, run);
    c[1] = Math.min(p.y - 0.15, ground(c[0], c[2]) + 0.24 * unit3);
    const trim2 = (v2, delta) => [v2[0] + Math.sin(p.angle) * delta, v2[1], v2[2] - Math.cos(p.angle) * delta];
    const base = (v2) => [v2[0], foundation(v2), v2[2]];
    const A = trim2(a, side * 0.39 * unit3), C = trim2(c, side * 0.31 * unit3);
    const points = side < 0 ? [a, c, C, A] : [A, C, c, a];
    face(...points, fascia);
    const [l, k, v, w] = points;
    face(k, l, base(l), base(k), concrete);
    face(w, v, base(v), base(w), shadow);
    face(v, k, base(k), base(v), concrete);
    face(l, w, base(w), base(l), concrete);
  }
}
function bridgeStructure(out, r, track, scale, ground, spans, openSide, onPier) {
  const left = -edgeWidth(r, -1) - 0.7, right = edgeWidth(r, 1) + 0.7;
  const width = right - left, center = (right + left) * 0.5;
  const unit3 = 1 / scale;
  const spacing = Math.max(5, r.spacing ?? 24) * unit3;
  const deckHalf = Math.min(0.48 * unit3, width * 0.046);
  const slab = Math.min(0.38 * unit3, width * 0.041);
  const supportHalf = Math.min(1.19 * unit3, spacing * 0.19);
  const soffitLimit = Math.min(2.45 * unit3, width * 0.21);
  const closed = dist(track[0], track.at(-1)) < 0.1;
  for (let i = 1; i < track.length; i++) {
    if (!carriesBridge(r, track[i - 1], track[i])) continue;
    const first = i - 1;
    while (i + 1 < track.length && carriesBridge(r, track[i], track[i + 1])) i++;
    const rows = track.slice(first, i + 1);
    const a = rows[0], b = rows.at(-1);
    if (b.length - a.length < 1e-4) continue;
    const reserved = spans.filter((s) => s.at + s.radius > a.length && s.at - s.radius < b.length);
    const bank = (p) => {
      const here = ground(p.x, p.z);
      return here > 0.18 && p.y - here < 6.35 * unit3 && !reserved.some((s) => Math.abs(s.at - p.length) <= s.radius + supportHalf) && !onPier(p, width * 0.48);
    };
    const startSeat = !(closed && first === 0) && bank(a);
    const endSeat = !(closed && i === track.length - 1) && bank(b);
    const enoughSpace = (d) => {
      const p = atDistance(rows, d);
      return p.y - ground(p.x, p.z) > slab + 0.78 * unit3 && !onPier(p, width * 0.45);
    };
    const supports = supportPositions(
      a.length,
      b.length,
      spacing,
      supportHalf * 1.38,
      reserved,
      enoughSpace,
      startSeat,
      endSeat
    );
    const joints = [a.length, ...supports, b.length];
    const bay = Math.max(...joints.slice(1).map((d, j) => d - joints[j]));
    const room = reserved.reduce((max, s) => Math.min(max, s.clearance === void 0 ? max : Math.max(slab + 0.29 * unit3, s.clearance - 1.23 * unit3)), soffitLimit);
    const soffit = clamp(0.45 * unit3 + bay / 28, slab + 0.29 * unit3, Math.min(soffitLimit, room));
    skin(out, rows, [
      [left, 0],
      [left + deckHalf * 0.22, -slab * 0.42],
      [left + deckHalf, -slab],
      [right - deckHalf, -slab],
      [right - deckHalf * 0.22, -slab * 0.42],
      [right, 0]
    ], [fascia, concrete, shadow, concrete, fascia], true);
    const beams = clamp(Math.ceil(width / (4.8 * unit3)), 2, 6);
    const beamCenters = Array.from({ length: beams }, (_, j) => center + width * 0.71 * (j / (beams - 1) - 0.5));
    const web = Math.min(0.33 * unit3, width * 0.038);
    const beamRows = girderTrack(rows, 7.3 * unit3);
    for (const u of beamCenters)
      skin(out, beamRows, [
        [u - web * 1.4, -slab + 0.022],
        [u - web * 0.91, -soffit + web * 0.42],
        [u - web * 0.55, -soffit],
        [u + web * 0.55, -soffit],
        [u + web * 0.91, -soffit + web * 0.42],
        [u + web * 1.4, -slab + 0.022]
      ], [concrete, fascia, shadow, fascia, concrete], true);
    if (startSeat) abutment(out, a, -1, left, right, unit3, soffit, ground, first > 0);
    if (endSeat) abutment(out, b, 1, left, right, unit3, soffit, ground, i < track.length - 1);
    for (const d of supports) {
      const p = atDistance(rows, d);
      const top = p.y - soffit - 0.14 * unit3;
      const cap = Math.min(0.7 * unit3, (top - ground(p.x, p.z)) * 0.26);
      const columns = width * scale >= 12 ? [center - width * 0.24, center + width * 0.24] : [center];
      if (cap <= 0) continue;
      for (const u of columns) {
        const q = shift(p, u);
        const land = ground(q.x, q.z), base = Math.min(land + 0.19 * unit3, top - cap - 0.25 * unit3);
        const h = top - cap - base;
        const column = Math.min(1.66 * unit3, 0.79 * unit3 + h * 0.027);
        pierBlock(
          out,
          p,
          u,
          base - 0.56 * unit3,
          base,
          column * 1.4,
          column * 1.7,
          column * 1.4,
          column * 1.7,
          shadow,
          true
        );
        pierBlock(out, p, u, base, top - cap, column, column * 1.1, column * 0.84, column, concrete);
      }
      pierBlock(
        out,
        p,
        center,
        top - cap,
        top,
        supportHalf * 0.74,
        width * 0.31,
        supportHalf,
        width * 0.415,
        fascia,
        true,
        true
      );
      for (const u of beamCenters)
        pierBlock(
          out,
          p,
          u,
          top,
          p.y - soffit + 0.014,
          0.31 * unit3,
          web * 1.03,
          0.31 * unit3,
          web * 1.03,
          steel
        );
    }
    if (r.kind === "road") for (const [p, seat] of [[a, startSeat], [b, endSeat]]) {
      if (!seat || p.length < 0.12 || p.length > track.at(-1).length - 0.12) continue;
      const l = -asphaltEdge(r, -1), v = asphaltEdge(r, 1);
      out.quad(
        point(p, l, 0.019, -0.048 * unit3),
        point(p, v, 0.019, -0.048 * unit3),
        point(p, v, 0.019, 0.048 * unit3),
        point(p, l, 0.019, 0.048 * unit3),
        steel
      );
    }
    for (const side of [-1, 1]) {
      const edge2 = side < 0 ? left : right;
      const walk = edgeWidth(r, side) > asphaltEdge(r, side);
      for (let j = first + 1; j <= i; j++) {
        if (!openSide(j, side)) continue;
        const start = j - 1;
        while (j < i && openSide(j + 1, side)) j++;
        const guard = track.slice(start, j + 1);
        if (r.kind === "rail" && !walk) {
          const a2 = Math.min(edge2, side * r.w / 2), b2 = Math.max(edge2, side * r.w / 2);
          skin(out, guard, side < 0 ? [[b2, 0], [a2, kerb]] : [[b2, kerb], [a2, 0]], [concrete]);
        }
        guardrail(out, guard, edge2, side, walk || r.kind === "rail", unit3);
      }
    }
  }
}

// src/geometry.ts
init_three_module();

// src/coastal-mesh.ts
function coastCells(m2, beaches) {
  const { min, north, nx, nz } = boundsOf(m2);
  const cells = /* @__PURE__ */ new Set(), segments = [];
  const band = 1.95 * STEP;
  let resolution2 = 2;
  for (const route of beaches) for (let k = 1; k < route.points.length; k++) {
    const a = route.points[k - 1], b = route.points[k], dx = b.x - a.x, dz = b.z - a.z;
    const length2 = dx * dx + dz * dz;
    if (length2 < 1e-12) continue;
    const left = beachProfile(a), right = beachProfile(b);
    const span = Math.min(left.width, right.width, left.shelf, right.shelf);
    resolution2 = Math.max(resolution2, Math.min(16, Math.ceil(STEP * 2.1 / span)));
    segments.push({ route, a, b, dx, dz, length2, reach: beachReach(a, b) });
    beachBand(a, b, band, min + STEP * 0.5, north + STEP * 0.5, STEP, nx - 1, nz - 1, (i, j) => {
      const index = j * (nx + 1) + i;
      if (cells.has(index)) return;
      const x = min + (i + 0.5) * STEP, z = north + (j + 0.5) * STEP;
      const t = clamp(((x - a.x) * dx + (z - a.z) * dz) / length2);
      if ((x - a.x - t * dx) ** 2 + (z - a.z - t * dz) ** 2 <= band * band && onMap(m2, x, z)) cells.add(index);
    });
  }
  return { cells, segments, resolution: resolution2 };
}
function unshapedShore(m2) {
  const original = (m2.ground ?? m2.heights).slice();
  for (const [i, d] of m2.landDelta ?? []) original[i] = clamp(original[i] - d, -36, 390);
  const shapes = (m2.shapes ?? []).filter((r) => r.shape === "ridge" || r.shape === "pond").map((r) => ({ ...r }));
  if (!shapes.length) return { original, heights: original };
  const heights = original.slice();
  const copy = { ...m2, heights, ground: void 0, shapes, landDelta: void 0 };
  applyLandscape(copy);
  return { original, heights };
}
function profileAt(segments, x, z, ground, shaped, unit3) {
  let y = shaped, sand = 0, nearest2 = Infinity, route, base = shaped;
  for (const { a, b, dx, dz, length2, route: r } of segments) {
    if (r !== route) {
      route = r;
      nearest2 = Infinity;
      base = y;
    }
    const t = clamp(((x - a.x) * dx + (z - a.z) * dz) / length2);
    const distance = Math.hypot(x - a.x - t * dx, z - a.z - t * dz);
    if (distance >= nearest2) continue;
    const { mix, target } = beachSample(mixBeach(a, b, t), distance, ground, unit3);
    if (!mix) continue;
    nearest2 = distance;
    y = lerp(base, target, mix);
    sand = Math.max(sand, mix);
  }
  return { y: clamp(y, -36, 390), sand };
}
function coarseSurfaceTriangles(m2, stride) {
  let triangles = 0;
  const wet = (i) => Number(m2.heights[i] < 0);
  const waterFaces = (corners2) => corners2 === 2 ? 2 : Number(corners2 > 0);
  for (const [x, z] of plotsOf(m2)) {
    const start = ((z + (m2.tiles?.top ?? 0)) * stride + x + (m2.tiles?.left ?? 0)) * N;
    triangles += 2 * N * N + 2;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = start + j * stride + i, b = a + 1, c = a + stride, d = c + 1;
      const middle = wet(b) + wet(c);
      triangles += waterFaces(middle + wet(a)) + waterFaces(middle + wet(d));
    }
    for (const [dx, dz] of [[-1, 0], [1, 0], [0, -1], [0, 1]])
      if (!onMap(m2, (x + dx) * 1e3, (z + dz) * 1e3)) triangles += 10 * N;
  }
  return triangles;
}
function coastalMesh(survey, graded, add, face) {
  const beaches = survey.shapes?.filter((r) => r.shape === "beach");
  if (!beaches?.length) return;
  const { min, north, nx, nz, count } = boundsOf(survey), stride = nx + 1, unit3 = survey.settings.size / 1e3;
  const { cells, segments, resolution: resolution2 } = coastCells(survey, beaches);
  const occupied = survey.objects.filter(isBuilding);
  const ground = survey.ground ?? survey.heights;
  for (const a of cells) {
    const p = { x: min + (a % stride + 0.5) * STEP, z: north + (Math.floor(a / stride) + 0.5) * STEP };
    const pad2 = STEP * Math.SQRT1_2 + 2;
    if ([a, a + 1, a + stride, a + stride + 1].some((i) => graded.heights[i] !== ground[i]) || nearRoad(survey, p, pad2) || occupied.some((o) => footprint(o, p, pad2))) cells.delete(a);
  }
  if (!cells.size) return;
  const occupiedCell = (i, j) => i >= 0 && i < nx && j >= 0 && j < nz && onMap(survey, min + (i + 0.5) * STEP, north + (j + 0.5) * STEP);
  const budget = count <= 4 ? 36e3 : clamp(4 * cells.size, 12e3, 36e3);
  let n = Math.min(resolution2, Math.floor(Math.sqrt(budget / cells.size)));
  if (count >= 4 && n >= 2) {
    let transitions = 0, walls = 0;
    for (const a of cells) {
      const i = a % stride, j = Math.floor(a / stride);
      for (const [di, dj] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        if (cells.has(a + di + dj * stride)) continue;
        if (occupiedCell(i + di, j + dj)) transitions++;
        else walls++;
      }
    }
    const room = 965e3 - coarseSurfaceTriangles(graded, stride);
    while (n >= 2 && cells.size * (6 * n * n - 2) + transitions * (3 * n + 7) + walls * (10 * n - 8) > room) n--;
  }
  if (n < 2) return;
  const block = 4, step = STEP * block, cols = Math.ceil(nx / block), rowsOfBlocks = Math.ceil(nz / block);
  const blockKey = (i, j) => Math.floor(j / block) * cols + Math.floor(i / block);
  const profiles = /* @__PURE__ */ new Map();
  for (const a of cells) profiles.set(blockKey(a % stride, Math.floor(a / stride)), []);
  for (const segment of segments) {
    const { a, b, reach } = segment, pad2 = reach + step * 0.5;
    beachBand(
      a,
      b,
      pad2,
      min + step * 0.5,
      north + step * 0.5,
      step,
      cols - 1,
      rowsOfBlocks - 1,
      (i, j) => profiles.get(j * cols + i)?.push(segment)
    );
  }
  const { original, heights: source } = unshapedShore(survey), samples = /* @__PURE__ */ new Map();
  const rows = /* @__PURE__ */ new Map(), shared = /* @__PURE__ */ new Map();
  const heights = /* @__PURE__ */ new Map();
  surfacePatches.set(graded, samples);
  function vertex(a, i, j, segments2) {
    const u = i / n, v = j / n, c = a + stride;
    if ((!i || i === n) && (!j || j === n)) return a + (i === n ? 1 : 0) + (j === n ? stride : 0);
    const ix = a % stride, iz = Math.floor(a / stride);
    const key = (iz * n + j) * (nx * n + 1) + ix * n + i;
    const cached = shared.get(key);
    if (cached !== void 0) return cached;
    const x = min + (ix + u) * STEP, z = north + (iz + v) * STEP;
    const edge2 = !i && !cells.has(a - 1) && occupiedCell(ix - 1, iz) || i === n && !cells.has(a + 1) && occupiedCell(ix + 1, iz) || !j && !cells.has(a - stride) && occupiedCell(ix, iz - 1) || j === n && !cells.has(a + stride) && occupiedCell(ix, iz + 1);
    const { y, sand } = edge2 ? { y: triangleHeight(graded.heights, a, stride, u, v), sand: 0 } : profileAt(segments2, x, z, triangleHeight(original, a, stride, u, v), triangleHeight(source, a, stride, u, v), unit3);
    const id = u + v <= 1 ? add(a, a + 1, c, u, v, x, z, y, sand) : add(c + 1, c, a + 1, 1 - u, 1 - v, x, z, y, sand);
    shared.set(key, id);
    heights.set(id, y);
    return id;
  }
  for (const a of cells) {
    const ix = a % stride, iz = Math.floor(a / stride), x = min + (ix + 0.5) * STEP, z = north + (iz + 0.5) * STEP;
    const segments2 = profiles.get(blockKey(ix, iz)).filter(({ a: a2, dx, dz, length2, reach }) => {
      const t = clamp(((x - a2.x) * dx + (z - a2.z) * dz) / length2);
      return (x - a2.x - t * dx) ** 2 + (z - a2.z - t * dz) ** 2 <= (reach + STEP * Math.SQRT1_2) ** 2;
    });
    const row = [], grid = new Float64Array((n + 1) ** 2);
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const id = vertex(a, i, j, segments2);
      grid[row.length] = heights.get(id) ?? graded.heights[id];
      row.push(id);
    }
    rows.set(a, row);
    samples.set(a, grid);
  }
  const edges = /* @__PURE__ */ new Map();
  const edgeKey = (a, b) => Math.min(a, b) * 2 + (Math.abs(b - a) === 1 ? 1 : 0);
  for (const [a, row] of rows) {
    const c = a + stride, s = n + 1;
    for (const [l, r, offset, step2] of [[a, a + 1, 0, 1], [a, c, 0, s], [a + 1, c + 1, n, s], [c, c + 1, n * s, 1]]) {
      const key = edgeKey(l, r);
      if (!edges.has(key)) edges.set(key, Array.from({ length: s }, (_, k) => row[offset + k * step2]));
    }
  }
  function along(a, b, emit) {
    const row = edges.get(edgeKey(a, b));
    if (!row) return emit(a, b);
    for (let k = 1; k <= n; k++) a < b ? emit(row[k - 1], row[k]) : emit(row[n + 1 - k], row[n - k]);
  }
  function draw(a) {
    const row = rows.get(a), b = a + 1, c = a + stride, d = c + 1;
    if (row) {
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const k = j * (n + 1) + i, l = k + n + 1;
        face(row[k], row[l], row[k + 1]);
        face(row[l], row[l + 1], row[k + 1]);
      }
    } else if (cells.has(a - 1) || cells.has(a + 1) || cells.has(a - stride) || cells.has(a + stride)) {
      const center = add(
        a,
        b,
        c,
        0.5,
        0.5,
        min + (a % stride + 0.5) * STEP,
        north + (Math.floor(a / stride) + 0.5) * STEP,
        (graded.heights[b] + graded.heights[c]) * 0.5,
        0
      );
      const emit = (i, j) => face(center, i, j);
      along(a, c, emit);
      along(c, d, emit);
      along(d, b, emit);
      along(b, a, emit);
    } else {
      face(a, c, b);
      face(c, d, b);
    }
  }
  return { draw, along };
}

// src/geometry.ts
var color = (n) => new Color(n);
var shades = /* @__PURE__ */ new Map();
function ink(c) {
  if (typeof c !== "number") return c;
  if (!shades.has(c)) shades.set(c, color(c));
  return shades.get(c);
}
var layers = {
  terrain: "Gel\xE4nde",
  water: "Gew\xE4sser",
  road: "Stra\xDFen",
  harbor: "Hafen & Stege",
  paths: "Geh- & Radwege",
  rail: "Bahnstrecken",
  buildings: "Bebauung",
  forest: "Vegetation"
};
var layerOf = (e) => "points" in e && e.shape ? e.shape === "ridge" || e.shape === "beach" ? "terrain" : e.shape === "pond" ? "water" : e.shape === "district" ? "buildings" : e.shape === "court" ? "paths" : "forest" : e.kind === "pier" ? "harbor" : e.kind === "river" ? "water" : e.kind === "foot" || e.kind === "bike" ? "paths" : e.kind === "tree" || isPlot(e.kind) ? "forest" : e.kind === "rail" ? "rail" : "points" in e ? "road" : "buildings";
var Batch = class _Batch {
  constructor(name) {
    this.name = name;
  }
  name;
  uv = [];
  textures = /* @__PURE__ */ new Map();
  tex(r, key) {
    const ref = r.textures?.[key];
    if (!ref) return this;
    const id = key + "_" + ref;
    if (!this.textures.has(id)) this.textures.set(id, new _Batch(this.name));
    return this.textures.get(id);
  }
  paint(r, key, a, b, c, d, col, start = 0, end = 1) {
    const batch = this.tex(r, key);
    if (batch === this) {
      this.quad(a, b, c, d, col);
      return;
    }
    batch.quad(a, b, c, d, 16777215);
    batch.uv.push(0, start, 1, start, 1, end, 1, end, 0, end, 0, start);
  }
  pos = [];
  rgb = [];
  ranges = [];
  vertex(v, c) {
    this.pos.push(...v);
    const col = ink(c);
    this.rgb.push(clamp(col.r), clamp(col.g), clamp(col.b));
  }
  tri(a, b, c, ca, cb = ca, cc = ca) {
    this.vertex(a, ca);
    this.vertex(b, cb);
    this.vertex(c, cc);
  }
  quad(a, b, c, d, col) {
    this.tri(a, b, c, col);
    this.tri(c, d, a, col);
  }
  end(entity) {
    for (const batch of this.textures.values()) batch.end(entity);
    this.ranges.push({ end: this.pos.length / 9, entity });
  }
  mesh(planting2 = false) {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(this.pos, 3));
    geo.setAttribute("color", new Float32BufferAttribute(this.rgb, 3));
    if (this.uv.length) geo.setAttribute("uv", new Float32BufferAttribute(this.uv, 2));
    geo.computeVertexNormals();
    if (this.name === "terrain" || this.name === "forest" && !planting2) {
      const normals = geo.getAttribute("normal"), pos = geo.getAttribute("position");
      const sums = /* @__PURE__ */ new Map(), key = (i) => this.name === "terrain" ? Math.round(pos.getX(i) * 1e4) * 2e7 + Math.round(pos.getZ(i) * 1e4) : Math.round(pos.getX(i) * 5e3) * 1e9 + Math.round(pos.getZ(i) * 5e3) * 3e4 + Math.round(pos.getY(i) * 5e3);
      for (let i = 0; i < pos.count; i++) {
        if (this.name === "terrain" && normals.getY(i) <= 1e-3) continue;
        const k = key(i), n = sums.get(k) ?? new Vector3();
        n.x += normals.getX(i);
        n.y += normals.getY(i);
        n.z += normals.getZ(i);
        sums.set(k, n);
      }
      for (const v of sums.values()) v.normalize();
      for (let i = 0; i < pos.count; i++) {
        if (this.name === "terrain" && normals.getY(i) <= 1e-3) continue;
        const n = sums.get(key(i));
        normals.setXYZ(i, n.x, n.y, n.z);
      }
    }
    const mat = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide });
    const mesh = new Mesh(geo, mat);
    mesh.name = this.name;
    mesh.receiveShadow = true;
    mesh.castShadow = this.name !== "water";
    return mesh;
  }
  box(x, y, z, w, h, d, a, col, roof = col) {
    const cos = Math.cos(a), sin = Math.sin(a);
    const corner = (u, v, t2) => [
      x + cos * u - sin * v,
      y + t2,
      z + sin * u + cos * v
    ];
    const b = [
      corner(-w / 2, -d / 2, 0),
      corner(-w / 2, d / 2, 0),
      corner(w / 2, d / 2, 0),
      corner(w / 2, -d / 2, 0)
    ];
    const t = b.map(([x2, y2, z2]) => [x2, y2 + h, z2]);
    this.quad(t[0], t[1], t[2], t[3], roof);
    this.quad(b[3], b[2], b[1], b[0], col);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      this.quad(b[i], b[j], t[j], t[i], col);
    }
  }
};
function terrain(m2, land, water, survey = m2, stations = /* @__PURE__ */ new Map()) {
  const seed = m2.settings.seed, rng = rand(seed);
  const verts = [], wv = [], cols = [], wc = [];
  const { min, nx, north, nz } = boundsOf(m2);
  const climate = m2.tiles?.settings && Object.values(m2.tiles.settings).some((o) => o.biome || o.landscape) ? climateField(m2, (plot) => {
    const options = m2.tiles?.settings?.[plot.join(",")];
    return options && (options.biome || options.landscape) ? tileProfile(options).biome : "temperate";
  }) : void 0;
  const biomeTint = color(0);
  const sand = new Float32Array(m2.heights.length), tint = new Uint32Array(m2.heights.length);
  for (const r of m2.routes) if (r.kind === "river" && r.shore && r.shore !== "natural") {
    riverCells(m2, r, (idx, offset) => {
      const w = r.shore === "sand" ? r.beach ?? 12 : r.bank ?? 18;
      const blend = clamp((w - offset) / STEP);
      if (blend > sand[idx]) {
        sand[idx] = blend;
        tint[idx] = r.shore === "sand" ? 15386764 : r.shore === "rock" ? 7829878 : 7971428;
      }
    });
  }
  const holes = cutouts(m2);
  for (const r of m2.shapes ?? []) {
    if (!["grassland", "woods", "park", "court"].includes(r.shape ?? "")) continue;
    forZone(m2, r, (p, i) => {
      if (holes.some((h) => inside(p, h))) return;
      tint[i] = r.shape === "court" ? 12104613 : r.shape === "woods" ? 5011526 : r.shape === "park" ? 9549919 : 11651178;
      sand[i] = r.shape === "court" ? 1 : (r.cover ?? 75) / 100;
    });
  }
  for (const r of survey.shapes ?? []) if (r.shape === "beach") {
    beachCells(survey, r, (i, f) => {
      if (f >= sand[i]) {
        sand[i] = f;
        tint[i] = 15846017;
      }
    });
  }
  const ao = new Float32Array((nz + 1) * (nx + 1));
  for (const o of m2.objects) {
    if (isPlot(o.kind)) continue;
    const r = o.kind === "tree" ? o.h * 0.52 : Math.hypot(o.w, o.d) * 0.65;
    for (let j = Math.max(0, Math.floor((o.z - north - r) / STEP)); j <= Math.min(nz, (o.z - north + r) / STEP); j++)
      for (let i = Math.max(0, Math.floor((o.x - min - r) / STEP)); i <= Math.min(nx, (o.x - min + r) / STEP); i++) {
        const d = Math.hypot(i * STEP + min - o.x, j * STEP + north - o.z);
        if (d < r) ao[j * (nx + 1) + i] += 0.56 * (1 - d / r);
      }
  }
  for (let j = 0; j <= nz; j++)
    for (let i = 0; i <= nx; i++) {
      const x = i * STEP + min, z = j * STEP + north, k = j * (nx + 1) + i, y = m2.heights[k];
      if (m2.tiles?.plots && !onMap(m2, x, z)) {
        verts.length++;
        cols.length++;
        wv.length++;
        wc.length++;
        continue;
      }
      const n = noise(x, z, 60, seed + 20), q = noise(x, z, 17, seed + 3);
      const slope = (Math.abs(y - m2.heights[i === nx ? k - 1 : k + 1]) + Math.abs(y - m2.heights[j === nz ? k - nx - 1 : k + nx + 1])) / STEP;
      const high = clamp((y + n * 14 - 27) / 80);
      const rock = clamp((slope - 0.8) * 0.82 + (y - 90) / 93 + n * 0.46);
      const { low, light, high: upland, rock: stone } = biomePalette.temperate;
      const mottling = clamp(0.27 + 0.6 * n + 0.18 * q), highland = clamp(high + q * 0.14 + n * 0.4);
      const c = color(low).lerp(ink(light), mottling).lerp(ink(upland), highland).lerp(ink(stone), rock);
      if (climate) {
        c.setRGB(0, 0, 0);
        climate(x, z, (name, weight) => {
          const palette2 = biomePalette[name];
          biomeTint.copy(ink(palette2.low)).lerp(ink(palette2.light), mottling).lerp(ink(palette2.high), highland).lerp(ink(palette2.rock), rock);
          c.add(biomeTint.multiplyScalar(weight));
        });
      }
      c.lerp(ink(13684416), clamp((y + q * 12 - 85) / 108)).lerp(ink(16447725), clamp((y + n * 20 - 160) / 35));
      c.lerp(ink(15061913), clamp((5.5 + q * 1.1 - y) / 3));
      c.lerp(ink(16772547), clamp((2 - y) / 1.8));
      if (sand[k] && y >= 0) c.lerp(ink(tint[k]), sand[k] * 0.92);
      c.multiplyScalar((0.985 + 0.018 * rng() + q * 0.045) * (1 - Math.min(0.53, ao[k])));
      verts.push([x, y, z]);
      cols.push(c);
      wv.push([x, 0, z]);
      wc.push(
        color(2187647).lerp(ink(3444379), clamp(1 + y / 25)).lerp(ink(7716279), clamp(1 + y / 9)).lerp(ink(12180684), clamp((y + 1.6) / 2.6)).multiplyScalar(0.95 + n * 0.06 + q * 0.05 + rng() * 0.06)
      );
    }
  const tunnels = cuts(survey);
  for (const ends of stations.values()) if (ends.length > 1) for (const t of ends) tunnels.push(stairWell(t).cut);
  const emit = (a, b, c) => land.tri(a.p, b.p, c.p, a.c, b.c, c.c);
  function face(a, b, c) {
    if (!tunnels.length || !cutFace(tunnels, verts[a], verts[b], verts[c], cols[a], cols[b], cols[c], emit))
      land.tri(verts[a], verts[b], verts[c], cols[a], cols[b], cols[c]);
    const ring = [a, b, c], surface = [], colors = [];
    for (let i = 0; i < 3; i++) {
      const s = ring[i], e = ring[(i + 1) % 3];
      const p = verts[s], q = verts[e];
      const z0 = p[1], z1 = q[1];
      if (z0 < 0) {
        surface.push([p[0], 0.025, p[2]]);
        colors.push(wc[s]);
      }
      if (z0 < 0 !== z1 < 0) {
        const t = z0 / (z0 - z1);
        surface.push([lerp(p[0], q[0], t), 0.025, lerp(p[2], q[2], t)]);
        colors.push(wc[s].clone().lerp(wc[e], t));
      }
    }
    for (let k = 2; k < surface.length; k++)
      water.tri(surface[0], surface[k - 1], surface[k], colors[0], colors[k - 1], colors[k]);
  }
  function wall(i, j) {
    const a = verts[i], b = verts[j];
    const point2 = (v, y) => [v[0], y, v[2]];
    const band = (v, d) => point2(v, Math.max(-41, v[1] - d));
    land.quad(a, b, band(b, 4), band(a, 4), a[1] > 5 ? 7439181 : 12757622);
    land.quad(band(a, 4), band(b, 4), band(b, 10), band(a, 10), 9008730);
    land.quad(band(a, 10), band(b, 10), point2(b, -44), point2(a, -44), 6575944);
    land.quad(point2(a, -44), point2(b, -44), point2(b, -49), point2(a, -49), 4603705);
    if (a[1] < 0 || b[1] < 0) {
      const v = point2(a, a[1]), w = point2(b, b[1]);
      if (a[1] > 0 || b[1] > 0) {
        const edge2 = [lerp(a[0], b[0], a[1] / (a[1] - b[1])), 0, lerp(a[2], b[2], a[1] / (a[1] - b[1]))];
        if (a[1] < 0) water.tri(wv[i], edge2, v, 2133422);
        else water.tri(edge2, wv[j], w, 2133422);
      } else {
        water.tri(wv[i], wv[j], w, 2526894, 2526894, 1596537);
        water.tri(w, v, wv[i], 1596537, 1596537, 2526894);
      }
    }
  }
  const coast = coastalMesh(survey, m2, (a, b, c, u, v, x, z, y, sand2) => {
    const id = verts.length;
    const blend = (colors) => colors[a].clone().lerp(colors[b], v === 1 ? 0 : u / (1 - v)).lerp(colors[c], v);
    verts.push([x, y, z]);
    wv.push([x, 0, z]);
    const ground = blend(cols);
    if (y >= 0 && sand2) ground.lerp(ink(15846017), sand2 * 0.92);
    cols.push(ground);
    wc.push(blend(wc));
    return id;
  }, face);
  const side = (a, b) => coast ? coast.along(a, b, wall) : wall(a, b);
  for (const [tx, tz] of plotsOf(m2)) {
    const x = tx * 1e3, z = tz * 1e3;
    const l = !onMap(m2, x - 1e3, z), r = !onMap(m2, x + 1e3, z), up = !onMap(m2, x, z - 1e3), down = !onMap(m2, x, z + 1e3);
    const start = (tx + (m2.tiles?.left ?? 0)) * N + (tz + (m2.tiles?.top ?? 0)) * N * (nx + 1);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = start + j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
      if (coast) coast.draw(a);
      else {
        face(a, c, b);
        face(c, d, b);
      }
      if (!i && l) side(a, c);
      if (!j && up) side(b, a);
      if (i === N - 1 && r) side(d, b);
      if (j === N - 1 && down) side(c, d);
    }
    land.quad([x - 500, -49, z - 500], [x + 500, -49, z - 500], [x + 500, -49, z + 500], [x - 500, -49, z + 500], 4472117);
  }
}
function palmTree(b, t, y) {
  const h = t.h, w = t.w, lean = w * (0.065 + 0.11 * t.style), cx = (f) => t.x + lean * f * f;
  const rim = (f, i) => {
    const a = 2 * Math.PI * i / 7, r = w * (0.032 - 0.015 * f + 8e-3 * Math.exp(-f * 22));
    return [cx(f) + r * Math.cos(a), y + h * f, t.z + r * Math.sin(a)];
  };
  for (let j = 0; j < 8; j++) {
    const a = j === 0 ? -0.035 : j * 0.103, d = (j + 1) * 0.103;
    for (let i = 0; i < 7; i++) b.quad(rim(a, i), rim(d, i), rim(d, i + 1), rim(a, i + 1), j % 2 ? 10846293 : 9925196);
  }
  for (let i = 0; i < 14; i++) {
    const angle = i * 2.39996, dx = Math.cos(angle), dz = Math.sin(angle);
    const age = i / 13, length2 = w * (0.24 + 0.29 * Math.sin(0.53 + age * 2.4));
    const leaf = (f, s) => {
      const lateral = s * w * 0.055 * Math.sin(0.16 + f * 2.95) * (1 - 0.28 * f);
      const reach = length2 * f;
      return [cx(0.824) + dx * reach - dz * lateral, y + h * (0.822 + (0.36 - 0.17 * age) * f - (0.19 + 0.144 * age) * f * f) - Math.abs(lateral) * 0.65, t.z + dz * reach + dx * lateral];
    };
    for (let j = 0; j < 5; j++) for (const side of [-1, 1]) {
      const a = j / 5, d = (j + 1) / 5;
      const color2 = age < 0.34 ? side === 1 ? 9025101 : 7710533 : age < 0.76 ? side === 1 ? 4953154 : 3438908 : side === 1 ? 3696698 : 4619320;
      const u = leaf(a, 0), v = leaf(d, 0), l = leaf(Math.min(1, d + 0.02), side), r = leaf(a + 0.06, side);
      if (side > 0) b.quad(r, l, v, u, color2);
      else b.quad(u, v, l, r, color2);
    }
  }
}
function tree(b, t, y) {
  if (t.palm) return palmTree(b, t, y);
  const { x, z, h, style: s, angle: a } = t;
  const pine = s < 0.79, rad = t.w * (pine ? 0.52 : 0.69);
  const base = color(pine ? 1457974 : 4813902).lerp(
    color(pine ? 5734760 : 9677149),
    pine ? s * 1.21 : (s - 0.79) * 4.65
  );
  const ring = (r, f, n) => Array.from(
    { length: n },
    (_, i) => [
      x + Math.cos(a + i * 2 * Math.PI / n) * r,
      y + h * f,
      z + Math.sin(a + i * 2 * Math.PI / n) * r
    ]
  );
  const stem = ring(t.w * 0.047, -0.21, 7), top = ring(t.w * 0.022, 0.65, 7);
  for (let i = 0; i < 7; i++) {
    const j = (i + 1) % 7;
    b.quad(stem[i], top[i], top[j], stem[j], 6310194);
  }
  const rng = rand(123 + Math.floor(s * 1e4));
  if (pine) {
    const n = 14;
    for (let k = 0; k < 6; k++) {
      const radius = rad * (1 - k * 0.148), phase = a + k * 2.39, floor = 0.16 + k * 0.126;
      const tip = [x, y + h * Math.min(1, floor + 0.29 - k * 0.016), z];
      const centre = [x, y + h * (floor + 0.026), z];
      const skirt = [], shoulder = [];
      for (let i = 0; i < n; i++) {
        const f = (i % 2 ? 0.61 : 1) * (0.87 + 0.25 * rng());
        const u = (i + rng() * 0.23) * 2 * Math.PI / n + phase;
        const dx = radius * f * Math.cos(u), dz = radius * f * Math.sin(u);
        skirt.push([x + dx, y + h * (floor + 0.038 * (1 - f) + rng() * 0.05), z + dz]);
        shoulder.push([x + dx * 0.61, y + h * (floor + 0.13 - 8e-3 * k + rng() * 0.024), z + dz * 0.61]);
      }
      const c = base.clone().multiplyScalar(0.67 + k * 0.107), low = c.clone().multiplyScalar(0.46);
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, mid = c.clone().multiplyScalar(0.85 + 0.42 * rng());
        b.tri(skirt[j], centre, skirt[i], low);
        b.tri(skirt[i], shoulder[i], skirt[j], c, mid, c);
        b.tri(skirt[j], shoulder[i], shoulder[j], c, mid, mid);
        b.tri(shoulder[i], tip, shoulder[j], mid, c, mid);
      }
    }
  } else {
    for (let k = 0; k < 8; k++) {
      const angle = a + k * 2.4, r = k === 7 ? 0 : rad * (0.47 + 0.13 * rng());
      const X = x + Math.sin(angle) * r, Z = z + Math.cos(angle) * r;
      const Y = y + h * (k === 7 ? 0.794 : 0.49 + k * 0.041 + 0.05 * rng());
      const H = h * (k === 7 ? 0.206 : 0.17 + rng() * 0.07), R = rad * (k === 7 ? 0.68 : 0.48 + 0.11 * rng());
      const n = 8;
      const rows = [-0.62, 0.07, 0.72].map(
        (v) => Array.from({ length: n }, (_, i) => {
          const u = angle + (i + v * 0.45) * 2 * Math.PI / n;
          const d = R * Math.sqrt(1 - v * v) * (0.89 + 0.2 * rng());
          return [X + Math.cos(u) * d, Y + (v + 0.14 * rng() - 0.07) * H, Z + Math.sin(u) * d];
        })
      );
      const c = base.clone().multiplyScalar(0.69 + 0.063 * k);
      const low = c.clone().multiplyScalar(0.55), high = c.clone().multiplyScalar(1.27);
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        b.tri(rows[0][i], rows[0][j], [X, Y - H, Z], low);
        for (let q = 0; q < 2; q++) {
          const l = rows[q], u = rows[q + 1], A = q ? c : low, B = q ? high : c;
          b.tri(l[i], u[i], l[j], A, B, A);
          b.tri(l[j], u[i], u[j], A, B, B);
        }
        b.tri(rows[2][i], [X, Y + H, Z], rows[2][j], high);
      }
    }
  }
}
function entryMesh(m2, b, paths, t, e) {
  const { door, angle, step, link } = e;
  if (facade(t)) {
    const normalX = -Math.sin(angle), normalZ = Math.cos(angle);
    const panel = (u, h, v, w2, rise, d, c, top = c) => b.box(
      door.x + normalZ * u + normalX * v,
      door.y + h,
      door.z - normalX * u + normalZ * v,
      w2,
      rise,
      d,
      angle,
      c,
      top
    );
    const store = t.kind === "shop";
    const w = Math.min(t.w, t.d, store ? 2.45 : 1.75);
    const trim2 = 3162442;
    panel(0, 0, 0.045, w, 2.44, 0.24, 2371640);
    panel(0, 0.09, 0.18, w - 0.22, 2.22, 0.05, store ? 5404294 : 9462087);
    panel(0, 1.99, 0.211, w - 0.28, 0.25, 0.04, 10864335);
    panel(0, 0.12, 0.222, 0.065, 1.87, 0.036, trim2);
    for (const s of [-1, 1]) {
      panel(s * w * 0.22, store ? 0.24 : 0.74, 0.214, w * 0.37, store ? 1.67 : 1.17, 0.03, 4283240);
      panel(s * w * 0.22, 1.53, 0.237, w * 0.37, 0.38, 0.015, 7574686);
      panel(s * 0.12, 0.85, 0.29, 0.036, 0.47, 0.055, 16177569);
      panel(s * w * 0.55, 1.76, 0.083, 0.15, 0.4, 0.15, trim2);
      panel(s * w * 0.55, 1.84, 0.17, 0.1, 0.24, 0.051, 16768146);
    }
    const width = w + (store ? 1.75 : 0.93);
    panel(0, 2.47, 0.66, width, 0.15, 1.52, trim2, 6321531);
    panel(0, 2.4, 0.63, width - 0.18, 0.065, 1.36, 12751970);
    if (store) panel(0, 2.3, 1.45, width, 0.31, 0.11, 11293494);
    panel(0, -0.045, 0.39, w + 0.35, 0.065, 0.66, 10130052, 12300961);
  }
  if (!link) return;
  const spine = [door, step, ...e.approach ?? [], link];
  const edges = spine.map((p, i) => {
    const a = spine[Math.max(0, i - 1)], c = spine[Math.min(spine.length - 1, i + 1)];
    const angle2 = i < 2 || dist(a, c) < 1e-3 ? e.angle + Math.PI / 2 : Math.atan2(c.z - a.z, c.x - a.x);
    return { x: -Math.sin(angle2), z: Math.cos(angle2) };
  });
  const slab = (a, b2, index) => {
    const l = dist(a, b2);
    if (l < 1e-3) return;
    const point2 = (p, side) => {
      const edge2 = edges[p === a ? index - 1 : index];
      return [p.x + side * edge2.x, p.y + 0.024, p.z + side * edge2.z];
    };
    paths.quad(point2(a, -1), point2(a, 1), point2(b2, 1), point2(b2, -1), 14077369);
    for (const s of [-1, 1]) {
      const start = point2(a, s), end = point2(b2, s);
      const floor = (u) => {
        const x = lerp(start[0], end[0], u), z = lerp(start[2], end[2], u);
        return [x, Math.min(lerp(start[1], end[1], u) - 0.3, height(m2, x, z) - 0.48), z];
      };
      const segments = Math.max(1, Math.ceil(l / 3));
      for (let i = 0; i < segments; i++) {
        const edge2 = (u2) => [
          lerp(start[0], end[0], u2),
          lerp(start[1], end[1], u2),
          lerp(start[2], end[2], u2)
        ];
        const u = i / segments, v = (i + 1) / segments;
        paths.quad(edge2(u), edge2(v), floor(v), floor(u), 10788240);
      }
    }
  };
  for (let i = 1; i < spine.length; i++) slab(spine[i - 1], spine[i], i);
  paths.end(t);
}
function roofProfile(t) {
  const style = t.architecture ?? "modern";
  if (!facade(t) || !(t.roof === "gable" || t.roof !== "flat" && t.kind === "house" && (style === "modern" ? t.style < 0.39 : style === "japan" ? t.style < 0.82 : true)))
    return;
  const eave = style === "japan" ? 0.84 : 0.46;
  const L = t.w / 2 + eave, D = t.d / 2 + eave;
  return {
    L,
    D,
    peak: t.h + D * (style === "japan" ? 0.38 : 0.5),
    inset: style === "japan" ? Math.min(L * 0.58, D * 0.75) : 0
  };
}
function stationLandings(m2, o, tracks) {
  const rail = m2.routes.find((r) => r.id === o.attached && r.kind === "rail");
  const profile = rail && tracks.get(rail);
  const scale = m2.settings.size / 1e3, unit3 = 1 / scale;
  const common2 = { unit: unit3, bottom: 0, headroom: 2.55 * unit3 };
  const edge2 = (r, side, gap, y) => {
    const lane = side === 1 ? r.right : r.left;
    if (lane && lane !== "none") return { apron: Math.max(0, gap - 0.7), floor: y + 0.18 };
    const pitch = r.w / railCount(r), body = railDimensions(r, scale).carWidth;
    return { apron: Math.max(0, gap + (pitch - body) / 2 - 0.16 * unit3), floor: y + 0.39 };
  };
  let face = { floor: height(m2, o.x, o.z) + (o.offset ?? 0) + 1.04, apron: 0 };
  if (rail && profile) {
    const p = atDistance(profile, fraction(rail, o) * profile.at(-1).length);
    face = edge2(rail, railSide(rail, o), 1.5, p.y);
  }
  const ends = [{ ...o, ...face, ...common2, hall: true }];
  for (const { route, side, ...q } of bays(m2, o, tracks)) {
    const lane = side === 1 ? route.right : route.left;
    ends.push({
      ...o,
      ...q,
      ...common2,
      ...edge2(route, side, lane && lane !== "none" ? 0.7 : 0.18, q.y),
      w: q.length,
      d: q.depth,
      h: Math.max(4.6, o.h * 0.82),
      hall: !!q.hall
    });
  }
  ends.sort((a, b) => dist(o, a) - dist(o, b));
  return ends;
}
function stairWell(t) {
  const half = Math.min(1.15 * t.unit, t.d * (t.hall ? 0.18 : 0.28), t.w * 0.12);
  const run = Math.min(half + (t.floor - t.bottom) * 1.62, t.w * 0.42), v = t.hall ? t.d * 0.2 : 0;
  const c = Math.cos(t.angle), s = Math.sin(t.angle);
  const point2 = (u2, z) => ({ x: t.x + u2 * c - z * s, z: t.z + u2 * s + z * c });
  const center = point2(0, v);
  const u = ([x, , z]) => (x - center.x) * c + (z - center.z) * s;
  const depth = ([x, , z]) => (z - center.z) * c - (x - center.x) * s;
  const reach = run + half;
  const cut = {
    minX: center.x - reach,
    maxX: center.x + reach,
    minZ: center.z - reach,
    maxZ: center.z + reach,
    planes: [(p) => u(p) + half, (p) => run - u(p), (p) => half - depth(p), (p) => half + depth(p)]
  };
  return { run, v, point: point2, center, cut, half };
}
function gradeStations(m2, stations) {
  const { min, north, nx, nz } = boundsOf(m2);
  for (const ends of stations.values()) for (const t of ends) {
    const c = Math.cos(t.angle), s = Math.sin(t.angle), r = Math.hypot(t.w, t.d + 2 * t.apron) * 0.5 + 2 * STEP;
    for (let j = Math.max(0, Math.floor((t.z - north - r) / STEP)); j <= Math.min(nz, (t.z - north + r) / STEP); j++)
      for (let i = Math.max(0, Math.floor((t.x - min - r) / STEP)); i <= Math.min(nx, (t.x - min + r) / STEP); i++) {
        const x = min + i * STEP - t.x, z = north + j * STEP - t.z, k = j * (nx + 1) + i;
        const gap = Math.max(Math.abs(x * c + z * s) - t.w * 0.5, Math.abs(z * c - x * s - t.apron / 2) - (t.d + t.apron) * 0.5);
        if (gap > 2 * STEP || m2.heights[k] <= 0) continue;
        const target = clamp(m2.heights[k], t.floor - 1.45, t.floor - 0.44);
        const level = z * c - x * s > t.d * 0.5 + t.apron ? Math.min(m2.heights[k], target) : target;
        m2.heights[k] = lerp(level, m2.heights[k], clamp((gap - STEP) / STEP));
      }
  }
  for (const ends of stations.values()) {
    const { unit: unit3, headroom } = ends[0];
    let ceiling = Infinity, prev;
    for (const t of ends) {
      const { center, point: point2 } = stairWell(t);
      ceiling = Math.min(ceiling, t.floor - 1.85);
      if (prev) {
        const n = Math.max(1, Math.ceil(dist(prev, center) / (STEP * 0.5)));
        for (let i = 0; i <= n; i++) ceiling = Math.min(
          ceiling,
          height(m2, lerp(prev.x, center.x, i / n), lerp(prev.z, center.z, i / n)) - 0.5 * unit3
        );
      }
      if (t.hall) {
        let run = 1, rise = 0;
        for (let i = 0; i < 3; i++) {
          const end = point2(0, -t.d / 2 - run);
          rise = clamp(t.floor - height(m2, end.x, end.z), 0, 3);
          run = Math.max(0.6, rise * 1.7);
        }
        if (rise > 0.08) t.exit = { run, rise, steps: Math.ceil(rise / (0.18 * unit3)), width: Math.min(t.w * 0.38, 3.8 * unit3) };
      }
      prev = center;
    }
    for (const t of ends) t.bottom = ceiling - headroom;
  }
}
function interchange(b, ends) {
  const steel2 = 3163734, roof = 2523530, light = 16773045;
  const { bottom, unit: unit3, headroom } = ends[0];
  const wall = 0.12 * unit3, guard = 0.98 * unit3;
  let prev;
  let prevHalf = 0;
  for (const t of ends) {
    const { w, d, angle: a, floor: y, apron } = t;
    const { point: point2, center, run, v, half } = stairWell(t);
    const block = (u, z, base, W, H, D, col) => {
      const p = point2(u, z);
      b.box(p.x, base, p.z, W, H, D, a, col);
    };
    const slab = (u0, u1, v0, v1) => {
      if (u1 <= u0 || v1 <= v0) return;
      block((u0 + u1) / 2, (v0 + v1) / 2, y - 1.6, u1 - u0, 1.6, v1 - v0, 14605780);
    };
    const left = -w / 2, right = w / 2, back = -d / 2, front = d / 2 + apron;
    if (ends.length > 1) {
      slab(left, -half, back, front);
      slab(run, right, back, front);
      slab(-half, run, back, v - half);
      slab(-half, run, v + half, front);
      const rise = y - bottom, n = Math.ceil(rise / (0.18 * unit3));
      const flight = run - half;
      for (let j = 0; j < n; j++)
        block(half + (j + 0.5) * flight / n, v, bottom - 0.1, flight / n, (j + 1) * rise / n + 0.1, 2 * half, 11384248);
      for (const sign of [-1, 1]) {
        block(half + flight / 2, v + sign * half, bottom, flight, rise, wall, 10267053);
        block(0, v + sign * half, bottom + headroom, 2 * half, rise - headroom, wall, 10267053);
        const n2 = Math.max(2, Math.ceil((run + half) / (1.65 * unit3)));
        for (let i = 0; i <= n2; i++) block(-half + i * (run + half) / n2, v + sign * half, y, wall, guard, wall, steel2);
        block(flight / 2, v + sign * half, y + guard, run + half, wall, wall, 15907654);
        block(flight / 2, v + sign * half, y + guard * 0.48, run + half, wall * 0.6, wall * 0.6, steel2);
      }
      block(-half, v, bottom, wall, rise + guard, 2 * half, steel2);
      block(0, v, bottom - 0.25, 2 * half, 0.25, 2 * half, 12041662);
      block(run + 0.18 * unit3, v, y, 0.26 * unit3, 0.022, 2 * half, 15907654);
      if (prev) {
        const len = dist(prev, center), a2 = Math.atan2(center.z - prev.z, center.x - prev.x);
        const passage = len - prevHalf - half, span = Math.min(prevHalf, half);
        const x = prev.x + (prevHalf + passage / 2) * Math.cos(a2), z = prev.z + (prevHalf + passage / 2) * Math.sin(a2);
        if (passage > 0) {
          b.box(x, bottom - 0.25, z, passage, 0.25, 2 * span, a2, 11712443);
          b.box(x, bottom + headroom, z, passage, wall, 2 * span + wall, a2, steel2);
          b.box(x, bottom + headroom - wall * 0.5, z, passage * 0.92, wall * 0.5, 0.18 * unit3, a2, light);
          for (const sign of [-1, 1]) {
            const wx = x - sign * span * Math.sin(a2), wz = z + sign * span * Math.cos(a2);
            b.box(wx, bottom, wz, passage, headroom, wall, a2, 12634826);
            b.box(wx, bottom + 1.3 * unit3, wz, passage, 0.18 * unit3, wall + 0.02, a2, roof);
          }
        }
      }
      prev = center;
      prevHalf = half;
    } else slab(left, right, back, front);
    if (t.exit) {
      const { steps, rise, width, run: run2 } = t.exit;
      for (let j = 0; j < steps; j++) {
        const h = rise * (1 - j / steps);
        block(0, back - run2 * (j + 0.5) / steps, y - rise - 0.2, width, h + 0.2, run2 / steps, 12239553);
        for (const sign of [-1, 1]) {
          const x = sign * (width / 2 - 0.06);
          if (j === 0 || j === steps - 1 || j % 4 === 0) block(x, back - run2 * (j + 0.5) / steps, y - rise + h, wall, guard, wall, steel2);
          block(x, back - run2 * (j + 0.5) / steps, y - rise + h + guard, wall, wall, run2 / steps + 0.03, steel2);
        }
      }
    }
    if (t.hall) building(b, { ...t, h: Math.max(t.h, 2.1 + 2.35 * unit3) }, y - 1.04, void 0, apron);
    else {
      block(0, front - 0.3, y, w, 0.03, 0.19, 16763721);
      const roofY = y + Math.max(3.8, 2.65 * unit3);
      block(0, apron / 2, roofY, w * 0.96, 0.24, d + apron, roof);
      const count = Math.max(2, Math.ceil(w / 8));
      for (let j = 0; j <= count; j++) {
        const x = w * 0.9 * (j / count - 0.5);
        block(x, back + 0.4, y, 0.24, roofY - y, 0.24, steel2);
        block(x, apron / 2, roofY - 0.27, 0.16, 0.27, d + apron - 0.25, steel2);
      }
      for (const sign of [-1, 1]) {
        block(0, apron / 2 + sign * (d + apron) * 0.49, roofY - 0.12, w * 0.96, 0.14, 0.12, steel2);
        block(0, apron / 2 + sign * (d + apron) * 0.37, roofY - 0.09, w * 0.9, 0.09, 0.13, light);
      }
    }
  }
}
function parkingLot(b, m2, o, lip) {
  const { w, d } = o;
  const unit3 = 1e3 / m2.settings.size;
  const cs = Math.cos(o.angle), sn = Math.sin(o.angle);
  const point2 = (u, v, lift) => {
    const { x, z } = parkingPoint(o, u, v);
    return [x, parkingHeight(m2, o, lip, u, v) + lift - 0.085, z];
  };
  const asphalt = 5857637, paint = 15985623;
  const strip = (u, v, width, depth, lift, col, base) => {
    const nx = Math.ceil(width / 1.8), nz = Math.ceil(depth / 1.8);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = u - width / 2 + i * width / nx, end = x + width / nx;
      const z = v - depth / 2 + j * depth / nz, last = z + depth / nz;
      b.quad(point2(x, z, lift), point2(x, last, lift), point2(end, last, lift), point2(end, z, lift), col);
      if (base === void 0) continue;
      const wall = (u0, v0, u1, v1) => b.quad(point2(u1, v1, base), point2(u0, v0, base), point2(u0, v0, lift), point2(u1, v1, lift), 10263441);
      if (i === 0) wall(x, last, x, z);
      if (i === nx - 1) wall(end, z, end, last);
      if (j === 0) wall(x, z, end, z);
      if (j === nz - 1) wall(end, last, x, last);
    }
  };
  strip(0, 0, w, d, 0.085, asphalt);
  for (const { left, right, edge: edge2, face, depth, count } of parkingStallRows(o, unit3)) {
    strip((left + right) / 2, edge2, right - left, 0.13 * unit3, 0.115, paint);
    for (let i = 0; i <= count; i++) {
      const x = lerp(left, right, i / count);
      strip(x, edge2 - face * depth / 2, 0.13 * unit3, depth, 0.115, paint);
    }
  }
  const curbWidth2 = Math.min(0.25 * unit3, w / 12, d / 12);
  const border = 12171436;
  const half = lip ? parkingMouthHalf(o, unit3) : 0;
  for (const side of [-1, 1]) {
    strip(side * (w - curbWidth2) / 2, 0, curbWidth2, d, 0.19, border, 0.02);
    const width = w / 2 - half - curbWidth2;
    strip(side * (half + width / 2), (d - curbWidth2) / 2, width, curbWidth2, 0.19, border, 0.02);
  }
  strip(0, -(d - curbWidth2) / 2, w - 2 * curbWidth2, curbWidth2, 0.19, border, 0.02);
  const [sx, sy, sz] = point2(-w * 0.44, d * 0.43, 0.08);
  b.box(sx, sy, sz, 0.23, 2.8, 0.23, o.angle, 5594208);
  b.box(sx, sy + 2.06, sz, 1.76, 1.59, 0.24, o.angle, 2255278);
  const mark = (u, y, W, H) => b.box(sx + cs * u - sn * 0.135, sy + y, sz + sn * u + cs * 0.135, W, H, 0.06, o.angle, paint);
  mark(-0.33, 2.32, 0.19, 1.08);
  mark(0.02, 3.22, 0.61, 0.18);
  mark(0.02, 2.75, 0.61, 0.17);
  mark(0.28, 2.75, 0.18, 0.64);
  if (!lip) return;
  parkingApron(b, m2, o, lip);
}
function parkingApron(b, m2, o, lip) {
  const rows = parkingRamp(m2, o, lip).map((row) => row.map(({ x, y, z }) => [x, y, z]));
  for (let i = 1; i < rows.length; i++) {
    const [a, c] = rows[i - 1], [e, f] = rows[i];
    b.quad(a, c, f, e, 11710371);
    for (const [p, q] of [[a, e], [c, f]]) {
      const base = ([x, y, z]) => [x, Math.min(y, height(m2, x, z) - 0.06), z];
      b.quad(p, q, base(q), base(p), 10262670);
    }
  }
}
function stopApron(b, m2, o, lip) {
  const c = Math.cos(o.angle), s = Math.sin(o.angle), n = Math.max(2, Math.ceil(o.w / 1.5));
  const row = (i) => {
    const u = o.w * (i / n - 0.5), x = o.x + c * u - s * o.d / 2, z = o.z + s * u + c * o.d / 2;
    const q = mouthPoint(lip, 0, -lip.side * u, 0);
    return [[x, lip.y, z], q];
  };
  const base = ([x, y, z]) => [x, Math.min(y - 0.1, height(m2, x, z) - 0.1), z];
  for (let i = 1; i <= n; i++) {
    const [a, c2] = row(i - 1), [d, e] = row(i);
    b.quad(a, c2, e, d, 13289661);
    if (i === 1) b.quad(a, c2, base(c2), base(a), 10065806);
    if (i === n) b.quad(d, e, base(e), base(d), 10065806);
  }
}
function building(b, t, y, entry2, apron = 0, unit3 = 1) {
  const { x, z, w, h, d, kind, angle: a, style: s } = t;
  const block = (u, l, v, W, H, D, col, roof = col) => b.box(
    x + Math.cos(a) * u - Math.sin(a) * v,
    y + l,
    z + Math.sin(a) * u + Math.cos(a) * v,
    W,
    H,
    D,
    a,
    col,
    roof
  );
  if (kind === "lamp" || kind === "bench" || kind === "signpost") {
    const sx = w / (kind === "bench" ? 3 : kind === "signpost" ? 2 : 1), sz = d, sy = h / (kind === "lamp" ? 7.2 : kind === "signpost" ? 3 : 1.24);
    const part = (x2, y2, z2, X, Y, Z, col) => block(x2 * sx, y2 * sy, z2 * sz, X * sx, Y * sy, Z * sz, col);
    if (kind === "lamp") {
      part(0, 0, 0, 0.24, 7, 0.24, 4214874);
      part(0, 7, 1, 0.28, 0.2, 2.2, 4214874);
      part(0, 6.77, 2, 0.8, 0.25, 1.3, 16768146);
    } else if (kind === "bench") {
      for (const u of [-1.05, 1.05]) part(u, 0, 0, 0.2, 0.54, 0.7, 3424843);
      for (let i = -1; i <= 1; i++) part(0, 0.53, i * 0.32, 3, 0.12, 0.28, 11434064);
      part(0, 0.76, -0.48, 3, 0.48, 0.12, 9790022);
    } else {
      part(0, 0, 0, 0.15, 3, 0.15, 6844538);
      part(0, 1.5, 0, 1, 0.45, 0.16, 15592679);
      part(0, 1.65, 0.1, 0.89, 0.4, 0.05, 2255496);
      part(0, 2.16, 0.14, 0.58, 0.07, 0.07, 16053224);
    }
    return;
  }
  if (kind === "rock") {
    for (let i = 0; i < 8; i++) {
      const v = (j, t2) => [
        x + Math.cos(a + j * Math.PI / 4) * w * t2,
        y + h * (t2 === 0.5 ? -0.22 : 0.59 + 0.15 * Math.sin(j * 3)),
        z + Math.sin(a + j * Math.PI / 4) * d * t2
      ];
      b.quad(v(i, 0.5), v(i, 0.34), v(i + 1, 0.34), v(i + 1, 0.5), 8225148);
      b.tri(v(i, 0.34), [x, y + h, z], v(i + 1, 0.34), 9672081);
    }
    return;
  }
  if (kind === "fuel" || kind === "konbini") {
    block(0, -3, 0, w, 3.54, d, 9673109, 6581879);
    const paint = 16183258, glass = 4547705, white = 15657694;
    for (const dir2 of [-1, 1]) block(dir2 * (w * 0.5 - 0.2), 0.54, 0, 0.4, 0.18, d, 13750984);
    block(0, 0.54, -d * 0.5 + 0.2, w, 0.18, 0.4, 13750984);
    const stalls = (cx, cz, width, depth, dir2, count = Math.max(1, Math.floor(width / 3.2))) => {
      for (let j = 0; j <= count; j++)
        block(cx - width / 2 + width * j / count, 0.55, cz, 0.15, 0.06, depth, paint);
      block(cx, 0.55, cz + dir2 * depth * 0.5, width, 0.06, 0.17, paint);
      for (let j = 0; j < count; j++)
        block(
          cx - width / 2 + width * (j + 0.5) / count,
          0.56,
          cz + dir2 * depth * 0.35,
          width / count * 0.56,
          0.21,
          0.33,
          16106324
        );
    };
    if (kind === "fuel") {
      block(0, 0.56, -d * 0.36, w * 0.54, h * 0.48, d * 0.21, white);
      block(0, h * 0.14, -d * 0.25, w * 0.46, h * 0.28, 0.23, glass);
      block(0, h * 0.48, -d * 0.36, w * 0.58, 0.5, d * 0.24, 14048312);
      for (const dir2 of [-1, 1]) {
        const u = dir2 * w * 0.235;
        block(u, 0.55, d * 0.1, 2.7, 0.3, d * 0.33, white);
        block(u, 0.8, d * 0.1, 0.85, h - 0.8, 0.85, 12371133);
        for (const row of [-1, 1]) {
          const v = d * (0.1 + row * 0.118);
          block(u, 0.85, v, 1.3, 1.9, 1, 14836279);
          block(u, 1.7, v, 1.4, 0.7, 1.05, 3425875);
        }
      }
      block(0, h - 0.8, d * 0.1, w * 0.78, 0.84, d * 0.5, 16117732);
      block(0, h - 0.57, d * 0.1, w * 0.795, 0.38, d * 0.512, 15558454);
      block(-w * 0.415, 0.54, d * 0.39, 1, h * 0.74, 0.8, 5464683);
      block(-w * 0.415, h * 0.57, d * 0.39, 3, h * 0.35, 0.96, 15623988);
      for (const f of [0.64, 0.73, 0.82]) block(-w * 0.415, h * f, d * 0.39, 2.15, 0.22, 1, white);
    } else {
      block(0, 0.54, -d * 0.2, w * 0.87, h - 0.65, d * 0.48, white);
      block(0, h * 0.17, d * 0.04, w * 0.78, h * 0.5, 0.34, glass);
      for (let i = -3; i <= 3; i++) block(i * w * 0.11, h * 0.16, d * 0.05, 0.23, h * 0.52, 0.28, white);
      block(0, 0.56, d * 0.055, w * 0.14, h * 0.61, 0.48, 9027270);
      block(0, h * 0.68, -d * 0.19, w * 0.93, h * 0.22, d * 0.58, white);
      for (const [i, tint] of [1284485, 16362049, 15292982].entries())
        block(0, h * (0.7 + 0.058 * i), d * 0.106, w * 0.93, h * 0.05, 0.26, tint);
      block(0, h - 0.14, -d * 0.2, w * 0.93, 0.25, d * 0.54, white);
      block(w * 0.22, h + 0.11, -d * 0.22, w * 0.18, 0.75, d * 0.13, 10924721);
      for (const row of shopRows(t, unit3)) stalls(row.center, row.v, row.width, row.depth, -1, row.count);
    }
    return;
  }
  if (kind === "station") {
    const steel2 = 3163734, trim2 = 1473413, glass = 6394525;
    const lip = d * 0.5 + apron;
    const canopy = d + apron - 0.5;
    block(0, 1.04, lip - 0.62, w, 0.025, 0.42, 16761409);
    block(0, 1.04, lip - 1.08, w, 0.02, 0.15, 16643813);
    const bays2 = Math.max(2, Math.round(w / 7));
    for (let i = 0; i <= bays2; i++) {
      const u = w * 0.85 * (i / bays2 - 0.5);
      if (Math.abs(u) > 1.65) block(u, 1.04, -d * 0.085, 0.32, h - 1.04, 0.32, steel2);
      block(u, h - 0.4, apron / 2, 0.24, 0.4, canopy - 0.3, steel2);
      block(u, h - 0.48, d * 0.2, 0.2, 0.08, d * 0.22, 16772533);
      if (i > 0 && i < bays2 && (u < -1.3 || u > 8.5)) block(u, 1.04, d * 0.2, 0.04, 0.016, d * 0.5, 10529448);
    }
    block(0, h, apron / 2, w * 0.96, 0.25, canopy, steel2, 8557980);
    for (const side of [-1, 1]) {
      block(0, h - 0.05, apron / 2 + side * canopy * 0.5, w * 0.96, 0.36, 0.15, trim2);
      block(0, h + 0.25, apron / 2 + side * canopy * 0.28, w * 0.92, 0.065, canopy * 0.25, 3691109);
      for (let j = 0; j < bays2; j++)
        block(w * 0.92 * (j / bays2 - 0.5), h + 0.315, apron / 2 + side * canopy * 0.28, 0.08, 0.04, canopy * 0.25, 11912907);
    }
    block(-w * 0.24, 1.04, -d * 0.19, w * 0.34, h - 1.12, d * 0.39, 14605263);
    for (let j = 0; j < 4; j++) {
      const u = w * (-0.36 + j * 0.08);
      block(u, 1.32, 0.08, w * 0.073, (h - 1.5) * 0.62, 0.16, glass);
      block(u, h - 0.94, 0.09, w * 0.075, 0.46, 0.18, steel2);
    }
    for (const x2 of [0.09, 0.32]) {
      block(w * x2, 1.04, -d * 0.18, w * 0.13, 0.5, 1.1, steel2);
      for (let j = 0; j < 3; j++) block(w * x2, 1.55, -d * 0.18 + j * 0.32, w * 0.15, 0.12, 0.27, 11630925);
      block(w * x2, 1.6, -d * 0.19, w * 0.15, 0.8, 0.15, 11630925);
    }
    for (const side of [-1, 1]) {
      const u = side * w * 0.32;
      block(u, h - 1.7, d * 0.22, w * 0.18, 1.12, 0.22, 1322566);
      for (const s2 of [-1, 1]) block(u + s2 * w * 0.055, h - 0.6, d * 0.22, 0.08, 0.6, 0.08, steel2);
      block(u, h - 1.34, d * 0.22 + 0.12, w * 0.13, 0.22, 0.05, 16762992);
    }
    return;
  }
  if (kind === "stop") {
    block(0, -1, apron / 2, w, 2, d + apron, 13289661);
    if (t.taxi) {
      for (const sign of [-1, 1]) {
        block(w * 0.36 * sign, 1, 0, 0.2, 3.2, 0.2, 2965322);
        block(w * 0.36 * sign, 3.5, 0, 2, 0.82, 0.16, 16763703);
        for (let i = 0; i < 4; i++) block(w * 0.36 * sign - 0.75 + i * 0.5, 3.54, 0.09, 0.25, 0.24, 0.05, 2699059);
      }
      block(0, 1.01, d * 0.41, w * 0.92, 0.035, 0.23, 16763703);
      return;
    }
    block(0, 1, -d * 0.38, w * 0.9, h * 0.75, 0.6, 6787988);
    for (const dir2 of [-1, 1]) block(w * 0.4 * dir2, 1, d * 0.33, 0.5, h * 0.75, 0.5, 4806759);
    block(0, h * 0.75 + 1, 0, w, 1, d, 14916687);
  } else if (kind === "plaza") {
    block(0, -3, 0, w, 3 + h, d, 13091247, 14933710);
    block(0, h, 0, w * 0.85, 0.12 * h, d * 0.85, 13091246);
    for (const dir2 of [-1, 1])
      for (const side of [-1, 1]) block(w * 0.34 * dir2, h, d * 0.34 * side, w * 0.14, 0.8 * h, 1.3 * h, 9598300);
  } else {
    const style = t.architecture ?? "modern";
    const [facade2, tile, trim2] = {
      modern: [14606297, 6714749, 6979719],
      alpine: [15260612, 7885899, 9594699],
      japan: [14342090, 4345433, 5521976],
      med: [15918542, 12414286, 5403253],
      brick: [11695970, 5527649, 14537924]
    }[style];
    const col = color(facade2).multiplyScalar(0.9 + s * 0.13);
    const floors = clamp(Math.round(h / 3.65), 1, 24);
    const floorH = (h - 0.2) / floors;
    const wood = style === "japan" || style === "alpine";
    const tower = kind === "tower";
    const fascia2 = wood ? 6901312 : style === "brick" ? 12429715 : 15328986;
    block(0, -4, 0, w + 0.3, 4.12, d + 0.3, 9868426, 12630702);
    block(0, 0.1, 0, w + 0.16, 0.16, d + 0.16, 8947582);
    block(0, 0.22, 0, w, Math.max(0.15, h - 0.22), d, col);
    if (t.windows !== false) {
      for (const [side, face] of ["front", "left", "back", "right"].entries()) {
        const rad = a + side * Math.PI / 2, cs = Math.cos(rad), sn = Math.sin(rad);
        const span = side % 2 ? d : w, depth = (side % 2 ? w : d) / 2;
        const local = (u, Y, v) => [
          x + cs * u - sn * (depth + v),
          y + Y,
          z + sn * u + cs * (depth + v)
        ];
        const trimBlock = (u, Y, v, W, H, D, c, top = c) => {
          const [X, l, Z] = local(u, Y, v);
          b.box(X, l, Z, W, H, D, rad, c, top);
        };
        const plane = (u, Y, v, W, H, lower, upper = lower) => {
          const l = local(u - W / 2, Y, v), r = local(u + W / 2, Y, v), tl = local(u - W / 2, Y + H, v), tr = local(u + W / 2, Y + H, v);
          b.tri(l, r, tr, lower, lower, upper);
          b.tri(l, tr, tl, lower, upper, upper);
        };
        const entrance = entry2?.face === face;
        const pos = (entry2?.offset ?? 0) * span / 200;
        const bays2 = clamp(Math.floor(span / (tower ? 3.7 : 4.7)), 2, 6);
        const pitch = (span - 0.75) / bays2;
        const framed = style === "modern" && s > 0.34;
        if (framed && span > 6) {
          const flank = side % 2 === 0 ? 1 : -1;
          trimBlock(flank * (span / 2 - 0.29), 0.8, 0.075, 0.52, h - 0.8, 0.22, fascia2);
        }
        for (let f = 0; f < floors; f++) {
          const base = 0.21 + floorH * f;
          const store = kind === "shop" && !f;
          const bottom = base + floorH * (store ? 0.092 : 0.246);
          const H = floorH * (store ? 0.62 : tower ? 0.65 : 0.54);
          for (let i = 0; i < bays2; i++) {
            const mid = (i - (bays2 - 1) / 2) * pitch;
            const W = pitch * (store ? 0.88 : tower ? 0.81 : wood ? 0.64 : 0.68);
            if (!f && entrance && Math.abs(mid - pos) < W / 2 + (store ? 1.28 : 1.03)) continue;
            const lit = (i * 41 + f * 7 + side + Math.floor(s * 101)) % 9 === 1;
            const glass = lit ? 12627342 : 3427418;
            const sky = lit ? 12627342 : (i + f) % 3 === 1 ? 7836833 : 9612466;
            plane(mid, bottom, 0.026, W, H, 1977654);
            plane(mid, bottom + 0.092, 0.044, W - 0.16, H - 0.19, glass, sky);
            plane(mid, bottom + 0.077, 0.061, 0.071, H - 0.132, 3950411);
            if (W > 2.25) plane(mid, bottom + H * 0.69, 0.07, W - 0.12, 0.056, 3293770);
            if (!tower) {
              const lip = bottom - 0.045, L = W / 2 + 0.088;
              b.quad(
                local(mid + L, lip, 0.02),
                local(mid - L, lip, 0.02),
                local(mid - L, lip, 0.27),
                local(mid + L, lip, 0.27),
                fascia2
              );
              plane(mid, lip - 0.085, 0.27, L * 2, 0.09, wood ? trim2 : 11315615);
            }
          }
          if (f && (wood || tower))
            trimBlock(0, base - 0.17, 0.13, span + 0.27, 0.19, 0.32, wood ? trim2 : 8688026);
          if (f && side % 2 === 0 && span >= 9 && (wood || style === "med" || framed && s > 0.53) && (!tower || f % 3 === 0)) {
            const length2 = wood ? span * 0.83 : pitch * 1.39;
            const u = wood ? 0 : (s > 0.7 ? 1 : -1) * (span / 2 - length2 / 2 - 0.7);
            trimBlock(u, base - 0.12, 0.66, length2, 0.16, 1.48, fascia2, 12827043);
            trimBlock(u, base + 0.09, 1.28, length2 - 0.16, 0.72, 0.072, wood ? 9005397 : 7836311);
            for (const sign of [-1, 1])
              trimBlock(u + sign * (length2 / 2 - 0.1), base + 0.04, 0.68, 0.085, 0.87, 1.25, fascia2);
            trimBlock(u, base + 0.91, 1.28, length2, 0.08, 0.105, trim2);
            for (let j = 1; j < 4; j++) plane(u + (j / 4 - 0.5) * length2, base, 1.331, 0.066, 0.94, trim2);
          }
        }
      }
    }
    const profile = roofProfile(t);
    if (profile) {
      const v = (u, l2, p) => [
        x + Math.cos(a) * u - Math.sin(a) * p,
        y + l2,
        z + Math.sin(a) * u + Math.cos(a) * p
      ];
      const { L, D, peak, inset } = profile;
      const l = v(-L + inset, peak, 0), r = v(L - inset, peak, 0);
      for (const sign of [-1, 1]) {
        const left = v(-L, h, sign * D), right = v(L, h, sign * D);
        if (sign > 0) b.quad(right, r, l, left, tile);
        else b.quad(left, l, r, right, tile);
        block(0, h - 0.19, sign * D, 2 * L, 0.19, 0.22, trim2);
        if (inset) b.tri(v(sign * L, h, D), sign > 0 ? r : l, v(sign * L, h, -D), tile);
        else b.tri(v(sign * w / 2, h, D), v(sign * w / 2, peak, 0), v(sign * w / 2, h, -D), col);
      }
      block(0, peak - 0.08, 0, (L - inset) * 2 + 0.14, 0.21, 0.32, trim2);
      if (s < 0.28) {
        block(w * 0.26, h, -d * 0.21, 0.98, peak - h + 0.52, 0.95, 12096380);
        block(w * 0.26, peak + 0.51, -d * 0.21, 1.2, 0.19, 1.16, 4081741);
      }
    } else {
      block(0, h - 0.26, 0, w + 0.48, 0.35, d + 0.48, fascia2, 8685701);
      for (const sign of [-1, 1]) {
        block(0, h + 0.08, sign * d / 2, w + 0.32, 0.42, 0.29, fascia2);
        block(sign * w / 2, h + 0.08, 0, 0.29, 0.42, d - 0.29, fascia2);
      }
      if (s > 0.47 && w > 5 && d > 5) {
        block(w * 0.13, h + 0.09, d * 0.18, w * 0.32, 1.92, d * 0.26, 14145745);
        block(w * 0.13, h + 2, d * 0.18, w * 0.32 + 0.36, 0.19, d * 0.26 + 0.36, trim2, 8819349);
        block(w * 0.13, h + 0.24, d * 0.31, 1, 1.58, 0.1, trim2);
      }
      if (s < 0.72 && w > 7 && d > 7) {
        for (const z2 of [-0.22, -0.06]) {
          block(-w * 0.18, h + 0.2, d * z2, w * 0.4, 0.26, d * 0.14, 3753300, 5533056);
          for (let j = -1; j <= 1; j++)
            block(w * (-0.18 + j * 0.1), h + 0.46, d * z2, 0.055, 0.045, d * 0.14, 11319740);
        }
      }
    }
  }
}
function pathRailings(b, r, track) {
  if (!r.railings || r.railings === "none" || track.length < 2) return;
  const metal = 4608603;
  for (const side of [-1, 1]) {
    if (r.railings !== "both" && r.railings !== (side < 0 ? "left" : "right")) continue;
    const u = side * (r.w / 2 - 0.09);
    const point2 = (p, h, offset) => {
      const v = shift(p, u + offset);
      return [v.x, v.y + h, v.z];
    };
    const length2 = track.at(-1).length;
    const posts = Math.max(1, Math.ceil(length2 / 2.2));
    for (let i = 0; i <= posts; i++) {
      const p = shift(atDistance(track, length2 * i / posts), u);
      b.box(p.x, p.y - 0.04, p.z, 0.087, 1.12, 0.087, p.angle, metal);
    }
    for (let i = 1; i < track.length; i++) {
      const a = track[i - 1], z = track[i];
      for (const h of [0.55, 1.08]) {
        const face = (p) => [point2(p, h, -0.04), point2(p, h, 0.04), point2(p, h - 0.08, 0.04), point2(p, h - 0.08, -0.04)];
        const start = face(a), end = face(z);
        for (let j = 0; j < 4; j++) {
          const k = (j + 1) % 4;
          b.quad(start[j], start[k], end[k], end[j], metal);
        }
      }
    }
  }
}
function cycleSurface(b, m2, r, track) {
  const w = r.w / 2;
  const base = (v) => [v[0], Math.min(v[1] - 0.12, Math.max(-0.25, height(m2, v[0], v[2]) - 0.18)), v[2]];
  const section = (p, offset) => {
    const { x, y, z } = pathEdge(p, offset);
    return [x, y, z];
  };
  const deck = (quad, dash) => {
    for (const indices of [[0, 1, 2], [2, 3, 0]]) {
      const face = indices.map((i) => ({ p: quad[i], u: i === 1 || i === 2 ? 1 : -1 }));
      const up = (face[1].p[2] - face[0].p[2]) * (face[2].p[0] - face[0].p[0]) - (face[1].p[0] - face[0].p[0]) * (face[2].p[2] - face[0].p[2]);
      if (Math.abs(up) < 1e-8) continue;
      if (up < 0) face.reverse();
      b.tri(face[0].p, face[1].p, face[2].p, 11489346);
      const mark = (lo, hi, color2) => {
        let poly = face;
        for (const [cut, direction] of [[lo, 1], [hi, -1]]) {
          const clipped = [];
          for (const [i, a] of poly.entries()) {
            const c = poly[(i + 1) % poly.length];
            const x = (a.u - cut) * direction, y = (c.u - cut) * direction;
            if (x >= 0) clipped.push(a);
            if (x * y < 0) {
              const t = x / (x - y);
              clipped.push({ u: cut, p: [lerp(a.p[0], c.p[0], t), lerp(a.p[1], c.p[1], t), lerp(a.p[2], c.p[2], t)] });
            }
          }
          poly = clipped;
        }
        const raised = ({ p }) => [p[0], p[1] + 0.035, p[2]];
        for (let i = 2; i < poly.length; i++) b.tri(raised(poly[0]), raised(poly[i - 1]), raised(poly[i]), color2);
      };
      mark(-0.92, -0.85, 16116695);
      mark(0.85, 0.92, 16116695);
      if (dash) {
        const half = Math.min(0.25, 0.075 / w);
        mark(-half, half, 16773071);
      }
    }
  };
  for (let i = 1; i < track.length; i++) {
    const a = track[i - 1], c = track[i];
    const leftA = section(a, -w), rightA = section(a, w);
    const leftC = section(c, -w), rightC = section(c, w);
    deck([leftA, rightA, rightC, leftC], i % 3 !== 0);
    b.quad(leftA, leftC, base(leftC), base(leftA), 8750976);
    b.quad(rightC, rightA, base(rightA), base(rightC), 8750976);
  }
  for (const [p, first] of [[track[0], true], [track.at(-1), false]]) {
    const lip = p.lip;
    if (!lip) {
      const left = section(p, first ? w : -w), right = section(p, first ? -w : w);
      b.quad(left, right, base(right), base(left), 8750976);
      continue;
    }
    const lane = lip.cap ? void 0 : bands(lip.road, lip.side).find((v) => v.kind === "bike");
    const curb = lip.width - (lip.cap ? lip.road.w * 0.5 : asphaltEdge(lip.road, lip.side));
    const depth = lane ? lip.width - lane.offset - 1.5 : curb + 0.35;
    const rows = [.../* @__PURE__ */ new Set([0, ...[0.2, curb - 0.7, curb, depth].map((d) => clamp(d, 0, depth))])].sort((a, c) => a - c);
    const pt = (d, u) => {
      const width = w * (p.widthFactor ?? 1) + Math.min(1, d * 0.33);
      if (!d) return section(p, (first ? -lip.side : lip.side) * u * w);
      if (!lip.cap) return mouthPoint(lip, d, u * width, 0.04);
      return [
        lip.x + Math.sin(lip.angle) * d + Math.cos(lip.angle) * u * width,
        lip.y - 0.18 * clamp((d - curb + 0.7) / 0.7) + 0.04,
        lip.z - Math.cos(lip.angle) * d + Math.sin(lip.angle) * u * width
      ];
    };
    for (let i = 1; i < rows.length; i++) {
      const a = rows[i - 1], c = rows[i];
      deck([pt(a, -1), pt(a, 1), pt(c, 1), pt(c, -1)], false);
    }
  }
}
function pathSurface(b, m2, r, track) {
  if (r.kind === "bike") return cycleSurface(b, m2, r, track);
  const w = r.w / 2;
  for (let i = 1; i < track.length; i++) {
    const a = track[i - 1], c = track[i];
    const edge2 = (t, u, y) => {
      const start = pathEdge(a, u), end = pathEdge(c, u);
      return [lerp(start.x, end.x, t), y + lerp(start.y - a.y, end.y - c.y, t), lerp(start.z, end.z, t)];
    };
    const count = c.steps || 1;
    for (let j = 0; j < count; j++) {
      const s = j / count, t = (j + 1) / count;
      const h0 = lerp(a.y, c.y, s), h1 = lerp(a.y, c.y, t);
      const y0 = c.steps ? Math.max(h0, h1) : h0, y1 = c.steps ? y0 : h1;
      const strip = (u, v, h, col) => b.quad(edge2(s, u, y0 + h), edge2(s, v, y0 + h), edge2(t, v, y1 + h), edge2(t, u, y1 + h), col);
      strip(-w, w, 0, r.trail ? r.trail === "dirt" ? 12227685 : 11770999 : c.steps ? 15063745 : 14272681);
      for (const dir2 of [-1, 1]) {
        const u = w * dir2;
        const foot = (v, y) => {
          const [x, top, z] = edge2(v, u, y);
          const bottom = Math.min(top - 0.12, Math.max(-0.25, height(m2, x, z) - 0.18));
          return y + bottom - top;
        };
        b.quad(edge2(s, u, y0), edge2(t, u, y1), edge2(t, u, foot(t, y1)), edge2(s, u, foot(s, y0)), 8750976);
      }
      if (r.trail === "dirt") for (const dir2 of [-1, 1]) strip(dir2 * w * 0.43, dir2 * w * 0.69, 0.012, 10057551);
      if (c.steps) {
        const u = h1 > h0 ? s : t;
        b.quad(edge2(u, -w, h0), edge2(u, w, h0), edge2(u, w, h1), edge2(u, -w, h1), 9010800);
        const end = lerp(u, h1 > h0 ? t : s, 0.16);
        b.quad(
          edge2(u, -w, y0 + 0.012),
          edge2(u, w, y0 + 0.012),
          edge2(end, w, y0 + 0.012),
          edge2(end, -w, y0 + 0.012),
          11905422
        );
      }
    }
  }
}
function mouthPoint(lip, depth, u, lift) {
  const c = Math.cos(lip.angle), s = Math.sin(lip.angle);
  const curb = lip.width - asphaltEdge(lip.road, lip.side);
  return [
    lip.x + s * depth * lip.side + c * u,
    lip.y + lip.slope * u - 0.18 * clamp((depth - curb + 0.7) / 0.7) + lift,
    lip.z - c * depth * lip.side + s * u
  ];
}
function driveway(b, lip, half) {
  const curb = lip.width - asphaltEdge(lip.road, lip.side);
  const mouth = (depth, u, lift) => mouthPoint(lip, depth, lip.side * u, lift);
  const strip = (a, c, from, to, color2, lift) => {
    b.quad(mouth(a, -from, lift), mouth(a, from, lift), mouth(c, to, lift), mouth(c, -to, lift), color2);
  };
  const foot = bands(lip.road, lip.side).find((row) => row.kind === "foot");
  if (foot) {
    strip(0, 3, half, half + 0.32, 11710371, 0.035);
    for (const dir2 of [-1, 1]) {
      const u = dir2 * half, v = dir2 * (half + 0.32);
      b.quad(mouth(0, u - 0.06, 0.045), mouth(0, u + 0.06, 0.045), mouth(3, v + 0.06, 0.045), mouth(3, v - 0.06, 0.045), 15131091);
    }
  }
  strip(curb - 0.7, curb, half + 0.32, half + 0.85, 9802892, 0.035);
  strip(curb, curb + 0.28, half + 0.85, half + 0.9, 7501428, 0.025);
}
function sidePaths(b, r, t, joints, tracks) {
  const crossings = crossingBands(r, joints);
  for (const side of [-1, 1]) {
    for (const { kind, offset } of bands(r, side)) {
      for (let i = 1; i < t.length; i++) {
        const a = t[i - 1], c = t[i];
        if (joints.some((j) => sideGap(tracks, j, r, a, c, side))) continue;
        const curb = (p) => crossingCurb(crossings, p.length);
        const flush = curb(a) === 0 && curb(c) === 0;
        const pt = (p, u, y) => [
          p.x - side * (offset + u) * Math.sin(p.angle),
          p.y + (y > 0 ? sidewalkLift(r, crossings, p.length, y) : y),
          p.z + side * (offset + u) * Math.cos(p.angle)
        ];
        const band = (l, h, v, k, col) => side > 0 ? b.quad(pt(a, l, h), pt(a, v, k), pt(c, v, k), pt(c, l, h), col) : b.quad(pt(a, v, k), pt(a, l, h), pt(c, l, h), pt(c, v, k), col);
        if (kind === "foot")
          b.paint(
            r,
            "walk",
            pt(a, side > 0 ? 0 : 3, 0.18),
            pt(a, side > 0 ? 3 : 0, 0.18),
            pt(c, side > 0 ? 3 : 0, 0.18),
            pt(c, side > 0 ? 0 : 3, 0.18),
            13223351,
            a.length / 3,
            c.length / 3
          );
        else band(0, 0.18, 3, 0.18, 10835271);
        if (flush) continue;
        if (kind === "foot" && !r.textures?.walk) {
          for (let d = Math.ceil(a.length / 2) * 2; d < c.length; d += 2) {
            const seam = (distance, edge2) => {
              const t2 = (distance - a.length) / (c.length - a.length);
              const start = pt(a, edge2, 0.186), end2 = pt(c, edge2, 0.186);
              return [lerp(start[0], end2[0], t2), lerp(start[1], end2[1], t2), lerp(start[2], end2[2], t2)];
            };
            const end = Math.min(d + 0.024, c.length);
            const l = side > 0 ? 0 : 2.82, r2 = 2.82 - l;
            b.quad(seam(d, l), seam(d, r2), seam(end, r2), seam(end, l), 11250078);
          }
          band(1.38, 0.187, 1.403, 0.187, 11250078);
        }
        if (offset === r.w * 0.5 + 0.7 + (hasParking(r, side) ? 6.5 : 0)) band(0, 0.18, 0, -0.52, 10722962);
        if (!carriesBridge(r, a, c)) band(3, 0.18, 3, -1.7, 9671050);
        band(2.82, 0.2, 3, 0.2, 16313299);
        if (kind === "bike" && i % 3) band(1.43, 0.22, 1.57, 0.22, 16772574);
      }
    }
  }
}
function inSection(r, d, length2) {
  const u = d * 100 / (length2 || 1), a = r.lightFrom ?? 0, b = r.lightTo ?? 100;
  return u >= Math.min(a, b) && u <= Math.max(a, b);
}
function lightPost(b, r, p, lights) {
  b.box(p.x, p.y - 0.22, p.z, 0.19, 7.22, 0.19, p.angle, 4740960);
  const head = shift(p, -1.23), tip = shift(p, -2.16);
  b.box(head.x, p.y + 6.85, head.z, 0.4, 0.19, 2.62, p.angle, 4543330);
  b.box(tip.x, p.y + 6.65, tip.z, 0.56, 0.2, 1.1, p.angle, 16768666);
  lights.push({ x: tip.x, y: p.y + 6.58, z: tip.z, angle: p.angle + Math.PI, id: r.id ?? "", layer: "road" });
}
function signal(b, p, dir2) {
  b.box(p.x, p.y - 0.22, p.z, 0.16, 3.8, 0.16, p.angle, 4475988);
  b.box(p.x, p.y + 2.42, p.z, 0.34, 1.23, 0.49, p.angle, 2501424);
  const x = p.x + dir2 * 0.187 * Math.cos(p.angle), z = p.z + dir2 * 0.187 * Math.sin(p.angle);
  for (const [i, tint] of [2118213, 7755043, 16728101].entries())
    b.box(x, p.y + 2.52 + i * 0.375, z, 0.07, 0.29, 0.29, p.angle, tint);
}
function roundEnds(m2, b, r, t, joints, switches, all, cycleCaps) {
  const rail = r.kind === "rail";
  if (dist(t[0], t.at(-1)) < 0.1) return;
  for (const dir2 of [-1, 1]) {
    const p = dir2 < 0 ? t[0] : t.at(-1);
    if ([...all].some(([bore, line]) => bore.kind === "tunnel" && (bore.interior ?? "road") === r.kind && [line[0], line.at(-1)].some((q) => dist(p, q) < 0.1))) continue;
    if (isBridge(r, p) || switches.some((s) => Math.abs(s.at - p.length) < 0.5) || joints.some((j) => j.links.some((l) => l.route === r && Math.abs(l.at - p.length) < j.radius))) continue;
    if (rail) for (let lane = 0; lane < railCount(r); lane++) {
      const end = railLane(r, p, lane);
      const scale = m2.settings.size / 1e3;
      const dims = railDimensions(r, scale);
      const unit3 = dims.carWidth / 3;
      const block = (d, u, y, w, h, depth, color2) => {
        const q = shift(end, u * unit3);
        b.box(q.x + dir2 * d * Math.cos(p.angle) / scale, p.y + y / scale, q.z + dir2 * d * Math.sin(p.angle) / scale, w / scale, h / scale, depth * unit3, p.angle, color2);
      };
      for (const side of [-1, 1]) {
        const u = side * dims.offset / unit3;
        block(0.68, u, 0, 1.9, 0.26, 0.4, 3488834);
        block(0.48, u, 0.25, 0.36, 1.22, 0.38, 3950160);
        block(0.18, u, 1.02, 0.37, 0.45, 0.5, 2106923);
      }
      block(0.48, 0, 1, 0.34, 0.62, 2.82, 12795958);
      for (const u of [-1.15, 0, 1.15]) block(0.48, u, 1, 0.36, 0.63, 0.36, 16116687);
    }
    const radius = r.w * 0.5, outer = (side) => edgeWidth(r, side) + 0.7;
    const firstLane = bands(r, -dir2).find((lane) => lane.kind === "bike");
    const lastLane = bands(r, dir2).find((lane) => lane.kind === "bike");
    const cycleRuns = cycleCaps.filter((cap) => cap.direction === dir2).flatMap(({ position }) => {
      const first = firstLane && (!lastLane || position <= 0.5);
      const lane = first ? firstLane : lastLane;
      return lane ? [{ from: first ? 0 : position, to: first ? position : 1, offset: lane.offset }] : [];
    });
    const runEdges = cycleRuns.flatMap((run) => [run.from, run.to]);
    const outset = (u) => lerp(outer(-dir2), outer(dir2), u);
    const vertex = (i, u, h) => {
      const a = p.angle + (i / roadCapSegments - 0.5) * Math.PI + (dir2 < 0 ? Math.PI : 0);
      const x = p.x + u * Math.cos(a), z = p.z + u * Math.sin(a);
      return [x, Number.isFinite(h) ? p.y + h : Math.min(p.y - 0.3, height(m2, x, z) - 0.1), z];
    };
    for (let i = 0; i < roadCapSegments; i++) {
      const start = i / roadCapSegments, end = (i + 1) / roadCapSegments;
      const left = outset(start), right = outset(end);
      const a = vertex(i, radius, 0), c = vertex(i + 1, radius, 0);
      const q = vertex(i, radius + 0.7, 0.18), u = vertex(i + 1, radius + 0.7, 0.18);
      const e = vertex(i, left, 0.18), f = vertex(i + 1, right, 0.18);
      b.tri([p.x, p.y, p.z], c, a, rail ? 8750469 : 5397344);
      b.quad(a, c, u, q, 12171436);
      if (left > radius + 0.701 || right > radius + 0.701) {
        const cuts2 = [.../* @__PURE__ */ new Set([start, ...runEdges.filter((edge2) => edge2 > start && edge2 < end), end])].sort((a2, b2) => a2 - b2);
        const point2 = (at, width) => {
          const mix = (at - start) / (end - start);
          const innerX = lerp(q[0], u[0], mix), innerZ = lerp(q[2], u[2], mix);
          const across = clamp((width - radius - 0.7) / (outset(at) - radius - 0.7 || 1));
          return [lerp(innerX, lerp(e[0], f[0], mix), across), p.y + 0.18, lerp(innerZ, lerp(e[2], f[2], mix), across)];
        };
        for (let j = 1; j < cuts2.length; j++) {
          const lo = cuts2[j - 1], hi = cuts2[j], mid = (lo + hi) / 2;
          const run = cycleRuns.find((run2) => mid >= run2.from && mid <= run2.to);
          const band = (inner, outer2, col) => {
            if (Math.min(outer2, outset(mid)) > Math.max(inner, radius + 0.7))
              b.quad(point2(lo, inner), point2(hi, inner), point2(hi, outer2), point2(lo, outer2), col);
          };
          if (run) {
            band(radius + 0.7, run.offset, 13223351);
            band(run.offset, run.offset + 3, 10835271);
            band(run.offset + 3, Infinity, 13223351);
          } else band(radius + 0.7, Infinity, 13223351);
        }
      }
      b.quad(e, f, vertex(i + 1, right, NaN), vertex(i, left, NaN), 9671050);
    }
  }
}
function roadway(lights, m2, b, r, t, joints, all, spans = [], switches = [], parkingMouths = [], cycleCaps = []) {
  const { w, kind } = r, rail = kind === "rail", pier = kind === "pier", tunnel = kind === "tunnel";
  const scale = m2.settings.size / 1e3;
  const local = joints.filter((j) => j.links.some((l) => l.route === r));
  const approaches = streetApproaches(m2, r, t, local);
  const zebras = approaches.filter((a) => a.zebra);
  const elbows = new Set(local.filter((j) => j.continuation && r.kind === "road" && streetRims(all, j).length === 2));
  const trackProfile = rail || tunnel && r.interior === "rail" ? railDimensions(r, scale) : void 0;
  const crossings = rail ? railCrossings(r, local) : [];
  const levelCrossings = local.flatMap((node) => {
    const link = node.kind === "crossing" && node.links.find((l) => l.route === r);
    return link ? [{ node, ...crossingSpan(node, link) }] : [];
  });
  const crossingRoads = rail ? levelCrossings.map((crossing) => ({
    ...crossing,
    strips: crossing.node.links.flatMap((link) => {
      const { route } = link;
      if (route.kind !== "road") return [];
      const road = all.get(route), range = crossingSpan(crossing.node, link);
      return road.flatMap((p, i) => i && p.length > range.from && road[i - 1].length < range.to ? [deckStrip(road[i - 1], p, asphaltEdge(route, -1) + 0.7, asphaltEdge(route, 1) + 0.7)] : []);
    })
  })) : [];
  const nearbyPiers = pier ? [] : [...all].filter(([route]) => route.kind === "pier");
  const bridgeGaps = /* @__PURE__ */ new Map();
  const openings = tunnel && r.openCuts ? daylightRuns(t.at(-1).length) : [];
  const portal = arch(w, 1.18), lining = arch(w), outer = arch(w, 0.54);
  let post = 0;
  for (let i = 1; i < t.length; i++) {
    const a = t[i - 1], c = t[i], bridge = carriesBridge(r, a, c);
    const middle = (a.length + c.length) * 0.5;
    const crossing = levelCrossings.some(({ from, to }) => middle > from && middle < to);
    const joint = local.find(
      (j) => j.kind !== "crossing" && Math.abs(j.links.find((l) => l.route === r).at - middle) < j.radius
    );
    if (joint && elbows.has(joint)) {
      if (bridge) bridgeGaps.set(i, 3);
      continue;
    }
    const v = (p, u, h) => [
      p.x - Math.sin(p.angle) * u,
      p.y + h,
      p.z + Math.cos(p.angle) * u
    ];
    const strip = (u, z, h, k, col) => u <= z ? b.quad(v(a, u, h), v(a, z, k), v(c, z, k), v(c, u, h), col) : b.quad(v(a, z, k), v(a, u, h), v(c, u, h), v(c, z, k), col);
    const pierSteps = pier && !r.harbor && Math.abs(c.y - a.y) > 0.24 * (c.length - a.length);
    if (pierSteps) {
      const n = Math.max(1, Math.ceil(Math.abs(c.y - a.y) / 0.18));
      const corner = (u, z, y) => {
        const q = atDistance(t, lerp(a.length, c.length, u));
        const x = shift(q, z);
        return [x.x, y, x.z];
      };
      for (let j = 0; j < n; j++) {
        const s = j / n, e = (j + 1) / n, y0 = lerp(a.y, c.y, s), y1 = lerp(a.y, c.y, e);
        const y = Math.max(y0, y1), f = y0 > y1 ? e : s;
        b.quad(corner(s, -w / 2, y), corner(s, w / 2, y), corner(e, w / 2, y), corner(e, -w / 2, y), 12293481);
        b.quad(corner(f, -w / 2, y0), corner(f, w / 2, y0), corner(f, w / 2, y1), corner(f, -w / 2, y1), 9595206);
      }
    } else if (rail || pier) {
      const bed = (p) => rail ? -0.018 * (1 - crossingCurb(crossings, p.length)) : 0;
      strip(-w / 2, w / 2, bed(a), bed(c), rail ? 8750469 : r.harbor === "breakwater" ? 7831173 : r.harbor === "quay" ? 12961209 : 12620901);
      if (crossing && rail) {
        const ballast = deckStrip(a, c, w / 2, w / 2);
        for (const { from, to, node, strips } of crossingRoads) {
          if (middle <= from || middle >= to) continue;
          for (const road of strips) {
            const overlap = clipDeck(ballast, road);
            const vertex = ({ x, z }) => [x, node.y + 0.016, z];
            for (let k = 1; k < overlap.length - 1; k++) {
              const p = overlap[0], q = overlap[k], s = overlap[k + 1];
              if (Math.abs((q.x - p.x) * (s.z - p.z) - (q.z - p.z) * (s.x - p.x)) > 1e-8)
                b.tri(vertex(p), vertex(s), vertex(q), 6647408);
            }
          }
        }
      }
    } else
      b.paint(
        r,
        "surface",
        v(a, -w / 2, 0),
        v(a, w / 2, 0),
        v(c, w / 2, 0),
        v(c, -w / 2, 0),
        5397344,
        a.length / w,
        c.length / w
      );
    for (const side of [-1, 1]) {
      const u = side * w / 2, edge2 = side * (edgeWidth(r, side) + 0.7);
      const gap = crossing || joint && sideGap(all, joint, r, a, c, side);
      const shoulder = side * asphaltEdge(r, side);
      if (crossing && !rail) strip(shoulder, shoulder + side * 0.7, 0, 8e-3, 5594465);
      if (!gap && !bridge || pier) strip(shoulder, shoulder, 0, pier ? -0.32 : -1.7, 9737617);
      if (!gap && !rail && !pier) strip(shoulder, shoulder + side * 0.7, 0, 0.18, 12171436);
      if ((!gap || crossing) && hasParking(r, side)) {
        strip(u, shoulder, 0, 0, 5857122);
      }
      if (bridge && gap) bridgeGaps.set(i, (bridgeGaps.get(i) ?? 0) | (side < 0 ? 1 : 2));
      if (r.base === "solid" || r.base === "slope") {
        const bottom = (p) => {
          const h = Math.max(0, p.y - p.ground);
          const [x, , z] = v(p, edge2 + (r.base === "slope" ? side * h * 1.25 : 0), 0);
          return [x, height(m2, x, z) - 0.35, z];
        };
        b.quad(
          v(a, edge2, 0.04),
          v(c, edge2, 0.04),
          bottom(c),
          bottom(a),
          r.base === "solid" ? 10065804 : 8825169
        );
      }
    }
    if (trackProfile) {
      const lines = railCount(r);
      const { head, offset, tieLength, tieSpacing, tieWidth } = trackProfile;
      const h0 = railHeadHeight(crossings, a.length, scale), h1 = railHeadHeight(crossings, c.length, scale);
      for (let j = 0; j < lines; j++) {
        if (!crossing) {
          for (let n = Math.ceil((a.length + tieSpacing / 2) / tieSpacing); (n - 0.5) * tieSpacing < c.length; n++) {
            const d = (n - 0.5) * tieSpacing;
            const s = railLane(r, atDistance(t, d - tieWidth * 0.5), j, switches);
            const e = railLane(r, atDistance(t, d + tieWidth * 0.5), j, switches);
            const l = tieLength / 2, h = (tunnel ? 0.018 : 0) + 0.034 / scale;
            b.quad(v(s, -l, h), v(s, l, h), v(e, l, h), v(e, -l, h), 6641998);
          }
        }
        const start = railLane(r, a, j, switches), end = railLane(r, c, j, switches);
        for (const dir2 of [-1, 1]) {
          const x = dir2 * offset, u = x - head / 2, k = x + head / 2;
          if (crossing) {
            b.quad(v(start, u - head, 0.023), v(start, k + head, 0.023), v(end, k + head, 0.023), v(end, u - head, 0.023), 2173746);
          }
          b.quad(v(start, u, h0), v(start, k, h0), v(end, k, h1), v(end, u, h1), tunnel || crossing ? 10924472 : 3753290);
          for (const d of [u, k])
            b.quad(v(start, d, h0), v(start, d, 0), v(end, d, 0), v(end, d, h1), 5002069);
        }
      }
    } else if (pier) {
      if (!pierSteps) b.box(a.x, a.y - 0.06, a.z, 0.15, 0.07, w * 0.94, a.angle, r.harbor === "breakwater" ? 7830657 : r.harbor === "quay" ? 11184540 : 10516818);
      if (r.harbor && i % 3 === 1) for (const dir2 of [-1, 1]) {
        const v2 = shift(a, w * 0.4 * dir2);
        b.box(v2.x, a.y + 0.15, v2.z, 0.38, 0.7, 0.38, a.angle, 2504510);
        b.box(v2.x, a.y + 0.85, v2.z, 0.56, 0.14, 0.56, a.angle, 16105819);
      }
    } else if (!joint && !crossing && !tunnel && r.line !== "off") {
      const { count, divider } = lanePlan(r);
      for (let n = 1; n < count; n++) {
        const ofs = w * (n / count - 0.5);
        const middle2 = n === divider, solid = middle2 && (r.line === "solid" || r.line === "double");
        const dash = 10 * Math.floor((a.length + 5) / 10);
        let from = solid ? a.length : Math.max(a.length, dash);
        let to = solid ? c.length : Math.min(c.length, dash + 5);
        for (const { d, dir: dir2 } of zebras) {
          if (to <= d - 1.6 || from >= d + 1.6) continue;
          if (dir2 > 0) from = d + 1.6;
          else to = d - 1.6;
        }
        if (to <= from) continue;
        const stripe = (d, x) => {
          const u = (d - a.length) / (c.length - a.length);
          const start = v(a, x, 0.022), end = v(c, x, 0.022);
          return [lerp(start[0], end[0], u), lerp(start[1], end[1], u), lerp(start[2], end[2], u)];
        };
        const half = middle2 && r.line !== "double" ? 0.18 : 0.12;
        for (const offset of middle2 && r.line === "double" ? [-0.28, 0.28] : [0]) {
          const x = ofs + offset;
          b.paint(
            r,
            "stripe",
            stripe(from, x - half),
            stripe(from, x + half),
            stripe(to, x + half),
            stripe(to, x - half),
            solid && r.region !== "gb" ? 15645280 : 16052696,
            from / 5,
            to / 5
          );
        }
      }
    }
    if (pier && (a.length >= post || i === t.length - 1 && a.length > post - (r.spacing ?? 24) * 0.6 / scale)) {
      post = a.length + (r.spacing ?? 13) / scale;
      for (const sign of [-1, 1]) {
        const [x, y, z] = v(a, sign * w * 0.33, 0);
        const floor = Math.min(y - 1, height(m2, x, z) - 1);
        if (y - floor > 0.35) b.box(x, floor, z, 0.34, y - floor - 0.16, 0.34, a.angle, 7689285);
      }
    }
    if (r.lamps && !joint && !crossing && Math.floor((a.length + 16) / 32) !== Math.floor((c.length + 16) / 32) && inSection(r, c.length, t.at(-1).length) && !parkingMouths.some((p) => p.side > 0 && Math.abs(c.length - p.at) < p.half + 1))
      lightPost(b, r, shift(c, edgeWidth(r, 1) + 0.26), lights);
    if (tunnel) {
      const foot = r.tunnelWays === "foot" || r.tunnelWays === "both";
      const bike = r.tunnelWays === "bike" || r.tunnelWays === "both";
      const left = -w * 0.5 + (foot ? 3.5 : 1), right = w * 0.5 - (bike ? 3.5 : 1), center = (left + right) * 0.5;
      const isOpen = openings.some(([lo, hi]) => (a.length + c.length) * 0.5 >= lo && (a.length + c.length) * 0.5 < hi);
      if (r.interior === "rail") {
        strip(left, right, 0.018, 0.018, 6777195);
      } else {
        if (Math.floor(a.length / 4) % 2 === 0) strip(center - 0.12, center + 0.12, 0.045, 0.045, 16773072);
        for (const u of [left + 0.28, right - 0.28]) strip(u - 0.09, u + 0.09, 0.045, 0.045, 16117211);
      }
      if (foot) {
        strip(-w * 0.5, left, 0.2, 0.2, 13289145);
        strip(left, left, 0, 0.2, 9999754);
      }
      if (bike) {
        strip(right, w * 0.5, 0.2, 0.2, 11888721);
        strip(right, right, 0, 0.2, 9597532);
        strip(right + 0.2, right + 0.3, 0.23, 0.23, 16772046);
      }
      const end = (p, u, h, along) => {
        const q = v(p, u, h);
        return [q[0] + Math.cos(p.angle) * along, q[1], q[2] + Math.sin(p.angle) * along];
      };
      for (let j = 1; j < lining.length; j++) {
        const [u, h] = lining[j - 1], [k, g] = lining[j];
        const [U, H] = outer[j - 1], [K, G] = outer[j];
        if (isOpen) continue;
        strip(u, k, h, g, j === 1 || j === lining.length - 1 ? 4870747 : 3160644);
        strip(U, K, H, G, 9016474);
        for (const [p, sign] of [
          [a, -1],
          [c, 1]
        ]) {
          if (sign < 0 ? i !== 1 : i !== t.length - 1) continue;
          const [l, y] = portal[j - 1], [r2, z] = portal[j];
          const d = sign * 1.35;
          b.quad(
            end(p, u, h, d),
            end(p, k, g, d),
            end(p, r2, z, d),
            end(p, l, y, d),
            j % 3 === 0 ? 13357518 : 11779518
          );
          b.quad(end(p, u, h, d), v(p, u, h), v(p, k, g), end(p, k, g, d), 5530475);
          b.quad(end(p, l, y, d), end(p, r2, z, d), v(p, r2, z), v(p, l, y), 9608863);
          b.quad(v(p, l, y), v(p, r2, z), v(p, K, G), v(p, U, H), 8622225);
        }
      }
      for (const side of [-1, 1]) {
        if (isOpen) {
          const e = side * w * 0.506;
          const high = (p) => {
            const q2 = v(p, e, 0);
            q2[1] = Math.max(p.y + 0.7, height(m2, q2[0], q2[2]) + 0.18);
            return q2;
          };
          b.quad(v(a, e, 0), v(c, e, 0), high(c), high(a), 9213085);
          continue;
        }
        const wall = side * w * 0.506;
        strip(wall, wall, 0, w * 0.155, 9016216);
        strip(wall, wall, w * 0.155, w * 0.17, 14988642);
        if (side < 0 ? !foot : !bike) {
          strip(side * (w * 0.5 - 0.92), side * w * 0.51, 0.17, 0.17, 10266282);
          strip(side * (w * 0.5 - 0.92), side * (w * 0.5 - 0.92), 0, 0.17, 6450806);
        }
        const arc = (angle) => [
          w * 0.503 * side * Math.cos(angle),
          w * (0.25 + 0.394 * Math.sin(angle))
        ];
        const [x, y] = arc(Math.PI / 4), [q, z] = arc(Math.PI / 3);
        strip(x, q, y, z, 2240055);
        if (i % 3 === 1) {
          strip(
            lerp(x, q, 0.32) - side * 0.02,
            lerp(x, q, 0.68) - side * 0.02,
            lerp(y, z, 0.32) - 0.04,
            lerp(y, z, 0.68) - 0.04,
            16773062
          );
        }
      }
    }
  }
  if ((kind === "road" || rail) && t.some((p) => isBridge(r, p)))
    bridgeStructure(
      b,
      r,
      t,
      scale,
      (x, z) => height(m2, x, z),
      spans,
      (i, side) => !((bridgeGaps.get(i) ?? 0) & (side < 0 ? 1 : 2)),
      (p, half) => nearbyPiers.some(([route, profile]) => profile.some((q) => q.y < p.y && dist(p, q) < half + route.w / 2 + 0.75))
    );
  if (r.base === "solid" || r.base === "slope") {
    for (const p of [t[0], t.at(-1)]) {
      const hi = [-1, 1].map((s) => shift(p, s * (edgeWidth(r, s) + 0.7)));
      const lo = [-1, 1].map(
        (s) => shift(p, s * (edgeWidth(r, s) + 0.7 + (r.base === "slope" ? (p.y - p.ground) * 1.25 : 0)))
      );
      b.quad(
        [hi[0].x, p.y, hi[0].z],
        [hi[1].x, p.y, hi[1].z],
        [lo[1].x, height(m2, lo[1].x, lo[1].z) - 0.35, lo[1].z],
        [lo[0].x, height(m2, lo[0].x, lo[0].z) - 0.35, lo[0].z],
        10000265
      );
    }
  }
  if (r.kind === "road" || rail) roundEnds(m2, b, r, t, local, switches, all, cycleCaps);
  for (const p of parkingBays(r, t, local, parkingMouths)) {
    const line = p.divider;
    b.box(line.x, line.y + 0.1, line.z, 5.6, 0.07, 0.19, line.angle, 16774349);
    b.box(
      p.x + 2.25 * Math.cos(p.angle),
      p.y + 0.13,
      p.z + 2.25 * Math.sin(p.angle),
      0.32,
      0.18,
      1.55,
      p.angle,
      16172642
    );
  }
  for (const { node, dir: dir2, d, zebra, arrows } of approaches) {
    const p = atDistance(t, d);
    if (node.links.some((l) => l.route.kind === "road" && l.route.signals && inSection(l.route, l.at, all.get(l.route).at(-1).length))) {
      const side = r.traffic === "left" ? dir2 : -dir2;
      signal(b, shift(p, side * (r.w / 2 + 1.23)), dir2);
    }
    const paint = (key, origin, u, width, len, angle) => {
      const center = atDistance(t, origin.length);
      const vertex = (l, v) => {
        const x = origin.x + l * Math.cos(angle) - v * Math.sin(angle);
        const z = origin.z + l * Math.sin(angle) + v * Math.cos(angle);
        const at = center.length + (x - center.x) * Math.cos(center.angle) + (z - center.z) * Math.sin(center.angle);
        return [x, atDistance(t, at).y + 0.022, z];
      };
      b.paint(
        r,
        key,
        vertex(-len / 2, u - width / 2),
        vertex(-len / 2, u + width / 2),
        vertex(len / 2, u + width / 2),
        vertex(len / 2, u - width / 2),
        15658718
      );
    };
    if (zebra) {
      if (r.textures?.crosswalk) paint("crosswalk", p, 0, w * 0.86, 2.4, p.angle);
      else {
        const n = Math.max(4, Math.round(w * 0.7));
        for (let k = 0; k < n; k++)
          paint("crosswalk", p, ((k + 0.5) / n - 0.5) * w * 0.88, w * 0.43 / n, 2.1, p.angle);
      }
    }
    if (arrows !== void 0 && (r.arrows || r.textures?.sign)) {
      const base = atDistance(t, arrows), angle = base.angle + (dir2 > 0 ? Math.PI : 0);
      const { forward, back, count } = lanePlan(r);
      for (let lane = 0; lane < (dir2 > 0 ? back : forward); lane++) {
        const x = shift(base, laneOffset2(r, -dir2, lane));
        if (r.textures?.sign) paint("sign", x, 0, Math.min(2.6, w / count * 0.85), 3.8, angle);
        else {
          paint("sign", x, 0, 0.32, 2.9, angle);
          for (const s of [-1, 1]) {
            const v = shift({ ...x, angle }, s * 0.39);
            paint(
              "sign",
              { ...v, x: v.x + Math.cos(angle), z: v.z + Math.sin(angle) },
              0,
              0.3,
              1.26,
              angle - s * 0.78
            );
          }
        }
      }
    }
  }
  for (const j of local) {
    if (j.links[0].route !== r) continue;
    if (j.kind === "crossing") {
      for (const road of j.links.filter((l) => l.route.kind === "road")) {
        for (const { post: { x, y, z, angle } } of levelCrossingApproaches(j, road, all.get(road.route))) {
          b.box(x, y - 1, z, 0.23, 4.6, 0.23, angle, 3686467);
          for (const slope of [-1, 1]) {
            const v = (u, h) => [
              x - u * Math.sin(angle),
              y + 3 + h + slope * u * 0.75,
              z + u * Math.cos(angle)
            ];
            b.quad(
              v(-0.76, -0.105),
              v(0.76, -0.105),
              v(0.76, 0.105),
              v(-0.76, 0.105),
              slope === 1 ? 16381676 : 14897985
            );
          }
        }
      }
    } else if (j.kind !== "switch" && j.kind !== "railcross") {
      const rims = streetRims(all, j);
      const center = [j.x, j.y + 0.018, j.z];
      const vertex = (p, y = 0) => [p.x, p.y + y, p.z];
      for (const { asphalt: points, curb } of rims) {
        for (let k = 1; k < points.length; k++) {
          const p = points[k - 1], q = points[k];
          if (j.continuation && rims.length === 2) {
            if (points === rims[0].asphalt) {
              const other = rims[1].asphalt, n = points.length - k;
              b.paint(r, "surface", vertex(p), vertex(other[n]), vertex(other[n - 1]), vertex(q), 5397344, (k - 1) / 8, k / 8);
            }
          } else b.tri(center, vertex(q, 0.012), vertex(p, 0.012), 5397344);
          b.quad(vertex(p), vertex(q), vertex(curb[k], 0.18), vertex(curb[k - 1], 0.18), 12171436);
        }
      }
    }
  }
}
var prototypes = /* @__PURE__ */ new Map();
function instanceForest(root, ownership, m2) {
  const groups = /* @__PURE__ */ new Map();
  for (const o of m2.objects)
    if (o.kind === "tree") {
      const k = o.palm ? 8 + Number(o.style > 0.5) : o.style < 0.79 ? Math.floor(o.style / 0.79 * 6) : o.style < 0.9 ? 6 : 7;
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(o);
    }
  for (const [key, items] of groups) {
    if (!prototypes.has(key)) {
      const b = new Batch("forest");
      tree(
        b,
        {
          kind: "tree",
          x: 0,
          z: 0,
          w: 10,
          d: 10,
          h: 20,
          angle: 0,
          palm: key >= 8,
          style: [0.045, 0.18, 0.3, 0.44, 0.56, 0.73, 0.85, 0.96, 0.14, 0.94][key]
        },
        0
      );
      prototypes.set(key, b.mesh());
    }
    const shape = prototypes.get(key);
    const mesh = new InstancedMesh(shape.geometry, shape.material, items.length);
    mesh.name = "forest";
    mesh.castShadow = mesh.receiveShadow = true;
    const matrix = new Matrix4(), size = new Vector3();
    items.forEach((o, i) => {
      matrix.makeRotationY(-o.angle).scale(size.set(o.w / 10, o.h / 20, o.w / 10));
      matrix.setPosition(o.x, height(m2, o.x, o.z), o.z);
      mesh.setMatrixAt(i, matrix);
    });
    root.add(mesh);
    ownership.set(
      mesh,
      items.map((entity, i) => ({ entity, end: i + 1 }))
    );
  }
}
function bakeForest(root) {
  const trees = root.children.filter(
    (mesh) => mesh instanceof InstancedMesh && mesh.name === "forest"
  );
  const count = trees.reduce((v, m2) => v + m2.geometry.getAttribute("position").count * m2.count, 0);
  if (!count) return;
  const pos = new Float32Array(count * 3), normal = new Float32Array(count * 3), rgb = new Float32Array(count * 3);
  let offset = 0;
  const transform = new Matrix4(), basis = new Matrix3(), point2 = new Vector3();
  for (const mesh of trees) {
    const g = mesh.geometry.attributes;
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, transform);
      basis.getNormalMatrix(transform);
      rgb.set(g.color.array, offset);
      for (let j = 0; j < g.position.count; j++) {
        point2.fromBufferAttribute(g.position, j).applyMatrix4(transform).toArray(pos, offset);
        point2.fromBufferAttribute(g.normal, j).applyNormalMatrix(basis).toArray(normal, offset);
      }
    }
    root.remove(mesh);
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(pos, 3));
  geo.setAttribute("normal", new BufferAttribute(normal, 3));
  geo.setAttribute("color", new BufferAttribute(rgb, 3));
  const forest = new Mesh(geo, trees[0].material);
  forest.name = "forest";
  root.add(forest);
}
function build(m2, bake = false) {
  faceLamps(m2);
  const lights = [];
  const root = new Group(), ownership = /* @__PURE__ */ new Map(), tracks = /* @__PURE__ */ new Map();
  const batches = Object.fromEntries(Object.keys(layers).map((k) => [k, new Batch(k)]));
  for (const r of m2.routes)
    if (r.kind !== "river" && r.kind !== "foot" && r.kind !== "bike") tracks.set(r, roadProfile(m2, r));
  const { junctions, clearances } = analyzeNetwork(tracks, m2.settings.size / 1e3);
  levelPlatforms(m2, tracks, junctions);
  const switches = railJoins(tracks, junctions);
  const seams = streetSeams(tracks, junctions);
  const turns = corners(tracks, seams);
  const paths = /* @__PURE__ */ new Map();
  const graded = gradedSurface(m2, tracks, paths);
  const cycleCaps = /* @__PURE__ */ new Map();
  for (const [route, track] of paths) if (route.kind === "bike" && track.length > 1) {
    for (const p of [track[0], track.at(-1)]) if (p.lip?.cap) {
      const { road, cap } = p.lip;
      const ends = cycleCaps.get(road);
      if (ends) ends.push(cap);
      else cycleCaps.set(road, [cap]);
    }
  }
  const stations = /* @__PURE__ */ new Map();
  for (const o of m2.objects) if (o.kind === "station") stations.set(o, stationLandings(m2, o, tracks));
  gradeStations(graded, stations);
  terrain(graded, batches.terrain, batches.water, m2, stations);
  const access = walkAccess(m2, tracks, seams, graded, paths);
  for (const r of m2.routes) {
    if (r.kind === "river") continue;
    if (r.kind === "foot" || r.kind === "bike") {
      const profile2 = paths.get(r);
      pathSurface(batches.paths, graded, r, profile2);
      pathRailings(batches.paths, r, profile2);
      if (r.lamps || r.signals) {
        const end = profile2.at(-1).length;
        for (let d = Math.min(12, end / 2); d < end; d += 25) if (r.lamps && inSection(r, d, end))
          lightPost(batches.paths, r, shift(atDistance(profile2, d), r.w * 0.5 + 0.35), lights);
        if (r.signals) {
          let last = -20;
          for (const p of profile2) {
            if (p.length - last < 14 || !inSection(r, p.length, end)) continue;
            if (junctions.some((j) => dist(j, p) < j.radius + 2) || m2.routes.some((q) => q.kind === "road" && Math.abs(roadDistance(q, p)) < 1.6)) {
              signal(batches.paths, shift(p, r.w * 0.5 + 0.35), 1);
              last = p.length;
            }
          }
        }
      }
      batches.paths.end(r);
      continue;
    }
    const b = batches[layerOf(r)], profile = tracks.get(r);
    if ((r.kind === "road" || r.kind === "rail") && (r.left || r.right)) {
      for (const corner of turns)
        if (corner.route === r) {
          for (let i = 1; i < corner.points.length; i++) {
            const xy = (k, u, rise = 0.18) => {
              const p = corner.inner[k], q = corner.outer[k];
              return [lerp(p.x, q.x, u), p.y + rise, lerp(p.z, q.z, u)];
            };
            const a = i - 1, b2 = i;
            const foot = (k) => {
              const q = xy(k, 1);
              q[1] = Math.min(corner.outer[k].y - 0.12, height(graded, q[0], q[2]) - 0.12);
              return q;
            };
            const band = (l, h, y, color2) => batches.paths.quad(xy(a, l, y), xy(b2, l, y), xy(b2, h, y), xy(a, h, y), color2);
            if (corner.crossing) {
              const approach = (k, side) => {
                const width = dist(corner.inner[k], corner.outer[k]);
                const ramp = Math.min(1, k, corner.points.length - 1 - k) * 0.75 / width;
                return xy(k, side ? 1 + ramp : -ramp, 0.015);
              };
              batches.paths.quad(approach(a, 0), approach(b2, 0), xy(b2, 0, 0.19), xy(a, 0, 0.19), 7499109);
              batches.paths.quad(xy(a, 1, 0.19), xy(b2, 1, 0.19), approach(b2, 1), approach(a, 1), 7499109);
              band(0, 1, 0.19, 10835271);
              if (i % 2) {
                band(0.07, 0.17, 0.21, 16772574);
                band(0.83, 0.93, 0.21, 16772574);
              }
              continue;
            }
            batches.paths.quad(xy(a, 1), xy(b2, 1), foot(b2), foot(a), 10065806);
            band(0, 1, 0.18, corner.kind === "bike" ? 10835271 : 13223351);
            if (corner.kind !== "verge") band(0.94, 1, 0.2, 16313299);
            if (corner.kind === "bike" && i % 3) band(1.43 / 3, 1.57 / 3, 0.22, 16772574);
          }
        }
      sidePaths(batches.paths, r, profile, seams, tracks);
      batches.paths.end(r);
    }
    roadway(lights, graded, b, r, profile, seams, tracks, clearances.get(r), switches.get(r), access.parkingMouths.get(r), cycleCaps.get(r));
    if (access.parkingMouths.has(r)) for (const [o, lip] of access.frontages) {
      if (lip.road === r && (o.kind === "parking" || o.kind === "konbini")) driveway(b, lip, parkingMouthHalf(o, 1e3 / m2.settings.size));
    }
    b.end(r);
  }
  for (const r of m2.shapes ?? []) if (r.shape === "grassland" || r.shape === "park" || r.shape === "court") {
    const batch = r.shape === "court" ? batches.paths : batches.forest;
    const random = rand(r.seed ?? 1), holes = cutouts(m2);
    forZone(graded, r, (p, i) => {
      if (graded.heights[i] < 0.5 || holes.some((h) => inside(p, h))) return;
      if (r.shape === "court") {
        if (!onMap(m2, p.x + STEP, p.z + STEP)) return;
        const corners2 = [[0, 0], [0, STEP], [STEP, STEP], [STEP, 0]].map(([x, z]) => ({ x: p.x + x, z: p.z + z }));
        if (!corners2.every((q) => inside(q, r))) return;
        const pt = (j) => {
          const q = corners2[j];
          return [q.x, height(graded, q.x, q.z) + 0.058, q.z];
        };
        batch.tri(pt(0), pt(1), pt(3), 12630700);
        batch.tri(pt(3), pt(1), pt(2), 12630700);
        return;
      }
      for (let n = 0; n < 6; n++) {
        const x = p.x + (random() - 0.5) * STEP, z = p.z + (random() - 0.5) * STEP;
        if (random() > (r.cover ?? 75) * 0.01 || !inside({ x, z }, r) || holes.some((h2) => inside({ x, z }, h2)) || !onMap(m2, x, z)) continue;
        const y = height(graded, x, z);
        if (y <= 0.2) continue;
        const h = 0.2 + random() * 0.42;
        batch.tri([x - 0.25, y - 0.06, z], [x + 0.25, y - 0.06, z], [x + 0.12, y + h, z], random() < 0.12 ? 16768417 : 7378760);
      }
    });
    batch.end(r);
  }
  const vegetation = m2.objects.some((o) => isPlot(o.kind)) ? planting(graded) : void 0;
  for (const o of m2.objects) {
    if (vegetation && isPlot(o.kind)) {
      const b2 = batches.forest;
      vegetation(o, (a, c, d, color2) => b2.tri(a, c, d, color2));
      b2.end(o);
      continue;
    }
    const frontage = access.frontages.get(o);
    if (o.kind === "stop" && (frontage ? frontage.y - height(graded, o.x, o.z) > 1.95 : (o.offset ?? 0) > 1.5)) {
      const base = batches.road;
      const top = frontage ? frontage.y - 1 : height(m2, o.x, o.z) + (o.offset ?? 0);
      const rows = Math.max(2, Math.ceil(o.w / 18));
      for (let j = 0; j < rows; j++)
        for (const side of [-1, 1]) {
          const u = (j / (rows - 1) - 0.5) * o.w * 0.8, v = side * o.d * 0.31;
          const x = o.x + u * Math.cos(o.angle) - v * Math.sin(o.angle), z = o.z + u * Math.sin(o.angle) + v * Math.cos(o.angle);
          const floor = Math.min(top - 0.1, height(m2, x, z) - 0.35);
          base.box(x, floor, z, 1.5, top - floor, 1.5, o.angle, 11120297);
        }
      base.box(o.x, top - 1.6, o.z, o.w, 1.6, o.d, o.angle, 12105904);
      base.end(o);
    }
    const b = batches[layerOf(o)], y = height(m2, o.x, o.z) + (o.offset ?? 0);
    if (o.kind === "tree") continue;
    if (o.kind === "parking") {
      parkingLot(b, graded, o, frontage);
      b.end(o);
      continue;
    }
    {
      const door = access.doors.get(o);
      const base = o.kind === "lamp" || facade(o) || o.kind === "bench" || o.kind === "signpost" ? height(graded, o.x, o.z) + (o.offset ?? 0) : y;
      if (o.kind === "lamp") lights.push({ x: o.x - Math.sin(o.angle) * 2 * o.d, y: base + o.h * 0.96, z: o.z + Math.cos(o.angle) * 2 * o.d, angle: o.angle, id: o.id ?? "", layer: "buildings" });
      if (o.kind === "station") {
        const ends = stations.get(o);
        if (door) {
          const shift2 = ends[0].floor - door.door.y;
          door.door.y = ends[0].floor;
          door.step.y += shift2 * (door.link ? 1 - 1 / Math.max(1, door.length) : 1);
          if (door.link && door.face === "back") delete ends[0].exit;
        }
        interchange(b, ends);
      } else if (o.kind === "stop" && frontage) {
        building(b, o, frontage.y - 1, door);
        stopApron(b, graded, o, frontage);
      } else if (o.kind === "konbini") {
        building(b, o, frontage ? parkingHeight(graded, o, frontage, 0, 0) - 0.54 : base, door, 0, 1e3 / m2.settings.size);
        if (frontage) parkingApron(b, graded, o, frontage);
      } else building(b, o, base, door);
      if (door && !frontage) entryMesh(graded, b, batches.paths, o, door);
      batches.paths.end(o);
    }
    b.end(o);
  }
  for (const b of Object.values(batches)) {
    for (const [id, part] of b.textures) {
      if (!part.pos.length) continue;
      const piece = part.mesh();
      piece.userData.paint = id;
      root.add(piece);
      ownership.set(piece, part.ranges);
    }
    if (!b.pos.length) continue;
    const mesh = b.mesh(b.name === "forest");
    if (mesh.name === "forest") mesh.userData.planting = true;
    root.add(mesh);
    ownership.set(mesh, b.ranges);
  }
  instanceForest(root, ownership, graded);
  if (bake) bakeForest(root);
  return { root, ownership, tracks, paths, junctions, access, graded, lights, stations };
}

// src/people.ts
var jobs = {
  resident: "Bewohner",
  staff: "Angestellte",
  vendor: "Verkauf",
  quest: "Questgeber",
  visitor: "Besuch"
};
var dwelling = (o) => isBuilding(o) && (o.role === "home" || o.role === "npc");
var destination = (o) => isBuilding(o) && o.role !== "decor";
var unit = 2;
var WalkMap = class {
  constructor(m2, tracks, junctions = [], access = walkAccess(m2, tracks, junctions)) {
    this.access = access;
    this.offset = boundsOf(m2).min;
    this.north = boundsOf(m2).north;
    const n = this.cols = 500 * boundsOf(m2).cols + 1;
    this.rows = 500 * boundsOf(m2).rows + 1;
    this.count = n * this.rows;
    this.steps = [1, -1, n, -n, n + 1, n - 1, -n + 1, -n - 1];
    this.floor = new Float32Array(this.count);
    this.cost = new Float32Array(this.count);
    this.stairs = new Uint8Array(this.count);
    this.components = new Int32Array(this.count);
    for (let i = 0; i < this.count; i++) {
      const y = this.floor[i] = height(m2, this.xCoord(i % this.cols), this.zCoord(Math.floor(i / this.cols)));
      this.cost[i] = 0;
    }
    const paint = (p, r, draw) => {
      const x0 = this.xCell(p.x - r), x1 = this.xCell(p.x + r), z0 = this.zCell(p.z - r), z1 = this.zCell(p.z + r);
      for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) draw(z * this.cols + x, this.xCoord(x), this.zCoord(z));
    };
    const steepCells = /* @__PURE__ */ new Set();
    for (const { a, b, width, stairs, crossing, route } of access.spans) {
      const dx = b.x - a.x, dz = b.z - a.z, len = Math.hypot(dx, dz);
      if (!len) continue;
      const radius = Math.max(1.7, width * 0.5);
      const tooSteep = route.kind === "foot" && route.stairs !== "manual" && Math.abs(b.y - a.y) > len * 0.17 / 0.25;
      paint(a, len + radius, (i, x, z) => {
        const fraction2 = ((x - a.x) * dx + (z - a.z) * dz) / (len * len);
        const u = clamp(fraction2);
        if (Math.hypot(x - a.x - u * dx, z - a.z - u * dz) > radius) return;
        if (fraction2 !== u && steepCells.has(i)) return;
        if (tooSteep) {
          if (fraction2 === u) {
            steepCells.add(i);
            this.cost[i] = 0;
          }
          return;
        }
        const y = lerp(a.y, b.y, u);
        if (this.cost[i] && (fraction2 < 0 || fraction2 > 1 || this.floor[i] > y + 0.6)) return;
        this.stairs[i] = stairs ? 1 : 0;
        this.floor[i] = y;
        this.cost[i] = crossing ? 1.15 : 1;
      });
    }
    for (const o of m2.objects) {
      this.items.set(o.id, o);
      if (!isBuilding(o) || ["plaza", "parking", "stop"].includes(o.kind)) continue;
      paint(o, Math.hypot(o.w, o.d) * 0.5 + 2, (i, x, z) => {
        if (footprint(o, { x, z }, 0.9)) this.cost[i] = 0;
      });
    }
  }
  access;
  north;
  rows;
  zCell = (z) => clamp(Math.round((z - this.north) / unit), 0, this.rows - 1);
  zCoord = (i) => i * unit + this.north;
  cols;
  count;
  offset;
  steps;
  xCell = (x) => clamp(Math.round((x - this.offset) / unit), 0, this.cols - 1);
  xCoord = (i) => i * unit + this.offset;
  floor;
  cost;
  items = /* @__PURE__ */ new Map();
  trips = /* @__PURE__ */ new Map();
  stairs;
  point(i) {
    return { x: this.xCoord(i % this.cols), z: this.zCoord(Math.floor(i / this.cols)), y: this.floor[i] };
  }
  entrance(o) {
    const q = this.access.doors.get(o)?.link;
    if (!q) return -1;
    const { x, z } = q;
    let id = -1, best = 2.4;
    for (let j = this.zCell(z - 3); j <= this.zCell(z + 3); j++)
      for (let k = this.xCell(x - 3); k <= this.xCell(x + 3); k++) {
        const i = j * this.cols + k;
        const d = Math.hypot(this.xCoord(k) - x, this.zCoord(j) - z);
        if (this.cost[i] && d < best && Math.abs(q.y - this.floor[i]) < 1.8) {
          best = d;
          id = i;
        }
      }
    return id;
  }
  components;
  componentCount = 0;
  labels = /* @__PURE__ */ new Map();
  component(o) {
    if (this.labels.has(o)) return this.labels.get(o);
    const start = this.entrance(o);
    if (start >= 0 && !this.components[start]) {
      const group = ++this.componentCount, stack = [start];
      this.components[start] = group;
      while (stack.length) {
        const i = stack.pop();
        for (const s of this.steps) {
          const j = i + s;
          if (!this.components[j] && this.stepDistance(i, j)) {
            this.components[j] = group;
            stack.push(j);
          }
        }
      }
    }
    const label = start < 0 ? 0 : this.components[start];
    this.labels.set(o, label);
    return label;
  }
  connected(a, b) {
    return !!this.component(a) && this.component(a) === this.component(b);
  }
  stepDistance(i, j) {
    if (!this.cost[j] || Math.abs(i % this.cols - j % this.cols) > 1) return 0;
    const diagonal = Math.abs(i - j) !== this.cols && Math.abs(i - j) !== 1;
    if (diagonal && (!this.cost[i - i % this.cols + j % this.cols] || !this.cost[j - j % this.cols + i % this.cols]))
      return 0;
    const d = diagonal ? Math.SQRT2 : 1, dy = Math.abs(this.floor[i] - this.floor[j]);
    return dy > (this.stairs[i] && this.stairs[j] ? 2.3 : 1.55) * d ? 0 : d;
  }
  trip(n) {
    const key = n.home + "/" + n.goal;
    const saved = this.trips.get(key);
    if (saved) return saved;
    const home = this.items.get(n.home), goal = this.items.get(n.goal);
    const a = home && dwelling(home) ? this.entrance(home) : -1;
    const b = goal && destination(goal) ? this.entrance(goal) : -1;
    const start = home && this.access.doors.get(home), end = goal && this.access.doors.get(goal);
    const path = a >= 0 && b >= 0 && home !== goal ? this.route(a, b) : [];
    if (path.length && start?.link && end?.link) {
      path.unshift(start.step, ...start.approach ?? [], start.link);
      path.push(end.link, ...(end.approach ?? []).slice().reverse(), end.step);
      for (let j = path.length - 1; j > 0; j--)
        if (dist(path[j], path[j - 1]) < 1e-3 && Math.abs(path[j].y - path[j - 1].y) < 1e-3)
          path.splice(j, 1);
    }
    let length2 = 0;
    for (let i = 1; i < path.length; i++)
      length2 += Math.hypot(dist(path[i], path[i - 1]), path[i].y - path[i - 1].y);
    const result = {
      home: a >= 0 ? start?.step : void 0,
      goal: b >= 0 ? end?.step : void 0,
      path,
      length: length2,
      issue: !home ? "Zuhause zuweisen" : a < 0 ? "Gehweg am Haus fehlt" : !goal ? "Ziel zuweisen" : b < 0 ? "Gehweg am Ziel fehlt" : home === goal ? "Anderes Ziel w\xE4hlen" : path.length ? "" : "Gehwege getrennt"
    };
    if (this.trips.size >= 256) this.trips.clear();
    this.trips.set(key, result);
    return result;
  }
  route(a, b) {
    const g = new Float32Array(this.count).fill(Infinity), prev = new Int32Array(this.count), closed = new Uint8Array(this.count);
    const heap = [];
    const push = (id, priority) => {
      let k = heap.length;
      while (k) {
        const parent = k - 1 >> 1;
        if (heap[parent][1] <= priority) break;
        heap[k] = heap[parent];
        k = parent;
      }
      heap[k] = [id, priority];
    };
    const pop = () => {
      const [id] = heap[0], last = heap.pop();
      if (heap.length) {
        let k = 0;
        while (k * 2 + 1 < heap.length) {
          let c = k * 2 + 1;
          if (c + 1 < heap.length && heap[c + 1][1] < heap[c][1]) c++;
          if (heap[c][1] >= last[1]) break;
          heap[k] = heap[c];
          k = c;
        }
        heap[k] = last;
      }
      return id;
    };
    g[a] = 0;
    push(a, 0);
    while (heap.length) {
      const i = pop();
      if (closed[i]) continue;
      closed[i] = 1;
      if (i === b) {
        const path = [this.point(b)];
        for (let j = b; j !== a; ) {
          j = prev[j];
          path.push(this.point(j));
        }
        return path.reverse();
      }
      for (const s of this.steps) {
        const j = i + s;
        const d = this.stepDistance(i, j);
        if (!d || closed[j]) continue;
        const dy = Math.abs(this.floor[i] - this.floor[j]);
        const cost = g[i] + d * (this.cost[i] + this.cost[j]) * 0.5 + dy * 0.6;
        if (cost >= g[j]) continue;
        prev[j] = i;
        g[j] = cost;
        push(j, cost + Math.hypot(j % this.cols - b % this.cols, Math.floor(j / this.cols) - Math.floor(b / this.cols)));
      }
    }
    return [];
  }
};

// src/unreal.ts
init_three_module();
function pack(mesh, cm, start = 0, end = mesh.geometry.getAttribute("position").count, transform) {
  const pos = mesh.geometry.getAttribute("position"), col = mesh.userData.original ?? mesh.geometry.getAttribute("color");
  const bytes = new Uint8Array((end - start) * 16), data = new DataView(bytes.buffer), point2 = new Vector3();
  for (let i = start; i < end; i++) {
    const k = (i - start) * 16;
    point2.set(pos.getX(i), pos.getY(i), pos.getZ(i));
    if (transform) point2.applyMatrix4(transform);
    data.setFloat32(k, point2.x * cm, true);
    data.setFloat32(k + 4, point2.z * cm, true);
    data.setFloat32(k + 8, point2.y * cm, true);
    bytes[k + 12] = Math.round(col.getX(i) * 255);
    bytes[k + 13] = Math.round(col.getY(i) * 255);
    bytes[k + 14] = Math.round(col.getZ(i) * 255);
    bytes[k + 15] = 255;
  }
  let binary = "";
  for (let i = 0; i < bytes.length; i += 16384)
    binary += String.fromCharCode(...bytes.subarray(i, i + 16384));
  const tex = mesh.geometry.getAttribute("uv");
  const UVs = tex ? Array.from({ length: end - start }, (_, i) => ({ X: tex.getX(start + i), Y: tex.getY(start + i) })) : void 0;
  return { Layer: mesh.name, Buffer: btoa(binary), MaterialKey: mesh.userData.paint ?? mesh.name, UVs };
}
function unrealScene(m2, world2) {
  const cm = m2.settings.size / 10;
  const xyz = (x, z, y) => ({ X: x * cm, Y: z * cm, Z: y * cm });
  const sockets = [];
  const indices = new Map(m2.routes.map((r, i) => [r, i]));
  const socket = (Slot, x, z, y, angle, SocketName, OwnerIndex, dims = [0, 0, 0], links = [], style = 0) => {
    const Seed = (Math.imul(Math.round(x * 1e3), 2654435761) ^ Math.imul(Math.round(z * 1e3), 1597334677) ^ Math.round(style * 99991) ^ m2.settings.seed) >>> 1;
    const owner = OwnerIndex >= 0 ? SocketName === "Base" || SocketName === "Entrance" || SocketName === "Doorstep" || SocketName === "WalkConnection" || SocketName === "Roof" ? m2.objects[OwnerIndex] : m2.routes[OwnerIndex] : void 0;
    const item = owner && "x" in owner ? owner : void 0;
    return {
      ObjectId: owner?.id ?? "",
      Label: item?.label ?? "",
      Usage: item?.role ?? "",
      Architecture: item?.architecture ?? "",
      Roof: item?.roof ?? "auto",
      Slot,
      SocketName,
      OwnerIndex,
      Seed,
      Position: xyz(x, z, y),
      Yaw: angle * 180 / Math.PI,
      Size: xyz(dims[0], dims[1], dims[2]),
      Links: links
    };
  };
  for (const [i, o] of m2.objects.entries()) {
    if (isPlot(o.kind)) continue;
    const y = height(["tree", "lamp", "bench", "signpost", "parking", "house", "shop", "tower"].includes(o.kind) ? world2.graded : m2, o.x, o.z) + (o.offset ?? 0);
    sockets.push(socket(o.palm ? "palm" : o.kind, o.x, o.z, y, o.angle, "Base", i, [o.w, o.d, o.h], [], o.style));
    const entry2 = world2.access.doors.get(o);
    if (!entry2) continue;
    const { door, step, link, angle } = entry2;
    sockets.push(socket("doorstep", step.x, step.z, step.y, angle, "Doorstep", i));
    if (link)
      sockets.push(
        socket(
          "walkConnection",
          link.x,
          link.z,
          link.y,
          angle,
          "WalkConnection",
          i,
          [],
          [indices.get(entry2.route)]
        )
      );
    sockets.push(socket("entrance", door.x, door.z, door.y, angle, "Entrance", i));
    sockets.push(socket("roof", o.x, o.z, y + o.h, o.angle, "Roof", i));
  }
  for (const j of world2.junctions) {
    sockets.push({
      ...socket(
        j.kind,
        j.x,
        j.z,
        j.y,
        j.angle,
        "Junction",
        -1,
        [0, 0, 0],
        j.links.map((l) => indices.get(l.route))
      ),
      Distances: j.links.map((l) => l.at * cm)
    });
  }
  const Routes = m2.routes.map((r, i) => {
    const t = r.kind === "river" ? r.points.map((p, j) => {
      const a = r.points[Math.max(j - 1, 0)], b = r.points[Math.min(j + 1, r.points.length - 1)];
      return {
        x: p.x,
        z: p.z,
        y: 0,
        ground: height(m2, p.x, p.z),
        angle: Math.atan2(b.z - a.z, b.x - a.x),
        length: 0
      };
    }) : world2.tracks.get(r) ?? world2.paths.get(r) ?? pathProfile(m2, r).profile;
    for (const name of ["Start", "End"]) {
      const v = name === "Start" ? t[0] : t.at(-1);
      sockets.push(
        socket(r.kind + "End", v.x, v.z, v.y, v.angle + (name === "Start" ? Math.PI : 0), name, i)
      );
    }
    if (r.kind === "road" || r.kind === "rail") {
      for (const bay of parkingBays(r, t, world2.junctions, world2.access.parkingMouths.get(r)))
        sockets.push(socket("parkingBay", bay.x, bay.z, bay.y + 0.18, bay.angle, "Parking", i));
      const gap = (r.kind === "road" ? 2800 : 4200) / cm;
      if (r.kind === "rail") for (let d = gap / 2; d < t.at(-1).length; d += gap) {
        if (world2.junctions.some(
          (j) => j.links.some((l) => l.route === r && Math.abs(l.at - d) < j.radius + 3)
        ))
          continue;
        const v = shift(atDistance(t, d), edgeWidth(r, 1) + 0.45);
        sockets.push(
          socket("catenary", v.x, v.z, v.y + 0.2, v.angle, "Side", i)
        );
      }
    }
    if (r.lamps && r.id) for (const f of world2.lights) {
      if (f.id !== r.id) continue;
      const angle = f.angle - Math.PI;
      sockets.push(socket("streetlight", f.x - 2.16 * Math.sin(angle), f.z + 2.16 * Math.cos(angle), f.y - 6.58, angle, "Side", i));
    }
    return {
      RouteId: r.id ?? "",
      ...r.yard ? { StationOwner: r.yard } : {},
      ...r.accessFor ? { AccessFor: r.accessFor } : {},
      ...r.harbor ? { HarborPart: r.harbor, DeckHeightCm: (r.deck ?? 0) * cm } : {},
      Region: r.region ?? m2.settings.country ?? "de",
      Traffic: r.traffic ?? "right",
      Limit: r.limit ?? (r.kind === "rail" ? 80 : 50),
      ...r.kind === "rail" ? {
        TrainCars: r.cars ?? 3,
        Stations: platforms(m2, r).map(({ o, f, lane }) => ({
          ObjectId: o.id,
          Label: o.label ?? "",
          Track: lane + 1,
          DistanceCm: f * t.at(-1).length * cm,
          DwellSeconds: o.dwell ?? 8
        }))
      } : {},
      Marking: r.line ?? "dash",
      Crosswalk: r.crosswalk !== false,
      Arrows: r.arrows !== false,
      Lamps: !!r.lamps,
      Signals: !!r.signals,
      FixtureRange: [r.lightFrom ?? 0, r.lightTo ?? 100],
      ...r.trail ? { Trail: r.trail, TrailSeed: r.seed } : {},
      ...r.kind === "tunnel" ? { Interior: r.interior ?? "road", BoreTracks: r.interior === "rail" ? railCount(r) : 0, Ways: r.tunnelWays ?? "none", OpenSections: !!r.openCuts } : {},
      Kind: r.kind,
      Width: r.w * cm,
      PointWidths: r.kind === "river" ? r.points.map((p) => (p.width ?? r.w) * cm) : [],
      Depth: (r.depth ?? 0) * cm,
      Shore: r.shore ?? "natural",
      BeachWidth: (r.beach ?? 12) * cm,
      BankWidth: (r.bank ?? 0) * cm,
      ForwardLines: r.kind === "road" ? lanePlan(r).forward : 0,
      Lines: r.kind === "rail" ? r.tracks ?? 1 : r.kind === "road" ? r.lanes ?? 2 : 1,
      Support: r.base ?? "auto",
      Branch: !!r.branch,
      Left: r.left ?? "none",
      Right: r.right ?? "none",
      Parking: r.parking ?? "none",
      ParkingAngle: r.parkAngle ?? 45,
      Points: t.map((p) => xyz(p.x, p.z, p.y))
    };
  });
  const graph = m2.people?.length ? new WalkMap(m2, world2.tracks, world2.junctions, world2.access) : void 0;
  const toUE = (p) => xyz(p.x, p.z, p.y);
  const Characters = (m2.people ?? []).map((n) => {
    const t = graph.trip(n);
    return {
      CharacterId: n.id,
      Label: n.name,
      Role: n.role,
      Avatar: n.avatar,
      HomeId: n.home,
      GoalId: n.goal,
      HeightCm: n.cm,
      SpeedCm: n.speed,
      StartHour: n.start,
      EndHour: n.end,
      Enabled: n.enabled,
      HasSpawn: !!t.home,
      HasGoal: !!t.goal && !!t.path.length,
      Spawn: t.home ? toUE(t.home) : void 0,
      Destination: t.goal ? toUE(t.goal) : void 0,
      PreviewPath: t.path.map(toUE)
    };
  });
  const Surfaces = world2.root.children.filter((o) => o.userData.planting || !["buildings", "forest"].includes(o.name)).map((o) => pack(o, cm));
  const stations = [];
  const buildings = [];
  for (const mesh of world2.root.children) {
    if (mesh.name !== "buildings") continue;
    let start = 0;
    for (const { end, entity } of world2.ownership.get(mesh) ?? []) {
      const { id, kind } = entity;
      if (id && end > start) {
        if (["station", "parking", "bench", "lamp", "signpost", "stop"].includes(kind))
          stations.push({ ...pack(mesh, cm, start * 3, end * 3), Layer: kind, MaterialKey: kind, OwnerId: id });
        else if (["house", "shop", "tower", "konbini", "fuel", "plaza"].includes(kind))
          buildings.push({ mesh, start, end, id, kind });
      }
      start = end;
    }
  }
  const fixedTriangles = [...Surfaces, ...stations].reduce((n, s) => n + s.Buffer.length / 64, 0);
  if (fixedTriangles > 1e6)
    throw new Error("Das Unreal-Paket \xFCberschreitet eine Million Dreiecke. Bitte die Karte in kleinere Bereiche aufteilen.");
  let budget = 965e3 - fixedTriangles;
  for (const { mesh, start, end, id, kind } of buildings) {
    if (end - start > budget) continue;
    budget -= end - start;
    stations.push({ ...pack(mesh, cm, start * 3, end * 3), Layer: kind, MaterialKey: kind, OwnerId: id });
  }
  const matrix = new Matrix4();
  for (const child of world2.root.children) {
    const mesh = child;
    if (child.name !== "forest" || !mesh.isInstancedMesh) continue;
    const owners = world2.ownership.get(mesh);
    const count = mesh.geometry.getAttribute("position").count;
    if (!owners || count / 3 > budget) continue;
    for (const { entity, end } of owners) {
      if (entity.kind !== "tree" || !entity.palm || !entity.id) continue;
      if (count / 3 > budget) break;
      mesh.getMatrixAt(end - 1, matrix);
      stations.push({ ...pack(mesh, cm, 0, count, matrix), Layer: "palm", MaterialKey: "forest", OwnerId: entity.id });
      budget -= count / 3;
    }
  }
  return {
    Format: "levelbox-ue-1",
    MapName: m2.name,
    Hour: m2.hour ?? 14,
    Tiles: { ...boundsOf(m2), left: m2.tiles?.left ?? 0, right: m2.tiles?.right ?? 0, top: m2.tiles?.top ?? 0, bottom: m2.tiles?.bottom ?? 0, plots: m2.tiles?.plots },
    Lights: lightData(m2, world2.lights),
    Characters,
    Images: m2.images ?? {},
    Quests: (m2.quests ?? []).map((q) => ({ QuestId: q.id, Label: q.name, Steps: q.steps, Objectives: q.notes ?? [], Description: q.description ?? "" })),
    Seed: m2.settings.seed,
    Routes,
    Sockets: sockets,
    Surfaces: [...Surfaces, ...stations]
  };
}

// src/files.ts
function readProject(text) {
  try {
    if (text.length > 32e6) throw Error();
    const p = JSON.parse(text), s = p.settings;
    if (String(p.format) === "mapform-1") p.format = "levelbox-1";
    const valid = (n, min2, max2) => Number.isFinite(n) && n === clamp(n, min2, max2);
    if (p.tiles !== void 0) {
      if (!p.tiles) throw Error();
      const { left, right, top = 0, bottom = 0, plots } = p.tiles;
      if (p.tiles.settings !== void 0) {
        if (!p.tiles.settings || typeof p.tiles.settings !== "object" || Array.isArray(p.tiles.settings)) throw Error();
        for (const [key, v] of Object.entries(p.tiles.settings)) {
          if (!/^-?\d+,-?\d+$/.test(key) || !v || typeof v !== "object" || Array.isArray(v) || v.seed !== void 0 && !valid(v.seed, 0, 999999) || v.land !== void 0 && !["coast", "mountains", "valley", "flat"].includes(v.land) || v.landscape !== void 0 && (typeof v.landscape !== "string" || !Object.hasOwn(tileLandscapes, v.landscape)) || v.biome !== void 0 && (typeof v.biome !== "string" || !Object.hasOwn(tileBiomes, v.biome)) || [v.density, v.relief, v.water].some((n) => n !== void 0 && !valid(n, 0, 100)) || [v.trees, v.houses, v.roads].some((f) => f !== void 0 && typeof f !== "boolean")) throw Error();
        }
      }
      if (![left, right, top, bottom].every((n) => Number.isInteger(n) && n >= 0) || (1 + left + right) * (1 + top + bottom) > 25 || boundsOf(p).count > 9) throw Error();
      if (plots && (!Array.isArray(plots) || !plots.some(([x, z]) => !x && !z) || new Set(plots.map((a) => a.join(","))).size !== plots.length || !plots.every((a) => Array.isArray(a) && a.length === 2 && a.every(Number.isInteger) && valid(a[0], -left, right) && valid(a[1], -top, bottom)))) throw Error();
    }
    if (p.hour !== void 0 && !valid(p.hour, 0, 24)) throw Error();
    const { min, max, nx, north, south, nz } = boundsOf(p);
    const point2 = ({ x, z }) => valid(x, min - 1, max + 1) && valid(z, north - 1, south + 1);
    const width = ({ w }) => valid(w, 1, 100);
    if (p.format !== "levelbox-1" || typeof p.name !== "string" || p.name.length > 64 || !["flat", "coast", "valley", "mountains"].includes(s.land) || ![500, 1e3, 2e3, 4e3].includes(s.size) || typeof s.town !== "boolean" || ![s.relief, s.density, s.water].every((v) => valid(v, 0, 100)) || !valid(s.seed, 0, 999999) || p.heights.length !== (nz + 1) * (nx + 1) || !p.heights.every((v) => valid(v, -36, 390)) || s.maxSlope !== void 0 && !valid(s.maxSlope, 5, 50) || p.ground !== void 0 && (p.ground.length !== p.heights.length || !p.ground.every((v) => valid(v, -36, 390))) || p.routes.some((r) => r.kind === "river") !== !!p.ground || p.routes.length > 1e3 || p.objects.length > 15e3 || !p.objects.every(
      (o) => (o.dwell === void 0 || o.kind === "station" && valid(o.dwell, 0, 120) || o.kind === "stop" && valid(o.dwell, 4, 30)) && (o.taxi === void 0 || o.kind === "stop" && typeof o.taxi === "boolean") && (o.face === void 0 || typeof o.face === "string" && Object.hasOwn(faces, o.face)) && (o.doorOffset === void 0 || valid(o.doorOffset, -75, 75)) && point2(o) && valid(o.w, 0.1, isPlot(o.kind) ? 320 : 100) && valid(o.h, 0.1, 200) && valid(o.d, 0.1, isPlot(o.kind) ? 320 : 100) && (o.assetScale === void 0 || valid(o.assetScale, 0.1, 8)) && (o.yawOffset === void 0 || valid(o.yawOffset, -7, 7)) && (o.crop === void 0 || typeof o.crop === "string" && Object.hasOwn(crops, o.crop)) && (o.meadow === void 0 || typeof o.meadow === "string" && Object.hasOwn(meadows, o.meadow)) && (o.cover === void 0 || valid(o.cover, 0, 100)) && (o.rowGap === void 0 || valid(o.rowGap, 2, 12)) && valid(o.angle, -50, 50) && (o.palm === void 0 || o.kind === "tree" && typeof o.palm === "boolean") && valid(o.style, 0, 1) && (o.offset === void 0 || valid(o.offset, -500, 500)) && [
        "house",
        "tower",
        "shop",
        "plaza",
        "stop",
        "station",
        "tree",
        "field",
        "meadow",
        "hedge",
        "parking",
        "fuel",
        "konbini",
        "bench",
        "signpost",
        "lamp",
        "rock"
      ].includes(o.kind) && !("points" in o)
    ) || !p.routes.every(
      (r) => ["road", "pier", "tunnel", "rail", "foot", "bike", "river"].includes(r.kind) && [r.left, r.right].every(
        (l) => l === void 0 || (r.kind === "road" || r.kind === "rail") && typeof l === "string" && Object.hasOwn(lanes, l)
      ) && (r.railings === void 0 || r.kind === "foot" && ["none", "left", "right", "both"].includes(r.railings)) && (r.stairs === void 0 || r.kind === "foot" && typeof r.stairs === "string" && Object.hasOwn(stairModes, r.stairs)) && (r.grade === void 0 || valid(r.grade, 1, 100)) && (r.lift === void 0 || valid(r.lift, 0, 20)) && (r.base === void 0 || typeof r.base === "string" && Object.hasOwn(bases, r.base)) && (r.parking === void 0 || typeof r.parking === "string" && Object.hasOwn(parkingSides, r.parking)) && (r.parkAngle === void 0 || [30, 45, 60, 90].includes(r.parkAngle)) && (r.cars === void 0 || r.kind === "rail" && [1, 2, 3, 4, 5, 6].includes(r.cars)) && (r.tracks === void 0 || [1, 2, 3, 4].includes(r.tracks)) && (r.branch === void 0 || typeof r.branch === "boolean") && (r.spacing === void 0 || valid(r.spacing, 5, 100)) && [r.startHeight, r.endHeight].every((h) => h === void 0 || valid(h, 0, 60)) && (r.kind === "river" ? !!r.knots && valid(r.w, minWidth, maxWidth) && valid(r.bank ?? 18, 6, 64) && valid(r.beach ?? 0, 0, 80) && ["natural", "sand", "rock", "meadow"].includes(r.shore ?? "natural") && valid(r.depth ?? 12, 2, 34) && r.points.every((q) => q.width === void 0 || valid(q.width, minWidth, maxWidth)) : width(r)) && r.points.length >= 2 && r.points.every(point2)
    ))
      throw Error();
    let cost = 0;
    for (const r of p.routes)
      for (let i = 1; i < r.points.length; i++) {
        const a = r.points[i], b = r.points[i - 1];
        cost += 1 + Math.hypot(a.x - b.x, a.z - b.z) / 4;
      }
    if (cost > 5e4) throw Error();
    const id = (s2) => typeof s2 === "string" && /^[a-zA-Z0-9]{1,48}$/.test(s2);
    if (!valid(s.datum ?? 12, 3, 80) || !valid(s.coastWidth ?? 52, 4, 150) || !valid(s.cliffs ?? 18, 0, 100)) throw Error();
    if (!valid(s.rangeWidth ?? 100, 25, 150) || !valid(s.rolling ?? 100, 0, 200) || !valid(s.riverWidth ?? 0, 0, 100) || !valid(s.riverWinding ?? 100, 0, 200)) throw Error();
    if (p.maskedTrees && (!Array.isArray(p.maskedTrees) || p.maskedTrees.length > 15e3 || p.maskedTrees.some((o) => o.kind !== "tree" || o.zone !== void 0 && !id(o.zone) || !point2(o) || !valid(o.w, 0.1, 100) || !valid(o.d, 0.1, 100) || !valid(o.h, 0.1, 200) || !Number.isFinite(o.style) || !Number.isFinite(o.angle)))) throw Error();
    if (p.shapes && (!Array.isArray(p.shapes) || p.shapes.length > 120 || !p.shapes.every((r) => r.id && id(r.id) && r.kind === "foot" && ["beach", "ridge", "park", "court", "pond", "district", "woods", "grassland", "clearing"].includes(r.shape ?? "") && valid(r.flank ?? 165, 70, 350) && valid(r.ruggedness ?? 100, 0, 150) && (r.shape !== "pond" || valid(r.depth ?? 7, 1, 35) && valid(r.bank ?? 9, 2, 80)) && (r.palms === void 0 || r.shape === "beach" && typeof r.palms === "boolean") && valid(r.w, 1, 350) && valid(r.rise ?? 70, 0, 460) && valid(r.cover ?? 75, 0, 100) && Array.isArray(r.points) && r.points.length >= 2 && r.points.length <= 66e3 && r.points.every(point2) && Array.isArray(r.knots) && r.knots.length >= (r.shape === "ridge" || r.shape === "beach" ? 2 : 3) && r.knots.length <= 512 && (r.shape !== "beach" || [...r.knots, ...r.points].every((p2) => valid(p2.width ?? 0, 0.1, 180) && valid(p2.shelf ?? 0, 0.1, 180) && valid(p2.drop ?? 0, 0.01, 35))) && r.knots.every((k) => point2(k) && valid(k.peak ?? 0, 0, 460) && [k.incoming, k.outgoing].every((v) => v === void 0 || valid(v.x, -1e3, 1e3) && valid(v.z, -1e3, 1e3)))))) throw Error();
    if (p.landDelta && (!Array.isArray(p.landDelta) || p.landDelta.length > p.heights.length || p.landDelta.some(([i, d]) => !Number.isInteger(i) || i < 0 || i >= p.heights.length || !valid(d, -427, 427)))) throw Error();
    const label = (s2) => typeof s2 === "string" && s2.length <= 60;
    if (p.busLines !== void 0) {
      const ids2 = new Set(p.objects.filter(busTarget).map((o) => o.id));
      if (!Array.isArray(p.busLines) || p.busLines.length > 8 || new Set(p.busLines.map((l) => l.id)).size !== p.busLines.length || !p.busLines.every((l) => id(l.id) && label(l.name) && l.name.trim() && (l.enabled === void 0 || typeof l.enabled === "boolean") && Array.isArray(l.stops) && l.stops.length >= 2 && l.stops.length <= 40 && new Set(l.stops).size === l.stops.length && l.stops.every((k) => id(k) && ids2.has(k)))) throw Error();
    }
    const ids = /* @__PURE__ */ new Set();
    for (const entity of [...p.routes, ...p.objects, ...p.shapes ?? []]) {
      if (entity.id) {
        if (!id(entity.id) || ids.has(entity.id)) throw Error();
        ids.add(entity.id);
      }
      if ("zone" in entity && entity.zone !== void 0 && !id(entity.zone)) throw Error();
      if ("generatedPlot" in entity && entity.generatedPlot !== void 0 && (!Array.isArray(entity.generatedPlot) || entity.generatedPlot.length !== 2 || !entity.generatedPlot.every(Number.isInteger))) throw Error();
      if (entity.architecture && !Object.hasOwn(styles, entity.architecture)) throw Error();
    }
    for (const o of p.objects) {
      if (o.extra !== void 0 && (o.kind !== "station" || ![0, 1, 2, 3].includes(o.extra))) throw Error();
      if (o.lines !== void 0 && (o.kind !== "station" || !Array.isArray(o.lines) || o.lines.length > 6 || !o.lines.every(id) || new Set(o.lines).size !== o.lines.length)) throw Error();
      if (o.parent !== void 0 && !id(o.parent)) throw Error();
      if (o.attached !== void 0 && !id(o.attached)) throw Error();
      if (o.label !== void 0 && !label(o.label) || o.source && !id(o.source) || o.role && !Object.hasOwn(roles, o.role))
        throw Error();
    }
    for (const r of p.routes) {
      if (r.boreTracks !== void 0 && (r.kind !== "tunnel" || ![1, 2, 3, 4].includes(r.boreTracks))) throw Error();
      if (r.interior !== void 0 && (r.kind !== "tunnel" || !["rail", "road"].includes(r.interior))) throw Error();
      if (r.tunnelWays !== void 0 && !["none", "foot", "bike", "both"].includes(r.tunnelWays)) throw Error();
      if (r.shape || !valid(r.lightFrom ?? 0, 0, 100) || !valid(r.lightTo ?? 100, 0, 100) || r.trail && !["hike", "dirt"].includes(r.trail)) throw Error();
      if (r.seed !== void 0 && !valid(r.seed, 0, 4294967295)) throw Error();
      const plan = r.recipe;
      if (plan && (!r.trail || !r.group || !id(r.group) || !valid(plan.seed, 0, 999999) || !valid(plan.branches, 0, 6) || !Number.isInteger(plan.branches) || !["hike", "dirt"].includes(plan.trail) || typeof plan.benches !== "boolean" || !valid(plan.w, 1, 16) || !Array.isArray(plan.stops) || plan.stops.length < 2 || plan.stops.length > 32 || !plan.stops.every(point2))) throw Error();
      if (r.yard !== void 0 && (r.kind !== "rail" || !id(r.yard) || !p.objects.some((o) => o.kind === "station" && o.id === r.yard))) throw Error();
      if (r.accessFor !== void 0 && (r.kind !== "foot" || !id(r.accessFor))) throw Error();
      if (r.deck !== void 0 && (r.kind !== "pier" || !valid(r.deck, 0, 400))) throw Error();
      if (r.harbor !== void 0 && (r.kind !== "pier" || !["quay", "pier", "finger", "breakwater"].includes(r.harbor))) throw Error();
    }
    if (p.reference && (!point2(p.reference) || !valid(p.reference.cm, 120, 225) || !valid(p.reference.yaw, 0, 360)))
      throw Error();
    if (p.islands !== void 0 && !Array.isArray(p.islands)) throw Error();
    for (const layer of p.islands ?? []) {
      const { cells, knots: knots2, planted, cleared } = layer;
      if (!Array.isArray(cells) || cells.length % 3 || cells.length > p.heights.length * 3 || !Array.isArray(knots2) || knots2.length < 3 || knots2.length > 512 || !Array.isArray(planted) || planted.length > 15e3 || !planted.every(point2) || !Array.isArray(cleared) || cleared.length > 15e3) throw Error();
      for (let i = 0; i < cells.length; i += 3)
        if (!Number.isInteger(cells[i]) || !valid(cells[i], 0, p.heights.length - 1) || !valid(cells[i + 1], -36, 390) || !valid(cells[i + 2], -36, 390)) throw Error();
      for (const k of knots2) {
        if (!point2(k)) throw Error();
        for (const d of [k.incoming, k.outgoing])
          if (d && (!valid(d.x, -1001, 1001) || !valid(d.z, -1001, 1001))) throw Error();
      }
      for (const t of cleared)
        if (t.kind !== "tree" || "points" in t || !point2(t) || !width(t) || !valid(t.h, 1, 200) || !valid(t.d, 0.1, 100) || !valid(t.angle, -50, 50) || !Number.isFinite(t.style) || t.id !== void 0 && !id(t.id)) throw Error();
    }
    const recipes = (p.islands ?? []).map((layer) => layer.recipe);
    if (p.islandRecipe !== void 0) recipes.push(p.islandRecipe);
    for (const o of recipes) {
      if (!Number.isInteger(o.seed) || !valid(o.seed, 0, 999999) || !valid(o.variation, 0, 100) || !valid(o.trees, 0, 100) || o.foliage !== void 0 && !["palm", "mixed"].includes(o.foliage) || !valid(o.peak, 5, 180) || !valid(o.beach, 4, 50) || !Array.isArray(o.outline) || o.outline.length < 3 || o.outline.length > 512 || !o.outline.every(point2))
        throw Error();
    }
    if (p.people !== void 0) {
      if (!Array.isArray(p.people) || p.people.length > 128) throw Error();
      for (const n of p.people) {
        if (!id(n.id) || ids.has(n.id) || !label(n.name) || !n.name.trim() || typeof n.avatar !== "string" || !/^[a-zA-Z][a-zA-Z0-9_]{0,47}$/.test(n.avatar) || typeof n.enabled !== "boolean" || typeof n.role !== "string" || !Object.hasOwn(jobs, n.role) || ![n.home, n.goal].every((v) => v === "" || id(v)) || !valid(n.cm, 120, 225) || !valid(n.speed, 50, 350) || ![n.start, n.end].every((v) => Number.isInteger(v) && valid(v, 0, 23)))
          throw Error();
        ids.add(n.id);
      }
    }
    if (p.quests && !Array.isArray(p.quests)) throw Error();
    for (const q of p.quests ?? [])
      if (!id(q.id) || !label(q.name) || !Array.isArray(q.steps) || !q.steps.every(id) || q.notes !== void 0 && (!Array.isArray(q.notes) || q.notes.length !== q.steps.length || q.notes.some((n) => typeof n !== "string" || n.length > 200)) || q.description !== void 0 && (typeof q.description !== "string" || q.description.length > 500)) throw Error();
    if (s.country && !Object.hasOwn(regions, s.country) || s.styleSet && !Object.hasOwn(styles, s.styleSet))
      throw Error();
    for (const [key, v] of Object.entries(p.images ?? {}))
      if (!id(key) || typeof v !== "string" || !/^data:image\/(png|webp|jpeg);base64,[a-zA-Z0-9+/=]+$/.test(v))
        throw Error();
    for (const r of [...p.routes, ...Object.values(p.profiles ?? {})]) {
      if (r.lanes !== void 0 && (!Number.isInteger(r.lanes) || !valid(r.lanes, 1, 8)) || r.forwardLanes !== void 0 && (!Number.isInteger(r.forwardLanes) || !valid(r.forwardLanes, 1, Math.max(1, (r.lanes ?? 2) - 1))) || r.region && !Object.hasOwn(regions, r.region) || r.limit !== void 0 && !valid(r.limit, 1, 200))
        throw Error();
      if (r.knots) {
        if (!Array.isArray(r.knots) || r.knots.length < 2 || r.knots.length > 5e3) throw Error();
        for (const k of r.knots) {
          if (!point2(k) || k.width !== void 0 && !valid(k.width, minWidth, maxWidth)) throw Error();
          for (const d of [k.incoming, k.outgoing])
            if (d && (!valid(d.x, -1001, 1001) || !valid(d.z, -1001, 1001))) throw Error();
        }
      }
      for (const [channel, tex] of Object.entries(r.textures ?? {}))
        if (!Object.hasOwn(channels, channel) || !id(tex) || !p.images?.[tex]) throw Error();
    }
    for (const [name, r] of Object.entries(p.profiles ?? {})) {
      if (!label(name) || !valid(r.w, 1, 100) || r.lanes === void 0 || [r.left, r.right].some((v) => v !== void 0 && !Object.hasOwn(lanes, v)))
        throw Error();
    }
    if (p.routes.some((r) => r.points.every((v) => v.x === r.points[0].x && v.z === r.points[0].z)))
      throw Error();
    return p;
  } catch {
    throw Error("Ung\xFCltige oder zu gro\xDFe Level Box-Datei.");
  }
}

// levelbox-entry.ts
var import_node_fs = require("node:fs");
var import_node_zlib = require("node:zlib");
function preview(m2, scene) {
  const N2 = 512, { min, north, cols, rows } = boundsOf(m2), W = N2 * cols, H = N2 * rows, stride = W * 3 + 1, pixels = Buffer.alloc(stride * H);
  const put = (x, y, r, g, b) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const i = y * stride + 1 + 3 * x;
    pixels[i] = Math.max(0, Math.min(r, 255));
    pixels[i + 1] = Math.max(0, Math.min(g, 255));
    pixels[i + 2] = Math.max(0, Math.min(b, 255));
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const a = 1e3 * x / N2 + min, b = 1e3 * y / N2 + north;
    if (!onMap(m2, a, b)) {
      put(x, y, 28, 34, 41);
      continue;
    }
    const h = height(m2, a, b);
    const sun = Math.max(-36, Math.min(42, (h - height(m2, a - 4, b - 4)) * 5));
    const k = Math.min(1, h / 90), rock = Math.max(0, Math.min(1, (h - 70) / 80));
    const contour = Math.floor(h / 16) !== Math.floor(height(m2, a - 1, b - 1) / 16) ? -16 : 0;
    const t = sun + contour;
    if (h <= 0) put(x, y, 30, Math.max(70, 132 + h * 2), Math.max(108, 158 + h * 2));
    else if (h < 2.1) put(x, y, 200, 192, 145);
    else put(x, y, 98 + 60 * k + 45 * rock + t, 138 + 9 * k + 48 * rock + t, 95 + 25 * k + 65 * rock + t);
  }
  const toPx = (c) => Math.round((c / m2.settings.size / 100 - north / 1e3) * N2);
  const toX = (c) => Math.round((c / m2.settings.size / 100 - min / 1e3) * N2);
  if (m2.objects.some((o) => isPlot(o.kind))) {
    const draw = planting(m2);
    const xy = ([x, , z]) => [(x - min) * N2 / 1e3, (z - north) * N2 / 1e3];
    for (const o of m2.objects) if (isPlot(o.kind)) draw(o, (a, b, c, color2) => {
      const [x0, y0] = xy(a), [x1, y1] = xy(b), [x2, y2] = xy(c);
      const u = x1 - x0, v = y1 - y0, s = x2 - x0, t = y2 - y0, det = u * t - v * s;
      if (Math.abs(det) < 1e-5) return;
      for (let y = Math.ceil(Math.min(y0, y1, y2)); y <= Math.max(y0, y1, y2); y++)
        for (let x = Math.ceil(Math.min(x0, x1, x2)); x <= Math.max(x0, x1, x2); x++) {
          const l = ((x - x0) * t - (y - y0) * s) / det, k = (u * (y - y0) - v * (x - x0)) / det;
          if (l >= 0 && k >= 0 && l + k <= 1) put(x, y, color2 >> 16, color2 >> 8 & 255, color2 & 255);
        }
    });
  }
  const dot = (x, y, r, c) => {
    for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) put(x + i, y + j, ...c);
  };
  for (const s of scene.Sockets) if (s.SocketName === "Base") {
    const tree2 = s.Slot === "tree" || s.Slot === "palm";
    dot(toX(s.Position.X), toPx(s.Position.Y), tree2 ? 1 : 2, tree2 ? [47, 95, 72] : [244, 193, 118]);
  }
  for (const r of scene.Routes) if (r.Kind !== "river") {
    for (let i = 1; i < r.Points.length; i++) {
      const a = r.Points[i - 1], b = r.Points[i], x = toX(a.X), y = toPx(a.Y), dx = toX(b.X) - x, dy = toPx(b.Y) - y, n = Math.max(1, Math.abs(dx), Math.abs(dy));
      for (let j = 0; j <= n; j++) dot(Math.round(x + j * dx / n), Math.round(y + j * dy / n), 1, [239, 241, 222]);
    }
  }
  const uint = (n) => {
    let b = Buffer.alloc(4);
    b.writeUInt32BE(n >>> 0);
    return b;
  };
  const chunk = (tag, body) => {
    let crc = -1;
    const buf = Buffer.concat([Buffer.from(tag), body]);
    for (const n of buf) {
      crc ^= n;
      for (let i = 0; i < 8; i++) crc = crc >>> 1 ^ (crc & 1 ? 3988292384 : 0);
    }
    return Buffer.concat([uint(body.length), buf, uint(~crc)]);
  };
  return Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), chunk("IHDR", Buffer.concat([uint(W), uint(H), Buffer.from([8, 2, 0, 0, 0])])), chunk("IDAT", (0, import_node_zlib.deflateSync)(pixels)), chunk("IEND", Buffer.alloc(0))]);
}
var dir = process.argv[2];
var settings = { ...initial, ...JSON.parse((0, import_node_fs.readFileSync)(dir + "/settings.json", "utf8").replace(/^\uFEFF/, "")) };
if (!["coast", "valley", "mountains", "flat"].includes(settings.land) || ![500, 1e3, 2e3, 4e3].includes(settings.size)) throw Error("Invalid terrain or size");
for (const key of ["seed", "relief", "water", "density", "maxSlope"]) if (!Number.isInteger(settings[key]) || settings[key] < 0 || settings[key] > (key === "seed" ? 999999 : 100)) throw Error("Invalid " + key);
Math.random = rand(settings.seed ^ 19522);
var m = (0, import_node_fs.existsSync)(dir + "/source.json") ? readProject((0, import_node_fs.readFileSync)(dir + "/source.json", "utf8")) : generate(settings, "Level Box \xB7 " + settings.land + " " + settings.seed);
if ((0, import_node_fs.existsSync)(dir + "/edits.json")) {
  const old = structuredClone(m);
  const edits = JSON.parse((0, import_node_fs.readFileSync)(dir + "/edits.json", "utf8"));
  for (const edit of edits) {
    const route = m.routes.find((r) => r.id === edit.id);
    if (!route || !["river", "road", "rail", "foot", "bike", "pier"].includes(route.kind)) throw Error("Route nicht gefunden");
    const original = knots(route);
    const points = edit.points;
    if (points.length < 2 || points.length > 2048) throw Error("Ung\xFCltige Spline");
    const sameCount = original.length === points.length;
    route.knots = points.map(({ x, z }, i) => {
      if (!Number.isFinite(x) || !Number.isFinite(z) || x < boundsOf(m).min - 0.01 || x > boundsOf(m).max + 0.01 || z < boundsOf(m).north - 0.01 || z > boundsOf(m).south + 0.01) throw Error("Kontrollpunkt au\xDFerhalb der Karte");
      if (i && Math.hypot(x - points[i - 1].x, z - points[i - 1].z) < 0.02) throw Error("Doppelte Kontrollpunkte");
      const a = original[Math.round(i * (original.length - 1) / (points.length - 1))];
      return {
        x,
        z,
        ...sameCount ? { incoming: a.incoming, outgoing: a.outgoing } : {},
        ...route.kind === "river" ? { width: a.width ?? route.w } : {}
      };
    });
    if (!sameCount) route.smooth = true;
    resample(route);
  }
  composeRivers(m);
  m.routes = m.routes.filter((r) => !r.yard);
  const trackMap = new Map(m.routes.filter((r) => r.kind === "road" || r.kind === "rail").map((r) => [r, roadProfile(m, r)]));
  alignPlatforms(m, analyzeNetwork(trackMap, m.settings.size / 1e3).junctions);
  if (arrange(m, old) < 0) throw Error("Kein freier Bauplatz nach Spline-\xC4nderung");
  const problem = syncHubs(m, old);
  if (problem) throw Error(problem);
  readProject(JSON.stringify(m));
}
if (process.argv.includes("--preview")) {
  const cm = m.settings.size / 10;
  const routes = m.routes.map((r) => ({ Kind: r.kind, Points: r.points.map((p) => ({ X: p.x * cm, Y: p.z * cm })) }));
  const sockets = m.objects.filter((o) => !isPlot(o.kind)).map((o) => ({ Slot: o.kind, SocketName: "Base", Position: { X: o.x * cm, Y: o.z * cm } }));
  (0, import_node_fs.writeFileSync)(dir + "/Map.levelbox.json", JSON.stringify(m));
  (0, import_node_fs.writeFileSync)(dir + "/Preview.png", preview(m, { Routes: routes, Sockets: sockets }));
  const trees = m.objects.filter((o) => o.kind === "tree").length;
  (0, import_node_fs.writeFileSync)(dir + "/Summary.json", JSON.stringify({ trees, buildings: sockets.length - trees, plots: m.objects.length - sockets.length, routes: routes.length }));
  process.exit(0);
}
var world = build(m);
var packet = unrealScene(m, world);
packet.LevelBoxGenerator = { version: 2, settings: m.settings };
var unit2 = m.settings.size / 10;
for (const [i, r] of m.routes.entries()) {
  const out = packet.Routes[i];
  const controls = knots(r);
  out.Controls = controls.map((p) => {
    let q = out.Points[0], best = Infinity;
    for (const a of out.Points) {
      const dist2 = Math.hypot(a.X - p.x * unit2, a.Y - p.z * unit2);
      if (dist2 < best) {
        best = dist2;
        q = a;
      }
    }
    return { X: p.x * unit2, Y: p.z * unit2, Z: r.kind === "river" ? 0 : q.Z };
  });
}
for (const s of packet.Sockets) {
  if (s.SocketName !== "Base") continue;
  const o = m.objects[s.OwnerIndex];
  if (!o || o.kind === "station" || Math.abs(o.offset ?? 0) > 1e-3) continue;
  if (o.kind === "lamp") {
    s.Size.X = 0.38 * unit2 * o.w;
    s.Size.Y = o.h * 0.225 * unit2;
    continue;
  }
  if (o.kind === "tree") {
    s.Position.Z = height(world.graded, o.x, o.z) * unit2 - 3;
    continue;
  }
  if (!["house", "shop", "tower", "station", "stop", "fuel", "konbini"].includes(o.kind)) continue;
  let lo = Infinity, hi = -Infinity;
  const steps = Math.min(32, Math.max(6, Math.ceil(Math.max(o.w, o.d) / 2)));
  for (let i = 0; i <= steps; i++) for (let j = 0; j <= steps; j++) {
    const a = o.w * (i / steps - 0.5), b = o.d * (j / steps - 0.5);
    const z = height(world.graded, o.x + a * Math.cos(o.angle) - b * Math.sin(o.angle), o.z + b * Math.cos(o.angle) + a * Math.sin(o.angle)) * unit2;
    lo = Math.min(lo, z);
    hi = Math.max(hi, z);
  }
  const base = Math.max(lo, Math.min(hi, height(world.graded, o.x, o.z) * unit2 + 32));
  const dz = base + 1 - s.Position.Z;
  s.Position.Z = base + 1;
  s.FoundationZ = lo - Math.max(18, unit2 * 0.4);
  for (const point2 of packet.Sockets) if (point2.ObjectId === s.ObjectId && ["Entrance", "Roof"].includes(point2.SocketName)) point2.Position.Z += dz;
}
var counts = { tiles: boundsOf(m).count, lights: packet.Lights.length, plots: m.objects.filter((o) => isPlot(o.kind)).length, trees: 0, buildings: 0, routes: m.routes.length, triangles: 0 };
for (const s of packet.Sockets) {
  if (s.SocketName === "WalkConnection") s.Size = { X: 0, Y: 0, Z: 0 };
  if (s.SocketName === "Base") counts[s.Slot === "tree" || s.Slot === "palm" ? "trees" : "buildings"]++;
}
for (const layer of packet.Surfaces) counts.triangles += Buffer.from(layer.Buffer, "base64").length / 48;
(0, import_node_fs.writeFileSync)(dir + "/Map.levelbox.json", JSON.stringify(m));
(0, import_node_fs.writeFileSync)(dir + "/Map.levelbox.ue.json", JSON.stringify(packet));
(0, import_node_fs.writeFileSync)(dir + "/Preview.png", preview(m, packet));
(0, import_node_fs.writeFileSync)(dir + "/Summary.json", JSON.stringify(counts));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
