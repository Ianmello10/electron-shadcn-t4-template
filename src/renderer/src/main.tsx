import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import {
	RouterProvider,
	createRouter,
	createHashHistory,
} from "@tanstack/react-router";
import "./assets/main.css";
import { routeTree } from "./routeTree.gen";

// Ensure hash-based routing starts at '/'
if (typeof window !== "undefined" && !window.location.hash) {
	// Use replace so it doesn't create an extra history entry
	window.location.replace("#/");
}

// Create a new router instance with hash history for Electron
const router = createRouter({
	routeTree,
	history: createHashHistory(),
	defaultPreload: "intent",
});

// Register the router instance for type safety
declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}

// Render the app
const rootElement = document.getElementById("root");
if (rootElement && !rootElement.innerHTML) {
	const root = ReactDOM.createRoot(rootElement);
	root.render(
		<StrictMode>
			<RouterProvider router={router} />
		</StrictMode>,
	);
}
