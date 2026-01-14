import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import DefineOptions from 'unplugin-vue-define-options/vite'

export default defineConfig({
  plugins: [
    vue(),
    DefineOptions(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
