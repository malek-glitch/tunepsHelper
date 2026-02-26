<script>
  import PdfViewer  from '$lib/components/files/pdf-viewer.svelte';
  import { BaseDirectory } from '@tauri-apps/api/path';
  import { onMount } from 'svelte';

  let { file, getFileUrl} = $props();

  let showPreview = $state(false);
  let isLoading = $state(false);
  let loadFailed = $state(false);
  let iframeSrc = $state('');
  let fileUrl = $derived(getFileUrl(file));
  let fileNm = $derived(file.fileNm);


  // Check the file type by searching in the url for common file extensions
  function isMsOfficePreviewable(fileNm) {
    const regex = /\b(docx|xls|xlsx|doc)\b/i;
    return regex.test(fileNm);
  }

  function isPdf(fileNm) {
    return /\.pdf$/i.test(fileNm);
  }

  function isImage(fileNm) {
    if (!fileNm) return false;
    return /\.(jpeg|jpg|gif|png|svg|webp)$/i.test(fileNm);
  }

  function getIframeSrc() {
    if (isMsOfficePreviewable(fileUrl)) {
      let s = fileUrl.substring(14)
      return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(s)}`;
    }
    return null;
  }

  function handlePreview() {
    showPreview = true;
    isLoading = true;
    loadFailed = false;
    iframeSrc = getIframeSrc();
   

    // Timeout fallback if iframe never loads (e.g. Google returns 204 or error)
    setTimeout(() => {
      if (isLoading) {
        loadFailed = true;
        isLoading = false;
      }
    }, 100000); // 10 seconds
  }
  function closeModal() {
    showPreview = false;
  }

  async function downloadFile(file) {
    try {
      const url = getFileUrl(file);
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
/*  async function downloadFile(file) {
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
        alert('✅ Fichier enregistrer!');
      } else {
        alert('ℹ️ Erreur, reessaiez!');
      }
    } catch (err) {
      console.error('Download error details:', err); // Log the full error for better debugging
      alert('❌ Download failed: ' + err.message);
    }
  }*/
</script>

<button
  class="bg-blue-600 text-white p-2.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-150"
  aria-label="Preview file"
  onclick={handlePreview}
>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
  </svg>
</button>

{#if showPreview}
  <div
    class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
    onclick={(e) => {
      if (e.target === e.currentTarget) {
        closeModal();
      }
    }}
    onkeydown={(e)=> console.log(e) }
    role="dialog"
    tabindex="0"
    aria-modal="true"
    aria-labelledby="file-preview-title"
  >
    <div
      class="bg-white rounded-lg w-full max-w-4xl shadow-xl flex flex-col overflow-hidden max-h-[90vh]"
      role="log"
    >
      <div id="file-preview-title" class="flex justify-between items-center p-4 border-b border-gray-200">
        <h3 class="text-lg font-semibold text-gray-800">File Preview</h3>
        <div class="flex items-center space-x-2">
          <button
            onclick="{downloadFile(file)}"
            class="bg-green-600 text-white px-3 py-1.5 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1 transition-colors duration-150 text-sm flex items-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
              <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd" />
            </svg>
            <span>Download</span>
          </button>
          <button
            class="text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 rounded-full p-1 transition-colors duration-150"
            onclick={closeModal}
            aria-label="Close preview"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="22" height="22">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <div class="p-1 sm:p-2 md:p-3 flex-grow overflow-y-auto">
        {#if isImage(fileNm)}
          <img src={fileUrl} alt="File preview" class="w-full max-h-[calc(80vh-60px)] object-contain mx-auto rounded" />
        {:else if isPdf(fileNm)}
          <PdfViewer fileUrl={fileUrl} />
<!--          <PdfViewer fileUrl={`/api/proxy?url=${encodeURIComponent(fileUrl)}`} />-->
        {:else if iframeSrc}
          {#if loadFailed}
            <div class="flex flex-col items-center justify-center text-center text-red-600 bg-red-50 p-6 rounded-md h-64">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-10 h-10 mb-3">
                <path fill-rule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd" />
              </svg>
              <p class="font-semibold">Failed to load file preview.</p>
              <p class="text-sm">The file might be private, moved, or not supported for direct preview.</p>
            </div>
          {:else}

   <!--             <div class="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 rounded-md">
                  {#if loadLate && !isLoading} <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-10 h-10 mb-3 text-yellow-500">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                    <p class="text-yellow-600 font-semibold">Loading is taking a while...</p>
                    <p class="text-sm text-gray-600">Please be patient.</p>
                  {:else if isLoading}
                    <svg class="animate-spin h-10 w-10 text-blue-600 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p class="text-lg text-gray-700 animate-pulse">Loading preview...</p>
                  {/if}
                </div>-->
            <div class="relative w-full h-[calc(80vh-60px)] min-h-[300px]">
              <iframe
                title="File Preview"
                src={iframeSrc}
                onload={() => { isLoading = false;}}
                onerror={() => { loadFailed = true; isLoading = false; }}
                class="w-full h-full border border-gray-300 rounded-md"
              ></iframe>
            </div>
          {/if}
        {:else}
          <div class="flex flex-col items-center justify-center text-center text-gray-600 bg-gray-50 p-6 rounded-md h-64">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-10 h-10 mb-3 text-gray-400">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clip-rule="evenodd" />
            </svg>
            <p class="font-semibold">Preview not available.</p>
            <p class="text-sm">on ne peut pas visualiser ce type de fichier.</p>
          </div>
        {/if}
      </div>
    </div>
  </div>
{/if}
