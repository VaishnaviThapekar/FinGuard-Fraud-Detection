import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api/v1/ml': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/api/v1/rag': {
        target: 'http://localhost:8001',
        changeOrigin: true,
      },
      '/api/v1/llm': {
        target: 'http://localhost:8002',
        changeOrigin: true,
      },
      '/api/v1/ocr': {
        target: 'http://localhost:8003',
        changeOrigin: true,
      },
      '/api/v1/alerts': {
        target: 'http://localhost:8085',
        changeOrigin: true,
      },
      '/api/v1/webhook': {
        target: 'http://localhost:8085',
        changeOrigin: true,
      },
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      '/socket.io': {
        target: 'http://localhost:8085',
        ws: true,
      },
    },
  },
});
