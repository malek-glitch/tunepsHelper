<script>
	const { props } = $props();
	import { pagination } from './shared.svelte.js';

	
	let offers = $derived(props);


	let currentPage = $state(1);
	const pageSizeOptions = ['50', '100', '200', '500']; // Available page size
	const pageSize = 20;
	let paginationLimit = $state("100"); // Default page size


	function getTotalPages() {
		if (offers)
			return Math.ceil(offers.length / pageSize)
		return 0
	}

	let totalPages = $derived(getTotalPages());

	let paginatedOffers = $derived(
		offers && offers.slice((currentPage - 1) * pageSize, currentPage * pageSize)
	);

	// const filterByNames = [ "المستشفى", "Groupement de santé de base", "Hopital", "Hôpital"];
	// // const filterByObject =["طبية", "medical", "dentaire", "اسنان", "الأسنان", "طب", "الاسنان", "medic", "stomato"];
	// const filterByObject = []
	// function containsAnySubstring(str) {
	// 	str = str.toLowerCase();
	// 	for (const substring of filterByObject) {
	// 		if (str.includes(substring)) {
	// 			return true;
	// 		}
	// 	}
	// 	return false;
	// }
	

	// function filterOffers(offers) {
	// 	if (!offers) return offers;
	// 	console.log(offers);
	// 	let filteredOffers = [];
	// 	for (const offer of offers) {
	// 		if (!containsAnySubstring(offer.shopNmAr) && !containsAnySubstring(offer.shopNmFr)) {
	// 			filteredoffers.push(offer);
	// 		}
	// 	}
	// 	console.log(filteredOffers);
	// 	return filteredOffers;
	// }

	function formatDate(dateString) {
		if (!dateString) return '';
		const date = new Date(dateString);
		return date.toLocaleDateString('fr-FR', {
			year: 'numeric',
			month: 'numeric',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	}

	function previousPage() {
		if (currentPage > 1) currentPage--;
	}

	function nextPage() {
		if (currentPage < totalPages) currentPage++;
	}

	let onPageLimitChange = (() => {
		pagination.limit = parseInt(paginationLimit);
		console.log('Page size changed to:', pagination.limit);
	});

</script>

<div class="mt-6">
	{#if !offers}
		<!-- Skeleton Loading Animation -->
		<div class="relative w-full overflow-hidden rounded-lg border border-gray-200">
			<div class="absolute inset-0 bg-white opacity-75">
				<div class="flex items-center justify-center h-full">
					<div class="text-gray-500 p-4 bg-white rounded">Chargement...</div>
				</div>
			</div>
			<!-- Table Skeleton -->
			<div class="overflow-x-auto">
				<table class="w-full border-collapse">
					<thead class="rounded-lg bg-blue-100 p-2 font-bold">
						<tr>
							{#each Array(5) as _}
								<th
									scope="col"
									class="px-2 py-2 text-left text-xs font-bold whitespace-nowrap text-gray-500"
								>
									<div class="h-4 animate-pulse rounded bg-gray-200"></div>
								</th>
							{/each}
						</tr>
					</thead>
					<tbody class="divide-y divide-gray-200">
						{#each Array(5) as _, rowIndex}
							<tr class={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
								{#each Array(5) as _}
									<td class="px-2 py-3">
										<!-- Fixed gray color class -->
										<div class="h-4 animate-pulse rounded bg-gray-200"></div>
									</td>
								{/each}
							</tr>
						{/each}
					</tbody>
				</table>
			</div>

			<!-- Shimmer Overlay with corrected animation -->
			<div class="animate-shimmer absolute inset-0 -translate-x-full">
				<div
					class="h-full w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
				></div>
			</div>
		</div>

		<style>
			@keyframes shimmer {
				100% {
					transform: translateX(100%);
				}
			}
			.animate-shimmer {
				animation: shimmer 1.5s infinite;
				animation-timing-function: linear;
			}
		</style>
	{:else if offers.length === 0}
		<p class="text-center text-gray-500">Aucun appel d'offer trouvé <br />Reessyer</p>
	{:else}
		<!-- Existing table implementation -->
		<div class="relative w-full overflow-hidden rounded-lg border border-gray-200">
			<div class="overflow-x-auto">
				<div class="w-full text-sm">
					<!-- Header for md+ -->
					<!-- Header -->
					<div
						class="hidden md:grid md:grid-cols-[100px_1.5fr_2fr_140px_140px] gap-2 bg-blue-100 rounded-lg font-bold text-gray-500 text-xs px-2 py-2"
					>
						<div>N° A.O</div>
						<div>Acheteur</div>
						<div>Objet A.O</div>
						<div>Date publication</div>
						<div>Date réception</div>
					</div>

					<!-- Rows -->
					{#each paginatedOffers as offer, index }
						<a
							href={`/offer/${offer.epBidMasterId}/${offer.bidNo}`}
							class="block md:grid md:grid-cols-[100px_1.5fr_2fr_140px_140px] gap-2 px-2 py-3 transition-colors duration-200 hover:bg-gray-100 rounded-md mb-1  border-b border-gray-400  {index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}"
						>
							<!-- Mobile: stacked labels -->
							<div class="md:hidden">
								<div class="font-bold text-gray-600">N° A.O</div>
								<div>{offer.bidNo}</div>
							</div>
							<div class="md:hidden mt-2">
								<div class="font-bold text-gray-600">Acheteur</div>
								<div>{offer.bidInstNm}</div>
							</div>
							<div class="md:hidden mt-2">
								<div class="font-bold text-gray-600">Objet A.O</div>
								<div>{offer.bidNmAr}</div>
							</div>
							<div class="md:hidden mt-2">
								<div class="font-bold text-gray-600">Date publication</div>
								<div>{formatDate(offer.publicDt)}</div>
							</div>
							<div class="md:hidden mt-2">
								<div class="font-bold text-gray-600">Date réception</div>
								<div>{formatDate(offer.bdRecvEndDt)}</div>
							</div>

							<!-- Desktop: flat layout -->
							<div class="hidden md:block whitespace-nowrap">{offer.bidNo}</div>
							<div class="hidden md:block">{offer.bidInstNm}</div>
							<div class="hidden md:block">{offer.bidNmAr}</div>
							<div class="hidden md:block whitespace-nowrap">{formatDate(offer.publicDt)}</div>
							<div class="hidden md:block whitespace-nowrap">{formatDate(offer.bdRecvEndDt)}</div>

						</a>
					{/each}
				</div>

			</div>
		</div>

		<!-- Pagination Controls -->
		<div
			class="mt-4 flex flex-col space-y-3 border-t border-gray-200 bg-white px-4 py-3 md:flex-row md:items-center md:justify-between md:space-y-0"
		>
			<!-- Buttons & Page Indicator -->
			<div class="flex flex-col text-center sm:flex-row sm:items-center sm:gap-4">
				<button
					class="mx-auto w-50 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
					onclick={previousPage}
					disabled={currentPage === 1}
				>
					Précédent
				</button>

				<span class="m-1 text-sm text-gray-700">
					Page {currentPage} sur {totalPages}
				</span>

				<button
					class="mx-auto w-50 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
					onclick={nextPage}
					disabled={currentPage === totalPages}
				>
					Suivant
				</button>
			</div>

			<!-- Right Section: Page Size and Results -->
			<div class="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
				<!-- Page Size Selector -->
				<div class="flex items-center gap-2">
					<label for="" class="text-sm whitespace-nowrap text-gray-500"> Nº éléments: </label>
					<select
						class="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
						onchange={onPageLimitChange}
						bind:value={paginationLimit}
					>
						{#each pageSizeOptions as option}
							<option value={option} selected={100 === option}>{option}</option>
						{/each}
					</select>
				</div>

				<!-- Results Information -->
				<div class="text-center text-sm text-gray-500 md:text-right">
					Affichage de {(currentPage - 1) * pageSize + 1} à
					{Math.min(currentPage * pageSize, offers.length)} sur
					{offers.length} résultats
				</div>
			</div>
		</div>
	{/if}
</div>

<style>
	tr {
		font-weight: 500;
	}
</style>
