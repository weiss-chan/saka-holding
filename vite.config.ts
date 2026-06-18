import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/saka-holding/', // <--- ЭТА СТРОЧКА ДОБАВЛЯЕТСЯ!
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        additionalData: `
          @use "@/assets/styles/mixins" as *;
          @use "@/assets/styles/variables" as *;
        `
      }
    }
  }
})