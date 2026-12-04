import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/**
 * Host canónico: el apex. `www` redirige con 301 (deploy/nginx/marpi-prod.conf).
 * Mismo patrón que alisotec-web y stelliscorp-web.
 */
const SITE = process.env.SITE_URL || 'https://representacionesmarpi.com';

export default defineConfig({
  site: SITE,
  // `OUT_DIR` lo usa deploy/publish.sh para construir en releases/<fecha>
  // en vez de borrar el directorio que nginx está sirviendo.
  outDir: process.env.OUT_DIR || './dist',
  trailingSlash: 'never',
  build: { format: 'directory' },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
