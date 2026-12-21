import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://studapi.teachmeskills.by',
        changeOrigin: true,
        secure: false,
        // The blog endpoints live at the site root (`/blog/posts/`), not
        // under `/api`, so strip the local prefix before proxying.
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
