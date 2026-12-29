'use client';

import { useLocale, useTranslations } from 'next-intl';
import { getPathname, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cx } from '@/lib/cx';

// Anatomía: proyecto/componentes-v1.md §4.4 y §4.10. Dos enlaces a la misma página en cada idioma (V74).
// - El idioma actual lleva aria-current="true" y un borde (border/accent/strong, border-width/100), para que
//   no se distinga solo por el color (1.4.1, V75). Las demás opciones no llevan borde transparente, como el
//   de Button: con colores forzados se pintaría y volverían a verse iguales.
// - Cada enlace lleva el atributo lang de su idioma (3.1.2) y su nombre completo, que contiene
//   el texto visible ("ES" → "Español"), como pide 2.5.3 Label in Name.
// - Enlaces normales, sin Link: cambiar de idioma recarga la página, así que el servidor pone lang en
//   <html> y Next.js no precarga la otra versión (en ds4agents, en un 404 entraba en un bucle de
//   redirecciones, G50). getPathname da la URL final; el Link de next-intl llevaría a /es/…, que redirige.
// - self-stretch y h-full: el mismo alto que ThemeToggle, que está al lado.

const NAMES = { es: 'Español', en: 'English' };

export function LanguageSwitcher() {
  const t = useTranslations('LanguageSwitcher');
  const current = useLocale();
  const pathname = usePathname();

  return (
    <ul aria-label={t('label')} className="flex gap-100 self-stretch rounded-group bg-neutral-strong p-100">
      {routing.locales.map((locale) => {
        const isCurrent = locale === current;
        return (
          <li key={locale}>
            <a
              href={getPathname({ locale, href: pathname })}
              lang={locale}
              hrefLang={locale}
              aria-label={NAMES[locale]}
              aria-current={isCurrent ? 'true' : undefined}
              className={cx(
                'flex h-full items-center justify-center rounded-control px-200 py-150 type-label-default uppercase focus-ring',
                isCurrent
                  ? 'border-(length:--t101-border-width-100) border-accent-strong bg-neutral-default text-accent-default'
                  : 'text-neutral-subtle hover:bg-neutral-hover hover:text-neutral-default active:bg-neutral-active active:text-neutral-default',
              )}
            >
              {locale}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
