import { createFileRoute, Link } from "@tanstack/react-router";

// A NORMAL route — no `wsr: true`. On a hard load it's server-rendered by
// Cloudflare/Start (the worker passes it through to the origin); on SPA
// navigation it's client-rendered.
export const Route = createFileRoute("/")({
	component: Home,
});

function Home() {
	return (
		<main className="mx-auto flex w-full max-w-xl flex-col gap-6 px-6 py-16">
			<p className="text-xs tracking-[0.3em] uppercase text-accent">
				Trattoria · est. 1998
			</p>
			<h1 className="text-4xl font-medium tracking-tight">Osteria</h1>
			<p className="leading-relaxed text-muted">
				A tiny neighbourhood kitchen. This page is{" "}
				<strong className="font-medium text-foreground">server-rendered</strong>
				, but our <strong className="font-medium text-foreground">Menu</strong>{" "}
				is rendered right on your device by a service worker — so it opens
				instantly, works with no signal at the back of the restaurant, and never
				flashes blank on a reload.
			</p>
			<Link
				to="/menu"
				className="self-start border border-foreground px-5 py-2 text-sm tracking-wide transition-colors hover:bg-foreground hover:text-background"
			>
				View the menu →
			</Link>
		</main>
	);
}
