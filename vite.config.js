import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// Caminho absoluto: com caminho relativo o Vite 5.2 gera o HTML sem a tag <script>
const page = (file) => fileURLToPath(new URL(file, import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Vercel e GitHub Pages (mr-lucasz.github.io) servem na raiz; BASE_PATH sobrescreve se preciso
  base: process.env.BASE_PATH || '/',
  build: {
    rollupOptions: {
      // home comercial da Prumo7 em / e currículo do Lucas em /lucas/
      input: { home: page('index.html'), lucas: page('lucas/index.html') },
    },
  },
})
