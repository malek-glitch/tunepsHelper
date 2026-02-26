<script>
	import { onMount } from 'svelte';
	import { invoke } from '@tauri-apps/api/core';
	import { goto } from '$app/navigation';

	let daysLeft = $state(0);
	let expiredSince = $derived(() => (daysLeft < 0 ? Math.abs(daysLeft) : 0));

	onMount(async () => {
		daysLeft = await invoke('trial_days_remaining');

		if (daysLeft > 0) {
			goto('/'); // redirect if not expired
		}
	});
</script>

<div class="min-h-screen bg-gradient-to-b from-white to-blue-50 dark:from-blue-950 dark:to-blue-900 flex flex-col items-center justify-center px-6 py-12 text-gray-900 dark:text-white">
	<!-- Illustration -->
	<div class="w-24 h-24 mb-6">
		<!-- Lock Icon -->
		<svg class="w-full h-full text-red-500 dark:text-red-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
			<path stroke-linecap="round" stroke-linejoin="round" d="M12 11c1.657 0 3-1.343 3-3V5a3 3 0 00-6 0v3c0 1.657 1.343 3 3 3zm0 0v4m-5 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H7a2 2 0 00-2 2v6a2 2 0 002 2z"/>
		</svg>
	</div>

	<!-- Title & message -->
	<div class="text-center max-w-xl space-y-3 mb-10">
		<h1 class="text-4xl font-bold text-red-600 dark:text-red-400">⛔ Essai expiré</h1>
		<p class="text-lg text-gray-700 dark:text-gray-300">
			Votre période d'essai gratuite de 30 jours est terminée.
		</p>
		<p class="text-gray-600 dark:text-gray-400">Merci d’avoir essayé <strong>Tuneps Helper</strong>. Pour continuer, choisissez un plan adapté à vos besoins.</p>
	</div>

	<!-- Pricing Plans -->
	<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full max-w-5xl">
		<!-- Essai (disabled) -->
		<div class="bg-gray-200 dark:bg-gray-800 p-6 rounded-xl text-center shadow relative opacity-50 cursor-not-allowed">
			<h3 class="text-xl font-bold mb-2">Essai</h3>
			<p class="text-sm mb-4 text-gray-500 dark:text-gray-400">30 jours gratuits</p>
			<div class="text-2xl font-semibold text-gray-700 dark:text-gray-300">0 TND</div>
			<div class="mt-4 text-xs text-gray-500 italic">Période expirée</div>
		</div>

		<!-- Basic -->
		<div class="bg-white dark:bg-blue-800 p-6 rounded-xl text-center shadow hover:shadow-lg transition">
			<h3 class="text-xl font-bold mb-2">Basic</h3>
			<p class="text-sm mb-4 text-gray-600 dark:text-gray-300">1 mois d’accès complet</p>
			<div class="text-2xl font-semibold text-blue-600 dark:text-blue-300">19 TND</div>
			<a href="/contact" class="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white dark:text-white font-medium py-2 px-4 rounded shadow">
				S'abonner
			</a>
		</div>

		<!-- Pro -->
		<div class="bg-white dark:bg-blue-800 p-6 rounded-xl text-center shadow hover:shadow-lg transition border-2 border-blue-600 dark:border-blue-400">
			<h3 class="text-xl font-bold mb-2">Pro</h3>
			<p class="text-sm mb-4 text-gray-600 dark:text-gray-300">1 an complet + support prioritaire</p>
			<div class="text-2xl font-semibold text-blue-600 dark:text-blue-300">149 TND</div>
			<a href="/contact" class="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white dark:text-white font-medium py-2 px-4 rounded shadow">
				Obtenir Pro
			</a>
		</div>
	</div>

	<!-- Contact Fallback -->
	<div class="text-center text-sm text-gray-500 dark:text-gray-400">
		Des questions ? <a href="mailto:malekgharyani19@gmail.com" class="text-blue-600 dark:text-blue-300 hover:underline">Contactez-nous</a>
	</div>
</div>
