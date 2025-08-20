/// <reference types="vitest" />
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    globals: true,          // gives you global describe/it/expect
    css: true,              // avoids CSS import issues
    coverage: { enabled: false },
  },
})
