// src/lib/server/auth/lucia.ts


import { Lucia } from "lucia";



const lucia = new Lucia({
	getUserAttributes: (attributes) => {
		return {
			email: attributes.email,
			refresh_token: attributes.refresh_token,
		};
	},
	getSessionAttributes: (attributes) => {
		return {
			created_at: attributes.created_at,
			updated_at: attributes.updated_at,
		};
	},
});


export { lucia };