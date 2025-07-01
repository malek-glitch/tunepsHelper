<script>
  let nom = '';
  let email = '';
  let message = '';
  let entreprise = '';
  let typeProjet = '';
  let budget = '';
</script>

<div class="min-h-screen bg-gradient-to-b from-blue-50 to-white">
  <!-- Bannière Hero -->
  <div class="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-24 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <h1 class="text-4xl md:text-5xl font-bold mb-6 leading-tight">
        Solutions Logicielles Sur Mesure pour Votre Entreprise
      </h1>
      <p class="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
        Notre équipe d'experts transforme vos défis métiers en solutions digitales performantes
      </p>
      <div class="flex justify-center space-x-4">
        <a href="#contact" class="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
          Demander un Devis
        </a>
      </div>
    </div>
  </div>

  <!-- Valeurs -->
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div class="text-center mb-20">
      <h2 class="text-3xl font-bold text-gray-900 mb-4">Notre Expertise Technique</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-blue-100">
          <div class="text-blue-600 mb-4">
            <svg class="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold mb-2">Développement Full-Stack</h3>
          <p class="text-gray-600">Architectures modernes (Microservices, API REST, Cloud)</p>
        </div>

        <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-blue-100">
          <div class="text-blue-600 mb-4">
            <svg class="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold mb-2">Solutions Sectorielles</h3>
          <p class="text-gray-600">Expérience métier dans divers secteurs d'activité</p>
        </div>

        <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-blue-100">
          <div class="text-blue-600 mb-4">
            <svg class="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold mb-2">Technologies Modernes</h3>
          <p class="text-gray-600">React, Node.js, Python, IA/ML, IoT, Blockchain</p>
        </div>
      </div>
    </div>

    <!-- Domaines d'Intervention -->
    <div class="bg-white rounded-2xl shadow-2xl p-10 mb-20 border border-blue-100">
      <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">Nous Développons Pour Vous</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div class="space-y-6">
          <div class="flex items-start space-x-4">
            <div class="flex-shrink-0 mt-2">
              <div class="w-3 h-3 bg-blue-600 rounded-full"></div>
            </div>
            <div>
              <h3 class="text-xl font-semibold">Systèmes de Gestion</h3>
              <ul class="list-disc pl-6 text-gray-600 space-y-2 mt-2">
                <li>ERP sur mesure</li>
                <li>Logiciels de gestion commerciale</li>
                <li>Solutions RH et paie</li>
                <li>CRM sectoriels</li>
              </ul>
            </div>
          </div>

          <div class="flex items-start space-x-4">
            <div class="flex-shrink-0 mt-2">
              <div class="w-3 h-3 bg-blue-600 rounded-full"></div>
            </div>
            <div>
              <h3 class="text-xl font-semibold">Optimisation Industrielle</h3>
              <ul class="list-disc pl-6 text-gray-600 space-y-2 mt-2">
                <li>Gestion de production (MES)</li>
                <li>Suivi de maintenance (CMMS)</li>
                <li>Automatisation de processus</li>
                <li>Solutions IoT industrielles</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="space-y-6">
          <div class="flex items-start space-x-4">
            <div class="flex-shrink-0 mt-2">
              <div class="w-3 h-3 bg-blue-600 rounded-full"></div>
            </div>
            <div>
              <h3 class="text-xl font-semibold">Solutions Sectorielles</h3>
              <ul class="list-disc pl-6 text-gray-600 space-y-2 mt-2">
                <li>Santé : Dossier Médical Électronique</li>
                <li>Logistique : Optimisation de flux</li>
                <li>Banque : Applications Fintech</li>
                <li>Éducation : LMS personnalisés</li>
              </ul>
            </div>
          </div>

          <div class="flex items-start space-x-4">
            <div class="flex-shrink-0 mt-2">
              <div class="w-3 h-3 bg-blue-600 rounded-full"></div>
            </div>
            <div>
              <h3 class="text-xl font-semibold">Innovation Technologique</h3>
              <ul class="list-disc pl-6 text-gray-600 space-y-2 mt-2">
                <li>Applications mobiles cross-platform</li>
                <li>Solutions cloud sécurisées</li>
                <li>Tableaux de bord analytiques</li>
                <li>Intégration de systèmes legacy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Processus -->
    <div class="bg-blue-50 rounded-2xl p-10 mb-20">
      <h2 class="text-3xl font-bold text-gray-900 mb-12 text-center">Notre Méthodologie</h2>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div class="text-center">
          <div class="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">1</div>
          <h3 class="font-semibold mb-2">Analyse des Besoins</h3>
          <p class="text-sm text-gray-600">Audit métier et spécifications techniques</p>
        </div>
        <div class="text-center">
          <div class="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">2</div>
          <h3 class="font-semibold mb-2">Conception UX/UI</h3>
          <p class="text-sm text-gray-600">Maquettes interactives et validation</p>
        </div>
        <div class="text-center">
          <div class="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">3</div>
          <h3 class="font-semibold mb-2">Développement Agile</h3>
          <p class="text-sm text-gray-600">Itérations avec démonstrations régulières</p>
        </div>
        <div class="text-center">
          <div class="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">4</div>
          <h3 class="font-semibold mb-2">Déploiement & Support</h3>
          <p class="text-sm text-gray-600">Formation et maintenance évolutive</p>
        </div>
      </div>
    </div>

    <!-- Formulaire de Contact -->
    <div id="contact" class="bg-white rounded-2xl shadow-2xl p-10 mb-20 border border-blue-100">
      <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">Parlez-Nous de Votre Projet</h2>
      <form class="space-y-8 max-w-2xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Nom Complet</label>
            <input type="text" bind:value={nom}
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email Professionnel</label>
            <input type="email" bind:value={email}
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Entreprise</label>
          <input type="text" bind:value={entreprise}
                 class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Type de Projet</label>
            <select bind:value={typeProjet}
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option value="">Sélectionnez un type</option>
              <option>Application Web Métier</option>
              <option>Solution Mobile</option>
              <option>Automatisation de Processus</option>
              <option>Business Intelligence</option>
              <option>Autre</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Budget Estimé</label>
            <select bind:value={budget}
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option value="">Sélectionnez une fourchette</option>
              <option>10 000 € - 25 000 €</option>
              <option>25 000 € - 50 000 €</option>
              <option>50 000 € - 100 000 €</option>
              <option>+100 000 €</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Décrivez Votre Projet</label>
          <textarea bind:value={message} rows="6"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Décrivez vos objectifs, contraintes techniques et besoins spécifiques..."></textarea>
        </div>

        <div class="flex items-center">
          <input type="checkbox" id="newsletter"
                 class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
          <label for="newsletter" class="ml-2 text-sm text-gray-600">
            Recevoir les actualités technologiques mensuelles
          </label>
        </div>

        <button type="submit"
                class="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg">
          Envoyer la Demande
        </button>
      </form>
    </div>

    <!-- Coordonnées -->
    <div class="text-center mb-20">
      <div class="bg-white rounded-2xl shadow-xl p-10 inline-block border border-blue-100">
        <h3 class="text-2xl font-semibold mb-6">Coordonnées</h3>
        <div class="space-y-4">
          <div class="flex items-center justify-center space-x-2">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
            <span class="text-gray-700">+216 70 123 456</span>
          </div>
          <div class="flex items-center justify-center space-x-2">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            <span class="text-gray-700">contact@techsolution.tn</span>
          </div>
          <div class="flex items-center justify-center space-x-2">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            <span class="text-gray-700">Technopole El Ghazala, 2083 Ariana, Tunisie</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>