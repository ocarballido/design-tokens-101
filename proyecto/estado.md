# DesignToken101: Estado

En qué punto está cada frente y qué sigue abierto. **Corto a propósito** (P21): se carga al empezar cada sesión de Claude Code. El detalle de lo hecho (pruebas, cifras, comprobaciones, hallazgos) va en `proyecto/historial.md`, que se lee bajo demanda. Las decisiones van en `proyecto/decisiones.md` (resumen) y `proyecto/decisiones-detalle.md` (texto completo).

**Cómo se actualiza:** al cerrar un bloque, cada sesión (1) añade el detalle con fecha a `historial.md`, (2) cambia aquí su apartado para que diga solo lo que sigue abierto y (3) pone una línea en "Última actualización" (solo la última; las anteriores, al historial).

Última actualización: 2026-12-29, sesión de desarrollo. P29 y V74 a V79: web en español e inglés en la rama `feat/en`, sin subir ni fusionar; selector de idioma en código y en TokensDS; sistema 1.4.0, falta que Oscar publique TokensDS.

---

## Plan general

| Paso | Frente | Qué | Estado |
|---|---|---|---|
| 1-4, 7, 8 | Todos | Bloque 0, especificación, repositorio, esqueleto, tokens a código, componentes y páginas | Hechos (2026-09-30 a 2026-10-03) |
| 5 | Diseño | Variables, componentes y plantillas en Figma | Hecho; al día con el código (D31 a D42) |
| 6 | Contenido | Módulos 1 a 10 en español | Módulos 0 a 10 aprobados (el 10, Conclusiones, el 2026-10-07, T20) |
| 9 | Contenido y desarrollo | Versión en inglés | Hecha en `feat/en` (P29, V74 a V78); falta publicarla |
| 10 | Todos | Lanzamiento (P17, P18, P24) | Lista en "Para la primera versión" |

## Para la primera versión

**Publicada el 2026-10-07** en https://designtokens101.com (P17, P18, P24, P26), con el sistema de referencia en Figma Community. Lo que queda:

1. **Oscar:** vista previa en el Post Inspector de LinkedIn; alta del dominio en Google Search Console (propiedad de tipo Dominio) y envío de `sitemap.xml`; prueba manual en Safari, Firefox y con VoiceOver.
2. **Opcional (Oscar):** reexportar `home-light` y `home-dark` a 880 × 880 (D43, V48; desarrollo cambia las medidas); comprobar si `designtoken101.com` está libre y redirigirlo; prueba con Starter (si se hace, contenido lo añade a "Archivos de Figma").

Fuera de la primera versión, salvo que Oscar decida otra cosa: el glosario y la página de errores frecuentes (T1; ninguna lección los promete). Las herramientas de escalas y de normalización (T8, T21) están en `main` desde el 2026-10-08.

## Aplicar la guía de ds4agents (P28)

**Estado:** documentos del proyecto en `proyecto/`; `docs/` libre para la documentación del sistema (2026-10-21).

**Fase 1, auditoría del piloto (G25): terminada** (2026-10-21). Oscar decidió categorías, estados y las diferencias del inventario (`docs/inventory.md`); cada diferencia dice en qué fase se resuelve.

**Fase 2, preparar Figma: terminada** (2026-10-21, D64). Resultado en `docs/inventory.md` ("Ready for AI" y scorecard).
- Fuera del piloto, sin hacer: las descripciones de los componentes anidados (`Icon`, `IconButton`, `TableCell`, iconos `li:*`) siguen con el formato anterior y llegan así al agente.

**Fase 3, Tokens (D65): hecha** (2026-10-21). Pendientes de la fase 3 comprobados (`docs/inventory.md`): las descripciones de token no llegan por el MCP de Figma, sino por el repositorio.

