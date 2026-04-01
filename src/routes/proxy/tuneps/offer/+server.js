import { json } from '@sveltejs/kit';

const HEADERS = {
	accept: 'application/json, text/plain, */*',
	'content-type': 'application/json',
	Referer: 'https://www.tuneps.tn/fournisseur/offres'
};

export async function POST({ request }) {
	try {
		const body = await request.json();
		const response = await fetch('https://www.tuneps.tn/api2/fournisseur/bid/data', {
			method: 'POST',
			headers: HEADERS,
			body: JSON.stringify(body)
		});

		if (!response.ok) {
			const text = await response.text();
			return json({ error: text || 'Failed to fetch offers' }, { status: response.status });
		}

		const data = await response.json();
		return json(data);
	} catch (error) {
		console.error('Error fetching offers:', error);
		return json({ error: 'Failed to fetch offers' }, { status: 500 });
	}
}
