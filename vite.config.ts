import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import glsl from 'vite-plugin-glsl'

export default defineConfig({
  // Relative base so the build is host-agnostic: works from a domain root,
  // a sub-path (GitHub Pages project site), or straight off the filesystem.
  base: './',
  plugins: [react(), glsl({ minify: true })],
  build: {
    target: 'es2020',
    assetsInlineLimit: 2048,
    rollupOptions: {
      output: {
        // three + R3F are the heavy chunk; keep them out of the entry bundle
        // so first paint never waits on the WebGL layer.
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          // react-reconciler, zustand and friends exist only to serve
          // react-three-fiber, so they ride along in the lazy 3D chunk.
          // scheduler and use-sync-external-store must NOT: react-dom depends
          // on them statically, so putting them here would make the 3D chunk
          // an eager dependency of the entry and create a circular init.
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
