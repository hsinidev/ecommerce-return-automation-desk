import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: {
    port: 5209,
    strictPort: true,
  },
  build: {
    outDir: 'dist/web',
    emptyOutDir: true,
  },
});
