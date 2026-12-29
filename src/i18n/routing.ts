import { defineRouting } from 'next-intl/routing';

// V74: español e inglés. El español es la fuente (P29) y va sin prefijo, así que sus URL no cambian;
// el inglés va en /en (https://next-intl.dev/docs/routing/configuration#locale-prefix-as-needed).
export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  localePrefix: 'as-needed',
  // Nadie cambia de idioma sin pedirlo: la URL decide, no el navegador.
  localeDetection: false,
  // Sin la cookie NEXT_LOCALE: /privacy dice que la web no usa cookies (V69).
  localeCookie: false,
  // Los idiomas de cada página van en sus metadatos y en el sitemap (lib/metadata.ts).
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
