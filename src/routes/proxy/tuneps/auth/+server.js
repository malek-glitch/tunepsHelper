// src/routes/api/tuneps/+server.js
import { json } from '@sveltejs/kit';
import { HEADERS } from '../utils.js';
// import { HEADERS } from '../utils.js';



export async function POST({ request }) {
	try {
		const body = await request.json();
		console.log('Received body from client:', body);

		const baseUserId = body.userId; // example: 0855770P
		const now = new Date().toISOString();

		// G${baseUserId}002
		const payload = {
			userId: `G1000001984003`,
			userCl: 'c',
			masterCd: '1000001984',
			staffNm: '',
			positionNm: '',
			staffDeptNm: '',
			mtelNo: '',
			telNo: '',
			faxNo: '',
			email: '',
			delFl: '',
			regDt: now,
			modDt: now,
			testFl: 'N',

			umLgLoginQVO: {
				userId: '',
				userCl: '',
				masterCd: '',
				supplierNm: '',
				staffDeptNm: '',
				staffNm: '',
				seq: '',
				testFl: '',
				authCd: '',
				authCdStr: '',
				unicodeKey: ''
			},

			userDN: '',
			logNum: '',
			clientIp: '',
			slt: '',
			sltk: '',
			slts: '',
			targetUrl: '',
			version: '',

			encData: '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',
			secu: 'ZXkrTzFua3JnbVdpaHJiKyt3WmltUT09JmNvbS5uZ3RlY2gudHVuZXBzLmtzaWduLlRva2VuU3VuTVNDQVBJJmNvbS5uZ3RlY2gudHVuZXBzLmtzaWduLlRva2VuU3VuTVNDQVBJJkM9VE4sIE89U1RFIERFTFRBIFBMVVMgTUVESUNBTCBTQ0lFTlRJRklRVUUsIE9VPVZBVFROLTA4NTU3NzBQLCBTVVJOQU1FPUFMTEFHVUksIEdJVkVOTkFNRT1JTUVELCBDTj1JTUVEIEFMTEFHVUksIFVJRD0zZjc2MmYwNjc1ODk1ZTg2MjdiY2ZlNWFiNzdmNjk4ZTkwNTA1OTBlZDc5NTE4Y2E3ODg3OTYxZTQ1MzBjZGU2LCBFTUFJTEFERFJFU1M9aW1lZGFsbGFndWk5MkBnbWFpbC5jb20mdHJ1ZQ==',
			fail: 'Y',
			staffDepNm: 'green hat',
			supplierNm: 'just a nerd',
			seq: 2
		};

		const response = await fetch(
			'https://www.tuneps.tn/api2/gateway/authenticate',
			{
				method: 'POST',
				headers: {
					'accept': 'application/json, text/plain, */*',
					'content-type': 'application/json'
				},
				body: JSON.stringify(payload)
			}
		);

		if (!response.ok) {
			const text = await response.text();
			console.error('Tuneps error:', text);
			return json({ error: 'Tuneps authentication failed' }, { status: 502 });
		}

		const data = await response.json();

		// const response2 = await fetch(
		// 	'https://www.tuneps.tn/api2/acheteur/vSpOpen/' + "S20251201611" + '001',
		// 	{
		// 		headers: {
		// 			accept: 'application/json, text/plain, */*',
		// 			authorization: `Bearer ${data.payload.token}`,
		// 			Referer:
		// 				'https://www.tuneps.tn/fournisseur/consultations/consultationdetailsFo/53616c7465645f5f2f142d308d27b76266944f66b8f4a34d898c1b03608fbdaa/53616c7465645f5f0f791dad27bccf172da69265f402c4a94a9061eaf4513cb3',
		// 		},
		// 		body: null,
		// 		method: 'GET',
		// 	},
		// )
		// const data2 = await response2.json();

		const response2 = await fetch(
			'https://www.tuneps.tn/api2/acheteur/vSpShopCcDownload/data/S20251201611', 
			{
				headers: {
					authorization: `Bearer ${data.payload.token}`,
					accept: 'application/json, text/plain, */*',
					'accept-language': 'fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7,ar;q=0.6',
					'content-type': 'application/json',
					'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
					'sec-ch-ua-mobile': '?0',
					'sec-ch-ua-platform': '"macOS"',
					'sec-fetch-dest': 'empty',
					'sec-fetch-mode': 'cors',
					'sec-fetch-site': 'same-origin',
					cookie: 'cookiesession1=678B2879A9A76557418F8E420B0D4E61',
					Referer: 'https://www.tuneps.tn/',
				},
				body: '{"listSort":[],"dataSearch":[],"listCol":[],"pagination":{"offSet":0,"limit":100},"sort":{"nameCol":"downloadDt","direction":"DESC"}}',
				method: 'POST',
			},
		)

		const data2 = await response2.json();
		console.log(data2);

		return json( {data, data2} );

	} catch (e) {
		console.error('Authentication error:', e);
		return json(
			{ error: 'Failed to communicate with TUNEPS' },
			{ status: 500 }
		);
	}
}
