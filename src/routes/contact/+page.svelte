<script>
  let selectedSubject = $state();
</script>

<!-- Contact Page Section -->
<section class="py-16 bg-blue-950">
  <div class="container mx-auto px-4 max-w-7xl">
    <!-- Header Section -->
    <div class="text-center mb-16">
      <h2 class="mb-4 text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
        <span class="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-300">Contactez Notre Équipe</span>
      </h2>
      <br>


      <p class="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300" dir="rtl">
        عندك سؤال؟ عندك فكرة مشروع؟ ولا تحبّ برنامج معمول خصيصاً ليك؟
        <br>
        فريق خبرائنا جاهز لمرافقتك.
      </p>
      <br>
      <p class="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
        Une question sur Tuneps Helper ? Un projet en tête ? ou bien tu besoin d'un software sur mesure ?
        Notre équipe d'experts est prête à vous accompagner.
      </p>

    </div>

    <!-- Contact Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
      <!-- Email Card -->
      <div class="bg-white dark:bg-blue-900 rounded-xl shadow-lg p-6 transition-all hover:shadow-xl hover:-translate-y-1 border border-blue-100 dark:border-blue-800">
        <div class="w-14 h-14 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center mb-4 mx-auto">
          <svg class="w-6 h-6 text-blue-600 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-center text-gray-800 dark:text-white mb-2">Email</h3>
        <p class="text-center">
          <a href="mailto:malekgharyani19@gmail.com" class="text-blue-600 dark:text-blue-300 hover:underline hover:text-blue-800 dark:hover:text-blue-200 transition-colors">
            malekgharyani19@gmail.com
          </a>
        </p>
      </div>

      <!-- Phone Card -->
      <div class="bg-white dark:bg-blue-900 rounded-xl shadow-lg p-6 transition-all hover:shadow-xl hover:-translate-y-1 border border-blue-100 dark:border-blue-800">
        <div class="w-14 h-14 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center mb-4 mx-auto">
          <svg class="w-6 h-6 text-blue-600 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-center text-gray-800 dark:text-white mb-2">Téléphone</h3>
        <p class="text-center">
          <a href="tel:+21650649871" class="text-blue-600 dark:text-blue-300 hover:underline hover:text-blue-800 dark:hover:text-blue-200 transition-colors">
            +216 50 649 871
          </a>
        </p>
      </div>

      <!-- Address Card -->
      <div class="bg-white dark:bg-blue-900 rounded-xl shadow-lg p-6 transition-all hover:shadow-xl hover:-translate-y-1 border border-blue-100 dark:border-blue-800">
        <div class="w-14 h-14 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center mb-4 mx-auto">
          <svg class="w-6 h-6 text-blue-600 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-center text-gray-800 dark:text-white mb-2">Adresse</h3>
        <p class="text-center text-gray-600 dark:text-gray-300">
          Centre Urbain Nord BP, Tunis 1080
        </p>
      </div>
    </div>

    <!-- Main Content Grid -->
    <div class="grid md:grid-cols-2 gap-12 items-start">
      <!-- Expertise Section -->
      <div class="bg-white dark:bg-blue-900 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-blue-800">
        <h3 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-300">Notre Expertise</span>
        </h3>

        <p class="text-gray-600 dark:text-gray-300 mb-8 text-lg leading-relaxed">
          Tuneps Helper est développé par une équipe d'ingénieurs tunisiens passionnés, combinant expertise technique et compréhension des besoins locaux pour créer des solutions logicielles performantes et adaptées.
        </p>

        <div class="space-y-6">
          <!-- Expertise Item 1 -->
          <div class="flex gap-4">
            <div class="flex-shrink-0 mt-1">
              <div class="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-600 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div>
              <h4 class="text-lg font-semibold text-gray-800 dark:text-white">Systèmes ERP</h4>
              <p class="text-gray-600 dark:text-gray-400">Solutions intégrées pour optimiser tous les aspects de votre gestion d'entreprise.</p>
            </div>
          </div>

          <!-- Expertise Item 2 -->
          <div class="flex gap-4">
            <div class="flex-shrink-0 mt-1">
              <div class="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-600 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
            <div>
              <h4 class="text-lg font-semibold text-gray-800 dark:text-white">Gestion de Stock</h4>
              <p class="text-gray-600 dark:text-gray-400">Suivi précis et automatisé de vos inventaires avec analyses avancées.</p>
            </div>
          </div>

          <!-- Expertise Item 3 -->
          <div class="flex gap-4">
            <div class="flex-shrink-0 mt-1">
              <div class="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-600 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
                </svg>
              </div>
            </div>
            <div>
              <h4 class="text-lg font-semibold text-gray-800 dark:text-white">Facturation</h4>
              <p class="text-gray-600 dark:text-gray-400">Solutions personnalisées pour simplifier et automatiser votre facturation.</p>
            </div>
          </div>

          <!-- Expertise Item 4 -->
          <div class="flex gap-4">
            <div class="flex-shrink-0 mt-1">
              <div class="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-600 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div>
              <h4 class="text-lg font-semibold text-gray-800 dark:text-white">Applications Web/Mobile</h4>
              <p class="text-gray-600 dark:text-gray-400">Développement sur mesure de plateformes modernes et performantes.</p>
            </div>
          </div>
        </div>

        <div class="mt-8 p-4 bg-blue-50 dark:bg-blue-800/30 rounded-lg border border-blue-100 dark:border-blue-700">
          <p class="text-blue-800 dark:text-blue-200 text-sm md:text-base">
            💡 Besoin d'une solution sur mesure ? Contactez-nous pour une consultation gratuite et sans engagement.
          </p>
        </div>
      </div>

      <!-- Contact Form Section -->
      <div class="bg-white dark:bg-blue-900 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-blue-800">
        <h3 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-300">Envoyez-nous un message</span>
        </h3>

        <form action="https://formspree.io/f/manjgjje" method="POST" class="space-y-6">
          <!-- Name Field -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Votre Nom <span class="text-red-500">*</span></label>
            <input type="text" id="name" name="name" required class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-blue-800/50 dark:text-white transition-all" placeholder="Votre nom complet">
          </div>

          <!-- Email Field -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Votre Email <span class="text-red-500">*</span></label>
            <input type="email" id="email" name="email" required class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-blue-800/50 dark:text-white transition-all" placeholder="nom@domaine.com">
          </div>

          <!-- Phone Field -->
          <div>
            <label for="phone" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Téléphone <span class="text-red-500">*</span></label>
            <input type="tel"   pattern="[0-9]{8}" id="phone" name="phone" required class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-blue-800/50 dark:text-white transition-all" placeholder="e.g. 50 649 871">
          </div>

          <!-- Subject Field -->
          <div>
            <label for="subject" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Sujet</label>
            <select id="subject" bind:value={selectedSubject}  class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-blue-800/50 dark:text-white transition-all">
              <option value="" selected disabled>Choisissez un sujet</option>
              <option value="support">Support Technique</option>
              <option value="partnership">Partenariat</option>
              <option value="project">Demande de Projet</option>
              <option value="other">Autres</option>
            </select>
          </div>
          <input type="text" name="subject-field" value={selectedSubject} hidden>

          <!-- Message Field -->
          <div>
            <label for="message" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Votre Message <span class="text-red-500">*</span></label>
            <textarea id="message" name="message" rows="5" required class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-blue-800/50 dark:text-white transition-all" placeholder="Décrivez votre demande en détail..."></textarea>
          </div>

          <!-- Submit Button -->
          <div class="pt-2">
            <button type="submit" class="w-full py-3 px-6 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:from-blue-500 dark:to-blue-400 dark:hover:from-blue-600 dark:hover:to-blue-500">
              Envoyer le Message
              <svg class="w-4 h-4 inline ml-2 -mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</section>