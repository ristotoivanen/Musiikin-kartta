import { defineConfig } from 'vite';
import { area } from './ensikeikka/catalog';

export default defineConfig({
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    // Pelikortti tarvitsee vain kappalemäärän, joten peli ei kuulu harjoittelijan selainkäännökseen.
    __ENSIKEIKKA_SONG_COUNT__: area.gigs.reduce((count, gig) => count + gig.songs.length, 0),
  },
  build: {
    outDir: 'assets/harjoittelija', emptyOutDir: true,
    lib: { entry: 'harjoittelija/main.tsx', formats: ['es'], fileName: () => 'app.js', cssFileName: 'app' },
    sourcemap: true,
  },
});
