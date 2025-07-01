<script>
	import FilePreviewer from '$lib/components/files/file-previewer.svelte';
	import { BaseDirectory } from '@tauri-apps/api/path';

	let props = $props();

	function getFileUrl(file) {
		let url;
		if (file.nodeRef) {
			url = `https://www.tuneps.tn/api/ged/document/downloadFile?noderef=${file.nodeRef}&fileName=${file.fileNm}`;
		} else {
			url = `https://www.tuneps.tn/api/ged/downloadEdoc?path=${file.fileLoc}&fileName=${file.fileNm}`;
		}
		return url;
	}

	async function downloadFile(file) {
		try {
			const url = getFileUrl(file);
			const response = await fetch(url);
			if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

			const blob = await response.blob();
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
				alert('✅ File saved using plugin-fs!');
			} else {
				alert('ℹ️ Save operation cancelled.');
			}
		} catch (err) {
			console.error('Download error details:', err); // Log the full error for better debugging
			alert('❌ Download failed: ' + err.message);
		}
	}
</script>

<div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
	<h1 class="mb mb-4 rounded-lg bg-blue-500 p-2 text-lg font-semibold text-white">
		Documents de la consultation
	</h1>
	<div class="overflow-hidden rounded-lg border border-gray-200">
		<div class="overflow-x-auto">
			<table class="w-full border-collapse">
				<thead class="bg-gray-50">
					<tr>
						<th class="px-3 py-2 text-left text-xs font-medium whitespace-nowrap text-gray-500"
							>N°</th
						>
						<th class="px-3 py-2 text-left text-xs font-medium text-gray-500">Type</th>
						<th class="px-3 py-2 text-left text-xs font-medium text-gray-500">Nom de document</th>
						<th class="px-3 py-2 text-center text-xs font-medium whitespace-nowrap text-gray-500"
							>Telecharger</th
						>
						<th class="px-3 py-2 text-start text-xs font-medium whitespace-nowrap text-gray-500"
							>preview</th
						>
					</tr>
				</thead>
				<tbody class="divide-y divide-gray-200 bg-white">
					{#each props.items as item, index}
						<tr class="{index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-100">
							<td class="px-3 py-2 text-sm whitespace-nowrap text-gray-900">{item.seqNo}</td>
							<td class="px-3 py-2 text-sm text-gray-900">{item.cdNmFr}</td>
							<td class="px-3 py-2 text-sm text-gray-900">{item.fileNm}</td>
							<td class="px-3 py-2 text-sm text-gray-900">
								<button
									onclick={() => downloadFile(item)}
									class="relative w-full p-2 rounded-full cursor-pointer hover:bg-gray-200 active:scale-95 transition duration-200"
								>
									<span class="absolute inset-0 rounded-full  opacity-50 active:animate-ping"></span>
									<span class="relative z-10">🗂️</span>
								</button>
							</td>

							<td class="px-3 py-2 text-sm text-gray-900"
								><FilePreviewer fileUrl={getFileUrl(item)} /></td
							>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>
