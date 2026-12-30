import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative base so the build works from a domain root (Vercel) or a sub-path.
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 2048,
    // three.js alone is ~800 kB minified. It is lazy-loaded after first paint.
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          // scheduler and use-sync-external-store must stay with react: react-dom
          // needs them, and moving them would make the 3D chunk load eagerly.
          if (/[\\/]node_modules[\\/](three|@react-three|react-reconciler|zustand|suspend-react|its-fine)[\\/]/.test(id)) {
            return 'three'
          }
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler|use-sync-external-store)[\\/]/.test(id)) {
            return 'react'
          }
          if (/[\\/]node_modules[\\/](gsap|lenis)[\\/]/.test(id)) return 'motion'
        },
      },
    },
  },
})
