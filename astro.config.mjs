import { defineConfig } from 'astro/config';

// Schimbă `site` cu domeniul real (ex. https://elevate.md) înainte de lansare.
export default defineConfig({
  site: process.env.SITE_URL || 'https://elevate-site-339.pages.dev',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', assets: 'assets' },
});