**Fase 4, documentar: terminada** (2026-10-22, D67). `docs/` con fundamento de color, cinco componentes, dos patrones, voz y tono y reglas; guidelines generadas desde `docs/` y subidas a TokensDS; `npm run docs:check` en CI; línea "Docs:" y enlace de documentación en Figma. Scorecard: media 2,25 (`docs/inventory.md`).

**Fase 5, Code Connect: terminada** (2026-10-22, D68 a D71). Plantillas `.figma.ts` de los seis componentes del piloto y de AnnotatedCode, los 26 iconos con un archivo batch, publicadas por Oscar y comprobadas con `get_code_connect_map`. Scorecard: Vínculo con el código a 3, media 2,63 (`docs/inventory.md`).
- **Pendiente:** el mapa de Code Connect de un marco devuelve iconos sueltos (`<ChevronDown />`, `<Moon />`…) dentro de componentes no conectados (sidebar, selector de tema).
- **Sigue igual:** la regla de capas (`docs/rules/rules-tokens.md`) no llega al agente por el MCP de Figma, solo por el repositorio.

**Fase 6, la capa de agente: terminada** (2026-11-01, D73 a D77; el Project no se aplica, D77). D75: sistema de diseño DesignToken101 con los cinco componentes del piloto, subido con `/design-sync` a la web independiente (https://claude.ai/design/p/ac9cc2fa-08a7-44ac-870d-c3fc6cabb398; cómo resincronizar, en `.design-sync/NOTES.md`). D76: **movido a Claude el 2026-11-01** (Oscar), después de la `/design-sync` del mismo día (`@kind other` sin los `@property` desde V62, `Takeaways` en JSX y fila de espaciado de la cabecera corregida; detalle en `historial.md`). Los avisos del panel de la izquierda de claude.ai/design no cambiaron, aunque `_ds_manifest.json` sí tiene las categorías (aviso conocido en `.design-sync/NOTES.md`).
- Prueba en Claude (2026-11-01): `Takeaways` sale bien a la primera y, con V63 llevado a Claude con "Move again", la página de lección sale sin menú lateral.
- Primera prueba con Claude Code (capítulo 6 de ds4agents, 2026-11-01): una sesión sin contexto cargó `build-ui`, siguió `docs/patterns/lesson-page.md`, se paró antes de cambiar el temario y, tras la respuesta, escribió una lección que sigue la receta y compila. La rama `prueba/cap6-claude-code` se borró el 2026-11-02. Detalle en `historial.md`.
- **V71, primera `/design-sync` con el flujo nuevo: hecha** (2026-12-29), en https://claude.ai/artifact/VNWmTKHtmvB8X63frv96j9. Llegan a Claude `color.md` ("Light y Dark") y la versión 1.3.1. Pasos y coste, en `.design-sync/NOTES.md`. **No borrar el sistema en Claude para volver a moverlo:** puede que no se pueda mover otra vez.
- **Pendiente (Oscar):** ver en Claude la página de componentes (fuentes de Google Fonts) y la plantilla "Página de lección", corregida a mano ese día y probada solo en local.

**Fase 7, evaluación: terminada** (2026-11-02). D78: `CHANGELOG.md` con la versión 1.3.0 de todo el sistema. D79 y V64: primera tanda, un intento por tarea, con 3 en los nueve (`evals/evals.md` y `evals/puntuacion-tanda-1.md`). V65: sin intentos 2 y 3 ni E08, porque cada tanda gasta cerca de un 80 % de una ventana de cinco horas de Claude. `CONTRIBUTING.md` con el proceso y la Definition of Done, adaptados a D05, D68, D69, D75, D77 y P13; scorecard repetida en `docs/inventory.md`: media 2,88 (Gobernanza de 1 a 3; en la auditoría, 1,50). La guía pide tres intentos por tarea; V65 se queda en uno.
- **Decidido (V66, V67):** las dos propuestas de `CONTRIBUTING.md` y los hallazgos de la tanda (`evals/evals.md`, "Decidido"). Para la próxima tanda, con la próxima versión MINOR: regresión con estas nueve, tareas más difíciles, E08 y la comparación sin la capa de agente (V73).
- **Destinos de 1.3.0:** TokensDS publicado con la nota "1.3.0" (D64, D67 y V68) y `components.md` regenerado subido a las guidelines (Oscar, 2026-11-02). El paquete de Claude dirá la versión vigente (1.3.1 desde V70) con el próximo cambio del sistema en Claude (V67).

## Web en inglés (P29, V74 a V79)

**Estado:** terminada en la rama `feat/en`, en local. Detalle en `historial.md`; seguimiento, glosario y dudas del original en `proyecto/traduccion-en.md`.

- **Oscar:** revisar la web en los dos idiomas y dar permiso para subir la rama y fusionarla.
- **Oscar:** revisar `LanguageSwitcher` en TokensDS y publicar la librería con la nota "1.4.0 · Selector de idioma en la cabecera (V78)."
- **Oscar, sin decidir:** corregir en español (y en inglés) los errores del original anotados en `traduccion-en.md`; plantilla de issue también en inglés (P25).
- **Oscar, sin decidir (V79):** las lecciones de accesibilidad presentan el selector de tema como único caso de 1.4.1 aceptado; ahora el de idioma es el segundo.
- **Al publicar:** copiar `docs/patterns/lesson-page.md` a ds4agents (D72); comprobar en producción `/en`, el sitemap y `ci.yml`; `/design-sync` con la 1.4.0 (V71). La próxima tanda de evaluaciones estaba prevista con esta versión (V67, V73).
- **Sin probar:** Safari, Firefox y lector de pantalla.

## Contenido

**Estado:** módulos 0 a 10 aprobados (P23, P24 y T20 reflejados; detalle en `historial.md`). `how-this-site-was-made` enlaza los issues (P25) y "Archivos de Figma" (P18) está publicada; las dos, compiladas y comprobadas por desarrollo el 2026-10-07.

**Pendiente**
- **Glosario y página de errores frecuentes** (Recursos, T1). Candidatos ya reflejados en las lecciones: la exportación no conserva los alias (paso 7); opacidad en float32 (V31); renombrar o duplicar sin cambiar el code syntax (V33); interlineado leído como píxeles (D01); `font-family: Inter` frente a `next/font` (V13); `border` sin valor (V14); la negrita de un fragmento rompe el estilo de texto (D17); modo elegido en un componente principal (`apply-modes`).
- **Herramientas (T8, T21 a T25):** lógica hecha y probada (`tools/scales.mjs`, `tools/figma-to-dtcg.mjs`, `tools/zip.mjs`, `tests/`); páginas (`content/es/98-tools/`), textos de la interfaz (`messages/es.json`, `ToolScales` y `ToolNormalize`) y componentes, en `main` desde el 2026-10-08. Sin code syntax en el archivo (T25). Pruebas 4 y 5 hechas (`investigacion-herramientas.md` §7): "Importar en Figma" rehecho y enlaces desde las cinco lecciones, en `main` el 2026-10-08. Guion de pruebas manuales en `proyecto/pruebas-herramientas.md`, con los archivos en `tests/manual/` (Oscar). Corregido el 2026-10-08: una variable en varios modos contaba varias veces en las decisiones de tipo, y el resumen dice "Tokens no exportados". 
- **Sin verificar, y por eso no se afirma en el contenido (P14):** si Figma exporta las variables Timing y Easing en DTCG y en qué unidad; qué `colorSpace` exporta una variable escrita en oklch; qué ve un archivo que usa la biblioteca cuando un semántico apunta a un primitivo oculto; si un estilo de texto creado desde un texto con variables las conserva.
- **Observación de desarrollo, sin decidir (2026-11-01):** `03-relations/07-direct-values.mdx` dice "DesignToken101 no tiene tokens de opacidad", pero existe `opacity/inactive`, solo de código (C27, `06-figma-to-code/03-code-only-tokens`). Lo señaló la prueba con Claude Code del capítulo 6 de ds4agents. Probablemente quiere decir "en Figma"; lo decide Oscar.
- **Observación de desarrollo, sin decidir:** la tabla de `text-contrast` ("los más justos") no incluye `text/danger/default` sobre `background/danger/subtle` (5,75 en Light). `danger` no se usa todavía (S31).

**Pendiente de reflejar en el contenido**
- **D78:** `08-final-exercise/02-version-the-system.mdx` ("La API pública de un sistema de tokens") dice que la API pública de DesignToken101 son los nombres de sus tokens (S36). Desde 1.3.0 incluye también los componentes, sus props y las reglas escritas, y las versiones están en `CHANGELOG.md`. La lección trata de sistemas de tokens (P10): decidir si se cambia y cómo.
- **P18, diseño de partida:** cuando exista, añadirlo a "Archivos de Figma" y enlazarlo desde el ejercicio del módulo 1 ("Qué necesitas").
- **S21 y D12 a D14:** el contraste de la tabla semántica y por estado (módulo 7). Comprobar que está todo reflejado al revisar el módulo.
- **V49 a V52:** si "Cómo se hizo esta web" cuenta la parte técnica, los metadatos (`meta_title`, canónicas, sitemap y Open Graph).
- **V01:** para "Cómo se hizo esta web" (plugins de MDX con Turbopack).

## Diseño

**Estado:** archivo TokensDS al día con el código (D31 a D39) y con lo de la primera versión (D40 a D42: C19, enlace del pie y portada). Detalle en `historial.md` y `proyecto/entrega-diseno.md` §3.10.

**Pendiente**
- **Herramientas (T22, D44 a D60):** componentes y diez plantillas en Figma, al día con C21, C23, C24, C29, C31, T24, V54 y V55 (`entrega-diseno.md` §3.11 y §3.12). Abierto:
  - **Oscar:** revisar las plantillas (D51), como hizo con los componentes (D56).
- **Archivo de referencia (P16, D37, D38):**
  - Hecho (2026-10-07): nombre "DesignToken101: Reference system" (Oscar); texto de Community aprobado; versión, fecha y enlace en Read me (sesión de contenido, en la copia y en TokensDS: "Versión 1.0.0, publicada en octubre de 2026. Web del curso: designtokens101.com", con enlace, sin el `Callout` `pending`); licencia revisada (CC BY 4.0 la pone Figma; Lucide con su aviso en Read me; fuentes OFL no van dentro del archivo); frase de `body/small` comprobada (la dice la ayuda de Figma, "Modes for variables", y la cita `name-constraints`).
  - Hecho por Oscar (2026-10-07): captura del panel de variables (Semantic color, Light y Dark), imágenes de Community exportadas y página "Community images" borrada.
  - **Publicado en Community el 2026-10-07:** https://www.figma.com/community/file/1689691616219413490 (Education → Design tutorials). Sin prueba con Starter: la página "Archivos de Figma" no dice qué ve ese plan (P14).
  - La referencia no se edita: un cambio se hace en TokensDS y se vuelve a duplicar al publicar (D38).
- **P24 en Figma: hecho (comprobado con la API de plugins el 2026-10-07, solo lectura).** Sin selector de idioma en ninguno de los dos archivos (de vuelta en TokensDS desde V78); descripción de `color/background/neutral/strong` y textos de Semantics (Light y Dark) corregidos. `Semantic color` reexportada, en el repositorio y generada (2026-10-07).
- **Descripciones de `neutral/hover` y `border/accent/strong`:** cambiadas en Figma, reexportadas y generadas (2026-10-07). Sin comprobar desde desarrollo: el texto de las tablas de Semantics (Light y Dark) en TokensDS y en la copia de referencia, que no sale en la exportación.
- **Diseño de partida (P16, P18):** cuando estén cerrados los módulos 9 y 10; incluye al menos un botón con estados dibujado con valores sueltos (T17).
- **Imagen de la portada (D43):** exportar los dos PNG (punto 1 de "Para la primera versión").
- **V69 y V70 (2026-11-19):** línea `Privacy` en `SiteFooter` de TokensDS, hecha por desarrollo (`entrega-diseno.md` §3.14). **Oscar:** revisarla; si la 1.3.1 no se publicó, sale con la 1.4.0. Al volver a duplicar el archivo de referencia de Community (D38), llevará el pie nuevo.
- **S38 (2026-10-09):** los breakpoints son solo de código y la versión 1.1.0 no cambia nada de Figma, así que el archivo de referencia sigue en 1.0.0 (lo dice "Archivos de Figma"). Comprobar si alguna página de TokensDS lista los tokens de código; si los lista, añadir los breakpoints.

## Desarrollo

**Estado:** la web funciona en Light, Dark y system, en móvil y escritorio, con los módulos 0 a 10 y las dos herramientas compilados y comprobados (último build: 2026-12-29, V74). Detalle de cada comprobación en `historial.md`.

**Portada (V47)**
- **Oscar:** decidir si se reexportan las imágenes a 880 × 880 (las de ahora, 440 × 441, se ven a media resolución en pantallas de alta densidad, V48) y revisar la portada en el navegador, en Light, Dark, móvil y escritorio; también el texto de `title` y `description` (propuesta de desarrollo, V47).

**Pendiente o sin verificar**
- **`CodePreview` (V60, 2026-10-21):** visto en Chrome; falta Safari y Firefox, oír las pestañas con lector de pantalla y que Oscar lo revise en el navegador. Ninguna lección lo usa: para verlo hay que marcar un bloque markdown con `preview`. Los tres puntos de V60, cerrados (V68): `stable`. Diseño: añadir el componente a `entrega-diseno.md`.
- **`AnnotatedCode` (V56, 2026-10-09):** visto en Chrome a 1440 y 320 px, Light y Dark; falta Safari y Firefox, oír "nota 1" con lector de pantalla y que Oscar lo revise en el navegador.
- **Herramientas (2026-10-08, detalle en `historial.md`):** probadas en Chrome 154 con Playwright, también con C21 a C31; falta la prueba manual en Safari y Firefox (subida de carpeta y .zip, decisiones, descargas) y con lector de pantalla; en Generar escalas, también el clic en la pista del deslizador (C23, 2.5.7) y su estilo propio (C29) y el pulso (C30) en cada navegador. V54 y V55 (2026-10-09): vistas en Chrome; falta Safari y Firefox (subgrid) y oír el `Callout` del aviso con lector de pantalla. Sin revisar por Oscar en el navegador.
- **Dominio canónico: resuelto el 2026-10-07 con la opción (a).** En Vercel, `designtokens101.com` sirve producción y `www` redirige a él (308); coincide con la canónica, `og:url` y el sitemap.
- **Imagen para compartir (V52):** `share.png` y tarjeta grande en producción, comprobadas en el `<head>` el 2026-10-07. Oscar: vista previa en LinkedIn (después de resolver el dominio canónico) y alta del sitemap en Google Search Console.
- Despliegue en Vercel con Node 24.x (V53): termina sin errores (commit `8111f6a`), con lo que `next/font/google` descarga las fuentes en Vercel. Sin leer el log del build (sin CLI de Vercel en esta sesión).
- Prueba manual, con lector de pantalla y en Safari y Firefox (también el pie y `/privacy`, V69).
- **Vercel (V69), sin verificar:** si los datos de Web Analytics son "Customer Data" o "Service-Generated Data" de su DPA y cuánto los conserva. Oscar no lo preguntará; `/privacy` no lo afirma.
- `npm` bloquea el `postinstall` de `@swc/core` (dependencia de next-intl); el build funciona sin él.
- **Dominio `designtokens101.com` (P26):** funcionando desde el 2026-10-07.
