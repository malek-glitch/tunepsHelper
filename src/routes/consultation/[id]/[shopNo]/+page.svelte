<script>
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import ItemsList from './components/items-list.svelte';
	import FilesList from './components/files-list.svelte';
	import ReturnBack from '$lib/components/return-back.svelte';
	import ConsultationDetails from './components/consultation-details.svelte';

	import { fetchConsultation } from '$lib/tuneps-APIs/consultation-api';
	import ResultTable from './components/result-table.svelte';

	const id = $page.url.pathname.split('/')[2];
	const shopNo = $page.url.pathname.split('/')[3];

	let consultation = $state(null);

	let consultationDetails = $derived(consultation?.dataResponse?.payload);
	let consultationItems = $derived(consultation?.itemsResponse?.payload);
	let consultationFiles = $derived(consultation?.filesResponse?.payload);

	let loading = $state(true);
	let error = $state(null);
	let showResult = $state(false); // show the result table
	// let showPopup = $state(false);
	// let itemsToSend = $state([]); // items selected on the SendItemsPopup to be sent

	// when the page loads it chekes if the consultation is stored in the localStorage
	//  otherwise it fetch it
	onMount(() => {
		let storedConsultation = window.localStorage.getItem('consultation');

		if (storedConsultation) {
			//check if there is a stored consultation
			storedConsultation = JSON.parse(storedConsultation);
			if (storedConsultation.dataResponse?.payload.shopNo === shopNo) {
				// check if the stored consultation matches the current URL
				consultation = storedConsultation;
				loading = false;
				return;
			}
		}
		fetchConsultation(id, shopNo)
			.then((data) => {
				console.log('Consultation Details:', data);
				consultation = data;
				if (consultation)
					window.localStorage.setItem('consultation', JSON.stringify(consultation));
			})
			.catch((err) => {
				error = err;
			})
			.finally(() => {
				loading = false;
			});
	});
</script>


<div class="container mx-auto px-4 py-4">
	<div class="mx-auto max-w-6xl">
		{#if consultation}
			<div class="rounded-lg bg-white px-6 py-4 shadow-lg">
				<ReturnBack href="/consultation/" />

				<ConsultationDetails {consultationDetails} />
				<ItemsList items={consultationItems} />
				<FilesList items={consultationFiles} />

				{#if showResult}
					<ResultTable resultList={consultation.resultResponse} articleList={consultationItems}  />
				{/if}

				<div class="mt-4 mr-10 text-right">
<!--					<button-->
<!--						onclick={() => (showPopup = true)}-->
<!--						class="cursor-pointer rounded-md bg-blue-500 px-8 py-2 text-white">Envoyer</button-->
<!--					>-->
						<button
							onclick={() => (showResult = !showResult)}
							class="cursor-pointer rounded-md bg-blue-500 px-8 py-2 text-white">
							{showResult? 'cacher les résultats' : 'Afficher les résultats'}
						</button>
				</div>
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
