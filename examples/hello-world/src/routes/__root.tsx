import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { WsrRegister } from "@tinloof/tanstack-wsr/react";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Hello world · TanStack WSR" },
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				{/* Registers /sw.js on the client (dev + prod). Pass import.meta.hot
				    so dev edits pull the rebuilt worker automatically. */}
				<WsrRegister hot={import.meta.hot} />
				<Scripts />
			</body>
		</html>
	);
}
