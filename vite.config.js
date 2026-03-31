import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Base relativa para que funcione en GitHub Pages sin depender del nombre del repositorio.
export default defineConfig({
  plugins: [vue()],
  base: './'
})
