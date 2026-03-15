"use strict";
(self["webpackChunkvlox_test"] = self["webpackChunkvlox_test"] || []).push([["libs_amodx_binary_dist_index_js"],{

/***/ "../../libs/amodx/binary/dist/Arrays/BitArray.js"
/*!*******************************************************!*\
  !*** ../../libs/amodx/binary/dist/Arrays/BitArray.js ***!
  \*******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BitArray: () => (/* binding */ BitArray)
/* harmony export */ });
/* harmony import */ var _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Util/BinaryArrays.js */ "../../libs/amodx/binary/dist/Util/BinaryArrays.js");

class BitArray {
    buffer;
    data;
    constructor(buffer) {
        this.buffer = buffer;
        this.data = new DataView(ArrayBuffer.isView(buffer) ? buffer.buffer : buffer);
        return new Proxy(this, {
            get: (target, property) => {
                if (typeof property === "string" && !isNaN(Number(property))) {
                    const index = Number(property);
                    return target.get(index);
                }
                return target[property];
            },
            set: (target, property, value) => {
                if (typeof property === "string" && !isNaN(Number(property))) {
                    const index = Number(property);
                    target.set(index, value);
                    return true;
                }
                target[property] = value;
                return true;
            },
        });
    }
    get length() {
        return this.buffer.byteLength * 8;
    }
    get(index) {
        if (index < 0 || index >= this.length) {
            throw new RangeError(`Index ${index} is out of bounds`);
        }
        return _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_0__.BinaryArrays.getBitArrayIndexView(this.data, 0, index);
    }
    set(index, value) {
        if (index < 0 || index >= this.length) {
            throw new RangeError(`Index ${index} is out of bounds`);
        }
        if (value < 0 || value > 1) {
            throw new RangeError(`Value ${value} is out of bounds for a bit`);
        }
        _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_0__.BinaryArrays.setBitArrayIndexView(this.data, 0, index, value);
    }
    [Symbol.iterator]() {
        let index = 0;
        return {
            next: () => {
                if (index < this.length) {
                    return { value: this.get(index++), done: false };
                }
                else {
                    return { value: undefined, done: true };
                }
            },
        };
    }
    forEach(callback) {
        for (let i = 0; i < this.length; i++) {
            callback(this.get(i), i, this);
        }
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js"
/*!*************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Constants/BinaryTypes.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryNumberTypes: () => (/* binding */ BinaryNumberTypes),
/* harmony export */   ByteCounts: () => (/* binding */ ByteCounts),
/* harmony export */   MappedByteCounts: () => (/* binding */ MappedByteCounts)
/* harmony export */ });
var BinaryNumberTypes;
(function (BinaryNumberTypes) {
    BinaryNumberTypes[BinaryNumberTypes["Int8"] = 0] = "Int8";
    BinaryNumberTypes[BinaryNumberTypes["Uint8"] = 1] = "Uint8";
    BinaryNumberTypes[BinaryNumberTypes["Uint8Clamped"] = 2] = "Uint8Clamped";
    BinaryNumberTypes[BinaryNumberTypes["Int16"] = 3] = "Int16";
    BinaryNumberTypes[BinaryNumberTypes["Uint16"] = 4] = "Uint16";
    BinaryNumberTypes[BinaryNumberTypes["Float32"] = 5] = "Float32";
    BinaryNumberTypes[BinaryNumberTypes["Int32"] = 6] = "Int32";
    BinaryNumberTypes[BinaryNumberTypes["Uint32"] = 7] = "Uint32";
    BinaryNumberTypes[BinaryNumberTypes["Float64"] = 8] = "Float64";
    BinaryNumberTypes[BinaryNumberTypes["BigInt"] = 9] = "BigInt";
    BinaryNumberTypes[BinaryNumberTypes["BigUint"] = 10] = "BigUint";
})(BinaryNumberTypes || (BinaryNumberTypes = {}));
var ByteCounts;
(function (ByteCounts) {
    ByteCounts[ByteCounts["Int8"] = 1] = "Int8";
    ByteCounts[ByteCounts["Uint8"] = 1] = "Uint8";
    ByteCounts[ByteCounts["Uint8Clamped"] = 1] = "Uint8Clamped";
    ByteCounts[ByteCounts["Int16"] = 2] = "Int16";
    ByteCounts[ByteCounts["Uint16"] = 2] = "Uint16";
    ByteCounts[ByteCounts["Float32"] = 4] = "Float32";
    ByteCounts[ByteCounts["Int32"] = 4] = "Int32";
    ByteCounts[ByteCounts["Uint32"] = 4] = "Uint32";
    ByteCounts[ByteCounts["Float64"] = 8] = "Float64";
    ByteCounts[ByteCounts["BigInt"] = 8] = "BigInt";
    ByteCounts[ByteCounts["BigUint"] = 8] = "BigUint";
})(ByteCounts || (ByteCounts = {}));
const MappedByteCounts = {
    [BinaryNumberTypes.Int8]: ByteCounts.Int8,
    [BinaryNumberTypes.Uint8]: ByteCounts.Uint8,
    [BinaryNumberTypes.Uint8Clamped]: ByteCounts.Uint8Clamped,
    [BinaryNumberTypes.Int16]: ByteCounts.Int16,
    [BinaryNumberTypes.Uint16]: ByteCounts.Uint16,
    [BinaryNumberTypes.Float32]: ByteCounts.Float32,
    [BinaryNumberTypes.Int32]: ByteCounts.Int32,
    [BinaryNumberTypes.Uint32]: ByteCounts.Uint32,
    [BinaryNumberTypes.Float64]: ByteCounts.Float64,
    [BinaryNumberTypes.BigInt]: ByteCounts.BigInt,
    [BinaryNumberTypes.BigUint]: ByteCounts.BigUint,
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/BinaryObject.js"
/*!***********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/BinaryObject.js ***!
  \***********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryObject: () => (/* binding */ BinaryObject)
/* harmony export */ });
/* harmony import */ var _TypedNodes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TypedNodes.js */ "../../libs/amodx/binary/dist/Object/TypedNodes.js");
/* harmony import */ var _Functions_BufferToObject_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Functions/BufferToObject.js */ "../../libs/amodx/binary/dist/Object/Functions/BufferToObject.js");
/* harmony import */ var _Functions_ObjectToTypedNodes_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Functions/ObjectToTypedNodes.js */ "../../libs/amodx/binary/dist/Object/Functions/ObjectToTypedNodes.js");
/* harmony import */ var _Functions_TypedNodesToBuffer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Functions/TypedNodesToBuffer.js */ "../../libs/amodx/binary/dist/Object/Functions/TypedNodesToBuffer.js");




class BinaryObject {
    static nodes = _TypedNodes_js__WEBPACK_IMPORTED_MODULE_0__.TypedNodes;
    static setUseSharedMemory(useSharedMemory) {
        _Functions_BufferToObject_js__WEBPACK_IMPORTED_MODULE_1__.BufferToObject.setUseSharedMemory(useSharedMemory);
    }
    static bufferToObject(buffer, byteOffSet = 0, byteLength = 0) {
        return _Functions_BufferToObject_js__WEBPACK_IMPORTED_MODULE_1__.BufferToObject.toObject(buffer, byteOffSet, byteLength);
    }
    static objectToBuffer(obj) {
        return _Functions_ObjectToTypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.ObjectToTypedNodes.toBuffer(obj);
    }
    static objectToTypedNodes(object) {
        return _Functions_ObjectToTypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.ObjectToTypedNodes.tokTypedNodes(object);
    }
    static typedNodeToBuffer(data) {
        return _Functions_TypedNodesToBuffer_js__WEBPACK_IMPORTED_MODULE_3__.TypedNodesToBuffer.toBuffer(data);
    }
    static bufferToTypedNodes(buffer, byteOffSet = 0, byteLength = 0) {
        return _Functions_BufferToObject_js__WEBPACK_IMPORTED_MODULE_1__.BufferToObject.toTypedNodes(buffer, byteOffSet, byteLength);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/Classes/TypedNode.js"
/*!****************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/Classes/TypedNode.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedNode: () => (/* binding */ TypedNode)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryObjectMarkers.js */ "../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js");

