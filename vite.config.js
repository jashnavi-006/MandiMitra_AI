import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/MandiMitra_AI/',
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});
