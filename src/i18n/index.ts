/**
 * Localization helpers. Routing is Astro's built-in i18n (astro.config.mjs):
 * English (default) lives at "/", every other locale under "/<lang>/".
 * To add a language: add its dictionary (typed `Dict`), list it in LANGS,
 * LANG_NAMES and astro.config.mjs, and add src/pages/<lang>/index.astro.
 */
import { en, type Dict } from './en';
import { sk } from './sk';

export type Lang = 'en' | 'sk';
export const LANGS: Lang[] = ['en', 'sk'];
export const DEFAULT_LANG: Lang = 'en';

/** Language names in their own language (switcher labels for screen readers). */
export const LANG_NAMES: Record<Lang, string> = { en: 'English', sk: 'Slovenčina' };

const dicts: Record<Lang, Dict> = { en, sk };

export function getDict(lang: Lang): Dict {
  return dicts[lang];
}

/** Path of `path` (an unprefixed path such as "/") in `lang`: "/" → "/sk/". */
export function localizedPath(lang: Lang, path = '/'): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return lang === DEFAULT_LANG ? p : `/${lang}${p}`;
}
