import { defineConfig } from 'vite';

export default defineConfig({
  // avioratravista.com serves the site from the root. To host it under a sub-path, set BASE_PATH (e.g. /aviora-travista/).
  base: process.env.BASE_PATH || '/',
  worker: { format: 'es' },
  build: {
    // the MapLibre chunk (~300 kB gzipped) is lazy-loaded only near the Track My Tour map
    chunkSizeWarningLimit: 1200,
  },
});
