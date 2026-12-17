import { fileURLToPath, URL } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 部署到用户站点 https://<用户名>.github.io 时，base 必须为 '/'
// 部署到项目站点 https://<用户名>.github.io/<仓库名>/ 时，改为 '/<仓库名>/'
// 可用环境变量 VITE_BASE 覆盖，例如：VITE_BASE=/repo/ npm run build
const BASE = process.env.VITE_BASE || '/';

// https://vitejs.dev/config/
export default defineConfig({
  base: BASE,
  plugins: [react()],
  server: {
    host: '::',
    port: '8080',
    hmr: {
      overlay: false,
    },
  },
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
  resolve: {
    alias: [
      {
        find: '@',
        replacement: fileURLToPath(new URL('./src', import.meta.url)),
      },
    ],
  },
});
