<script>

	import { fetchConsultations } from '$lib/tuneps-APIs/consultation-api';
	import ConsultationsTable from './components/consultations-table.svelte';
	import SearchForm from './components/search-form.svelte';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	let consultations = $state(undefined);

	// Client-side only code
	onMount(async () => {
		// Access window object safely after mount
		const storedConsultations = window.localStorage.getItem('consultations');

		if (storedConsultations) {
			consultations = JSON.parse(storedConsultations);
		} else {
			try {
				consultations = await fetchConsultations();
				store(consultations)
			} catch (err) {
				consultations = undefined;
				console.error('Fetch error:', err);
			}
		}
	});

	function handleSearchResults(results) {
		consultations = results;
		if (consultations && consultations.length > 0)
			store(consultations)
		goto('/consultation', {
			replaceState: true,
			// scroll to top after search
			scroll: { top: 0, left: 0 }
		});
	}

	function store(consultations){
		window.localStorage.setItem('consultations', JSON.stringify(consultations));
	}

</script>

<h1> IMED </h1>
<SearchForm onSearchResults={handleSearchResults} />

<div class="container mx-auto px-4 py-8">
	<ConsultationsTable id="result-table" props={consultations} />
</div>