class TypedNode {
    data;
    get length() {
        return this.data[2];
    }
    get marker() {
        return this.data[0];
    }
    get numberType() {
        return _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.MappedMarkertoPrimitive[this.marker];
    }
    get listType() {
        return this.data[1];
    }
    get value() {
        return this.data[3];
    }
    set value(data) {
        this.data[3] = data;
    }
    constructor(marker, value, listType = 0, length = 0) {
        this.data = [marker, listType, length, value];
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js"
/*!****************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryObjectMarkers: () => (/* binding */ BinaryObjectMarkers),
/* harmony export */   MappedMarkertoPrimitive: () => (/* binding */ MappedMarkertoPrimitive)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");

var BinaryObjectMarkers;
(function (BinaryObjectMarkers) {
    BinaryObjectMarkers[BinaryObjectMarkers["Name"] = 0] = "Name";
    BinaryObjectMarkers[BinaryObjectMarkers["Object"] = 1] = "Object";
    BinaryObjectMarkers[BinaryObjectMarkers["ObjectEnd"] = 2] = "ObjectEnd";
    BinaryObjectMarkers[BinaryObjectMarkers["Array"] = 3] = "Array";
    BinaryObjectMarkers[BinaryObjectMarkers["ArrayEnd"] = 4] = "ArrayEnd";
    BinaryObjectMarkers[BinaryObjectMarkers["Int8"] = 5] = "Int8";
    BinaryObjectMarkers[BinaryObjectMarkers["Uint8"] = 6] = "Uint8";
    BinaryObjectMarkers[BinaryObjectMarkers["Uint8Clamped"] = 7] = "Uint8Clamped";
    BinaryObjectMarkers[BinaryObjectMarkers["Int16"] = 8] = "Int16";
    BinaryObjectMarkers[BinaryObjectMarkers["Uint16"] = 9] = "Uint16";
    BinaryObjectMarkers[BinaryObjectMarkers["Float32"] = 10] = "Float32";
    BinaryObjectMarkers[BinaryObjectMarkers["Int32"] = 11] = "Int32";
    BinaryObjectMarkers[BinaryObjectMarkers["Uint32"] = 12] = "Uint32";
    BinaryObjectMarkers[BinaryObjectMarkers["Float64"] = 13] = "Float64";
    BinaryObjectMarkers[BinaryObjectMarkers["BigInt"] = 14] = "BigInt";
    BinaryObjectMarkers[BinaryObjectMarkers["BigUint"] = 15] = "BigUint";
    BinaryObjectMarkers[BinaryObjectMarkers["String"] = 16] = "String";
    BinaryObjectMarkers[BinaryObjectMarkers["Boolean"] = 17] = "Boolean";
    BinaryObjectMarkers[BinaryObjectMarkers["Undefined"] = 18] = "Undefined";
    BinaryObjectMarkers[BinaryObjectMarkers["ArrayBuffer"] = 19] = "ArrayBuffer";
    BinaryObjectMarkers[BinaryObjectMarkers["TypedArray"] = 20] = "TypedArray";
    BinaryObjectMarkers[BinaryObjectMarkers["Json"] = 21] = "Json";
    BinaryObjectMarkers[BinaryObjectMarkers["Blob"] = 22] = "Blob";
    BinaryObjectMarkers[BinaryObjectMarkers["Null"] = 23] = "Null";
})(BinaryObjectMarkers || (BinaryObjectMarkers = {}));
const MappedMarkertoPrimitive = {
    [BinaryObjectMarkers.Int8]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8,
    [BinaryObjectMarkers.Uint8]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8,
    [BinaryObjectMarkers.Uint8Clamped]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped,
    [BinaryObjectMarkers.Int16]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16,
    [BinaryObjectMarkers.Uint16]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16,
    [BinaryObjectMarkers.Float32]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32,
    [BinaryObjectMarkers.Int32]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32,
    [BinaryObjectMarkers.Uint32]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32,
    [BinaryObjectMarkers.Float64]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64,
    [BinaryObjectMarkers.BigInt]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt,
    [BinaryObjectMarkers.BigUint]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint,
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/Functions/BufferToObject.js"
/*!***********************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/Functions/BufferToObject.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BufferToObject: () => (/* binding */ BufferToObject)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryObjectMarkers.js */ "../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js");
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Classes/TypedNode.js */ "../../libs/amodx/binary/dist/Object/Classes/TypedNode.js");
/* harmony import */ var _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Util/ByteDataGet.js */ "../../libs/amodx/binary/dist/Util/ByteDataGet.js");
/* harmony import */ var _Util_TypedArrayCreate_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Util/TypedArrayCreate.js */ "../../libs/amodx/binary/dist/Util/TypedArrayCreate.js");





class BufferToObject {
    static _mode = "object";
    static _sharedMemory = false;
    static _cobj = {};
    static _parents = [];
    static _objArray = [];
    static _name = "";
    static _length = 0;
    static _objCount = 0;
    static _inOject = false;
    static _newTypedNode(type, value, listType = 0) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_2__.TypedNode(type, value, listType);
    }
    static _assign(value) {
        if (this._mode == "object" || this._mode == "json") {
            if (Array.isArray(this._cobj)) {
                this._cobj.push(value);
            }
            else {
                this._cobj[this._name] = value;
            }
        }
        else {
            if (Array.isArray(this._cobj.value)) {
                this._cobj.value.push(value);
            }
            else {
                this._cobj.value[this._name] = value;
            }
        }
    }
    static markFunctions = {
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Name]: (dv, index) => {
            this._name = "";
            const length = Number(_Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index + 1));
            index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 * 2;
            for (let i = index; i < index + length; i++) {
                this._name += String.fromCharCode(_Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, i));
            }
            return index + length * _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8;
        },
        //made this actually do something not sure if it is was meant not to
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object]: (dv, index) => {
            let newObj;
            if (this._mode == "object") {
                newObj = {};
            }
            else {
                newObj = this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object, {});
            }
            if (this._objCount != 0) {
                this._assign(newObj);
                this._parents.push(this._cobj);
            }
            this._objCount++;
            this._cobj = newObj;
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ObjectEnd]: (dv, index) => {
            if (this._parents.length > 0) {
                this._cobj = this._parents.pop();
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Array]: (dv, index) => {
            let newObj;
            if (this._mode == "object") {
                newObj = [];
            }
            else {
                newObj = this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Array, []);
            }
            if (this._objCount != 0) {
                this._assign(newObj);
                this._parents.push(this._cobj);
            }
            this._objCount++;
            this._cobj = newObj;
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayEnd]: (dv, index) => {
            if (this._parents.length > 0) {
                this._cobj = this._parents.pop();
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Boolean]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value ? false : true);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Boolean, value ? false : true));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Int8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Undefined]: (dv, index) => {
            if (this._mode != "type-node") {
                this._assign(undefined);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Undefined, undefined));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Null]: (dv, index) => {
            if (this._mode != "type-node") {
                this._assign(null);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Null, null));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int8]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Int8](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int8, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Int8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint8]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint8, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint8Clamped]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint8, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int16]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Int16](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int16, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Int16 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint16]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint16](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint16, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint16 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Float32]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Float32](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Float32, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Float32 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int32]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Int32](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int32, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Int32 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint32]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint32, value));
            }
            return (_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint32 + index + 1);
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Float64]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Float64](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Float64, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Float64 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.BigInt]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.BigInt](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.BigInt, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.BigInt + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.BigUint]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.BigUint](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.BigUint, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.BigUint + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.String]: (dv, index) => {
            const length = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32](dv, index + 1);
            index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint32 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8;
            let string = "";
            for (let i = index; i < index + length; i++) {
                string += String.fromCharCode(_Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, i));
            }
            if (this._mode != "type-node") {
                this._assign(string);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.String, string));
            }
            return index + length * _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.TypedArray]: (dv, index) => {
            const type = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index + 1);
            if (type === undefined)
                throw new Error(`Not a valid type for a typed array ${type}`);
            const length = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32](dv, index + 2);
            index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 * 2 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint32;
            let array;
            if (this._mode == "json") {
                array = [];
            }
            else {
                array = _Util_TypedArrayCreate_js__WEBPACK_IMPORTED_MODULE_4__.TypedArrayCreate[type](length, this._sharedMemory);
            }
            const func = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[type];
            for (let i = 0; i < length; i++) {
                array[i] = func(dv, index);
                index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.MappedByteCounts[type];
            }
            if (this._mode != "type-node") {
                this._assign(array);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.TypedArray, array, type));
            }
            return index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Blob]: (dv, index) => {
            if (this._mode != "type-node") {
                this._assign(Blob);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Blob, undefined));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayBuffer]: (dv, index) => {
            const length = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32](dv, index + 1);
            index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint32;
            const array = new Uint8Array(this._sharedMemory
                ? new SharedArrayBuffer(length)
                : new ArrayBuffer(length));
            for (let i = 0; i < length; i++) {
                array[i] = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index);
                index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8;
            }
            if (this._mode != "type-node") {
                this._assign(array.buffer);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayBuffer, array.buffer));
            }
            return index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Json]: (dv, index) => {
            const length = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32](dv, index + 1);
            index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Float32 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8;
            let jsonString = "";
            for (let i = index; i < index + length; i++) {
                jsonString += String.fromCharCode(_Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, i));
            }
            const result = JSON.parse(jsonString);
            if (this._mode != "type-node") {
                this._assign(result);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Json, result));
            }
            return index + length * _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8;
        },
    };
    static setUseSharedMemory(useSharedMemory) {
        this._sharedMemory = useSharedMemory;
    }
    static toObject(buffer, byteOffSet = 0, byteOffSetEnd = 0) {
        this._mode = "object";
        let byteEnd;
        if (byteOffSetEnd == 0) {
            byteEnd = buffer.byteLength;
        }
        else {
            byteEnd = byteOffSet + byteOffSetEnd;
        }
        const dv = new DataView(buffer);
        this._objCount = 0;
        let index = byteOffSet;
        let markType = _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object;
        while (index < byteEnd) {
            markType = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index);
            index = this.markFunctions[markType](dv, index);
        }
        return this._cobj;
    }
    static toJSON(buffer, byteOffSet = 0, byteOffSetEnd = 0) {
        this._mode = "json";
        let byteEnd;
        if (byteOffSetEnd == 0) {
            byteEnd = buffer.byteLength;
        }
        else {
            byteEnd = byteOffSet + byteOffSetEnd;
        }
        const dv = new DataView(buffer);
        this._objCount = 0;
        let index = byteOffSet;
        let markType = _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object;
        while (index < byteEnd) {
            markType = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index);
            index = this.markFunctions[markType](dv, index);
        }
        return this._cobj;
    }
    static toTypedNodes(buffer, byteOffSet = 0, byteOffSetEnd = 0) {
        this._mode = "type-node";
        let byteEnd;
        if (byteOffSetEnd == 0) {
            byteEnd = buffer.byteLength;
        }
        else {
            byteEnd = byteOffSet + byteOffSetEnd;
        }
        this._mode = "object";
        const dv = new DataView(buffer);
        this._objCount = 0;
        let index = byteOffSet;
        let markType = _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object;
        while (index < byteEnd) {
            markType = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index);
            index = this.markFunctions[markType](dv, index);
        }
        return this._cobj;
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/Functions/ObjectToTypedNodes.js"
/*!***************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/Functions/ObjectToTypedNodes.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ObjectToTypedNodes: () => (/* binding */ ObjectToTypedNodes)
/* harmony export */ });
/* harmony import */ var _Util_TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Util/TypedArrayMap.js */ "../../libs/amodx/binary/dist/Util/TypedArrayMap.js");
/* harmony import */ var _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Classes/TypedNode.js */ "../../libs/amodx/binary/dist/Object/Classes/TypedNode.js");
/* harmony import */ var _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../TypedNodes.js */ "../../libs/amodx/binary/dist/Object/TypedNodes.js");
/* harmony import */ var _TypedNodesToBuffer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./TypedNodesToBuffer.js */ "../../libs/amodx/binary/dist/Object/Functions/TypedNodesToBuffer.js");




