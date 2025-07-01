// src/hooks.server.js
import { sessions, users } from '$lib/auth/sessionStore';

export async function handle({ event, resolve }) {
	const sessionToken = event.cookies.get('session_token');

	if (sessionToken) {
		const session = sessions.get(sessionToken);
		if (session && session.expiresAt > new Date()) {
			// Correct user lookup logic
			const user = Array.from(users.values()).find(u => u.id === session.userId);
			if (user) {
				event.locals.user = user;

			}
		}
	}

	return await resolve(event);
}