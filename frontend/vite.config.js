import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5123,
    proxy: {
      '/api': {
        target: 'http://localhost:4000', // El puerto que elijas para el backend
        changeOrigin: true,
      }
    }
  }
})