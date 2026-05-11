import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <--- Ovo dodaj

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // <--- I ovo
  ],
})