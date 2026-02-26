<script>
	import { onMount } from 'svelte';
	import * as pdfjsLib from 'pdfjs-dist';
	import 'pdfjs-dist/build/pdf.worker.min.mjs?worker';
	import CanvasPage from './canvas-page.svelte';
	import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?worker';

	let { fileUrl } = $props();
	let pages = $state([]);
	let isLoading = $state(true);

	onMount(async () => {
		let canvasEl = document.getElementById('canvas');
		// Set worker source explicitly (not needed if using `build/pdf.worker.min.mjs`)
		pdfjsLib.GlobalWorkerOptions.workerPort = new pdfjsWorker();
		try {
			const loadingTask = pdfjsLib.getDocument(fileUrl);
			const pdf = await loadingTask.promise;

			for (let i = 0; i < pdf._pdfInfo.numPages; i++) {
				let page = await pdf.getPage(i + 1);
				pages.push(page);
				isLoading = false;
			}

			const viewport = page.getViewport({ scale: 1.5 });
			const canvas = canvasEl;
			const context = canvas.getContext('2d');

			canvas.height = viewport.height;
			canvas.width = viewport.width;

			const renderContext = {
				canvasContext: context,
				viewport: viewport
			};

			await page.render(renderContext).promise;
		} catch (error) {
			console.error('PDF load error:', error);
		}
	});


	//
	// let { fileUrl } = $props();
	// let pages = $state([]);
	// let isLoading = $state(true);
	//
	// onMount(async () => {
	// 		// Use local worker
	// 		pdfjsLib.GlobalWorkerOptions.workerPort = new pdfjsWorker();
	//
	// 		const loadingTask = pdfjsLib.getDocument(fileUrl);
	// 		const pdf = await loadingTask.promise;
	//
	// 		for (let i = 0; i < pdf.numPages; i++) {
	// 			const page = await pdf.getPage(i + 1);
	// 			pages.push(page);
	// 			isLoading = false;
	// 		}
	// });

</script>

{#if isLoading}
	<div class="relative h-[calc(80vh-60px)] min-h-[300px] w-full">
		<div class="absolute inset-0 flex flex-col items-center justify-center rounded-md bg-gray-50">
			<svg
				class="mb-3 h-10 w-10 animate-spin text-blue-600"
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
			>
				<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"
				></circle>
				<path
					class="opacity-75"
					fill="currentColor"
					d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
				></path>
			</svg>
			<p class="animate-pulse text-lg text-gray-700">Loading preview...</p>
		</div>
	</div>
{/if}
{#each pages as page}
	<CanvasPage {page} />
{/each}
