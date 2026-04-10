import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../dist',
    loneEntry: 'index.html',
  },
  server: {
    port: 3000,
    open: true,
  },
});