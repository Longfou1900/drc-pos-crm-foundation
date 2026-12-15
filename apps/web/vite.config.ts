import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Proxy keeps web + API on one origin in dev, so the HttpOnly refresh cookie works.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:3000' } },
});
