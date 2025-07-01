<script>
    import { onMount } from 'svelte';
    let props = $props();

    onMount(() => {
        // console.log('Consultation Details from component:', consultationDetails);
    
    });
</script>


<div class="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
    {#if !props.consultationDetails}
      <div class="flex h-96 items-center justify-center rounded-lg border border-gray-200 bg-white">
        <p class="text-lg font-medium text-gray-500">Aucune consultation trouvée</p>
      </div>
    {:else}
      <div class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <table class="min-w-full divide-y divide-gray-200">
          <tbody class="divide-y divide-gray-200">
            <!-- Key-Value Rows -->
            <tr class="hover:bg-blue-50">
              <td class="whitespace-nowrap bg-gray-50 px-4 py-3 text-sm text-blue-600 font-bold">
                N° consultation
              </td>
              <td class="w-full px-4 py-3 text-sm text-gray-900">
                {props.consultationDetails.shopNo}
              </td>
            </tr>
            
            <tr class="hover:bg-gray-50">
              <td class="bg-gray-50 px-4 py-3 text-sm  text-blue-600 font-bold">
                Acheteur
              </td>
              <td class="px-4 py-3 text-sm text-gray-900">
                {props.consultationDetails.instNm}
              </td>
            </tr>
  
            <tr class="hover:bg-gray-50">
              <td class="bg-gray-50 px-4 py-3 text-sm text-blue-600 font-bold">
                Date publication
              </td>
              <td class="px-4 py-3 text-sm text-gray-900">
                {props.consultationDetails.spRecvStartDt.substring(0, 16)}
              </td>
            </tr>
  
            <tr class="hover:bg-gray-50">
              <td class="bg-gray-50 px-4 py-3 text-sm text-blue-600 font-bold">
                Date de fin
              </td>
              <td class="px-4 py-3 text-sm text-gray-900">
                {props.consultationDetails.spRecvEndDt.substring(0, 16)}
              </td>
            </tr>
  
                <tr class="hover:bg-gray-50">
                <td class="bg-gray-50 px-4 py-3 text-sm text-blue-600 font-bold">
                Objet (Ar)
              </td>
              <td class="px-4 py-3 text-sm text-gray-900">
                {props.consultationDetails.shopNmAr}
              </td>
            </tr>
  
            <tr class="hover:bg-gray-50">
              <td class="bg-gray-50 px-4 py-3 text-sm text-blue-600 font-bold">
                Objet (Fr)
              </td>
              <td class="px-4 py-3 text-sm text-gray-900">
                {props.consultationDetails.shopNmFr}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    {/if}
  </div>