import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  base: '/pixi-to-skia/',
  plugins: [react()],
  optimizeDeps: {
    include: ['canvaskit-wasm'],
  },
});
