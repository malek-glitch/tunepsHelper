import { redirect } from "@sveltejs/kit";


export async function load(event) {
	if (event.locals.session !== null && event.locals.user !== null) {

	}
	return {};
}