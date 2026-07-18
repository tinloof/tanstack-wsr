import {
	createRootRoute,
	HeadContent,
	Link,
	Scripts,
	useLocation,
} from "@tanstack/react-router";
import { WsrRegister } from "@tinloof/tanstack-wsr/react";

import appCss from "../styles.css?url";

const FAVICON =
	"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%8D%BD%EF%B8%8F%3C/text%3E%3C/svg%3E";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Osteria · TanStack SW" },
		],
		links: [
			{ rel: "icon", href: FAVICON },
			{ rel: "stylesheet", href: appCss },
		],
	}),
	shellComponent: RootDocument,
});

// Two links, each labelled with where it renders on a cold load — the whole
// point of the demo: Home is SSR (origin), Menu is rendered in the service
// worker. Navigating between them in-app is a normal SPA transition.
const NAV = [
	{ to: "/", label: "Home", mode: "ssr" },
	{ to: "/menu", label: "Menu", mode: "wsr" },
] as const;

function Header() {
	const { pathname } = useLocation();
	return (
		<header className="border-b border-border">
			<nav className="mx-auto flex w-full max-w-xl items-center gap-6 px-6 py-4">
				<span className="mr-auto text-sm tracking-[0.3em] uppercase">
					Osteria
				</span>
				{NAV.map((item) => {
					const active =
						item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
					return (
						<Link
							key={item.to}
							to={item.to}
							className="flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground data-[active=true]:text-foreground"
							data-active={active}
						>
							{item.label}
							<span className="rounded-sm bg-border px-1 py-px font-mono text-[9px] uppercase tracking-wider text-muted">
								{item.mode}
							</span>
						</Link>
					);
				})}
			</nav>
		</header>
	);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				<Header />
				{children}
				{/* Registers /sw.js (dev + prod). */}
				<WsrRegister hot={import.meta.hot} />
				<Scripts />
			</body>
		</html>
	);
}
