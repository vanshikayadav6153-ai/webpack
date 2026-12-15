/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const RuntimeGlobals = require("./RuntimeGlobals");
const RuntimeModule = require("./RuntimeModule");

/** @import { Attached } from "./RuntimeModule.js" */

class DynamicPublicPathRuntimeModule extends RuntimeModule {
	/**
	 * Returns true, if the runtime module should get it's own scope.
	 * When false, `generate()` must emit complete statements ending with `;`
	 * so a following runtime IIFE is not parsed as a call (ASI).
	 * @returns {boolean} true, if the runtime module should get it's own scope
	 */
	shouldIsolate() {
		return false;
	}

	constructor() {
		super("dynamicPublicPath", RuntimeModule.STAGE_BASIC);
	}

	/**
	 * The `[handlerMap, key]` pairs this module installs onto a chunk handler map
	 * such as `__webpack_require__.f`, or `null` where it cannot name them.
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		return RuntimeModule.NO_CHUNK_HANDLERS;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<DynamicPublicPathRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const { runtimeTemplate } = this.compilation;
		// the default resolves against the public path every time it is called, so
		// a later `__webpack_public_path__` assignment is still honored
		return `${
			RuntimeGlobals.dynamicPublicPath
		} = ${runtimeTemplate.basicFunction(
			"path",
			`return ${RuntimeGlobals.publicPath} + path;`
		)};`;
	}
}

module.exports = DynamicPublicPathRuntimeModule;
