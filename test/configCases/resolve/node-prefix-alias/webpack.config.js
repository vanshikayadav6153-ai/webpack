"use strict";

const path = require("path");

/** @type {import("../../../../").Configuration} */
module.exports = {
	target: "web",
	resolve: {
		alias: {
			"node:fs": false,
			"node:path": path.resolve(__dirname, "polyfill.js")
		},
		fallback: {
			"node:crypto": path.resolve(__dirname, "polyfill.js")
		}
	}
};
