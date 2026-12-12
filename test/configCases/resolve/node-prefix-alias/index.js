it("should ignore a node: request aliased to false", () => {
	expect(require("node:fs")).toEqual({});
});

it("should apply resolve.alias to a node: request", () => {
	expect(require("node:path").polyfilled).toBe(true);
});

it("should apply resolve.fallback to a node: request", () => {
	expect(require("node:crypto").polyfilled).toBe(true);
});
