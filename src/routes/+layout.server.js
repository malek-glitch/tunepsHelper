// src/routes/+layout.server.js
export function load({ locals }) {
	return {
		user: locals.user
	};
}


