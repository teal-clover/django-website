import { defineConfig } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  // Root is where your index.html or source lives
  root: path.resolve(__dirname, 'assets'),

  // This MUST match your STATIC_URL exactly
  base: '/static/',

  server: {
    port: 5173,
    strictPort: true,
    // This allows the Django dev server to request files from the Vite server
    cors: true,
    origin: 'http://localhost:5173',
  },

  build: {
    outDir: path.resolve(__dirname, 'static/dist'),
    assetsDir: '',
    manifest: true,
    rollupOptions: {
      input: path.resolve(__dirname, 'assets/js/main.js'),
    },
  },
});