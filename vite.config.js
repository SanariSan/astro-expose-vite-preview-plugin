import { vitePluginAstroPreview } from 'astro/internal/vite-plugin-astro-preview';
import { defineConfig } from 'vite';
import mkcert from 'vite-plugin-mkcert';

const isDevOrPreview = process.argv.includes('dev') || process.argv.includes('preview');

export default defineConfig({
  // replicated setting from astro config
  appType: 'mpa',

  plugins: [
    isDevOrPreview ? mkcert() : null,
    // exposed internal preview pluging that provides expected routing behavior
    vitePluginAstroPreview({
      config: {
        outDir: new URL('./dist/', import.meta.url),
        base: '/',
        trailingSlash: 'ignore',
      },
    }),
  ],

  server: {
    // has no effect on `astro dev`, needs to be configured in `astro.config server`
    // ---
    // host: 'localhost',
    // port: 8081,
    // ---

    // `vite-plugin-mkcert` sets https settings here, unless explicit `false` is passed
    // works with `astro dev`
    https: true,
  },

  preview: {
    // has no effect on `astro preview`, needs to be configured in `astro.config server`
    // stated here for `vite preview` to pick up serving details and match `astro.config server`
    // ---
    host: 'localhost',
    port: 8081,
    // ---

    // `vite-plugin-mkcert` sets https settings here, unless explicit `false` is passed
    // DOES NOT with `astro preview`, works with `vite preview`
    https: true,
  },

  build: {
    sourcemap: isDevOrPreview,
    minify: !isDevOrPreview,
    outDir: 'dist',
    emptyOutDir: true,
  },

  publicDir: 'public',
});
