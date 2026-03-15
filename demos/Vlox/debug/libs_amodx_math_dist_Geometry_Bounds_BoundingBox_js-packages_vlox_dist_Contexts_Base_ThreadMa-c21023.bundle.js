"use strict";
(self["webpackChunkvlox_demo"] = self["webpackChunkvlox_demo"] || []).push([["libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023"],{

/***/ "../../libs/amodx/math/dist/AMath.js"
/*!*******************************************!*\
  !*** ../../libs/amodx/math/dist/AMath.js ***!
  \*******************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AMath: () => (/* binding */ AMath)
/* harmony export */ });
class AMath {
    /**
     * Converts degrees to radians.
     * @param degrees - Angle in degrees.
     * @returns Angle in radians.
     */
    static DegreesToRadians(degrees) {
        return degrees * (Math.PI / 180);
    }
    /**
     * Converts radians to degrees.
     * @param radians - Angle in radians.
     * @returns Angle in degrees.
     */
    static RadiansToDegrees(radians) {
        return radians * (180 / Math.PI);
    }
    /**
     * Clamps a number between a minimum and maximum value.
     * @param value - The number to clamp.
     * @param min - The minimum value.
     * @param max - The maximum value.
     * @returns The clamped value.
     */
    static Clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }
    /**
     * Linearly interpolates between two values.
     * @param start - The start value.
     * @param end - The end value.
     * @param t - The interpolation factor (0 to 1).
     * @returns The interpolated value.
     */
    static Lerp(start, end, t) {
        return start + t * (end - start);
    }
    /**
     * Checks if a number is within a specified range (inclusive).
     * @param value - The number to check.
     * @param min - The minimum value.
     * @param max - The maximum value.
     * @returns True if the number is within the range, otherwise false.
     */
    static IsInRange(value, min, max) {
        return value >= min && value <= max;
    }
    /**
     * Rounds a number to a specified number of decimal places.
     * @param value - The number to round.
     * @param decimalPlaces - The number of decimal places.
     * @returns The rounded number.
     */
    static RoundToDecimalPlaces(value, decimalPlaces) {
        const factor = Math.pow(10, decimalPlaces);
        return Math.round(value * factor) / factor;
    }
    /**
     * Calculates the factorial of a number.
     * @param n - The number.
     * @returns The factorial of the number.
     */
    static Factorial(n) {
        if (n < 0)
            return NaN;
        if (n === 0 || n === 1)
            return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Matrices/Matrix.types.js"
/*!********************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Matrices/Matrix.types.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Matrices/Matrix2x2Like.js"
/*!*********************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Matrices/Matrix2x2Like.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Matrix2x2Like: () => (/* binding */ Matrix2x2Like)
/* harmony export */ });
/** Matrix2x2Like
 
 * For 2x2 matrices stored in column major order.  */
class Matrix2x2Like {
    /** Creates a 2x2 zero matrix  */
    static Zero() {
        return [0, 0, 0, 0];
    }
    /** Creates a 2x2 identity matrix  */
    static Identity() {
        return [1, 0, 0, 1];
    }
    /** Creates a 2x2 rotation matrix  */
    static Rotation(angle) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        return [c, s, -s, c];
    }
    static Multiply(m1, m2) {
        return this.MultiplyToRef(m1, m2, Matrix2x2Like.Zero());
    }
    static MultiplyToRef(m1, m2, ref) {
        ref[0] = m1[0] * m2[0] + m1[2] * m2[1];
        ref[1] = m1[1] * m2[0] + m1[3] * m2[1];
        ref[2] = m1[0] * m2[2] + m1[2] * m2[3];
        ref[3] = m1[1] * m2[2] + m1[3] * m2[3];
        return ref;
    }
    static Transpose(m) {
        return this.TransposeToRef(m, Matrix2x2Like.Zero());
    }
    static TransposeToRef(m, ref) {
        ref[0] = m[0];
        ref[1] = m[2];
        ref[2] = m[1];
        ref[3] = m[3];
        return ref;
    }
    static Determinant(matrix) {
        return matrix[0] * matrix[3] - matrix[2] * matrix[1];
    }
    static Inverse(m) {
        return this.InverseToRef(m, Matrix2x2Like.Zero());
    }
    static InverseToRef(matrix, ref) {
        const det = this.Determinant(matrix);
        if (det === 0)
            return null;
        const invDet = 1 / det;
        ref[0] = matrix[3] * invDet;
        ref[1] = -matrix[1] * invDet;
        ref[2] = -matrix[2] * invDet;
        ref[3] = matrix[0] * invDet;
        return ref;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Matrices/Matrix3x3Like.js"
/*!*********************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Matrices/Matrix3x3Like.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Matrix3x3Like: () => (/* binding */ Matrix3x3Like)
/* harmony export */ });
/** Matrix3x3Like
 
 * For 3x3  matrices stored in column major order.  */
class Matrix3x3Like {
    /** Creates a 3x3 empty matrix stored*/
    static Zero() {
        return [0, 0, 0, 0, 0, 0, 0, 0, 0];
    }
    /** Creates a 3x3 identity matrix  */
    static Identity() {
        return [1, 0, 0, 0, 1, 0, 0, 0, 1];
    }
    /** Creates a 3x3 rotation transform matrix about the x axis. */
    static RotationX(angle) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        return [1, 0, 0, 0, c, s, 0, -s, c];
    }
    /** Creates a 3x3 rotation transform matrix about the y axis. */
    static RotationY(angle) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        return [c, 0, -s, 0, 1, 0, s, 0, c];
    }
    /** Creates a 3x3 rotation transform matrix about the z axis. */
    static RotationZ(angle) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        return [c, s, 0, -s, c, 0, 0, 0, 1];
    }
    /** Creates a 3x3 scaling transform matrix. */
    static Scaling(sx, sy, sz) {
        return [sx, 0, 0, 0, sy, 0, 0, 0, sz];
    }
    static Multiply(m1, m2) {
        return this.MultiplyToRef(m1, m2, Matrix3x3Like.Zero());
    }
    static MultiplyToRef(m1, m2, ref) {
        for (let col = 0; col < 3; col++) {
            for (let row = 0; row < 3; row++) {
                ref[col * 3 + row] =
                    m1[0 * 3 + row] * m2[col * 3 + 0] +
                        m1[1 * 3 + row] * m2[col * 3 + 1] +
                        m1[2 * 3 + row] * m2[col * 3 + 2];
            }
        }
        return ref;
    }
    static Transpose(m) {
        return this.TransposeToRef(m, Matrix3x3Like.Identity());
    }
    static TransposeToRef(m, ref) {
        ref[0] = m[0];
        ref[1] = m[3];
        ref[2] = m[6];
        ref[3] = m[1];
        ref[4] = m[4];
        ref[5] = m[7];
        ref[6] = m[2];
        ref[7] = m[5];
        ref[8] = m[8];
        return ref;
    }
    static Determinant(matrix) {
        const [a, d, g, b, e, h, c, f, i] = matrix;
        const A = e * i - f * h;
        const B = f * g - d * i;
        const C = d * h - e * g;
        const det = a * A + b * B + c * C;
        return det;
    }
    static Inverse(m) {
        return this.InverseToRef(m, Matrix3x3Like.Zero());
    }
    static InverseToRef(matrix, ref) {
        const [a, d, g, b, e, h, c, f, i] = matrix;
        const A = e * i - f * h;
        const B = f * g - d * i;
        const C = d * h - e * g;
        const D = c * h - b * i;
        const E = a * i - c * g;
        const F = b * g - a * h;
        const G = b * f - c * e;
        const H = c * d - a * f;
        const I = a * e - b * d;
        const det = a * A + b * B + c * C;
        if (det === 0)
            return null;
        const invDet = 1 / det;
        ref[0] = A * invDet;
        ref[1] = D * invDet;
        ref[2] = G * invDet;
        ref[3] = B * invDet;
        ref[4] = E * invDet;
        ref[5] = H * invDet;
        ref[6] = C * invDet;
        ref[7] = F * invDet;
        ref[8] = I * invDet;
        return ref;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Matrices/Matrix4x4Like.js"
/*!*********************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Matrices/Matrix4x4Like.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Matrix4x4Like: () => (/* binding */ Matrix4x4Like)
/* harmony export */ });
class Matrix4x4Like {
    /** Creates a 4x4 zero matrix  */
    static Zero() {
        return new Array(16).fill(0);
    }
    /** Creates a 4x4 identity matrix  */
    static Identity() {
        return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    }
    /** Creates a 4x4 scaling matrix  */
    static Scaling(sx, sy, sz) {
        return [sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0, 0, 0, 0, 1];
    }
    /** Creates a 4x4 translation matrix  */
    static Translate(tx, ty, tz) {
        return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, tx, ty, tz, 1];
    }
    /** Creates a 4x4 rotation transform matrix about the x axis. */
    static RotationX(angle) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1];
    }
    /** Creates a 4x4 rotation transform matrix about the y axis. */
    static RotationY(angle) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
    }
    /** Creates a 4x4 rotation transform matrix about the z axis. */
    static RotationZ(angle) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    }
    /** Multiplies two 4x4 matrices (column-major order) */
    static Multiply(m1, m2) {
        return this.MultiplyToRef(m1, m2, Matrix4x4Like.Zero());
    }
    static MultiplyToRef(m1, m2, ref) {
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                let sum = 0;
                for (let i = 0; i < 4; i++) {
                    sum += m1[i * 4 + row] * m2[col * 4 + i];
                }
                ref[col * 4 + row] = sum;
            }
        }
        return ref;
    }
    /** Transposes a 4x4 matrix */
    static Transpose(m) {
        return this.TransposeToRef(m, Matrix4x4Like.Zero());
    }
    static TransposeToRef(m, ref) {
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                ref[row * 4 + col] = m[col * 4 + row];
            }
        }
        return ref;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Matrices/index.js"
/*!*************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Matrices/index.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Matrix2x2Like: () => (/* reexport safe */ _Matrix2x2Like__WEBPACK_IMPORTED_MODULE_0__.Matrix2x2Like),
/* harmony export */   Matrix3x3Like: () => (/* reexport safe */ _Matrix3x3Like__WEBPACK_IMPORTED_MODULE_1__.Matrix3x3Like),
/* harmony export */   Matrix4x4Like: () => (/* reexport safe */ _Matrix4x4Like__WEBPACK_IMPORTED_MODULE_2__.Matrix4x4Like)
/* harmony export */ });
/* harmony import */ var _Matrix2x2Like__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Matrix2x2Like */ "../../libs/amodx/math/dist/Abstract/Matrices/Matrix2x2Like.js");
/* harmony import */ var _Matrix3x3Like__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Matrix3x3Like */ "../../libs/amodx/math/dist/Abstract/Matrices/Matrix3x3Like.js");
/* harmony import */ var _Matrix4x4Like__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Matrix4x4Like */ "../../libs/amodx/math/dist/Abstract/Matrices/Matrix4x4Like.js");
/* harmony import */ var _Matrix_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Matrix.types */ "../../libs/amodx/math/dist/Abstract/Matrices/Matrix.types.js");






