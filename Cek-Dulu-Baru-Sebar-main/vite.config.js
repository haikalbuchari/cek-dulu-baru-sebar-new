import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Dev: teruskan /api ke backend lokal (npm run dev:all).
  server: { proxy: { '/api': 'http://localhost:4000' } },
})
