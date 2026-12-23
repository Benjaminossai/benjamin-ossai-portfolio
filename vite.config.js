import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `--mode embed` builds a version that works from any folder with #links,
// for hosts that cannot serve real page paths.
export default defineConfig(({ mode }) => ({
  base: mode === 'embed' ? './' : '/',
  // Keep every font and image as a file: the security policy blocks data: fonts.
  build: { assetsInlineLimit: 0 },
  plugins: [react(), tailwindcss()],
}))
