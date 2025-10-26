// @ts-check
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';
import viteConfig from './vite.config';

export default defineConfig({
  output: 'static',
  integrations: [react()],

  // - vite "server" section has no effect on host/port, even if this setting is amended
  // - it is possible to enable https in `dev` with vite config while running `astro dev`
  // - it is NOT possible to enable https in `preview` with vite config while running `astro preview`,
  // - it is possible to enable https with `vite preview`
  server: ({ command }) => {
    // command === "dev" || "preview"
    return {
      host: 'localhost',
      port: 8081,
      // ... other settings ...
      // --- NO https setting ---
    };
  },

  vite: viteConfig,
});
