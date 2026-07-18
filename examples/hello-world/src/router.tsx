import {
	createRouter as createTanStackRouter,
	type RouterHistory,
} from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// One router factory for the whole app. The main thread / origin call it with no
// args; the service worker passes a memory history seeded to the request URL (a
// worker has no browser history). Sharing one factory keeps the options identical
// between the worker render and the client that hydrates it.
export function getRouter(history?: RouterHistory) {
	return createTanStackRouter({
		routeTree,
		scrollRestoration: true,
		...(history ? { history } : {}),
	});
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
