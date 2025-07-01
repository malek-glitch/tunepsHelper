<script>
	import { institutions } from '../../../data/pubic-institutions.json';
	import commandDetails from '../../../data/command-details-list.json';
	import { fetchConsultations } from '$lib/tuneps-APIs/consultation-api';
	import {pagination} from './shared.svelte.js';

	const { onSearchResults } = $props();

	let consultationNumber = $state('');
	let consultationName = $state('');
	let orderType = $state('');
	let orderDetail = $state('');
	let buyer = $state('');
	let dtPublicationStart = $state('');
	let dtPublicationEnd = $state('');
	let dtReceiptStart = $state('');
	let dtReceiptEnd = $state('');

	const filteredInstitutions = $derived(institutions.filter((inst) => inst.instNm.toLowerCase().includes(buyer.toLowerCase())));
	const isOrderDetailsEnabled = $derived(!!orderType);
	const orderDetailsOptions = $derived(
		orderType
			? orderType === '2392'
				? commandDetails.commandDetailsForTraveaux
				: orderType === '2391'
					? commandDetails.commandDetailsForGoods
					: orderType === '2393'
						? commandDetails.commandDetailsForServices
						: orderType === '2394'
							? commandDetails.commandDetailsForEtude
							: []
			: []
	);



	async function search() {
		let searchParams = {
			consultationNumber,
			consultationName,
			orderType,
			buyer,
			orderDetail,
			dtPublicationStart,
			dtPublicationEnd,
			dtReceiptStart,
			dtReceiptEnd,
			paginationLimit : pagination.limit,
		};
		
		onSearchResults(undefined); // to trigger the skeleton animation on the result-table component

		try {
			const data = await fetchConsultations(searchParams);
			onSearchResults(data);
		} catch (error) {
			console.error('Error fetching consultations:', error);
			onSearchResults(undefined);
		}
	}

	function reset() {
		consultationNumber = '';
		consultationName = '';
		orderType = '';
		buyer = '';
		orderDetail = '';
		dtPublicationStart = '';
		dtPublicationEnd = '';
		dtReceiptStart = '';
		dtReceiptEnd = '';

		search();
	}
</script>

<div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
	<div class="rounded-lg bg-blue-10 p-6 shadow-sm">
		<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
			<div class="space-y-1">
				<label for="consultation-number" class="block text-sm font-medium text-gray-700"
					>N° consultation</label
				>
				<input
					id="consultation-number"
					type="text"
					bind:value={consultationNumber}
					placeholder="N° consultation"
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-1">
				<label for="consultation-name" class="block text-sm font-medium text-gray-700"
					>Nom consultation</label
				>
				<input
					id="consultation-name"
					type="text"
					bind:value={consultationName}
					placeholder="Nom consultation"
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
									onclick={() => {
										buyer = institution.instNm;
										filteredInstitutions.length = 0;
									}}
								>
									{institution.instNm}
								</button>
							{/each}
						</div>
					{/if}
				</div>
			</div>

			<div class="space-y-1">
				<label for="order-type" class="block text-sm font-medium text-gray-700">Type commande</label
				>
				<select
					id="order-type"
					bind:value={orderType}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				>
					<option value="">Sélectionner un type</option>
					<option value="2392">Traveaux</option>
					<option value="2391">Fourniteur de biens</option>
					<option value="2393">Fourniteur de services</option>
					<option value="2394">Etude</option>
				</select>
			</div>

			<div class="space-y-1">
				<label for="order-details" class="block text-sm font-medium text-gray-700"
					>Classification détaillée</label
				>
				<select
					id="order-details"
					bind:value={orderDetail}
					disabled={!isOrderDetailsEnabled}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm {!isOrderDetailsEnabled
						? 'cursor-not-allowed bg-gray-50'
						: 'focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none'}"
				>
					<option value="">Classification détaillée</option>
					{#each orderDetailsOptions as option}
						<option value={option.cd}>{option.nameFr}</option>
					{/each}
				</select>
			</div>

			<div class="space-y-1">
				<label for="start-date" class="block text-sm font-medium text-gray-700"
					>Date de publication(apres)</label
				>
				<input
					id="start-date"
					type="date"
					bind:value={dtPublicationStart}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-1">
				<label for="end-date" class="block text-sm font-medium text-gray-700"
					>Date de publication(avant)</label
				>
				<input
					id="end-date"
					type="date"
					bind:value={dtPublicationEnd}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-1">
				<label for="last-deadline" class="block text-sm font-medium text-gray-700"
					>Date de réception(apres)</label
				>
				<input
					id="last-deadline"
					type="date"
					bind:value={dtReceiptStart}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-1">
				<label for="last-deadline" class="block text-sm font-medium text-gray-700"
					>Date de réception(avant)</label
				>
				<input
					id="last-deadline"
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
