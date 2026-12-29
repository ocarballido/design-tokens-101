import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

// Link añade el prefijo del idioma de la página; usePathname lo quita.
export const { Link, usePathname, getPathname } = createNavigation(routing);
