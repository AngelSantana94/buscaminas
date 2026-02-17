import { defineConfig } from 'vite';

export default defineConfig({
  base: '/buscaminas/',
  plugins: [],
  test: {
    globals: true,      // Permite usar describe, it, expect sin importarlos cada vez
    environment: 'jsdom', // Simula el navegador para que 'document' exista
  },
});