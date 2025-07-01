<script>
	import { page } from '$app/stores';
</script>

<div class="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">

	<!-- Main Content -->
	<main class="flex-grow flex items-center">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
			<div class="bg-white rounded-2xl shadow-xl p-8 md:p-12 inline-block border border-blue-100 max-w-2xl">
				<div class="text-blue-600 mb-6">
					<svg class="h-20 w-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
					</svg>
				</div>

				<h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">404 - Page Introuvable</h1>

				<p class="text-xl text-gray-600 mb-8">
					Oups ! La page que vous cherchez n'existe pas ou a été déplacée.
				</p>

				<div class="bg-blue-50 rounded-lg p-4 mb-8 text-left max-w-md mx-auto">
					<p class="text-sm text-gray-700 mb-2">
						<span class="font-medium">URL demandée :</span>
						<span class="block truncate font-mono text-blue-600">{$page.url.pathname}</span>
					</p>
					<p class="text-sm text-gray-600">
						Vérifiez l'URL ou essayez une recherche ci-dessous.
					</p>
				</div>

				<div class="flex flex-col sm:flex-row justify-center gap-4 mb-8">
					<a href="/"
						 class="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
						Retour à l'accueil
					</a>
					<a href="/contact"
						 class="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
						Contactez le support
					</a>
				</div>

				<div class="relative max-w-md mx-auto">
					<form action="/recherche" method="GET" class="flex">
						<input
							type="text"
							name="q"
							placeholder="Rechercher sur le site..."
							class="flex-grow px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
						>
						<button
							type="submit"
							class="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700 transition-colors"
						>
							<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
							</svg>
						</button>
					</form>
				</div>
			</div>
		</div>
	</main>

	<!-- Footer -->
	<footer class="bg-white border-t border-gray-200 py-6">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
			<p>© {new Date().getFullYear()} TUNEPS Helper. Tous droits réservés.</p>
		</div>
	</footer>
</div>