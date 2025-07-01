<script>
	import { onMount } from 'svelte';
	export let page;

	let canvas;

	onMount(() => {
		const viewport = page.getViewport({ scale: 1.5 });
		const context = canvas.getContext('2d');
		canvas.width = viewport.width;
		canvas.height = viewport.height;

		page.render({ canvasContext: context, viewport });
	});
</script>

<canvas bind:this={canvas} class="mb-4 border shadow" />
