<script>

  </script>
  
  <div class="min-h-screen bg-gray-50">
    <nav class="container mx-auto px-4 py-6">
      <a href="/" class="text-blue-600 hover:text-blue-700">← Retour à l'accueil</a>
    </nav>
  
    <main class="container mx-auto px-4 py-12">
      <h1 class="text-4xl font-bold mb-12 text-center">Foire aux questions</h1>
  
      <div class="max-w-3xl mx-auto space-y-6">
        {#each faqItems as item (item.id)}
          <details 
            transition:fade
            class="group bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <summary class="flex justify-between items-center cursor-pointer list-none">
              <h2 class="text-lg font-semibold text-gray-800">{item.question}</h2>
              <span class="text-blue-500 text-2xl ml-4 transform group-open:rotate-45 transition-transform">+</span>
            </summary>
            <div class="mt-4 pt-4 border-t border-gray-100 text-gray-600">
              {item.answer}
            </div>
          </details>
        {/each}
      </div>
    </main>
  </div>
  
  <script context="module">
    export const load = async () => {
      return {
        props: {
          faqItems: [
            {
              id: 1,
              question: "Est-ce que TunepsHelper est officiel ?",
              answer: "Non, TunepsHelper est une interface alternative indépendante qui se connecte à l'API officielle du portail tunisien des marchés publics."
            },
            {
              id: 2,
              question: "Comment fonctionne la synchronisation des données ?",
              answer: "Toutes les modifications effectuées via TunepsHelper sont directement enregistrées sur les serveurs officiels grâce à une intégration avec leur API publique."
            },
            {
              id: 3,
              question: "Est-ce que le service est vraiment gratuit ?",
              answer: "Oui, TunepsHelper reste et restera toujours gratuit. C'est un projet open source maintenu par la communauté."
            },
            {
              id: 4,
              question: "Comment signaler un problème technique ?",
              answer: "Vous pouvez utiliser notre formulaire de contact ou ouvrir un ticket directement sur notre dépôt GitHub."
            }
          ]
        }
      };
    };
  </script>
  
  <style>
    details[open] summary ~ * {
      animation: sweep 0.3s ease-in-out;
    }
  
    @keyframes sweep {
      0% { opacity: 0; transform: translateY(-10px) }
      100% { opacity: 1; transform: translateY(0) }
    }
  </style>