<!--- src/routes/+page.svelte -->
<script>
  import Footer from '$lib/components/footer.svelte';
</script>


<!-- Facebook-style Cover Section -->
<section class="relative bg-gradient-to-r from-blue-600 to-blue-400 text-white py-16 mb-12">
  <div class="max-w-6xl mx-auto px-8">
    <div class="grid md:grid-cols-2 gap-12 items-center">
      <!-- Text Content -->
      <div class="space-y-6">
        <h2 class="text-4xl font-bold leading-tight">
          Rejoignez notre communauté sur Facebook
        </h2>
        <p class="text-xl opacity-90">
          Restez connecté avec les dernières actualités, astuces et mises à jour
        </p>
        <div class="flex flex-wrap gap-4">
          <a 
            href="https://facebook.com/TunepsHelper" 
            target="_blank"
            rel="noopener noreferrer"
            class="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
            </svg>
            Suivez-nous
          </a>
        </div>
      </div>

      <!-- App Preview -->
      <div class="relative bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
        <div class="bg-white rounded-lg overflow-hidden">
          <div class="bg-gray-100 p-3 flex items-center">
            <div class="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
            <div class="w-1/2 h-3 rounded bg-gray-200 animate-pulse"></div>
          </div>
          <div class="p-4 space-y-4">
            <div class="bg-blue-50 p-3 rounded-lg">
              <div class="h-4 w-3/4 bg-blue-100 rounded mb-2"></div>
              <div class="h-3 w-1/2 bg-blue-100 rounded"></div>
            </div>
            <div class="bg-gray-50 p-3 rounded-lg">
              <div class="h-4 w-3/4 bg-gray-200 rounded mb-2"></div>
              <div class="h-3 w-1/2 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <!-- Wave Divider -->
  <div class="absolute bottom-0 left-0 right-0 h-12 bg-white [clip-path:ellipse(60%_100%_at_50%_100%)]"></div>
</section>

<div class="max-w-4xl mx-auto p-8 font-sans text-gray-800">
  <!-- Existing content remains unchanged -->
  <header class="text-center mb-8">
    <h1 class="text-4xl font-bold mb-2">
      <span class="text-2xl font-bold text-blue-600">Tuneps</span>
      <span class="text-2xl font-bold text-gray-800">Helper</span>
    </h1>
    <p class="text-lg text-gray-600">
      Profitez d'une expérience Tuneps plus rapide, plus claire et plus intuitive
    </p>
  </header>

  <section class="mb-8">
    <h2 class="text-2xl font-semibold mb-4">À propos de TunepsHelper</h2>
    <p class="mb-4">
      TunepsHelper est une application web gratuite conçue pour offrir une interface moderne et efficace pour le portail Tuneps. Nous réinventons l'expérience utilisateur en proposant une amélioration de la vitesse, de la structure et de l'ergonomie, tout en tirant parti de l'API backend existante.
    </p>
  </section>

  <section class="mb-8">
    <h2 class="text-2xl font-semibold mb-4">Fonctionnalités clés</h2>
    <div class="flex flex-wrap gap-4 justify-around">
      <div class="flex-1 min-w-[250px] bg-gray-100 p-6 rounded-lg shadow">
        <h3 class="text-xl font-medium mb-2">Chargement Rapide</h3>
        <p>Une performance optimisée pour obtenir rapidement les données dont vous avez besoin.</p>
      </div>
      <div class="flex-1 min-w-[250px] bg-gray-100 p-6 rounded-lg shadow">
        <h3 class="text-xl font-medium mb-2">Design Épuré</h3>
        <p>Une interface intuitive et moderne qui rend la navigation sans effort.</p>
      </div>
      <div class="flex-1 min-w-[250px] bg-gray-100 p-6 rounded-lg shadow">
        <h3 class="text-xl font-medium mb-2">Utilisation Améliorée</h3>
        <p>Toutes les fonctionnalités essentielles du portail Tuneps, repensées pour une facilité d'utilisation.</p>
      </div>
    </div>
  </section>

  <section>
    <h2 class="text-2xl font-semibold mb-4">Commencer</h2>
    <p>
      Que vous soyez un utilisateur régulier ou que vous visitiez pour la première fois, TunepsHelper est là pour vous offrir une expérience fluide. Plongez et profitez de cette interface améliorée !
    </p>
  </section>
</div>

<Footer/>