/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Vectors/Vec2ArrayLike.js"
/*!********************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Vectors/Vec2ArrayLike.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Vec2ArrayLike: () => (/* binding */ Vec2ArrayLike)
/* harmony export */ });
class Vec2ArrayLike {
    static Create(x = 0, y = 0) {
        return [x, y];
    }
    static ApplyMatrix(matrix, vec) {
        return this.ApplyMatrixToRef(matrix, vec, Vec2ArrayLike.Create());
    }
    static ApplyMatrixInPlace(matrix, vec) {
        return this.ApplyMatrixToRef(matrix, vec, vec);
    }
    static ApplyMatrixToRef(matrix, vec, ref) {
        const [x, y] = vec;
        ref[0] = matrix[0] * x + matrix[2] * y;
        ref[1] = matrix[1] * x + matrix[3] * y;
        return ref;
    }
    static RotateAroundPivot(matrix, vec, pivot) {
        const translatedVec = [vec[0] - pivot[0], vec[1] - pivot[1]];
        const rotatedVec = Vec2ArrayLike.ApplyMatrix(matrix, translatedVec);
        return [rotatedVec[0] + pivot[0], rotatedVec[1] + pivot[1]];
    }
    static Add(v1, v2) {
        return this.AddToRef(v1, v2, Vec2ArrayLike.Create());
    }
    static AddInPlace(v1, v2) {
        return this.AddToRef(v1, v2, v1);
    }
    static AddToRef(v1, v2, ref) {
        const [x1, y1] = v1;
        const [x2, y2] = v2;
        ref[0] = x1 + x2;
        ref[1] = y1 + y2;
        return ref;
    }
    static AddScalar(v, scalar) {
        return this.AddScalarToRef(v, scalar, Vec2ArrayLike.Create());
    }
    static AddScalarInPlace(v, scalar) {
        return this.AddScalarToRef(v, scalar, v);
    }
    static AddScalarToRef(v, scalar, ref) {
        const [x, y] = v;
        ref[0] = x + scalar;
        ref[1] = y + scalar;
        return ref;
    }
    static Subtract(v1, v2) {
        return this.SubtractToRef(v1, v2, this.Create());
    }
    static SubtractInPlace(v1, v2) {
        return this.SubtractToRef(v1, v2, v1);
    }
    static SubtractToRef(v1, v2, ref) {
        const [x1, y1] = v1;
        const [x2, y2] = v2;
        ref[0] = x1 - x2;
        ref[1] = y1 - y2;
        return ref;
    }
    static SubtractScalar(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, Vec2ArrayLike.Create());
    }
    static SubtractScalarInPlace(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, v);
    }
    static SubtractScalarToRef(v, scalar, ref) {
        const [x, y] = v;
        ref[0] = x - scalar;
        ref[1] = y - scalar;
        return ref;
    }
    static Multiply(v1, v2) {
        return this.MultiplyToRef(v1, v2, Vec2ArrayLike.Create());
    }
    static MultiplyInPlace(v1, v2) {
        return this.MultiplyToRef(v1, v2, v1);
    }
    static MultiplyToRef(v1, v2, ref) {
        const [x1, y1] = v1;
        const [x2, y2] = v2;
        ref[0] = x1 * x2;
        ref[1] = y1 * y2;
        return ref;
    }
    static MultiplyScalar(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, Vec2ArrayLike.Create());
    }
    static MultiplyScalarInPlace(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, v);
    }
    static MultiplyScalarToRef(v, scalar, ref) {
        const [x, y] = v;
        ref[0] = x * scalar;
        ref[1] = y * scalar;
        return ref;
    }
    static Divide(v1, v2) {
        return this.DivideToRef(v1, v2, Vec2ArrayLike.Create());
    }
    static DivideInPlace(v1, v2) {
        return this.DivideToRef(v1, v2, v1);
    }
    static DivideToRef(v1, v2, ref) {
        const [x1, y1] = v1;
        const [x2, y2] = v2;
        ref[0] = x1 / x2;
        ref[1] = y1 / y2;
        return ref;
    }
    static DivideScalar(v, scalar) {
        return this.DivideScalarToRef(v, scalar, Vec2ArrayLike.Create());
    }
    static DivideScalarInPlace(v, scalar) {
        return this.DivideScalarToRef(v, scalar, v);
    }
    static DivideScalarToRef(v, scalar, ref) {
        const [x, y] = v;
        ref[0] = x / scalar;
        ref[1] = y / scalar;
        return ref;
    }
    static Normalize(v) {
        return this.NormalizeToRef(v, Vec2ArrayLike.Create());
    }
    static NormalizeInPlace(v) {
        return this.NormalizeToRef(v, v);
    }
    static NormalizeToRef(v, ref) {
        const len = Vec2ArrayLike.Length(v);
        const [x, y] = v;
        if (len === 0) {
            ref[0] = 0;
            ref[1] = 0;
        }
        else {
            ref[0] = x / len;
            ref[1] = y / len;
        }
        return ref;
    }
    static Lerp(v1, v2, t) {
        return this.LerpToRef(v1, v2, t, Vec2ArrayLike.Create());
    }
    static LerpToRef(v1, v2, t, ref) {
        const [x1, y1] = v1;
        const [x2, y2] = v2;
        ref[0] = x1 + t * (x2 - x1);
        ref[1] = y1 + t * (y2 - y1);
        return ref;
    }
    static Negate(v) {
        return this.NegateToRef(v, Vec2ArrayLike.Create());
    }
    static NegateInPlace(v) {
        return this.NegateToRef(v, v);
    }
    static NegateToRef(v, ref) {
        const [x, y] = v;
        ref[0] = -x;
        ref[1] = -y;
        return ref;
    }
    static Dot(v1, v2) {
        return v1[0] * v2[0] + v1[1] * v2[1];
    }
    static Length(v) {
        return Math.sqrt(v[0] * v[0] + v[1] * v[1]);
    }
    static Distance(v1, v2) {
        return Vec2ArrayLike.Length(Vec2ArrayLike.Subtract(v1, v2));
    }
    static Equals(v1, v2) {
        return v1[0] === v2[0] && v1[1] === v2[1];
    }
    static Clone(v) {
        return [v[0], v[1]];
    }
    static Copy(target, source) {
        target[0] = source[0];
        target[1] = source[1];
        return target;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Vectors/Vec3ArrayLike.js"
/*!********************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Vectors/Vec3ArrayLike.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Vec3ArrayLike: () => (/* binding */ Vec3ArrayLike)
/* harmony export */ });
class Vec3ArrayLike {
    static Create(x = 0, y = 0, z = 0) {
        return [x, y, z];
    }
    static ApplyMatrix(matrix, vec) {
        return this.ApplyMatrixToRef(matrix, vec, Vec3ArrayLike.Create());
    }
    static ApplyMatrixInPlace(matrix, vec) {
        return this.ApplyMatrixToRef(matrix, vec, vec);
    }
    static ApplyMatrixToRef(matrix, vec, ref) {
        const [x, y, z] = vec;
        ref[0] = matrix[0] * x + matrix[3] * y + matrix[6] * z;
        ref[1] = matrix[1] * x + matrix[4] * y + matrix[7] * z;
        ref[2] = matrix[2] * x + matrix[5] * y + matrix[8] * z;
        return ref;
    }
    static RotateAroundPivotArray(matrix, vec, pivot) {
        const translatedVec = [
            vec[0] - pivot[0],
            vec[1] - pivot[1],
            vec[2] - pivot[2],
        ];
        const rotatedVec = Vec3ArrayLike.ApplyMatrix(matrix, translatedVec);
        return [
            rotatedVec[0] + pivot[0],
            rotatedVec[1] + pivot[1],
            rotatedVec[2] + pivot[2],
        ];
    }
    static FloorInPlace(v) {
        v[0] = Math.floor(v[0]);
        v[1] = Math.floor(v[1]);
        v[2] = Math.floor(v[2]);
        return v;
    }
    static RoundArrayInPlaceToScalar(v, s) {
        v[0] = Math.round(v[0] * s) / s;
        v[1] = Math.round(v[1] * s) / s;
        v[2] = Math.round(v[2] * s) / s;
        return v;
    }
    static Add(v1, v2) {
        return this.AddToRef(v1, v2, Vec3ArrayLike.Create());
    }
    static AddInPlace(v1, v2) {
        return this.AddToRef(v1, v2, v1);
    }
    static AddToRef(v1, v2, ref) {
        const [x1, y1, z1] = v1;
        const [x2, y2, z2] = v2;
        ref[0] = x1 + x2;
        ref[1] = y1 + y2;
        ref[2] = z1 + z2;
        return ref;
    }
    static AddScalar(v, scalar) {
        return this.AddScalarToRef(v, scalar, Vec3ArrayLike.Create());
    }
    static AddScalarInPlace(v, scalar) {
        return this.AddScalarToRef(v, scalar, v);
    }
    static AddScalarToRef(v, scalar, ref) {
        const [x, y, z] = v;
        ref[0] = x + scalar;
        ref[1] = y + scalar;
        ref[2] = z + scalar;
        return ref;
    }
    static Subtract(v1, v2) {
        return this.SubtractToRef(v1, v2, this.Create());
    }
    static SubtractInPlace(v1, v2) {
        return this.SubtractToRef(v1, v2, v1);
    }
    static SubtractToRef(v1, v2, ref) {
        const [x1, y1, z1] = v1;
        const [x2, y2, z2] = v2;
        ref[0] = x1 - x2;
        ref[1] = y1 - y2;
        ref[2] = z1 - z2;
        return ref;
    }
    static SubtractScalar(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, Vec3ArrayLike.Create());
    }
    static SubtractScalarInPlace(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, v);
    }
    static SubtractScalarToRef(v, scalar, ref) {
        const [x, y, z] = v;
        ref[0] = x - scalar;
        ref[1] = y - scalar;
        ref[2] = z - scalar;
        return ref;
    }
    static Multiply(v1, v2) {
        return this.MultiplyToRef(v1, v2, Vec3ArrayLike.Create());
    }
    static MultiplyInPlace(v1, v2) {
        return this.MultiplyToRef(v1, v2, v1);
    }
    static MultiplyToRef(v1, v2, ref) {
        const [x1, y1, z1] = v1;
        const [x2, y2, z2] = v2;
        ref[0] = x1 * x2;
        ref[1] = y1 * y2;
        ref[2] = z1 * z2;
        return ref;
    }
    static MultiplyScalar(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, Vec3ArrayLike.Create());
    }
    static MultiplyScalarInPlace(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, v);
    }
    static MultiplyScalarToRef(v, scalar, ref) {
        const [x, y, z] = v;
        ref[0] = x * scalar;
        ref[1] = y * scalar;
        ref[2] = z * scalar;
        return ref;
    }
    static Divide(v1, v2) {
        return this.DivideToRef(v1, v2, Vec3ArrayLike.Create());
    }
    static DivideInPlace(v1, v2) {
        return this.DivideToRef(v1, v2, v1);
    }
    static DivideToRef(v1, v2, ref) {
        const [x1, y1, z1] = v1;
        const [x2, y2, z2] = v2;
        ref[0] = x1 / x2;
        ref[1] = y1 / y2;
        ref[2] = z1 / z2;
        return ref;
    }
    static DivideScalar(v, scalar) {
        return this.DivideScalarToRef(v, scalar, Vec3ArrayLike.Create());
    }
    static DivideScalarInPlace(v, scalar) {
        return this.DivideScalarToRef(v, scalar, v);
    }
    static DivideScalarToRef(v, scalar, ref) {
        const [x, y, z] = v;
        ref[0] = x / scalar;
        ref[1] = y / scalar;
        ref[2] = z / scalar;
        return ref;
    }
    static Normalize(v) {
        return this.NormalizeToRef(v, Vec3ArrayLike.Create());
    }
    static NormalizeInPlace(v) {
        return this.NormalizeToRef(v, v);
    }
    static NormalizeToRef(v, ref) {
        const len = Vec3ArrayLike.Length(v);
        const [x, y, z] = v;
        if (len === 0) {
            ref[0] = 0;
            ref[1] = 0;
            ref[2] = 0;
        }
        else {
            ref[0] = x / len;
            ref[1] = y / len;
            ref[2] = z / len;
        }
        return ref;
    }
    static Lerp(v1, v2, t) {
        return this.LerpToRef(v1, v2, t, Vec3ArrayLike.Create());
    }
    static LerpToRef(v1, v2, t, ref) {
        const [x1, y1, z1] = v1;
        const [x2, y2, z2] = v2;
        ref[0] = x1 + t * (x2 - x1);
        ref[1] = y1 + t * (y2 - y1);
        ref[2] = z1 + t * (z2 - z1);
        return ref;
    }
    static Negate(v) {
        return this.NegateToRef(v, Vec3ArrayLike.Create());
    }
    static NegateInPlace(v) {
        return this.NegateToRef(v, v);
    }
    static NegateToRef(v, ref) {
        const [x, y, z] = v;
        ref[0] = -x;
        ref[1] = -y;
        ref[2] = -z;
        return ref;
    }
    static Distance(v1, v2) {
        return Vec3ArrayLike.Length(Vec3ArrayLike.Subtract(v1, v2));
    }
    static Dot(v1, v2) {
        return v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2];
    }
    static Cross(v1, v2) {
        return this.CrossArrayToRef(v1, v2, Vec3ArrayLike.Create());
    }
    static CrossArrayToRef(v1, v2, ref) {
        ref[0] = v1[1] * v2[2] - v1[2] * v2[1];
        ref[1] = v1[2] * v2[0] - v1[0] * v2[2];
        ref[2] = v1[0] * v2[1] - v1[1] * v2[0];
        return ref;
    }
    static Length(v) {
        return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
    }
    static Equals(v1, v2) {
        return v1[0] === v2[0] && v1[1] === v2[1] && v1[2] === v2[2];
    }
    static Clone(v) {
        return [v[0], v[1], v[2]];
    }
    static Copy(target, source) {
        target[0] = source[0];
        target[1] = source[1];
        target[2] = source[2];
        return target;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Vectors/Vec4ArrayLike.js"
/*!********************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Vectors/Vec4ArrayLike.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Vec4ArrayLike: () => (/* binding */ Vec4ArrayLike)
/* harmony export */ });
class Vec4ArrayLike {
    static Create(x = 0, y = 0, z = 0, w = 0) {
        return [x, y, z, w];
    }
    static ApplyMatrix(matrix, vec) {
        return [
            matrix[0] * vec[0] +
                matrix[1] * vec[1] +
                matrix[2] * vec[2] +
                matrix[3] * vec[3],
            matrix[4] * vec[0] +
                matrix[5] * vec[1] +
                matrix[6] * vec[2] +
                matrix[7] * vec[3],
            matrix[8] * vec[0] +
                matrix[9] * vec[1] +
                matrix[10] * vec[2] +
                matrix[11] * vec[3],
            matrix[12] * vec[0] +
                matrix[13] * vec[1] +
                matrix[14] * vec[2] +
                matrix[15] * vec[3],
        ];
    }
    static RotateAroundPivot(matrix, vec, pivot) {
        const translatedVec = [
            vec[0] - pivot[0],
            vec[1] - pivot[1],
            vec[2] - pivot[2],
            vec[3] - pivot[3],
        ];
        const rotatedVec = Vec4ArrayLike.ApplyMatrix(matrix, translatedVec);
        return [
            rotatedVec[0] + pivot[0],
            rotatedVec[1] + pivot[1],
            rotatedVec[2] + pivot[2],
            rotatedVec[3] + pivot[3],
        ];
    }
    static Add(v1, v2) {
        return this.AddToRef(v1, v2, Vec4ArrayLike.Create());
    }
    static AddInPlace(v1, v2) {
        return this.AddToRef(v1, v2, v1);
    }
    static AddToRef(v1, v2, ref) {
        const [x1, y1, z1, w1] = v1;
        const [x2, y2, z2, w2] = v2;
        ref[0] = x1 + x2;
        ref[1] = y1 + y2;
        ref[2] = z1 + z2;
        ref[3] = w1 + w2;
        return ref;
    }
    static AddScalar(v, scalar) {
        return this.AddScalarToRef(v, scalar, Vec4ArrayLike.Create());
    }
    static AddScalarInPlace(v, scalar) {
        return this.AddScalarToRef(v, scalar, v);
    }
    static AddScalarToRef(v, scalar, ref) {
        const [x, y, z, w] = v;
        ref[0] = x + scalar;
        ref[1] = y + scalar;
        ref[2] = z + scalar;
        ref[3] = w + scalar;
        return ref;
    }
    static Subtract(v1, v2) {
        return this.SubtractToRef(v1, v2, Vec4ArrayLike.Create());
    }
    static SubtractInPlace(v1, v2) {
        return this.SubtractToRef(v1, v2, v1);
    }
    static SubtractToRef(v1, v2, ref) {
        const [x1, y1, z1, w1] = v1;
        const [x2, y2, z2, w2] = v2;
        ref[0] = x1 - x2;
        ref[1] = y1 - y2;
        ref[2] = z1 - z2;
        ref[3] = w1 - w2;
        return ref;
    }
    static SubtractScalar(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, Vec4ArrayLike.Create());
    }
    static SubtractScalarInPlace(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, v);
    }
    static SubtractScalarToRef(v, scalar, ref) {
        const [x, y, z, w] = v;
        ref[0] = x - scalar;
        ref[1] = y - scalar;
        ref[2] = z - scalar;
        ref[3] = w - scalar;
        return ref;
    }
    static Multiply(v1, v2) {
        return this.MultiplyToRef(v1, v2, Vec4ArrayLike.Create());
    }
    static MultiplyInPlace(v1, v2) {
        return this.MultiplyToRef(v1, v2, v1);
    }
    static MultiplyToRef(v1, v2, ref) {
        const [x1, y1, z1, w1] = v1;
        const [x2, y2, z2, w2] = v2;
        ref[0] = x1 * x2;
        ref[1] = y1 * y2;
        ref[2] = z1 * z2;
        ref[3] = w1 * w2;
        return ref;
    }
    static MultiplyScalar(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, Vec4ArrayLike.Create());
    }
    static MultiplyScalarInPlace(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, v);
    }
    static MultiplyScalarToRef(v, scalar, ref) {
        const [x, y, z, w] = v;
        ref[0] = x * scalar;
        ref[1] = y * scalar;
        ref[2] = z * scalar;
        ref[3] = w * scalar;
        return ref;
    }
    static Divide(v1, v2) {
        return this.DivideToRef(v1, v2, Vec4ArrayLike.Create());
    }
    static DivideInPlace(v1, v2) {
        return this.DivideToRef(v1, v2, v1);
    }
    static DivideToRef(v1, v2, ref) {
        const [x1, y1, z1, w1] = v1;
        const [x2, y2, z2, w2] = v2;
        ref[0] = x1 / x2;
        ref[1] = y1 / y2;
        ref[2] = z1 / z2;
        ref[3] = w1 / w2;
        return ref;
    }
    static DivideScalar(v, scalar) {
        return this.DivideScalarToRef(v, scalar, Vec4ArrayLike.Create());
    }
    static DivideScalarInPlace(v, scalar) {
        return this.DivideScalarToRef(v, scalar, v);
    }
    static DivideScalarToRef(v, scalar, ref) {
        const [x, y, z, w] = v;
        ref[0] = x / scalar;
        ref[1] = y / scalar;
        ref[2] = z / scalar;
        ref[3] = w / scalar;
        return ref;
    }
    static Normalize(v) {
        return this.NormalizeToRef(v, Vec4ArrayLike.Create());
    }
    static NormalizeInPlace(v) {
        return this.NormalizeToRef(v, v);
    }
    static NormalizeToRef(v, ref) {
        const len = Vec4ArrayLike.Length(v);
        const [x, y, z, w] = v;
        if (len === 0) {
            ref[0] = 0;
            ref[1] = 0;
            ref[2] = 0;
            ref[3] = 0;
        }
        else {
            ref[0] = x / len;
            ref[1] = y / len;
            ref[2] = z / len;
            ref[3] = w / len;
        }
        return ref;
    }
    static Lerp(v1, v2, t) {
        return this.LerpToRef(v1, v2, t, Vec4ArrayLike.Create());
    }
    static LerpToRef(v1, v2, t, ref) {
        const [x1, y1, z1, w1] = v1;
        const [x2, y2, z2, w2] = v2;
        ref[0] = x1 + t * (x2 - x1);
        ref[1] = y1 + t * (y2 - y1);
        ref[2] = z1 + t * (z2 - z1);
        ref[3] = w1 + t * (w2 - w1);
        return ref;
    }
    static Negate(v) {
        return this.NegateToRef(v, Vec4ArrayLike.Create());
    }
    static NegateInPlace(v) {
        return this.NegateToRef(v, v);
    }
    static NegateToRef(v, ref) {
        const [x, y, z, w] = v;
        ref[0] = -x;
        ref[1] = -y;
        ref[2] = -z;
        ref[3] = -w;
        return ref;
    }
    static Dot(v1, v2) {
        return v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2] + v1[3] * v2[3];
    }
    static Length(v) {
        return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2] + v[3] * v[3]);
    }
    static Distance(v1, v2) {
        return Vec4ArrayLike.Length(Vec4ArrayLike.Subtract(v1, v2));
    }
    static Equals(v1, v2) {
        return (v1[0] === v2[0] && v1[1] === v2[1] && v1[2] === v2[2] && v1[3] === v2[3]);
    }
    static Clone(v) {
        return [v[0], v[1], v[2], v[3]];
    }
    static Copy(target, source) {
        target[0] = source[0];
        target[1] = source[1];
        target[2] = source[2];
        return target;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Vectors/Vector.types.js"
/*!*******************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Vectors/Vector.types.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Vectors/Vector2Like.js"
/*!******************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Vectors/Vector2Like.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Vector2Like: () => (/* binding */ Vector2Like)
/* harmony export */ });
const KEYS = Object.freeze(["x", "y"]);
const KEY_INDEXES = Object.freeze({
    x: 0,
    y: 1,
});
class Vector2Like {
    x;
    y;
    static Keys() {
        return KEYS;
    }
    static KeyIndexes() {
        return KEY_INDEXES;
    }
    static ApplyMatrix(matrix, vec) {
        return this.ApplyMatrixToRef(matrix, vec, Vector2Like.Create());
    }
    static ApplyMatrixInPlace(matrix, vec) {
        return this.ApplyMatrixToRef(matrix, vec, vec);
    }
    static ApplyMatrixToRef(matrix, vec, ref) {
        const { x, y } = vec;
        ref.x = matrix[0] * x + matrix[2] * y;
        ref.y = matrix[1] * x + matrix[3] * y;
        return ref;
    }
    static RotateAroundPivot(matrix, vec, pivot) {
        const translatedVec = {
            x: vec.x - pivot.x,
            y: vec.y - pivot.y,
        };
        const rotatedVec = Vector2Like.ApplyMatrix(matrix, translatedVec);
        return { x: rotatedVec.x + pivot.x, y: rotatedVec.y + pivot.y };
    }
    static Create(x = 0, y = 0) {
        return { x, y };
    }
    static Add(v1, v2) {
        return this.AddToRef(v1, v2, Vector2Like.Create());
    }
    static AddInPlace(v1, v2) {
        return this.AddToRef(v1, v2, v1);
    }
    static AddToRef(v1, v2, ref) {
        const { x: x1, y: y1 } = v1;
        const { x: x2, y: y2 } = v2;
        ref.x = x1 + x2;
        ref.y = y1 + y2;
        return ref;
    }
    static AddScalar(v, scalar) {
        return this.AddScalarToRef(v, scalar, Vector2Like.Create());
    }
    static AddScalarInPlace(v, scalar) {
        return this.AddScalarToRef(v, scalar, v);
    }
    static AddScalarToRef(v, scalar, ref) {
        const { x, y } = v;
        ref.x = x + scalar;
        ref.y = y + scalar;
        return ref;
    }
    static Subtract(v1, v2) {
        return this.SubtractToRef(v1, v2, this.Create());
    }
    static SubtractInPlace(v1, v2) {
        return this.SubtractToRef(v1, v2, v1);
    }
    static SubtractToRef(v1, v2, ref) {
        const { x: x1, y: y1 } = v1;
        const { x: x2, y: y2 } = v2;
        ref.x = x1 - x2;
        ref.y = y1 - y2;
        return ref;
    }
    static SubtractScalar(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, Vector2Like.Create());
    }
    static SubtractScalarInPlace(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, v);
    }
    static SubtractScalarToRef(v, scalar, ref) {
        const { x, y } = v;
        ref.x = x - scalar;
        ref.y = y - scalar;
        return ref;
    }
    static Multiply(v1, v2) {
        return this.MultiplyToRef(v1, v2, Vector2Like.Create());
    }
    static MultiplyInPlace(v1, v2) {
        return this.MultiplyToRef(v1, v2, v1);
    }
    static MultiplyToRef(v1, v2, ref) {
        const { x: x1, y: y1 } = v1;
        const { x: x2, y: y2 } = v2;
        ref.x = x1 * x2;
        ref.y = y1 * y2;
        return ref;
    }
    static MultiplyScalar(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, Vector2Like.Create());
    }
    static MultiplyScalarInPlace(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, v);
    }
    static MultiplyScalarToRef(v, scalar, ref) {
        const { x, y } = v;
        ref.x = x * scalar;
        ref.y = y * scalar;
        return ref;
    }
    static Divide(v1, v2) {
        return this.DivideToRef(v1, v2, Vector2Like.Create());
    }
    static DivideInPlace(v1, v2) {
        return this.DivideToRef(v1, v2, v1);
    }
    static DivideToRef(v1, v2, ref) {
        const { x: x1, y: y1 } = v1;
        const { x: x2, y: y2 } = v2;
        ref.x = x1 / x2;
        ref.y = y1 / y2;
        return ref;
    }
    static DivideScalar(v, scalar) {
        return this.DivideScalarToRef(v, scalar, Vector2Like.Create());
    }
    static DivideScalarInPlace(v, scalar) {
        return this.DivideScalarToRef(v, scalar, v);
    }
    static DivideScalarToRef(v, scalar, ref) {
        const { x, y } = v;
        ref.x = x / scalar;
        ref.y = y / scalar;
        return ref;
    }
    static Length(v) {
        return Math.sqrt(v.x * v.x + v.y * v.y);
    }
    static Normalize(v) {
        return this.NormalizeToRef(v, Vector2Like.Create());
    }
    static NormalizeInPlace(v) {
        return this.NormalizeToRef(v, v);
    }
    static NormalizeToRef(v, ref) {
        const len = Vector2Like.Length(v);
        const { x, y } = v;
        if (len === 0) {
            ref.x = 0;
            ref.y = 0;
        }
        else {
            ref.x = x / len;
            ref.y = y / len;
        }
        return ref;
    }
    static Distance(v1, v2) {
        return Vector2Like.Length(Vector2Like.Subtract(v1, v2));
    }
    static Lerp(v1, v2, t) {
        return this.LerpToRef(v1, v2, t, Vector2Like.Create());
    }
    static LerpToRef(v1, v2, t, ref) {
        const { x: x1, y: y1 } = v1;
        const { x: x2, y: y2 } = v2;
        ref.x = x1 + t * (x2 - x1);
        ref.y = y1 + t * (y2 - y1);
        return ref;
    }
    static Negate(v) {
        return this.NegateToRef(v, Vector2Like.Create());
    }
    static NegateInPlace(v) {
        return this.NegateToRef(v, v);
    }
    static NegateToRef(v, ref) {
        const { x, y } = v;
        ref.x = -x;
        ref.y = -y;
        return ref;
    }
    static Dot(v1, v2) {
        return v1.x * v2.x + v1.y * v2.y;
    }
    static Equals(v1, v2) {
        return v1.x === v2.x && v1.y === v2.y;
    }
    static Clone(v) {
        return { x: v.x, y: v.y };
    }
    static Copy(target, source) {
        target.x = source.x;
        target.y = source.y;
        return target;
    }
    static ToArray(v) {
        return [v.x, v.y];
    }
    static FromArray(v) {
        return new Vector2Like(v[0], v[1]);
    }
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Vectors/Vector3Like.js"
/*!******************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Vectors/Vector3Like.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Vector3Like: () => (/* binding */ Vector3Like)
/* harmony export */ });
const encodeZigZag = (n) => {
    return n >= 0 ? 2 * n : -2 * n - 1;
};
const cantorPair = (a, b) => {
    return ((a + b) * (a + b + 1)) / 2 + b;
};
const temp = [0, 0, 0];
const KEYS = Object.freeze(["x", "y", "z"]);
const KEY_INDEXES = Object.freeze({
    x: 0,
    y: 1,
    z: 2,
});
class Vector3Like {
    x;
    y;
    z;
    static Keys() {
        return KEYS;
    }
    static KeyIndexes() {
        return KEY_INDEXES;
    }
    static Create(x = 0, y = 0, z = 0) {
        return { x, y, z };
    }
    static Deconstruct(input) {
        const isArray = Array.isArray(input);
        temp[0] = isArray ? input[0] : input.x;
        temp[1] = isArray ? input[1] : input.y;
        temp[2] = isArray ? input[2] : input.z;
        return temp;
    }
    /**
     * Creates a unique number hash from 3D coordinates (x, y, z) using ZigZag encoding
     * and Cantor pairing. The hash is guaranteed to be unique for each (x, y, z) combination,
     * including negative values.
     *
     * @param x - The x-coordinate (can be a negative or positive integer)
     * @param y - The y-coordinate (can be a negative or positive integer)
     * @param z - The z-coordinate (can be a negative or positive integer)
     * @returns A unique non-negative integer hash representing the (x, y, z) vector
     */
    static HashXYZ(x, y, z) {
        // ZigZag encoding ensures that both negative and positive numbers
        // are mapped to unique non-negative integers.
        const a = encodeZigZag(x);
        const b = encodeZigZag(y);
        const c = encodeZigZag(z);
        // Cantor pairing function combines the two encoded numbers (a, b)
        // into a single unique number.
        const paired = cantorPair(a, b);
        // Cantor pairing is applied again to combine the previous result
        // with the third encoded number (c) to get the final unique hash.
        const finalHash = cantorPair(paired, c);
        // Return the final unique hash value.
        return finalHash;
    }
    static Hash(vector) {
        return this.HashXYZ(vector.x, vector.y, vector.z);
    }
    static ApplyMatrix(matrix, vec) {
        return this.ApplyMatrixToRef(matrix, vec, Vector3Like.Create());
    }
    static ApplyMatrixInPlace(matrix, vec) {
        return this.ApplyMatrixToRef(matrix, vec, vec);
    }
    static ApplyMatrixToRef(matrix, vec, ref) {
        const { x, y, z } = vec;
        ref.x = matrix[0] * x + matrix[3] * y + matrix[6] * z;
        ref.y = matrix[1] * x + matrix[4] * y + matrix[7] * z;
        ref.z = matrix[2] * x + matrix[5] * y + matrix[8] * z;
        return ref;
    }
    static RotateAroundPivot(matrix, vec, pivot) {
        const translatedVec = {
            x: vec.x - pivot.x,
            y: vec.y - pivot.y,
            z: vec.z - pivot.z,
        };
        const rotatedVec = Vector3Like.ApplyMatrix(matrix, translatedVec);
        return {
            x: rotatedVec.x + pivot.x,
            y: rotatedVec.y + pivot.y,
            z: rotatedVec.z + pivot.z,
        };
    }
    static FloorInPlace(v) {
        v.x = Math.floor(v.x);
        v.y = Math.floor(v.y);
        v.z = Math.floor(v.z);
        return v;
    }
    static Add(v1, v2) {
        return this.AddToRef(v1, v2, Vector3Like.Create());
    }
    static AddInPlace(v1, v2) {
        return this.AddToRef(v1, v2, v1);
    }
    static AddToRef(v1, v2, ref) {
        const { x: x1, y: y1, z: z1 } = v1;
        const { x: x2, y: y2, z: z2 } = v2;
        ref.x = x1 + x2;
        ref.y = y1 + y2;
        ref.z = z1 + z2;
        return ref;
    }
    static AddScalar(v, scalar) {
        return this.AddScalarToRef(v, scalar, Vector3Like.Create());
    }
    static AddScalarInPlace(v, scalar) {
        return this.AddScalarToRef(v, scalar, v);
    }
    static AddScalarToRef(v, scalar, ref) {
        const { x, y, z } = v;
        ref.x = x + scalar;
        ref.y = y + scalar;
        ref.z = z + scalar;
        return ref;
    }
    static Subtract(v1, v2) {
        return this.SubtractToRef(v1, v2, this.Create());
    }
    static SubtractInPlace(v1, v2) {
        return this.SubtractToRef(v1, v2, v1);
    }
    static SubtractToRef(v1, v2, ref) {
        const { x: x1, y: y1, z: z1 } = v1;
        const { x: x2, y: y2, z: z2 } = v2;
        ref.x = x1 - x2;
        ref.y = y1 - y2;
        ref.z = z1 - z2;
        return ref;
    }
    static SubtractScalar(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, Vector3Like.Create());
    }
    static SubtractScalarInPlace(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, v);
    }
    static SubtractScalarToRef(v, scalar, ref) {
        const { x, y, z } = v;
        ref.x = x - scalar;
        ref.y = y - scalar;
        ref.z = z - scalar;
        return ref;
    }
    static Multiply(v1, v2) {
        return this.MultiplyToRef(v1, v2, Vector3Like.Create());
    }
    static MultiplyInPlace(v1, v2) {
        return this.MultiplyToRef(v1, v2, v1);
    }
    static MultiplyToRef(v1, v2, ref) {
        const { x: x1, y: y1, z: z1 } = v1;
        const { x: x2, y: y2, z: z2 } = v2;
        ref.x = x1 * x2;
        ref.y = y1 * y2;
        ref.z = z1 * z2;
        return ref;
    }
    static MultiplyScalar(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, Vector3Like.Create());
    }
    static MultiplyScalarInPlace(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, v);
    }
    static MultiplyScalarToRef(v, scalar, ref) {
        const { x, y, z } = v;
        ref.x = x * scalar;
        ref.y = y * scalar;
        ref.z = z * scalar;
        return ref;
    }
    static Divide(v1, v2) {
        return this.DivideToRef(v1, v2, Vector3Like.Create());
    }
    static DivideInPlace(v1, v2) {
        return this.DivideToRef(v1, v2, v1);
    }
    static DivideToRef(v1, v2, ref) {
        const { x: x1, y: y1, z: z1 } = v1;
        const { x: x2, y: y2, z: z2 } = v2;
        ref.x = x1 / x2;
        ref.y = y1 / y2;
        ref.z = z1 / z2;
        return ref;
    }
    static DivideScalar(v, scalar) {
        return this.DivideScalarToRef(v, scalar, Vector3Like.Create());
    }
    static DivideScalarInPlace(v, scalar) {
        return this.DivideScalarToRef(v, scalar, v);
    }
    static DivideScalarToRef(v, scalar, ref) {
        const { x, y, z } = v;
        ref.x = x / scalar;
        ref.y = y / scalar;
        ref.z = z / scalar;
        return ref;
    }
    static Length(v) {
        return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
    }
    static Normalize(v) {
        return this.NormalizeToRef(v, Vector3Like.Create());
    }
    static NormalizeInPlace(v) {
        return this.NormalizeToRef(v, v);
    }
    static NormalizeToRef(v, ref) {
        const len = Vector3Like.Length(v);
        const { x, y, z } = v;
        if (len === 0) {
            ref.x = 0;
            ref.y = 0;
            ref.z = 0;
        }
        else {
            ref.x = x / len;
            ref.y = y / len;
            ref.z = z / len;
        }
        return ref;
    }
    static Distance(v1, v2) {
        return Vector3Like.Length(Vector3Like.Subtract(v1, v2));
    }
    static Lerp(v1, v2, t) {
        return this.LerpToRef(v1, v2, t, Vector3Like.Create());
    }
    static LerpToRef(v1, v2, t, ref) {
        const { x: x1, y: y1, z: z1 } = v1;
        const { x: x2, y: y2, z: z2 } = v2;
        ref.x = x1 + t * (x2 - x1);
        ref.y = y1 + t * (y2 - y1);
        ref.z = z1 + t * (z2 - z1);
        return ref;
    }
    static Negate(v) {
        return this.NegateToRef(v, Vector3Like.Create());
    }
    static NegateInPlace(v) {
        return this.NegateToRef(v, v);
    }
    static NegateToRef(v, ref) {
        const { x, y, z } = v;
        ref.x = -x;
        ref.y = -y;
        ref.z = -z;
        return ref;
    }
    /** Get the dot product between two vectors. */
    static Dot(v1, v2) {
        return v1.x * v2.x + v1.y * v2.y + v1.z * v2.z;
    }
    /** Get the angle (in radians) between two vectors from the dot product */
    static DotAngle(v1, v2) {
        const mag1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y + v1.z * v1.z);
        const mag2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y + v2.z * v2.z);
        const dot = this.Dot(v1, v2);
        // Prevent floating point errors from breaking acos
        const normalizedDot = Math.min(Math.max(dot / (mag1 * mag2), -1), 1);
        return Math.acos(normalizedDot);
    }
    static Cross(v1, v2) {
        return this.CrossToRef(v1, v2, Vector3Like.Create());
    }
    static CrossToRef(v1, v2, ref) {
        ref.x = v1.y * v2.z - v1.z * v2.y;
        ref.y = v1.z * v2.x - v1.x * v2.z;
        ref.z = v1.x * v2.y - v1.y * v2.x;
        return ref;
    }
    static Equals(v1, v2) {
        return v1.x === v2.x && v1.y === v2.y && v1.z === v2.z;
    }
    static EqualsArray(v1, v2) {
        return v1.x === v2[0] && v1.y === v2[1] && v1.z === v2[2];
    }
    static Clone(v) {
        return { x: v.x, y: v.y, z: v.z };
    }
    static Copy(target, source) {
        target.x = source.x;
        target.y = source.y;
        target.z = source.z;
        return target;
    }
    static CopyFromArray(target, source) {
        target.x = source[0];
        target.y = source[1];
        target.z = source[2];
        return target;
    }
    static ToArray(v) {
        return [v.x, v.y, v.z];
    }
    static FromArray(v) {
        return { x: v[0], y: v[1], z: v[2] };
    }
    constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Vectors/Vector4Like.js"
/*!******************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Vectors/Vector4Like.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Vector4Like: () => (/* binding */ Vector4Like)
/* harmony export */ });
const KEYS = Object.freeze([
    "x",
    "y",
    "z",
    "w",
]);
const KEY_INDEXES = Object.freeze({
    x: 0,
    y: 1,
    z: 2,
    w: 3,
});
class Vector4Like {
    x;
    y;
    z;
    w;
    static Keys() {
        return KEYS;
    }
    static KeyIndexes() {
        return KEY_INDEXES;
    }
    static Create(x = 0, y = 0, z = 0, w = 0) {
        return { x, y, z, w };
    }
    static ApplyMatrix(matrix, vec) {
        return {
            x: matrix[0] * vec.x +
                matrix[1] * vec.y +
                matrix[2] * vec.z +
                matrix[3] * vec.w,
            y: matrix[4] * vec.x +
                matrix[5] * vec.y +
                matrix[6] * vec.z +
                matrix[7] * vec.w,
            z: matrix[8] * vec.x +
                matrix[9] * vec.y +
                matrix[10] * vec.z +
                matrix[11] * vec.w,
            w: matrix[12] * vec.x +
                matrix[13] * vec.y +
                matrix[14] * vec.z +
                matrix[15] * vec.w,
        };
    }
    static RotateAroundPivot(matrix, vec, pivot) {
        const translatedVec = {
            x: vec.x - pivot.x,
            y: vec.y - pivot.y,
            z: vec.z - pivot.z,
            w: vec.w - pivot.w,
        };
        const rotatedVec = Vector4Like.ApplyMatrix(matrix, translatedVec);
        return {
            x: rotatedVec.x + pivot.x,
            y: rotatedVec.y + pivot.y,
            z: rotatedVec.z + pivot.z,
            w: rotatedVec.w + pivot.w,
        };
    }
    static Add(v1, v2) {
        return this.AddToRef(v1, v2, Vector4Like.Create());
    }
    static AddInPlace(v1, v2) {
        return this.AddToRef(v1, v2, v1);
    }
    static AddToRef(v1, v2, ref) {
        const { x: x1, y: y1, z: z1, w: w1 } = v1;
        const { x: x2, y: y2, z: z2, w: w2 } = v2;
        ref.x = x1 + x2;
        ref.y = y1 + y2;
        ref.z = z1 + z2;
        ref.w = w1 + w2;
        return ref;
    }
    static AddScalar(v, scalar) {
        return this.AddScalarToRef(v, scalar, Vector4Like.Create());
    }
    static AddScalarInPlace(v, scalar) {
        return this.AddScalarToRef(v, scalar, v);
    }
    static AddScalarToRef(v, scalar, ref) {
        const { x, y, z, w } = v;
        ref.x = x + scalar;
        ref.y = y + scalar;
        ref.z = z + scalar;
        ref.w = w + scalar;
        return ref;
    }
    static Subtract(v1, v2) {
        return this.SubtractToRef(v1, v2, this.Create());
    }
    static SubtractInPlace(v1, v2) {
        return this.SubtractToRef(v1, v2, v1);
    }
    static SubtractToRef(v1, v2, ref) {
        const { x: x1, y: y1, z: z1, w: w1 } = v1;
        const { x: x2, y: y2, z: z2, w: w2 } = v2;
        ref.x = x1 - x2;
        ref.y = y1 - y2;
        ref.z = z1 - z2;
        ref.w = w1 - w2;
        return ref;
    }
    static SubtractScalar(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, Vector4Like.Create());
    }
    static SubtractScalarInPlace(v, scalar) {
        return this.SubtractScalarToRef(v, scalar, v);
    }
    static SubtractScalarToRef(v, scalar, ref) {
        const { x, y, z, w } = v;
        ref.x = x - scalar;
        ref.y = y - scalar;
        ref.z = z - scalar;
        ref.w = w - scalar;
        return ref;
    }
    static Multiply(v1, v2) {
        return this.MultiplyToRef(v1, v2, Vector4Like.Create());
    }
    static MultiplyInPlace(v1, v2) {
        return this.MultiplyToRef(v1, v2, v1);
    }
    static MultiplyToRef(v1, v2, ref) {
        const { x: x1, y: y1, z: z1, w: w1 } = v1;
        const { x: x2, y: y2, z: z2, w: w2 } = v2;
        ref.x = x1 * x2;
        ref.y = y1 * y2;
        ref.z = z1 * z2;
        ref.w = w1 * w2;
        return ref;
    }
    static MultiplyScalar(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, Vector4Like.Create());
    }
    static MultiplyScalarInPlace(v, scalar) {
        return this.MultiplyScalarToRef(v, scalar, v);
    }
    static MultiplyScalarToRef(v, scalar, ref) {
        const { x, y, z, w } = v;
        ref.x = x * scalar;
        ref.y = y * scalar;
        ref.z = z * scalar;
        ref.w = w * scalar;
        return ref;
    }
    static Divide(v1, v2) {
        return this.DivideToRef(v1, v2, Vector4Like.Create());
    }
    static DivideInPlace(v1, v2) {
        return this.DivideToRef(v1, v2, v1);
    }
    static DivideToRef(v1, v2, ref) {
        const { x: x1, y: y1, z: z1, w: w1 } = v1;
        const { x: x2, y: y2, z: z2, w: w2 } = v2;
        ref.x = x1 / x2;
        ref.y = y1 / y2;
        ref.z = z1 / z2;
        ref.w = w1 / w2;
        return ref;
    }
    static DivideScalar(v, scalar) {
        return this.DivideScalarToRef(v, scalar, Vector4Like.Create());
    }
    static DivideScalarInPlace(v, scalar) {
        return this.DivideScalarToRef(v, scalar, v);
    }
    static DivideScalarToRef(v, scalar, ref) {
        const { x, y, z, w } = v;
        ref.x = x / scalar;
        ref.y = y / scalar;
        ref.z = z / scalar;
        ref.w = w / scalar;
        return ref;
    }
    static Length(v) {
        return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
    }
    static Normalize(v) {
        return this.NormalizeToRef(v, Vector4Like.Create());
    }
    static NormalizeInPlace(v) {
        return this.NormalizeToRef(v, v);
    }
    static NormalizeToRef(v, ref) {
        const len = Vector4Like.Length(v);
        const { x, y, z, w } = v;
        if (len === 0) {
            ref.x = 0;
            ref.y = 0;
            ref.z = 0;
            ref.w = 0;
        }
        else {
            ref.x = x / len;
            ref.y = y / len;
            ref.z = z / len;
            ref.w = w / len;
        }
        return ref;
    }
    static Lerp(v1, v2, t) {
        return this.LerpToRef(v1, v2, t, Vector4Like.Create());
    }
    static LerpToRef(v1, v2, t, ref) {
        const { x: x1, y: y1, z: z1, w: w1 } = v1;
        const { x: x2, y: y2, z: z2, w: w2 } = v2;
        ref.x = x1 + t * (x2 - x1);
        ref.y = y1 + t * (y2 - y1);
        ref.z = z1 + t * (z2 - z1);
        ref.w = w1 + t * (w2 - w1);
        return ref;
    }
    static Negate(v) {
        return this.NegateToRef(v, Vector4Like.Create());
    }
    static NegateInPlace(v) {
        return this.NegateToRef(v, v);
    }
    static NegateToRef(v, ref) {
        const { x, y, z, w } = v;
        ref.x = -x;
        ref.y = -y;
        ref.z = -z;
        ref.w = -w;
        return ref;
    }
    static Dot(v1, v2) {
        return v1.x * v2.x + v1.y * v2.y + v1.z * v2.z + v1.w * v2.w;
    }
    static Distance(v1, v2) {
        return Vector4Like.Length(Vector4Like.Subtract(v1, v2));
    }
    static Equals(v1, v2) {
        return v1.x === v2.x && v1.y === v2.y && v1.z === v2.z && v1.w === v2.w;
    }
    static Clone(v) {
        return { x: v.x, y: v.y, z: v.z, w: v.w };
    }
    static Copy(target, source) {
        target.x = source.x;
        target.y = source.y;
        target.z = source.z;
        target.w = source.w;
        return target;
    }
    static CopyFromArray(target, source) {
        target.x = source[0];
        target.y = source[1];
        target.z = source[2];
        target.w = source[3];
        return target;
    }
    static ToArray(v) {
        return [v.x, v.y, v.z, v.w];
    }
    static FromArray(v) {
        return new Vector4Like(v[0], v[1], v[2], v[3]);
    }
    constructor(x, y, z, w) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.w = w;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/Vectors/index.js"