class ObjectToTypedNodes {
    static _name = "";
    static _traverseObj(obj) {
        const node = _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.object({});
        for (const key of Object.keys(obj)) {
            const value = obj[key];
            this._name = key;
            if (typeof value == "undefined" || value === null) {
                node.value[key] = this._addPrimitive(value);
                continue;
            }
            if (value instanceof _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__.TypedNode) {
                node.value[key] = value;
                continue;
            }
            if (ArrayBuffer.isView(value)) {
                node.value[key] = this._addPrimitive(value);
                continue;
            }
            if (value instanceof ArrayBuffer ||
                (typeof SharedArrayBuffer !== "undefined" &&
                    value instanceof SharedArrayBuffer)) {
                node.value[key] = this._addPrimitive(value);
                continue;
            }
            if (value instanceof Blob ||
                (typeof File !== "undefined" && value instanceof File)) {
                continue;
            }
            if (typeof value == "object" && !Array.isArray(value)) {
                node.value[key] = this._traverseObj(value);
                continue;
            }
            if (typeof value == "object" && Array.isArray(value)) {
                node.value[key] = this._traverseArray(value);
                continue;
            }
            node.value[key] = this._addPrimitive(value);
        }
        return node;
    }
    static _traverseArray(array) {
        const node = _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.array([]);
        for (const value of array) {
            if (typeof value == "undefined" || value === null) {
                node.value.push(this._addPrimitive(value));
                continue;
            }
            if (value instanceof _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__.TypedNode) {
                node.value.push(value);
                continue;
            }
            if (ArrayBuffer.isView(value)) {
                node.value.push(this._addPrimitive(value));
                continue;
            }
            if (typeof value == "object" && !Array.isArray(value)) {
                node.value.push(this._traverseObj(value));
                continue;
            }
            if (typeof value == "object" &&
                Array.isArray(value) &&
                !ArrayBuffer.isView(value)) {
                node.value.push(this._traverseArray(value));
                continue;
            }
            node.value.push(this._addPrimitive(value));
        }
        return node;
    }
    static _addPrimitive(node) {
        if (node === null) {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.null();
        }
        if (typeof node == "string") {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.string(node);
        }
        if (typeof node == "number") {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.float64(node);
        }
        if (typeof node == "boolean") {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.boolean(node);
        }
        if (typeof node == "undefined") {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.undefined();
        }
        if (node instanceof ArrayBuffer ||
            (typeof SharedArrayBuffer !== "undefined" &&
                node instanceof SharedArrayBuffer)) {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.arrayBuffer(node);
        }
        if (ArrayBuffer.isView(node)) {
            if (_Util_TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_0__.TypedArrayClassRecord.has(node.constructor)) {
                return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.typedArray(_Util_TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_0__.TypedArrayClassRecord.get(node.constructor), node);
            }
        }
        if (node instanceof _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__.TypedNode) {
            return node;
        }
        throw new Error(`Unsuppourted type for DBO parser.`);
    }
    static tokTypedNodes(object) {
        if (typeof object == "object" && !Array.isArray(object)) {
            const parent = _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.object({});
            parent.value = this._traverseObj(object).value;
            return parent;
        }
        if (typeof object == "object" && Array.isArray(object)) {
            const parent = _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.array([]);
            parent.value = this._traverseArray(object).value;
            return parent;
        }
        return this._addPrimitive(object);
    }
    static toBuffer(object) {
        const typedNodes = this.tokTypedNodes(object);
        return _TypedNodesToBuffer_js__WEBPACK_IMPORTED_MODULE_3__.TypedNodesToBuffer.toBuffer(typedNodes);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/Functions/TypedNodesToBuffer.js"
/*!***************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/Functions/TypedNodesToBuffer.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedNodesToBuffer: () => (/* binding */ TypedNodesToBuffer)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryObjectMarkers.js */ "../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js");
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Util_ByteEncoder_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Util/ByteEncoder.js */ "../../libs/amodx/binary/dist/Util/ByteEncoder.js");



class TypedNodesToBuffer {
    static _proto = [];
    static _tokenizeString(string) {
        for (let i = 0; i < string.length; i++) {
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, string.charCodeAt(i));
        }
    }
    static _traverseObj(data) {
        this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object);
        for (const key of Object.keys(data.value)) {
            let length = key.length;
            if (length > 255) {
                throw new Error("An object key cannot be longer then 255 chars.");
            }
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Name);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, key.length);
            this._tokenizeString(key);
            const node = data.value[key];
            if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object &&
                !ArrayBuffer.isView(node.value)) {
                this._traverseObj(node);
                continue;
            }
            if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Array &&
                !ArrayBuffer.isView(node.value)) {
                this._traverseArray(node);
                continue;
            }
            this._tokenizePrimiives(node);
        }
        this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ObjectEnd);
    }
    static _traverseArray(data) {
        this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Array);
        //for object array start and end marks
        const array = data.value;
        for (const node of array) {
            if (typeof node.value == "undefined" || node.value === null) {
                this._tokenizePrimiives(node);
                continue;
            }
            if (typeof node.value == "object" &&
                !Array.isArray(node.value) &&
                !ArrayBuffer.isView(node.value)) {
                this._traverseObj(node);
                continue;
            }
            if (typeof node.value == "object" &&
                Array.isArray(node.value) &&
                !ArrayBuffer.isView(node.value)) {
                this._traverseArray(node);
                continue;
            }
            this._tokenizePrimiives(node);
        }
        this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayEnd);
    }
    static _tokenizePrimiives(node) {
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.String) {
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.String);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32, node.value.length);
            for (let i = 0; i < node.value.length; i++) {
                this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, node.value.charCodeAt(i));
            }
            return;
        }
        if (typeof node.value == "number") {
            this._addMarker(node.marker);
            this._addToken(node.numberType, node.value);
            return;
        }
        if (typeof node.value == "boolean") {
            this._addMarker(node.marker);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, node.value ? 0 : 1);
            return;
        }
        if (node.value == null) {
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Null);
            return;
        }
        if (typeof node.value == "undefined") {
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Undefined);
            return;
        }
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayBuffer) {
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayBuffer);
            const view = new Uint8Array(node.value);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32, view.length);
            for (let i = 0; i < view.length; i++) {
                this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, view[i]);
            }
            return;
        }
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.TypedArray) {
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.TypedArray);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, node.listType);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32, node.value.length);
            let array = node.value;
            for (let i = 0; i < array.length; i++) {
                this._addToken(node.listType, array[i]);
            }
        }
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Json) {
            let json = "";
            if (typeof node.value == "object") {
                json = JSON.stringify(node.value);
            }
            else {
                json = node.value;
            }
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Json);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32, json.length);
            for (let i = 0; i < json.length; i++) {
                this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, json.charCodeAt(i));
            }
            return;
        }
    }
    static _tokenize(node) {
        //start as two bytes for the stand and end tags
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object &&
            !Array.isArray(node.value)) {
            this._traverseObj(node);
        }
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Array && Array.isArray(node.value)) {
            this._traverseArray(node);
        }
    }
    static toBuffer(data) {
        this._tokenize(data);
        const array = Uint8Array.from(this._proto);
        this._proto = [];
        return array.buffer;
    }
    static _addMarker(marker) {
        _Util_ByteEncoder_js__WEBPACK_IMPORTED_MODULE_2__.ByteEncoder.setValue(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, marker).addBytes(this._proto);
    }
    static _addToken(type, value) {
        _Util_ByteEncoder_js__WEBPACK_IMPORTED_MODULE_2__.ByteEncoder.setValue(type, value).addBytes(this._proto);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/TypedNodes.js"
/*!*********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/TypedNodes.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedNodes: () => (/* binding */ TypedNodes)
/* harmony export */ });
/* harmony import */ var _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Classes/TypedNode.js */ "../../libs/amodx/binary/dist/Object/Classes/TypedNode.js");
/* harmony import */ var _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Constants/BinaryObjectMarkers.js */ "../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js");


