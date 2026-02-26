<script>
	import { onMount } from 'svelte';

	let props = $props();

	let articleMap = $state(new Map());
	let resultMap = $state(new Map());

	let token = $state();
	let winner = $state();

	let headers = $derived({
		accept: 'application/json, text/plain, */*',
		'content-type': 'application/json',
		'sec-fetch-mode': 'no-cors',
		authorization: `Bearer ${token}`,
	});

	onMount(() => {
		
		groupByArticle(props.resultList.payload, props.articleList);
		// fetch(
		// 	`https://www.tuneps.tn/api/portail/shopResultats/winner/data?shopNo=${props.resultList.payload[0].shopNo}&shopModSeq=00`,
		// 	{
		// 		headers: {
		// 			accept:
		// 				'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
		// 			'accept-language': 'fr,en;q=0.9,ar;q=0.8',
		// 			'cache-control': 'no-cache',
		// 			pragma: 'no-cache',
		// 			'sec-ch-ua': '"Google Chrome";v="141", "Not?A_Brand";v="8", "Chromium";v="141"',
		// 			'sec-ch-ua-mobile': '?0',
		// 			'sec-ch-ua-platform': '"macOS"',
		// 			'sec-fetch-dest': 'document',
		// 			'sec-fetch-mode': 'navigate',
		// 		},
		// 		body: null,
		// 		method: 'GET',
		// 	},
		// )
		// 	.then((response) => response.json())
		// 	.then((response) => (winner = response.payload[0].bizRegNm))
		// 	.catch(() => console.log('no result'));

		// let test = {
		// 	shopNo: 'S20251104529',
		// 	bizRegNo: 'B11192632016',
		// 	bizRegNm: "test"
		// }
		// downloadResultFile(test)
	});

	const groupByArticle = (resultList, articleList) => {
		const articleIdNameMap = new Map();
		const articleIdResultMap = new Map();

		for (const article of articleList) {
			articleIdNameMap.set(article.shopCls, article.shopClsNm);
			articleIdResultMap.set(article.shopCls, []);
		}

		for (const resultItem of resultList) {
			const articleId = resultItem.shopCls;
			articleIdResultMap.get(articleId)?.push(resultItem);
		}

		for (const list of articleIdResultMap.values()) {
			list.sort((a, b) => a.totalShopPriceDcExch - b.totalShopPriceDcExch);
		}

		articleMap = articleIdNameMap;
		resultMap = articleIdResultMap;
	};

	const formatCurrency = (amount) => {
		return new Intl.NumberFormat('fr-TN', {
			style: 'currency',
			currency: 'TND',
			minimumFractionDigits: 3,
		}).format(amount);
	};

	const formatDate = (dateString) => {
		const date = new Date(dateString);
		return date
			.toLocaleDateString('fr-FR', {
				year: 'numeric',
				month: 'short',
				day: 'numeric',
				hour: '2-digit',
				minute: '2-digit',
			})
			.replace(/ /g, ' ');
	};

	function getResultFileUrl(item) {
		return `https://www.tuneps.tn/api/ged/document/downloadAppDecFiles?shopNo=${item.shopNo}&modSeq=00&bizRegNo=${item.bizRegNo}`;
	}

	async function downloadResultFile(item) {
		try {
			const response = await fetch(getResultFileUrl(item), {
				headers: headers,
				method: 'GET',
				// mode: 'no-cors' // Uncomment if you need to bypass CORS, but it may not work as expected
			});
			if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

			const blob = await response.blob();
			const blobUrl = URL.createObjectURL(blob);

			const a = document.createElement('a');
			a.href = blobUrl;
			a.download = `${item.bizRegNm}_${item.shopNo}.zip`; // Use a meaningful filename
			document.body.appendChild(a); // Required for Firefox
			a.click();
			document.body.removeChild(a);

			URL.revokeObjectURL(blobUrl);
		} catch (error) {
			alert('Download failed: ' + error.message);
		}
	}
</script>

<div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
	{#if props.resultList?.code === '200' && props.resultList?.payload?.length > 0}
		<div class="space-y-8">
			{#each [...articleMap.entries()] as [key, articleName]}
				<div class="rounded-lg border border-gray-200 bg-white shadow-sm">
					<div class="border-b border-gray-200 bg-gray-50 px-6 py-4">
						<h3 class="text-lg font-semibold text-gray-900">
							{articleName}
							<p class="text-left text-xs text-gray-500">
								Nombre de resultats: {resultMap.get(key).length}
							</p>
						</h3>
					</div>

					<div class="overflow-x-auto">
						<table class="w-full border-collapse">
							<thead class="bg-gray-50">
								<tr>
									<th
										class="px-4 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
										>Rang</th
									>
									<th
										class="px-4 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
										>Société</th
									>
									<th
										class="px-4 py-3 text-right text-xs font-medium tracking-wider text-gray-500 uppercase"
										>Montant</th
									>
									<th
										class="px-4 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
										>Date Réception</th
									>
									<th
										class="px-4 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
										>Statut</th
									>
									<th
										class="px-4 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
										>Documents</th
									>
								</tr>
							</thead>
							<tbody class="divide-y divide-gray-200">
								{#each resultMap.get(key) as item, index}
									<tr class="transition-colors hover:bg-gray-50">
										<td class="w-12 px-4 py-3 text-sm font-medium text-gray-900">#{index + 1}</td>
										<td class="min-w-[200px] px-4 py-3 text-sm text-gray-900">
											<div class="truncate font-medium text-gray-900">{item.bizRegNm}</div>
											<div class="mt-1 font-mono text-xs text-gray-500">{item.bizRegNo}</div>
										</td>
										<td class="px-4 py-3 text-right text-sm text-gray-900">
											<span class="font-medium">{formatCurrency(item.totalShopPriceDcExch)}</span>
										</td>
										<td class="px-4 py-3 text-sm whitespace-nowrap text-gray-900">
											{formatDate(item.spRecvDtReal)}
										</td>
										<td class="px-4 py-3 text-sm">
											<div class="flex flex-col gap-1">
												<span
													class="inline-flex w-fit items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800"
												>
													{item.cdNmStrFr}
												</span>
												<span class="text-xs break-all text-gray-500">{item.ineligibleReason}</span>
											</div>
										</td>
										<td class="px-4 py-3 text-sm text-gray-900">
											<button
												onclick={downloadResultFile(item)}
												class="inline-flex cursor-pointer items-center text-blue-600 hover:text-blue-900"
												rel="noopener noreferrer"
											>
												<svg
													xmlns="http://www.w3.org/2000/svg"
													class="mr-1.5 h-4 w-4"
													fill="none"
													viewBox="0 0 24 24"
													stroke="currentColor"
												>
													<path
														stroke-linecap="round"
														stroke-linejoin="round"
														stroke-width="2"
														d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
													/>
												</svg>
												<span class="text-sm">ZIP</span>
											</button>
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</div>
			{/each}
			<div class="text-lg font-semibold text-gray-900">
				{#if !winner}
					not yet
				{:else}
					winner : {winner}
				{/if}
			</div>
		</div>
	{:else}
		<div class="rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-center">
			<svg
				class="mx-auto h-12 w-12 text-gray-400"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
				/>
			</svg>
			<h3 class="mt-4 text-lg font-medium text-gray-900">Aucune soumission trouvée</h3>
			<p class="mt-1 text-sm text-gray-500">Aucune donnée disponible pour cette consultation.</p>
		</div>
	{/if}
</div>