/*!************************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/Vectors/index.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Vec2ArrayLike: () => (/* reexport safe */ _Vec2ArrayLike__WEBPACK_IMPORTED_MODULE_3__.Vec2ArrayLike),
/* harmony export */   Vec3ArrayLike: () => (/* reexport safe */ _Vec3ArrayLike__WEBPACK_IMPORTED_MODULE_4__.Vec3ArrayLike),
/* harmony export */   Vec4ArrayLike: () => (/* reexport safe */ _Vec4ArrayLike__WEBPACK_IMPORTED_MODULE_5__.Vec4ArrayLike),
/* harmony export */   Vector2Like: () => (/* reexport safe */ _Vector2Like__WEBPACK_IMPORTED_MODULE_0__.Vector2Like),
/* harmony export */   Vector3Like: () => (/* reexport safe */ _Vector3Like__WEBPACK_IMPORTED_MODULE_1__.Vector3Like),
/* harmony export */   Vector4Like: () => (/* reexport safe */ _Vector4Like__WEBPACK_IMPORTED_MODULE_2__.Vector4Like)
/* harmony export */ });
/* harmony import */ var _Vector2Like__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Vector2Like */ "../../libs/amodx/math/dist/Abstract/Vectors/Vector2Like.js");
/* harmony import */ var _Vector3Like__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Vector3Like */ "../../libs/amodx/math/dist/Abstract/Vectors/Vector3Like.js");
/* harmony import */ var _Vector4Like__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Vector4Like */ "../../libs/amodx/math/dist/Abstract/Vectors/Vector4Like.js");
/* harmony import */ var _Vec2ArrayLike__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Vec2ArrayLike */ "../../libs/amodx/math/dist/Abstract/Vectors/Vec2ArrayLike.js");
/* harmony import */ var _Vec3ArrayLike__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Vec3ArrayLike */ "../../libs/amodx/math/dist/Abstract/Vectors/Vec3ArrayLike.js");
/* harmony import */ var _Vec4ArrayLike__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Vec4ArrayLike */ "../../libs/amodx/math/dist/Abstract/Vectors/Vec4ArrayLike.js");
/* harmony import */ var _Vector_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Vector.types */ "../../libs/amodx/math/dist/Abstract/Vectors/Vector.types.js");









/***/ },

/***/ "../../libs/amodx/math/dist/Abstract/index.js"
/*!****************************************************!*\
  !*** ../../libs/amodx/math/dist/Abstract/index.js ***!
  \****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Matrix2x2Like: () => (/* reexport safe */ _Matrices_index__WEBPACK_IMPORTED_MODULE_1__.Matrix2x2Like),
/* harmony export */   Matrix3x3Like: () => (/* reexport safe */ _Matrices_index__WEBPACK_IMPORTED_MODULE_1__.Matrix3x3Like),
/* harmony export */   Matrix4x4Like: () => (/* reexport safe */ _Matrices_index__WEBPACK_IMPORTED_MODULE_1__.Matrix4x4Like),
/* harmony export */   Vec2ArrayLike: () => (/* reexport safe */ _Vectors_index__WEBPACK_IMPORTED_MODULE_0__.Vec2ArrayLike),
/* harmony export */   Vec3ArrayLike: () => (/* reexport safe */ _Vectors_index__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike),
/* harmony export */   Vec4ArrayLike: () => (/* reexport safe */ _Vectors_index__WEBPACK_IMPORTED_MODULE_0__.Vec4ArrayLike),
/* harmony export */   Vector2Like: () => (/* reexport safe */ _Vectors_index__WEBPACK_IMPORTED_MODULE_0__.Vector2Like),
/* harmony export */   Vector3Like: () => (/* reexport safe */ _Vectors_index__WEBPACK_IMPORTED_MODULE_0__.Vector3Like),
/* harmony export */   Vector4Like: () => (/* reexport safe */ _Vectors_index__WEBPACK_IMPORTED_MODULE_0__.Vector4Like)
/* harmony export */ });
/* harmony import */ var _Vectors_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Vectors/index */ "../../libs/amodx/math/dist/Abstract/Vectors/index.js");
/* harmony import */ var _Matrices_index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Matrices/index */ "../../libs/amodx/math/dist/Abstract/Matrices/index.js");




/***/ },

/***/ "../../libs/amodx/math/dist/Directions.js"
/*!************************************************!*\
  !*** ../../libs/amodx/math/dist/Directions.js ***!
  \************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompassAngles: () => (/* binding */ CompassAngles),
/* harmony export */   CompassAnglesMap: () => (/* binding */ CompassAnglesMap),
/* harmony export */   CompassDirections: () => (/* binding */ CompassDirections),
/* harmony export */   Directions: () => (/* binding */ Directions)
/* harmony export */ });
var CompassDirections;
(function (CompassDirections) {
    CompassDirections["North"] = "north";
    CompassDirections["South"] = "south";
    CompassDirections["West"] = "west";
    CompassDirections["East"] = "east";
    CompassDirections["NorthEast"] = "north-east";
    CompassDirections["NorthWest"] = "north-west";
    CompassDirections["SouthEast"] = "south-east";
    CompassDirections["SouthWest"] = "south-west";
})(CompassDirections || (CompassDirections = {}));
var CompassAngles;
(function (CompassAngles) {
    CompassAngles[CompassAngles["North"] = 0] = "North";
    CompassAngles[CompassAngles["NorthEast"] = Math.PI / 4] = "NorthEast";
    CompassAngles[CompassAngles["East"] = Math.PI / 2] = "East";
    CompassAngles[CompassAngles["SouthEast"] = (3 * Math.PI) / 4] = "SouthEast";
    CompassAngles[CompassAngles["South"] = Math.PI] = "South";
    CompassAngles[CompassAngles["SouthWest"] = (5 * Math.PI) / 4] = "SouthWest";
    CompassAngles[CompassAngles["West"] = (3 * Math.PI) / 2] = "West";
    CompassAngles[CompassAngles["NorthWest"] = (7 * Math.PI) / 4] = "NorthWest";
})(CompassAngles || (CompassAngles = {}));
const CompassAnglesMap = {
    [CompassDirections.North]: CompassAngles.North,
    [CompassDirections.South]: CompassAngles.South,
    [CompassDirections.West]: CompassAngles.West,
    [CompassDirections.East]: CompassAngles.East,
    [CompassDirections.NorthEast]: CompassAngles.NorthEast,
    [CompassDirections.NorthWest]: CompassAngles.NorthWest,
    [CompassDirections.SouthEast]: CompassAngles.SouthEast,
    [CompassDirections.SouthWest]: CompassAngles.SouthWest,
};
class Directions {
    static Rotate(direction, angle) {
        const currentAngle = CompassAnglesMap[direction];
        const newAngle = (currentAngle + angle) % (2 * Math.PI);
        let closestDirection = CompassDirections.North;
        let smallestDifference = Math.PI * 2;
        for (const dir in CompassAngles) {
            const dirAngle = CompassAngles[dir];
            const difference = Math.abs(newAngle - dirAngle);
            if (difference < smallestDifference) {
                smallestDifference = difference;
                closestDirection = dir;
            }
        }
        return closestDirection.toLowerCase();
    }
    /**
     * Rotates the given direction by 45 degrees (half a compass direction).
     * @param direction - The current compass direction.
     * @returns The new compass direction after rotating by 45 degrees.
     */
    static RotateHalf(direction) {
        return this.Rotate(direction, Math.PI / 4);
    }
    /**
     * Rotates the given direction by 90 degrees (a full compass direction).
     * @param direction - The current compass direction.
     * @returns The new compass direction after rotating by 90 degrees.
     */
    static RotateWhole(direction) {
        return this.Rotate(direction, Math.PI / 2);
    }
    /**
     * Returns the opposite direction for a given compass direction.
     * @param direction - The compass direction.
     * @returns The opposite compass direction.
     */
    static GetOppositeDirection(direction) {
        const oppositeAngle = (CompassAnglesMap[direction] + Math.PI) % (2 * Math.PI);
        for (const dir in CompassAngles) {
            if (CompassAngles[dir] === oppositeAngle) {
                return dir.toLowerCase();
            }
        }
        return direction.toLowerCase();
    }
    /**
     * Checks if two directions are perpendicular.
     * @param dir1 - The first compass direction.
     * @param dir2 - The second compass direction.
     * @returns True if the directions are perpendicular, otherwise false.
     */
    static ArePerpendicular(dir1, dir2) {
        const angle1 = CompassAnglesMap[dir1];
        const angle2 = CompassAnglesMap[dir2];
        const angleDifference = Math.abs(angle1 - angle2);
        return (Math.abs(angleDifference - Math.PI / 2) < 0.0001 ||
            Math.abs(angleDifference - (3 * Math.PI) / 2) < 0.0001);
    }
    /**
     * Converts a compass direction to a vector.
     * @param direction - The compass direction.
     * @returns The corresponding vector.
     */
    static ToVector(direction) {
        const angle = CompassAnglesMap[direction];
        return {
            x: Math.cos(angle),
            y: Math.sin(angle),
        };
    }
    /**
     * Converts a normalized vector to a compass direction.
     * @param vector - The normalized vector.
     * @returns The corresponding compass direction.
     */
    static FromVector(vector) {
        // const angle = Math.atan2(vector.y, vector.x);
        const angle = Math.atan2(vector.x, vector.y);
        const normalizedAngle = (angle + 2 * Math.PI) % (2 * Math.PI);
        let closestDirection = CompassDirections.North;
        let smallestDifference = Math.PI * 2;
        for (const dir in CompassAngles) {
            const dirAngle = CompassAngles[dir];
            const difference = Math.abs(normalizedAngle - dirAngle);
            const altDifference = Math.min(difference, Math.abs(2 * Math.PI - difference));
            if (altDifference < smallestDifference) {
                smallestDifference = altDifference;
                closestDirection = dir;
            }
        }
        return CompassDirections[closestDirection];
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js"
/*!*****************************************************************!*\
  !*** ../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js ***!
  \*****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BoundingBox: () => (/* binding */ BoundingBox)
/* harmony export */ });
/* harmony import */ var _Abstract_Vectors_Vector3Like__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Abstract/Vectors/Vector3Like */ "../../libs/amodx/math/dist/Abstract/Vectors/Vector3Like.js");

class BoundingBox {
    min;
    max;
    size = _Abstract_Vectors_Vector3Like__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    centroid = _Abstract_Vectors_Vector3Like__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    volume = 0;
    constructor(min = _Abstract_Vectors_Vector3Like__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(), max = _Abstract_Vectors_Vector3Like__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create()) {
        this.min = min;
        this.max = max;
        this.setMinMax(min, max);
    }
    setMinMax(min, max) {
        this.min.x = min.x;
        this.min.y = min.y;
        this.min.z = min.z;
        this.max.x = max.x;
        this.max.y = max.y;
        this.max.z = max.z;
        this.size.x = this.max.x - this.min.x;
        this.size.y = this.max.y - this.min.y;
        this.size.z = this.max.z - this.min.z;
        this._calculateVolume();
        this._calculateCentroid();
    }
    setSize(size) {
        this.size.x = size.x;
        this.size.y = size.y;
        this.size.z = size.z;
        this._calculateVolume();
        this._updateMax();
        this._calculateCentroid();
    }
    setMinPositionAndSize(position, size) {
        this.min.x = position.x;
        this.min.y = position.y;
        this.min.z = position.z;
        this.size.x = size.x;
        this.size.y = size.y;
        this.size.z = size.z;
        this._calculateVolume();
        this._updateMax();
        this._calculateCentroid();
    }
    /**Sets the min position and then sets the max based off the size. */
    setMinPosition(position) {
        this.min.x = position.x;
        this.min.y = position.y;
        this.min.z = position.z;
        this._updateMax();
        this._calculateCentroid();
    }
    intersectsPoint(point) {
        return this.intersectsXYZ(point.x, point.y, point.z);
    }
    intersectsXYZ(x, y, z) {
        if (x < this.min.x ||
            y < this.min.y ||
            z < this.min.z ||
            x > this.max.x ||
            y > this.max.y ||
            z > this.max.z)
            return false;
        return true;
    }
    rayIntersectionFromWithin(origin, direction, length = Infinity) {
        let t = Infinity;
        if (direction.x > 0)
            t = Math.min(t, (this.max.x - origin.x) / direction.x);
        else if (direction.x < 0)
            t = Math.min(t, (this.min.x - origin.x) / direction.x);
        if (direction.y > 0)
            t = Math.min(t, (this.max.y - origin.y) / direction.y);
        else if (direction.y < 0)
            t = Math.min(t, (this.min.y - origin.y) / direction.y);
        if (direction.z > 0)
            t = Math.min(t, (this.max.z - origin.z) / direction.z);
        else if (direction.z < 0)
            t = Math.min(t, (this.min.z - origin.z) / direction.z);
        if (!isFinite(t) || t < 0 || t > length)
            return Infinity;
        return t;
    }
    rayIntersection(origin, direction, length = Infinity) {
        const keys = _Abstract_Vectors_Vector3Like__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Keys();
        let tmin = -Infinity;
        let tmax = Infinity;
        for (let i = 0; i < 3; i++) {
            const axis = keys[i];
            const o = origin[axis];
            const d = direction[axis];
            const mn = this.min[axis];
            const mx = this.max[axis];
            if (d === 0) {
                if (o < mn || o > mx)
                    return Infinity;
                continue;
            }
            let t1 = (mn - o) / d;
            let t2 = (mx - o) / d;
            if (t1 > t2) {
                const tmp = t1;
                t1 = t2;
                t2 = tmp;
            }
            if (t1 > tmin)
                tmin = t1;
            if (t2 < tmax)
                tmax = t2;
            if (tmax < tmin)
                return Infinity;
        }
        if (tmax < 0)
            return Infinity;
        if (tmin >= 0) {
            if (tmin > length)
                return Infinity;
            return tmin;
        }
        return 0;
    }
    intersectsMinMax(min, max) {
        if (this.max.x < min.x || this.min.x > max.x)
            return false;
        if (this.max.y < min.y || this.min.y > max.y)
            return false;
        if (this.max.z < min.z || this.min.z > max.z)
            return false;
        return true;
    }
    _calculateCentroid() {
        this.centroid.x = (this.min.x + this.max.x) / 2;
        this.centroid.y = (this.min.y + this.max.y) / 2;
        this.centroid.z = (this.min.z + this.max.z) / 2;
    }
    _updateMax() {
        this.max.x = this.min.x + this.size.x;
        this.max.y = this.min.y + this.size.y;
        this.max.z = this.min.z + this.size.z;
    }
    _calculateVolume() {
        this.volume = this.size.x * this.size.y * this.size.z;
    }
    getMinMax() {
        return this;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Shapes/Circle.js"
/*!***************************************************!*\
  !*** ../../libs/amodx/math/dist/Shapes/Circle.js ***!
  \***************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Circle: () => (/* binding */ Circle)
/* harmony export */ });
/* harmony import */ var _Abstract_Vectors_Vector2Like__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Abstract/Vectors/Vector2Like */ "../../libs/amodx/math/dist/Abstract/Vectors/Vector2Like.js");

class Circle {
    center;
    radius;
    static Create(center = _Abstract_Vectors_Vector2Like__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Create(), radius = 1) {
        return new Circle(center, radius);
    }
    static IsPointInsideCircle(point, circle) {
        const dx = point.x - circle.center.x;
        const dy = point.y - circle.center.y;
        const distanceSquared = dx * dx + dy * dy;
        return distanceSquared <= circle.radius * circle.radius;
    }
    static IsSquareInsideCircle(square, circle) {
        const halfSide = square.sideLength / 2;
        const topLeft = {
            x: square.center.x - halfSide,
            y: square.center.y - halfSide,
        };
        const topRight = {
            x: square.center.x + halfSide,
            y: square.center.y - halfSide,
        };
        const bottomLeft = {
            x: square.center.x - halfSide,
            y: square.center.y + halfSide,
        };
        const bottomRight = {
            x: square.center.x + halfSide,
            y: square.center.y + halfSide,
        };
        return (this.IsPointInsideCircle(topLeft, circle) &&
            this.IsPointInsideCircle(topRight, circle) &&
            this.IsPointInsideCircle(bottomLeft, circle) &&
            this.IsPointInsideCircle(bottomRight, circle));
    }
    static IsSquareInsideOrTouchingCircle(square, circle) {
        const halfSide = square.sideLength / 2;
        const topLeft = {
            x: square.center.x - halfSide,
            y: square.center.y - halfSide,
        };
        const topRight = {
            x: square.center.x + halfSide,
            y: square.center.y - halfSide,
        };
        const bottomLeft = {
            x: square.center.x - halfSide,
            y: square.center.y + halfSide,
        };
        const bottomRight = {
            x: square.center.x + halfSide,
            y: square.center.y + halfSide,
        };
        return (this.IsPointInsideCircle(topLeft, circle) ||
            this.IsPointInsideCircle(topRight, circle) ||
            this.IsPointInsideCircle(bottomLeft, circle) ||
            this.IsPointInsideCircle(bottomRight, circle));
    }
    constructor(center = _Abstract_Vectors_Vector2Like__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Create(), radius = 1) {
        this.center = center;
        this.radius = radius;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Shapes/Square.js"
/*!***************************************************!*\
  !*** ../../libs/amodx/math/dist/Shapes/Square.js ***!
  \***************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Square: () => (/* binding */ Square)
/* harmony export */ });
/* harmony import */ var _Abstract_Vectors_Vector2Like__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Abstract/Vectors/Vector2Like */ "../../libs/amodx/math/dist/Abstract/Vectors/Vector2Like.js");

class Square {
    center;
    sideLength;
    static Create(center = _Abstract_Vectors_Vector2Like__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Create(), sideLength = 1) {
        return new Square(center, sideLength);
    }
    constructor(center = _Abstract_Vectors_Vector2Like__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Create(), sideLength = 1) {
        this.center = center;
        this.sideLength = sideLength;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Shapes/index.js"
/*!**************************************************!*\
  !*** ../../libs/amodx/math/dist/Shapes/index.js ***!
  \**************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Circle: () => (/* reexport safe */ _Circle__WEBPACK_IMPORTED_MODULE_1__.Circle),
/* harmony export */   Square: () => (/* reexport safe */ _Square__WEBPACK_IMPORTED_MODULE_0__.Square)
/* harmony export */ });
/* harmony import */ var _Square__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Square */ "../../libs/amodx/math/dist/Shapes/Square.js");
/* harmony import */ var _Circle__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Circle */ "../../libs/amodx/math/dist/Shapes/Circle.js");




/***/ },

/***/ "../../libs/amodx/math/dist/Vectors/Functions/Distance2d.js"
/*!******************************************************************!*\
  !*** ../../libs/amodx/math/dist/Vectors/Functions/Distance2d.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Distance2D: () => (/* binding */ Distance2D)
/* harmony export */ });
function Distance2D(x1, x2, y1, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
}


/***/ },

/***/ "../../libs/amodx/math/dist/Vectors/Functions/Distance3d.js"
/*!******************************************************************!*\
  !*** ../../libs/amodx/math/dist/Vectors/Functions/Distance3d.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Distance3D: () => (/* binding */ Distance3D)
/* harmony export */ });
function Distance3D(x1, y1, z1, x2, y2, z2) {
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2);
}


/***/ },

/***/ "../../libs/amodx/math/dist/Vectors/Functions/DistnaceSort.js"
/*!********************************************************************!*\
  !*** ../../libs/amodx/math/dist/Vectors/Functions/DistnaceSort.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Vec3ArrayDistanceSort: () => (/* binding */ Vec3ArrayDistanceSort)
/* harmony export */ });
/* harmony import */ var _Distance3d_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Distance3d.js */ "../../libs/amodx/math/dist/Vectors/Functions/Distance3d.js");

function Vec3ArrayDistanceSort(origin, array) {
    return array.sort((a, b) => {
        const aDistance = (0,_Distance3d_js__WEBPACK_IMPORTED_MODULE_0__.Distance3D)(a[0], a[1], a[2], origin[0], origin[1], origin[2]);
        const bDistance = (0,_Distance3d_js__WEBPACK_IMPORTED_MODULE_0__.Distance3D)(b[0], b[1], b[2], origin[0], origin[1], origin[2]);
        return aDistance - bDistance;
    });
}


/***/ },

/***/ "../../libs/amodx/math/dist/Vectors/Functions/LerpVec3.js"
/*!****************************************************************!*\
  !*** ../../libs/amodx/math/dist/Vectors/Functions/LerpVec3.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LerpVec3Array: () => (/* binding */ LerpVec3Array)
/* harmony export */ });
const lerpedVec3 = [0, 0, 0];
function LerpVec3Array(start, end, alpha) {
    lerpedVec3[0] = start[0] + alpha * (end[0] - start[0]);
    lerpedVec3[1] = start[1] + alpha * (end[1] - start[1]);
    lerpedVec3[2] = start[2] + alpha * (end[2] - start[2]);
    return lerpedVec3;
}


/***/ },

/***/ "../../libs/amodx/math/dist/Vectors/Functions/index.js"
/*!*************************************************************!*\
  !*** ../../libs/amodx/math/dist/Vectors/Functions/index.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Distance2D: () => (/* reexport safe */ _Distance2d__WEBPACK_IMPORTED_MODULE_0__.Distance2D),
/* harmony export */   Distance3D: () => (/* reexport safe */ _Distance3d__WEBPACK_IMPORTED_MODULE_1__.Distance3D),
/* harmony export */   LerpVec3Array: () => (/* reexport safe */ _LerpVec3__WEBPACK_IMPORTED_MODULE_3__.LerpVec3Array),
/* harmony export */   Vec3ArrayDistanceSort: () => (/* reexport safe */ _DistnaceSort__WEBPACK_IMPORTED_MODULE_2__.Vec3ArrayDistanceSort)
/* harmony export */ });
/* harmony import */ var _Distance2d__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Distance2d */ "../../libs/amodx/math/dist/Vectors/Functions/Distance2d.js");
/* harmony import */ var _Distance3d__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Distance3d */ "../../libs/amodx/math/dist/Vectors/Functions/Distance3d.js");
/* harmony import */ var _DistnaceSort__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./DistnaceSort */ "../../libs/amodx/math/dist/Vectors/Functions/DistnaceSort.js");
/* harmony import */ var _LerpVec3__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./LerpVec3 */ "../../libs/amodx/math/dist/Vectors/Functions/LerpVec3.js");






/***/ },

/***/ "../../libs/amodx/math/dist/Vectors/index.js"
/*!***************************************************!*\
  !*** ../../libs/amodx/math/dist/Vectors/index.js ***!
  \***************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Distance2D: () => (/* reexport safe */ _Functions_index__WEBPACK_IMPORTED_MODULE_0__.Distance2D),
/* harmony export */   Distance3D: () => (/* reexport safe */ _Functions_index__WEBPACK_IMPORTED_MODULE_0__.Distance3D),
/* harmony export */   LerpVec3Array: () => (/* reexport safe */ _Functions_index__WEBPACK_IMPORTED_MODULE_0__.LerpVec3Array),
/* harmony export */   Vec3ArrayDistanceSort: () => (/* reexport safe */ _Functions_index__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayDistanceSort)
/* harmony export */ });
/* harmony import */ var _Functions_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Functions/index */ "../../libs/amodx/math/dist/Vectors/Functions/index.js");



/***/ },

/***/ "../../libs/amodx/math/dist/Volumes/Indexing/Flat2DIndex.js"
/*!******************************************************************!*\
  !*** ../../libs/amodx/math/dist/Volumes/Indexing/Flat2DIndex.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Flat2DIndex: () => (/* binding */ Flat2DIndex)
/* harmony export */ });
class Flat2DIndex {
    _getIndex;
    _getXY;
    position;
    bounds;
    constructor(_getIndex, _getXY) {
        this._getIndex = _getIndex;
        this._getXY = _getXY;
        this.position = [0, 0];
        this.bounds = [1, 1];
    }
    static GetXYOrder() {
        return new Flat2DIndex((position, bounds) => position[0] + position[1] * bounds[0], (index, bounds, position) => {
            position[1] = Math.floor(index / bounds[0]);
            position[0] = Math.floor(index % bounds[0]);
        });
    }
    get size() {
        return this.bounds[0] * this.bounds[1];
    }
    getIndex(position) {
        return this._getIndex(position, this.bounds);
    }
    getIndexVec2Array(position) {
        this.position[0] = position[0];
        this.position[1] = position[1];
        return this._getIndex(this.position, this.bounds);
    }
    getIndexXY(x, y) {
        this.position[0] = x;
        this.position[1] = y;
        return this._getIndex(this.position, this.bounds);
    }
    output = [0, 0];
    getXY(index) {
        this._getXY(index, this.bounds, this.output);
        return this.output;
    }
    getBounds() {
        return this.bounds;
    }
    setBounds(x, y) {
        this.bounds[0] = x;
        this.bounds[1] = y;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Volumes/Indexing/Flat3DIndex.js"
/*!******************************************************************!*\
  !*** ../../libs/amodx/math/dist/Volumes/Indexing/Flat3DIndex.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Flat3DIndex: () => (/* binding */ Flat3DIndex)
/* harmony export */ });
class Flat3DIndex {
    _getIndex;
    _getXYZ;
    position;
    bounds;
    constructor(_getIndex, _getXYZ) {
        this._getIndex = _getIndex;
        this._getXYZ = _getXYZ;
        this.position = [0, 0, 0];
        this.bounds = [1, 1, 1];
    }
    static GetXZYOrder() {
        return new Flat3DIndex((position, bounds) => position[0] +
            position[2] * bounds[0] +
            position[1] * bounds[0] * bounds[2], (index, bounds, position) => {
            position[1] = Math.floor(index / (bounds[0] * bounds[2]));
            position[2] = Math.floor((index % (bounds[0] * bounds[2])) / bounds[0]);
            position[0] = Math.floor(index % bounds[0]);
        });
    }
    static GetXYZOrder() {
        return new Flat3DIndex((position, bounds) => position[0] +
            position[1] * bounds[0] +
            position[2] * bounds[0] * bounds[1], (index, bounds, position) => {
            position[2] = Math.floor(index / (bounds[0] * bounds[1]));
            position[1] = Math.floor((index % (bounds[0] * bounds[1])) / bounds[0]);
            position[0] = Math.floor(index % bounds[0]);
        });
    }
    static GetYXZOrder() {
        return new Flat3DIndex((position, bounds) => position[1] + bounds[1] * (position[0] + bounds[0] * position[2]), (index, bounds, position) => {
            position[2] = Math.floor(index / (bounds[0] * bounds[1]));
            position[0] = Math.floor((index % (bounds[0] * bounds[1])) / bounds[1]);
            position[1] = index % bounds[1];
        });
    }
    get size() {
        return this.bounds[0] * this.bounds[1] * this.bounds[2];
    }
    getIndex(position) {
        return this._getIndex(position, this.bounds);
    }
    getIndexVec3Array(position) {
        this.position[0] = position[0];
        this.position[1] = position[1];
        this.position[2] = position[2];
        return this._getIndex(this.position, this.bounds);
    }
    getIndexXYZ(x, y, z) {
        this.position[0] = x;
        this.position[1] = y;
        this.position[2] = z;
        return this._getIndex(this.position, this.bounds);
    }
    getIndexVec3(position) {
        this.position[0] = position.x;
        this.position[1] = position.y;
        this.position[2] = position.z;
        return this._getIndex(this.position, this.bounds);
    }
    output = [0, 0, 0];
    getXYZ(index) {
        this._getXYZ(index, this.bounds, this.output);
        return this.output;
    }
    getBounds() {
        return this.bounds;
    }
    setBounds(x, y, z) {
        this.bounds[0] = x;
        this.bounds[1] = y;
        this.bounds[2] = z;
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Volumes/Indexing/index.js"
/*!************************************************************!*\
  !*** ../../libs/amodx/math/dist/Volumes/Indexing/index.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Flat2DIndex: () => (/* reexport safe */ _Flat2DIndex__WEBPACK_IMPORTED_MODULE_0__.Flat2DIndex),
/* harmony export */   Flat3DIndex: () => (/* reexport safe */ _Flat3DIndex__WEBPACK_IMPORTED_MODULE_1__.Flat3DIndex)
/* harmony export */ });
/* harmony import */ var _Flat2DIndex__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Flat2DIndex */ "../../libs/amodx/math/dist/Volumes/Indexing/Flat2DIndex.js");
/* harmony import */ var _Flat3DIndex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Flat3DIndex */ "../../libs/amodx/math/dist/Volumes/Indexing/Flat3DIndex.js");




/***/ },

/***/ "../../libs/amodx/math/dist/Volumes/Traverse.js"
/*!******************************************************!*\
  !*** ../../libs/amodx/math/dist/Volumes/Traverse.js ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Traverse: () => (/* binding */ Traverse)
/* harmony export */ });
class Traverse {
    static ForEachFromToVec2(start, end, step, run) {
        const xStep = start[0] < end[0] ? step : -step;
        const yStep = start[1] < end[1] ? step : -step;
        for (let x = start[0]; xStep > 0 ? x <= end[0] : x >= end[0]; x += xStep) {
            for (let y = start[1]; yStep > 0 ? y <= end[1] : y >= end[1]; y += yStep) {
                run(x, y);
            }
        }
    }
    static *FromToVec2(start, end, step) {
        const xStep = start[0] < end[0] ? step : -step;
        const yStep = start[1] < end[1] ? step : -step;
        for (let x = start[0]; xStep > 0 ? x <= end[0] : x >= end[0]; x += xStep) {
            for (let y = start[1]; yStep > 0 ? y <= end[1] : y >= end[1]; y += yStep) {
                yield { x, y };
            }
        }
    }
    static ForEachFromToVec3(start, end, step, run) {
        const xStep = start[0] < end[0] ? step : -step;
        const yStep = start[1] < end[1] ? step : -step;
        const zStep = start[2] < end[2] ? step : -step;
        for (let x = start[0]; xStep > 0 ? x <= end[0] : x >= end[0]; x += xStep) {
            for (let y = start[1]; yStep > 0 ? y <= end[1] : y >= end[1]; y += yStep) {
                for (let z = start[2]; zStep > 0 ? z <= end[2] : z >= end[2]; z += zStep) {
                    run(x, y, z);
                }
            }
        }
    }
    static *FromToVec3(start, end, step) {
        const xStep = start[0] < end[0] ? step : -step;
        const yStep = start[1] < end[1] ? step : -step;
        const zStep = start[2] < end[2] ? step : -step;
        for (let x = start[0]; xStep > 0 ? x <= end[0] : x >= end[0]; x += xStep) {
            for (let y = start[1]; yStep > 0 ? y <= end[1] : y >= end[1]; y += yStep) {
                for (let z = start[2]; zStep > 0 ? z <= end[2] : z >= end[2]; z += zStep) {
                    yield { x, y, z };
                }
            }
        }
    }
}


