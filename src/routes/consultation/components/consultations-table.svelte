<script>
	import { goto } from '$app/navigation';
	const { props } = $props();
	import { page } from '$app/stores'
	import { pagination } from './shared.svelte.js';


	let consultations = $derived(filterConsultations(props))

	let pageNumberQuery = parseInt($page.url.searchParams.get('page'));
	let totalPages = $derived(getTotalPages());
	let currentPage = $derived(getPageNamber(pageNumberQuery));


	let currentUrl = $page.url.pathname;
	console.log("currentUrl ", currentUrl)
	const pageSizeOptions = ['50', '100', '200', '500']; // Available page size
	const pageSize = 20;
	let paginationLimit = $state("100"); // Default page size

	// let paginationLimit = $state("100");
	function getTotalPages() {
		if (consultations)
			return Math.ceil(consultations.length / pageSize)
		return 0
	}

	function getPageNamber(pageNumberQuery) {		
		if (Number.isNaN(pageNumberQuery) || pageNumberQuery < 1 || pageNumberQuery > totalPages) {
			return 1
		} else {
			return pageNumberQuery;
		}

	}


	let paginatedConsultations = $derived(
		consultations && consultations.slice((currentPage - 1) * pageSize, currentPage * pageSize)
	);

	const filterByNames = [ "المستشفى", "Groupement de santé de base", "Hopital", "Hôpital"];
	// const filterByObject =["طبية", "medical", "dentaire", "اسنان", "الأسنان", "طب", "الاسنان", "medic", "stomato"];
	const filterByObject = []
	function containsAnySubstring(str) {
		str = str.toLowerCase();
		for (const substring of filterByObject) {
			if (str.includes(substring)) {
				return true;
			}
		}
		return false;
	}
	

	function filterConsultations(consultations) {
		if (!consultations) return consultations;
		console.log(consultations);
		let filteredConsultations = [];
		for (const consultation of consultations) {
			if (!containsAnySubstring(consultation.shopNmAr) && !containsAnySubstring(consultation.shopNmFr)) {
				filteredConsultations.push(consultation);
			}
		}
		console.log(filteredConsultations);
		return filteredConsultations;
	}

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

	function handelConsultationClick(consultation) {
		window.location.href = `/consultation/${consultation.spShopMasterId}/${consultation.shopNo}`;
	}

	function previousPage() {
		if (currentPage > 1) {
			currentPage--
			goto($page.url.origin + $page.url.pathname + '?page=' + (currentPage) + '#pagination')
		}
	}

	function nextPage() {
		if (currentPage < totalPages)  {
			currentPage++
			goto($page.url.origin + $page.url.pathname + '?page=' + (currentPage) + '#pagination')
		}
	}

	let onPageLimitChange = (() => {
		pagination.limit = parseInt(paginationLimit);
		console.log('Page size changed to:', pagination.limit);
	});

</script>

<div  class="mt-6">
	{#if !consultations}
		<!-- Skeleton Loading Animation -->
		<div class="relative w-full overflow-hidden rounded-lg border border-gray-200">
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
	{:else if consultations.length === 0}
		<p class="text-center text-gray-500">Aucune consultation trouvée <br />Reessyer</p>
	{:else}
		<!-- Existing table implementation -->
		<div class="relative w-full overflow-hidden rounded-lg border border-gray-200" >
			<div class="overflow-x-auto">
				<table class="w-full border-collapse">
					<thead class="rounded-lg bg-blue-100 p-2 font-bold">
						<tr>
							<th
								scope="col"
								class="px-2 py-2 text-left text-xs font-bold whitespace-nowrap text-gray-500"
							>
								N° consultation
							</th>
							<th scope="col" class="px-2 py-2 text-left text-xs font-bold text-gray-500">
								Acheteur
							</th>
							<th scope="col" class="px-2 py-2 text-left text-xs font-bold text-gray-500">
								Nom consultation
							</th>
							<th
								scope="col"
								class="px-2 py-2 text-left text-xs font-bold whitespace-nowrap text-gray-500"
							>
								Date publication
							</th>
							<th
								scope="col"
								class="px-2 py-2 text-left text-xs font-bold whitespace-nowrap text-gray-500"
							>
								Date réception
							</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-gray-200">
						{#each paginatedConsultations as consultation, index}
							<tr
								class="{index % 2 === 0
									? 'bg-white'
									: 'bg-gray-50'} cursor-pointer hover:bg-gray-100"
								onclick={() => handelConsultationClick(consultation)}
							>
								<td class="px-2 py-2 text-sm whitespace-nowrap text-gray-900">
									{consultation.shopNo}
								</td>
								<td class="max-w-s px-2 py-2 text-sm text-gray-900">
									{consultation.instNm}
								</td>
								<td class="max-w-s px-2 py-2 text-sm text-gray-900">
									{consultation.shopNmAr}
								</td>
								<td class="px-2 py-2 text-sm whitespace-nowrap text-gray-900">
									{formatDate(consultation.publicDt)}
								</td>
								<td class="px-2 py-2 text-sm whitespace-nowrap text-gray-900">
									{formatDate(consultation.spRecvEndDt)}
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>

		<!-- Pagination Controls -->
		<div
			class="mt-4 flex flex-col space-y-3 border-t border-gray-200 bg-white px-4 py-3 md:flex-row md:items-center md:justify-between md:space-y-0"
		>
			<!-- Buttons & Page Indicator -->
			<div class="flex flex-col text-center sm:flex-row sm:items-center sm:gap-4" id="pagination">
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
					{Math.min(currentPage * pageSize, consultations.length)} sur
					{consultations.length} résultats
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
