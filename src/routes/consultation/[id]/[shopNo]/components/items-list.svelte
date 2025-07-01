
<script>
    import { onMount } from 'svelte';

    let props = $props();

    onMount(() => {
        console.log('items list');
        console.log(props.items);
    });
</script>

<div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
    <h1 class="mb-4 text-lg font-semibold text-white bg-blue-500 rounded-lg p-2 mb">Informations par lot ou article</h1>
    <div class="overflow-hidden rounded-lg border border-gray-200">
        <div class="overflow-x-auto">
            <table class="w-full border-collapse">
                <thead class="bg-gray-50">
                    <tr>
                        <th class="whitespace-nowrap px-3 py-2 text-left text-xs font-medium text-gray-500">N°</th>
                        <th class="px-3 py-2 text-left text-xs font-medium text-gray-500">Article</th>
                        <th class="px-3 py-2 text-left text-xs font-medium text-gray-500">Type</th>
                        <th class="px-3 py-2 text-left text-xs font-medium text-gray-500">Cautionnement</th>
                        <th class="whitespace-nowrap px-3 py-2 text-left text-xs font-medium text-gray-500">Budget</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-200 bg-white">
                    {#each props.items as item, index}
                        <tr class="{index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-100">
                            <td class="whitespace-nowrap px-3 py-2 text-sm text-gray-900">{item.shopCls}</td>
                            <td class="px-3 py-2 text-sm text-gray-900">{item.shopClsNm}</td>
                            <td class="px-3 py-2 text-sm text-gray-900">Lot</td>
                            <td class="px-3 py-2 text-sm text-gray-900">{item.guaranteeAmount}</td> <!-- Assuming cautionnement data -->
                            <td class="whitespace-nowrap px-3 py-2 text-sm font-medium text-gray-900">
                                {item.budgetAmt} TND
                            </td>
                        </tr>
                    {/each}
                </tbody>
            </table>
        </div>
    </div>
</div>