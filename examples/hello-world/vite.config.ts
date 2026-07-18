import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { tanstackWsr } from "@tinloof/tanstack-wsr/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	resolve: { tsconfigPaths: true },
	plugins: [
		// Bundles a service worker to /sw.js from getRouter (src/router.tsx).
		// On a document (hard) load it renders any route in the matched chain
		// that is flagged `wsr: true` — here, the index route. Must come before
		// tanstackStart so it can reuse Start's client transform for the worker.
		tanstackWsr(),
		tanstackStart(),
		viteReact(),
	],
});
