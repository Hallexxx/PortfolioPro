import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    // Top-level await in main.tsx loads the visitor's language before the first paint.
    target: 'es2022',
    cssTarget: 'chrome100',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
  resolve: { alias: { '@': '/src' } },
})
