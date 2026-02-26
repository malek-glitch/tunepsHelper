<script>
	import Header from '$lib/components/header.svelte';
	import '../app.css';
	import { onMount } from 'svelte';


	let daysLeft = $state(30);
	let trialExpired = $derived(daysLeft === 0);

	onMount(async () => {
		// daysLeft = await invoke('trial_days_remaining');

		if (daysLeft === 0) {
			console.warn("⛔ Your 30-day trial has expired.");
		} else {
			console.log(`✅ ${daysLeft} days remaining in your trial`);
		}
	});
</script>

{#if trialExpired}
	<slot name="expired" />
	<div class="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-white to-blue-50 dark:from-blue-950 dark:to-blue-900 text-gray-900 dark:text-white">
		<div class="w-24 h-24 mb-6">
			<svg class="w-full h-full text-red-500 dark:text-red-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" d="M12 11c1.657 0 3-1.343 3-3V5a3 3 0 00-6 0v3c0 1.657 1.343 3 3 3zm0 0v4m-5 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H7a2 2 0 00-2 2v6a2 2 0 002 2z"/>
			</svg>
		</div>
		<h1 class="text-4xl font-bold text-red-600 dark:text-red-400">⛔ Essai expiré</h1>
		<p class="text-lg text-gray-700 dark:text-gray-300">Votre période d'essai gratuite de 30 jours est terminée.</p>
		<p class="text-gray-600 dark:text-gray-400">Merci d’avoir essayé <strong>Tuneps Helper</strong>. Pour continuer, choisissez un plan adapté à vos besoins.</p>
	</div>
{:else}
	<Header />
	<slot />
{/if}
