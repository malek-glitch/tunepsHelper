<script>
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import ItemsList from './components/items-list.svelte';
	import FilesList from './components/files-list.svelte';
	import ReturnBack from '$lib/components/return-back.svelte';
	import ConsultationDetails from './components/consultation-details.svelte';

	import { fetchConsultation } from '$lib/tuneps-APIs/consultation-api';
	import ResultTable from './components/result-table.svelte';
	import SupplierList from './components/supplierList.svelte';

	const id = $page.url.pathname.split('/')[2];
	const shopNo = $page.url.pathname.split('/')[3];

	let consultation = $state(null);

	let consultationDetails = $derived(consultation?.dataResponse?.payload);
	let consultationItems = $derived(consultation?.itemsResponse?.payload);
	let consultationFiles = $derived(consultation?.filesResponse?.payload);

	let loading = $state(true);
	let error = $state(null);
	let showResult = $state(false); // show the result table
	let showSupplierList = $state(false)
	let isItFavorite = $state(false);
	

	// when the page loads it chekes if the consultation is stored in the localStorage
	//  otherwise it fetch it
	onMount(async () => {
    try {
      const stored = window.localStorage.getItem('consultation');

      if (stored) {
        const parsed = JSON.parse(stored);

        // check if stored consultation matches current shopNo
        if (parsed?.consultationInfo?.shopNo === shopNo) {
          consultation = parsed;
          loading = false;
          return;
        }
      }

      const response = await fetch(`/proxy/tuneps/consultation/${id}/${shopNo}`);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      consultation = result;

      window.localStorage.setItem(
        'consultation',
        JSON.stringify(result)
      );

    } catch (err) {
      console.error(err);
      error = err;
    } finally {
      loading = false;
    }
  });

	function addToFavorite(shopNo) {
		let storedConsultations = JSON.parse(window.localStorage.getItem('consultations'));
		let storedFavoriteConsultations = window.localStorage.getItem('favoriteConsultations');
		storedFavoriteConsultations = !storedFavoriteConsultations ? [] : JSON.parse(storedFavoriteConsultations);
		// console.log(storedFavoriteConsultations);
		
		for (let i = 0; i < storedConsultations.length; i++){
			let cons = storedConsultations[i];
			if (cons.shopNo == shopNo){
				storedFavoriteConsultations.push(cons);
				break;
			}
		}
		window.localStorage.setItem('favoriteConsultations', JSON.stringify(storedFavoriteConsultations));		
	}

	function isFavoiriteContains(shopNo) {
		let storedFavoriteConsultations = JSON.parse(window.localStorage.getItem('favoriteConsultations'));
		console.log(storedFavoriteConsultations);
		for (let i = 0; i < storedFavoriteConsultations.length; i++){
			let item = storedFavoriteConsultations[i];
		
			if (item.shopNo === shopNo)
				return true;
		}
		
		return false;
	}
</script>


<div class="container mx-auto px-4 py-4">
	<div class="mx-auto max-w-6xl">
		{#if consultation}
			<div class="rounded-lg bg-white px-6 py-4 shadow-lg">
				<div class="flex flex-row ">
					<ReturnBack  href="/consultation/" />
					{#if  !isItFavorite}
					<button onclick={() => addToFavorite(shopNo)} disabled={isItFavorite} type="button" class="w-full  max-w-40 text-green-700 hover:text-white border border-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-green-500 dark:text-green-500 dark:hover:text-white dark:hover:bg-green-600 dark:focus:ring-green-800">Add to Favorite</button>
					{/if}
				</div>

				<ConsultationDetails {consultationDetails} />
				<ItemsList items={consultationItems} />
				<FilesList items={consultationFiles} />

				
				<div class="mt-4 mr-10 text-right">

						<button
							onclick={() => (showResult = !showResult)}
							class="cursor-pointer rounded-md bg-blue-500 px-8 py-2 text-white">
							{showResult? 'cacher les résultats' : 'Afficher les résultats'}
						</button>

						<!-- <button
							onclick={() => (showSupplierList = !showSupplierList)}
							class="cursor-pointer rounded-md bg-blue-500 px-8 py-2 text-white">
							{showSupplierList? 'Cachet list fornisseur' : 'Afficher list Fournissuer'}
						</button> -->
				</div>

				{#if showResult}
					<ResultTable resultList={consultation.resultsResponse} articleList={consultationItems}  />
				{/if}

				<!-- {#if showSupplierList}
					<SupplierList {shopNo} />
				{/if} -->

			</div>

		{:else if error}
			<div class="rounded-lg border border-red-200 bg-red-50 p-4">
				<ReturnBack href={`/consultation/`} label="consultation" />
				<p class="text-red-600">Erreur: {error}</p>
			</div>
		{:else if loading}
			<div class="rounded-lg bg-white px-6 py-4 shadow-lg">
				<!-- Consultation Details Skeleton -->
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
				<ReturnBack href="/consultation/" />
				<p class="text-red-600">Consultation non trouvée</p>
			</div>
		{/if}
	</div>
</div>
