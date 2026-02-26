<script>
	import { onMount } from 'svelte';

	let props = $props();

	let articleMap = $state(new Map());
	let resultMap = $state(new Map());

	const token = "eyJhbGciOiJIUzUxMiJ9.eyJ1c2VySW5mbyI6eyJ1bVVzZXJJZCI6MjU1NCwidXNlcklkIjoiRzEwMDAwMDAzNDcwMDEiLCJ1c2VyQ2wiOiJnIiwibWFzdGVyQ2QiOiIxMDAwMDAwMzQ3Iiwic3RhZmZObSI6Im1vbmRoZXIgZmVyamFuaSIsInBvc2l0aW9uTm0iOiJkaXJlY3RldXIiLCJzdGFmZkRlcHRObSI6ImRpcmVjdGlvbiIsIm10ZWxObyI6Ijk3OTMxMTE0IiwidGVsTm8iOiI3MjY2MDQwMCIsImZheE5vIjoiNzI2NjAzMDAiLCJlbWFpbCI6ImRpcmVjdGV1ckBpc2V0emcucm51LnRuIiwiZGVsRmwiOiJOIiwicmVnRHQiOjE1Mjc2ODI3NzI3NDksIm1vZER0IjpudWxsLCJ0ZXN0RmwiOiJOIn0sImlkIjoiRzEwMDAwMDAzNDcwMDEiLCJzdWIiOiJHMTAwMDAwMDM0NzAwMSIsImlhdCI6MTc1MzI4MTkwNiwiZXhwIjoxNzUzMzY4MzA2fQ.8ogieM3i2mIYTsAh2QYJiyZkZtrGYbzvTWXux4GhQJFbG026MxOlOt49t_QXIrMws76lh-Al95lsJryo9bw6OA";
	const headers = {
		"accept": "application/json, text/plain, */*", "content-type": "application/json", "sec-fetch-mode": "no-cors",
		"authorization": `Bearer ${token}`
	};

	onMount(() => {
		groupByArticle(props.resultList.payload, props.articleList);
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
		console.log("Formatting date:", dateString);
		const date = new Date(dateString);
		return date.toLocaleDateString('fr-FR', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		}).replace(/ /g, ' ');
	};

	function getResultFileUrl(item) {

		let separatorIndex = item.decAttachFileCnt.lastIndexOf('/') + 1;
		// item.decAttachFileCnt.split()
		let path = item.decAttachFileCnt.substring(0, separatorIndex );
		let name = item.decAttachFileCnt.substring(separatorIndex) + 'zip';
		console.log(path);
		console.log(name);
		return`https://www.tuneps.tn/api/ged/downloadEdoc?path=${path}&fileName=${name}&displayName=${name}`
		 // `https://www.tuneps.tn/api/ged/document/downloadAppDecFiles?shopNo=${item.bidNo}&modSeq=00&bizRegNo=${item.bizRegNo}`;
	}

	async function downloadResultFile(item) {
		try {
			const response = await fetch(getResultFileUrl(item), {
				headers: headers,
				method: 'GET',
			});
			if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

			const blob = await response.blob();
			const blobUrl = URL.createObjectURL(blob);

			const a = document.createElement('a');
			a.href = blobUrl;
			a.download = `${item.bizRegNm}_${item.bidNo}.zip`; // Use a meaningful filename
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
			<div class="rounded-lg border border-gray-200 bg-white shadow-sm">
				<div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
					<h3 class="text-lg font-semibold text-gray-900">Soumissionnaires</h3>
					<p class="text-left text-gray-500 text-xs">Nombre de résultats: {props.resultList.payload.length}</p>
				</div>

				<div class="overflow-x-auto">
					<table class="w-full border-collapse">
						<thead class="bg-gray-50">
						<tr>
							<th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rang</th>
							<th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Société</th>
							<th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Montant</th>
							<th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Réception</th>
							<th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
							<th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Documents</th>
						</tr>
						</thead>
						<tbody class="divide-y divide-gray-200">
						{#each props.resultList.payload as item, index}
							<tr class="hover:bg-gray-50 transition-colors">
								<td class="px-4 py-3 text-sm font-medium text-gray-900 w-12">#{index + 1}</td>
								<td class="px-4 py-3 text-sm text-gray-900 min-w-[200px]">
									<div class="font-medium text-gray-900 truncate">{item.bizRegNm}</div>
									<div class="text-xs text-gray-500 mt-1 font-mono">{item.bizRegNo}</div>
								</td>
								<td class="px-4 py-3 text-sm text-gray-900 text-right">
									<span class="font-medium">{formatCurrency(item.totalBidPriceDcExch)}</span>
								</td>
								<td class="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
									{formatDate(item.bdRecvDt)}
								</td>
								<td class="px-4 py-3 text-sm">
									<div class="flex flex-col gap-1">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 w-fit">
                        {item.cdNmStrFr}
                      </span>
										<span class="text-xs text-gray-500 break-all">{item.ineligibleReason || '-'}</span>
									</div>
								</td>
								<td class="px-4 py-3 text-sm text-gray-900">
									<button
										on:click={() => downloadResultFile(item)}
										class="text-blue-600 hover:text-blue-900 inline-flex items-center cursor-pointer"
									>
										<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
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
		</div>
	{:else}
		<div class="rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-center">
			<svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
			</svg>
			<h3 class="mt-4 text-lg font-medium text-gray-900">Aucune soumission trouvée</h3>
			<p class="mt-1 text-sm text-gray-500">Aucune donnée disponible pour cette consultation.</p>
		</div>
	{/if}
</div>