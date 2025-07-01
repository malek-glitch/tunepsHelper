<script>
	import { onMount } from 'svelte';

	let props = $props();

	let articleMap = $state(new Map());
	let resultMap = $state(new Map());
	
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
		const date = new Date(dateString);
		return date.toLocaleDateString('fr-FR', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		}).replace(/ /g, ' ');
	};
</script>

<div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
	{#if props.resultList?.code === '200' && props.resultList?.payload?.length > 0}
		<div class="space-y-8">
			{#each [...articleMap.entries()] as [key, articleName]}
				<div class="rounded-lg border border-gray-200 bg-white shadow-sm">
					<div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
						<h3 class="text-lg font-semibold text-gray-900">{articleName}
						<p class="text-left text-gray-500 text-xs">Nombre de resultats: {resultMap.get(key).length}</p>
						</h3>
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
							{#each resultMap.get(key) as item , index}
								<tr class="hover:bg-gray-50 transition-colors">
									<td class="px-4 py-3 text-sm font-medium text-gray-900 w-12">#{index + 1}</td>
									<td class="px-4 py-3 text-sm text-gray-900 min-w-[200px]">
										<div class="font-medium text-gray-900 truncate">{item.bizRegNm}</div>
										<div class="text-xs text-gray-500 mt-1 font-mono">{item.bizRegNo}</div>
									</td>
									<td class="px-4 py-3 text-sm text-gray-900 text-right">
										<span class="font-medium">{formatCurrency(item.totalShopPriceDcExch)}</span>
									</td>
									<td class="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
										{formatDate(item.spRecvDtReal)}
									</td>
									<td class="px-4 py-3 text-sm">
										<div class="flex flex-col gap-1">
												<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 w-fit">
													{item.cdNmStrFr}
												</span>
											<span class="text-xs text-gray-500 break-all">{item.ineligibleReason}</span>
										</div>
									</td>
									<td class="px-4 py-3 text-sm text-gray-900">
										<a
											href={item.decAttachFileCnt}
											target="_blank"
											class="text-blue-600 hover:text-blue-900 inline-flex items-center"
											rel="noopener noreferrer"
										>
											<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
												<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
											</svg>
											<span class="text-sm">PDF</span>
										</a>
									</td>
								</tr>
							{/each}
							</tbody>
						</table>
					</div>
				</div>
			{/each}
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