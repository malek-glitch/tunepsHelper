<script>
	import { pagination } from './shared.svelte.js';
	import { onMount } from 'svelte';

	const { props } = $props();

	let consultations = $derived(props)

	let totalPages = $derived(getTotalPages());
	let currentPage = $state(1);
	

	const pageSizeOptions = ['50', '100', '200', '500']; // Available page size
	const pageSize = 100; // Default page size
	let paginationLimit = $state("100"); // Default pagination limit

	// let paginationLimit = $state("100");
	function getTotalPages() {
		if (consultations)
			return Math.ceil(consultations.length / pageSize)
		return 0
	}
	let paginatedConsultations = $derived(
		consultations && consultations.slice((currentPage - 1) * pageSize, currentPage * pageSize)
	);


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
		if (currentPage > 1) {
			currentPage--
		}
	}

	function nextPage() {
		if (currentPage < totalPages)  {
			currentPage++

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
	{:else if consultations.length === 0}
		<p class="text-center text-gray-500">Aucune consultation trouvée <br />Reessyer</p>
	{:else}
		<!-- Existing table implementation -->
		<div class="relative w-full overflow-hidden rounded-lg border border-gray-200" >
			<div class="overflow-x-auto">
				<div class="w-full text-sm">
					<!-- Header -->
					<div
						class="hidden md:grid md:grid-cols-[100px_1.5fr_2fr_140px_140px] bg-blue-100 rounded-lg font-bold text-gray-500 text-xs px-2 py-2"
					>
						<div>N° consultation</div>
						<div class="mx-3"> Acheteur</div>
						<div>Nom consultation</div>
						<div>Date publication</div>
						<div>Date réception</div>
					</div>

					<!-- Rows -->
					{#each paginatedConsultations as consultation, index}
						<a
							href={`/consultation/${consultation.spShopMasterId}/${consultation.shopNo}`}
							class="block md:grid md:grid-cols-[30px_100px_1.5fr_2fr_140px_140px] gap-2 px-2 py-3 transition-colors duration-200 hover:bg-gray-100 rounded-md mb-1  border-b border-gray-400  {index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}"
						>
							<!-- Mobile: stacked layout -->
							<div class="md:hidden">
								<div class="font-bold text-gray-700">N° consultation</div>
								<div>{consultation.shopNo}</div>
							</div>
							<div class="md:hidden mt-2">
								<div class="font-bold text-gray-700 px">Acheteur</div>
								<div>{consultation.instNm}</div>
							</div>
							<div class="md:hidden mt-2">
								<div class="font-bold text-gray-700">Nom consultation</div>
								<div>{consultation.shopNmAr}</div>
							</div>
							<div class="md:hidden mt-2">
								<div class="font-bold text-gray-700">Date publication</div>
								<div>{formatDate(consultation.publicDt)}</div>
							</div>
							<div class="md:hidden mt-2">
								<div class="font-bold text-gray-700">Date réception</div>
								<div>{formatDate(consultation.spRecvEndDt)}</div>
							</div>

							<!-- Desktop: grid layout -->
							<div class="hidden md:block whitespace-nowrap text-amber-600 m-1"> # {(currentPage - 1) * pageSize + index + 1}</div>
							<div class="hidden md:block whitespace-nowrap">{consultation.shopNo}</div>
							<div class="hidden md:block mx-1">{consultation.instNm}</div>
							<div class="hidden md:block">{consultation.shopNmAr}</div>
							<div class="hidden md:block whitespace-nowrap">{formatDate(consultation.publicDt)}</div>
							<div class="hidden md:block whitespace-nowrap">{formatDate(consultation.spRecvEndDt)}</div>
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

<svelte:window onkeydown={(e) => {
	if (e.key === 'ArrowLeft') {
		previousPage();
	} else if (e.key === 'ArrowRight') {
		nextPage();
	}
}} />

<style>
	tr {
		font-weight: 500;
	}
</style>
