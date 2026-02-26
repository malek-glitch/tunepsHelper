<script>
    let {response} = $props();
  
    console.log("response", response);
    
    // Utility: format date into readable format
    function formatDate(dateStr) {
      if (!dateStr) return "";
      const date = new Date(dateStr);
      return date.toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    }
  </script>

    

<div class="p-5 text-gray-600 font-semibold">Nombre de consultation total #{response?.payload?.total}</div>
  <div class="w-full text-sm">
    <!-- Desktop Header -->
    <div class="hidden md:grid md:grid-cols-[120px_2fr_2fr_160px_160px] bg-blue-100 rounded-lg text-xs font-bold text-gray-600 px-3 py-2">
      <div>N° Consultation</div>
      <div>Acheteur</div>
      <div>Nom consultation</div>
      <div>Date d'envoi</div>
      <div>Date de fin</div>
    </div>
  
    <!-- Rows -->
    {#each response?.payload?.data || [] as consultation, index}
      <div
        class="block md:grid md:grid-cols-[120px_2fr_2fr_160px_160px] gap-3 px-3 py-3 border-b border-gray-200 transition-colors duration-200 hover:bg-gray-100 cursor-pointer {index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}"
      >
        <!-- Mobile View -->
        <div class="md:hidden">
          <div class="text-gray-600 font-semibold">N° Consultation</div>
          <div>{consultation.shopNo}</div>
        </div>
        <div class="md:hidden mt-2">
          <div class="text-gray-600 font-semibold">Acheteur</div>
          <div>{consultation.instNm}</div>
        </div>
        <div class="md:hidden mt-2">
          <div class="text-gray-600 font-semibold">Nom consultation</div>
          <div>{consultation.shopNmAr || consultation.shopNmFr || consultation.shopNmEn}</div>
        </div>
        <div class="md:hidden mt-2">
          <div class="text-gray-600 font-semibold">Date d'envoi</div>
          <div>{formatDate(consultation.sendDt)}</div>
        </div>
        <div class="md:hidden mt-2">
          <div class="text-gray-600 font-semibold">Date de fin	</div>
          <div>{formatDate(consultation.spRecvEndDt)}</div>
        </div>
  
        <!-- Desktop View -->
        <div class="hidden md:block whitespace-nowrap">{consultation.shopNo}</div>
        <div class="hidden md:block">{consultation.instNm}</div>
        <div class="hidden md:block truncate">{consultation.shopNmAr || consultation.shopNmFr || consultation.shopNmEn}</div>
        <div class="hidden md:block whitespace-nowrap">{formatDate(consultation.sendDt)}</div>
        <div class="hidden md:block whitespace-nowrap">{formatDate(consultation.spRecvEndDt)}</div>
      </div>
    {/each}
  </div>
  