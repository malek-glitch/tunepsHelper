// src/routes/login/google/callback/+server.ts
import { google } from "$lib/auth/auth.js";
import { decodeIdToken } from "arctic";
import { redirect } from '@sveltejs/kit';
import  crypto  from 'crypto';
import { users, sessions } from '$lib/auth/sessionStore';

export async function GET(event) {
	const code = event.url.searchParams.get("code");
	const state = event.url.searchParams.get("state");
	const storedState = event.cookies.get("google_oauth_state") ?? null;
	const codeVerifier = event.cookies.get("google_oauth_verifier") ?? null;

	console.log('----------------------');
	console.log(code);
	console.log(state);
	console.log(storedState);
	console.log(codeVerifier);
	console.log('----------------------');

	if (code === null || state === null || storedState === null || codeVerifier === null) {
		return new Response(null, {
			status: 400
		});
	}

	if (state !== storedState) {
		return new Response(null, {
			status: 400
		});
	}

	let tokens;
	try {
		tokens = await google.validateAuthorizationCode(code, codeVerifier);
	} catch (e) {
		console.error('OAuth Error:', e.message);
		console.error('Stack:', e.stack);
		return new Response(null, { status: 400 });
	}
	const claims = decodeIdToken(tokens.idToken());
	const googleUserId = claims.sub;

	// Replace the user management section with:
	let user = users.get(googleUserId);
	if (!user) {
		user = {
			id: crypto.randomUUID(),
			googleId: googleUserId,
			username: claims.name,
			email: claims.email,
			picture: claims.picture // Add profile image URL
		};
		console.log('creating new user:', user);

		users.set(googleUserId, user);
	}
	console.log('user created:', user);

	const sessionToken = crypto.randomBytes(32).toString('hex');
	const expiresAt = new Date();
	expiresAt.setDate(expiresAt.getDate() + 7);

	sessions.set(sessionToken, {
		userId: user.id,
		expiresAt
	});


	// Set cookie
	event.cookies.set('session_token', sessionToken, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		expires: expiresAt,
		secure: process.env.NODE_ENV === 'production'
	});

	throw redirect(302, '/');
}