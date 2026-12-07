// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aikaristudio.com',
  output: 'static',
  trailingSlash: 'ignore',
  // English at "/", Slovak at "/sk/". /privacy, /support and /terms are static
  // files in public/ and keep their URLs (App Store links).
  i18n: {
    locales: ['en', 'sk'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
