# Notas de /design-sync (Claude Design)

Primera sincronización: 2026-10-23, en la web independiente claude.ai/design (proyecto ac9cc2fa-08a7-44ac-870d-c3fc6cabb398), que cerró el 14 de diciembre de 2026. **Movido a Claude el 2026-11-01 (D76).**

**Cómo llega ahora un cambio a Claude (V71):** `/design-sync` publica directamente en Claude, en un artifact de tipo Design System ([Claude Code: Sync a design system from your repository](https://code.claude.com/docs/en/artifacts#sync-a-design-system-from-your-repository)). **Primera vez con este flujo: 2026-12-29**, con Claude Code 2.1.358, en el artifact [DesignToken101](https://claude.ai/artifact/VNWmTKHtmvB8X63frv96j9). El destino queda en `.design-sync/artifact.json`, así que no vuelve a preguntarlo. Antes de esa sincronización Oscar hizo una copia: «DesignToken101 (Copy)», que no se sincroniza.

La primera vez pidió el enlace del artifact, que está en Claude: Settings → Capabilities, **Manage** junto a Design systems (o Settings → Design systems, si no aparece allí). Como no se puede deshacer, conviene hacer una copia (**Duplicate**, en el menú del título) antes de un cambio grande.

Desde entonces, la página del artifact es de solo lectura: se cambia el código y se repite `/design-sync`.

**No borrar el sistema en Claude para volver a moverlo.** Estas notas lo proponían hasta el 2026-12-29. Se pierden el enlace, los comentarios y los cambios hechos en Claude, y puede que no se pueda mover otra vez ([Claude Help: Move from standalone Claude Design to Claude](https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude)).

## Sincronizar con el flujo actual

1. `node .design-sync/pilot/build.mjs` (crea `.cache/dist/`).
2. En `.ds-sync/`, con los scripts de la skill: `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm i esbuild ts-morph @types/react playwright@1.48.2`. Esa versión de Playwright usa el Chromium 1140 que ya está en `~/Library/Caches/ms-playwright`; con otra habría que descargar navegador.
3. `node .ds-sync/resync.mjs --config .design-sync/config.json --node-modules ./node_modules --entry .design-sync/.cache/dist/index.js --out ./ds-bundle`. La primera vez no había registro y verificó los cinco componentes. Ahora el artifact tiene `project/_ds_sync.json`, y la skill dice cómo usarlo de ancla (`artifact-publish.mjs anchor`, `--remote`).
4. `artifact-publish.mjs plan`, los envíos y `check`, hasta `[CLEAN]`. Los avisos `[NEEDS_ANSWERS]` son el paso normal en que pide la lista de archivos, no un error.

**Coste.** Claude tiene que leer entero cada archivo antes de enviarlo. La primera vez fueron 21 archivos y 1,5 MB, unos 761.000 tokens, casi todos por `components/lib/react.js` (React 19.3.0 en modo desarrollo, 1,2 MB). Solo se envía lo que cambia: React no vuelve a enviarse mientras no cambie. La segunda (2026-12-29, sistema 1.4.0) fueron 6 archivos y 154 KB, unos 78.000 tokens, casi todos por `components/bundle.js`. **Al subir la versión de React hay que contar otra vez con ese coste.** No se puede reducir: la skill prohíbe modificar `lib/emit.mjs` y `lib/bundle.mjs`, que son los que lo empaquetan, y React 18 no sirve, porque `Button` recibe `ref` como prop.

**Qué ya no se usa:** `projectId` de `config.json` (proyecto de la web cerrada), `DesignSync get_file`, `_ds_manifest.json` y los avisos del panel de la izquierda. Lo que se dice de `@kind` y de `_ds_manifest.json` más abajo es de la web cerrada; no se ha comprobado si el flujo actual usa `/* @kind other */`.

**Qué hay en el artifact que no sale de este repositorio:** `assets/notes/`, `migration-map.json` y `manifest.json` (de la mudanza; describen la estructura anterior) y la plantilla `templates/lesson-page/`, creada en Claude. Su `ds-base.js` se corrigió a mano el 2026-12-29 (excepción a V71, aprobada por Oscar) para cargar `components/bundle.css` y `components/bundle.js`. `/design-sync` no toca la plantilla: si cambian esas rutas, hay que volver a corregirla. Al abrirla sale un error de consola (`Cannot set properties of undefined (setting 'jsx')`), que ya salía antes: el script se ejecuta una vez antes de que esté React y se vuelve a cargar después.

## Alcance

- Solo el piloto de `docs/inventory.md` (decisión de Oscar): Button, TextField, Callout, Takeaways y CodeBlock (CodePreview es CodeBlock con `preview`). Para añadir un componente: exportarlo en `pilot/index.tsx`, escribir su vista previa en `previews/` y su documento en `docs/components/`.
- Sin navegación (V63): `guidelines/lesson-page.md` pide `Sidebar`, `SiteHeader`, `LessonHeader`, `PageNav` y `SiteFooter`, que no están en el paquete, y el agente se inventaba el menú. La cabecera (`conventions.md`, "Página de lección: solo la columna de contenido") le dice que no los dibuje. Si algún día se añaden al paquete, quitar ese apartado; `Sidebar` y `MobileNav` necesitarían sustituir `usePathname` de `next/navigation`, como `next/link`.

## Cómo se construye

- El repositorio es una app Next.js sin `dist/`. `pilot/build.mjs` (es el `buildCmd`) crea un paquete en `.cache/dist/`:
  - JS con esbuild desde `pilot/index.tsx`, que reexporta los componentes de `src/components` sin cambios; `@/` se resuelve con `tsconfig.json`.
  - `next/link` y el `Link` de `@/i18n/navigation` (V74, el que usa `Button`) se sustituyen por un `<a>` (`pilot/next-link.tsx`): Claude Design no tiene el router de Next. Si un componente del piloto importa otra cosa de `next/*` o de `i18n/`, hay que añadirla a `alias` en `build.mjs`.
  - `.d.ts` con `tsc` (con `files`, porque `include` no recoge carpetas que empiezan por punto) y una entrada con rutas relativas (los `.d.ts` emitidos conservan `@/`).
  - CSS: `src/app/globals.css` compilado con `@tailwindcss/postcss`, igual que en Next (V44: solo clases de `src/`), más `@import` de Google Fonts para Inter y JetBrains Mono (en la web los sirve `next/font`).
  - Las declaraciones de `--tw-*`, `--t101-duration-*`, `--t101-easing-*` y `--t101-opacity-*` llevan `/* @kind other */` en la misma línea, después del `;` (D76); dentro de los `@property` no, porque ahí no sirve (V62, lo dijo el agente de Claude Design). `@kind` no está documentado: lo que cuenta es `_ds_manifest.json` del proyecto (`DesignSync get_file`), donde esos tokens salen con `"kind": "other"` y `"annotation": "other"`.
  - Aviso conocido del panel de la izquierda de Claude Design: repite el texto del 2026-10-23 (38 propiedades `--tw-*` dentro de clases y 9 tokens sin categoría) aunque `_ds_manifest.json` ya tenga las categorías. Las 38 son internas de Tailwind y el aviso es informativo; no se pueden quitar sin romper estilos (`border-style: var(--tw-border-style)` toma `solid` de su `@property`).
  - `_ds_manifest.json` toma como temas, además de "Dark", tres clases de Tailwind que definen `--tw-*` (`.-translate-x-full`, `.tabular-nums`, `.backdrop-blur-300`), y adivina mal algunas categorías (`--t101-color-text-*` como `font`, `--t101-breakpoint-desktop` como `color`). Sin corregir (2026-11-01).
  - `pilot/icons.ts` se genera desde `src/components/icons.figma.batch.json` (D70): los 26 iconos de TokensDS en `DesignToken101.icons`.
- `DesignToken101Provider` (`pilot/provider.tsx`) envuelve con `NextIntlClientProvider` y `messages/es.json`: sin él, Callout y CodeBlock fallan.
- `Heading2`, `UnorderedList` y el proveedor se exportan en el paquete pero no son tarjetas (`componentSrcMap` con `null`).
- `dtsPropsFor` de Button y TextField: el extractor dejaba `LucideIcon` y `CSSProperties` sin definir y perdía las props nativas de `<button>` e `<input>`. Si cambian sus props en `src/components`, hay que actualizar estas dos entradas a mano.

## Verificación

- 2026-12-29: primera captura automática. Render de los cinco componentes sin errores, 14 celdas revisadas en Light y los cinco vistos también en Dark. Oscar revisó `.review.html` y las aprobó. Las notas quedan en `.cache/review/`, que no va al repositorio.
- Hasta entonces se hizo sin Playwright: Oscar revisaba las vistas previas en su navegador, en Light.
- Avisos conocidos: `[FONT_REMOTE]` (fuentes de Google Fonts, a propósito); "tokens: 1 missing, below threshold".

## Riesgos al resincronizar

- `dtsPropsFor` (Button, TextField) está escrito a mano: se queda viejo si cambian sus props.
- `pilot/build.mjs` fija la versión del paquete en 1.4.0 (sistema, D78; la de `CHANGELOG.md`): cambiarla con el sistema.
- El CSS es el de toda la web: una clase que deje de usarse en `src/` desaparece también de Claude Design, aunque la cite `conventions.md`. Validar la cabecera contra `ds-bundle/_ds_bundle.css` en cada sincronización, también cada combinación de la fila de espaciado: no existen todas (el 2026-11-01 faltaban `gap-150`, `p-300`, `px-100` y `px-600`, y la fila pasó a la lista exacta de cada prefijo).
- Las fuentes llegan por red (Google Fonts), no van en el paquete.
- Las rutas que cita `conventions.md` son las del artifact (`components/index.d.ts`, `components/<Name>/README.md`, `guidelines/`): si cambian, el plan avisa con `[README_STALE_PATH]`.
- Una pestaña del artifact abierta desde antes de sincronizar puede guardar encima de lo enviado: cerrarla o recargarla.
