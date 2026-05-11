import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Menjembatani fetch('/api/...') ke server backend
      '/api': {
        target: 'http://localhost:5000', // Ganti 5000 dengan port backend kamu
        changeOrigin: true,
      },
    },
  },
});