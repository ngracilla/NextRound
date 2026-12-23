import preact from '@preact/preset-vite'
import { defineConfig } from 'vite'

// The site is served from https://ngracilla.github.io/NextRound/
export default defineConfig({
  base: '/NextRound/',
  plugins: [preact()],
})
