<script>
    import { onMount } from 'svelte';
    let props = $props();

    onMount(() => {
        // console.log('Consultation Details from component:', offerDetails);
    
    });
</script>

<div class="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
  {#if !props.offerDetails}
    <div class="flex h-96 items-center justify-center rounded-lg border border-gray-200 bg-white">
      <p class="text-lg font-medium text-gray-500">Aucune offre trouvée</p>
    </div>
  {:else}
    <div class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <table class="min-w-full divide-y divide-gray-200 table-fixed">
        <tbody class="divide-y divide-gray-200">
        <!-- Key-Value Rows -->
        <tr class="hover:bg-blue-50 transition-colors">
          <td class="w-1/3 bg-gray-50 px-4 py-3 text-sm font-bold text-blue-600">
            N° offre
          </td>
          <td class="w-2/3 px-4 py-3 text-sm text-gray-900 truncate">
            {props.offerDetails.bidNo}
          </td>
        </tr>

        <tr class="hover:bg-gray-50 transition-colors">
          <td class="bg-gray-50 px-4 py-3 text-sm font-bold text-blue-600">
            Acheteur
          </td>
          <td class="px-4 py-3 text-sm text-gray-900">{props.offerDetails.bidInstNm}</td>
        </tr>

        <tr class="hover:bg-gray-50 transition-colors">
          <td class="bg-gray-50 px-4 py-3 text-sm font-bold text-blue-600">
            Date publication
          </td>
          <td class="px-4 py-3 text-sm text-gray-900">
            {props.offerDetails.publicDt?.substring(0, 16)}
          </td>
        </tr>

        <tr class="hover:bg-gray-50 transition-colors">
          <td class="bg-gray-50 px-4 py-3 text-sm font-bold text-blue-600">
            Date de fin
          </td>
          <td class="px-4 py-3 text-sm text-gray-900">
            {props.offerDetails.bdRecvEndDt?.substring(0, 16)}
          </td>
        </tr>

        <tr class="hover:bg-gray-50 transition-colors">
          <td class="bg-gray-50 px-4 py-3 text-sm font-bold text-blue-600">
            Objet (Ar)
          </td>
          <td class="px-4 py-3 text-sm text-gray-900">{props.offerDetails.bidNmAr}</td>
        </tr>

        <tr class="hover:bg-gray-50 transition-colors">
          <td class="bg-gray-50 px-4 py-3 text-sm font-bold text-blue-600">
            Objet (Fr)
          </td>
          <td class="px-4 py-3 text-sm text-gray-900">{props.offerDetails.bidNmFr}</td>
        </tr>
        </tbody>
      </table>
    </div>
  {/if}
</div>
