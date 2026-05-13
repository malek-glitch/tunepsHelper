import { json } from '@sveltejs/kit';

const HEADERS =  {
    accept: 'application/json, text/plain, */*',
    'accept-language': 'fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7,ar;q=0.6',
    'content-type': 'application/json',
    'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"macOS"',
    'sec-fetch-dest': 'empty',
    'sec-fetch-mode': 'cors',
    'sec-fetch-site': 'same-origin',
    Referer: 'https://www.tuneps.tn/',
}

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
