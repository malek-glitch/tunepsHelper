import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';


export default defineConfig({
	plugins: [
		nodePolyfills({
			include: ['crypto'], // Explicitly polyfill crypto
		}),
		tailwindcss(),
		sveltekit()
	],
	assetsInclude: ['**/*.worker.js'],
});
