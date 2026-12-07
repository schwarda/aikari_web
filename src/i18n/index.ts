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

/**
 * Slovak typography: a one-letter word (a, i, k, o, s, u, v, z) must not end
 * a line, and a number stays with its unit ("10 %", "15 minút"). Both are
 * joined to the next word with a no-break space (U+00A0). Idempotent: \s also
 * matches U+00A0, so running it twice changes nothing. Hand-split lines (the
 * Studio heading) are never affected: a letter at the very end of a string has
 * no following space to replace.
 */
const NBSP = '\u00A0';
export function slovakTypography(s: string): string {
  return s
    .replace(/(?<=^|[\s(„])([aikosuvzAIKOSUVZ])\s+/g, `$1${NBSP}`)
    .replace(/(\d)\s+(?=%|\p{L})/gu, `$1${NBSP}`);
}

/** Applies `fix` to every string in `v` (objects and arrays, recursively). */
function mapStrings<T>(v: T, fix: (s: string) => string): T {
  if (typeof v === 'string') return fix(v) as T;
  if (Array.isArray(v)) return v.map((x) => mapStrings(x, fix)) as T;
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, mapStrings(x, fix)])) as T;
  }
  return v;
}

// Computed once per build: getDict always hands out the same fixed object.
// `meta` (title, description, og:locale) goes into <meta> tags, where a raw
// U+00A0 is pointless, so it is left untouched.
const dicts: Record<Lang, Dict> = { en, sk: { ...mapStrings(sk, slovakTypography), meta: sk.meta } };

export function getDict(lang: Lang): Dict {
  return dicts[lang];
}

/** Splits a label into Latin text and the Japanese marks 愛 / 怒り, so only the
 *  marks get lang="ja": `[{ text: '愛', ja: true }, { text: ' Ai - love', ja: false }]`. */
export function jaParts(s: string): { text: string; ja: boolean }[] {
  return s.split(/(愛|怒り)/).filter(Boolean).map((text) => ({ text, ja: text === '愛' || text === '怒り' }));
}

/** Path of `path` (an unprefixed path such as "/") in `lang`: "/" → "/sk/". */
export function localizedPath(lang: Lang, path = '/'): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return lang === DEFAULT_LANG ? p : `/${lang}${p}`;
}
