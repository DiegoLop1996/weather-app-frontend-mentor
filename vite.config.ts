/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import { configDefaults } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/tests/setupTests.ts',
    include: [
      ...configDefaults.include,
      'src/components/**/*.{test,spec}.{ts,tsx}',
      'src/features/**/*.{test,spec}.{ts,tsx}',
    ],
  },
})
