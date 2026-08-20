import {
	createRootRoute,
	createRoute,
	createRouter,
	redirect,
	type RouterHistory,
} from "@tanstack/react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WSR_FALLTHROUGH } from "../../src/worker-fetch";
import { renderRequest } from "../../src/worker";

// A worker gate that can't decide (e.g. device IDB state unreadable from the SW)
// must be able to fall through to the origin instead of emitting a real
// redirect. Throwing redirect({ href: WSR_FALLTHROUGH }) makes renderRequest
// answer with fetch(request) — a pass-through, not a 30x.

function getRouterFactory(redirectOptions?: { to?: string; href?: string }) {
	const rootRoute = createRootRoute({ wsr: true });
	const indexRoute = createRoute({
		getParentRoute: () => rootRoute,
		path: "/",
		beforeLoad: () => {
			if (redirectOptions) throw redirect(redirectOptions);
		},
		component: () => null,
	});
	const routeTree = rootRoute.addChildren([indexRoute]);
	return (history?: RouterHistory) =>
		createRouter({ routeTree, history }) as never;
}

function navRequest(url: string) {
	return new Request(url, { headers: { accept: "text/html" } });
}

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("renderRequest fall-through sentinel", () => {
	it("answers a WSR_FALLTHROUGH redirect with the origin fetch response", async () => {
		const originResponse = new Response("origin", { status: 200 });
		const fetchStub = vi.fn(async () => originResponse);
		vi.stubGlobal("fetch", fetchStub);

		const url = new URL("https://app.test/");
		const request = navRequest(url.href);
		const res = await renderRequest(
			url,
			request,
			getRouterFactory({ href: WSR_FALLTHROUGH }),
		);

		expect(res).toBe(originResponse);
		expect(fetchStub).toHaveBeenCalledWith(request);
	});

	it("still turns a normal redirect into a real redirect Response", async () => {
		const fetchStub = vi.fn(async () => new Response("origin"));
		vi.stubGlobal("fetch", fetchStub);

		const url = new URL("https://app.test/");
		const res = await renderRequest(
			url,
			navRequest(url.href),
			getRouterFactory({ to: "/login" }),
		);

		expect(res.status).toBe(307);
		expect(res.headers.get("Location")).toBe("/login");
		expect(fetchStub).not.toHaveBeenCalled();
	});
});
