import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `--mode embed` builds a version that works from any folder with #links,
// for hosts that cannot serve real page paths.
export default defineConfig(({ mode }) => ({
  base: mode === 'embed' ? './' : '/',
  plugins: [react(), tailwindcss()],
}))
