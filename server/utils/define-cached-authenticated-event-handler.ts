import type { H3Event, H3EventContext } from "h3";
// import { defineCachedEventHandle, sendError, createError } from "h3";

type AuthenticatedEvent = H3Event & {
	context: H3EventContext & {
		user: {
			id: string;
			email: string;
			role: "USER" | "ADMIN";
			name: string;
		};
	};
};

/**
 * Wrapper for authenticated + cached event handlers
 *
 * @param handler - your handler function receiving AuthenticatedEvent
 * @param options - caching options, same as defineCachedEventHandler
 */
export function defineCachedAuthenticatedEventHandler<T>(
	handler: (event: AuthenticatedEvent) => T,
	options?: Parameters<typeof defineCachedEventHandler>[1],
	checkVerification: boolean = false,
) {
	return defineCachedEventHandler(
		async (event) => {
			if (checkVerification && !event.context.user) {
				return sendError(
					event,
					createError({
						statusCode: 401,
						statusMessage: "Unauthorized",
					}),
				);
			}
			return handler(event as AuthenticatedEvent);
		},
		options,
	);
}
