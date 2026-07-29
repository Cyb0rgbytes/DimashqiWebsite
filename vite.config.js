import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Absolute, not './': with client-side routes like /menu a relative base
  // resolves assets against the current path and breaks on nested URLs.
  base: '/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
})
