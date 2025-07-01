<script>

    let { href, label } = $props();

    if (!href) {
        href = '/';
    }

</script>

<nav class="container mx-auto px-4 py-2">
	<a href={href} class="text-blue-600 hover:text-blue-700">← Retour {label}</a>
</nav>
