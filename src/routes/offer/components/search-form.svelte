<script>
	import { institutions } from '../../../data/pubic-institutions.json';
	import { fetchOffers } from '$lib/tuneps-APIs/offer-api';
	import { pagination } from './shared.svelte.js';
	import financeSourceOptions  from '../../../data/finance-source-list.json';
	import executionLocationOptions from '../../../data/governorat-list.json'


	const { onSearchResults } = $props();

	let consultationNumber = $state('');
	let buyer = $state('');
	let fundingSource = $state('');
	let executionLocation = $state('');
	let onlineAO = $state();
	let dtPublicationStart = $state('');
	let dtPublicationEnd = $state('');
	let dtReceiptStart = $state('');
	let dtReceiptEnd = $state('');

	const filteredInstitutions = $derived(
		institutions.filter((inst) => inst.instNm.toLowerCase().includes(buyer.toLowerCase()))
	);

	async function search() {
		let searchParams = {
			consultationNumber,
			buyer,
			fundingSource,
			executionLocation,
			onlineAO,
			dtPublicationStart,
			dtPublicationEnd,
			dtReceiptStart,
			dtReceiptEnd,
			paginationLimit: pagination.limit
		};

		onSearchResults(undefined);

		try {
			const data = await fetchOffers(searchParams);
			onSearchResults(data);
		} catch (error) {
			console.error('Error fetching consultations:', error);
			onSearchResults(undefined);
		}
	}

	function reset() {
		consultationNumber = '';
		buyer = '';
		fundingSource = '';
		executionLocation = '';
		onlineAO = false;
		dtPublicationStart = '';
		dtPublicationEnd = '';
		dtReceiptStart = '';
		dtReceiptEnd = '';
		search();
	}
</script>

<div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
	<div class="bg-blue-10 rounded-lg p-6 shadow-sm">
		<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
			<div class="space-y-1">
				<label for="consultation-number" class="block text-sm font-medium text-gray-700"
					>N° A.O</label
				>
				<input
					id="consultation-number"
					type="text"
					bind:value={consultationNumber}
					placeholder="N° A.O"
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="relative space-y-1">
				<label for="buyer" class="block text-sm font-medium text-gray-700">Acheteur public</label>
				<div class="relative">
					<input
						id="buyer"
						type="text"
						bind:value={buyer}
						placeholder="Rechercher un acheteur public..."
						class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
					/>
					{#if buyer && filteredInstitutions.length > 0}
						<div
							class="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-300 bg-white shadow-lg"
						>
							{#each filteredInstitutions as institution}
								<button
									class="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
									onclick={() => (buyer = institution.instNm)}
								>
									{institution.instNm}
								</button>
							{/each}
						</div>
					{/if}
				</div>
			</div>


			<div class="space-y-1">
				<label for="order-details" class="block text-sm font-medium text-gray-700">
					Source financement
				</label>
				<select
					id="order-details"
					bind:value={fundingSource}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
				>
					<option value="">Source financier</option>
					{#each financeSourceOptions as option}
						<option value={option.coCommonCdId}>{option.cdNmFr}</option>
					{/each}
				</select>
			</div>


			<div class="space-y-1">
				<label for="order-details" class="block text-sm font-medium text-gray-700">
					Lieu exécution
				</label>
				<select
					id="order-details"
					bind:value={executionLocation}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
				>
					<option value="">Lieu exécution</option>
					{#each executionLocationOptions as option}
						<option value={option.coCommonCdId}>{option.cdNm + ' / ' +option.cdNmAr}</option>
					{/each}
				</select>
			</div>

			

			<div class="space-y-1">
				<label for="order-type" class="block text-sm font-medium text-gray-700">A.O en ligne</label
				>
				<select
					id="order-type"
					bind:value={onlineAO}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				>
					<option value="">A.O en ligne</option>
					<option value="2746">On Line</option>
					<option value="2747">On/Off line</option>
					<option value="2748">Off Line</option>
				</select>
			</div>

			<div class="space-y-1">
				<label for="publication-start" class="block text-sm font-medium text-gray-700"
					>Date publication (Après)</label
				>
				<input
					id="publication-start"
					type="date"
					bind:value={dtPublicationStart}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-1">
				<label for="publication-end" class="block text-sm font-medium text-gray-700"
					>Date publication (Avant)</label
				>
				<input
					id="publication-end"
					type="date"
					bind:value={dtPublicationEnd}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-1">
				<label for="receipt-start" class="block text-sm font-medium text-gray-700"
					>Dernier délai réception offre (Après)</label
				>
				<input
					id="receipt-start"
					type="date"
					bind:value={dtReceiptStart}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-1">
				<label for="receipt-end" class="block text-sm font-medium text-gray-700"
					>Dernier délai réception offre (Avant)</label
				>
				<input
					id="receipt-end"
					type="date"
					bind:value={dtReceiptEnd}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>
		</div>

		<div class="mt-6 flex justify-end space-x-3">
			<button
				onclick={search}
				class="flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700"
			>
				<span class="mr-2">🔍</span>
				Rechercher
			</button>
			<button
				onclick={reset}
				class="flex items-center rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition-colors duration-200 hover:bg-gray-200"
			>
				<span class="mr-2">🔄</span>
				Réinitialiser
			</button>
		</div>
	</div>
</div>