class TypedNodes {
    static json(data) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Json, data);
    }
    static object(data) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Object, data);
    }
    static array(data) {
        if (!Array.isArray(data))
            throw new Error("Data for array must be an array.");
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Array, data);
    }
    static int8(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Int8, value);
    }
    static uIint8(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Uint8, value);
    }
    static int16(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Int16, value);
    }
    static uint16(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Uint16, value);
    }
    static uint32(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Uint32, value);
    }
    static int32(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Int32, value);
    }
    static float32(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Float32, value);
    }
    static float64(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Float64, value);
    }
    static bingInt(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.BigInt, value);
    }
    static bigUint(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.BigUint, value);
    }
    static boolean(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Boolean, value);
    }
    static undefined() {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Undefined, undefined);
    }
    static null() {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Null, null);
    }
    static arrayBuffer(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.ArrayBuffer, value);
    }
    static typedArray(type, value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.TypedArray, 
        //@ts-ignore
        ArrayBuffer.isView(value) ? value : TypedArrayMap[type].from(value), type);
    }
    static string(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.String, value);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/index.js"
/*!****************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/index.js ***!
  \****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryObject: () => (/* reexport safe */ _BinaryObject_js__WEBPACK_IMPORTED_MODULE_2__.BinaryObject),
/* harmony export */   TypedNode: () => (/* reexport safe */ _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__.TypedNode),
/* harmony export */   TypedNodes: () => (/* reexport safe */ _TypedNodes_js__WEBPACK_IMPORTED_MODULE_0__.TypedNodes)
/* harmony export */ });
/* harmony import */ var _TypedNodes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TypedNodes.js */ "../../libs/amodx/binary/dist/Object/TypedNodes.js");
/* harmony import */ var _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Classes/TypedNode.js */ "../../libs/amodx/binary/dist/Object/Classes/TypedNode.js");
/* harmony import */ var _BinaryObject_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BinaryObject.js */ "../../libs/amodx/binary/dist/Object/BinaryObject.js");





/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/BinaryStructs.js"
/*!************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/BinaryStructs.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryTags: () => (/* binding */ BinaryTags)
/* harmony export */ });
/* harmony import */ var _Classes_RemoteBinaryStruct_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Classes/RemoteBinaryStruct.js */ "../../libs/amodx/binary/dist/Struct/Classes/RemoteBinaryStruct.js");
/* harmony import */ var _Classes_BinaryStruct_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Classes/BinaryStruct.js */ "../../libs/amodx/binary/dist/Struct/Classes/BinaryStruct.js");


class BinaryTags {
    static createTagManager(id) {
        return new _Classes_BinaryStruct_js__WEBPACK_IMPORTED_MODULE_1__.BinaryStruct(id);
    }
    static createRemoteTagManager(id) {
        return new _Classes_RemoteBinaryStruct_js__WEBPACK_IMPORTED_MODULE_0__.RemoteBinaryStruct(id);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Classes/BinaryStruct.js"
/*!*******************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Classes/BinaryStruct.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryStruct: () => (/* binding */ BinaryStruct)
/* harmony export */ });
/* harmony import */ var _BinraryStructBase__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinraryStructBase */ "../../libs/amodx/binary/dist/Struct/Classes/BinraryStructBase.js");
/* harmony import */ var _Functions_CreateIndex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Functions/CreateIndex */ "../../libs/amodx/binary/dist/Struct/Functions/CreateIndex.js");


class BinaryStruct extends _BinraryStructBase__WEBPACK_IMPORTED_MODULE_0__.BinraryStructBase {
    id;
    properties = [];
    constructor(id) {
        super(id);
        this.id = id;
    }
    registerProperty(...PropertyData) {
        PropertyData.forEach((_) => this.properties.push(_));
    }
    init(initData) {
        const data = (0,_Functions_CreateIndex__WEBPACK_IMPORTED_MODULE_1__.CreateIndex)(this.properties, initData?.numberOfIndexes, initData?.indexBufferMode == "shared");
        this.structData = data;
        this.data = new DataView(data.buffer);
        this.index = new DataView(data.indexBuffer);
        this.indexMap = data.indexMap;
        this.structArrayIndexes = data.structArrayIndexes;
        this.structSize = data.structSize;
        return data;
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Classes/BinraryStructBase.js"
/*!************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Classes/BinraryStructBase.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinraryStructBase: () => (/* binding */ BinraryStructBase)
/* harmony export */ });
/* harmony import */ var _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Util/BinaryUtil.js */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");
/* harmony import */ var _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Constants/StructPropertyTypes.js */ "../../libs/amodx/binary/dist/Struct/Constants/StructPropertyTypes.js");
/* harmony import */ var _Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Struct/Functions/GetIndexData.js */ "../../libs/amodx/binary/dist/Struct/Functions/GetIndexData.js");
/* harmony import */ var _Functions_CreateInstance_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Functions/CreateInstance.js */ "../../libs/amodx/binary/dist/Struct/Functions/CreateInstance.js");
/* harmony import */ var _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Util/BinaryArrays.js */ "../../libs/amodx/binary/dist/Util/BinaryArrays.js");





class BinraryStructBase {
    id;
    byteOffSet = 0;
    structSize = 0;
    structArrayIndexes = 0;
    structArrayIndex = 0;
    structData;
    data = new DataView(new ArrayBuffer(0));
    indexMap = {};
    index = new DataView(new ArrayBuffer(0));
    constructor(id) {
        this.id = id;
    }
    setData(data) {
        this.data = data;
    }
    setBuffer(data) {
        this.data = new DataView(data);
    }
    getBuffer() {
        if (this.data instanceof DataView) {
            return this.data.buffer;
        }
        return this.data;
    }
    setStructArrayIndex(index) {
        this.structArrayIndex = index;
        this.byteOffSet = index * this.structSize;
    }
    getProperty(id) {
        const byteIndex = this.indexMap[id];
        if (byteIndex === undefined) {
            throw new Error(`Tag with id: ${id} does not exist.`);
        }
        const indexData = (0,_Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__.GetIndexData)(this.index, byteIndex);
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Boolean) {
            return _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getBitValue(this.data.getUint8(indexData[0] + this.byteOffSet), indexData[1], indexData[2]);
        }
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumber) {
            return _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedNumber(this.data, indexData[0] + this.byteOffSet, indexData[2]);
        }
        return -Infinity;
    }
    setProperty(id, value) {
        const byteIndex = this.indexMap[id];
        if (byteIndex === undefined) {
            throw new Error(`Tag with id: ${id} does not exist.`);
        }
        const indexData = (0,_Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__.GetIndexData)(this.index, byteIndex);
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Boolean) {
            this.data.setUint8(indexData[0] + this.byteOffSet, _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setBitValue(this.data.getUint8(indexData[0] + this.byteOffSet), indexData[1], value, indexData[2]));
            return true;
        }
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumber) {
            _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setTypedNumber(this.data, indexData[0] + this.byteOffSet, indexData[2], value);
            return true;
        }
        return false;
    }
    getArrayPropertyValue(id, index) {
        const byteIndex = this.indexMap[id];
        if (byteIndex === undefined) {
            throw new Error(`Tag with id: ${id} does not exist.`);
        }
        const indexData = (0,_Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__.GetIndexData)(this.index, byteIndex);
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
            return _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedNumber(this.data, indexData[0] +
                this.byteOffSet +
                index * _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(indexData[2]), indexData[2]);
        }
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.BitArray) {
            return _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_4__.BinaryArrays.getBitArrayIndexView(this.data, indexData[0] + this.byteOffSet, index);
        }
        throw new Error(`Tag with id: ${id} is not an array.`);
    }
    /**## getArrayTagByteIndex
     *  Get the actual byte index for the provided index of the array.
     * @param id
     * @param index
     * @returns
     */
    getArrayPropertyByteIndex(id, index) {
        const byteIndex = this.indexMap[id];
        if (byteIndex === undefined) {
            throw new Error(`Tag with id: ${id} does not exist.`);
        }
        const indexData = (0,_Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__.GetIndexData)(this.index, byteIndex);
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
            return (indexData[0] +
                this.byteOffSet +
                index * _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(indexData[2]));
        }
        return -Infinity;
    }
    setArrayPropertyValue(id, index, value) {
        const byteIndex = this.indexMap[id];
        if (byteIndex === undefined) {
            throw new Error(`Tag with id: ${id} does not exist.`);
        }
        const indexData = (0,_Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__.GetIndexData)(this.index, byteIndex);
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
            return _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setTypedNumber(this.data, indexData[0] +
                this.byteOffSet +
                index * _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(indexData[2]), indexData[2], value);
        }
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.BitArray) {
            return _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_4__.BinaryArrays.setBitArrayIndexView(this.data, indexData[0] + this.byteOffSet, index, value);
        }
        return -Infinity;
    }
    /**## instantiate
     * Creates an object to read/write to the struct buffer.
     * @param structArrayIndex - Default is the current index.
     * @returns
     */
    instantiate() {
        const instance = (0,_Functions_CreateInstance_js__WEBPACK_IMPORTED_MODULE_3__.CreateInstance)(this.structData);
        instance.setBuffer(this.getBuffer());
        instance.setIndex(this.structArrayIndex);
        return instance;
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Classes/InstantiatedStruct.js"
/*!*************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Classes/InstantiatedStruct.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InstantiatedStruct: () => (/* binding */ InstantiatedStruct)
/* harmony export */ });
class InstantiatedStruct {
    structByteOffSet = 0;
    structSize = 0;
    structArrayIndexes = 0;
    structArrayIndex = 0;
    structData;
    setData(view) {
        this.structData = view;
    }
    setBuffer(buffer) {
        this.structData = new DataView(buffer);
    }
    setIndex(index) {
        this.structArrayIndex = index;
        this.structByteOffSet = index * this.structSize;
    }
    serialize() {
        throw new Error("Not implemented");
    }
    deserialize(data) {
        throw new Error("Not implemented");
    }
    createClone() {
        throw new Error("Not implemented");
    }
    setDefaults() {
        throw new Error("Not implemented");
    }
    getKeys() {
        throw new Error("Not implemented");
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Classes/RemoteBinaryStruct.js"
/*!*************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Classes/RemoteBinaryStruct.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RemoteBinaryStruct: () => (/* binding */ RemoteBinaryStruct)
/* harmony export */ });
/* harmony import */ var _BinraryStructBase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinraryStructBase.js */ "../../libs/amodx/binary/dist/Struct/Classes/BinraryStructBase.js");

