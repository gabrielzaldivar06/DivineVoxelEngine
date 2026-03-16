/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "../../node_modules/css-loader/dist/cjs.js!./src/core.css"
/*!****************************************************************!*\
  !*** ../../node_modules/css-loader/dist/cjs.js!./src/core.css ***!
  \****************************************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "../../node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `html {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
}
body {
  overflow: hidden;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  background: black;
  color: white;
}

* {
  margin: 0;
  padding: 0;
}

#render-canvas-container {
  display: block;
  border: none;
  overflow: hidden;
  width: 100%;
  height: 100%;
  position: absolute;
  z-index: 0;
  pointer-events: auto;
}

#render-canvas {
  touch-action: none;
  outline: none;
  display: inline;
  border: none;
  user-select: none;
  overflow: hidden;
  width: 100%;
  height: 100%;
  position: relative;
}

.demo-title {
  text-align: center;
  color:    rgb(75, 3, 109);
}

.demo-container {
  background-color: rgb(61, 5, 87);
  color: white;
  padding-top: 10px;
  padding-bottom: 10px;
  padding-left: 10px;
}

.demo-container:hover {
  cursor: pointer;
  background-color: rgb(106, 4, 153);
}

.demos {
  margin: auto;
  width: 80%;
}

.benchmark-option {
  background-color: rgb(32, 75, 90);
}

.benchmark-option:hover {
  background-color: rgb(45, 110, 132);
}

.terrain-benchmark-panel {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 320px;
  padding: 12px 14px;
  background: rgba(10, 14, 18, 0.84);
  border: 1px solid rgba(130, 189, 212, 0.35);
  color: rgb(225, 238, 245);
  font-family: Consolas, "Courier New", monospace;
  font-size: 12px;
  line-height: 1.45;
  z-index: 10;
  backdrop-filter: blur(8px);
}

.terrain-benchmark-panel h2 {
  margin-bottom: 8px;
  font-size: 14px;
  color: rgb(148, 220, 255);
}

.terrain-benchmark-panel p {
  margin-bottom: 4px;
}

.terrain-benchmark-note {
  margin-top: 8px;
  color: rgb(172, 191, 201);
}

/* ── Imported Materials Panel ── */
.imported-materials-panel {
  position: absolute;
  top: 16px;
  left: 16px;
  max-width: 340px;
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  padding: 10px 12px;
  background: rgba(10, 14, 18, 0.88);
  border: 1px solid rgba(130, 189, 212, 0.30);
  color: rgb(225, 238, 245);
  font-family: Consolas, "Courier New", monospace;
  font-size: 11px;
  line-height: 1.4;
  z-index: 10;
  backdrop-filter: blur(8px);
}

.imp-header {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  font-size: 13px;
  font-weight: bold;
  color: rgb(148, 220, 255);
  user-select: none;
  padding-bottom: 4px;
}

.imp-header-collapsed {
  padding-bottom: 0;
}

.imp-toggle {
  font-size: 10px;
  width: 12px;
}

.imp-count {
  background: rgba(148, 220, 255, 0.18);
  padding: 1px 6px;
  border-radius: 3px;
  font-size: 11px;
}