/***/ },

/***/ "../../libs/amodx/math/dist/Volumes/index.js"
/*!***************************************************!*\
  !*** ../../libs/amodx/math/dist/Volumes/index.js ***!
  \***************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Flat2DIndex: () => (/* reexport safe */ _Indexing_index_js__WEBPACK_IMPORTED_MODULE_0__.Flat2DIndex),
/* harmony export */   Flat3DIndex: () => (/* reexport safe */ _Indexing_index_js__WEBPACK_IMPORTED_MODULE_0__.Flat3DIndex),
/* harmony export */   Traverse: () => (/* reexport safe */ _Traverse_js__WEBPACK_IMPORTED_MODULE_1__.Traverse)
/* harmony export */ });
/* harmony import */ var _Indexing_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Indexing/index.js */ "../../libs/amodx/math/dist/Volumes/Indexing/index.js");
/* harmony import */ var _Traverse_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Traverse.js */ "../../libs/amodx/math/dist/Volumes/Traverse.js");




/***/ },

/***/ "../../libs/amodx/math/dist/index.js"
/*!*******************************************!*\
  !*** ../../libs/amodx/math/dist/index.js ***!
  \*******************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AMath: () => (/* reexport safe */ _AMath__WEBPACK_IMPORTED_MODULE_5__.AMath),
/* harmony export */   Circle: () => (/* reexport safe */ _Shapes_index__WEBPACK_IMPORTED_MODULE_4__.Circle),
/* harmony export */   CompassAngles: () => (/* reexport safe */ _Directions__WEBPACK_IMPORTED_MODULE_6__.CompassAngles),
/* harmony export */   CompassAnglesMap: () => (/* reexport safe */ _Directions__WEBPACK_IMPORTED_MODULE_6__.CompassAnglesMap),
/* harmony export */   CompassDirections: () => (/* reexport safe */ _Directions__WEBPACK_IMPORTED_MODULE_6__.CompassDirections),
/* harmony export */   Directions: () => (/* reexport safe */ _Directions__WEBPACK_IMPORTED_MODULE_6__.Directions),
/* harmony export */   Distance2D: () => (/* reexport safe */ _Vectors_index__WEBPACK_IMPORTED_MODULE_2__.Distance2D),
/* harmony export */   Distance3D: () => (/* reexport safe */ _Vectors_index__WEBPACK_IMPORTED_MODULE_2__.Distance3D),
/* harmony export */   Flat2DIndex: () => (/* reexport safe */ _Volumes_index__WEBPACK_IMPORTED_MODULE_3__.Flat2DIndex),
/* harmony export */   Flat3DIndex: () => (/* reexport safe */ _Volumes_index__WEBPACK_IMPORTED_MODULE_3__.Flat3DIndex),
/* harmony export */   LerpVec3Array: () => (/* reexport safe */ _Vectors_index__WEBPACK_IMPORTED_MODULE_2__.LerpVec3Array),
/* harmony export */   Matrix2x2Like: () => (/* reexport safe */ _Abstract_index__WEBPACK_IMPORTED_MODULE_1__.Matrix2x2Like),
/* harmony export */   Matrix3x3Like: () => (/* reexport safe */ _Abstract_index__WEBPACK_IMPORTED_MODULE_1__.Matrix3x3Like),
/* harmony export */   Matrix4x4Like: () => (/* reexport safe */ _Abstract_index__WEBPACK_IMPORTED_MODULE_1__.Matrix4x4Like),
/* harmony export */   Square: () => (/* reexport safe */ _Shapes_index__WEBPACK_IMPORTED_MODULE_4__.Square),
/* harmony export */   Traverse: () => (/* reexport safe */ _Volumes_index__WEBPACK_IMPORTED_MODULE_3__.Traverse),
/* harmony export */   Vec2ArrayLike: () => (/* reexport safe */ _Abstract_index__WEBPACK_IMPORTED_MODULE_1__.Vec2ArrayLike),
/* harmony export */   Vec3ArrayDistanceSort: () => (/* reexport safe */ _Vectors_index__WEBPACK_IMPORTED_MODULE_2__.Vec3ArrayDistanceSort),
/* harmony export */   Vec3ArrayLike: () => (/* reexport safe */ _Abstract_index__WEBPACK_IMPORTED_MODULE_1__.Vec3ArrayLike),
/* harmony export */   Vec4ArrayLike: () => (/* reexport safe */ _Abstract_index__WEBPACK_IMPORTED_MODULE_1__.Vec4ArrayLike),
/* harmony export */   Vector2Like: () => (/* reexport safe */ _Abstract_index__WEBPACK_IMPORTED_MODULE_1__.Vector2Like),
/* harmony export */   Vector3Like: () => (/* reexport safe */ _Abstract_index__WEBPACK_IMPORTED_MODULE_1__.Vector3Like),
/* harmony export */   Vector4Like: () => (/* reexport safe */ _Abstract_index__WEBPACK_IMPORTED_MODULE_1__.Vector4Like)
/* harmony export */ });
/* harmony import */ var _Abstract_Vectors_Vector_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Abstract/Vectors/Vector.types */ "../../libs/amodx/math/dist/Abstract/Vectors/Vector.types.js");
/* harmony import */ var _Abstract_index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Abstract/index */ "../../libs/amodx/math/dist/Abstract/index.js");
/* harmony import */ var _Vectors_index__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Vectors/index */ "../../libs/amodx/math/dist/Vectors/index.js");
/* harmony import */ var _Volumes_index__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Volumes/index */ "../../libs/amodx/math/dist/Volumes/index.js");
/* harmony import */ var _Shapes_index__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Shapes/index */ "../../libs/amodx/math/dist/Shapes/index.js");
/* harmony import */ var _AMath__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./AMath */ "../../libs/amodx/math/dist/AMath.js");
/* harmony import */ var _Directions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Directions */ "../../libs/amodx/math/dist/Directions.js");









/***/ },

/***/ "../../libs/amodx/threads/dist/Internal/InternalTasks.js"
/*!***************************************************************!*\
  !*** ../../libs/amodx/threads/dist/Internal/InternalTasks.js ***!
  \***************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InternalTasks: () => (/* binding */ InternalTasks),
/* harmony export */   MessageCursors: () => (/* binding */ MessageCursors)
/* harmony export */ });
/* harmony import */ var _Messages_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Messages.js */ "../../libs/amodx/threads/dist/Internal/Messages.js");
/* harmony import */ var _Threads_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Threads.js */ "../../libs/amodx/threads/dist/Threads.js");
/* harmony import */ var _Threads_Thread_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Threads/Thread.js */ "../../libs/amodx/threads/dist/Threads/Thread.js");
/* harmony import */ var _Thread_types_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Thread.types.js */ "../../libs/amodx/threads/dist/Thread.types.js");




const tempTransfer = [];
function hashMurmur3(key, seed = 0) {
    let h = seed ^ key.length;
    for (let i = 0; i < key.length; i++) {
        let k = key.charCodeAt(i);
        k = Math.imul(k, 0xcc9e2d51);
        k = (k << 15) | (k >>> 17);
        k = Math.imul(k, 0x1b873593);
        h ^= k;
        h = (h << 13) | (h >>> 19);
        h = Math.imul(h, 5) + 0xe6546b64;
    }
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b);
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35);
    h ^= h >>> 16;
    return h >>> 0; // Convert to uint32
}
let count = 0;
class BinaryTaskPool {
    pooled = new Map();
    get(size) {
        return !this.pooled.get(size)?.length
            ? new ArrayBuffer(_Thread_types_js__WEBPACK_IMPORTED_MODULE_3__.BinaryTaskType.HeaderSize + size)
            : this.pooled.get(size).shift();
    }
    return(buffer) {
        const size = buffer.byteLength - _Thread_types_js__WEBPACK_IMPORTED_MODULE_3__.BinaryTaskType.HeaderSize;
        let pooled = this.pooled.get(size);
        if (!pooled) {
            pooled = [];
            this.pooled.set(size, pooled);
        }
        pooled.push(buffer);
    }
}
class InternalTasks {
    static _tasks = new Map();
    static _binryTasks = new Map();
    static _taskMap = new Map();
    static _taskPalette = new Map();
    static _taskRecord = new Map();
    static _taskPools = new BinaryTaskPool();
    static _waiting = new Map();
    static registerTask(id, run) {
        InternalTasks._tasks.set(id, run);
    }
    static getHashedTaskId(id) {
        if (this._taskPalette.has(id))
            return this._taskPalette.get(id);
        const value = hashMurmur3(id);
        this._taskPalette.set(id, value);
        this._taskRecord.set(value, id);
        return value;
    }
    static registerBinaryTask(options, run) {
        const id = options.id;
        const hashed = this.getHashedTaskId(id);
        InternalTasks._binryTasks.set(id, run);
        InternalTasks._taskMap.set(hashed, run);
        InternalTasks._taskPalette.set(id, hashed);
        InternalTasks._taskRecord.set(hashed, id);
    }
    static getTasks(id) {
        const tasks = this._tasks.get(id);
        if (!tasks)
            return false;
        return tasks;
    }
    static runInternal(data, thread, event) {
        if (data instanceof ArrayBuffer) {
            const view = new DataView(data);
            runBinaryTask(view, thread, event);
            return;
        }
        if (!Array.isArray(data)) {
            console.warn("Threads: Unkown data sent: ", data);
            return;
        }
        const tasks = MessageFunctions[data[0]];
        if (!tasks)
            return;
        tasks(data, thread, event);
    }
    static getPromiseId() {
        count++;
        return count;
    }
    static addPromiseTakss(tasksId, tasksRequestsId, onDone) {
        let requestsMap = this._waiting.get(tasksId);
        if (!requestsMap) {
            requestsMap = new Map();
            this._waiting.set(tasksId, requestsMap);
        }
        requestsMap.set(tasksRequestsId, onDone);
    }
    static completePromiseTasks(tasksId, tasksRequestsId, data) {
        let requestsMap = this._waiting.get(tasksId);
        if (!requestsMap)
            return;
        const run = requestsMap.get(tasksRequestsId);
        requestsMap.delete(tasksRequestsId);
        if (!run)
            return;
        run(data);
    }
}
const binaryTaskType = new _Thread_types_js__WEBPACK_IMPORTED_MODULE_3__.BinaryTaskType();
function runBinaryTask(view, thread, event) {
    binaryTaskType.setView(view);
    if (binaryTaskType.taskType == _Thread_types_js__WEBPACK_IMPORTED_MODULE_3__.BinaryTaskTypes.Internal) {
        if (binaryTaskType.taskId == _Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.completeTasks) {
            const trueTaskId = InternalTasks._taskRecord.get(binaryTaskType.meta);
            InternalTasks.completePromiseTasks(trueTaskId, binaryTaskType.promiseId, view);
            InternalTasks._taskPools.return(view.buffer);
        }
        return;
    }
    const id = binaryTaskType.taskId;
    const task = InternalTasks._taskMap.get(id);
    if (!task)
        throw new Error(`Could not find task for binary task ${id} ${InternalTasks._taskRecord.get(id)}`);
    const promiseId = view.getUint32(4);
    const taskReturn = task(view, thread, event);
    //not expecting a return
    if (promiseId < 0)
        return;
    if (taskReturn instanceof Promise) {
        return taskReturn.then(() => {
            completeBinaryTask(view, thread);
        });
    }
    completeBinaryTask(view, thread);
}
function completeBinaryTask(view, thread) {
    binaryTaskType.setView(view);
    binaryTaskType.taskType = _Thread_types_js__WEBPACK_IMPORTED_MODULE_3__.BinaryTaskTypes.Internal;
    binaryTaskType.meta = binaryTaskType.taskId;
    binaryTaskType.taskId = _Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.completeTasks;
    tempTransfer[0] = view.buffer;
    thread.sendMessage(view.buffer, tempTransfer);
    tempTransfer[0] = null;
}
function completeTask(thread, tasksId, promiseId, taskReturnData) {
    let returnData = null;
    let transfers = null;
    if (Array.isArray(taskReturnData)) {
        returnData = taskReturnData[0];
        transfers = taskReturnData[1];
    }
    MessageCursors.completeTasks[1] = tasksId;
    MessageCursors.completeTasks[2] = promiseId;
    MessageCursors.completeTasks[3] = returnData;
    thread.sendMessage(MessageCursors.completeTasks, transfers);
    MessageCursors.completeTasks[3] = null;
}
const messageFunction = (m) => m;
const MessageFunctions = {
    [_Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.connectPort]: messageFunction((data, thread, event) => {
        const threadName = data[1];
        const threadManager = data[2];
        let port;
        if (_Threads_js__WEBPACK_IMPORTED_MODULE_1__.Threads.environment == "browser") {
            port = event.ports[0];
        }
        else {
            port = data[3];
        }
        if (threadManager == "worker") {
            const thread = _Threads_js__WEBPACK_IMPORTED_MODULE_1__.Threads.getThread(threadName);
            if (thread)
                thread.setPort(port);
        }
        if (threadManager != "worker") {
            const thread = _Threads_js__WEBPACK_IMPORTED_MODULE_1__.Threads.getThreadPool(threadManager);
            if (thread)
                thread.addPort(port);
        }
    }),
    [_Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.setReady]: messageFunction((data, thread) => {
        _Threads_Thread_js__WEBPACK_IMPORTED_MODULE_2__.Thread.readySet.add(thread);
        thread.name = data[1];
        thread.index = data[2];
    }),
    [_Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.runTask]: messageFunction((data, thread, event) => {
        const tasksId = data[1];
        const takss = InternalTasks.getTasks(tasksId);
        if (!takss) {
            console.warn(`Tried running task ${tasksId} | Thread ${_Threads_js__WEBPACK_IMPORTED_MODULE_1__.Threads.threadName} | Origin Thread ${thread.name}`);
            return;
        }
        const promiseId = data[2];
        const runData = data[3];
        const taskReturn = takss(runData, thread, event);
        //not expecting a return
        if (promiseId < 0)
            return;
        if (taskReturn instanceof Promise) {
            return taskReturn.then((taskReturnData) => {
                completeTask(thread, tasksId, promiseId, taskReturnData);
            });
        }
        completeTask(thread, tasksId, promiseId, taskReturn);
    }),
    [_Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.completeTasks]: messageFunction((data, thread) => {
        const tasksId = data[1];
        const promiseId = data[2];
        const tasksData = data[3];
        InternalTasks.completePromiseTasks(tasksId, promiseId, tasksData);
    }),
    [_Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.checkTasks]: messageFunction((data, thread) => {
        MessageCursors.cehckTasksResult[1] = InternalTasks.getTasks(data[1])
            ? true
            : false;
        MessageCursors.cehckTasksResult[2] = data[2];
        thread.sendMessage(MessageCursors.cehckTasksResult);
    }),
    [_Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.checkTasksResult]: messageFunction((data) => {
        const result = data[1];
        const promiseId = data[2];
        InternalTasks.completePromiseTasks("tasks-check", promiseId, result);
    }),
};
const MessageCursors = {
    runTask: [_Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.runTask, "", 0, null],
    completeTasks: [
        _Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.completeTasks,
        "",
        0,
        null,
    ],
    checkTasks: [_Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.checkTasks, "", 0],
    cehckTasksResult: [
        _Messages_js__WEBPACK_IMPORTED_MODULE_0__.ThreadsInternalMessageIds.checkTasksResult,
        false,
        0,
    ],
};


/***/ },

/***/ "../../libs/amodx/threads/dist/Internal/Messages.js"
/*!**********************************************************!*\
  !*** ../../libs/amodx/threads/dist/Internal/Messages.js ***!
  \**********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ThreadsInternalMessageIds: () => (/* binding */ ThreadsInternalMessageIds)
/* harmony export */ });
var ThreadsInternalMessageIds;
(function (ThreadsInternalMessageIds) {
    ThreadsInternalMessageIds[ThreadsInternalMessageIds["setReady"] = 0] = "setReady";
    ThreadsInternalMessageIds[ThreadsInternalMessageIds["connectPort"] = 1] = "connectPort";
    ThreadsInternalMessageIds[ThreadsInternalMessageIds["runTask"] = 2] = "runTask";
    ThreadsInternalMessageIds[ThreadsInternalMessageIds["completeTasks"] = 3] = "completeTasks";
    ThreadsInternalMessageIds[ThreadsInternalMessageIds["checkTasks"] = 4] = "checkTasks";
    ThreadsInternalMessageIds[ThreadsInternalMessageIds["checkTasksResult"] = 5] = "checkTasksResult";
})(ThreadsInternalMessageIds || (ThreadsInternalMessageIds = {}));


/***/ },

/***/ "../../libs/amodx/threads/dist/Thread.types.js"
/*!*****************************************************!*\
  !*** ../../libs/amodx/threads/dist/Thread.types.js ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryTaskType: () => (/* binding */ BinaryTaskType),
/* harmony export */   BinaryTaskTypes: () => (/* binding */ BinaryTaskTypes)
/* harmony export */ });
var BinaryTaskTypes;
(function (BinaryTaskTypes) {
    BinaryTaskTypes[BinaryTaskTypes["Task"] = 0] = "Task";
    BinaryTaskTypes[BinaryTaskTypes["Internal"] = 1] = "Internal";
})(BinaryTaskTypes || (BinaryTaskTypes = {}));
class BinaryTaskType {
    static HeaderSize = 
    //task type
    4 +
        //task id
        4 +
        //promise id
        4 +
        //meta
        4;
    static TaskTypeOffset = 0;
    static TaskIdOffset = 4;
    static PromiseIdOffset = 8;
    static MetaOffset = 12;
    view;
    setView(view) {
        this.view = view;
    }
    get taskType() {
        return this.view.getUint32(BinaryTaskType.TaskTypeOffset);
    }
    set taskType(value) {
        this.view.setUint32(BinaryTaskType.TaskTypeOffset, value);
    }
    get taskId() {
        return this.view.getUint32(BinaryTaskType.TaskIdOffset);
    }
    set taskId(value) {
        this.view.setUint32(BinaryTaskType.TaskIdOffset, value);
    }
    get promiseId() {
        return this.view.getUint32(BinaryTaskType.PromiseIdOffset);
    }
    set promiseId(value) {
        this.view.setUint32(BinaryTaskType.PromiseIdOffset, value);
    }
    get meta() {
        return this.view.getUint32(BinaryTaskType.MetaOffset);
    }
    set meta(value) {
        this.view.setUint32(BinaryTaskType.MetaOffset, value);
    }
    clear() {
        this.taskType = 0;
        this.taskId = 0;
        this.promiseId = 0;
        this.meta = 0;
    }
}


/***/ },

/***/ "../../libs/amodx/threads/dist/Threads.js"
/*!************************************************!*\
  !*** ../../libs/amodx/threads/dist/Threads.js ***!
  \************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Threads: () => (/* binding */ Threads)
/* harmony export */ });
/* harmony import */ var _Threads_Thread_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Threads/Thread.js */ "../../libs/amodx/threads/dist/Threads/Thread.js");
/* harmony import */ var _Threads_ThreadPool_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Threads/ThreadPool.js */ "../../libs/amodx/threads/dist/Threads/ThreadPool.js");
/* harmony import */ var _Thread_types_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Thread.types.js */ "../../libs/amodx/threads/dist/Thread.types.js");
/* harmony import */ var _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Internal/InternalTasks.js */ "../../libs/amodx/threads/dist/Internal/InternalTasks.js");
//classes




let initalized = false;
class Threads {
    static threadNumber = 0;
    static threadName = "unamed-threadcomm-thread";
    static environment = "browser";
    static _threads = new Map();
    static _threadPools = new Map();
    static parent = new _Threads_Thread_js__WEBPACK_IMPORTED_MODULE_0__.Thread("parent", 0);
    static get isInitalized() {
        return initalized;
    }
    static init(threadName, parentPort, threadParentName = "window") {
        this.threadName = threadName;
        this.parent.name = threadParentName;
        this.parent.setPort(parentPort);
        initalized = true;
        this.addThread(this.parent);
    }
    static addThread(thread) {
        this._threads.set(thread.name, thread);
    }
    static createThread(name, mergeObject = {}) {
        const newThread = Object.assign(new _Threads_Thread_js__WEBPACK_IMPORTED_MODULE_0__.Thread(name, 0), mergeObject);
        this._threads.set(name, newThread);
        return newThread;
    }
    static createThreadPool(id) {
        const newThreadPool = new _Threads_ThreadPool_js__WEBPACK_IMPORTED_MODULE_1__.ThreadPool(id);
        this._threadPools.set(id, newThreadPool);
        return newThreadPool;
    }
    static getThread(id) {
        const thread = this._threads.get(id);
        if (!thread)
            return null;
        return thread;
    }
    static getThreadPool(id) {
        const threadPool = this._threadPools.get(id);
        if (!threadPool)
            return null;
        return threadPool;
    }
    static registerTask(id, run) {
        _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks.registerTask(id, run);
    }
    static registerBinaryTask(id, run) {
        _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks.registerBinaryTask(typeof id == "string" ? { id } : id, run);
    }
    static createBinaryTask(byteLength) {
        const buffer = _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks._taskPools.get(byteLength);
        const view = new DataView(buffer);
        binaryTaskType.setView(view);
        binaryTaskType.clear();
        return view;
    }
}
const binaryTaskType = new _Thread_types_js__WEBPACK_IMPORTED_MODULE_2__.BinaryTaskType();
if (
//@ts-ignore
typeof process !== "undefined" &&
    typeof Worker === "undefined" &&
    typeof window === "undefined") {
    Threads.environment = "node";
}


/***/ },

/***/ "../../libs/amodx/threads/dist/Threads/Thread.js"
/*!*******************************************************!*\
  !*** ../../libs/amodx/threads/dist/Threads/Thread.js ***!
  \*******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Thread: () => (/* binding */ Thread)
/* harmony export */ });
/* harmony import */ var _Thread_types_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Thread.types.js */ "../../libs/amodx/threads/dist/Thread.types.js");
/* harmony import */ var _Threads_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Threads.js */ "../../libs/amodx/threads/dist/Threads.js");
/* harmony import */ var _Internal_Messages_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Internal/Messages.js */ "../../libs/amodx/threads/dist/Internal/Messages.js");
/* harmony import */ var _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Internal/InternalTasks.js */ "../../libs/amodx/threads/dist/Internal/InternalTasks.js");




const binaryTaskType = new _Thread_types_js__WEBPACK_IMPORTED_MODULE_0__.BinaryTaskType();
const tempTransfers = [];
class Thread {
    name;
    index;
    threadPoolName;
    static readySet = new Set();
    get isRemoteReady() {
        return Thread.readySet.has(this);
    }
    get isPortSet() {
        return Boolean(this.port);
    }
    port = null;
    _pool = null;
    constructor(name, index, threadPoolName = "worker", threadPool = null) {
        this.name = name;
        this.index = index;
        this.threadPoolName = threadPoolName;
        this._pool = threadPool;
    }
    setPort(port) {
        this.port = port;
        if (_Threads_js__WEBPACK_IMPORTED_MODULE_1__.Threads.environment == "browser") {
            const p = port;
            p.onmessage = (event) => {
                _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks.runInternal(event.data, this, event);
            };
            p.onmessageerror = (event) => {
                console.error(`Error occured in from thread ${this.name}`);
                console.log(event.data);
                console.log(event);
            };
        }
        if (_Threads_js__WEBPACK_IMPORTED_MODULE_1__.Threads.environment == "node") {
            const p = port;
            p.on("message", (data) => {
                _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks.runInternal(data, this, data);
            });
            p.on("error", (data) => {
                console.error(`Error occured in from thread ${this.name}`);
                console.log(data);
            });
        }
        this.sendMessage([
            _Internal_Messages_js__WEBPACK_IMPORTED_MODULE_2__.ThreadsInternalMessageIds.setReady,
            this.name,
            this.index,
        ]);
    }
    sendMessage(data, transfers) {
        if (!this.port) {
            throw new Error(`Cannot send message to thread [${this.name}] port is not set`);
        }
        this.port.postMessage(data, _Threads_js__WEBPACK_IMPORTED_MODULE_1__.Threads.environment == "browser" && transfers ? transfers : undefined);
    }
    connectToThread(otherThread) {
        const channel = new MessageChannel();
        otherThread.sendMessage([
            _Internal_Messages_js__WEBPACK_IMPORTED_MODULE_2__.ThreadsInternalMessageIds.connectPort,
            this.name,
            this.threadPoolName,
            channel.port1,
        ], [channel.port1]);
        this.sendMessage([
            _Internal_Messages_js__WEBPACK_IMPORTED_MODULE_2__.ThreadsInternalMessageIds.connectPort,
            otherThread.name,
            otherThread.threadPoolName,
            channel.port2,
        ], [channel.port2]);
    }
    waitTillTaskExist(id, checkInterval = 50) {
        let readyToGo = false;
        return new Promise((resolve) => {
            const onExist = (exists) => {
                if (readyToGo) {
                    return clearTimeout(t);
                }
                if (exists) {
                    readyToGo = true;
                    resolve(true);
                    clearTimeout(t);
                }
                else {
                    setTimeout(checkIfExists, checkInterval);
                }
            };
            const checkIfExists = () => {
                this.taskExist(id, onExist);
            };
            let t = setTimeout(checkIfExists, checkInterval);
        });
    }
    taskExist(id, onDone) {
        const promiseId = _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks.getPromiseId();
        _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.MessageCursors.checkTasks[1] = id;
        _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.MessageCursors.checkTasks[2] = promiseId;
        _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks.addPromiseTakss("tasks-check", promiseId, (data) => {
            onDone(data);
        });
        this.sendMessage(_Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.MessageCursors.checkTasks);
    }
    runTask(id, data, transfers, onDone) {
        const promiseId = onDone ? _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks.getPromiseId() : -1;
        if (onDone)
            _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks.addPromiseTakss(id, promiseId, onDone);
        _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.MessageCursors.runTask[1] = id;
        _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.MessageCursors.runTask[2] = promiseId;
        _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.MessageCursors.runTask[3] = data;
        this.sendMessage(_Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.MessageCursors.runTask, transfers);
        _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.MessageCursors.runTask[3] = null;
    }
    runTaskAsync(id, data, transfers) {
        return new Promise((resolve) => {
            this.runTask(id, data, transfers, (data) => {
                resolve(data);
            });
        });
    }
    runBinaryTask(id, data, onDone) {
        const promiseId = onDone ? _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks.getPromiseId() : -1;
        if (onDone)
            _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks.addPromiseTakss(id, promiseId, onDone);
        const hashed = _Internal_InternalTasks_js__WEBPACK_IMPORTED_MODULE_3__.InternalTasks.getHashedTaskId(id);
        binaryTaskType.view = data;
        binaryTaskType.taskId = hashed;
        binaryTaskType.promiseId = promiseId;
        tempTransfers[0] = data.buffer;
        this.sendMessage(data.buffer, tempTransfers);
        tempTransfers[0] = null;
    }
    runBinaryTaskAsync(id, data) {
        return new Promise((resolve) => {
            this.runBinaryTask(id, data, (data) => {
                resolve(data);
            });
        });
    }
    waitTillReady() {
        return new Promise((resolve, reject) => {
            const inte = setInterval(() => {
                if (this.isPortSet) {
                    clearInterval(inte);
                    resolve(true);
                }
            }, 1);
        });
    }
    destroy() {
        Thread.readySet.delete(this);
        if (!this.port)
            return;
        if ("terminate" in this.port) {
            this.port.terminate();
        }
    }
}


/***/ },

/***/ "../../libs/amodx/threads/dist/Threads/ThreadPool.js"
/*!***********************************************************!*\
  !*** ../../libs/amodx/threads/dist/Threads/ThreadPool.js ***!
  \***********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ThreadPool: () => (/* binding */ ThreadPool)
/* harmony export */ });
/* harmony import */ var _Thread_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Thread.js */ "../../libs/amodx/threads/dist/Threads/Thread.js");
/* harmony import */ var _Threads_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Threads.js */ "../../libs/amodx/threads/dist/Threads.js");
//classes


