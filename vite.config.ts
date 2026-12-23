import preact from '@preact/preset-vite'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// The site is served from https://ngracilla.github.io/NextRound/
export default defineConfig({
  base: '/NextRound/',
  build: {
    rollupOptions: {
      // the app and the style guide are separate pages that share the same CSS
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        styleGuide: fileURLToPath(new URL('./style-guide.html', import.meta.url)),
      },
    },
  },
  plugins: [
    preact(),
    // Placeholder so the build emits a manifest and a service worker.
    // Real offline and install behavior belongs to the offline-and-install change.
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: 'NextRound',
        short_name: 'NextRound',
        start_url: '.',
        scope: '.',
        display: 'standalone',
      },
    }),
  ],
})
