<script>
  import Footer from '$lib/components/footer.svelte';
  import { onMount } from 'svelte';


  // State management

  let isEmailValid = $state(true );
  let email = $state('');
  let verificationSent = $state(false);
  let isLoading = $state(false);
  let errorMessage = $state('');

  onMount(() => {
    let _ = window.localStorage.getItem('isEmailValid')  == null
      ? isEmailValid = true
      : isEmailValid = true;
    console.log(`Email validity status: ${window.localStorage.getItem('isEmailValid')}`);

  });
  // Handle verification submission
  const handleVerification = async () => {
    if (!email) {
      errorMessage = 'Please enter your email address';
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      errorMessage = 'Please enter a valid email address';
      return;
    }
    isLoading = true;
    errorMessage = '';

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      const resend = new Resend('re_Ni66tgm8_MJ6GxKeA1z1mrt6J5WcvLpqw');
      resend.emails.send({
        from: email,
        to: 'malekgharyani19@gmail.com',
        subject: 'Hello from Tuneps Helper',
        html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
      });

      window.localStorage.setItem('isEmailValid', true);
    } catch (err) {
      errorMessage = 'Failed to send verification. Please try again.' + err;
    } finally {
      isLoading = false;
    }
  };
</script>

{#if !isEmailValid}
  <!-- Verification Popup -->
    <div class="fixed inset-0  bg-gray-900/80  flex items-center justify-center z-50 p-4">
      <div class="dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full p-6 animate-fade-in">
        <div class="flex justify-between items-start mb-4">
          <h3 class="text-xl font-bold text-gray-900 dark:text-white">
            {verificationSent ? 'Check Your Email' : 'Verify Your Email'}
          </h3>
          <button
            onclick={() => isEmailValid = true}
            aria-label="Verify Verification"
            class="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {#if !verificationSent}
          <p class="mb-4 text-gray-600 dark:text-gray-300">
            Please verify your email address to access all features. We'll send you a verification link.
          </p>

          <div class="space-y-4">
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                bind:value={email}
                class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="your@email.com"
              />
              <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                bind:value={email}
                class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="your@email.com"
              />
            </div>

            {#if errorMessage}
              <p class="text-red-500 text-sm">{errorMessage}</p>
            {/if}

            <button
              onclick={handleVerification}
              disabled={isLoading}
              class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center"
            >
              {#if isLoading}
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
              {:else}
                Send Verification Email
              {/if}
            </button>
          </div>
        {:else}
          <div class="text-center py-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-green-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Verification Email Sent!
            </h4>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
              We've sent a verification link to <span class="font-semibold">{email}</span>. Please check your inbox.
            </p>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              Didn't receive it? <button onclick={() => verificationSent = false} class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">Resend email</button>
            </p>
          </div>
        {/if}
      </div>
    </div>
  {/if}


<div class="font-sans text-gray-800 bg-gray-50  dark:text-white">
  <section class="relative bg-gradient-to-r from-blue-600 to-indigo-500 text-white py-20 overflow-hidden">
    <div class="max-w-6xl mx-auto px-8 relative z-10">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="space-y-6 text-center md:text-left">
          <h1 class="text-5xl font-extrabold leading-tight">
            <span class="block">Profitez d'une expérience Tuneps</span>
            <span class="block text-blue-200">plus rapide, plus claire et plus intuitive.</span>
          </h1>
          <p class="text-xl opacity-95">
            <span class="font-bold">Tuneps Helper</span> عيش تجربة أسرع، أوضح و أسهل مع.
          </p>
          <div class="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="https://www.facebook.com/people/Tuneps-Helper/61574883539536/"
              target="_blank"
              rel="noopener noreferrer"
              class="bg-white text-blue-600 hover:bg-gray-100 px-7 py-3 rounded-full font-medium transition-colors flex items-center gap-2 shadow-lg transform hover:scale-105"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
              </svg>
              Suivez-nous
            </a>
            <a
              href="/contact"
              class="inline-block bg-blue-900 text-white font-bold py-3 px-7 rounded-full text-lg shadow-lg hover:bg-blue-800 transition-all duration-300 transform hover:scale-105"
            >
              contatez-nous
            </a>
          </div>
        </div>

        <div class="relative bg-white/20 backdrop-blur-lg rounded-2xl p-3 shadow-2xl mt-8 md:mt-0">
          <div class="bg-white rounded-lg overflow-hidden">
            <div class="bg-gray-100 p-3 flex items-center justify-between">
              <div class="flex items-center gap-1.5">
                <div class="w-3 h-3 rounded-full bg-red-500"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div class="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div class="w-1/2 h-4 rounded bg-gray-200"></div>
              <div></div>
            </div>
            <div class="p-4 space-y-4">
              <div class="bg-blue-50 p-3 rounded-lg animate-pulse">
                <div class="h-4 w-3/4 bg-blue-100 rounded mb-2"></div>
                <div class="h-3 w-1/2 bg-blue-100 rounded"></div>
              </div>
              <div class="bg-gray-50 p-3 rounded-lg animate-pulse" style="animation-delay: 0.2s;">
                <div class="h-4 w-3/4 bg-gray-200 rounded mb-2"></div>
                <div class="h-3 w-1/2 bg-gray-200 rounded"></div>
              </div>
              <div class="bg-gray-50 p-3 rounded-lg animate-pulse" style="animation-delay: 0.4s;">
                <div class="h-4 w-5/6 bg-gray-200 rounded mb-2"></div>
                <div class="h-3 w-1/3 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="absolute bottom-0 left-0 right-0 h-16 bg-gray-50 [clip-path:ellipse(60%_100%_at_50%_100%)]"></div>
  </section>

  <div class="max-w-6xl mx-auto px-8 py-16">

    <section class="py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <p class="mb-6 text-lg leading-relaxed text-gray-700">
            TunepsHelper est une application révolutionnaire conçue pour transformer votre expérience sur le portail Tuneps.
            Profitez d'une interface <span class="font-semibold text-blue-600">ultra-rapide</span>, intuitive et moderne qui simplifie vos démarches administratives.
          </p>
          <p class="text-lg leading-relaxed text-gray-700">
            Développée par une équipe d'ingénieurs tunisiens expérimentés utilisant les dernières technologies,
            notre solution optimise chaque interaction pour vous faire gagner du temps au quotidien.
          </p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-right" dir="rtl">
          <p class="mb-6 text-2xl leading-relaxed text-gray-800">
             فديت من ثقل و تعقيدات منصة
           <span> Tuneps ؟ </span>

              راك مش وحدك. على هذاكا عملنا
            <span> Tuneps Helper </span>

          </p>
          <p class="text-xl leading-relaxed text-gray-700">
            التطبيق تم تطويره من قبل فريق من المهندسين التونسيين ذوي الخبرة باستخدام أحدث التقنيات،
            الحلّنا يحسن كل تفاعل يوفرلكم الوقت في حياتكم اليومية.
          </p>
        </div>
      </div>
    </section>

    <section class="py-12">
      <h2 class="text-3xl font-bold text-center mb-8 text-gray-800">
        Simplifier l'Accès à <span class="text-blue-600 mx-2">Tuneps</span> نسهلولك الوصول لـ
      </h2>
      <div class="text-center text-lg mb-12 max-w-3xl mx-auto text-gray-600">
        Fatigué de la lenteur et de la complexité de la plateforme Tuneps ? Vous n'êtes pas seul. C'est pourquoi nous avons créé Tuneps Helper.

        <div class="mt-4 text-xl leading-relaxed ">
          <span> ؟ Tuneps </span>
          فديت من ثقل و تعقيدات منصة
        <br>
          <span> Tuneps Helper </span>
          راك مش وحدك. على هذاكا عملنا
        </div>
      </div>


      <div class="grid md:grid-cols-2 gap-8 items-start">
        <div class="space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h3 class="text-2xl font-semibold mb-4 text-blue-600">Une Nouvelle Expérience Utilisateur</h3>
            <p class="text-gray-700">
              Tuneps Helper est une application web conçue pour offrir une interface moderne, rapide et efficace pour le portail Tuneps. Nous avons réinventé l'expérience utilisateur en améliorant la vitesse, la structure et l'ergonomie, tout en exploitant l'API backend existante.
            </p>
          </div>
          <div>
            <h3 class="text-2xl font-semibold mb-4 text-blue-600">Conçu par des Experts</h3>
            <p class="text-gray-700">
              Notre équipe est composée d'ingénieurs tunisiens hautement qualifiés et expérimentés, passionnés par la création de solutions performantes. Nous avons utilisé les dernières technologies du web pour construire une application robuste, sécurisée et évolutive.
            </p>
          </div>
          <div>
            <h4 class="text-xl font-bold mb-4 text-gray-800">Fonctionnalités Clés :</h4>
            <ul class="space-y-3 text-gray-700">
              <li class="flex items-center gap-3">
                <svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                <span><strong class="text-gray-800">Chargement Rapide :</strong> Performances optimisées pour un accès instantané.</span>
              </li>
              <li class="flex items-center gap-3">
                <svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>
                <span><strong class="text-gray-800">Design Épuré :</strong> Interface intuitive et moderne pour une navigation sans effort.</span>
              </li>
              <li class="flex items-center gap-3">
                <svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 18.734V6.5A2.5 2.5 0 019.5 4h.095c.883 0 1.714.456 2.233 1.206L14 10z"></path></svg>
                <span><strong class="text-gray-800">Utilisation Améliorée :</strong> Les fonctionnalités essentielles, repensées pour vous.</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-right" dir="rtl">
          <div>
            <h3 class="text-2xl font-semibold mb-4 text-blue-600">تجربة استعمال جديدة</h3>
            <p class="text-gray-700">
              Tuneps Helper هو تطبيق واب، مصمم باش يوفر واجهة عصرية، سريعة وفعالة لمنصة Tuneps. عاودنا تصورنا تجربة المستخدم الكل، وحسّنا في السرعة، التنظيم وسهولة الاستعمال، مع الاعتماد على الـAPI الموجودة متاع المنصة.
            </p>
          </div>
          <div>
            <h3 class="text-2xl font-semibold mb-4 text-blue-600">مصممة من قبل خبراء</h3>
            <p class="text-gray-700">
              فريقنا متكون من مهندسين توانسة عندهم كفاءة وخبرة كبيرة، وشغفهم هو تطوير حلول تكنولوجية فعّالة. استعملنا آخر التكنولوجيات باش نبنيو تطبيق قوي، آمن وقابل للتطوير. خبرتنا على ذمتكم، سواء عبر Tuneps Helper أو لتحقيق مشاريعكم الخاصة.
            </p>
          </div>
          <div>
            <h4 class="text-xl font-bold mb-4 text-gray-800">أهم الميزات:</h4>
            <ul class="space-y-3 text-gray-700">
              <li class="flex items-center justify-start gap-3">
                <svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                <span><strong class="text-gray-800">تحميل سريع:</strong> أداء محسن باش توصل للمعلومة في وقت قياسي.</span>
              </li>
              <li class="flex items-center justify-start gap-3">
                <svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>
                <span><strong class="text-gray-800">تصميم واضح:</strong> واجهة عصرية وساهلة تخلي التصفح مريح.</span>
              </li>
              <li class="flex items-center justify-start gap-3">
                <svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 18.734V6.5A2.5 2.5 0 019.5 4h.095c.883 0 1.714.456 2.233 1.206L14 10z"></path></svg>
                <span><strong class="text-gray-800">استعمال ساهل:</strong> نفس الخاصيات الأساسية، أما بطريقة أبسط.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-gradient-to-r from-blue-100 to-gray-100 rounded-3xl p-10 my-16">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-4 text-gray-800">فريقنا المحترف | Notre Équipe d'Experts</h2>
        <p class="text-xl max-w-3xl mx-auto text-gray-600">
          بنيناه باحترافية | Construit avec expertise
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 class="text-2xl font-semibold mb-4 flex items-center text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Expertise Technique | خبرة تقنية عالية
          </h3>
          <p class="mb-4 text-gray-700">
            فريقنا من المهندسين التونسيين المحترفين يمتلك سنوات من الخبرة في تطوير الحلول البرمجية المتقدمة
          </p>
          <p class="text-gray-700">
            Notre équipe d'ingénieurs tunisiens expérimentés possède des années d'expertise dans le développement de solutions logicielles avancées
          </p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 class="text-2xl font-semibold mb-4 flex items-center text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Technologies Modernes | أحدث التقنيات
          </h3>
          <p class="mb-4 text-gray-700">
            نستخدم أحدث التقنيات في السوق لضمان أفضل أداء وأعلى مستوى من الأمان
          </p>
          <p class="text-gray-700">
            Nous utilisons les technologies les plus récentes pour garantir des performances optimales et une sécurité maximale
          </p>
        </div>
      </div>

      <div class="mt-16 text-center">
        <a
          href="mailto:contact@tunepshelper.tn"
          class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full transition duration-300 transform hover:scale-105 text-lg shadow-md"
        >
          اطلبوا حلّكم المخصص | Contactez-nous pour votre solution
        </a>
      </div>
    </section>

    <section class="text-center py-16">
      <h2 class="text-4xl font-bold mb-6 text-gray-800">
        انضموا لآلاف المستخدمين الراضين
      </h2>
      <h2 class="text-4xl font-bold mb-8 text-gray-800">
        Rejoignez des milliers d'utilisateurs satisfaits
      </h2>

      <p class="text-xl mb-10 max-w-2xl mx-auto text-gray-600">
        Profitez d'une expérience plus simple et plus rapide avec Tuneps Helper.
      </p>

      <a
        href="/"
        class="inline-block bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold py-5 px-12 rounded-full text-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
      >
        Commencez maintenant !
      </a>
    </section>
  </div>

  <Footer/>
</div>
