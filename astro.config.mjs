import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// SITE_TARGET=au → build de pablokohler.com.au (solo inglés). Ver src/site-target.ts.
const isAU = process.env.SITE_TARGET === 'au';

export default defineConfig({
  site: isAU ? 'https://pablokohler.com.au' : 'https://pablokohler.com',

  // Todas las URLs terminan en "/" (coincide con el sitemap, los enlaces internos, el canonical y vercel.json).
  trailingSlash: 'always',

  // El redirect "/" → "/es/" y todos los redirects 301 de las URLs viejas de
  // WordPress viven en vercel.json (301 reales a nivel de edge, no meta-refresh).
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: true,
    },
  },

  // En AU el español no se publica: se excluye del sitemap (y vercel.json lo redirige a /en/).
  // El blog está vacío (noindex): fuera del sitemap hasta que haya artículos. Quitar `/blog/` de este filtro al publicar el primero.
  // /eric/ es una página privada para un cliente (noindex): tampoco va en el sitemap.
  // /pantry/ es una herramienta privada de un viaje (noindex): tampoco va en el sitemap.
  // Los casos en inglés del .com tienen su canónica en el .com.au: solo van en el sitemap del .com.au.
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/blog/') && !page.includes('/eric/') && !page.includes('/pantry/') && !(isAU && page.includes('/es/')) && !(!isAU && page.includes('/en/cases/')),
    }),
  ],
});
