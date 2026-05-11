import { defineConfig } from 'vite'

export default defineConfig({
  optimizeDeps: {
    include: ['matter-js', 'matter-attractors', 'poly-decomp'],
  },
})
