<script>
	import { onMount } from 'svelte';

	let { shopNo } = $props();

	function formatDate(str) {
		if (!str || str.length !== 12) return str;
		const y = str.slice(0, 4);
		const m = str.slice(4, 6);
		const d = str.slice(6, 8);
		const h = str.slice(8, 10);
		const min = str.slice(10, 12);
		return `${d}/${m}/${y} ${h}:${min}`;
	}

	let cheack = $state(false);
	let result = $state();
	let data = $state([]);
	let numberOfBids = $state(null);
	let token = $state();

	onMount(async () => {
		token = window.localStorage.getItem('token');

		if (!token) {
			console.error('No token found in localStorage for Tuneps requests');
			return;
		}

		try {
			const response = await fetch(`/proxy/tuneps/supplier/${shopNo}`, {
				method: 'POST',
				headers: {
					'content-type': 'application/json',
				},
				body: JSON.stringify({ token }),
			});

			if (!response.ok) {
				console.error('Error fetching supplier data via proxy:', response.status);
				return;
			}

			const dataResponse = await response.json();
			result = dataResponse.result;
			numberOfBids = dataResponse.numberOfBids;
		} catch (err) {
			console.error('Error fetching supplier data via proxy', err);
		}
	});

	function fetchBid(token, user) {
		// fetch(
		// 	`https://www.tuneps.tn/api2/fournisseur/vSpShopMaster/offre?shopNo=${shopNo}&shopModSeq=00`,
		// 	{
		// 		headers: {
		// 			accept: 'application/json, text/plain, */*',
		// 			authorization: `Bearer ${token}`,
		// 			Referer:
		// 				'https://www.tuneps.tn/fournisseur/consultations/consultationdetailsFo',
		// 		},
		// 		body: null,
		// 		method: 'GET',
		// 	},
		// )
		// 	.then((res) => res.json())
		// 	.then((res) => {
		// 		if (res.payload == false) data.push(user);
		// 	})
		// 	.catch((err) => console.error('Error fetching token:', err));

		fetch('/proxy/tuneps/result/participant/' + shopNo)
			.then((res) => res.json())
			.then((res) => {
				console.log(res);
			})
			.catch((err) => console.error('Error fetching participant:', err));
	}

	function isContain(userId) {
		for (const element of data) {
			if (element == userId) return true;
		}
		return false;
	}

	function cheackAll() {
		for (const elm of result.payload.data) checkOffer(elm);
	}

	async function test(item) {
		// 1. Construct the URL to YOUR proxy, not TUNEPS
		// We pass the params so the proxy knows what to ask TUNEPS for
		const proxyUrl = `http://localhost:5173/proxy/tuneps/download?shopNo=${item.shopNo}&bizRegNo=${item.bizRegNo}&supplierNm=${item.supplierNm}`;

		// 2. We use a hidden anchor tag to trigger the browser download
		// This avoids memory issues with large Blobs in Javascript
		const link = document.createElement('a');
		link.href = proxyUrl;
		link.setAttribute('download', `${item.supplierNm}_${item.shopNo}.zip`);
		document.body.appendChild(link);
		link.click();
		link.remove();
	}
</script>

<div class="mx-auto max-w-7xl px-4 py-8">
	{#if numberOfBids !== null}
		<h2 class="mb-4 text-xl text-gray-500">
			Nombre de fournisseurs qui ont participer à la consultation #{numberOfBids}
		</h2>
	{/if}

	{#if result?.code === '200' && result.payload?.data?.length}
		<h2 class="mb-4 text-xl font-bold">Fournisseurs #{result.payload.total}</h2>

		<div class="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow">
			<table class="min-w-full divide-y divide-gray-200 text-sm">
				<thead class="bg-gray-100">
					<tr>
						<th class="px-4 py-3 text-left font-semibold text-gray-700"> Société </th>
						<th class="px-4 py-3 text-left font-semibold text-gray-700"> Téléphone </th>
						<th class="px-4 py-3 text-left font-semibold text-gray-700"> Email </th>
						<th class="px-4 py-3 text-left font-semibold text-gray-700"> Responsable </th>
						<th class="px-4 py-3 text-left font-semibold text-gray-700"> Date téléchargement </th>
						<th class="px-4 py-3 text-left font-semibold text-gray-700"> cheack </th>
					</tr>
				</thead>
				<tbody class="divide-y divide-gray-100">
					{#each result.payload.data as item}
						<tr class="hover:bg-gray-200">
							<td class="px-4 py-3 font-medium text-gray-500">
								<a href={`/somission/${item.userId}`}>{item.supplierNm}</a>
							</td>
							<td class="px-4 py-3 text-gray-700"> {item.telNo} </td>
							<td class="px-4 py-3 font-bold text-blue-500 underline"> {item.mailSoc} </td>
							<td class="px-4 py-3 text-gray-700"> {item.staffNm} </td>
							<td class="px-4 py-3 text-gray-700"> {formatDate(item.tradeDtStr)} </td>
							<td class="px-4 py-3">
								<button class="pointer text-blue-500" onclick={() => test(item)}>download</button
								></td
							>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<div class="mx-auto max-w-7xl px-4 py-8">
			<button
				type="button"
				class="me-2 mb-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800 focus:ring-4 focus:ring-green-300 focus:outline-none dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
				onclick={cheackAll()}>cheack All</button
			>

			<h2 class="mb-4 text-xl font-bold">Fournisseurs Participer # {data.length}</h2>

			{#if data.length > 0}
				<div class="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow">
					<table class="min-w-full divide-y divide-gray-200 text-sm">
						<thead class="bg-gray-100">
							<tr>
								<th class="px-4 py-3 text-left font-semibold text-gray-700"> Société </th>
							</tr>
						</thead>
						<tbody class="divide-y divide-gray-100">
							{#each data as item}
								<tr>
									<td class="px-4 py-3 font-medium text-gray-500">
										<a href="/somission/{item.userId}">{item.supplierNm}</a>
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			{/if}
		</div>
	{:else}
		<div class="py-20 text-center text-gray-500">
			<p class="text-lg">Aucune donnée à afficher.</p>
		</div>
	{/if}
</div>
