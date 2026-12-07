import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // «браузер» внутри Node
    setupFiles: ['./src/test/setup.ts'], // выполняется перед каждым файлом тестов
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