class RemoteBinaryStruct extends _BinraryStructBase_js__WEBPACK_IMPORTED_MODULE_0__.BinraryStructBase {
    id;
    constructor(id) {
        super(id);
        this.id = id;
    }
    init(data) {
        this.structData = data;
        this.data = new DataView(data.buffer);
        this.index = new DataView(data.indexBuffer);
        this.indexMap = data.indexMap;
        this.structArrayIndexes = data.structArrayIndexes;
        this.structSize = data.structSize;
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Constants/StructPropertyTypes.js"
/*!****************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Constants/StructPropertyTypes.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StructPropertyTypes: () => (/* binding */ StructPropertyTypes)
/* harmony export */ });
var StructPropertyTypes;
(function (StructPropertyTypes) {
    StructPropertyTypes[StructPropertyTypes["Boolean"] = 0] = "Boolean";
    StructPropertyTypes[StructPropertyTypes["TypedNumber"] = 1] = "TypedNumber";
    StructPropertyTypes[StructPropertyTypes["TypedNumberArray"] = 2] = "TypedNumberArray";
    StructPropertyTypes[StructPropertyTypes["BitArray"] = 3] = "BitArray";
    StructPropertyTypes[StructPropertyTypes["Vector2"] = 4] = "Vector2";
    StructPropertyTypes[StructPropertyTypes["Vector3"] = 5] = "Vector3";
    StructPropertyTypes[StructPropertyTypes["Vector4"] = 6] = "Vector4";
})(StructPropertyTypes || (StructPropertyTypes = {}));


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Functions/CreateIndex.js"
/*!********************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Functions/CreateIndex.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CreateIndex: () => (/* binding */ CreateIndex)
/* harmony export */ });
/* harmony import */ var _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Util/BinaryUtil.js */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");
/* harmony import */ var _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Constants/BinaryTypes */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Constants/StructPropertyTypes */ "../../libs/amodx/binary/dist/Struct/Constants/StructPropertyTypes.js");
/* harmony import */ var _GetIndexData__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./GetIndexData */ "../../libs/amodx/binary/dist/Struct/Functions/GetIndexData.js");




const PropertyIndexSize = _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint32 * 2 + _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 * 3;
function CreateIndex(schemaNodes, structArrayIndexes = 1, shared = false) {
    const schema = new Map();
    for (const node of schemaNodes) {
        schema.set(node.id, node);
    }
    const propertyDefaults = {};
    /*
  [Process properties]
  */
    const headers = new Map();
    const booleans = [];
    const numbers = [];
    const typedNumbers = new Map();
    const typedNumbersArrays = new Map();
    const vector2s = new Map();
    const vector3s = new Map();
    const vector4s = new Map();
    const bitArrays = [];
    schema.forEach((property) => {
        if (property.default)
            propertyDefaults[property.id] = property.default;
        if (property.type == "header") {
            let properties = headers.get(property.numberType);
            if (!properties) {
                properties = [];
                headers.set(property.numberType, properties);
            }
            properties.push(property);
        }
        if (property.type == "boolean") {
            booleans.push(property);
        }
        if (property.type == "number") {
            const range = property.range;
            const bitSize = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.calculateBitsNeeded(range[0], range[1]);
            numbers[bitSize] ??= [];
            numbers[bitSize].push(property);
        }
        if (property.type == "typed-number") {
            let properties = typedNumbers.get(property.numberType);
            if (!properties) {
                properties = [];
                typedNumbers.set(property.numberType, properties);
            }
            properties.push(property);
        }
        if (property.type == "typed-number-array") {
            let arrayproperties = typedNumbersArrays.get(property.numberType);
            if (!arrayproperties) {
                arrayproperties = [];
                typedNumbersArrays.set(property.numberType, arrayproperties);
            }
            arrayproperties.push(property);
        }
        if (property.type == "vector-2") {
            let vectorProperties = vector2s.get(property.numberType);
            if (!vectorProperties) {
                vectorProperties = [];
                vector2s.set(property.numberType, vectorProperties);
            }
            vectorProperties.push(property);
        }
        if (property.type == "vector-3") {
            let vectorProperties = vector3s.get(property.numberType);
            if (!vectorProperties) {
                vectorProperties = [];
                vector3s.set(property.numberType, vectorProperties);
            }
            vectorProperties.push(property);
        }
        if (property.type == "vector-4") {
            let vectorProperties = vector4s.get(property.numberType);
            if (!vectorProperties) {
                vectorProperties = [];
                vector4s.set(property.numberType, vectorProperties);
            }
            vectorProperties.push(property);
        }
        if (property.type == "bit-array") {
            bitArrays.push(property);
        }
    });
    /*
  [Build Index]
  */
    const indexSize = schema.size * PropertyIndexSize;
    let indexBuffer = new ArrayBuffer(indexSize);
    if (shared) {
        indexBuffer = new SharedArrayBuffer(indexSize);
    }
    const indexMap = {};
    const index = new DataView(indexBuffer);
    let indexBufferIndex = 0;
    let structSize = 0;
    let bitIndex = 0;
    let bitSize = 1;
    /*
  [Headers]
  */
    headers.forEach((structProperties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < structProperties.length; i++) {
            const headerProperties = structProperties[i];
            indexMap[headerProperties.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, headerProperties.numberType, 0, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.TypedNumber);
            structSize += byteSise;
        }
    });
    /*
  [Booleans]
  */
    bitSize = 1;
    for (let i = 0; i < booleans.length; i++) {
        const booleanProperty = booleans[i];
        indexMap[booleanProperty.id] = indexBufferIndex;
        indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, bitIndex, bitSize, 0, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.Boolean);
        bitIndex++;
        if (bitIndex >= 8) {
            structSize++;
            bitIndex = 0;
        }
    }
    /*
  [Typed Numbers]
  */
    bitIndex = 0;
    structSize++;
    typedNumbers.forEach((properties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < properties.length; i++) {
            const typedNumberProperty = properties[i];
            indexMap[typedNumberProperty.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, typedNumberProperty.numberType, 0, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.TypedNumber);
            structSize += byteSise;
        }
    });
    /*
  [Typed Numbers Arrays]
  */
    structSize++;
    typedNumbersArrays.forEach((properties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < properties.length; i++) {
            const typedNumberArrayProperty = properties[i];
            indexMap[typedNumberArrayProperty.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, typedNumberArrayProperty.numberType, typedNumberArrayProperty.length, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.TypedNumberArray);
            structSize += byteSise * typedNumberArrayProperty.length;
        }
    });
    /*
  [vector 2s]
  */
    structSize++;
    vector2s.forEach((properties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < properties.length; i++) {
            const vector2Propeerty = properties[i];
            indexMap[vector2Propeerty.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, vector2Propeerty.numberType, 2, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.Vector2);
            structSize += byteSise * 2;
        }
    });
    /*
  [vector 3s]
  */
    structSize++;
    vector3s.forEach((properties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < properties.length; i++) {
            const Property = properties[i];
            indexMap[Property.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, Property.numberType, 3, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.Vector3);
            structSize += byteSise * 3;
        }
    });
    /*
  [vector 4s]
  */
    structSize++;
    vector4s.forEach((properties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < properties.length; i++) {
            const Property = properties[i];
            indexMap[Property.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, Property.numberType, 4, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.Vector4);
            structSize += byteSise * 4;
        }
    });
    /*
  [bit arrays]
  */
    structSize++;
    bitArrays.forEach((properties) => {
        const byteSise = Math.ceil(properties.length / 8) + 1;
        indexMap[properties.id] = indexBufferIndex;
        indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, byteSise, properties.length, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.BitArray);
        structSize += byteSise;
    });
    /*
  [Create Remote Property Manager Data]
  */
    const remoteData = {
        bufferSize: structSize * structArrayIndexes,
        buffer: new ArrayBuffer(0),
        indexBuffer,
        indexMap,
        propertyDefaults,
        structSize,
        structArrayIndexes,
    };
    return remoteData;
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Functions/CreateInstance.js"
/*!***********************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Functions/CreateInstance.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CreateInstance: () => (/* binding */ CreateInstance)
/* harmony export */ });
/* harmony import */ var _Classes_InstantiatedStruct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Classes/InstantiatedStruct */ "../../libs/amodx/binary/dist/Struct/Classes/InstantiatedStruct.js");
/* harmony import */ var _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Constants/StructPropertyTypes */ "../../libs/amodx/binary/dist/Struct/Constants/StructPropertyTypes.js");
/* harmony import */ var _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Util/BinaryUtil */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");
/* harmony import */ var _GetIndexData__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./GetIndexData */ "../../libs/amodx/binary/dist/Struct/Functions/GetIndexData.js");
/* harmony import */ var _Util_TypedArrayMap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Util/TypedArrayMap */ "../../libs/amodx/binary/dist/Util/TypedArrayMap.js");
/* harmony import */ var _Util_BinaryArrays__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Util/BinaryArrays */ "../../libs/amodx/binary/dist/Util/BinaryArrays.js");
/* harmony import */ var _Arrays_BitArray__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../Arrays/BitArray */ "../../libs/amodx/binary/dist/Arrays/BitArray.js");







