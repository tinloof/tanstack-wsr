import { createFileRoute } from "@tanstack/react-router";

// wsr: true → on a hard load / reload / offline open, the service worker renders
// this page on-device and returns the HTML — no origin roundtrip, no flash. On
// in-app navigation it's a normal client render. The loader runs in whichever
// environment handled the request; here it just hands the component a greeting.
export const Route = createFileRoute("/")({
	wsr: true,
	loader: () => ({ name: "world" }),
	component: Hello,
});

function Hello() {
	const { name } = Route.useLoaderData();
	return (
		<main style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
			<h1>Hello, {name} 👋</h1>
			<p>
				This page is rendered by a <strong>service worker</strong>, on your
				device. Reload it with your network throttled to offline — it still
				loads.
			</p>
		</main>
	);
}
