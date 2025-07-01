<script>

	import { fetchOffers } from '$lib/tuneps-APIs/offer-api';
	import ConsultationsTable from './components/offers-table.svelte';
	import SearchForm from './components/search-form.svelte';
	import { onMount } from 'svelte';

	let offers = $state(undefined);

	// Client-side only code
	onMount(async () => {
		// Access window object safely after mount
		const storedOffers = window.localStorage.getItem('offers');
		
		if (storedOffers) {
			offers = JSON.parse(storedOffers);
		} else {
			try {
				offers = await fetchOffers();
				store(offers)
			} catch (err) {
				offers = undefined;
				console.error('Fetching offer error:', err);
			}
		}
	});

	function handleSearchResults(results) {
		offers = results;
		if (offers && offers.length > 0)
			store(offers)
	}

	function store(offers){ // in localstorage
		window.localStorage.setItem('offers', JSON.stringify(offers));
	}

</script>

<SearchForm onSearchResults={handleSearchResults} />

<div class="container mx-auto px-4 py-8">
	<ConsultationsTable props={offers} />
</div>


