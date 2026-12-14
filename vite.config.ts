import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Static site: `npm run build` writes everything to dist/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { target: 'es2022', assetsDir: 'static', assetsInlineLimit: 0 }, // no data: URIs, keeps the CSP strict
});
