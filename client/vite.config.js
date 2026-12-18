import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // В разработке запросы на /api уходят на Express (порт 3001)
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