class ThreadPool {
    name;
    _totalThreads = 0;
    _currentThread = 0;
    __threads = [];
    constructor(name) {
        this.name = name;
    }
    getThreads() {
        return this.__threads;
    }
    connectToThread(threadToConnectTo) {
        for (const thread of this.__threads) {
            thread.connectToThread(threadToConnectTo);
        }
    }
    destroyAll() {
        for (const thread of this.__threads) {
            thread.destroy();
        }
    }
    isReady() {
        let ready = true;
        for (const thread of this.__threads) {
            if (!thread.isPortSet)
                ready = false;
        }
        return ready;
    }
    waitTillAllAreReady() {
        return new Promise((resolve, reject) => {
            const inte = setInterval(() => {
                if (this.isReady()) {
                    clearInterval(inte);
                    resolve(true);
                }
            }, 1);
        });
    }
    addPort(port) {
        const threadName = `${this.name}-${this._totalThreads}`;
        const thread = new _Thread_js__WEBPACK_IMPORTED_MODULE_0__.Thread(threadName, this._totalThreads, this.name, this);
        thread.index = this._totalThreads;
        _Threads_js__WEBPACK_IMPORTED_MODULE_1__.Threads.addThread(thread);
        thread.setPort(port);
        this.__threads.push(thread);
        this._totalThreads++;
    }
    runTaskForAll(id, data, transfers) {
        for (let i = 0; i < this.__threads.length; i++) {
            this.__threads[i].runTask(id, data, transfers);
        }
    }
    nextThread() {
        return this.__threads[this.__handleCount()];
    }
    runTask(id, data, transfers, onDone, threadNumber, excludeThread) {
        if (typeof threadNumber !== "number") {
            if (this._currentThread == excludeThread) {
                this.__handleCount();
            }
            const thread = this.__threads[this._currentThread];
            thread.runTask(id, data, transfers, onDone);
            return this.__handleCount();
        }
        else {
            const thread = this.__threads[threadNumber];
            thread.runTask(id, data, transfers, onDone);
            return threadNumber;
        }
    }
    runTaskAsync(id, data, transfers, threadNumber, excludeThread) {
        return new Promise((resolve) => {
            this.runTask(id, data, transfers, resolve, threadNumber, excludeThread);
        });
    }
    __handleCount() {
        let countReturn = this._currentThread;
        this._currentThread++;
        if (this._currentThread >= this._totalThreads) {
            this._currentThread = 0;
        }
        return countReturn;
    }
}


/***/ },

/***/ "../../libs/amodx/threads/dist/index.js"
/*!**********************************************!*\
  !*** ../../libs/amodx/threads/dist/index.js ***!
  \**********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryTaskType: () => (/* reexport safe */ _Thread_types_js__WEBPACK_IMPORTED_MODULE_3__.BinaryTaskType),
/* harmony export */   BinaryTaskTypes: () => (/* reexport safe */ _Thread_types_js__WEBPACK_IMPORTED_MODULE_3__.BinaryTaskTypes),
/* harmony export */   Thread: () => (/* reexport safe */ _Threads_Thread_js__WEBPACK_IMPORTED_MODULE_1__.Thread),
/* harmony export */   ThreadPool: () => (/* reexport safe */ _Threads_ThreadPool_js__WEBPACK_IMPORTED_MODULE_2__.ThreadPool),
/* harmony export */   Threads: () => (/* reexport safe */ _Threads_js__WEBPACK_IMPORTED_MODULE_0__.Threads)
/* harmony export */ });
/* harmony import */ var _Threads_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Threads.js */ "../../libs/amodx/threads/dist/Threads.js");
/* harmony import */ var _Threads_Thread_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Threads/Thread.js */ "../../libs/amodx/threads/dist/Threads/Thread.js");
/* harmony import */ var _Threads_ThreadPool_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Threads/ThreadPool.js */ "../../libs/amodx/threads/dist/Threads/ThreadPool.js");
/* harmony import */ var _Thread_types_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Thread.types.js */ "../../libs/amodx/threads/dist/Thread.types.js");






/***/ },

/***/ "../../packages/vlox/dist/Contexts/Base/ThreadManager.js"
/*!***************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Base/ThreadManager.js ***!
  \***************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ThreadManager: () => (/* binding */ ThreadManager)
/* harmony export */ });
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");

class ThreadManager {
    threadMap = new Map();
    _threads = [];
    constructor() {
        self.addEventListener("beforeunload", () => {
            for (const thread of this._threads) {
                if (thread instanceof _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.ThreadPool) {
                    thread.destroyAll();
                }
                if (thread instanceof _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Thread) {
                    thread.destroy();
                }
            }
        });
    }
    setThreadPort(id, ports) {
        const thread = this.getThread(id);
        if (thread instanceof _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.ThreadPool) {
            if (!Array.isArray(ports))
                throw new Error("Thread is a pool and needs an array of ports");
            for (const port of ports) {
                thread.addPort(port);
            }
            return;
        }
        if (thread instanceof _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Thread) {
            if (Array.isArray(ports))
                throw new Error("Thread is a single thread and needs one port.");
            thread.setPort(ports);
        }
    }
    addThread(thread) {
        this.threadMap.set(thread.name, thread);
        this._threads.push(thread);
    }
    getThread(id) {
        const thread = this.threadMap.get(id);
        if (!thread)
            throw new Error(`Thread with id ${id} does not exists`);
        return thread;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Math/WorldIndexing.js"
/*!******************************************************!*\
  !*** ../../packages/vlox/dist/Math/WorldIndexing.js ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CubeHashVec3: () => (/* binding */ CubeHashVec3),
/* harmony export */   CubeHashVec3Array: () => (/* binding */ CubeHashVec3Array),
/* harmony export */   GetYXZOrderArrayIndex: () => (/* binding */ GetYXZOrderArrayIndex),
/* harmony export */   GetYXZOrderArrayPositionVec3: () => (/* binding */ GetYXZOrderArrayPositionVec3),
/* harmony export */   GetYXZOrderArrayPositionVec3Array: () => (/* binding */ GetYXZOrderArrayPositionVec3Array)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");

function CubeHashVec3Array(positionX, positionY, positionZ, xPower2, yPower2, zPower2, positionRef = [0, 0, 0]) {
    positionRef[0] = (positionX >> xPower2) << xPower2;
    positionRef[1] = (positionY >> yPower2) << yPower2;
    positionRef[2] = (positionZ >> zPower2) << zPower2;
    return positionRef;
}
function CubeHashVec3(positionX, positionY, positionZ, xPower2, yPower2, zPower2, positionRef = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create()) {
    positionRef.x = (positionX >> xPower2) << xPower2;
    positionRef.y = (positionY >> yPower2) << yPower2;
    positionRef.z = (positionZ >> zPower2) << zPower2;
    return positionRef;
}
function GetYXZOrderArrayIndex(x, y, z, zPower, // log2(boundsZ)
xzPower // log2(boundsX * boundsZ), precomputed
) {
    return z | (x << zPower) | (y << xzPower);
}
function GetYXZOrderArrayPositionVec3(index, zPower, xzPower, zMask, // boundsZ - 1
xMask, // boundsX - 1
positionRef = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create()) {
    positionRef.z = index & zMask;
    positionRef.x = (index >> zPower) & xMask;
    positionRef.y = index >> xzPower;
    return positionRef;
}
function GetYXZOrderArrayPositionVec3Array(index, zPower, xzPower, zMask, // boundsZ - 1
xMask, // boundsX - 1
positionRef = [0, 0, 0]) {
    positionRef[2] = index & zMask;
    positionRef[0] = (index >> zPower) & xMask;
    positionRef[1] = index >> xzPower;
    return positionRef;
}


/***/ },

/***/ "../../packages/vlox/dist/Settings/EngineSettings.js"
/*!***********************************************************!*\
  !*** ../../packages/vlox/dist/Settings/EngineSettings.js ***!
  \***********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EngineSettings: () => (/* binding */ EngineSettings)
/* harmony export */ });
/* harmony import */ var _EngineSettings_types_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EngineSettings.types.js */ "../../packages/vlox/dist/Settings/EngineSettings.types.js");
/* harmony import */ var _Util_Environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Util/Environment */ "../../packages/vlox/dist/Util/Environment.js");
/* harmony import */ var _Util_TypedEventTarget_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Util/TypedEventTarget.js */ "../../packages/vlox/dist/Util/TypedEventTarget.js");



/**# Engine Settings
 * ---
 * Handles common settings for all contexts
 */
class EngineSettingsClass extends _Util_TypedEventTarget_js__WEBPACK_IMPORTED_MODULE_2__.TypedEventTarget {
    enviorment = _Util_Environment__WEBPACK_IMPORTED_MODULE_1__.Environment.isNode() ? "node" : "browser";
    settings = new _EngineSettings_types_js__WEBPACK_IMPORTED_MODULE_0__.EngineSettingsData();
    version = "0.0.72";
    get doSunPropagation() {
        return this.settings.propagation.sunLightEnabled == true;
    }
    get doRGBPropagation() {
        return this.settings.propagation.rgbLightEnabled == true;
    }
    get doLight() {
        return this.doRGBPropagation || this.doSunPropagation;
    }
    get doFlow() {
        return this.settings.propagation.flowEnabled;
    }
    get doPower() {
        return this.settings.propagation.powerEnabled;
    }
    getSettings() {
        return this.settings;
    }
    syncSettings(data) {
        //safetly set data without prototype pollution
        for (const settingsKey of Object.keys(data)) {
            if (settingsKey.includes("__")) {
                throw new Error("Can not include properties with multpile underscores.");
            }
            if (this.settings[settingsKey] !== undefined) {
                for (const propertyKey of Object.keys(data[settingsKey])) {
                    if (propertyKey.includes("__")) {
                        throw new Error("Can not include properties with multpile underscores.");
                    }
                    if (this.settings[settingsKey][propertyKey] !== undefined) {
                        //@ts-ignore
                        this.settings[settingsKey][propertyKey] = data[settingsKey][propertyKey];
                    }
                }
            }
        }
        this.dispatch("synced", { settings: this });
    }
    getSettingsCopy() {
        return JSON.parse(JSON.stringify(this.settings));
    }
}
const EngineSettings = new EngineSettingsClass();
if (typeof SharedArrayBuffer === "undefined") {
    EngineSettings.settings.memoryAndCPU.useSharedMemory = false;
}


/***/ },

/***/ "../../packages/vlox/dist/Settings/EngineSettings.types.js"
/*!*****************************************************************!*\
  !*** ../../packages/vlox/dist/Settings/EngineSettings.types.js ***!
  \*****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EngineSettingsData: () => (/* binding */ EngineSettingsData),
/* harmony export */   MemoryAndCPUSettings: () => (/* binding */ MemoryAndCPUSettings),
/* harmony export */   MesherSettingsData: () => (/* binding */ MesherSettingsData),
/* harmony export */   PropagationSettings: () => (/* binding */ PropagationSettings),
/* harmony export */   RenderSettingsData: () => (/* binding */ RenderSettingsData),
/* harmony export */   TerrainSettingsData: () => (/* binding */ TerrainSettingsData),
/* harmony export */   UpdatingSettings: () => (/* binding */ UpdatingSettings),
/* harmony export */   WorldSettings: () => (/* binding */ WorldSettings)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");

class MesherSettingsData {
    /**Tell the mesher to shade voxel faces with sun light data. Disable if you are using a custom renderering pipeline. */
    doSunLight = true;
    /**Tell the mesher to use the built in AO system. Disable if you are using a custom renderering pipeline. */
    doAO = true;
    doColors = true;
}
class RenderSettingsData {
    /**Set the mode to change how mesh data is generated based on the underlying rendering API. */
    mode = "webgl";
    /**Renderer will not dispose of buffers to keep them renderering. */
    cpuBound = false;
    /* Single buffer mode will store vertex and indicies in single big buffer. While multi will store a buffer for each section mesh.*/
    bufferMode = "multi";
    textureSize = [16, 16];
    sharpTextureSampling = false;
}
class UpdatingSettings {
    /**Sector sections are marked as dirty so they can be processed later. */
    dirtyMechanism = true;
    /**Updated sector sections are auto rebuilt */
    autoRebuild = false;
}
class WorldSettings {
    min = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(-Number.MAX_SAFE_INTEGER, 0, -Number.MAX_SAFE_INTEGER);
    max = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(Number.MAX_SAFE_INTEGER, 256, Number.MAX_SAFE_INTEGER);
    sectorPower2Size = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(4, 8, 4);
    sectionPower2Size = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(4, 4, 4);
}
class PropagationSettings {
    rgbLightEnabled = true;
    sunLightEnabled = true;
    flowEnabled = true;
    powerEnabled = true;
}
class MemoryAndCPUSettings {
    useSharedMemory = true;
}
class TerrainSettingsData {
    visualV2 = false;
    macroVariation = false;
    materialTriplanar = false;
    materialWetness = false;
    surfaceMetadata = false;
    surfaceHeightGradient = false;
    surfaceOverlays = false;
    transitionMeshes = false;
    transitionMeshMinDistance = 12;
    transitionMeshMaxDistance = 96;
    viewConeCulling = false;
    viewConeThreshold = 0.18;
    horizonCulling = false;
    horizonExtraHeight = 32;
    nearCameraHighDetail = false;
    microVariation = false;
    benchmarkPreset = "off";
    benchmarkLabel = "default";
    defaultTextureUpscale = 1;
    defaultSharpTextureSampling = false;
    defaultCameraFov = 70;
    dissolution = false;
    dissolutionIntensity = 1.0;
    dissolutionSplats = false;
    dissolutionTemporal = false;
    surfaceNets = false;
    surfaceNetsIsoLevel = 8;
    atmosphericSplats = false;
    lodMorph = false;
    /**
     * Maximum number of active scene meshes (draw-call budget).
     * Each active mesh = 1 draw call per render pass.
     * Budget prevents mesh-count regression from new features.
     * Default 800 covers ~50 sections × 16 materials with headroom.
     */
    maxSceneMeshes = 800;
}
class EngineSettingsData {
    memoryAndCPU = new MemoryAndCPUSettings();
    mesher = new MesherSettingsData();
    rendererSettings = new RenderSettingsData();
    terrain = new TerrainSettingsData();
    updating = new UpdatingSettings();
    world = new WorldSettings();
    propagation = new PropagationSettings();
}


/***/ },

/***/ "../../packages/vlox/dist/Util/Binary/BinaryArrays.js"
/*!************************************************************!*\
  !*** ../../packages/vlox/dist/Util/Binary/BinaryArrays.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getBitArrayIndex: () => (/* binding */ getBitArrayIndex),
/* harmony export */   getBitAtomicArrayIndex: () => (/* binding */ getBitAtomicArrayIndex),
/* harmony export */   getHalfNibbleArrayIndex: () => (/* binding */ getHalfNibbleArrayIndex),
/* harmony export */   getNibbleArrayIndex: () => (/* binding */ getNibbleArrayIndex),
/* harmony export */   setBitArrayIndex: () => (/* binding */ setBitArrayIndex),
/* harmony export */   setBitAtomicArrayIndex: () => (/* binding */ setBitAtomicArrayIndex),
/* harmony export */   setHalfNibbleArrayIndex: () => (/* binding */ setHalfNibbleArrayIndex),
/* harmony export */   setNibbleArrayIndex: () => (/* binding */ setNibbleArrayIndex)
/* harmony export */ });
/* harmony import */ var _BinaryFunctions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinaryFunctions */ "../../packages/vlox/dist/Util/Binary/BinaryFunctions.js");

function getBitArrayIndex(data, arrayIndex) {
    const arrayByteIndex = Math.floor(arrayIndex / 8);
    const bitPosition = arrayIndex % 8;
    return (0,_BinaryFunctions__WEBPACK_IMPORTED_MODULE_0__.getBitValue)(data[arrayByteIndex], bitPosition, 1);
}
function setBitArrayIndex(data, arrayIndex, value) {
    const arrayByteIndex = Math.floor(arrayIndex / 8);
    const bitPosition = arrayIndex % 8;
    data[arrayByteIndex] = (0,_BinaryFunctions__WEBPACK_IMPORTED_MODULE_0__.setBitValue)(data[arrayByteIndex], bitPosition, value & 1, 1);
}
function getBitAtomicArrayIndex(data, arrayIndex) {
    const arrayByteIndex = Math.floor(arrayIndex / 8);
    const bitPosition = arrayIndex % 8;
    return (0,_BinaryFunctions__WEBPACK_IMPORTED_MODULE_0__.getBitValue)(Atomics.load(data, arrayByteIndex), bitPosition, 1);
}
function setBitAtomicArrayIndex(data, arrayIndex, value) {
    const arrayByteIndex = Math.floor(arrayIndex / 8);
    const bitPosition = arrayIndex % 8;
    // Load current byte atomically
    let byte = Atomics.load(data, arrayByteIndex);
    // Modify the bit
    byte = (0,_BinaryFunctions__WEBPACK_IMPORTED_MODULE_0__.setBitValue)(byte, bitPosition, value & 1, 1);
    // Store it back atomically
    Atomics.store(data, arrayByteIndex, byte);
}
function getNibbleArrayIndex(data, arrayIndex) {
    return (0,_BinaryFunctions__WEBPACK_IMPORTED_MODULE_0__.getBitValue)(data[(arrayIndex / 2) >> 0], arrayIndex % 2 === 0 ? 4 : 0, 4);
}
function setNibbleArrayIndex(data, arrayIndex, value) {
    const arrayByteIndex = (arrayIndex / 2) >> 0;
    data[arrayByteIndex] = (0,_BinaryFunctions__WEBPACK_IMPORTED_MODULE_0__.setBitValue)(data[arrayByteIndex], arrayIndex % 2 === 0 ? 4 : 0, value, 4);
}
function getHalfNibbleArrayIndex(data, arrayIndex) {
    return (0,_BinaryFunctions__WEBPACK_IMPORTED_MODULE_0__.getBitValue)(data[(arrayIndex / 4) >> 0], (arrayIndex % 4) * 2, 2);
}
function setHalfNibbleArrayIndex(data, arrayIndex, value) {
    const arrayByteIndex = (arrayIndex / 4) >> 0;
    data[arrayByteIndex] = (0,_BinaryFunctions__WEBPACK_IMPORTED_MODULE_0__.setBitValue)(data[arrayByteIndex], (arrayIndex % 4) * 2, value, 2);
}


/***/ },

/***/ "../../packages/vlox/dist/Util/Binary/BinaryFunctions.js"
/*!***************************************************************!*\
  !*** ../../packages/vlox/dist/Util/Binary/BinaryFunctions.js ***!
  \***************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bitsNeeded: () => (/* binding */ bitsNeeded),
/* harmony export */   forceMultipleOf2: () => (/* binding */ forceMultipleOf2),
/* harmony export */   forceMultipleOf4: () => (/* binding */ forceMultipleOf4),
/* harmony export */   getBitValue: () => (/* binding */ getBitValue),
/* harmony export */   nextPowerOf2: () => (/* binding */ nextPowerOf2),
/* harmony export */   setBitValue: () => (/* binding */ setBitValue)
/* harmony export */ });
function getBitValue(data, bitIndex, bitSize) {
    const mask = (1 << bitSize) - 1;
    return (data >>> bitIndex) & mask;
}
function setBitValue(data, bitIndex, value, bitSize) {
    const mask = (1 << bitSize) - 1;
    return (data & ~(mask << bitIndex)) | ((value & mask) << bitIndex);
}
function forceMultipleOf2(n) {
    return n % 2 === 0 ? n : n + 1;
}
function forceMultipleOf4(n) {
    return n % 4 === 0 ? n : n + (4 - (n % 4));
}
function bitsNeeded(n) {
    if (n < 0)
        throw new Error("Input must be a non-negative integer.");
    let bits = 0;
    while (n > 0) {
        bits++;
        n >>= 1;
    }
    return bits;
}
function nextPowerOf2(n) {
    if (n <= 1)
        return 1;
    return 2 ** Math.ceil(Math.log2(n));
}


/***/ },

/***/ "../../packages/vlox/dist/Util/Environment.js"
/*!****************************************************!*\
  !*** ../../packages/vlox/dist/Util/Environment.js ***!
  \****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Environment: () => (/* binding */ Environment)
/* harmony export */ });
class Environment {
    static isNode() {
        return (typeof process !== "undefined" &&
            process.versions &&
            !!process.versions.node);
    }
    static isBrowser() {
        return !this.isNode();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Util/LocationData.js"
/*!*****************************************************!*\
  !*** ../../packages/vlox/dist/Util/LocationData.js ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getLocationData: () => (/* binding */ getLocationData),
/* harmony export */   setLocationData: () => (/* binding */ setLocationData)
/* harmony export */ });
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");

const tempLocation = [0, 0, 0, 0];
function getLocationData(view, location = tempLocation) {
    location[0] = view.getUint32(_amodx_threads__WEBPACK_IMPORTED_MODULE_0__.BinaryTaskType.HeaderSize);
    location[1] = view.getInt32(_amodx_threads__WEBPACK_IMPORTED_MODULE_0__.BinaryTaskType.HeaderSize + 4);
    location[2] = view.getInt32(_amodx_threads__WEBPACK_IMPORTED_MODULE_0__.BinaryTaskType.HeaderSize + 8);
    location[3] = view.getInt32(_amodx_threads__WEBPACK_IMPORTED_MODULE_0__.BinaryTaskType.HeaderSize + 12);
    return location;
}
function setLocationData(view, location) {
    view.setUint32(_amodx_threads__WEBPACK_IMPORTED_MODULE_0__.BinaryTaskType.HeaderSize, location[0]);
    view.setInt32(_amodx_threads__WEBPACK_IMPORTED_MODULE_0__.BinaryTaskType.HeaderSize + 4, location[1]);
    view.setInt32(_amodx_threads__WEBPACK_IMPORTED_MODULE_0__.BinaryTaskType.HeaderSize + 8, location[2]);
    view.setInt32(_amodx_threads__WEBPACK_IMPORTED_MODULE_0__.BinaryTaskType.HeaderSize + 12, location[3]);
    return view;
}


/***/ },

/***/ "../../packages/vlox/dist/Util/StringPalette.js"
/*!******************************************************!*\
  !*** ../../packages/vlox/dist/Util/StringPalette.js ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StringPalette: () => (/* binding */ StringPalette)
/* harmony export */ });
class StringPalette {
    _count = 0;
    _palette = [];
    _map = {};
    constructor(inital) {
        if (inital) {
            const length = inital.length;
            for (let i = 0; i < length; i++) {
                this.register(inital[i]);
            }
        }
    }
    get size() {
        return this._count;
    }
    load(palette) {
        this._palette = [];
        this._map = {};
        const length = palette.length;
        for (let i = 0; i < length; i++) {
            this.register(palette[i]);
        }
    }
    register(string) {
        if (this._map[string] !== undefined)
            return this._map[string];
        const id = this._count;
        this._count++;
        this._palette[id] = string;
        this._map[string] = id;
        return id;
    }
    get() {
        return this._palette;
    }
    getMap() {
        return this._map;
    }
    isRegistered(id) {
        return this._map[id] !== undefined;
    }
    getNumberId(id) {
        return this._map[id];
    }
    getStringId(id) {
        return this._palette[id];
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Util/TypedEventTarget.js"
/*!*********************************************************!*\
  !*** ../../packages/vlox/dist/Util/TypedEventTarget.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedEventTarget: () => (/* binding */ TypedEventTarget)
/* harmony export */ });
class TypedEventTarget extends EventTarget {
    createEventListener(type, listener) {
        return listener;
    }
    addEventListener(type, listener, options) {
        super.addEventListener(type, listener, options);
    }
    removeEventListener(type, listener) {
        super.removeEventListener(type, listener);
    }
    dispatch(type, detail) {
        super.dispatchEvent(new CustomEvent(type, { detail }));
        return true;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.interface.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.interface.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelCursorInterface: () => (/* binding */ VoxelCursorInterface)
/* harmony export */ });
/* harmony import */ var _VoxelLightData__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./VoxelLightData */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");
/* harmony import */ var _VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VoxelLevelReader */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLevelReader.js");
/* harmony import */ var _Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Voxels/Data/VoxelTag.types */ "../../packages/vlox/dist/Voxels/Data/VoxelTag.types.js");
/* harmony import */ var _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Voxels/Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Voxels_Logic_VoxelLogicRegister__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Voxels/Logic/VoxelLogicRegister */ "../../packages/vlox/dist/Voxels/Logic/VoxelLogicRegister.js");




//import { VoxelLUT } from "../../Voxels/Data/VoxelLUT";


class VoxelCursorInterface {
    _voxelId = 0;
    id = 0;
    secondaryId = 0;
    tags = {};
    substanceTags = {};
    __readingSecondaryVoxel = false;
    // private _section: Section;
    _index = 0;
    _lightData = new _VoxelLightData__WEBPACK_IMPORTED_MODULE_0__.VoxelLightData();
    process() {
        this.id = this.ids[this._index];
        this.secondaryId = this.secondary[this._index];
        this._voxelId = this.__readingSecondaryVoxel
            ? _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIdToTrueId[this.secondary[this._index]]
            : _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIdToTrueId[this.ids[this._index]];
        this.tags = _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTagsRegister.VoxelTags[this._voxelId];
        this.substanceTags =
            _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTagsRegister.SubstanceTags[_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.substanceMap[this._voxelId]];
    }
    setSecondary(enable) {
        this.__readingSecondaryVoxel = enable;
        return this;
    }
    getRenderedMaterial() {
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.renderedMaterial];
    }
    getMaterial() {
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.voxelMaterial];
    }
    checkCollisions() {
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.checkCollisions];
    }
    getCollider() {
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.colliderID];
    }
    getSubstance() {
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.substance];
    }
    getSubstanceData() {
        return this.substanceTags;
    }
    isOpaque() {
        return !this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.isTransparent];
    }
    getLevel() {
        return _VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__.VoxelLevelReader.getLevel(this.level[this._index]);
    }
    setLevel(level) {
        this.level[this._index] = _VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__.VoxelLevelReader.setLevel(this.level[this._index], level);
        return this;
    }
    getLevelState() {
        return _VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__.VoxelLevelReader.getLevelState(this.level[this._index]);
    }
    setLevelState(state) {
        this.level[this._index] = _VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__.VoxelLevelReader.setLevelState(this.level[this._index], state);
        return this;
    }
    hasSecondaryVoxel() {
        return this.secondaryId > 1;
    }
    canHaveSecondaryVoxel() {
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.canHaveSecondary];
    }
    hasRGBLight() {
        const light = this.getLight();
        if (light <= 0)
            false;
        return this._lightData.hasRGBLight(light);
    }
    hasSunLight() {
        const light = this.getLight();
        if (light <= 0)
            false;
        return this._lightData.hasSunLight(light);
    }
    getLight() {
        if (this._voxelId == 0)
            return this.light[this._index];
        if (this.isOpaque()) {
            if (this.isLightSource()) {
                return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.lightValue];
            }
            return -1;
        }
        if (this.isLightSource()) {
            return this._lightData.mixLight(this.light[this._index], this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.lightValue]);
        }
        return this.light[this._index];
    }
    setLight(light) {
        this.light[this._index] = light;
        return this;
    }
    isLightSource() {
        if (this._voxelId <= 0)
            return false;
        if (_Voxels_Logic_VoxelLogicRegister__WEBPACK_IMPORTED_MODULE_5__.VoxelLogicRegister.voxels[this._voxelId]?.hasTag(_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.isLightSource)) {
            return _Voxels_Logic_VoxelLogicRegister__WEBPACK_IMPORTED_MODULE_5__.VoxelLogicRegister.voxels[this._voxelId].getTagValue(_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.isLightSource, this);
        }
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.isLightSource];
    }
    doesVoxelAffectLogic() {
        if (this.tags["dve_can_be_powered"] ||
            this.tags["dve_can_hold_power"] ||
            this.tags["dve_can_carry_power"] ||
            this.tags["dve_is_power_source"])
            return true;
        return false;
    }
    getLightSourceValue() {
        if (this._voxelId <= 0)
            return 0;
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.lightValue];
    }
    getPower() {
        if (this._voxelId == 0)
            return -1;
        if (this.substanceTags["dve_is_liquid"])
            return -1;
        if (!this.tags["dve_can_carry_power"] &&
            !this.tags["dve_can_hold_power"] &&
            !this.tags["dve_can_be_powered"] &&
            !this.tags["dve_is_power_source"])
            return -1;
        const level = _VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__.VoxelLevelReader.getLevel(this.level[this._index]);
        if (this.tags["dve_is_power_source"] &&
            this.tags["dve_power_value"] > level)
            return this.tags["dve_power_value"];
        return level;
    }
    setPower(level) {
        this.level[this._index] = _VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__.VoxelLevelReader.setLevel(this.level[this._index], level);
        return this;
    }
    isPowerSource() {
        if (this._voxelId <= 0)
            return false;
        if (_Voxels_Logic_VoxelLogicRegister__WEBPACK_IMPORTED_MODULE_5__.VoxelLogicRegister.voxels[this._voxelId]?.hasTag(_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.isPowerSource)) {
            return _Voxels_Logic_VoxelLogicRegister__WEBPACK_IMPORTED_MODULE_5__.VoxelLogicRegister.voxels[this._voxelId].getTagValue(_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.isPowerSource, this);
        }
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.isPowerSource];
    }
    getPowerSourceValue() {
        if (this._voxelId <= 0)
            return 0;
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.powerValue];
    }
    noAO() {
        if (this._voxelId <= 0)
            return false;
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.noAO];
    }
    isRenderable() {
        if (this.id > 0)
            return true;
        if (this.canHaveSecondaryVoxel() && this.secondary[this._index] > 0)
            return true;
        return false;
    }
    isAir() {
        return 0 == this.ids[this._index];
    }
    setAir() {
        this.ids[this._index] = 0;
        return this;
    }
    /**Get the voxels palette id. The id is the combination of the true id, state, and mod. */
    getId() {
        if (this.__readingSecondaryVoxel) {
            return this.secondaryId;
        }
        return this.id;
    }
    setId(id) {
        if (this.__readingSecondaryVoxel) {
            this.secondary[this._index] = id;
            return this;
        }
        this.ids[this._index] = id;
        return this;
    }
    /**Get the true voxel id. Meaning the numeric id for the string id of the voxel */
    getVoxelId() {
        if (this.__readingSecondaryVoxel) {
            return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIdToTrueId[this.secondary[this._index]];
        }
        return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIdToTrueId[this.ids[this._index]];
    }
    setVoxelId(id, state = 0, mod = 0) {
        return this.setId(_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.getVoxelId(id, state, mod));
    }
    setStringId(id, state = 0, mod = 0) {
        return this.setVoxelId(_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIds.getNumberId(id), state, mod);
    }
    getStringId() {
        return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIds.getStringId(this.getVoxelId());
    }
    setName(name, state = 0, mod = 0) {
        return this.setVoxelId(_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIds.getNumberId(_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelNametoIdMap.get(name)), state, mod);
    }
    getName() {
        return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIdToNameMap.get(this.getStringId());
    }
    getMod() {
        if (this.__readingSecondaryVoxel) {
            return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIdToMod[this.secondary[this._index]];
        }
        return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIdToMod[this.ids[this._index]];
    }
    setMod(mod) {
        this.setId(_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.getVoxelId(this.getVoxelId(), this.getState(), mod));
        return this;
    }
    getState() {
        if (this.__readingSecondaryVoxel) {
            return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIdToState[this.secondary[this._index]];
        }
        return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIdToState[this.ids[this._index]];
    }
    setState(state) {
        this.setId(_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.getVoxelId(this.getVoxelId(), state, this.getMod()));
        return this;
    }
    isFullBlock() {
        return this.tags["dve_full_block"];
    }
    getRadiation() {
        return this.radiation[this._index];
    }
    setRadiation(value) {
        this.radiation[this._index] = value;
        return this;
    }
    isRadiationSource() {
        if (this._voxelId <= 0)
            return false;
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.isRadiationSource];
    }
    getRadiationSourceValue() {
        if (this._voxelId <= 0)
            return 0;
        return this.tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_2__.VoxelTagIds.radiationValue];
    }
    isSameVoxel(voxel) {
        return this.getVoxelId() == voxel.getVoxelId();
    }
    copy(cursor) {
        this.ids[this._index] = cursor.ids[cursor._index];
        this.light[this._index] = cursor.light[cursor._index];
        this.level[this._index] = cursor.level[cursor._index];
        this.secondary[this._index] = cursor.secondary[cursor._index];
        this.radiation[this._index] = cursor.radiation[cursor._index];
        return this;
    }
    setRaw(raw) {
        this.ids[this._index] = raw[0];
        this.light[this._index] = raw[1];
        this.level[this._index] = raw[2];
        this.secondary[this._index] = raw[3];
        return this;
    }
    getRaw() {
        return [
            this.ids[this._index],
            this.light[this._index],
            this.level[this._index],
            this.secondary[this._index],
        ];
    }
    getRawToRef(raw) {
        raw[0] = this.ids[this._index];
        raw[1] = this.light[this._index];
        raw[2] = this.level[this._index];
        raw[3] = this.secondary[this._index];
        return raw;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.js"
/*!*************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelCursor: () => (/* binding */ VoxelCursor)
/* harmony export */ });
/* harmony import */ var _VoxelCursor_interface__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./VoxelCursor.interface */ "../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.interface.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _VoxelLevelReader__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./VoxelLevelReader */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLevelReader.js");



