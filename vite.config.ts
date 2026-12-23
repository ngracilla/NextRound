import preact from '@preact/preset-vite'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// The site is served from https://ngracilla.github.io/NextRound/
export default defineConfig({
  base: '/NextRound/',
  build: {
    rollupOptions: {
      // the landing page (the site root), the app and the style guide are separate pages that share the same CSS
      input: {
        landing: fileURLToPath(new URL('./index.html', import.meta.url)),
        app: fileURLToPath(new URL('./app.html', import.meta.url)),
        styleGuide: fileURLToPath(new URL('./style-guide.html', import.meta.url)),
      },
    },
  },
  plugins: [
    preact(),
    // The manifest and the service worker that make the site installable. The service worker waits for
    // old tabs to close before updating, so an update never swaps in during a workout. Offline checks
    // and the update flow belong to the offline-and-install change.
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['apple-touch-icon.png'],
      manifest: {
        id: './app.html',
        name: 'NextRound',
        short_name: 'NextRound',
        description: 'Interval timer for workouts: timed intervals with rest between them.',
        // installed, the app opens on the app page and not on the landing page at the site root
        start_url: './app.html',
        scope: './',
        display: 'standalone',
        background_color: '#fff3d6',
        theme_color: '#fff3d6',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
