import { describe, expect, it } from "vitest";
import { nodeStreamStub } from "../../src/vite";

// The stub must run BEFORE Vite's core resolver, which externalizes node:stream
// ahead of normal plugins so the stub would never fire — see vite.ts.
describe("nodeStreamStub", () => {
	const plugin = nodeStreamStub();
	// biome-ignore lint/suspicious/noExplicitAny: driving plugin hooks directly
	const { resolveId, load } = plugin as any;

	it("runs before Vite's core resolver", () => {
		expect(plugin.enforce).toBe("pre");
	});

	it.each(["node:stream", "node:stream/web"])(
		"resolves %s to the stub module",
		(id) => {
			const stubId = resolveId(id);
			expect(load(stubId)).toContain("export class Readable");
		},
	);

	it.each(["stream", "node:stream/promises", "node:fs", "node:streams"])(
		"does NOT resolve %s",
		(id) => {
			expect(resolveId(id)).toBeNull();
		},
	);

	it("does not load ids it didn't resolve", () => {
		expect(load("node:stream")).toBeNull();
	});
});