class VoxelCursor extends _VoxelCursor_interface__WEBPACK_IMPORTED_MODULE_0__.VoxelCursorInterface {
    static VoxelDataToRaw(data, light = 0) {
        let stringId = data.id
            ? data.id
            : data.name
                ? _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.voxelNametoIdMap.get(data.name)
                : "dve_air";
        let secondaryStringId = data.id
            ? data.id
            : data.name
                ? _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.voxelNametoIdMap.get(data.name)
                : "dve_air";
        const id = (stringId !== "dve_air" &&
            _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.getVoxelIdFromString(stringId, data.state || 0, data.mod || 0)) ||
            0;
        const secondaryId = (secondaryStringId !== "dve_air" &&
            _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.getVoxelIdFromString(secondaryStringId, data.state || 0, data.mod || 0)) ||
            0;
        let levleData = 0;
        if (data.level !== undefined)
            levleData = _VoxelLevelReader__WEBPACK_IMPORTED_MODULE_2__.VoxelLevelReader.setLevel(levleData, data.level);
        if (data.levelState !== undefined)
            levleData = _VoxelLevelReader__WEBPACK_IMPORTED_MODULE_2__.VoxelLevelReader.setLevelState(levleData, data.levelState);
        return [id, light, levleData, secondaryId];
    }
    ids = [];
    light = [];
    level = [];
    secondary = [];
    radiation = [];
    loadIn() {
        this.process();
    }
    updateVoxel(mode) { }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Cursor/VoxelLevelReader.js"
/*!******************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Cursor/VoxelLevelReader.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelLevelReader: () => (/* binding */ VoxelLevelReader)
/* harmony export */ });
const LEVEL_MASK = 0b0000_1111;
const LEVEL_STATE_MASK = 0b1111_0000;
/**# Voxel Reader
 * ---
 * Used to decode voxel state data.
 */
class VoxelLevelReader {
    static getLevel(levelData) {
        return levelData & LEVEL_MASK;
    }
    static setLevel(levelData, level) {
        return (levelData & ~LEVEL_MASK) | level;
    }
    static getLevelState(levelData) {
        return (levelData & LEVEL_STATE_MASK) >> 4;
    }
    static setLevelState(levelData, levelState) {
        return (levelData & ~LEVEL_STATE_MASK) | (levelState << 4);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js"
/*!****************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelLightData: () => (/* binding */ VoxelLightData)
/* harmony export */ });
/**# Light Data
 * ---
 * Used to decode light color info.
 */
class VoxelLightData {
    /**The rate at which sun light falls off. RGB light falls off at a default of 1 and sun has a default of 2. */
    static SunFallOffValue = 2;
    _lightValues = [0, 0, 0, 0];
    sumRGB(value) {
        return this.getR(value) + this.getG(value) + this.getB(value);
    }
    getS(value) {
        return value & 0xf;
    }
    getR(value) {
        return (value & (0xf << 4)) >> 4;
    }
    getG(value) {
        return (value & (0xf << 8)) >> 8;
    }
    getB(value) {
        return (value & (0xf << 12)) >> 12;
    }
    setS(value, sl) {
        return (sl & ~0xf) | value;
    }
    setR(value, sl) {
        return (sl & ~(0xf << 4)) | (value << 4);
    }
    setG(value, sl) {
        return (sl & ~(0xf << 8)) | (value << 8);
    }
    setB(value, sl) {
        return (sl & ~(0xf << 12)) | (value << 12);
    }
    removeS(sl) {
        return this.setS(0, sl);
    }
    hasRGBLight(sl) {
        if (sl <= 0)
            return false;
        if (this.getR(sl) > 0)
            return true;
        if (this.getG(sl) > 0)
            return true;
        if (this.getB(sl) > 0)
            return true;
        return false;
    }
    hasSunLight(sl) {
        if (sl <= 0)
            return false;
        if (this.getS(sl) > 0)
            return true;
        return false;
    }
    mixLight(l1, l2) {
        const s1 = this.getS(l1);
        const s2 = this.getS(l2);
        const s = s1 < s2 ? s2 : s1;
        const r1 = this.getR(l1);
        const r2 = this.getR(l2);
        const r = r1 < r2 ? r2 : r1;
        const g1 = this.getG(l1);
        const g2 = this.getG(l2);
        const g = g1 < g2 ? g2 : g1;
        const b1 = this.getB(l1);
        const b2 = this.getB(l2);
        const b = b1 < b2 ? b2 : b1;
        let nl = this.setS(s, 0);
        nl = this.setR(r, nl);
        nl = this.setG(g, nl);
        nl = this.setB(b, nl);
        return nl;
    }
    getRGB(sl) {
        if (sl < 0)
            return 0;
        return (sl & 0xfff0) >> 4;
    }
    setRGB(value, sl) {
        if (sl < 0)
            return 0;
        return (sl & ~0xfff0) | (value << 4);
    }
    createLightValue(s, r, g, b) {
        let v = 0;
        v = this.setS(s, v);
        v = this.setR(r, v);
        v = this.setG(g, v);
        return this.setB(b, v);
    }
    /**# Set Light Values
     * ---
     * Give an array of light values it will return an encoded light number.
     * @param values
     */
    setLightValues(values) {
        let value = this.setS(values[0], 0);
        value = this.setR(values[1], value);
        value = this.setG(values[2], value);
        return this.setB(values[3], value);
    }
    /**# Get Light Values
     * ---
     * Given an encoded light number it will return an array of its values.
     * - 0: Sun Light
     * - 1: Red Light
     * - 2: Green Light
     * - 3: Blue Light
     * @param value
     */
    getLightValuesArray(value) {
        this._lightValues[0] = this.getS(value);
        this._lightValues[1] = this.getR(value);
        this._lightValues[2] = this.getG(value);
        this._lightValues[3] = this.getB(value);
        return this._lightValues;
    }
    getLightValuesArrayToRef(value, values) {
        values[0] = this.getS(value);
        values[1] = this.getR(value);
        values[2] = this.getG(value);
        values[3] = this.getB(value);
        return values;
    }
    addLightValues(sl, sl2) {
        this._lightValues[0] = this.getS(sl) + this.getS(sl2);
        this._lightValues[1] = this.getR(sl) + this.getR(sl2);
        this._lightValues[2] = this.getG(sl) + this.getG(sl2);
        this._lightValues[3] = this.getB(sl) + this.getB(sl2);
        if (this._lightValues[0] > 15)
            this._lightValues[0] = 15;
        if (this._lightValues[1] > 15)
            this._lightValues[1] = 15;
        if (this._lightValues[2] > 15)
            this._lightValues[2] = 15;
        if (this._lightValues[3] > 15)
            this._lightValues[3] = 15;
        return this.setLightValues(this._lightValues);
    }
    divideLightValue(sl, divisor) {
        this._lightValues[0] = Math.ceil(this.getS(sl) / divisor);
        this._lightValues[1] = Math.ceil(this.getR(sl) / divisor);
        this._lightValues[2] = Math.ceil(this.getG(sl) / divisor);
        this._lightValues[3] = Math.ceil(this.getB(sl) / divisor);
        return this.setLightValues(this._lightValues);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Data/GeometryLUT.js"
/*!***********************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Data/GeometryLUT.js ***!
  \***********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GeometryLUT: () => (/* binding */ GeometryLUT)
/* harmony export */ });
/* harmony import */ var _Geometry_AOOcclusionFaceIndex__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Geometry/AOOcclusionFaceIndex */ "../../packages/vlox/dist/Voxels/Geometry/AOOcclusionFaceIndex.js");
/* harmony import */ var _Geometry_CulledOcclusionFaceIndex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Geometry/CulledOcclusionFaceIndex */ "../../packages/vlox/dist/Voxels/Geometry/CulledOcclusionFaceIndex.js");


class GeometryLUT {
    //map of geometry indexes to the geometry node id array
    static geometryIndex = [];
    //map of geometry indexes to the geometry node input array
    static geometryInputsIndex = [];
    //final map of the geometry input index to their inputs
    static geometryInputs = [];
    //final map of geo ids to their compiled geometry nodes
    static compiledGeometry = [];
    //maps geometry ids to wether it is ruleless
    static rulelessIndex = [];
    //maps geometry node indexes to their culling procedure index
    static geometryCullingProceduresIndex = [];
    //record of culling procedures
    static geometryCullingProcedures = [];
    static faceCullIndex;
    static aoIndex;
    static faceCullMap = [];
    static aoVertexHitMap = [];
    static export() {
        return {
            geometryIndex: this.geometryIndex,
            geometryInputsIndex: this.geometryInputsIndex,
            geometryInputs: this.geometryInputs,
            compiledGeometry: this.compiledGeometry,
            rulelessIndex: this.rulelessIndex,
            geometryCullingProceduresIndex: this.geometryCullingProceduresIndex,
            geometryCullingProcedures: this.geometryCullingProcedures,
            faceCullIndex: this.faceCullIndex.toJSON(),
            aoIndex: this.aoIndex.toJSON(),
            faceCullMap: this.faceCullMap,
            aoVertexHitMap: this.aoVertexHitMap,
        };
    }
    static import(exported) {
        this.geometryIndex = exported.geometryIndex;
        this.geometryInputsIndex = exported.geometryInputsIndex;
        this.geometryInputs = exported.geometryInputs;
        this.compiledGeometry = exported.compiledGeometry;
        this.rulelessIndex = exported.rulelessIndex;
        this.geometryCullingProceduresIndex = exported.geometryCullingProceduresIndex;
        this.geometryCullingProcedures = exported.geometryCullingProcedures;
        this.faceCullIndex = new _Geometry_CulledOcclusionFaceIndex__WEBPACK_IMPORTED_MODULE_1__.CulledOcclusionFaceIndex(exported.faceCullIndex);
        this.aoIndex = new _Geometry_AOOcclusionFaceIndex__WEBPACK_IMPORTED_MODULE_0__.AOOcclusionFaceIndex(exported.aoIndex);
        this.faceCullMap = exported.faceCullMap;
        this.aoVertexHitMap = exported.aoVertexHitMap;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js"
/*!********************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Data/VoxelLUT.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelLUT: () => (/* binding */ VoxelLUT)
/* harmony export */ });
/* harmony import */ var _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Util/StringPalette */ "../../packages/vlox/dist/Util/StringPalette.js");

class VoxelLUT {
    static material = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__.StringPalette();
    //maps true voxel ids to their material id
    static materialMap = [];
    static substance = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__.StringPalette();
    //maps true voxel ids to their substance id
    static substanceMap = [];
    //maps voxel string ids to their true id
    static voxelIds = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__.StringPalette();
    //maps voxel names to their ids
    static voxelNametoIdMap = new Map();
    //maps voxel ids to their names
    static voxelIdToNameMap = new Map();
    //palette of voxel model ids
    static models = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__.StringPalette();
    //maps true voxel ids to their model palette id
    static modelsIndex = [];
    //TOTALS
    //maps true voxel ids to the total number of states
    static totalStates;
    //maps true voxel ids to the total number of mod states
    static totalMods;
    //maps true voxel ids to the total number of reltional states
    static totalReltionalStates;
    //maps true voxel ids to the total number of reltional mod states
    static totalReltionalMods;
    static totalVoxelIds = 1;
    static totalRelationalVoxelIds = 1;
    /** totalVoxelIds * totalRelationalVoxelIds */
    static totalCombinedIds = 0;
    //MAPS
    /**Maps model ids to their state maps */
    static modelStateMaps = [];
    /**Maps model ids to their relational state maps */
    static modelRelationalStateMaps = [];
    /**Maps voxel true ids to their mod maps */
    static voxelModMaps = [];
    /**Maps voxel true ids to their relational mod maps */
    static voxelRelationalModMaps = [];
    //VOXELS IDS
    /**Maps voxel id to its true voxel id */
    static voxelIdToTrueId;
    /**Maps voxel id to its state */
    static voxelIdToState;
    /**Maps voxel id to its mod */
    static voxelIdToMod;
    /** Maps a voxels true id to where it starts in the voxel record.*/
    static voxelRecordStartIndex;
    /** Maps a voxels true id to its state x mod to get the actual final voxel id*/
    static voxelRecord;
    //RELATIONAL VOXEL IDS
    /**Maps voxel id to its true voxel id */
    static relationalVoxelIdToTrueId;
    /**Maps voxel id to its state */
    static relationalVoxelIdToState;
    /**Maps voxel id to its mod */
    static relationalVoxelIdToMod;
    /** Maps a voxels true id to where it starts in the voxel record.*/
    static relationalVoxelRecordStartIndex;
    /** Maps a voxels true id to its state x mod to get the actual final voxel id*/
    static relationalVoxelRecord;
    //GEOMETRY
    //maps [voxel id x reltional voxel id] to the geometry index
    static geometryIndex;
    //maps [voxel id x reltional voxel id] to the geometry inputs index
    static geometryInputsIndex;
    //maps model id to its conditional nodes and the needed voxel id and reltional voxel id
    static conditionalGeometryIndex = [];
    //maps [geometry id x voxel id x reltional voxel id] to the geometry index
    static conditionalGeometryInputIndex = [];
    static getStateIndex(x, y, boundsX) {
        return x + y * boundsX;
    }
    static getVoxelId(trueId, state = 0, mod = 0) {
        return this.voxelRecord[this.voxelRecordStartIndex[trueId] +
            this.getStateIndex(this.modelStateMaps[this.modelsIndex[trueId]].get(state) ?? 0, this.voxelModMaps[trueId].get(mod) ?? 0, this.totalStates[trueId])];
    }
    static getVoxelIdFromString(id, state = 0, mod = 0) {
        if (id == "dve_air")
            return 0;
        return this.getVoxelId(this.voxelIds.getNumberId(id), state, mod);
    }
    static getReltionalVoxelId(trueId, relationalState = 0, relationalMod = 0) {
        return this.relationalVoxelRecord[this.relationalVoxelRecordStartIndex[trueId] +
            this.getStateIndex(this.modelRelationalStateMaps[this.modelsIndex[trueId]].get(relationalState), this.voxelRelationalModMaps[trueId].get(relationalMod), this.totalReltionalStates[trueId])];
    }
    static getGeometryIndex(voxelId = 0, relationalId = 0) {
        return this.geometryIndex[VoxelLUT.getStateIndex(voxelId, relationalId, VoxelLUT.totalVoxelIds)];
    }
    static getGeometryInputIndex(voxelId = 0, relationalId = 0) {
        return this.geometryInputsIndex[VoxelLUT.getStateIndex(voxelId, relationalId, VoxelLUT.totalVoxelIds)];
    }
    static getConditionalGeometryNodes(trueVoxelId) {
        return this.conditionalGeometryIndex[trueVoxelId];
    }
    static getConditionalGeometryInputIndex(getIndex, voxelId = 0, relationalId = 0) {
        return this.conditionalGeometryInputIndex[getIndex][voxelId][relationalId];
    }
    static export() {
        return {
            material: this.material._palette,
            materialMap: this.materialMap,
            substance: this.substance._palette,
            substanceMap: this.substanceMap,
            voxelIds: this.voxelIds._palette,
            voxelNametoIdMap: [...this.voxelNametoIdMap],
            voxelIdToNameMap: [...this.voxelIdToNameMap],
            models: this.models._palette,
            modelsIndex: this.modelsIndex,
            totalStates: this.totalStates.buffer,
            totalMods: this.totalMods.buffer,
            totalReltionalStates: this.totalReltionalStates.buffer,
            totalReltionalMods: this.totalReltionalMods.buffer,
            totalVoxelIds: this.totalVoxelIds,
            totalRelationalVoxelIds: this.totalRelationalVoxelIds,
            totalCombinedIds: this.totalCombinedIds,
            modelStateMaps: this.modelStateMaps.map((m) => [...m]),
            modelRelationalStateMaps: this.modelRelationalStateMaps.map((m) => [
                ...m,
            ]),
            voxelModMaps: this.voxelModMaps.map((m) => [...m]),
            voxelRelationalModMaps: this.voxelRelationalModMaps.map((m) => [...m]),
            voxelIdToTrueId: this.voxelIdToTrueId.buffer,
            voxelIdToState: this.voxelIdToState.buffer,
            voxelIdToMod: this.voxelIdToMod.buffer,
            voxelRecordStartIndex: this.voxelRecordStartIndex.buffer,
            voxelRecord: this.voxelRecord.buffer,
            relationalVoxelIdToTrueId: this.relationalVoxelIdToTrueId.buffer,
            relationalVoxelIdToState: this.relationalVoxelIdToState.buffer,
            relationalVoxelIdToMod: this.relationalVoxelIdToMod.buffer,
            relationalVoxelRecordStartIndex: this.relationalVoxelRecordStartIndex.buffer,
            relationalVoxelRecord: this.relationalVoxelRecord.buffer,
            geometryIndex: this.geometryIndex.buffer,
            geometryInputsIndex: this.geometryInputsIndex.buffer,
            conditionalGeometryIndex: this.conditionalGeometryIndex,
            conditionalGeometryInputIndex: this.conditionalGeometryInputIndex,
        };
    }
    static import(exported) {
        this.material.load(exported.material);
        this.materialMap = exported.materialMap;
        this.substance.load(exported.substance);
        this.substanceMap = exported.substanceMap;
        this.voxelIds.load(exported.voxelIds);
        this.voxelNametoIdMap = new Map(exported.voxelNametoIdMap);
        this.voxelIdToNameMap = new Map(exported.voxelIdToNameMap);
        this.models.load(exported.models);
        this.modelsIndex = exported.modelsIndex;
        this.totalStates = new Uint16Array(exported.totalStates);
        this.totalMods = new Uint16Array(exported.totalMods);
        this.totalReltionalStates = new Uint16Array(exported.totalReltionalStates);
        this.totalReltionalMods = new Uint16Array(exported.totalReltionalMods);
        this.totalVoxelIds = exported.totalVoxelIds;
        this.totalRelationalVoxelIds = exported.totalRelationalVoxelIds;
        this.totalCombinedIds = exported.totalCombinedIds;
        this.modelStateMaps = exported.modelStateMaps.map((m) => new Map(m));
        this.modelRelationalStateMaps = exported.modelRelationalStateMaps.map((m) => new Map(m));
        this.voxelModMaps = exported.voxelModMaps.map((m) => new Map(m));
        this.voxelRelationalModMaps = exported.voxelRelationalModMaps.map((m) => new Map(m));
        this.voxelIdToTrueId = new Uint16Array(exported.voxelIdToTrueId);
        this.voxelIdToState = new Uint16Array(exported.voxelIdToState);
        this.voxelIdToMod = new Uint16Array(exported.voxelIdToMod);
        this.voxelRecordStartIndex = new Uint16Array(exported.voxelRecordStartIndex);
        this.voxelRecord = new Uint16Array(exported.voxelRecord);
        this.relationalVoxelIdToTrueId = new Uint16Array(exported.relationalVoxelIdToTrueId);
        this.relationalVoxelIdToState = new Uint16Array(exported.relationalVoxelIdToState);
        this.relationalVoxelIdToMod = new Uint16Array(exported.relationalVoxelIdToMod);
        this.relationalVoxelRecordStartIndex = new Uint16Array(exported.relationalVoxelRecordStartIndex);
        this.relationalVoxelRecord = new Uint16Array(exported.relationalVoxelRecord);
        this.geometryIndex = new Uint16Array(exported.geometryIndex);
        this.geometryInputsIndex = new Uint16Array(exported.geometryInputsIndex);
        this.conditionalGeometryIndex = exported.conditionalGeometryIndex;
        this.conditionalGeometryInputIndex = exported.conditionalGeometryInputIndex;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Data/VoxelTag.types.js"
/*!**************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Data/VoxelTag.types.js ***!
  \**************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelSubstanceTagIdds: () => (/* binding */ VoxelSubstanceTagIdds),
/* harmony export */   VoxelTagIds: () => (/* binding */ VoxelTagIds)
/* harmony export */ });
var VoxelTagIds;
(function (VoxelTagIds) {
    VoxelTagIds["substance"] = "dve_substance";
    VoxelTagIds["renderedMaterial"] = "dve_rendered_material";
    VoxelTagIds["voxelMaterial"] = "dve_voxel_material";
    VoxelTagIds["hardness"] = "dve_hardness";
    VoxelTagIds["modelId"] = "dve_model_id";
    VoxelTagIds["colliderID"] = "dve_collider_id";
    VoxelTagIds["checkCollisions"] = "dve_check_collisions";
    VoxelTagIds["isLightSource"] = "dve_is_light_source";
    VoxelTagIds["lightValue"] = "dve_light_value";
    VoxelTagIds["noAO"] = "dve_no_ao";
    VoxelTagIds["isTransparent"] = "dve_is_transparent";
    VoxelTagIds["canHaveSecondary"] = "dve_can_have_secondary";
    VoxelTagIds["canBePowered"] = "dve_can_be_powered";
    VoxelTagIds["canCarryPower"] = "dve_can_carry_power";
    VoxelTagIds["canHoldPower"] = "dve_can_hold_power";
    VoxelTagIds["isPowerSource"] = "dve_is_power_source";
    VoxelTagIds["powerValue"] = "dve_power_value";
    VoxelTagIds["fullBlock"] = "dve_full_block";
    VoxelTagIds["simulationBehavior"] = "dve_simulation_behavior";
    VoxelTagIds["ph"] = "dve_ph";
    VoxelTagIds["friction"] = "dve_friction";
    VoxelTagIds["adhesion"] = "dve_adhesion";
    VoxelTagIds["porosity"] = "dve_porosity";
    VoxelTagIds["shearStrength"] = "dve_shear_strength";
    VoxelTagIds["albedoValue"] = "dve_albedo_value";
    VoxelTagIds["isRadiationSource"] = "dve_is_radiation_source";
    VoxelTagIds["radiationValue"] = "dve_radiation_value";
})(VoxelTagIds || (VoxelTagIds = {}));
var VoxelSubstanceTagIdds;
(function (VoxelSubstanceTagIdds) {
    VoxelSubstanceTagIdds["parent"] = "dve_parent_substance";
    VoxelSubstanceTagIdds["isSolid"] = "dve_is_solid";
    VoxelSubstanceTagIdds["isTransparent"] = "dve_is_transparent";
    VoxelSubstanceTagIdds["isLiquid"] = "dve_is_liquid";
    VoxelSubstanceTagIdds["flowRate"] = "dve_flow_rate";
    VoxelSubstanceTagIdds["isWindAffected"] = "dve_is_wind_affected";
})(VoxelSubstanceTagIdds || (VoxelSubstanceTagIdds = {}));


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js"
/*!*****************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js ***!
  \*****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelTagsRegister: () => (/* binding */ VoxelTagsRegister)
/* harmony export */ });
/* harmony import */ var _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./VoxelTag.types */ "../../packages/vlox/dist/Voxels/Data/VoxelTag.types.js");

class VoxelTagsRegister {
    static IncludedVoxelTags = [
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.substance,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.renderedMaterial,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.voxelMaterial,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.hardness,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.colliderID,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.checkCollisions,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.isLightSource,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.lightValue,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.noAO,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.isTransparent,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.canHaveSecondary,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.isPowerSource,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.canBePowered,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.canCarryPower,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.canHoldPower,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.powerValue,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.fullBlock,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.simulationBehavior,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.ph,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.friction,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.adhesion,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.porosity,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.shearStrength,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.albedoValue,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.isRadiationSource,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.radiationValue,
    ];
    static IncludedSubstnacesTags = [
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelSubstanceTagIdds.parent,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelSubstanceTagIdds.isSolid,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelSubstanceTagIdds.isTransparent,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelSubstanceTagIdds.isLiquid,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelSubstanceTagIdds.flowRate,
        _VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelSubstanceTagIdds.isWindAffected,
    ];
    static VoxelTagDefaults = {
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.renderedMaterial]: "dve_solid",
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.substance]: "dve_solid",
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.colliderID]: "dve_cube",
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.simulationBehavior]: "dve_default",
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.ph]: 7,
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.friction]: 0.5,
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.adhesion]: 0,
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.porosity]: 0,
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.shearStrength]: 100,
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.albedoValue]: 0.3,
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.isRadiationSource]: false,
        [_VoxelTag_types__WEBPACK_IMPORTED_MODULE_0__.VoxelTagIds.radiationValue]: 0,
    };
    static VoxelTags = [];
    /** Pre-computed set of numeric voxel IDs that are radiation sources. */
    static RadiationSourceIds = new Set();
    static SubstanceTagDefaults = {};
    static SubstanceTags = [];
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Geometry/AOOcclusionFaceIndex.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Geometry/AOOcclusionFaceIndex.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AOOcclusionFaceIndex: () => (/* binding */ AOOcclusionFaceIndex)
/* harmony export */ });
/* harmony import */ var _Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Util/Binary/BinaryArrays */ "../../packages/vlox/dist/Util/Binary/BinaryArrays.js");
/* harmony import */ var _VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VoxelRelativeCubeIndex */ "../../packages/vlox/dist/Voxels/Geometry/VoxelRelativeCubeIndex.js");


const flatIndexSize = _VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__.VoxelRelativeCubeIndex.flatIndex.size;
function getIndex(geometryId, directionIndex, faceIndex, totalFaces, vertexIndex) {
    const start = totalFaces * 4 * flatIndexSize * geometryId +
        directionIndex * (totalFaces * 4);
    return start + faceIndex * 4 + vertexIndex;
}
class AOOcclusionFaceIndex {
    view;
    totalFaces;
    constructor(data) {
        this.view = new Uint8Array(data.buffer);
        this.totalFaces = data.totalFaces;
    }
    getValue(geometryId, directionIndex, faceIndex, vertexIndex) {
        return (0,_Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_0__.getBitArrayIndex)(this.view, getIndex(geometryId, directionIndex, faceIndex, this.totalFaces, vertexIndex));
    }
    setValue(geometryId, directionIndex, faceIndex, vertexIndex, value = 0) {
        return (0,_Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_0__.setBitArrayIndex)(this.view, getIndex(geometryId, directionIndex, faceIndex, this.totalFaces, vertexIndex), value);
    }
    toJSON() {
        return {
            buffer: this.view.buffer,
            totalFaces: this.totalFaces,
        };
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Geometry/CulledOcclusionFaceIndex.js"
/*!****************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Geometry/CulledOcclusionFaceIndex.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CulledOcclusionFaceIndex: () => (/* binding */ CulledOcclusionFaceIndex)
/* harmony export */ });
/* harmony import */ var _Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Util/Binary/BinaryArrays */ "../../packages/vlox/dist/Util/Binary/BinaryArrays.js");
/* harmony import */ var _VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VoxelRelativeCubeIndex */ "../../packages/vlox/dist/Voxels/Geometry/VoxelRelativeCubeIndex.js");


