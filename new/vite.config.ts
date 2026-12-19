import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    // Top-level await in main.tsx loads the visitor's language before the first paint.
    target: 'es2022',
    cssTarget: 'chrome100',
    // Lu par scripts/prerender.mjs pour lier le CSS et le JS de chaque page pre-rendue.
    manifest: true,
    // The server build keeps react and framer-motion as Node imports: no manual chunks there.
    rollupOptions: isSsrBuild ? {} : {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
  resolve: { alias: { '@': '/src' } },
}))
