import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Site de usuário (AntonioPassetoA.github.io) é servido na raiz, então base = '/'
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
})
