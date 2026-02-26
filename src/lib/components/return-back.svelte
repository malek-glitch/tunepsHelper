<script>

    let { href, label } = $props();

    if (!href) {
        href = '/';
    }

</script>

<div class="container mx-auto px-4 py-2" aria-label="Retour" title="click Esc">
	<a  href={href} class="text-blue-600 hover:text-blue-700">← Retour {label}</a>
</div>

<svelte:window on:keydown={(e) => {
		if (e.key === 'Escape') {
				window.history.back();
		}
}} />