const flatIndexSize = _VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__.VoxelRelativeCubeIndex.flatIndex.size;
function getIndex(geometryId, directionIndex, faceIndex, totalFaces) {
    const start = totalFaces * flatIndexSize * geometryId + directionIndex * totalFaces;
    return start + faceIndex;
}
class CulledOcclusionFaceIndex {
    view;
    totalFaces;
    constructor(data) {
        this.view = new Uint8Array(data.buffer);
        this.totalFaces = data.totalFaces;
    }
    getValue(geometryId, directionIndex, faceIndex) {
        return (0,_Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_0__.getBitArrayIndex)(this.view, getIndex(geometryId, directionIndex, faceIndex, this.totalFaces));
    }
    setValue(geometryId, directionIndex, faceIndex, value = 0) {
        return (0,_Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_0__.setBitArrayIndex)(this.view, getIndex(geometryId, directionIndex, faceIndex, this.totalFaces), value);
    }
    toJSON() {
        return {
            buffer: this.view.buffer,
            totalFaces: this.totalFaces,
        };
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Geometry/VoxelRelativeCubeIndex.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Geometry/VoxelRelativeCubeIndex.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelRelativeCubeIndex: () => (/* binding */ VoxelRelativeCubeIndex),
/* harmony export */   VoxelRelativeCubeIndexPositionMap: () => (/* binding */ VoxelRelativeCubeIndexPositionMap)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");

class VoxelRelativeCubeIndex {
    static flatIndex = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Flat3DIndex.GetXYZOrder();
    static getIndex(x, y, z) {
        return this.flatIndex.getIndexXYZ(x + 1, y + 1, z + 1);
    }
}
VoxelRelativeCubeIndex.flatIndex.setBounds(3, 3, 3);
const VoxelRelativeCubeIndexPositionMap = [];
for (let i = 0; i < VoxelRelativeCubeIndex.flatIndex.size; i++) {
    VoxelRelativeCubeIndexPositionMap[i] = VoxelRelativeCubeIndex.flatIndex
        .getXYZ(i)
        .map((_) => _ - 1);
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Logic/Classes/Types/VoxelLogicPoweredType.js"
/*!************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Logic/Classes/Types/VoxelLogicPoweredType.js ***!
  \************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelLogicPoweredType: () => (/* binding */ VoxelLogicPoweredType)
/* harmony export */ });
/* harmony import */ var _VoxelLogicType__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../VoxelLogicType */ "../../packages/vlox/dist/Voxels/Logic/Classes/VoxelLogicType.js");

class VoxelLogicPoweredType extends _VoxelLogicType__WEBPACK_IMPORTED_MODULE_0__.VoxelLogicType {
    init() { }
    run(voxel) {
        return voxel.getPower() > 0;
    }
    *getEffects() {
        for (const effect of this.data.on)
            yield effect;
        for (const effect of this.data.off)
            yield effect;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Logic/Classes/Types/VoxelLogicStateType.js"
/*!**********************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Logic/Classes/Types/VoxelLogicStateType.js ***!
  \**********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelLogicStateType: () => (/* binding */ VoxelLogicStateType)
/* harmony export */ });
/* harmony import */ var _VoxelLogicType__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../VoxelLogicType */ "../../packages/vlox/dist/Voxels/Logic/Classes/VoxelLogicType.js");

class VoxelLogicStateType extends _VoxelLogicType__WEBPACK_IMPORTED_MODULE_0__.VoxelLogicType {
    keys;
    init() {
        this.keys = Object.keys(this.data.value);
    }
    run(voxel) {
        this.voxelLogic.schema.startEncoding(voxel.getState());
        for (let i = 0; i < this.keys.length; i++) {
            const key = this.keys[i];
            if (this.data.value[key] !== this.voxelLogic.schema.get(key)) {
                return false;
            }
        }
        return true;
    }
    *getEffects() {
        for (const effect of this.data.true)
            yield effect;
        for (const effect of this.data.false)
            yield effect;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Logic/Classes/VoxelLogic.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Logic/Classes/VoxelLogic.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelLogic: () => (/* binding */ VoxelLogic)
/* harmony export */ });
/* harmony import */ var _VoxelLogicRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../VoxelLogicRegister */ "../../packages/vlox/dist/Voxels/Logic/VoxelLogicRegister.js");
/* harmony import */ var _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");


class VoxelLogic {
    voxelId;
    types = [];
    effectedTags = new Map();
    schema;
    constructor(voxelId, data) {
        this.voxelId = voxelId;
        this.schema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_1__.VoxelSchemas.getStateSchema(voxelId);
        for (const logicData of data) {
            const LogicTypeClass = _VoxelLogicRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelLogicRegister.get(logicData.type);
            const newLogicType = new LogicTypeClass(this, logicData);
            this.types.push(newLogicType);
            for (const effect of newLogicType.getEffects()) {
                if (effect.type == "tag") {
                    let effects = this.effectedTags.get(effect.tagId);
                    if (!effects) {
                        effects = [];
                        this.effectedTags.set(effect.tagId, effects);
                    }
                    if (!effects.includes(newLogicType)) {
                        effects.push(newLogicType);
                    }
                }
            }
        }
        for (const type of this.types) {
            type.init();
        }
    }
    getTagValue(tagId, cursor) {
        let effects = this.effectedTags.get(tagId);
        if (!effects)
            return null;
        let finalValue = null;
        for (let i = 0; i < effects.length; i++) {
            const effect = effects[i];
            finalValue = effect.run(cursor);
        }
        return finalValue;
    }
    registerEffectOnTag(tagId, effect) { }
    hasTag(tag) {
        return this.effectedTags.has(tag);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Logic/Classes/VoxelLogicType.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Logic/Classes/VoxelLogicType.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelLogicType: () => (/* binding */ VoxelLogicType)
/* harmony export */ });
class VoxelLogicType {
    voxelLogic;
    data;
    constructor(voxelLogic, data) {
        this.voxelLogic = voxelLogic;
        this.data = data;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Logic/VoxelLogicRegister.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Logic/VoxelLogicRegister.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelLogicRegister: () => (/* binding */ VoxelLogicRegister)
/* harmony export */ });
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Classes_VoxelLogic__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Classes/VoxelLogic */ "../../packages/vlox/dist/Voxels/Logic/Classes/VoxelLogic.js");
/* harmony import */ var _Classes_Types_VoxelLogicPoweredType__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Classes/Types/VoxelLogicPoweredType */ "../../packages/vlox/dist/Voxels/Logic/Classes/Types/VoxelLogicPoweredType.js");
/* harmony import */ var _Classes_Types_VoxelLogicStateType__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Classes/Types/VoxelLogicStateType */ "../../packages/vlox/dist/Voxels/Logic/Classes/Types/VoxelLogicStateType.js");




class VoxelLogicRegister {
    static voxels = [];
    static types = new Map();
    static get(id) {
        const typeClass = VoxelLogicRegister.types.get(id);
        if (!typeClass)
            throw new Error(`Logic type ${id} does not exist`);
        return typeClass;
    }
    static register(id, logicData) {
        const voxelId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(id);
        this.voxels[voxelId] = new _Classes_VoxelLogic__WEBPACK_IMPORTED_MODULE_1__.VoxelLogic(id, logicData);
    }
    static registerType(id, logic) {
        this.types.set(id, logic);
    }
}
VoxelLogicRegister.registerType("powered", _Classes_Types_VoxelLogicPoweredType__WEBPACK_IMPORTED_MODULE_2__.VoxelLogicPoweredType);
VoxelLogicRegister.registerType("state", _Classes_Types_VoxelLogicStateType__WEBPACK_IMPORTED_MODULE_3__.VoxelLogicStateType);


/***/ },

/***/ "../../packages/vlox/dist/Voxels/State/Reltional/Conditions/SameVoxelConditions.js"
/*!*****************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/State/Reltional/Conditions/SameVoxelConditions.js ***!
  \*****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SameVoxelCondition: () => (/* binding */ SameVoxelCondition)
/* harmony export */ });
/* harmony import */ var _ShapeStateSchemaRelationsCondition__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ShapeStateSchemaRelationsCondition */ "../../packages/vlox/dist/Voxels/State/Reltional/Conditions/ShapeStateSchemaRelationsCondition.js");

class SameVoxelCondition extends _ShapeStateSchemaRelationsCondition__WEBPACK_IMPORTED_MODULE_0__.ShapeStateSchemaRelationsCondition {
    data;
    constructor(builder, data) {
        super(builder);
        this.data = data;
    }
    evulate() {
        const nx = this.builder.position.x + this.data.direction[0];
        const ny = this.builder.position.y + this.data.direction[1];
        const nz = this.builder.position.z + this.data.direction[2];
        if (!this.builder.dataCursor.inBounds(nx, ny, nz))
            return false;
        const nVoxel = this.builder.dataCursor.getVoxel(nx, ny, nz);
        if (!nVoxel)
            return false;
        return this.builder.voxel.isSameVoxel(nVoxel);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/State/Reltional/Conditions/ShapeStateSchemaRelationsCondition.js"
/*!********************************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/State/Reltional/Conditions/ShapeStateSchemaRelationsCondition.js ***!
  \********************************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ShapeStateSchemaRelationsCondition: () => (/* binding */ ShapeStateSchemaRelationsCondition)
/* harmony export */ });
class ShapeStateSchemaRelationsCondition {
    builder;
    constructor(builder) {
        this.builder = builder;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/State/Reltional/ReltionalStateBuilder.js"
/*!********************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/State/Reltional/ReltionalStateBuilder.js ***!
  \********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReltionalStateBuilder: () => (/* binding */ ReltionalStateBuilder)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Conditions_SameVoxelConditions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Conditions/SameVoxelConditions */ "../../packages/vlox/dist/Voxels/State/Reltional/Conditions/SameVoxelConditions.js");


class ReltionalStateBuilder {
    binarySchema;
    schemaNodes;
    name;
    position = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    voxel;
    dataCursor;
    nodes = new Map();
    constructor(binarySchema, schemaNodes) {
        this.binarySchema = binarySchema;
        this.schemaNodes = schemaNodes;
        for (const node of schemaNodes) {
            const conditions = [];
            for (const cond of node.conditions) {
                if (cond.type == "same-voxel") {
                    conditions.push(new _Conditions_SameVoxelConditions__WEBPACK_IMPORTED_MODULE_1__.SameVoxelCondition(this, cond));
                }
            }
            this.nodes.set(node.name, conditions);
        }
    }
    buildState() {
        if (!this.nodes.size)
            return 0;
        this.binarySchema.startEncoding(0);
        for (const [nodeId, conditions] of this.nodes) {
            let value = 1;
            const conditionsLength = conditions.length;
            for (let i = 0; i < conditionsLength; i++) {
                if (!conditions[i].evulate()) {
                    value = 0;
                    break;
                }
            }
            this.binarySchema.setNumber(nodeId, value);
        }
        return this.binarySchema.getEncoded();
    }
    getSchema() {
        return this.schemaNodes;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/State/Schema/BinarySchema.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/State/Schema/BinarySchema.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinarySchema: () => (/* binding */ BinarySchema)
/* harmony export */ });
/* harmony import */ var _BinarySchemaNode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinarySchemaNode */ "../../packages/vlox/dist/Voxels/State/Schema/BinarySchemaNode.js");

class BinarySchema {
    nodeMap = new Map();
    nodes = [];
    constructor(schema) {
        for (const node of schema) {
            const newNode = new _BinarySchemaNode__WEBPACK_IMPORTED_MODULE_0__.BinarySchemaNode(node);
            this.nodes.push(newNode);
            this.nodeMap.set(node.name, newNode);
        }
    }
    _value = 0;
    toStateString() {
        if (!this.nodes.length)
            return "*";
        let stateString = [];
        for (let i = 0; i < this.nodes.length; i++) {
            stateString.push(`${this.nodes[i].name}=${String(this.get(this.nodes[i].name))}`);
        }
        return stateString.join(",");
    }
    readString(stateString) {
        if (stateString == "*")
            return 0;
        const split = stateString.split(",");
        let ecnoded = 0;
        for (const pair of split) {
            const [key, v] = pair.split("=");
            if (v == "*")
                continue;
            const node = this.nodeMap.get(key);
            if (!node)
                continue;
            if (node.valuePalette) {
                const value = node.valuePalette.getNumberId(v);
                if (value === undefined)
                    throw new Error(`Binary schema string node value with id ${v} does not exist.`);
                ecnoded = node.setValue(ecnoded, value);
            }
            else {
                ecnoded = node.setValue(ecnoded, Number(v));
            }
        }
        return ecnoded;
    }
    fromStateObject(stateObject) {
        let encodedValue = 0;
        for (let i = 0; i < stateObject.length; i += 2) {
            const key = stateObject[i];
            if (typeof key !== "string")
                continue;
            const value = stateObject[i + 1];
            const node = this.nodeMap.get(key);
            if (!node)
                continue;
            if (typeof value == "string") {
                if (!node.valuePalette)
                    continue;
                encodedValue = node.setValue(encodedValue, node.valuePalette.getNumberId(value) || 0);
                continue;
            }
            encodedValue = node.setValue(encodedValue, value);
        }
        return encodedValue;
    }
    getStateObject(stateValue) {
        const stateArray = [];
        for (const node of this.nodes) {
            if (node.valuePalette) {
                stateArray.push(node.name, node.valuePalette.getStringId(node.getValue(stateValue)));
                continue;
            }
            stateArray.push(node.name, node.getValue(stateValue));
        }
        return stateArray;
    }
    compareString(stateString, ecnoded) {
        if (stateString == "*")
            return true;
        const split = stateString.split(",");
        for (const pair of split) {
            const [key, v] = pair.split("=");
            if (v == "*")
                continue;
            const node = this.nodeMap.get(key);
            if (!node)
                continue;
            if (node.valuePalette) {
                const value = node.valuePalette.getNumberId(v);
                if (value === undefined)
                    throw new Error(`Binary schema string node value  with id ${key} does not exist.`);
                if (node.getValue(ecnoded) !== value) {
                    return false;
                }
            }
            else {
                if (node.getValue(ecnoded) !== Number(v)) {
                    return false;
                }
            }
        }
        return true;
    }
    startEncoding(value = 0) {
        this._value = value;
        return this;
    }
    get(id) {
        const node = this.nodeMap.get(id);
        if (!node)
            throw new Error(`Node with ${id} does not exist.`);
        if (node.valuePalette)
            return node.valuePalette.getStringId(node.getValue(this._value));
        return node.getValue(this._value);
    }
    getNumber(id) {
        const node = this.nodeMap.get(id);
        if (!node)
            throw new Error(`Node with ${id} does not exist.`);
        return node.getValue(this._value);
    }
    getValue(id) {
        const node = this.nodeMap.get(id);
        if (!node)
            throw new Error(`Node with ${id} does not exist.`);
        if (!node.valuePalette)
            throw new Error(`Node with ${id} does not have a value palette.`);
        return node.valuePalette.getStringId(node.getValue(this._value));
    }
    setNumber(id, value) {
        const node = this.nodeMap.get(id);
        if (!node)
            throw new Error(`Node with ${id} does not exist.`);
        this._value = node.setValue(this._value, value);
        return this;
    }
    setValue(id, value) {
        const node = this.nodeMap.get(id);
        if (!node)
            throw new Error(`Node with ${id} does not exist.`);
        if (!node.valuePalette)
            throw new Error(`Node with ${id} does not have a value palette.`);
        this._value = node.setValue(this._value, node.valuePalette.getNumberId(value));
        return this;
    }
    getEncoded() {
        return this._value;
    }
    getSchema() {
        return this.nodes.map((_) => _.data);
    }
    totalStates() {
        if (this.nodes.length === 0)
            return 1;
        let total = 1;
        for (const node of this.nodes) {
            if (node.data.values) {
                total *= node.data.values.length;
            }
            else {
                total *= node.bitMask + 1;
            }
        }
        return total;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/State/Schema/BinarySchemaNode.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/State/Schema/BinarySchemaNode.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinarySchemaNode: () => (/* binding */ BinarySchemaNode)
/* harmony export */ });
/* harmony import */ var _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Util/StringPalette */ "../../packages/vlox/dist/Util/StringPalette.js");

class BinarySchemaNode {
    data;
    get name() {
        return this.data.name;
    }
    valuePalette;
    bitIndex = 0;
    bitMask = 0;
    constructor(data) {
        this.data = data;
        this.bitIndex = data.bitIndex;
        this.bitMask = (1 << data.bitSize) - 1;
        if (data.values)
            this.valuePalette = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__.StringPalette(data.values);
    }
    getValue(data) {
        return (data & (this.bitMask << this.bitIndex)) >> this.bitIndex;
    }
    setValue(data, value) {
        return ((data & ~(this.bitMask << this.bitIndex)) |
            ((value & this.bitMask) << this.bitIndex));
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js"
/*!*************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/State/VoxelSchemas.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelSchemas: () => (/* binding */ VoxelSchemas)
/* harmony export */ });
/* harmony import */ var _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Reltional_ReltionalStateBuilder__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Reltional/ReltionalStateBuilder */ "../../packages/vlox/dist/Voxels/State/Reltional/ReltionalStateBuilder.js");
/* harmony import */ var _Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Schema/BinarySchema */ "../../packages/vlox/dist/Voxels/State/Schema/BinarySchema.js");



class VoxelSchemas {
    //maps voxel model ids to the their state scehma
    static state = new Map();
    //maps voxel model number ids to their state schemas
    static stateMap = [];
    //maps voxel ids to their mod schemao
    static mod = new Map();
    //maps voxel  number ids to their state schemas
    static modMap = [];
    //maps voxel model ids to their reltional state schema
    static relationalState = new Map();
    //maps voxel model number ids to their reltional state schema
    static relationalStateMap = [];
    //maps voxel model ids = their reltional state builder
    static reltionalStateBuilder = new Map();
    //maps voxel model number ids = their reltional state builder
    static reltionalStateBuilderMap = [];
    //maps voxel ids to their reltional mod schema
    static relationalMod = new Map();
    //maps voxel number ids to their reltional mod schema
    static relationalModMap = [];
    //maps voxel ids to their reltional mod builder
    static reltionalModBuilder = new Map();
    //maps voxel number ids to their reltional mod builder
    static reltionalModBuilderMap = [];
    static getStateSchema(voxelId) {
        const modelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getStringId(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelsIndex[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(voxelId)]);
        return this.state.get(modelId);
    }
    static buildMaps() {
        for (const [key, schema] of this.state) {
            this.stateMap[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getNumberId(key)] = schema;
        }
        for (const [key, schema] of this.relationalState) {
            this.relationalStateMap[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getNumberId(key)] = schema;
        }
        for (const [key, schema] of this.reltionalStateBuilder) {
            this.reltionalStateBuilderMap[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getNumberId(key)] = schema;
        }
        for (const [key, schema] of this.mod) {
            this.modMap[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(key)] = schema;
        }
        for (const [key, schema] of this.relationalMod) {
            this.relationalModMap[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(key)] = schema;
        }
        for (const [key, schema] of this.reltionalModBuilder) {
            this.reltionalModBuilderMap[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(key)] = schema;
        }
    }
    static export() {
        return {
            state: [...this.state].map(([key, value]) => [key, value.getSchema()]),
            mod: [...this.mod].map(([key, value]) => [key, value.getSchema()]),
            relationalState: [...this.relationalState].map(([key, value]) => [
                key,
                value.getSchema(),
            ]),
            reltionalStateBuilder: [...this.reltionalStateBuilder].map(([key, value]) => [key, value.getSchema()]),
            relationalMod: [...this.relationalMod].map(([key, value]) => [
                key,
                value.getSchema(),
            ]),
            reltionalModBuilder: [...this.reltionalModBuilder].map(([key, value]) => [
                key,
                value.getSchema(),
            ]),
        };
    }
    static import(exported) {
        this.state = new Map(exported.state.map(([key, nodes]) => [key, new _Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_2__.BinarySchema(nodes)]));
        this.mod = new Map(exported.mod.map(([key, nodes]) => [key, new _Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_2__.BinarySchema(nodes)]));
        this.relationalState = new Map(exported.relationalState.map(([key, nodes]) => [
            key,
            new _Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_2__.BinarySchema(nodes),
        ]));
        this.reltionalStateBuilder = new Map(exported.reltionalStateBuilder.map(([key, nodes]) => [
            key,
            new _Reltional_ReltionalStateBuilder__WEBPACK_IMPORTED_MODULE_1__.ReltionalStateBuilder(this.relationalState.get(key), nodes),
        ]));
        this.relationalMod = new Map(exported.relationalMod.map(([key, nodes]) => [
            key,
            new _Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_2__.BinarySchema(nodes),
        ]));
        this.reltionalModBuilder = new Map(exported.reltionalModBuilder.map(([key, nodes]) => [
            key,
            new _Reltional_ReltionalStateBuilder__WEBPACK_IMPORTED_MODULE_1__.ReltionalStateBuilder(this.relationalMod.get(key), nodes),
        ]));
        this.buildMaps();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Dimension/Dimension.js"
/*!*************************************************************!*\
  !*** ../../packages/vlox/dist/World/Dimension/Dimension.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Dimension: () => (/* binding */ Dimension)
/* harmony export */ });
class Dimension {
    static CreateNew(index, id = "") {
        return new Dimension({
            id,
            index,
            sectors: new Map(),
        });
    }
    constructor(data) {
        return Object.assign(this, data);
    }
    set(sectorId, region) {
        this.sectors.set(sectorId, region);
    }
    delete(sectorId) {
        this.sectors.delete(sectorId);
    }
    get(sectorId) {
        return this.sectors.get(sectorId);
    }
    getData() {
        return {
            id: this.id,
            index: this.index,
        };
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Section/Section.js"
/*!*********************************************************!*\
  !*** ../../packages/vlox/dist/World/Section/Section.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Section: () => (/* binding */ Section)
/* harmony export */ });
/* harmony import */ var _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../WorldSpaces.js */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Sector_Sector_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Sector/Sector.js */ "../../packages/vlox/dist/World/Sector/Sector.js");
/* harmony import */ var _Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Util/Binary/BinaryArrays.js */ "../../packages/vlox/dist/Util/Binary/BinaryArrays.js");
/* harmony import */ var _SectionState_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SectionState.js */ "../../packages/vlox/dist/World/Section/SectionState.js");
/* harmony import */ var _Util_Binary_BinaryFunctions_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Util/Binary/BinaryFunctions.js */ "../../packages/vlox/dist/Util/Binary/BinaryFunctions.js");





const temp = [0, 0];
class Section {
    static GetBufferSize() {
        const voxelSize = _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.volumne;
        const height = _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y;
        return (0,_Util_Binary_BinaryFunctions_js__WEBPACK_IMPORTED_MODULE_4__.forceMultipleOf4)(
        //----- state
        //4 tick counters
        4 * 4 +
            //2 bytes for flags
            2 +
            //voxelMap
            height / 8 +
            //dirtyMap
            height / 8 +
            //bureid
            voxelSize / 8 +
            //---- voxel data arrays
            //ids
            voxelSize * 2 +
            //light
            voxelSize * 2 +
            //level
            voxelSize +
            //secondary
            voxelSize * 2 +
            //radiation
            voxelSize);
    }
    static GetArrayStartIndex(index) {
        return index * Section.GetBufferSize() + _Sector_Sector_js__WEBPACK_IMPORTED_MODULE_1__.Sector.GetHeaderSize();
    }
    position = [0, 0, 0];
    _Flags = _SectionState_js__WEBPACK_IMPORTED_MODULE_3__.SectionStateDefaultFlags;
    _Ticks = _SectionState_js__WEBPACK_IMPORTED_MODULE_3__.SectionStateDefaultTicks;
    index;
    sector;
    view;
    updatePosition() {
        const sector = this.sector;
        const index = this.index;
        this.position = _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.getPositionFromIndexVec3Array(index, this.position);
        this.position[0] =
            this.position[0] * _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.x + sector.position[0];
        this.position[1] =
            this.position[1] * _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y + sector.position[1];
        this.position[2] =
            this.position[2] * _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.z + sector.position[2];
    }
    setBuffer(sector, buffer, index) {
        this.index = index;
        this.sector = sector;
        this.updatePosition();
        const voxelSize = _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.volumne;
        const height = _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y;
        const startingIndex = Section.GetArrayStartIndex(index);
        this.view = new Uint8Array(buffer, startingIndex, Section.GetBufferSize());
        let bufferStart = startingIndex;
        this.tickArray = new Uint32Array(buffer, bufferStart, 4);
        bufferStart += 4 * Uint32Array.BYTES_PER_ELEMENT;
        this.flagArray = new Uint8Array(buffer, bufferStart, 2);
        bufferStart += 2;
        this.voxelMap = new Uint8Array(buffer, bufferStart, height / 8);
        bufferStart += height / 8;
        this.dirtyMap = new Uint8Array(buffer, bufferStart, height / 8);
        bufferStart += height / 8;
        this.buried = new Uint8Array(buffer, bufferStart, voxelSize / 8);
        bufferStart += voxelSize / 8;
        this.ids = new Uint16Array(buffer, bufferStart, voxelSize);
        bufferStart += voxelSize * Uint16Array.BYTES_PER_ELEMENT;
        this.light = new Uint16Array(buffer, bufferStart, voxelSize);
        bufferStart += voxelSize * Uint16Array.BYTES_PER_ELEMENT;
        this.secondary = new Uint16Array(buffer, bufferStart, voxelSize);
        bufferStart += voxelSize * Uint16Array.BYTES_PER_ELEMENT;
        this.level = new Uint8Array(buffer, bufferStart, voxelSize);
        bufferStart += voxelSize;
        this.radiation = new Uint8Array(buffer, bufferStart, voxelSize);
        bufferStart += voxelSize;
    }
    clear() {
        this.flagArray = null;
        this.voxelMap = null;
        this.dirtyMap = null;
        this.buried = null;
        this.ids = null;
        this.light = null;
        this.secondary = null;
        this.level = null;
        this.radiation = null;
    }
    getPosition() {
        return this.position;
    }
    setBitFlag(index, value) {
        (0,_Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__.setBitAtomicArrayIndex)(this.flagArray, index, value ? 1 : 0);
    }
    getBitFlag(index) {
        return (0,_Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__.getBitAtomicArrayIndex)(this.flagArray, index) == 1;
    }
    isInProgress() {
        return this.getBitFlag(_SectionState_js__WEBPACK_IMPORTED_MODULE_3__.SectionStateDefaultFlags.inProgress);
    }
    setInProgress(inProgress) {
        this.setBitFlag(_SectionState_js__WEBPACK_IMPORTED_MODULE_3__.SectionStateDefaultFlags.inProgress, inProgress);
    }
    isLogicUpdateInProgress() {
        return this.getBitFlag(_SectionState_js__WEBPACK_IMPORTED_MODULE_3__.SectionStateDefaultFlags.logicUpdateInProgress);
    }
    setLogicUpdateInProgress(inProgress) {
        this.setBitFlag(_SectionState_js__WEBPACK_IMPORTED_MODULE_3__.SectionStateDefaultFlags.logicUpdateInProgress, inProgress);
    }
    getBuried(index) {
        return (0,_Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__.getBitArrayIndex)(this.buried, index) == 1;
    }
    setBuried(index, value) {
        return (0,_Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__.setBitArrayIndex)(this.buried, index, value ? 1 : 0);
    }
    setHasVoxel(y, hasVoxel) {
        return (0,_Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__.setBitArrayIndex)(this.voxelMap, y, hasVoxel ? 1 : 0);
    }
    getHasVoxel(y) {
        return (0,_Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__.getBitArrayIndex)(this.voxelMap, y) == 1;
    }
    setHasVoxelDirty(y, dirty) {
        return (0,_Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__.setBitArrayIndex)(this.dirtyMap, y, dirty ? 1 : 0);
    }
    getHasVoxelDirty(y) {
        return (0,_Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__.getBitArrayIndex)(this.dirtyMap, y) == 1;
    }
    getTick(tick) {
        return this.tickArray[tick];
    }
    incrementTick(tick) {
        this.tickArray[tick]++;
    }
    canRender() {
        const [min, max] = this.getMinMax();
        return min !== Math.abs(Infinity) && max !== Math.abs(Infinity);
    }
    getMinMax() {
        let min = Infinity;
        let max = -Infinity;
        let i = _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y;
        while (i--) {
            if (this.getHasVoxel(i) || this.getHasVoxelDirty(i)) {
                if (i < min)
                    min = i;
                if (i > max)
                    max = i;
            }
        }
        temp[0] = min;
        temp[1] = max;
        return temp;
    }
    storeFlags() {
        const stored = {};
        for (const key in _SectionState_js__WEBPACK_IMPORTED_MODULE_3__.SectionState.StoredFlags) {
            stored[key] = this.getBitFlag(_SectionState_js__WEBPACK_IMPORTED_MODULE_3__.SectionState.StoredFlags[key]);
        }
        return stored;
    }
    loadFlags(flags) {
        for (const flag in flags) {
            const storedIndex = _SectionState_js__WEBPACK_IMPORTED_MODULE_3__.SectionState.StoredFlags[flag];
            if (storedIndex === undefined) {
                console.warn(`${flag} does not exist on stored flags for section`);
                continue;
            }
            this.setBitFlag(storedIndex, flags[flag]);
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Section/SectionState.js"
/*!**************************************************************!*\
  !*** ../../packages/vlox/dist/World/Section/SectionState.js ***!
  \**************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectionState: () => (/* binding */ SectionState),
/* harmony export */   SectionStateDefaultFlags: () => (/* binding */ SectionStateDefaultFlags),
/* harmony export */   SectionStateDefaultTicks: () => (/* binding */ SectionStateDefaultTicks)
/* harmony export */ });
var SectionStateDefaultFlags;
(function (SectionStateDefaultFlags) {
    SectionStateDefaultFlags[SectionStateDefaultFlags["inProgress"] = 0] = "inProgress";
    SectionStateDefaultFlags[SectionStateDefaultFlags["logicUpdateInProgress"] = 1] = "logicUpdateInProgress";
})(SectionStateDefaultFlags || (SectionStateDefaultFlags = {}));
var SectionStateDefaultTicks;
(function (SectionStateDefaultTicks) {
    SectionStateDefaultTicks[SectionStateDefaultTicks["displayDirty"] = 0] = "displayDirty";
    SectionStateDefaultTicks[SectionStateDefaultTicks["logicDirty"] = 1] = "logicDirty";
    SectionStateDefaultTicks[SectionStateDefaultTicks["propagationDirty"] = 2] = "propagationDirty";
})(SectionStateDefaultTicks || (SectionStateDefaultTicks = {}));
class SectionState {
    /**The default bit flags for sections */
    static Flags = SectionStateDefaultFlags;
    static Ticks = SectionStateDefaultTicks;
    /**A record of bit flags tht are preserved when the section is stored */
    static StoredFlags = {};
}


