import { defineRouteMiddleware } from "@astrojs/starlight/route-data";

// Frozen v4 docs: show the same banner on every page.
export const onRequest = defineRouteMiddleware((context) => {
	context.locals.starlightRoute.entry.data.banner = {
		content:
			'You are currently reading v4 docs. <a href="https://docs.getontime.no">Redirect to latest version</a>?',
	};
});
