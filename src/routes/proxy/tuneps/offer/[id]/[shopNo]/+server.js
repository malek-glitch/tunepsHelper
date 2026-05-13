import { json } from '@sveltejs/kit';
import { tunepsFetch } from '../../utils.js';

const BASE_HEADERS = {
	accept: 'application/json, text/plain, */*',
	'content-type': 'application/json',
	'accept-language': 'fr,en;q=0.9,ar;q=0.8'
};

async function fetchFirstJson(urls, headers, method = 'GET') {
	for (const url of urls) {
		try {
			const response = await tunepsFetch(url, { method, headers });
			if (!response.ok) continue;
			return await response.json();
		} catch {
			// try next candidate endpoint
		}
	}
	return { code: '500', payload: [] };
}

export async function GET({ params }) {
	const { id, shopNo: bidNo } = params;

	const headers = {
		...BASE_HEADERS,
		Referer: `https://www.tuneps.tn/fournisseur/offres/offerdetailsFo/${id}/${bidNo}`
	};

	try {
		const [dataResponse, itemsResponse, filesResponse, resultResponse] = await Promise.all([
			fetchFirstJson(
				[
					`https://www.tuneps.tn/api2/portail/bid/master/${id}`,
					`https://www.tuneps.tn/api2/fournisseur/bid/master/${id}`,
					`https://www.tuneps.tn/api2/fournisseur/bid/${id}`,
					`https://www.tuneps.tn/api/portail/bid/master/${id}`
				],
				headers
			),
			fetchFirstJson(
				[
					`https://www.tuneps.tn/api2/portail/bid/classification/${bidNo}`,
					`https://www.tuneps.tn/api2/portail/vBidCls/lot?bidNo=${bidNo}`
				],
				headers
			),
			fetchFirstJson(
				[
					`https://www.tuneps.tn/api2/ged/vAttachFile/getByBidNo?bidNo=${bidNo}`,
					`https://www.tuneps.tn/api2/ged//vAttachFile/getByBidNo?bidNo=${bidNo}`
				],
				headers
			),
			fetchFirstJson(
				[
					`https://www.tuneps.tn/api2/acheteur/VEpBidOpenCls/lobpr?bidNo=${bidNo}&bidModSeq=00&bidCls=1`
				],
				headers,
				'POST'
			)
		]);

		return json({ dataResponse, itemsResponse, filesResponse, resultResponse });
	} catch (error) {
		console.error('Error fetching offer data:', error);
		return json({ error: 'Failed to fetch offer data' }, { status: 500 });
	}
}
