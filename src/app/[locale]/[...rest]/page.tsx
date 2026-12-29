import { notFound } from 'next/navigation';

// V74: con el layout raíz en [locale], una URL que no existe no tendría layout. Esta ruta la recoge y
// muestra el 404 con la cabecera, el sidebar y el pie, como hasta ahora.
export default function CatchAll() {
  notFound();
}
