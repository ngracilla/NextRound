import preact from '@preact/preset-vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// The site is served from https://ngracilla.github.io/NextRound/
export default defineConfig({
  base: '/NextRound/',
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
