<script>
	import FilePreviewer from '$lib/components/files/file-previewer.svelte';
	import { onMount } from 'svelte';
	import { BaseDirectory } from '@tauri-apps/api/path';

	let props = $props();
	

	onMount(() => {
	
	});

	function getFileUrl(file) {

		let proxyUrl;
		// Use proxy endpoint instead of direct Tuneps URLs
		if (file.nodeRef) {
			// Type 1: downloadFile endpoint
			proxyUrl = `/proxy/tuneps/file?noderef=${encodeURIComponent(file.nodeRef)}&fileName=${encodeURIComponent(file.fileNm)}}`;
		} else if (file.fileLoc) {
			// Type 2: downloadEdoc endpoint
			proxyUrl = `/proxy/tuneps/file?path=${encodeURIComponent(file.fileLoc)}&fileName=${encodeURIComponent(file.fileNm)}}`;
		} else {
			console.error('File missing required properties (nodeRef or fileLoc)');
			return '';
		}
		return proxyUrl;
	}

	async function downloadFile(file) {
		try {
			const url = getFileUrl(file);
			if (!url) {
				throw new Error('Failed to generate file URL');
			}

			const response = await fetch(url);
			if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

			const blob = await response.blob();
			const blobUrl = URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = blobUrl;
			a.download = file.fileNm.replace(/[^\u0600-\u06FFa-z0-9. _-]/gi, '_'); // Use a meaningful filename
			document.body.appendChild(a); // Required for Firefox
			a.click();
			document.body.removeChild(a);

			URL.revokeObjectURL(blobUrl);

		/*
			console.log('Blob:', blob);
			const cleanFileName = file.fileNm.replace(/[^\u0600-\u06FFa-z0-9. _-]/gi, '_');

			const dialog = await import('@tauri-apps/plugin-dialog');
			const fs = await import('@tauri-apps/plugin-fs');

			const arrayBuffer = await blob.arrayBuffer();
			console.log('ArrayBuffer:', arrayBuffer);
			const fileBytes = new Uint8Array(arrayBuffer);
			console.log('File bytes:', fileBytes);

			const filePath = await dialog.save({
				defaultPath: cleanFileName
			});
			console.log('File path:', filePath);
			if (filePath) {
				await fs.writeFile(filePath, fileBytes, {
					baseDir: BaseDirectory.AppConfig
				});
				alert('✅ Fichier enregistrer!');
			} else {
				alert('ℹ️ Erreur, reessaiez!');
			}*/
		} catch (err) {
			console.error('Download error details:', err); // Log the full error for better debugging
			alert('❌ Download failed: ' + err.message);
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
					<th class="px-3 py-2 text-left text-xs font-medium text-gray-500">Nom de document</th>
					<th class="whitespace-nowrap px-3 py-2 text-center text-xs font-medium text-gray-500">
						Télécharger
					</th>
					<th class="whitespace-nowrap px-3 py-2 text-left text-xs font-medium text-gray-500">
						Aperçu
					</th>
				</tr>
				</thead>

				<tbody class="divide-y divide-gray-200 bg-white">
				{#each props.items as file, index}
					<tr class="{index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-100 transition">
						<td class="whitespace-nowrap px-3 py-2 text-sm text-gray-900">{file.seqNo}</td>
						<td class="px-3 py-2 text-sm text-gray-900">{file.cdNmFr}</td>
						<td class="px-3 py-2 text-sm text-gray-900 text-wrap truncate">{file.fileNm}</td>

						<!-- Download button with ripple and scaling on click -->
						<td class="px-3 py-2 text-sm text-center text-gray-900">
							<button
								onclick={() => downloadFile(file)}
								class="w-full cursor-pointer text-blue-600 hover:text-blue-800"
								aria-label="Télécharger le document"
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
							<FilePreviewer file={file} getFileUrl={getFileUrl}  />
						</td>
					</tr>
				{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>
