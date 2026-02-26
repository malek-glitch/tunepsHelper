<script>
	import ConsultationsTable from "../components/consultations-table.svelte";


    let storedFavoriteConsultations = JSON.parse(window.localStorage.getItem('favoriteConsultations'))

</script>

<ConsultationsTable props={storedFavoriteConsultations}></ConsultationsTable>