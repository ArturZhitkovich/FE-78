import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  resolve: {
    // import Card from '@/components/Card/Card' вместо '../../components/Card/Card'
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },

  server: {
    host: true, // слушать 0.0.0.0, а не только localhost: нужно для Docker и для телефона в той же Wi-Fi
    port: 5173,
    strictPort: true, // порт занят — ошибка, а не тихий переход на 5174
    watch: {
      // в Docker изменения файлов с хоста иногда не доходят — тогда включаем опрос
      usePolling: process.env.VITE_WATCH_POLLING === 'true',
    },
  },

  preview: {
    host: true,
    port: 4173,
  },

  test: {
    environment: 'jsdom', // «браузер» внутри Node
    setupFiles: ['./src/test/setup.ts'], // выполняется перед каждым файлом тестов
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