/***/ },

/***/ "../../packages/vlox/dist/World/Sector/Sector.js"
/*!*******************************************************!*\
  !*** ../../packages/vlox/dist/World/Sector/Sector.js ***!
  \*******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Sector: () => (/* binding */ Sector)
/* harmony export */ });
/* harmony import */ var _Section_Section_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Section/Section.js */ "../../packages/vlox/dist/World/Section/Section.js");
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Util/Binary/BinaryArrays.js */ "../../packages/vlox/dist/Util/Binary/BinaryArrays.js");
/* harmony import */ var _SectorState_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SectorState.js */ "../../packages/vlox/dist/World/Sector/SectorState.js");
/* harmony import */ var _Util_Binary_BinaryFunctions_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Util/Binary/BinaryFunctions.js */ "../../packages/vlox/dist/Util/Binary/BinaryFunctions.js");
/* harmony import */ var _WorldRegister_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../WorldRegister.js */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../Settings/EngineSettings.js */ "../../packages/vlox/dist/Settings/EngineSettings.js");







const temp = [0, 0];
class Sector {
    static FlagIds = _SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorState.Flags;
    static TimeStampIds = _SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorState.TimeStamps;
    static GetHeaderSize() {
        return (0,_Util_Binary_BinaryFunctions_js__WEBPACK_IMPORTED_MODULE_4__.forceMultipleOf4)(
        //12 bytes fot flags
        12 +
            //12 * 4 bytes for time stamps
            12 * 4);
    }
    static GetBufferSize() {
        const totalSections = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.y / _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.section.bounds.y;
        return this.GetHeaderSize() + _Section_Section_js__WEBPACK_IMPORTED_MODULE_0__.Section.GetBufferSize() * totalSections;
    }
    static CreateNewBuffer() {
        return _Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_6__.EngineSettings.settings.memoryAndCPU.useSharedMemory
            ? new SharedArrayBuffer(this.GetBufferSize())
            : new ArrayBuffer(this.GetBufferSize());
    }
    sections = [];
    bufferView;
    position = [0, 0, 0];
    _released = false;
    setReleased(released) {
        this._released = released;
    }
    isReleased() {
        return this._released;
    }
    _checkedOut = false;
    /**Set if the sector is checked out into another thread.  */
    setCheckedOut(checkedOut) {
        this._checkedOut = checkedOut;
    }
    /**Will return true if the sector is checked out into another thread. */
    isCheckedOut() {
        return this._checkedOut || this.buffer.byteLength == 0;
    }
    /**Returns a promise that will resolve when the sector is no longer checked out. */
    waitTillCheckedIn() {
        if (!this._checkedOut)
            return true;
        return new Promise((resolve) => {
            const inte = () => {
                if (!this._checkedOut)
                    return resolve(true);
                setTimeout(inte, 10);
            };
            inte();
        });
    }
    _locked = false;
    /**Set if the secotr is locked and can't be checked out.*/
    setLocked(locked) {
        this._locked = locked;
    }
    /**Will return true if the sector is locked out and can't be checked out. */
    isLocked() {
        return this._locked;
    }
    setBuffer(buffer) {
        this.buffer = buffer;
        this.flagArray = new Uint8Array(buffer, 0, 12);
        this.timeStampArray = new Uint32Array(buffer, 12, 12);
        this.bufferView = new Uint8Array(buffer);
        const totalSections = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.sectionVolumne;
        for (let i = 0; i < totalSections; i++) {
            this.sections[i] = _WorldRegister_js__WEBPACK_IMPORTED_MODULE_5__.WorldRegister._pools._sections.length
                ? _WorldRegister_js__WEBPACK_IMPORTED_MODULE_5__.WorldRegister._pools._sections.shift()
                : new _Section_Section_js__WEBPACK_IMPORTED_MODULE_0__.Section();
            this.sections[i].setBuffer(this, buffer, i);
        }
    }
    clear() {
        this.flagArray = null;
        this.timeStampArray = null;
        this.bufferView = null;
    }
    updateSectionDirectly(index, view) {
        this.sections[index].view.set(view);
    }
    getSection(x, y, z) {
        return this.sections[_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.section.getIndex(x, y, z)];
    }
    setBitFlag(index, value) {
        (0,_Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__.setBitAtomicArrayIndex)(this.flagArray, index, value ? 1 : 0);
    }
    getBitFlag(index) {
        return (0,_Util_Binary_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_2__.getBitAtomicArrayIndex)(this.flagArray, index) == 1;
    }
    isDisplayDirty() {
        return this.getBitFlag(_SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorStateDefaultBitFlags.displayDirty);
    }
    setDisplayDirty(stored) {
        this.setBitFlag(_SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorStateDefaultBitFlags.displayDirty, stored);
    }
    isLogicDirty() {
        return this.getBitFlag(_SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorStateDefaultBitFlags.logicDirty);
    }
    setLogicDirty(stored) {
        this.setBitFlag(_SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorStateDefaultBitFlags.logicDirty, stored);
    }
    setStored(stored) {
        this.setBitFlag(_SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorStateDefaultBitFlags.stored, stored);
    }
    isStored() {
        return this.getBitFlag(_SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorStateDefaultBitFlags.stored);
    }
    setTimeStamp(index, value) {
        this.timeStampArray[index] = value;
    }
    getTimeStamp(index) {
        return this.timeStampArray[index];
    }
    *getRenerableSections() {
        for (const section of this.sections) {
            const [min, max] = section.getMinMax();
            if (min == Infinity || max == -Infinity)
                continue;
            yield section;
        }
    }
    storeFlags() {
        const stored = {};
        for (const key in _SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorState.StoredFlags) {
            stored[key] = this.getBitFlag(_SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorState.StoredFlags[key]);
        }
        return stored;
    }
    loadFlags(flags) {
        for (const flag in flags) {
            const storedIndex = _SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorState.StoredFlags[flag];
            if (storedIndex === undefined) {
                console.warn(`${flag} does not exist on stored flags for sector`);
                continue;
            }
            this.setBitFlag(storedIndex, flags[flag]);
        }
    }
    storeTimestamps() {
        const stored = {};
        for (const key in _SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorState.StoredTimeStamps) {
            stored[key] = this.getTimeStamp(_SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorState.StoredTimeStamps[key]);
        }
        return stored;
    }
    loadTimestamps(stored) {
        for (const timeStamp in stored) {
            const storedIndex = _SectorState_js__WEBPACK_IMPORTED_MODULE_3__.SectorState.StoredTimeStamps[timeStamp];
            if (storedIndex === undefined) {
                console.warn(`${timeStamp} does not exist on stored timestamps for sector`);
                continue;
            }
            this.setTimeStamp(storedIndex, stored[timeStamp]);
        }
    }
    getMinMax() {
        temp[0] = Infinity;
        temp[1] = -Infinity;
        const [x, y, z] = this.position;
        for (let i = 0; i < this.sections.length; i++) {
            const [min, max] = this.sections[i].getMinMax();
            if (Math.abs(min) == Infinity || Math.abs(max) == Infinity) {
                continue;
            }
            if (min + y < temp[0]) {
                temp[0] = min + y;
            }
            if (max + y > temp[1]) {
                temp[1] = max + y;
            }
        }
        return temp;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Sector/SectorState.js"
/*!************************************************************!*\
  !*** ../../packages/vlox/dist/World/Sector/SectorState.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectorState: () => (/* binding */ SectorState),
/* harmony export */   SectorStateDefaultBitFlags: () => (/* binding */ SectorStateDefaultBitFlags),
/* harmony export */   SectorStateDefaultTimeStamps: () => (/* binding */ SectorStateDefaultTimeStamps)
/* harmony export */ });
var SectorStateDefaultBitFlags;
(function (SectorStateDefaultBitFlags) {
    SectorStateDefaultBitFlags[SectorStateDefaultBitFlags["isWorldGenDone"] = 0] = "isWorldGenDone";
    SectorStateDefaultBitFlags[SectorStateDefaultBitFlags["isWorldDecorDone"] = 1] = "isWorldDecorDone";
    SectorStateDefaultBitFlags[SectorStateDefaultBitFlags["isWorldPropagationDone"] = 2] = "isWorldPropagationDone";
    SectorStateDefaultBitFlags[SectorStateDefaultBitFlags["isWorldSunDone"] = 3] = "isWorldSunDone";
    SectorStateDefaultBitFlags[SectorStateDefaultBitFlags["displayDirty"] = 4] = "displayDirty";
    SectorStateDefaultBitFlags[SectorStateDefaultBitFlags["logicDirty"] = 5] = "logicDirty";
    SectorStateDefaultBitFlags[SectorStateDefaultBitFlags["stored"] = 6] = "stored";
    SectorStateDefaultBitFlags[SectorStateDefaultBitFlags["inProgress"] = 7] = "inProgress";
    SectorStateDefaultBitFlags[SectorStateDefaultBitFlags["isWorldRadiationDone"] = 8] = "isWorldRadiationDone";
})(SectorStateDefaultBitFlags || (SectorStateDefaultBitFlags = {}));
var SectorStateDefaultTimeStamps;
(function (SectorStateDefaultTimeStamps) {
    SectorStateDefaultTimeStamps[SectorStateDefaultTimeStamps["lastSaveTimestamp"] = 0] = "lastSaveTimestamp";
})(SectorStateDefaultTimeStamps || (SectorStateDefaultTimeStamps = {}));
class SectorState {
    /**The default bit flags for secotrs */
    static Flags = SectorStateDefaultBitFlags;
    /**An array of bit flags tht are preserved when the sector is stored */
    static StoredFlags = {
        dve_is_world_gen_done: SectorStateDefaultBitFlags.isWorldGenDone,
        dve_is_world_decoration_done: SectorStateDefaultBitFlags.isWorldDecorDone,
        dve_is_world_progation_done: SectorStateDefaultBitFlags.isWorldPropagationDone,
        dve_is_world_sun_done: SectorStateDefaultBitFlags.isWorldSunDone,
    };
    /**The default  timestamps for secotrs */
    static TimeStamps = SectorStateDefaultTimeStamps;
    /**An array of bit timestamps tht are preserved when the sector is stored */
    static StoredTimeStamps = {};
}


/***/ },

/***/ "../../packages/vlox/dist/World/Types/WorldDataSyncIds.js"
/*!****************************************************************!*\
  !*** ../../packages/vlox/dist/World/Types/WorldDataSyncIds.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldDataSyncIds: () => (/* binding */ WorldDataSyncIds)
/* harmony export */ });
var WorldDataSyncIds;
(function (WorldDataSyncIds) {
    WorldDataSyncIds["SyncSector"] = "sync-sector";
    WorldDataSyncIds["UnSyncSector"] = "unsync-sector";
    WorldDataSyncIds["CheckInSector"] = "check-in-sector";
    WorldDataSyncIds["CheckOutSector"] = "check-out-sector";
    WorldDataSyncIds["SyncDimension"] = "sync-dimension";
    WorldDataSyncIds["UnSyncDimension"] = "unsync-dimension";
})(WorldDataSyncIds || (WorldDataSyncIds = {}));


/***/ },

/***/ "../../packages/vlox/dist/World/WorldRegister.js"
/*!*******************************************************!*\
  !*** ../../packages/vlox/dist/World/WorldRegister.js ***!
  \*******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldRegister: () => (/* binding */ WorldRegister)
/* harmony export */ });
/* harmony import */ var _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./WorldSpaces.js */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Dimension_Dimension__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Dimension/Dimension */ "../../packages/vlox/dist/World/Dimension/Dimension.js");
/* harmony import */ var _Sector_Sector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Sector/Sector.js */ "../../packages/vlox/dist/World/Sector/Sector.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Settings/EngineSettings.js */ "../../packages/vlox/dist/Settings/EngineSettings.js");





class WorldDataHooks {
    static dimension = {
        onNew: (dimension) => { },
        onRemove: (location) => { },
    };
    static sectors = {
        onNew: (location, sector) => { },
        onRemove: (location, sector) => { },
    };
}
class WorldRegisterDimensions {
    static _dimensionMap = new Map([["main", 0]]);
    static add(index, id = "") {
        const dimesnion = _Dimension_Dimension__WEBPACK_IMPORTED_MODULE_1__.Dimension.CreateNew(index, id);
        WorldRegister._dimensions.set(index, dimesnion);
        WorldDataHooks.dimension.onNew(dimesnion.getData());
        return dimesnion;
    }
    static get(index) {
        return WorldRegister._dimensions.get(index);
    }
}
const tempPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create();
class WorldRegisterPools {
    static _sectorBuffers = [];
    static _sectors = [];
    static _sections = [];
    static _sectorBufferEnabled = false;
    static getSector() {
        if (!this._sectorBufferEnabled)
            return _Sector_Sector_js__WEBPACK_IMPORTED_MODULE_2__.Sector.CreateNewBuffer();
        if (this._sectorBuffers.length)
            return this._sectorBuffers.shift();
        return _Sector_Sector_js__WEBPACK_IMPORTED_MODULE_2__.Sector.CreateNewBuffer();
    }
    static returnSector(sector) {
        if (this._sectorBufferEnabled) {
            sector.bufferView.fill(0);
            this._sectorBuffers.push(sector.buffer);
        }
        this._sectors.push(sector);
        sector.clear();
        for (let i = 0; i < sector.sections.length; i++) {
            sector.sections[i].clear();
            this._sections.push(sector.sections[i]);
        }
        sector.setReleased(true);
    }
}
class WorldRegisterSectors {
    static setSecotrBufferPool(enabled) {
        WorldRegisterPools._sectorBufferEnabled = enabled;
        WorldRegisterPools._sectorBuffers.length = 0;
    }
    static add(dimensionId, x, y, z, sector) {
        let dimension = WorldRegister.dimensions.get(dimensionId);
        if (!dimension)
            dimension = WorldRegister.dimensions.add(dimensionId);
        const newSector = WorldRegisterPools._sectors.length
            ? WorldRegisterPools._sectors.shift()
            : new _Sector_Sector_js__WEBPACK_IMPORTED_MODULE_2__.Sector();
        newSector.setReleased(false);
        _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.getPositionVec3Array(x, y, z, newSector.position);
        newSector.setBuffer(sector);
        dimension.sectors.set(_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.hash.hashVec3Array(newSector.position), newSector);
        return newSector;
    }
    static addAt(location, sector) {
        return this.add(...location, sector);
    }
    static new(dimensionId, x, y, z) {
        if (this.get(dimensionId, x, y, z))
            return false;
        let dimension = WorldRegister.dimensions.get(dimensionId);
        if (!dimension)
            dimension = WorldRegister.dimensions.add(dimensionId);
        const sector = this.add(dimensionId, x, y, z, WorldRegisterPools.getSector());
        WorldDataHooks.sectors.onNew([dimensionId, x, y, z], sector);
        return true;
    }
    static newAt(location) {
        return this.new(...location);
    }
    static get(dimensionId, x, y, z) {
        let dimension = WorldRegister.dimensions.get(dimensionId);
        if (!dimension)
            return null;
        const sector = dimension.sectors.get(_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.hash.hashVec3(_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.getPosition(x, y, z, tempPosition)));
        return sector || null;
    }
    static getAt(location) {
        return this.get(...location);
    }
    static remove(dimensionId, x, y, z) {
        let dimension = WorldRegister.dimensions.get(dimensionId);
        if (!dimension)
            return null;
        const position = _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.getPosition(x, y, z, tempPosition);
        const sectorKey = _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.hash.hashVec3(position);
        const sector = dimension.sectors.get(sectorKey);
        if (!sector)
            return null;
        WorldDataHooks.sectors.onRemove([dimensionId, position.x, position.y, position.z], sector);
        if (!_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_4__.EngineSettings.settings.memoryAndCPU.useSharedMemory &&
            WorldRegister.proxy == true) {
            dimension.sectors.delete(sectorKey);
            return sector.buffer;
        }
        WorldRegisterPools.returnSector(sector);
        dimension.sectors.delete(sectorKey);
        return null;
    }
    static removeAt(location) {
        return this.remove(...location);
    }
}
class WorldRegister {
    static proxy = false;
    static _pools = WorldRegisterPools;
    static _dimensions = new Map([
        [0, new _Dimension_Dimension__WEBPACK_IMPORTED_MODULE_1__.Dimension(_Dimension_Dimension__WEBPACK_IMPORTED_MODULE_1__.Dimension.CreateNew(0, "main"))],
    ]);
    static _hooks = WorldDataHooks;
    static dimensions = WorldRegisterDimensions;
    static sectors = WorldRegisterSectors;
    static clearAll() {
        this._dimensions.clear();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/WorldSpaces.js"
/*!*****************************************************!*\
  !*** ../../packages/vlox/dist/World/WorldSpaces.js ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldSpaces: () => (/* binding */ WorldSpaces)
/* harmony export */ });
/* harmony import */ var _Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Settings/EngineSettings.js */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Math/WorldIndexing.js */ "../../packages/vlox/dist/Math/WorldIndexing.js");



const tempPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create();
const tempPosition2 = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create();
class WorldBounds {
    static bounds = {
        MinZ: -Number.MAX_SAFE_INTEGER,
        MaxZ: Number.MAX_SAFE_INTEGER,
        MinX: -Number.MAX_SAFE_INTEGER,
        MaxX: Number.MAX_SAFE_INTEGER,
        MinY: 0,
        MaxY: 256,
    };
    static setWorldBounds(minX, minY, minZ, maxX, maxY, maxZ) {
        this.bounds.MinX = minX;
        this.bounds.MaxX = maxX;
        this.bounds.MinZ = minZ;
        this.bounds.MaxZ = maxZ;
        this.bounds.MinY = minY;
        this.bounds.MaxY = maxY;
    }
    static inBounds(x, y, z) {
        if (x < this.bounds.MinX)
            return false;
        if (y < this.bounds.MinY)
            return false;
        if (z < this.bounds.MinZ)
            return false;
        if (x > this.bounds.MaxX)
            return false;
        if (y > this.bounds.MaxY)
            return false;
        if (z > this.bounds.MaxZ)
            return false;
        return true;
    }
    static getWorldWidth() {
        return this.bounds.MaxX - this.bounds.MinX;
    }
    static getWorldDepth() {
        return this.bounds.MaxZ - this.bounds.MinZ;
    }
    static getWorldHeightY() {
        return this.bounds.MaxY - this.bounds.MinY;
    }
    static getWorldDimensions() {
        return {
            width: this.getWorldWidth(),
            depth: this.getWorldDepth(),
            height: this.getWorldHeightY(),
        };
    }
}
class SectorSpace {
    static power2Axes = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create();
    static bounds = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create();
    static volumne = 0;
    static sectionBounds = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create();
    static sectionPower2Axes = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create();
    static sectionXZPower = 0;
    static sectionZMask = 0;
    static sectionXMask = 0;
    static sectionVolumne = 0;
    static getPosition(x, y, z, refPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create()) {
        (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.CubeHashVec3)(x, y, z, SectorSpace.power2Axes.x, SectorSpace.power2Axes.y, SectorSpace.power2Axes.z, refPosition);
        return refPosition;
    }
    static transformPosition(position) {
        (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.CubeHashVec3)(position.x, position.y, position.z, SectorSpace.power2Axes.x, SectorSpace.power2Axes.y, SectorSpace.power2Axes.z, position);
        return position;
    }
    static getPositionVec3Array(x, y, z, refPosition = [0, 0, 0]) {
        (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.CubeHashVec3Array)(x, y, z, SectorSpace.power2Axes.x, SectorSpace.power2Axes.y, SectorSpace.power2Axes.z, refPosition);
        return refPosition;
    }
}
class SectionSpace {
    static power2Axes = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create();
    static bounds = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create();
    static volumne = 0;
    static xzPower = 0;
    static zMask = 0;
    static xMask = 0;
    static getPosition(x, y, z, refPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create()) {
        (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.CubeHashVec3)(x, y, z, SectionSpace.power2Axes.x, SectionSpace.power2Axes.y, SectionSpace.power2Axes.z, refPosition);
        return refPosition;
    }
    static transformPosition(position) {
        (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.CubeHashVec3)(position.x, position.y, position.z, SectionSpace.power2Axes.x, SectionSpace.power2Axes.y, SectionSpace.power2Axes.z, position);
        return position;
    }
    static getPositionVec3Array(x, y, z, refPosition = [0, 0, 0]) {
        (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.CubeHashVec3Array)(x, y, z, SectionSpace.power2Axes.x, SectionSpace.power2Axes.y, SectionSpace.power2Axes.z, refPosition);
        return refPosition;
    }
    static getIndex(x, y, z) {
        SectionSpace.getPosition(x, y, z, tempPosition);
        SectorSpace.getPosition(x, y, z, tempPosition2);
        return (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.GetYXZOrderArrayIndex)((tempPosition.x - tempPosition2.x) >> SectionSpace.power2Axes.x, (tempPosition.y - tempPosition2.y) >> SectionSpace.power2Axes.y, (tempPosition.z - tempPosition2.z) >> SectionSpace.power2Axes.z, SectorSpace.sectionPower2Axes.z, SectorSpace.sectionXZPower);
    }
    static getPositionFromIndex(index, refPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create()) {
        return (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.GetYXZOrderArrayPositionVec3)(index, SectorSpace.sectionPower2Axes.z, SectorSpace.sectionXZPower, SectorSpace.sectionZMask, SectorSpace.sectionXMask, refPosition);
    }
    static getPositionFromIndexVec3Array(index, refPosition = [0, 0, 0]) {
        return (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.GetYXZOrderArrayPositionVec3Array)(index, SectorSpace.sectionPower2Axes.z, SectorSpace.sectionXZPower, SectorSpace.sectionZMask, SectorSpace.sectionXMask, refPosition);
    }
}
class VoxelSpace {
    static bounds = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create();
    static getPosition(x, y, z, refPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create()) {
        (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.CubeHashVec3)(x, y, z, SectionSpace.power2Axes.x, SectionSpace.power2Axes.y, SectionSpace.power2Axes.z, refPosition);
        refPosition.x = x - refPosition.x;
        refPosition.y = y - refPosition.y;
        refPosition.z = z - refPosition.z;
        return refPosition;
    }
    static getPositionVec3Array(x, y, z, refPosition = [0, 0, 0]) {
        (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.CubeHashVec3Array)(x, y, z, SectionSpace.power2Axes.x, SectionSpace.power2Axes.y, SectionSpace.power2Axes.z, refPosition);
        refPosition[0] = x - refPosition[0];
        refPosition[1] = y - refPosition[1];
        refPosition[2] = z - refPosition[2];
        return refPosition;
    }
    static transformPosition(position) {
        const { x, y, z } = position;
        (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.CubeHashVec3)(x, y, z, SectionSpace.power2Axes.x, SectionSpace.power2Axes.y, SectionSpace.power2Axes.z, position);
        position.x = x - position.x;
        position.y = y - position.y;
        position.z = z - position.z;
        return position;
    }
    static getPositionFromIndex(index, refPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create()) {
        return (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.GetYXZOrderArrayPositionVec3)(index, SectionSpace.power2Axes.z, SectionSpace.xzPower, SectionSpace.zMask, SectionSpace.xMask, refPosition);
    }
    static getIndex(x, y, z) {
        const position = this.getPosition(x, y, z, tempPosition);
        return (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.GetYXZOrderArrayIndex)(position.x, position.y, position.z, SectionSpace.power2Axes.z, SectionSpace.xzPower);
    }
    static getIndexFromPosition(x, y, z) {
        return (0,_Math_WorldIndexing_js__WEBPACK_IMPORTED_MODULE_2__.GetYXZOrderArrayIndex)(x, y, z, SectionSpace.power2Axes.z, SectionSpace.xzPower);
    }
}
class Hash {
    static hashVec3(vector3) {
        return `${vector3.x}_${vector3.y}_${vector3.z}`;
    }
    static hashVec3Array(vector3) {
        return `${vector3[0]}_${vector3[1]}_${vector3[2]}`;
    }
    static hashXYZ(x, y, z) {
        return `${x}_${y}_${z}`;
    }
}
class WorldSpaces {
    static hash = Hash;
    static world = WorldBounds;
    static sector = SectorSpace;
    static section = SectionSpace;
    static voxel = VoxelSpace;
    static getDataKey() {
        return {
            sector: {
                size: { ...WorldSpaces.sector.bounds },
                sectionArrayOrder: "YXZ",
            },
            section: {
                size: { ...WorldSpaces.section.bounds },
                arrayOrders: {
                    id: "YXZ",
                    level: "YXZ",
                    light: "YXZ",
                    secondary: "YXZ",
                },
            },
        };
    }
}
_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_0__.EngineSettings.addEventListener("synced", (event) => {
    const { settings } = event.detail.settings;
    WorldBounds.setWorldBounds(settings.world.min.x, settings.world.min.y, settings.world.min.z, settings.world.max.x, settings.world.max.y, settings.world.max.z);
    SectorSpace.power2Axes.x = settings.world.sectorPower2Size.x;
    SectorSpace.power2Axes.y = settings.world.sectorPower2Size.y;
    SectorSpace.power2Axes.z = settings.world.sectorPower2Size.z;
    SectorSpace.bounds.x = 1 << SectorSpace.power2Axes.x;
    SectorSpace.bounds.y = 1 << SectorSpace.power2Axes.y;
    SectorSpace.bounds.z = 1 << SectorSpace.power2Axes.z;
    SectorSpace.volumne =
        SectorSpace.bounds.x * SectorSpace.bounds.y * SectorSpace.bounds.z;
    SectionSpace.power2Axes.x = settings.world.sectionPower2Size.x;
    SectionSpace.power2Axes.y = settings.world.sectionPower2Size.y;
    SectionSpace.power2Axes.z = settings.world.sectionPower2Size.z;
    SectionSpace.bounds.x = 1 << SectionSpace.power2Axes.x;
    SectionSpace.bounds.y = 1 << SectionSpace.power2Axes.y;
    SectionSpace.bounds.z = 1 << SectionSpace.power2Axes.z;
    SectionSpace.volumne =
        SectionSpace.bounds.x * SectionSpace.bounds.y * SectionSpace.bounds.z;
    SectionSpace.xzPower = SectionSpace.power2Axes.x + SectionSpace.power2Axes.z;
    SectionSpace.zMask = SectionSpace.bounds.z - 1;
    SectionSpace.xMask = SectionSpace.bounds.x - 1;
    SectorSpace.sectionBounds.x =
        SectorSpace.bounds.x >> SectionSpace.power2Axes.x;
    SectorSpace.sectionBounds.y =
        SectorSpace.bounds.y >> SectionSpace.power2Axes.y;
    SectorSpace.sectionBounds.z =
        SectorSpace.bounds.z >> SectionSpace.power2Axes.z;
    SectorSpace.sectionVolumne =
        SectorSpace.sectionBounds.x *
            SectorSpace.sectionBounds.y *
            SectorSpace.sectionBounds.z;
    SectorSpace.sectionPower2Axes.x =
        SectorSpace.power2Axes.x - SectionSpace.power2Axes.x;
    SectorSpace.sectionPower2Axes.y =
        SectorSpace.power2Axes.y - SectionSpace.power2Axes.y;
    SectorSpace.sectionPower2Axes.z =
        SectorSpace.power2Axes.z - SectionSpace.power2Axes.z;
    SectorSpace.sectionXZPower =
        SectorSpace.sectionPower2Axes.x + SectorSpace.sectionPower2Axes.z;
    SectorSpace.sectionZMask = SectorSpace.sectionBounds.z - 1;
    SectorSpace.sectionXMask = SectorSpace.sectionBounds.x - 1;
});


/***/ }

}]);
//# sourceMappingURL=libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023.bundle.js.map