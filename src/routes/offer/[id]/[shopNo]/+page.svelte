<script>
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import ItemsList from './components/items-list.svelte';
	import FilesList from './components/files-list.svelte';
	import ReturnBack from '$lib/components/return-back.svelte';
	import SendItemsPopup from './components/send-items-popup.svelte';
	import OfferDetails from './components/offer-details.svelte';

	import { fetchOffer } from '$lib/tuneps-APIs/offer-api';
	import ResultTable from './components/result-table.svelte';

	const id = $page.url.pathname.split('/')[2];
	const bidNo = $page.url.pathname.split('/')[3];

	let offer = $state(null);

	let offerDetails = $derived(offer?.dataResponse?.payload);
	let offerItems = $derived(offer?.itemsResponse?.payload);
	let offerFiles = $derived(offer?.filesResponse?.payload);


	let loading = $state(true);
	let error = $state(null);
	let showPopup = $state(false);
	let showResult = $state(false); // show the result table

	// when the page loads it chekes if the offer is stored in the localStorage
	//  otherwise it fetch it
	onMount(() => {
		let storedOffer = window.localStorage.getItem('offer');

		if (storedOffer) {
			//check if there is a stored offer
			storedOffer = JSON.parse(storedOffer);
			console.log(storedOffer);
			if (storedOffer?.dataResponse?.payload?.bidNo === bidNo) {
				// check if the stored offer matches the current URL
				offer = storedOffer;
				loading = false;
				return;
			}
		}
		fetchOffer(id, bidNo)
			.then((data) => {
				console.log('Offer Details:', data);
				offer = data;
				if (offer)
					window.localStorage.setItem('offer', JSON.stringify(offer));
			})
			.catch((err) => {
				error = err;
			})
			.finally(() => {
				loading = false;
			});
	});
</script>


{#if showPopup}
	<SendItemsPopup items={offerItems} closePopup={() => (showPopup = false)} />
{/if}

<div class="container mx-auto px-4 py-4">
	<div class="mx-auto max-w-6xl">
		{#if offer}
			<div class="rounded-lg bg-white px-6 py-4 shadow-lg">
				<ReturnBack href="/offer/" />

				<OfferDetails {offerDetails} />
				<ItemsList items={offerItems} />
				<FilesList items={offerFiles} />

				{#if showResult}
					<ResultTable resultList={offer.resultResponse} articleList={offerItems}  />
				{/if}

				<div class="mt-4 mr-10 text-right">
					<button
						onclick={() => (showPopup = true)}
						class="cursor-pointer rounded-md bg-blue-500 px-8 py-2 text-white">Envoyer</button
					>
						<button
							onclick={() => (showResult = !showResult)}
							class="cursor-pointer rounded-md bg-blue-500 px-8 py-2 text-white">
							{showResult? 'cacher les résultats' : 'Afficher les résultats'}
						</button>
				</div>
			</div>



		{:else if error}
			<div class="rounded-lg border border-red-200 bg-red-50 p-4">
				<ReturnBack href={`/offer/`} label="offer" />
				<p class="text-red-600">Erreur: {error}</p>
			</div>
		{:else if loading}
			<div class="rounded-lg bg-white px-6 py-4 shadow-lg">
				<!-- Offer Details Skeleton -->
				<div class="mb-8 space-y-4">
					<div class="h-6 w-1/4 rounded bg-gray-200"></div>
					<div class="space-y-2">
						{#each { length: 5 } as _}
							<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
								<div class="h-4 max-w-[120px] rounded bg-gray-200"></div>
								<div class="h-4 max-w-[300px] rounded bg-gray-200"></div>
							</div>
						{/each}
					</div>
				</div>

				<!-- Items List Skeleton -->
				<div class="mb-8">
					<div class="mb-4 h-6 w-1/4 rounded bg-gray-200"></div>
					<div class="overflow-hidden rounded-lg border border-gray-200">
						<div class="bg-gray-50 p-3">
							<div class="grid grid-cols-5 gap-4">
								{#each { length: 5 } as _}
									<div class="h-4 rounded bg-gray-200"></div>
								{/each}
							</div>
						</div>
						<div class="divide-y divide-gray-200">
							{#each { length: 3 } as _}
								<div class="grid grid-cols-5 gap-4 p-3">
									{#each { length: 5 } as _}
										<div class="h-4 rounded bg-gray-200"></div>
									{/each}
								</div>
							{/each}
						</div>
					</div>
				</div>

				<!-- Files List Skeleton -->
				<div class="mb-8">
					<div class="mb-4 h-6 w-1/4 rounded bg-gray-200"></div>
					<div class="overflow-hidden rounded-lg border border-gray-200">
						<div class="bg-gray-50 p-3">
							<div class="grid grid-cols-3 gap-4">
								{#each { length: 3 } as _}
									<div class="h-4 rounded bg-gray-200"></div>
								{/each}
							</div>
						</div>
						<div class="divide-y divide-gray-200">
							{#each { length: 2 } as _}
								<div class="grid grid-cols-3 gap-4 p-3">
									{#each { length: 3 } as _}
										<div class="h-4 rounded bg-gray-200"></div>
									{/each}
								</div>
							{/each}
						</div>
					</div>
				</div>

				<!-- Send Button Skeleton -->
				<div class="mt-4 mr-10 text-right">
					<div class="ml-auto h-10 w-32 rounded-md bg-gray-200"></div>
				</div>
			</div>
		{:else}
			<div class="text-center">
				<ReturnBack href={`/offer/`} />
				<p class="text-red-600">Offer non trouvée</p>
			</div>
		{/if}
	</div>
</div>
