it("should keep node: builtins working with target node", () => {
	expect(typeof require("node:fs").readFileSync).toBe("function");
});
