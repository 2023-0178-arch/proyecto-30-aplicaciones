import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' permite publicar en GitHub Pages en cualquier ruta
export default defineConfig({
  plugins: [react()],
  base: './',
})