const vector2Indexes = { x: 0, y: 1 };
const vector3Indexes = { x: 0, y: 1, z: 2 };
const vector4Indexes = { x: 0, y: 1, z: 2, w: 3 };
function CreateInstance(data) {
    const index = new DataView(data.indexBuffer);
    const GeneratedClass = class extends _Classes_InstantiatedStruct__WEBPACK_IMPORTED_MODULE_0__.InstantiatedStruct {
        constructor() {
            super();
            this.structSize = data.structSize;
            this.structArrayIndexes = data.structArrayIndexes;
        }
        _props = new Map();
    };
    const keys = [];
    Object.defineProperty(GeneratedClass.prototype, "createClone", {
        get() {
            return () => {
                const clone = new GeneratedClass();
                if (this.structData?.buffer)
                    clone.setBuffer(this.structData.buffer);
                clone.setIndex(this.structArrayIndex);
                return clone;
            };
        },
    });
    Object.defineProperty(GeneratedClass.prototype, "getKeys", {
        get() {
            return () => keys;
        },
    });
    const seralize = (parent) => {
        const object = {};
        for (const [key, propertyByteIndex] of Object.entries(data.indexMap)) {
            const [byteIndex, bitOffSet, bitSize, length, type] = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.GetIndexData)(index, propertyByteIndex);
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Boolean) {
                object[key] = Boolean(parent[key]);
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumber) {
                object[key] = Number(parent[key]);
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
                const array = new _Util_TypedArrayMap__WEBPACK_IMPORTED_MODULE_4__.TypedArrayClassMap[bitSize](length);
                for (let i = 0; i < length; i++) {
                    array[i] = parent[key][i];
                }
                object[key] = array;
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.BitArray) {
                const array = new Uint8Array(Math.ceil(length / 8));
                const view = new DataView(array.buffer);
                for (let i = 0; i < length; i++) {
                    _Util_BinaryArrays__WEBPACK_IMPORTED_MODULE_5__.BinaryArrays.setBitArrayIndexView(view, 0, i, parent[key][i]);
                }
                object[key] = array;
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector2) {
                object[key] = {
                    x: parent[key].x,
                    y: parent[key].y,
                };
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector3) {
                object[key] = {
                    x: parent[key].x,
                    y: parent[key].y,
                    z: parent[key].z,
                };
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector4) {
                object[key] = {
                    x: parent[key].x,
                    y: parent[key].y,
                    z: parent[key].z,
                    w: parent[key].w,
                };
            }
        }
        return object;
    };
    const deserialize = (parent, seralized) => {
        for (const [key, propertyByteIndex] of Object.entries(data.indexMap)) {
            const [byteIndex, bitOffSet, bitSize, length, type] = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.GetIndexData)(index, propertyByteIndex);
            if (seralized[key] === undefined)
                continue;
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Boolean) {
                parent[key] = seralized[key] ? 1 : 0;
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumber) {
                parent[key] = Number(seralized[key]);
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
                for (let i = 0; i < seralized[key].length; i++) {
                    parent[key][i] = seralized[key][i];
                }
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.BitArray) {
                const bitArray = new _Arrays_BitArray__WEBPACK_IMPORTED_MODULE_6__.BitArray(seralized[key]);
                const t1 = [];
                const t2 = [];
                for (let i = 0; i < length; i++) {
                    parent[key][i] = bitArray[i];
                    t1[i] = parent[key][i];
                    t2[i] = bitArray[i];
                }
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector2) {
                parent[key].x = seralized[key].x;
                parent[key].y = seralized[key].y;
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector3) {
                parent[key].x = seralized[key].x;
                parent[key].y = seralized[key].y;
                parent[key].z = seralized[key].z;
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector4) {
                parent[key].x = seralized[key].x;
                parent[key].y = seralized[key].y;
                parent[key].z = seralized[key].z;
                parent[key].w = seralized[key].w;
            }
        }
    };
    Object.defineProperty(GeneratedClass.prototype, "serialize", {
        get() {
            return () => seralize(this);
        },
    });
    Object.defineProperty(GeneratedClass.prototype, "deserialize", {
        get() {
            return (data) => deserialize(this, data);
        },
    });
    Object.defineProperty(GeneratedClass.prototype, "setDefaults", {
        get() {
            return () => {
                for (const [id, value] of Object.entries(data.propertyDefaults)) {
                    const v = this[id];
                    if (Array.isArray(v) && Array.isArray(value)) {
                        for (let i = 0; i < value.length; i++) {
                            v[i] = value[i];
                        }
                        continue;
                    }
                    if (typeof v == "object" && typeof value == "object") {
                        for (const key of Object.keys(value)) {
                            v[key] = value[key];
                        }
                        continue;
                    }
                    if (typeof v == "number" && typeof value == "number") {
                        this[id] = value;
                    }
                }
            };
        },
    });
    for (const [key, propertyByteIndex] of Object.entries(data.indexMap)) {
        keys.push(key);
        const [byteIndex, bitOffSet, bitSize, length, type] = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.GetIndexData)(index, propertyByteIndex);
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Boolean) {
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getBitValue(this.structData.getUint8(byteIndex + this.structByteOffSet), bitOffSet, bitSize);
                },
                set(value) {
                    this.structData.setUint8(byteIndex + this.structByteOffSet, _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setBitValue(this.structData.getUint8(byteIndex + this.structByteOffSet), bitOffSet, value, bitSize));
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumber) {
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedNumber(this.structData, byteIndex + this.structByteOffSet, bitSize);
                },
                set(value) {
                    _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setTypedNumber(this.structData, byteIndex + this.structByteOffSet, bitSize, value);
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.BitArray) {
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    const self = this;
                    if (!self._props.has(key)) {
                        const proxy = new Proxy(new Array(length), {
                            get(target, index) {
                                return _Util_BinaryArrays__WEBPACK_IMPORTED_MODULE_5__.BinaryArrays.getBitArrayIndexView(self.structData, byteIndex + self.structByteOffSet, +index);
                            },
                            set(target, index, value) {
                                _Util_BinaryArrays__WEBPACK_IMPORTED_MODULE_5__.BinaryArrays.setBitArrayIndexView(self.structData, byteIndex + self.structByteOffSet, +index, value);
                                return true;
                            },
                        });
                        self._props.set(key, proxy);
                    }
                    return self._props.get(key);
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
            const typedNumberSize = _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedSize(bitSize);
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    if (!this._props)
                        this._props = new Map();
                    const self = this;
                    if (!self._props.has(key)) {
                        const proxy = new Proxy(new Array(length), {
                            get(target, index) {
                                return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    +index * typedNumberSize, bitSize);
                            },
                            set(target, index, value) {
                                _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    +index * typedNumberSize, bitSize, value);
                                return true;
                            },
                        });
                        self._props.set(key, proxy);
                    }
                    return self._props.get(key);
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector2) {
            const typedNumberSize = _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedSize(bitSize);
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    if (!this._props)
                        this._props = new Map();
                    const self = this;
                    if (!self._props.has(key)) {
                        const proxy = new Proxy({}, {
                            get(target, property) {
                                return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector2Indexes[property] *
                                        typedNumberSize, bitSize);
                            },
                            set(target, property, value) {
                                _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector2Indexes[property] *
                                        typedNumberSize, bitSize, value);
                                return true;
                            },
                        });
                        self._props.set(key, proxy);
                    }
                    return self._props.get(key);
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector3) {
            const typedNumberSize = _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedSize(bitSize);
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    if (!this._props)
                        this._props = new Map();
                    const self = this;
                    if (!self._props.has(key)) {
                        const proxy = new Proxy({}, {
                            get(target, property) {
                                return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector3Indexes[property] *
                                        typedNumberSize, bitSize);
                            },
                            set(target, property, value) {
                                _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector3Indexes[property] *
                                        typedNumberSize, bitSize, value);
                                return true;
                            },
                        });
                        self._props.set(key, proxy);
                    }
                    return self._props.get(key);
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector4) {
            const typedNumberSize = _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedSize(bitSize);
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    if (!this._props)
                        this._props = new Map();
                    const self = this;
                    if (!self._props.has(key)) {
                        const proxy = new Proxy({}, {
                            get(target, property) {
                                return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector4Indexes[property] *
                                        typedNumberSize, bitSize);
                            },
                            set(target, property, value) {
                                _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector4Indexes[property] *
                                        typedNumberSize, bitSize, value);
                                return true;
                            },
                        });
                        self._props.set(key, proxy);
                    }
                    return self._props.get(key);
                },
            });
        }
    }
    return new GeneratedClass();
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Functions/GetIndexData.js"
/*!*********************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Functions/GetIndexData.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GetIndexData: () => (/* binding */ GetIndexData),
/* harmony export */   SetIndexData: () => (/* binding */ SetIndexData)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Constants/BinaryTypes */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Util/BinaryUtil */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");


