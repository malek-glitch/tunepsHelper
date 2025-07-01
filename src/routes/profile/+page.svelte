<!-- src/routes/profile/+page.svelte -->
<script>
	import { page } from '$app/stores';
	import { redirect } from '@sveltejs/kit';

	// Get user from session
	let user = $state($page.data.user);

	// Redirect if not logged in
	if (!$page.data.user) {
		throw redirect(307, '/login/google');
	}
</script>

<svelte:head>
	<title>Profil User - TunepsHelper</title>
</svelte:head>

<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8">
		<!-- Profile Header -->
		<div class="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
			{#if user.picture}
				<img
					src={user.picture}
					alt="Profile picture of {user.username}"
					class="w-24 h-24 rounded-full object-cover border-4 border-blue-50"
				/>
			{:else}
				<div class="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 text-white text-4xl flex items-center justify-center">
					{user.username?.charAt(0)}
				</div>
			{/if}

			<div>
				<h1 class="text-2xl font-bold text-gray-900 mb-1">
					{user.username}
				</h1>
				<p class="text-gray-600">{user.email}</p>
			</div>
		</div>

		<!-- Profile Details -->
		<div class="space-y-6">
			<div class="border-t border-gray-100 pt-6">
				<h2 class="text-lg font-semibold text-gray-900 mb-4">
					Informations du compte
				</h2>

				<dl class="grid grid-cols-1 sm:grid-cols-2 gap-4">
					<div class="py-2">
						<dt class="text-sm font-medium text-gray-500">
							Nom complet
						</dt>
						<dd class="mt-1 text-sm text-gray-900">
							{user.username}
						</dd>
					</div>

					<div class="py-2">
						<dt class="text-sm font-medium text-gray-500">
							Adresse email
						</dt>
						<dd class="mt-1 text-sm text-gray-900">
							{user.email}
						</dd>
					</div>

					<div class="py-2">
						<dt class="text-sm font-medium text-gray-500">
							Fournisseur d'authentification
						</dt>
						<dd class="mt-1 text-sm text-gray-900">
							Google
						</dd>
					</div>

					<div class="py-2">
						<dt class="text-sm font-medium text-gray-500">
							ID Google
						</dt>
						<dd class="mt-1 text-sm text-gray-900 font-mono break-all">
							{user.googleId}
						</dd>
					</div>
				</dl>
			</div>

			<!-- Actions -->
			<div class="border-t border-gray-100 pt-6 flex gap-4">
				<a
					href="/"
					class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
				>
					← Retour à l'accueil
				</a>
				<a
					href="/logout"
					class="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
				>
					Déconnexion
				</a>
			</div>
		</div>
	</div>
</div>

<style>
    /* Custom styling */
    dd { word-break: break-word; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; }
</style>