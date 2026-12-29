import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// V74: sirve /… desde /es/… sin cambiar la URL, y redirige /es/… a /….
export default createMiddleware(routing);

export const config = {
  // Todas las rutas salvo /_next, /_vercel (Web Analytics, V69) y los archivos con punto.
  matcher: '/((?!_next|_vercel|.*\\..*).*)',
};
