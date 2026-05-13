<script>
	import { institutions } from '../../../data/pubic-institutions.json';
	import { fetchOffers } from '$lib/tuneps-APIs/offer-api';
	import { pagination } from './shared.svelte.js';
	import financeSourceOptions  from '../../../data/finance-source-list.json';
	import executionLocationOptions from '../../../data/governorat-list.json'


	const { onSearchResults } = $props();

	let offerNumber = $state('');
	let buyer = $state('');
	let offerName = $state('')
	let fundingSource = $state('');
	let executionLocation = $state('');
	let onlineAO = $state();
	let dtPublicationBefore = $state('');
	let dtPublicationAfter = $state('');
	let dtReceiptBefore = $state('');
	let dtReceiptAfter = $state('');

	const filteredInstitutions = $derived(
		institutions.filter((inst) => inst.instNm.toLowerCase().includes(buyer.toLowerCase()))
	);

	async function search() {
		let searchParams = {
			offerNumber,
			buyer,
			offerName,
			fundingSource,
			executionLocation,
			onlineAO,
			dtPublicationBefore,
			dtPublicationAfter,
			dtReceiptBefore,
			dtReceiptAfter,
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
		offerNumber = '';
		offerNamec = '';
		buyer = '';
		fundingSource = '';
		executionLocation = '';
		onlineAO = false;
		dtPublicationBefore = '';
		dtPublicationAfter = '';
		dtReceiptBefore = '';
		dtReceiptAfter = '';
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
					bind:value={offerNumber}
					placeholder="N° A.O"
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-1">
				<label for="consultation-number" class="block text-sm font-medium text-gray-700"
					>Nom offer</label
				>
				<input
					id="consultation-number"
					type="text"
					bind:value={offerName}
					placeholder="objet ..."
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
							{#each filteredInstitutions as institution, index}
								<button
									class="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
									onclick={() => (buyer = institution.instNm)}
								>
									{institution.instNm} #{index + 1}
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

			

			<!-- <div class="space-y-1">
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
			</div> -->

			<div class="space-y-1">
				<label for="publication-Before" class="block text-sm font-medium text-gray-700"
					>Date publication (Après)</label
				>
				<input
					id="publication-Before"
					type="date"
					bind:value={dtPublicationBefore}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-1">
				<label for="publication-After" class="block text-sm font-medium text-gray-700"
					>Date publication (Avant)</label
				>
				<input
					id="publication-After"
					type="date"
					bind:value={dtPublicationAfter}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-1">
				<label for="receipt-Before" class="block text-sm font-medium text-gray-700"
					>Dernier délai réception offre (Après)</label
				>
				<input
					id="receipt-Before"
					type="date"
					bind:value={dtReceiptBefore}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-1">
				<label for="receipt-After" class="block text-sm font-medium text-gray-700"
					>Dernier délai réception offre (Avant)</label
				>
				<input
					id="receipt-After"
					type="date"
					bind:value={dtReceiptAfter}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>
		</div>

		<div class="mt-6 flex justify-end space-x-3">
			<button
				title="press Enter"
				onclick={search}
				class="flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700"
			>
				<span class="mr-2">🔍</span>
				Rechercher
			</button>
			<button
				title="press Escape"
				onclick={reset}
				class="flex items-center rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition-colors duration-200 hover:bg-gray-200"
			>
				<span class="mr-2">🔄</span>
				Réinitialiser
			</button>
		</div>
	</div>
</div>


<svelte:window on:keydown={(e) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			search();
		}
		if (e.key === 'Escape') {
			e.preventDefault();
			reset();
		}
}} />