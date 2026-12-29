import type { Metadata } from 'next';
import { getPathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

// Metadatos para buscadores y para compartir (V49 a V52). Next.js fusiona los metadatos de cada
// segmento de forma superficial: si una página define openGraph, sustituye entero al del layout
// (https://nextjs.org/docs/app/api-reference/functions/generate-metadata#merging). Por eso cada
// página construye los suyos con esta función, que comparte la imagen y los datos del sitio.

// P26. metadataBase (layout raíz) completa las URL relativas de canonical, og:url y og:image.
export const SITE_URL = 'https://designtokens101.com';
export const SITE_NAME = 'DesignToken101';

// V52 (cambiada el 2026-10-07): imagen para compartir de 1200 × 630 que entrega Oscar, con tarjeta
// grande en X (summary_large_image). Antes, home-light.png cuadrada con tarjeta summary.
const SHARE_IMAGE = {
  url: '/brand/share.png',
  width: 1200,
  height: 630,
};
// V74: el texto alternativo y el código de Open Graph, por idioma.
const SHARE_ALT: Record<Locale, string> = {
  es: 'Logotipo de DesignToken101 junto a su símbolo en 3D: una esfera verde y dos formas rojas sobre fondo negro',
  en: 'DesignToken101 logo next to its 3D symbol: a green sphere and two red shapes on a black background',
};
const OG_LOCALE: Record<Locale, string> = { es: 'es_ES', en: 'en_US' };

/** V74: la ruta de una página en un idioma: el español, sin prefijo; el inglés, con /en. */
export const localizedPath = (locale: Locale, path: string) => getPathname({ locale, href: path });

/** V74: la misma página en cada idioma, para hreflang. x-default es el español, la fuente (P29). */
export const languageUrls = (path: string): Record<string, string> => ({
  ...Object.fromEntries(routing.locales.map((locale) => [locale, localizedPath(locale, path)])),
  'x-default': localizedPath(routing.defaultLocale, path),
});

/** C20, V49: el <title> de una lección es meta_title (o title) seguido de la marca. */
export const lessonTitle = (frontmatter: { title: string; meta_title?: string }) =>
  `${frontmatter.meta_title ?? frontmatter.title} · ${SITE_NAME}`;

type PageMetadata = {
  title: string;
  description?: string;
  /** Ruta sin idioma: /primitives/spacing. */
  path: string;
  locale: Locale;
};

export function pageMetadata({ title, description, path, locale }: PageMetadata): Metadata {
  const url = localizedPath(locale, path);
  const image = { ...SHARE_IMAGE, alt: SHARE_ALT[locale] };

  return {
    title,
    description,
    // V50: URL canónica de cada página, relativa a metadataBase. V74: cada idioma es canónico y
    // apunta a los demás (https://developers.google.com/search/docs/specialty/international/localized-versions#html).
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales.filter((other) => other !== locale).map((other) => OG_LOCALE[other]),
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
