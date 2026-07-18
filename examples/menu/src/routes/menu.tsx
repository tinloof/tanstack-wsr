import { createFileRoute } from "@tanstack/react-router";

import { MENU } from "#/lib/menu";

// wsr: true → on a hard load the service worker renders this on-device (instant,
// offline, zero flash); on SPA navigation the client renders it. The loader runs
// in whichever environment handled the request — here it just reads the static
// menu, so it renders identically everywhere.
export const Route = createFileRoute("/menu")({
	wsr: true,
	loader: () => ({ menu: MENU }),
	component: MenuPage,
});

function MenuPage() {
	const { menu } = Route.useLoaderData();
	return (
		<main className="mx-auto flex w-full max-w-xl flex-col gap-12 px-6 py-16">
			<div className="text-center">
				<h1 className="text-3xl font-medium tracking-tight">Menu</h1>
				<p className="mt-2 text-sm text-muted">
					Served daily · kitchen closes at 10pm
				</p>
			</div>

			{menu.map((section) => (
				<section key={section.title} className="flex flex-col gap-5">
					<h2 className="text-xs tracking-[0.3em] uppercase text-accent">
						{section.title}
					</h2>
					<ul className="flex flex-col gap-4">
						{section.dishes.map((dish) => (
							<li key={dish.name} className="flex flex-col gap-1">
								<div className="flex items-baseline gap-3">
									<span className="font-medium">{dish.name}</span>
									<span
										aria-hidden
										className="flex-1 border-b border-dotted border-border"
									/>
									<span className="tabular-nums text-muted">${dish.price}</span>
								</div>
								<p className="text-sm leading-relaxed text-muted">
									{dish.description}
								</p>
							</li>
						))}
					</ul>
				</section>
			))}
		</main>
	);
}
