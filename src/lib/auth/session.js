// src/lib/server/session.js

import crypto from "crypto";
import prisma from  "prisma";


export function generateSessionToken() {
	return crypto.randomBytes(32).toString('hex');
}

export async function createSession(token, userId) {
	// Example using Prisma:
	return await prisma.session.create({
		data: {
			token,
			userId,
			expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7) // 1 week
		}
	});
}

export function setSessionTokenCookie(event, token, expires) {
	event.cookies.set('session_token', token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		expires: new Date(expires),
		secure: process.env.NODE_ENV === 'production'
	});
}