.imp-status {
  margin-left: auto;
  padding: 1px 7px;
  border-radius: 3px;
  font-size: 10px;
  font-weight: normal;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.imp-status-active {
  background: rgba(46, 204, 113, 0.22);
  color: rgb(46, 204, 113);
}

.imp-status-inactive {
  background: rgba(231, 76, 60, 0.22);
  color: rgb(231, 76, 60);
}

.imp-section {
  margin-top: 8px;
  padding-top: 6px;
  border-top: 1px solid rgba(130, 189, 212, 0.12);
}

.imp-section-title {
  font-size: 11px;
  color: rgb(148, 220, 255);
  margin-bottom: 4px;
  font-weight: bold;
}

.imp-pack-info {
  color: rgb(172, 191, 201);
  line-height: 1.55;
}

.imp-family-summary {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.imp-family-stat {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
}

.imp-family-badge {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 9px;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.imp-grid {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.imp-card {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(130, 189, 212, 0.12);
  border-radius: 3px;
}

.imp-card-placeholder {
  opacity: 0.45;
}

.imp-thumb {
  width: 32px;
  height: 32px;
  image-rendering: pixelated;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #111;
  border-radius: 2px;
  flex-shrink: 0;
}

.imp-thumb-placeholder {
  background: repeating-conic-gradient(#222 0% 25%, #333 0% 50%) 0 0 / 8px 8px;
}

.imp-card-info {
  min-width: 0;
  flex: 1;
}

.imp-card-id {
  font-weight: bold;
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.imp-card-meta {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 2px;
}

.imp-atlas-tag {
  font-size: 9px;
  color: rgb(172, 191, 201);
  background: rgba(255, 255, 255, 0.06);
  padding: 0 4px;
  border-radius: 2px;
}

.imp-card-channels {
  margin-top: 2px;
  font-size: 10px;
  color: rgb(172, 191, 201);
  display: flex;
  gap: 6px;
}

.imp-channel-ok {
  color: rgb(46, 204, 113);
}

.imp-channel-miss {
  color: rgb(231, 76, 60);
}

.imp-coverage {
  display: flex;
  gap: 12px;
  font-size: 11px;
  color: rgb(172, 191, 201);
  margin-bottom: 4px;
}

.imp-coverage-bar {
  height: 4px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 2px;
  overflow: hidden;
}

.imp-coverage-fill {
  height: 100%;
  background: rgb(46, 204, 113);
  border-radius: 2px;
  transition: width 0.3s;
}

.imp-actions {
  display: flex;
  gap: 6px;
}

.imp-btn {
  padding: 4px 10px;
  border: 1px solid rgba(130, 189, 212, 0.3);
  background: rgba(130, 189, 212, 0.1);
  color: rgb(148, 220, 255);
  font-family: Consolas, "Courier New", monospace;
  font-size: 10px;
  border-radius: 3px;
  cursor: pointer;
}

.imp-btn:hover {
  background: rgba(130, 189, 212, 0.22);
}
`, "",{"version":3,"sources":["webpack://./src/core.css"],"names":[],"mappings":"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","sourcesContent":["html {\r\n  width: 100%;\r\n  height: 100%;\r\n  margin: 0;\r\n  padding: 0;\r\n}\r\nbody {\r\n  overflow: hidden;\r\n  width: 100%;\r\n  height: 100%;\r\n  margin: 0;\r\n  padding: 0;\r\n  background: black;\r\n  color: white;\r\n}\r\n\r\n* {\r\n  margin: 0;\r\n  padding: 0;\r\n}\r\n\r\n#render-canvas-container {\r\n  display: block;\r\n  border: none;\r\n  overflow: hidden;\r\n  width: 100%;\r\n  height: 100%;\r\n  position: absolute;\r\n  z-index: 0;\r\n  pointer-events: auto;\r\n}\r\n\r\n#render-canvas {\r\n  touch-action: none;\r\n  outline: none;\r\n  display: inline;\r\n  border: none;\r\n  user-select: none;\r\n  overflow: hidden;\r\n  width: 100%;\r\n  height: 100%;\r\n  position: relative;\r\n}\r\n\r\n.demo-title {\r\n  text-align: center;\r\n  color:    rgb(75, 3, 109);\r\n}\r\n\r\n.demo-container {\r\n  background-color: rgb(61, 5, 87);\r\n  color: white;\r\n  padding-top: 10px;\r\n  padding-bottom: 10px;\r\n  padding-left: 10px;\r\n}\r\n\r\n.demo-container:hover {\r\n  cursor: pointer;\r\n  background-color: rgb(106, 4, 153);\r\n}\r\n\r\n.demos {\r\n  margin: auto;\r\n  width: 80%;\r\n}\r\n\r\n.benchmark-option {\r\n  background-color: rgb(32, 75, 90);\r\n}\r\n\r\n.benchmark-option:hover {\r\n  background-color: rgb(45, 110, 132);\r\n}\r\n\r\n.terrain-benchmark-panel {\r\n  position: absolute;\r\n  top: 16px;\r\n  right: 16px;\r\n  width: 320px;\r\n  padding: 12px 14px;\r\n  background: rgba(10, 14, 18, 0.84);\r\n  border: 1px solid rgba(130, 189, 212, 0.35);\r\n  color: rgb(225, 238, 245);\r\n  font-family: Consolas, \"Courier New\", monospace;\r\n  font-size: 12px;\r\n  line-height: 1.45;\r\n  z-index: 10;\r\n  backdrop-filter: blur(8px);\r\n}\r\n\r\n.terrain-benchmark-panel h2 {\r\n  margin-bottom: 8px;\r\n  font-size: 14px;\r\n  color: rgb(148, 220, 255);\r\n}\r\n\r\n.terrain-benchmark-panel p {\r\n  margin-bottom: 4px;\r\n}\r\n\r\n.terrain-benchmark-note {\r\n  margin-top: 8px;\r\n  color: rgb(172, 191, 201);\r\n}\r\n\r\n/* ── Imported Materials Panel ── */\r\n.imported-materials-panel {\r\n  position: absolute;\r\n  top: 16px;\r\n  left: 16px;\r\n  max-width: 340px;\r\n  max-height: calc(100vh - 32px);\r\n  overflow-y: auto;\r\n  padding: 10px 12px;\r\n  background: rgba(10, 14, 18, 0.88);\r\n  border: 1px solid rgba(130, 189, 212, 0.30);\r\n  color: rgb(225, 238, 245);\r\n  font-family: Consolas, \"Courier New\", monospace;\r\n  font-size: 11px;\r\n  line-height: 1.4;\r\n  z-index: 10;\r\n  backdrop-filter: blur(8px);\r\n}\r\n\r\n.imp-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  cursor: pointer;\r\n  font-size: 13px;\r\n  font-weight: bold;\r\n  color: rgb(148, 220, 255);\r\n  user-select: none;\r\n  padding-bottom: 4px;\r\n}\r\n\r\n.imp-header-collapsed {\r\n  padding-bottom: 0;\r\n}\r\n\r\n.imp-toggle {\r\n  font-size: 10px;\r\n  width: 12px;\r\n}\r\n\r\n.imp-count {\r\n  background: rgba(148, 220, 255, 0.18);\r\n  padding: 1px 6px;\r\n  border-radius: 3px;\r\n  font-size: 11px;\r\n}\r\n\r\n.imp-status {\r\n  margin-left: auto;\r\n  padding: 1px 7px;\r\n  border-radius: 3px;\r\n  font-size: 10px;\r\n  font-weight: normal;\r\n  text-transform: uppercase;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n.imp-status-active {\r\n  background: rgba(46, 204, 113, 0.22);\r\n  color: rgb(46, 204, 113);\r\n}\r\n\r\n.imp-status-inactive {\r\n  background: rgba(231, 76, 60, 0.22);\r\n  color: rgb(231, 76, 60);\r\n}\r\n\r\n.imp-section {\r\n  margin-top: 8px;\r\n  padding-top: 6px;\r\n  border-top: 1px solid rgba(130, 189, 212, 0.12);\r\n}\r\n\r\n.imp-section-title {\r\n  font-size: 11px;\r\n  color: rgb(148, 220, 255);\r\n  margin-bottom: 4px;\r\n  font-weight: bold;\r\n}\r\n\r\n.imp-pack-info {\r\n  color: rgb(172, 191, 201);\r\n  line-height: 1.55;\r\n}\r\n\r\n.imp-family-summary {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 4px;\r\n}\r\n\r\n.imp-family-stat {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  font-size: 11px;\r\n}\r\n\r\n.imp-family-badge {\r\n  display: inline-block;\r\n  padding: 1px 5px;\r\n  border-radius: 3px;\r\n  font-size: 9px;\r\n  color: white;\r\n  text-transform: uppercase;\r\n  letter-spacing: 0.3px;\r\n}\r\n\r\n.imp-grid {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 4px;\r\n}\r\n\r\n.imp-card {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 5px 6px;\r\n  background: rgba(255, 255, 255, 0.04);\r\n  border: 1px solid rgba(130, 189, 212, 0.12);\r\n  border-radius: 3px;\r\n}\r\n\r\n.imp-card-placeholder {\r\n  opacity: 0.45;\r\n}\r\n\r\n.imp-thumb {\r\n  width: 32px;\r\n  height: 32px;\r\n  image-rendering: pixelated;\r\n  border: 1px solid rgba(255, 255, 255, 0.1);\r\n  background: #111;\r\n  border-radius: 2px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.imp-thumb-placeholder {\r\n  background: repeating-conic-gradient(#222 0% 25%, #333 0% 50%) 0 0 / 8px 8px;\r\n}\r\n\r\n.imp-card-info {\r\n  min-width: 0;\r\n  flex: 1;\r\n}\r\n\r\n.imp-card-id {\r\n  font-weight: bold;\r\n  font-size: 11px;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n.imp-card-meta {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  margin-top: 2px;\r\n}\r\n\r\n.imp-atlas-tag {\r\n  font-size: 9px;\r\n  color: rgb(172, 191, 201);\r\n  background: rgba(255, 255, 255, 0.06);\r\n  padding: 0 4px;\r\n  border-radius: 2px;\r\n}\r\n\r\n.imp-card-channels {\r\n  margin-top: 2px;\r\n  font-size: 10px;\r\n  color: rgb(172, 191, 201);\r\n  display: flex;\r\n  gap: 6px;\r\n}\r\n\r\n.imp-channel-ok {\r\n  color: rgb(46, 204, 113);\r\n}\r\n\r\n.imp-channel-miss {\r\n  color: rgb(231, 76, 60);\r\n}\r\n\r\n.imp-coverage {\r\n  display: flex;\r\n  gap: 12px;\r\n  font-size: 11px;\r\n  color: rgb(172, 191, 201);\r\n  margin-bottom: 4px;\r\n}\r\n\r\n.imp-coverage-bar {\r\n  height: 4px;\r\n  background: rgba(255, 255, 255, 0.08);\r\n  border-radius: 2px;\r\n  overflow: hidden;\r\n}\r\n\r\n.imp-coverage-fill {\r\n  height: 100%;\r\n  background: rgb(46, 204, 113);\r\n  border-radius: 2px;\r\n  transition: width 0.3s;\r\n}\r\n\r\n.imp-actions {\r\n  display: flex;\r\n  gap: 6px;\r\n}\r\n\r\n.imp-btn {\r\n  padding: 4px 10px;\r\n  border: 1px solid rgba(130, 189, 212, 0.3);\r\n  background: rgba(130, 189, 212, 0.1);\r\n  color: rgb(148, 220, 255);\r\n  font-family: Consolas, \"Courier New\", monospace;\r\n  font-size: 10px;\r\n  border-radius: 3px;\r\n  cursor: pointer;\r\n}\r\n\r\n.imp-btn:hover {\r\n  background: rgba(130, 189, 212, 0.22);\r\n}\r\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "../../node_modules/css-loader/dist/runtime/api.js"
/*!*********************************************************!*\
  !*** ../../node_modules/css-loader/dist/runtime/api.js ***!
  \*********************************************************/
(module) {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ "../../node_modules/css-loader/dist/runtime/sourceMaps.js"
/*!****************************************************************!*\
  !*** ../../node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \****************************************************************/
(module) {



module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ },

/***/ "./src/core.css"
/*!**********************!*\
  !*** ./src/core.css ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "../../node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "../../node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "../../node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "../../node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_core_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js!./core.css */ "../../node_modules/css-loader/dist/cjs.js!./src/core.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_core_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_core_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_core_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_core_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!********************************************************************************!*\
  !*** ../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \********************************************************************************/
(module) {



var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ },

/***/ "../../node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!************************************************************************!*\
  !*** ../../node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \************************************************************************/
(module) {



var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ },

/***/ "../../node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**************************************************************************!*\
  !*** ../../node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**************************************************************************/
(module) {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ },

/***/ "../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**************************************************************************************!*\
  !*** ../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**************************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ },

/***/ "../../node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!*******************************************************************!*\
  !*** ../../node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \*******************************************************************/
(module) {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ },

/***/ "../../node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*************************************************************************!*\
  !*** ../../node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*************************************************************************/
(module) {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	(() => {
/******/ 		__webpack_require__.f = {};
/******/ 		// This file contains only the entry chunk.
/******/ 		// The chunk loading function for additional chunks
/******/ 		__webpack_require__.e = (chunkId) => {
/******/ 			return Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => {
/******/ 				__webpack_require__.f[key](chunkId, promises);
/******/ 				return promises;
/******/ 			}, []));
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.u = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return "" + chunkId + ".bundle.js";
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		var inProgress = {};
/******/ 		var dataWebpackPrefix = "vlox-demo:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			var script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					var s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			var onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				var doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode && script.parentNode.removeChild(script);
/******/ 				doneFns && doneFns.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			var timeout = setTimeout(onScriptComplete.bind(null, undefined, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(null, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(null, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "/";
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"main": 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = (chunkId, promises) => {
/******/ 				// JSONP chunk loading for javascript
/******/ 				var installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(true) { // all chunks have JS
/******/ 							// setup Promise in chunk cache
/******/ 							var promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// start chunk loading
/******/ 							var url = __webpack_require__.p + __webpack_require__.u(chunkId);
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							var error = new Error();
/******/ 							var loadingEnded = (event) => {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										var realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(url, loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 		
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunkvlox_demo"] = self["webpackChunkvlox_demo"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _core_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./core.css */ "./src/core.css");

document.addEventListener("DOMContentLoaded", async () => {
    try {
        const params = new URLSearchParams(new URL(window.location.href).searchParams);
        if (!params.has("demo")) {
            const { DemoSelect } = await __webpack_require__.e(/*! import() */ "src_DemoSelect_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./DemoSelect */ "./src/DemoSelect.ts"));
            document.body.append(DemoSelect());
            return;
        }
        const { Demo: App } = await Promise.all(/*! import() */[__webpack_require__.e("vendors-node_modules_babylonjs_core_Misc_HighDynamicRange_cubemapToSphericalPolynomial_js-nod-e9e15c"), __webpack_require__.e("vendors-node_modules_babylonjs_core_Cameras_arcRotateCamera_js-node_modules_babylonjs_core_En-1ceb75"), __webpack_require__.e("vendors-node_modules_babylonjs_core_Shaders_ShadersInclude_bakedVertexAnimation_js-node_modul-6efb6f"), __webpack_require__.e("vendors-node_modules_babylonjs_core_Shaders_ShadersInclude_bumpFragment_js-node_modules_babyl-34fa1e"), __webpack_require__.e("vendors-node_modules_babylonjs_core_Misc_HighDynamicRange_hdr_js"), __webpack_require__.e("vendors-node_modules_babylonjs_core_Animations_animatable_js-node_modules_babylonjs_core_Came-b8e471"), __webpack_require__.e("libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023"), __webpack_require__.e("packages_vlox_dist_Templates_Full_FullVoxelTemplate_js-packages_vlox_dist_Voxels_index_js"), __webpack_require__.e("packages_vlox_dist_Contexts_Base_Remote_InitWorldDataSync_js-packages_vlox_dist_Math_UtilFunc-9b8692"), __webpack_require__.e("src_Demo_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Demo */ "./src/Demo.ts"));
        document.body.append(await App());
    }
    catch (error) {
        window.__DVE_BOOT_ERROR__ = error;
        console.error("DVE bootstrap failed", error);
        const errorElement = document.createElement("pre");
        errorElement.id = "dve-boot-error";
        errorElement.textContent = String(error instanceof Error ? error.stack || error.message : error);
        document.body.append(errorElement);
    }
});

})();

/******/ })()
;
//# sourceMappingURL=bundle.js.map