const StuctIndexData = [0, 0, 0, 0, 0];
const GetIndexData = (data, indexBufferIndex) => {
    StuctIndexData[0] = data.getUint32(indexBufferIndex);
    indexBufferIndex += _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil.getTypedSize(_Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32);
    StuctIndexData[1] = data.getUint8(indexBufferIndex);
    indexBufferIndex += _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil.getTypedSize(_Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8);
    StuctIndexData[2] = data.getUint8(indexBufferIndex);
    indexBufferIndex += _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil.getTypedSize(_Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8);
    StuctIndexData[3] = data.getUint32(indexBufferIndex);
    indexBufferIndex += _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil.getTypedSize(_Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32);
    StuctIndexData[4] = data.getUint8(indexBufferIndex);
    indexBufferIndex += _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil.getTypedSize(_Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8);
    return StuctIndexData;
};
const SetIndexData = (data, indexBufferIndex, byteIndex, bitOffSet, bitSize, length, type) => {
    data.setUint32(indexBufferIndex, byteIndex);
    indexBufferIndex += _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.ByteCounts.Uint32;
    data.setUint8(indexBufferIndex, bitOffSet);
    indexBufferIndex += _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.ByteCounts.Uint8;
    data.setUint8(indexBufferIndex, bitSize);
    indexBufferIndex += _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.ByteCounts.Uint8;
    data.setUint32(indexBufferIndex, length);
    indexBufferIndex += _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.ByteCounts.Uint32;
    data.setUint8(indexBufferIndex, type);
    indexBufferIndex += _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.ByteCounts.Uint8;
    return indexBufferIndex;
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Types/BinaryStructData.types.js"
/*!***************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Types/BinaryStructData.types.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Types/BinaryStructSchema.types.js"
/*!*****************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Types/BinaryStructSchema.types.js ***!
  \*****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Types/index.js"
/*!**********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Types/index.js ***!
  \**********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _BinaryStructSchema_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinaryStructSchema.types */ "../../libs/amodx/binary/dist/Struct/Types/BinaryStructSchema.types.js");
/* harmony import */ var _BinaryStructData_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BinaryStructData.types */ "../../libs/amodx/binary/dist/Struct/Types/BinaryStructData.types.js");




/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/index.js"
/*!****************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/index.js ***!
  \****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryStruct: () => (/* reexport safe */ _Classes_BinaryStruct_js__WEBPACK_IMPORTED_MODULE_2__.BinaryStruct),
/* harmony export */   BinaryTags: () => (/* reexport safe */ _BinaryStructs_js__WEBPACK_IMPORTED_MODULE_0__.BinaryTags),
/* harmony export */   BinaryUtil: () => (/* reexport safe */ _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_6__.BinaryUtil),
/* harmony export */   BinraryStructBase: () => (/* reexport safe */ _Classes_BinraryStructBase_js__WEBPACK_IMPORTED_MODULE_3__.BinraryStructBase),
/* harmony export */   InstantiatedStruct: () => (/* reexport safe */ _Classes_InstantiatedStruct_js__WEBPACK_IMPORTED_MODULE_4__.InstantiatedStruct),
/* harmony export */   RemoteBinaryStruct: () => (/* reexport safe */ _Classes_RemoteBinaryStruct_js__WEBPACK_IMPORTED_MODULE_1__.RemoteBinaryStruct)
/* harmony export */ });
/* harmony import */ var _BinaryStructs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinaryStructs.js */ "../../libs/amodx/binary/dist/Struct/BinaryStructs.js");
/* harmony import */ var _Classes_RemoteBinaryStruct_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Classes/RemoteBinaryStruct.js */ "../../libs/amodx/binary/dist/Struct/Classes/RemoteBinaryStruct.js");
/* harmony import */ var _Classes_BinaryStruct_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Classes/BinaryStruct.js */ "../../libs/amodx/binary/dist/Struct/Classes/BinaryStruct.js");
/* harmony import */ var _Classes_BinraryStructBase_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Classes/BinraryStructBase.js */ "../../libs/amodx/binary/dist/Struct/Classes/BinraryStructBase.js");
/* harmony import */ var _Classes_InstantiatedStruct_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Classes/InstantiatedStruct.js */ "../../libs/amodx/binary/dist/Struct/Classes/InstantiatedStruct.js");
/* harmony import */ var _Types_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Types/index.js */ "../../libs/amodx/binary/dist/Struct/Types/index.js");
/* harmony import */ var _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Util/BinaryUtil.js */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");









/***/ },

/***/ "../../libs/amodx/binary/dist/Util/BinaryArrays.js"
/*!*********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/BinaryArrays.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryArrays: () => (/* binding */ BinaryArrays)
/* harmony export */ });
/* harmony import */ var _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinaryUtil */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");

class BinaryArrays {
    static getBitArrayIndexView(data, byteOffset, arrayIndex) {
        const arrayByteIndex = (arrayIndex / 8) >> 0;
        const arrayBitIndex = arrayIndex - arrayByteIndex * 8;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        return _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getBitValue(arrayByte, arrayBitIndex, 1);
    }
    static setBitArrayIndexView(data, byteOffset, arrayIndex, value) {
        const arrayByteIndex = (arrayIndex / 8) >> 0;
        const arrayBitIndex = arrayIndex - arrayByteIndex * 8;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        data.setUint8(arrayByteIndex + byteOffset, _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setBitValue(arrayByte, arrayBitIndex, value, 1));
    }
    static getBitArrayIndex(data, byteOffset, arrayIndex) {
        const arrayByteIndex = (arrayIndex / 8) >> 0;
        const arrayBitIndex = arrayIndex - arrayByteIndex * 8;
        const arrayByte = data[arrayByteIndex + byteOffset];
        return _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getBitValue(arrayByte, arrayBitIndex, 1);
    }
    static setBitArrayIndex(data, byteOffset, arrayIndex, value) {
        const arrayByteIndex = (arrayIndex / 8) >> 0;
        const arrayBitIndex = arrayIndex - arrayByteIndex * 8;
        const arrayByte = data[arrayByteIndex + byteOffset];
        data[arrayByteIndex + byteOffset] = _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setBitValue(arrayByte, arrayBitIndex, value, 1);
    }
    static getNibbleArrayIndex(data, byteOffset, arrayIndex) {
        const arrayByteIndex = (arrayIndex / 2) >> 0;
        const isHighNibble = arrayIndex % 2 === 0;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        return _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getBitValue(arrayByte, isHighNibble ? 4 : 0, 4);
    }
    static setNibbleArrayIndex(data, byteOffset, arrayIndex, value) {
        const arrayByteIndex = (arrayIndex / 2) >> 0;
        const isHighNibble = arrayIndex % 2 === 0;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        data.setUint8(arrayByteIndex + byteOffset, _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setBitValue(arrayByte, isHighNibble ? 4 : 0, value, 4));
    }
    static getHalfNibbleArrayIndex(data, byteOffset, arrayIndex) {
        const arrayByteIndex = (arrayIndex / 4) >> 0;
        const nibbleIndex = arrayIndex % 4;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        return _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getBitValue(arrayByte, nibbleIndex * 2, 2);
    }
    static setHalfNibbleArrayIndex(data, byteOffset, arrayIndex, value) {
        const arrayByteIndex = (arrayIndex / 4) >> 0;
        const nibbleIndex = arrayIndex % 4;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        data.setUint8(arrayByteIndex + byteOffset, _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setBitValue(arrayByte, nibbleIndex * 2, value, 2));
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/BinaryUtil.js"
/*!*******************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/BinaryUtil.js ***!
  \*******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryUtil: () => (/* binding */ BinaryUtil)
/* harmony export */ });
/* harmony import */ var _ByteDataGet_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ByteDataGet.js */ "../../libs/amodx/binary/dist/Util/ByteDataGet.js");
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Util_ByteDataSet_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Util/ByteDataSet.js */ "../../libs/amodx/binary/dist/Util/ByteDataSet.js");



