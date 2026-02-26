<script>
	import { institutions } from '../../data/pubic-institutions.json';

	let buyerName = $state('');

	let shopNo = $state('');

	const filteredInstitutions = $derived(
		institutions.filter(
			(inst) =>
				inst.instNm.toLowerCase().includes(buyerName.toLowerCase()) ||
				inst.instNmAr.toLowerCase().includes(buyerName.toLowerCase()),
		),
	);

	const tokenTest =
		'eyJhbGciOiJIUzUxMiJ9.eyJ1c2VySW5mbyI6eyJ1bVVzZXJJZCI6NjM4MywidXNlcklkIjoiRzEwMDAwMDAxNjAwMDIiLCJ1c2VyQ2wiOiJnIiwibWFzdGVyQ2QiOiIxMDAwMDAwMTYwIiwic3RhZmZObSI6IkNoZXJpZiBIYW5hIFNhbG1hIiwicG9zaXRpb25ObSI6IkNIRUYgREUgU0VSVklDRSIsInN0YWZmRGVwdE5tIjoiU1BDQ00iLCJtdGVsTm8iOiI1Njc1Mjg0OCIsInRlbE5vIjoiNzAxNjAzMDAiLCJmYXhObyI6IjcwMTYwMzUzIiwiZW1haWwiOiJoYW5hc2FsbWEuY2hlcmlmQHJucy50biIsImRlbEZsIjoiTiIsInJlZ0R0IjoxNTUzODUwNzkyODQ4LCJtb2REdCI6MTU1ODE2OTcyMTgxMSwidGVzdEZsIjoiTiJ9LCJpZCI6IkcxMDAwMDAwMTYwMDAyIiwic3ViIjoiRzEwMDAwMDAxNjAwMDIiLCJpYXQiOjE3NTM4MjYxODQsImV4cCI6MTc1MzkxMjU4NH0.MxMb87mDEeGJkFzZDsIqPkzSKRFDEiIH7B9Oq1b6tRl3K_vt2uRwr7RlGvlLxjLTviafwUi5VURrKHUAo6U82Q';

	const headers = {
		accept: 'application/json, text/plain, */*',
		'content-type': 'application/json',
		'sec-fetch-mode': 'no-cors',
		authorization: `Bearer ${tokenTest}`,
	};

	function getRepport(shopNo) {
		fetch(
			'https://www.tuneps.tn/api/ged/document/downloadAppDecFiles?shopNo=S20230900789&modSeq=00&bizRegNo=1689549P',
			{
				headers: {
					accept: 'application/json, text/plain, */*',
					authorization: `Bearer ${tokenTest}`,
					'accept-language': 'fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7,ar;q=0.6',
					'content-type': 'application/json',
					'sec-ch-ua': '"Not)A;Brand";v="8", "Chromium";v="138", "Google Chrome";v="138"',
					'sec-ch-ua-mobile': '?0',
					'sec-ch-ua-platform': '"Windows"',
					'sec-fetch-dest': 'empty',
					'sec-fetch-mode': 'cors',
					'sec-fetch-site': 'same-origin',
					Referer:
						'https://www.tuneps.tn/acheteur/consultations/procpassation/gestion/fichegestion/53616c7465645f5fc51c8910dd867f2ec4647832e8362d66b5d305a18f3d3fee/53616c7465645f5f4d0638d870debd81a272e946e94e776830b652ee0393c38e/53616c7465645f5f813cc7f74f1af17287dcc81e7c6e667266fadefdb20fae81/53616c7465645f5f8260188ab9c1601bb03791f1a193387a41eb7c4852723dae',
				},
				body: `{"lang":"fr","typReport":"RTF","typeExport":"RTF","shopNo":"${shopNo}","shopModSeq":"00","shopCls":"1"}`,
				method: 'GET',
			},
		)
			.then((response) => {
				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}
				return response.blob(); // Get the response as a Blob
			})
			.then((blob) => {
				// Create a URL for the blob
				const url = window.URL.createObjectURL(blob);

				// Create a temporary anchor element
				const a = document.createElement('a');
				a.style.display = 'none'; // Hide the anchor
				a.href = url;

				// Set the download attribute with your desired filename
				// You might want to derive a filename from the response headers or your logic
				const filename = 'report.doc'; // Or determine a better filename
				a.download = filename;

				// Append the anchor to the body and trigger the download
				document.body.appendChild(a);
				a.click();

				// Clean up
				window.URL.revokeObjectURL(url);
				document.body.removeChild(a);
			})
			.catch((error) => {
				console.error('Download failed:', error);
				// Handle the error in your UI
			});
	}

	let token = $state(null);
	function getToken() {
		//test();
		console.log('Fetching token for buyer:', buyer);

		fetch('/proxy/tuneps/auth', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				userId: buyer.instRegNo, // or 1232124
			}),
		})
			.then((response) => response.json())
			.then((data) => {
				token = data.payload.token;
				window.localStorage.setItem('bayer-token', token);
			})
			.catch((err) => console.error('Error fetching token:', err));

		// test();
	}

	function test() {
		let shopNo = 'S20251203430';
		fetch(
			`https://www.tuneps.tn/api/fournisseur/spShopProgressTmp/deleteProg?shopNo=${shopNo}&shopModSeq=00`,
			{
				headers: {
					accept: 'application/json, text/plain, */*',
					'accept-language': 'fr,en;q=0.9,ar;q=0.8',
					authorization:
						'Bearer eyJhbGciOiJIUzUxMiJ9.eyJ1c2VySW5mbyI6eyJ1bVVzZXJJZCI6MjE1NTEsInVzZXJJZCI6IkcxMDAwMDAwNTQ2MDA0IiwidXNlckNsIjoiZyIsIm1hc3RlckNkIjoiMTAwMDAwMDU0NiIsInN0YWZmTm0iOiJFbCBNYWJyb3VrIFJlZmthIiwicG9zaXRpb25ObSI6ImNoZWYgc2VydmljZSIsInN0YWZmRGVwdE5tIjoiU2VydmljZSBhY2hhdCIsIm10ZWxObyI6Ijk5MTIwOTg4IiwidGVsTm8iOiI3MDE2MTcwMCIsImZheE5vIjoiIiwiZW1haWwiOiJyZWZrYS5iZW5lbG1hYnJvdWtAc291c3NlLnRuIiwiZGVsRmwiOiJOIiwicmVnRHQiOjE2NDk0MTAzNzk4OTQsIm1vZER0IjpudWxsLCJ0ZXN0RmwiOiJOIn0sImlkIjoiRzEwMDAwMDA1NDYwMDQiLCJzdWIiOiJHMTAwMDAwMDU0NjAwNCIsImlhdCI6MTc2NjA1NTQ4MSwiZXhwIjoxNzY2MTQxODgxfQ.zQGVcacmd4sqb-nBBfxm4X80AY5lSVFqHjOCq4tsKykkt895NTD2RxHFocfPp0TsQ8S3F-F6bn53nWadhmyMDw',
					'cache-control': 'no-cache',
				},
				referrer:
					'https://www.tuneps.tn/fournisseur/consultations/consultationdetailsFo/53616c7465645f5f103e9951dd66c7d9e4394805207fc6c1a378da7c402c8888/53616c7465645f5f1ddb7b18292d32dd499272441581aaaf9f5b2d81fd69abf2',
				body: null,
				method: 'DELETE',
			},
		);
		fetch(
			`https://www.tuneps.tn/api/fournisseur/spShopProgressTmp/deleteSpShopAttach?shopNo=${shopNo}&shopModSeq=00`,
			{
				headers: {
					accept: 'application/json, text/plain, */*',
					'accept-language': 'fr,en;q=0.9,ar;q=0.8',
					authorization:
						'Bearer eyJhbGciOiJIUzUxMiJ9.eyJ1c2VySW5mbyI6eyJ1bVVzZXJJZCI6MjE1NTEsInVzZXJJZCI6IkcxMDAwMDAwNTQ2MDA0IiwidXNlckNsIjoiZyIsIm1hc3RlckNkIjoiMTAwMDAwMDU0NiIsInN0YWZmTm0iOiJFbCBNYWJyb3VrIFJlZmthIiwicG9zaXRpb25ObSI6ImNoZWYgc2VydmljZSIsInN0YWZmRGVwdE5tIjoiU2VydmljZSBhY2hhdCIsIm10ZWxObyI6Ijk5MTIwOTg4IiwidGVsTm8iOiI3MDE2MTcwMCIsImZheE5vIjoiIiwiZW1haWwiOiJyZWZrYS5iZW5lbG1hYnJvdWtAc291c3NlLnRuIiwiZGVsRmwiOiJOIiwicmVnRHQiOjE2NDk0MTAzNzk4OTQsIm1vZER0IjpudWxsLCJ0ZXN0RmwiOiJOIn0sImlkIjoiRzEwMDAwMDA1NDYwMDQiLCJzdWIiOiJHMTAwMDAwMDU0NjAwNCIsImlhdCI6MTc2NjA1NTQ4MSwiZXhwIjoxNzY2MTQxODgxfQ.zQGVcacmd4sqb-nBBfxm4X80AY5lSVFqHjOCq4tsKykkt895NTD2RxHFocfPp0TsQ8S3F-F6bn53nWadhmyMDw',
					'cache-control': 'no-cache',
					pragma: 'no-cache',
					'sec-ch-ua': '"Chromium";v="142", "Google Chrome";v="142", "Not_A Brand";v="99"',
					'sec-ch-ua-mobile': '?0',
					'sec-ch-ua-platform': '"macOS"',
				},
				body: null,
				method: 'DELETE',
			},
		);
	}

	let buyer = $state(null);
</script>

<div class="relative space-y-1">
	<label for="buyer" class="block text-sm font-medium text-gray-700">Acheteur public</label>
	<div class="relative">
		<input
			id="buyer"
			type="text"
			bind:value={buyerName}
			placeholder="Rechercher un acheteur public..."
			class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
		{#if buyerName && filteredInstitutions.length > 0 && filteredInstitutions[0].instNm.toLowerCase() !== buyerName.toLowerCase()}
			<div
				class="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-300 bg-white shadow-lg"
			>
				{#each filteredInstitutions as institution}
					<button
						class="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
						onclick={() => {
							buyerName = institution.instNm;

							buyer = institution;
							filteredInstitutions.length = -1; // Clear the dropdown
						}}
					>
						{institution.instNm}
					</button>
				{/each}
			</div>
		{/if}
	</div>
	<button
		onclick={getToken()}
		class="mt-10 inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
	>
		Obtenir le token
	</button>

	{#if token}
		<p class="mt-2 text-sm text-gray-600">{token}</p>
	{/if}

	<br />

	<div class="">
		<input type="text" name="shopNo" id="" bind:value={shopNo} />
		<button onclick={getRepport(shopNo)}>get Repport</button>
	</div>
</div>
