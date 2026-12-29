import { useTranslations } from 'next-intl';
import { TextLink } from '@/components/TextLink';
import { SITE_NAME } from '@/lib/metadata';

// V74: 404 en el idioma de la página, dentro de su layout. El estado HTTP es 404; con el layout raíz en
// [locale], Next.js pinta el contenido en el navegador, no en el HTML inicial.
// V82: el título va con el <title> de React, que lo lleva al <head> (2.4.2). Next.js solo documenta metadata
// en global-not-found (https://react.dev/reference/react-dom/components/title).
export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <div className="flex flex-col gap-200">
      <title>{`${t('title')} · ${SITE_NAME}`}</title>
      <h1 className="type-heading-1 text-neutral-default wrap-break-word">{t('title')}</h1>
      <p className="type-body-default text-neutral-default">
        {t.rich('text', { home: (chunks) => <TextLink href="/">{chunks}</TextLink> })}
      </p>
    </div>
  );
}
