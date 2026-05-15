import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // GitHub Pages 部署时，仓库名即为 base 路径
  // 如果仓库叫 ar-book，则 base 为 '/ar-book/'
  // 如果使用自定义域名，则 base 为 '/'
  base: process.env.GITHUB_PAGES ? '/ar-book/' : '/',
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  build: {
    // MindAR 库较大，提高警告阈值
    chunkSizeWarningLimit: 1500,
  },
})
