<script>
    import { page } from '$app/stores';
    import { onMount } from 'svelte';

    let links = [
        { label: 'Accueil', href: '/' },
        { label: 'Consultations', href: '/consultation' },
        { label: 'Appels d\'offre', href: '/offer' },
        { label: 'Contact', href: '/contact' },

    ];

    // State management
    let mobileMenuOpen = $state(false);


    function handleClickOutside(event) {
        if (!event.target.closest('.mobile-menu') && !event.target.closest('.mobile-menu-toggle')) {
            mobileMenuOpen = false;
        }
    }

    onMount(() => {
        // Optional: Close menus on navigation
        const unsubscribe = page.subscribe(() => {
            mobileMenuOpen = false;
        });
        return () => unsubscribe();
    });

</script>

<header
  class="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-b-gray-100 shadow-sm h-max "
  onclick={handleClickOutside}
>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16 w-full">
            <!-- Logo Section -->
            <div class="flex items-center gap-8">
                <a href="/" class="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
                    <svg class="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                    <span class="text-2xl font-bold text-gray-800">
                        <span class="text-blue-600">Tuneps</span>Helper
                    </span>
                </a>

                <!-- Desktop Navigation -->
                <nav class="hidden lg:block">
                    <ul class="flex gap-6">
                        {#each links as link (link)}
                            <li>
                                <a
                                  href={link.href}
                                  class="relative px-3 py-2  hover:text-blue-600 transition-colors
                                        after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5
                                        after:bg-blue-600 after:transition-all
                                        hover:after:w-full
                                        { $page.url.pathname.includes(link.href) && link.href !== '/'
                                            ? 'text-blue-600'
                                            :
                                            'text-gray-600'
                                        }"
                                >
                                    {link.label}
                                </a>
                            </li>
                        {/each}
                    </ul>
                </nav>
            </div>

            <!-- Right Section -->
            <div class="flex items-center gap-4">
                <!-- Mobile Menu Toggle -->
                <button
                  class="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors mobile-menu-toggle"
                  onclick={() => mobileMenuOpen = !mobileMenuOpen}
                >
                    {#if mobileMenuOpen}
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    {:else}
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                        </svg>
                    {/if}
                </button>

            </div>
        </div>
    </div>

    <!-- ✅ Mobile Menu -->
    {#if mobileMenuOpen}
        <div class="fixed lg:hidden top-16 inset-x-0 bg-white border-b border-gray-100 shadow-lg z-50 mobile-menu">
            <nav class="px-4 py-4">
                <ul class="space-y-2">
                    {#each links as link}
                        <li>
                            <a
                              href={link.href}
                              class="block px-4 py-3 rounded-lg w-full text-left
								{ $page.url.pathname === link.href
									? 'bg-blue-50 text-blue-600'
									: 'text-gray-600 hover:bg-gray-50' }"
                            >
                                {link.label}
                            </a>
                        </li>
                    {/each}
                </ul>

                {#if !$page.data.user}
                    <div class="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-2">
                        <a href="/login/google" class="w-full px-4 py-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-center">
                            Connexion
                        </a>
                        <a href="/register" class="w-full px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-center">
                            Inscription
                        </a>
                    </div>
                {/if}
            </nav>
        </div>
    {/if}

</header>

<style>
    /* Smooth underline for desktop nav */
    nav a::after {
        content: '';
        display: block;
        position: absolute;
        bottom: 0;
        left: 0;
        height: 2px;
        width: 0;
        background: currentColor;
        transition: width 0.3s ease;
    }

    /* Slide-in mobile menu */
    @keyframes slideDown {
        from {
            transform: translateY(-20px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }

    .mobile-menu {
        animation: slideDown 0.3s ease-out;
    }

</style>