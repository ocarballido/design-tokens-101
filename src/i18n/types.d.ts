import type { routing } from './routing';

// Los idiomas de next-intl (useLocale, getLocale, Link) tienen el tipo de routing.ts
// (https://next-intl.dev/docs/workflows/typescript#locale).
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
  }
}
