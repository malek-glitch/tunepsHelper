<script>
    import { page } from '$app/stores';
    import { goto } from '$app/navigation';

    let props = $props();
    
    const id = $page.url.pathname.split('/')[2];
	const shopNo = $page.url.pathname.split('/')[3];
    let selectedItems = $state([]);

    let consultationItems = $derived(props.items);

    let handleConfirm = () => {
        console.log('Selected items to send:', selectedItems);
        window.localStorage.setItem('itemsToSend', JSON.stringify(selectedItems));
        goto(`/consultation/${id}/${shopNo}/send`);
        props.closePopup();
    };

    let isFilled = $derived(selectedItems.length > 0);

</script>



<!-- svelte-ignore a11y_click_events_have_key_events -->
<section class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" role="group" aria-modal="true" aria-labelledby="send-items-popup-title" onclick={() => props.closePopup()}>
    <div class="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onclick={() => event.stopPropagation()}>
        <div class="p-6">
            <h3 class="text-xl font-semibold mb-4">Sélectionner les articles à envoyer</h3>
            
            {#if consultationItems && consultationItems.length > 0}
                <div class="space-y-2">
                    {#each consultationItems as item (item.shopCls)}
                        <label class="flex items-center p-3 hover:bg-gray-50 rounded cursor-pointer">
                            <input 
                                type="checkbox" 
                                class="h-4 w-4 text-blue-600 rounded border-gray-300"
                                value={item} 
                                bind:group={selectedItems}
                            />
                            <span class="ml-2">{item.shopClsNm}</span>
                        </label>
                    {/each}
                </div>
            {:else}
                <p class="text-gray-500">Aucun élément disponible</p>
            {/if}

            <div class="mt-6 flex justify-end gap-2" >
                <button
                    class="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded hover:cursor-pointer hover:text-red-400"
                    onclick={() => props.closePopup()}
                >
                    Annuler
                </button>
                <button
                    class="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400"
                    onclick={() => handleConfirm(selectedItems)}
                    disabled={!isFilled}
                >
                    Confirmer
                </button>
            </div>
        </div>
    </div>
</section>