class BinaryUtil {
    static setTypedNumber(data, index, numberType, value) {
        return _Util_ByteDataSet_js__WEBPACK_IMPORTED_MODULE_2__.ByteDataSet[numberType](data, index, value);
    }
    static getTypedNumber(data, index, numberType) {
        return _ByteDataGet_js__WEBPACK_IMPORTED_MODULE_0__.ByteDataGet[numberType](data, index);
    }
    static calculateBitsNeeded(min, max) {
        let range = max - min;
        return Math.ceil(Math.log2(range));
    }
    static getTypedSize(type) {
        return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.MappedByteCounts[type];
    }
    static getBitValue(data, bitIndex, bitSize) {
        const mask = 2 ** bitSize - 1;
        return ((mask << bitIndex) & data) >>> bitIndex;
    }
    static setBitValue(data, bitIndex, value, bitSize) {
        const mask = 2 ** bitSize - 1;
        return (data & ~(mask << bitIndex)) | ((value & mask) << bitIndex);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/ByteDataGet.js"
/*!********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/ByteDataGet.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ByteDataGet: () => (/* binding */ ByteDataGet)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");

const ByteDataGet = {
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8]: (dv, index) => dv.getInt8(index),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8]: (dv, index) => dv.getUint8(index),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped]: (dv, index) => dv.getUint8(index),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16]: (dv, index) => dv.getInt16(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16]: (dv, index) => dv.getUint16(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32]: (dv, index) => dv.getFloat32(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32]: (dv, index) => dv.getInt32(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32]: (dv, index) => dv.getUint32(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64]: (dv, index) => dv.getFloat64(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt]: (dv, index) => dv.getBigInt64(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint]: (dv, index) => dv.getBigUint64(index, true),
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/ByteDataSet.js"
/*!********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/ByteDataSet.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ByteDataSet: () => (/* binding */ ByteDataSet)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");

const ByteDataSet = {
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8]: (dv, index, value) => dv.setInt8(index, value),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8]: (dv, index, value) => dv.setUint8(index, value),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped]: (dv, index, value) => dv.setUint8(index, value),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16]: (dv, index, value) => dv.setInt16(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16]: (dv, index, value) => dv.setUint16(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32]: (dv, index, value) => dv.setFloat32(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32]: (dv, index, value) => dv.setInt32(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32]: (dv, index, value) => dv.setUint32(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64]: (dv, index, value) => dv.setFloat64(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt]: (dv, index, value) => dv.setBigInt64(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint]: (dv, index, value) => dv.setBigUint64(index, value, true),
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/ByteEncoder.js"
/*!********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/ByteEncoder.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ByteEncoder: () => (/* binding */ ByteEncoder)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _ByteDataSet_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ByteDataSet.js */ "../../libs/amodx/binary/dist/Util/ByteDataSet.js");


class ByteEncoder {
    static view = new DataView(new ArrayBuffer(8));
    static count = 0;
    static value = 0;
    static setValue(type, value) {
        this.value = value;
        _ByteDataSet_js__WEBPACK_IMPORTED_MODULE_1__.ByteDataSet[type](this.view, 0, value);
        this.count = _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.MappedByteCounts[type];
        return this;
    }
    static addBytes(data) {
        for (let i = 0; i < this.count; i++) {
            data.push(this.view.getUint8(i));
        }
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/TypedArrayCreate.js"
/*!*************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/TypedArrayCreate.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedArrayCreate: () => (/* binding */ TypedArrayCreate)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");

const TypedArrayCreate = {
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8]: (length, sharedMemory = false) => new Int8Array(sharedMemory
        ? new SharedArrayBuffer(length * Int8Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Int8Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8]: (length, sharedMemory = false) => new Uint8Array(sharedMemory
        ? new SharedArrayBuffer(length * Uint8Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Uint8Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped]: (length, sharedMemory = false) => new Uint8ClampedArray(sharedMemory
        ? new SharedArrayBuffer(length * Uint8ClampedArray.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Uint8ClampedArray.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16]: (length, sharedMemory = false) => new Int16Array(sharedMemory
        ? new SharedArrayBuffer(length * Int16Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Int16Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16]: (length, sharedMemory = false) => new Uint16Array(sharedMemory
        ? new SharedArrayBuffer(length * Uint16Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Uint16Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32]: (length, sharedMemory = false) => new Int32Array(sharedMemory
        ? new SharedArrayBuffer(length * Int32Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Int32Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32]: (length, sharedMemory = false) => new Uint32Array(sharedMemory
        ? new SharedArrayBuffer(length * Uint32Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Uint32Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32]: (length, sharedMemory = false) => new Float32Array(sharedMemory
        ? new SharedArrayBuffer(length * Float32Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Float32Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64]: (length, sharedMemory = false) => new Float64Array(sharedMemory
        ? new SharedArrayBuffer(length * Float64Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Float64Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt]: (length, sharedMemory = false) => new BigInt64Array(sharedMemory
        ? new SharedArrayBuffer(length * BigInt64Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * BigInt64Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint]: (length, sharedMemory = false) => new BigUint64Array(sharedMemory
        ? new SharedArrayBuffer(length * BigUint64Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * BigUint64Array.BYTES_PER_ELEMENT)),
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/TypedArrayMap.js"
/*!**********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/TypedArrayMap.js ***!
  \**********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedArrayClassMap: () => (/* binding */ TypedArrayClassMap),
/* harmony export */   TypedArrayClassRecord: () => (/* binding */ TypedArrayClassRecord)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");

const TypedArrayClassMap = {
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8]: Int8Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8]: Uint8Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped]: Uint8ClampedArray,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16]: Int16Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16]: Uint16Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32]: Float32Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32]: Int32Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32]: Uint32Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64]: Float64Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt]: BigInt64Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint]: BigUint64Array,
};
const TypedArrayClassRecord = new Map([
    [Int8Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8],
    [Uint8Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8],
    [Uint8ClampedArray, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped],
    [Int16Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16],
    [Uint16Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16],
    [Int32Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32],
    [Uint32Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32],
    [Float32Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32],
    [Float64Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64],
    [BigInt64Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt],
    [BigUint64Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint],
]);


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/TypedArrays.js"
/*!********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/TypedArrays.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../libs/amodx/binary/dist/Util/index.js"
/*!**************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/index.js ***!
  \**************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedArrayClassMap: () => (/* reexport safe */ _TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_1__.TypedArrayClassMap),
/* harmony export */   TypedArrayClassRecord: () => (/* reexport safe */ _TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_1__.TypedArrayClassRecord)
/* harmony export */ });
/* harmony import */ var _TypedArrays_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TypedArrays.js */ "../../libs/amodx/binary/dist/Util/TypedArrays.js");
/* harmony import */ var _TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./TypedArrayMap.js */ "../../libs/amodx/binary/dist/Util/TypedArrayMap.js");




/***/ },

/***/ "../../libs/amodx/binary/dist/index.js"
/*!*********************************************!*\
  !*** ../../libs/amodx/binary/dist/index.js ***!
  \*********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryNumberTypes: () => (/* reexport safe */ _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_2__.BinaryNumberTypes),
/* harmony export */   BinaryObject: () => (/* reexport safe */ _Object_index_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObject),
/* harmony export */   BinaryStruct: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.BinaryStruct),
/* harmony export */   BinaryTags: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.BinaryTags),
/* harmony export */   BinaryUtil: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil),
/* harmony export */   BinraryStructBase: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.BinraryStructBase),
/* harmony export */   ByteCounts: () => (/* reexport safe */ _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_2__.ByteCounts),
/* harmony export */   InstantiatedStruct: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.InstantiatedStruct),
/* harmony export */   MappedByteCounts: () => (/* reexport safe */ _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_2__.MappedByteCounts),
/* harmony export */   RemoteBinaryStruct: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.RemoteBinaryStruct),
/* harmony export */   TypedArrayClassMap: () => (/* reexport safe */ _Util_index_js__WEBPACK_IMPORTED_MODULE_3__.TypedArrayClassMap),
/* harmony export */   TypedArrayClassRecord: () => (/* reexport safe */ _Util_index_js__WEBPACK_IMPORTED_MODULE_3__.TypedArrayClassRecord),
/* harmony export */   TypedNode: () => (/* reexport safe */ _Object_index_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode),
/* harmony export */   TypedNodes: () => (/* reexport safe */ _Object_index_js__WEBPACK_IMPORTED_MODULE_0__.TypedNodes)
/* harmony export */ });
/* harmony import */ var _Object_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Object/index.js */ "../../libs/amodx/binary/dist/Object/index.js");
/* harmony import */ var _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Struct/index.js */ "../../libs/amodx/binary/dist/Struct/index.js");
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Util_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Util/index.js */ "../../libs/amodx/binary/dist/Util/index.js");






/***/ }

}]);
//# sourceMappingURL=libs_amodx_binary_dist_index_js.bundle.js.map