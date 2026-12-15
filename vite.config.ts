import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// La compilación deja la salida en docs/ porque GitHub Pages publica esa
// carpeta. La base es el nombre del repositorio, que es la ruta desde la
// que el navegador pide los archivos.
export default defineConfig({
  plugins: [react()],
  base: '/erick151991-sketch-aptc106_s11_tallercontrol/',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
});
