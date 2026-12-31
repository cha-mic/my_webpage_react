import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // GitHub Pages の公開パス
  base: '/my_webpage_react/',
  plugins: [react()],
  build: {
    // GitHub Pages が docs/ を公開しているため、ビルドのたびに作り直す
    outDir: 'docs',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
