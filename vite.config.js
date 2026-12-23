import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// The game is tiny and self-contained, so we bundle everything (JS, CSS and
// images) into a single portable index.html. That works when opened directly
// from disk (`file://`) as well as from any static host.
export default defineConfig({
  base: './',
  plugins: [viteSingleFile()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    // Inline every asset as a data URI so nothing external is required.
    assetsInlineLimit: 100 * 1024 * 1024,
    chunkSizeWarningLimit: 100000,
  },
});
