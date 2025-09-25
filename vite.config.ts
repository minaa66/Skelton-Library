import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'AutoSkeletonReact',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.esm.js' : 'index.cjs')
    },
    rollupOptions: {
      external: ['react', 'react-dom']
    },
    sourcemap: true
  },
  plugins: [dts()]
});
