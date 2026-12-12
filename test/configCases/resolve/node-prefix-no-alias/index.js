// Without a matching resolve.alias or resolve.fallback, a `node:` request on a
// non-node target keeps failing with an unhandled scheme error.
it("should keep reporting an unhandled scheme for node: requests", () => {
	expect(() => require("node:fs")).toThrow();
});
