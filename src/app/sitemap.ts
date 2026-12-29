import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { getLessons, lessonHref } from '@/lib/content';
import { languageUrls, localizedPath, SITE_URL } from '@/lib/metadata';

// V51: /sitemap.xml con la portada y todas las lecciones
// (https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap).
// V74: una entrada por página e idioma, cada una con la lista de todos sus idiomas
// (https://developers.google.com/search/docs/specialty/international/localized-versions#sitemap).
// Sin priority ni changefreq: Google los ignora. Sin lastmod: Google solo lo usa si es exacto, y
// lastReviewed es la fecha de revisión de las fuentes, no la del último cambio de la página
// (https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (path: string) => new URL(path, SITE_URL).href;
  const paths = ['/', ...getLessons(routing.defaultLocale).map(lessonHref)];

  return paths.flatMap((path) => {
    const languages = Object.fromEntries(Object.entries(languageUrls(path)).map(([key, url]) => [key, absolute(url)]));
    return routing.locales.map((locale) => ({ url: absolute(localizedPath(locale, path)), alternates: { languages } }));
  });
}
