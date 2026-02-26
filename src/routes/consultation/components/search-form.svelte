<script>
	import { institutions } from '../../../data/pubic-institutions.json';
	import commandDetails from '../../../data/command-details-list.json';
	import { fetchConsultations } from '$lib/tuneps-APIs/consultation-api';
	import { pagination } from './shared.svelte.js';
	import { json } from '@sveltejs/kit';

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
	let setCurrentDate = $state(true);

	const filteredInstitutions = $derived(
		institutions.filter(
			(inst) =>
				inst.instNm.toLowerCase().includes(buyer.toLowerCase()) ||
				inst.instNmAr.toLowerCase().includes(buyer.toLowerCase()),
		),
	);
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
			: [],
	);

	// Inside your +page.svelte

	async function search() {
		if (setCurrentDate) {
			const d = new Date();
			const month = d.getMonth() < 9 ? '0' + (d.getMonth() + 1) : d.getMonth() + 1;

			dtReceiptStart = d.getFullYear() + '-' + month + '-' + d.getDate();
		}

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
			paginationLimit: pagination.limit,
		};

		onSearchResults(undefined); // to trigger the skeleton animation on the result-table component

		try {
			const response = await fetch('/proxy/tuneps/consultation', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(searchParams),
			});
			const consultationResponse = await response.json();

			onSearchResults(consultationResponse.payload.data);
		} catch (error) {
			console.error('Error fetching consultations:', error);
			onSearchResults(null);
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
	<div class="bg-blue-10 rounded-lg p-6 shadow-sm">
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
						<option value={option.Id}>{option.nameFr}</option>
					{/each}
				</select>
			</div>

			<div class="space-y-1">
				<label for="start-date" class="block text-sm font-medium text-gray-700"
					>Date de publication (Après)</label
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
					>Date de publication (Avant)</label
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
					>Date de réception (Après)</label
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
					>Date de réception (Avant)</label
				>
				<input
					id="last-deadline"
					type="date"
					bind:value={dtReceiptEnd}
					class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				/>
			</div>
		</div>

		<div
			class="mt-8 flex justify-end space-y-4 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-4"
		>
			<div class="flex items-center space-x-2">
				<input
					type="checkbox"
					id="set-current-date"
					bind:checked={setCurrentDate}
					class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
				/>
				<label for="set-current-date" class="text-sm font-medium text-gray-700">
					Consultation à venir
				</label>
			</div>

			<button
				onclick={search}
				class="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:outline-none"
			>
				🔍 <span class="ml-2">Rechercher</span>
			</button>

			<button
				onclick={reset}
				class="inline-flex items-center rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-200 focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 focus:outline-none"
			>
				🔄 <span class="ml-2">Réinitialiser</span>
			</button>
		</div>
	</div>
</div>
