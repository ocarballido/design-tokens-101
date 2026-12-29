import type { ComponentPropsWithoutRef } from 'react';

// Sustituye a next/link y al Link de src/i18n/navigation.ts (V74) fuera de Next.js: Claude Design no
// tiene su router ni las rutas por idioma, así que es un enlace normal.
export function Link(props: ComponentPropsWithoutRef<'a'>) {
  return <a {...props} />;
}

export default Link;
