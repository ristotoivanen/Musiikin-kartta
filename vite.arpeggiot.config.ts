import { defineConfig } from 'vite';
// Arpeggiot P0 -prototyypin oma käännös. Se käyttää harjoittelijan Board-, ääni- ja musiikkimoduuleja
// muuttamatta Kitaraharjoittelijan käännöstä (assets/harjoittelija, vite.config.ts).
export default defineConfig({
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'assets/arpeggiot', emptyOutDir: true,
    lib: { entry: 'harjoittelija/arpeggio/main.tsx', formats: ['es'], fileName: () => 'app.js', cssFileName: 'app' },
    sourcemap: false,
  },
});
