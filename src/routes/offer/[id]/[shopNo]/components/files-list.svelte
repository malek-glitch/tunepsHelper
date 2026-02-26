<script>
	import FilePreviewer from '$lib/components/files/file-previewer.svelte';

	let props = $props();

	function getFileUrl(file) {
		//TODO: replace the file URL with the correct one
		let url;
		if (file.bidAttNodeRef) {
			url = `https://www.tuneps.tn/api/ged/document/downloadFile?noderef=${file.bidAttNodeRef}&fileName=${file.fileNm}`;
		} else {
			url = `https://www.tuneps.tn/api/ged/downloadEdoc?path=${file.fileLoc}&fileName=${file.fileNm}&displayName=${file.fileNm}`;
		}
		return url;
	}

	async function downloadFile(file) {
		try {
			let url = getFileUrl(file);

			const response = await fetch(url);
			if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

			const blob = await response.blob();
			const blobUrl = URL.createObjectURL(blob);

			const a = document.createElement('a');
			a.href = blobUrl;
			a.download = file.fileNm.replace(/[^\u0600-\u06FFa-z0-9. ]/gi, '_'); //name replace(/[^\p{Arabic}a-z0-9. ]/giu, '_');
			document.body.appendChild(a); // Required for Firefox
			a.click();
			document.body.removeChild(a);

			URL.revokeObjectURL(blobUrl);
		} catch (error) {
			alert('Download failed: ' + error.message);
		}
	}
</script>

<div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
    <h1 class="mb-4 rounded-lg bg-blue-500 p-2 text-lg font-semibold text-white">
        Documents de la consultation
    </h1>

    <div class="overflow-hidden rounded-lg border border-gray-200">
        <div class="w-full overflow-x-auto">
            <table class="min-w-full border-collapse">
                <thead class="bg-gray-50">
                <tr>
                    <th class="whitespace-nowrap px-3 py-2 text-left text-xs font-medium text-gray-500">
                        N°
                    </th>
                    <th class="px-3 py-2 text-left text-xs font-medium text-gray-500">Type</th>
                    <th class="px-3 py-2 text-left text-xs font-medium text-gray-500">
                        Nom de document
                    </th>
                    <th class="whitespace-nowrap px-3 py-2 text-center text-xs font-medium text-gray-500">
                        Télécharger
                    </th>
                    <th class="whitespace-nowrap px-3 py-2 text-left text-xs font-medium text-gray-500">
                        Aperçu
                    </th>
                </tr>
                </thead>

                <tbody class="divide-y divide-gray-200 bg-white">
                {#each props.items as item, index}
                    <tr
                      class="{index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-100 transition-colors"
                    >
                        <td class="whitespace-nowrap px-3 py-2 text-sm text-gray-900">{item.seqNo}</td>
                        <td class="px-3 py-2 text-sm text-gray-900">{item.cdNmFr}</td>
                        <td class="px-3 py-2 text-sm text-gray-900">{item.fileNm}</td>
                        <td class="px-3 py-2 text-center text-sm text-gray-900">
                            <button
                              onclick={() => downloadFile(item)}
                              aria-label="Télécharger"
                              class="w-full cursor-pointer text-blue-600 hover:text-blue-800"
                            >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  class="mx-auto h-5 w-5"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  stroke-width="2"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                >
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                    <polyline points="7 10 12 15 17 10" />
                                    <line x1="12" y1="3" x2="12" y2="15" />
                                </svg>
                            </button>
                        </td>
                        <td class="px-3 py-2 text-sm text-gray-900">
                            <FilePreviewer file={item} getFileUrl={getFileUrl}/>
                        </td>
                    </tr>
                {/each}
                </tbody>
            </table>
        </div>
    </div>
</div>
