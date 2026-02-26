import { json } from '@sveltejs/kit';

export async function POST({ params, request }) {
	const { shopNo } = params;
	const { token } = await request.json();

	if (!token) {
		return json({ error: 'Missing token' }, { status: 400 });
	}

	const headers = {
		accept: 'application/json, text/plain, */*',
		'content-type': 'application/json',
		authorization: `Bearer ${token}`,
	};

	const body = JSON.stringify({
		listSort: [],
		dataSearch: [],
		listCol: [],
		pagination: { offSet: 0, limit: 100 },
		sort: { nameCol: 'downloadDt', direction: 'DESC' },
	});

	try {
		const [downloadsRes, bidsRes] = await Promise.all([
			fetch(`https://www.tuneps.tn/api2/acheteur/vSpShopCcDownload/data/${shopNo}`, {
				method: 'POST',
				headers,
				body,
			}),
			fetch(`https://www.tuneps.tn/api2/acheteur/vSpOpen/${shopNo}001`, {
				method: 'GET',
				headers,
			}),
		]);

		if (!downloadsRes.ok) {
			const text = await downloadsRes.text();
			console.error('Error fetching supplier downloads:', text);
			return json({ error: 'Failed to fetch supplier downloads' }, { status: 502 });
		}

		if (!bidsRes.ok) {
			const text = await bidsRes.text();
			console.error('Error fetching bids count:', text);
			return json({ error: 'Failed to fetch bids count' }, { status: 502 });
		}

		const downloads = await downloadsRes.json();
		const bids = await bidsRes.json();

		return json({
			result: downloads,
			numberOfBids: bids?.payload?.cntOnshop ?? null,
		});
	} catch (error) {
		console.error('Error in supplier proxy:', error);
		return json({ error: 'Failed to fetch supplier data' }, { status: 500 });
	}
}

