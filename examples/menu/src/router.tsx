import {
	createRouter as createTanStackRouter,
	type RouterHistory,
} from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// Single router factory for the whole app. The main thread / Cloudflare call it
// with no args; the service worker passes a memory history seeded to the request
// URL (a worker has no browser history). Sharing one factory keeps the router
// options identical between the SW render and the client that hydrates it.
export function getRouter(history?: RouterHistory) {
	return createTanStackRouter({
		routeTree,
		scrollRestoration: true,
		defaultPreload: "intent",
		...(history ? { history } : {}),
	});
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
