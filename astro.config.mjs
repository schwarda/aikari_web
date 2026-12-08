// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aikaristudio.com',
  output: 'static',
  trailingSlash: 'ignore',
  // English at "/", Slovak at "/sk/". /privacy, /support and /terms are static
  // files in public/ and keep their URLs (App Store links).
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', sk: 'sk' } },
      // Static files in public/ are not routes, so they are listed by hand.
      customPages: ['https://aikaristudio.com/privacy', 'https://aikaristudio.com/support', 'https://aikaristudio.com/terms'],
    }),
  ],
  i18n: {
    locales: ['en', 'sk'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
