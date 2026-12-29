# DesignToken101: Entrega de diseño a desarrollo

Documento para la sesión de desarrollo (pasos 7 y 8 de `proyecto/estado.md`). Resume qué hay en Figma, cómo se corresponde con el código y qué no sale en la exportación de Figma. Fecha: 2026-10-02. **El diseño está cerrado** salvo A14 (nombre del logotipo), que no bloquea.

Archivo: [TokensDS](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS) · plan Professional · perfil sRGB.

Documentos de referencia: `proyecto/sistema-tokens-v1.md` (tokens: fuente de verdad), `proyecto/componentes-v1.md` (anatomía y props), `proyecto/decisiones.md`.

> **Cambios posteriores a la entrega (sesión de desarrollo, 2026-10-03, decididos por Oscar).** Mandan sobre lo que dice este documento y sobre el archivo de Figma hasta que diseño los incorpore:
> - **V16:** token `size/sidebar/width` = 304 px (Semantic size). Creado en Figma (V31).
> - **V23:** `SidebarItem` sin radio.
> - **V24:** tokens solo de código `duration/200` y `easing/standard` para las animaciones.
> - **V25 (sustituye a D21):** el panel móvil es lateral, entra desde la izquierda con el ancho `size/sidebar/width` y un overlay `color/background/overlay` (negro al 50 %). Token creado (V31); panel dibujado en Figma el 2026-10-05 (D32).
> - **V26:** los selectores de idioma y tema no llevan marca inferior (`Marker`). Quitada en Figma el 2026-10-05 (D33).
> - **V27:** `size/content/max-width` = 960 px (cambiado en Figma, con la descripción al día desde la reexportación del 2026-10-04).
> - **V18, V19, V28 y diferencias del paso 8:** en Figma desde el 2026-10-05 (D31, D33), salvo el desenfoque de la cabecera (`blur/300`, solo de código; pendiente de Oscar).
> - **C19 / V40 (2026-10-06):** número del módulo en `SidebarSection`. **Hecho en Figma (2026-10-06, D36):** propiedades `number` y `showNumber`; en las plantillas, 0 a 7 y Recursos sin número (§3.7).
> - **V30 (2026-10-04):** `SidebarSection` con variante `current` = `true` / `false`: título y chevron en `text/accent/default` (hover `text/accent/hover`), combinable con `open`. Tokens por estado en `componentes-v1.md` §4.2. **Hecho en Figma (2026-10-04, D25):** `SidebarSection` ([27:910](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=27-910)), 12 variantes; en las plantillas, "Empezar aquí" con `current = true`.

---

## 1. Dónde está cada cosa

| Qué | Página | Nodo |
|---|---|---|
| Átomos (`Icon`, `Code`, `TableCell`, `LanguageOption`, `ThemeOption`, `Symbol`, `Logo`) | Components | [24:847](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=24-847) |
| Moléculas (`Button`, `IconButton`, `Link`, `Callout`, `InCode`, `CodeBlock`, `SkipLink`, `LessonHeader`, `SidebarItem`, `SidebarSection`, `PageNavLink`, `LanguageSwitcher`, `ThemeToggle`) | Components | [24:849](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=24-849) |
| Organismos (`SiteHeader`, `SiteFooter`) | Components | [35:242](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=35-242) |
| Lección, escritorio, Light / Dark ("Lesson · Desktop · Light" / "· Dark", D38) | Templates | [35:843](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=35-843) / [35:1479](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=35-1479) |
| Lección, móvil, Light / Dark | Templates | [52:487](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=52-487) / [52:688](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=52-688) |
| Menú móvil abierto (panel lateral, V25), Light / Dark ("Lesson · Mobile · Light · Menu open") | Templates | [55:699](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=55-699) / [55:833](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=55-833) |
| Portada (P27, D42), escritorio y móvil, Light / Dark ("Home · Desktop · Light"…) | Templates | [133:5656](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=133-5656) / [137:3253](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=137-3253) · [137:3290](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=137-3290) / [137:3448](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=137-3448) |
| Muestra de estilos de texto (marcos "Text styles · Desktop · Light", "· Dark" y "· Mobile · Light") | Text styles | 14:12, 14:40, 16:13 |
| Iconos de Lucide como componentes locales (26, `li:*`, D37; marco `Icons`; desde D53, `li:upload` 153:852, `li:folder-open` 153:859, `li:download` 153:866, `li:link` 153:873 y `li:circle-alert` 153:880) | Components | [108:1963](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=108-1963) |
| `Flow`, `FlowGroup`, `FlowStep`, `FlowConnector` (C13, §3.3 de este documento) | Components | [62:256](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=62-256) |
| Ejemplo de `Flow`: metodología, Desktop / Mobile × Light / Dark ("Flow: methodology") | Templates | [64:842](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=64-842) |
| `Takeaways` (C18 + V35, D28; §3.4 de este documento) | Components | [89:364](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=89-364) |
| `SidebarGroup` (C17, D29) | Components (Molecules) | [89:1418](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=89-1418) |
| Páginas de lectura del archivo de referencia (D38): portada y texto | Read me | [115:2](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=115-2) / [115:119](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=115-119) |
| Convención de nombres | Naming convention | [116:191](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=116-191) |
| Primitivos (`ColorScale` y tablas) | Primitives | [117:191](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=117-191) |
| Semánticos Light, Dark y tamaños | Semantics | [118:191](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=118-191) / [118:445](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=118-445) / [118:699](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=118-699) |
| `AuthorLink`, logotipo del autor del pie (V36, D30) | Components (Atoms) | [89:1663](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=89-1663) |
| Marcos de exportación de los logotipos (`logo-colored`, `logo-colored-dark`, `logo-gray`, `logo-gray-dark` y `logo-oc`; D35, §3.6) | Logo exports (D38) | 57:749, 96:1997, 57:727, 96:2005, 57:724 |
| `ColorScaleStep` y `ColorScale` (C14, D34; §3.5 de este documento) | Components | [93:1020](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=93-1020) |
| Componentes de las herramientas (D44, D55; §3.11 de este documento), marco `Tools` (sin `TextField`, que pasa a `Molecules` con D64) | Components | [155:846](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=155-846) |
| Escalas de color (D51; §3.12), escritorio y móvil, Light / Dark, y escritorio Light con errores ("Color scales · …") | Templates | [165:1963](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=165-1963) / [166:7902](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=166-7902) · [166:3921](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=166-3921) / [166:8534](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=166-8534) · [166:9166](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=166-9166) |
| Completar la exportación (D51; §3.12), igual ("Normalize export · …") | Templates | [167:10805](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=167-10805) / [168:13900](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=168-13900) · [168:11087](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=168-11087) / [168:13985](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=168-13985) · [168:14070](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=168-14070) |

Las plantillas usan el contenido real de `content/es/00-start-here/01-what-is-designtoken101.mdx`.

## 2. Variables (paso 7)

| Colección | Modos | Variables | Exportar |
|---|---|---|---|
| Primitives | Value | 97 | Sí |
| Semantic color | Light, Dark | 33 (con `overlay` y `translucent`, V31) | Sí (un archivo por modo) |
| Semantic size | Value | 4 (`radius/control`, `radius/container`, `size/content/max-width`, `size/sidebar/width`) | Sí |
| Layout | Desktop, Mobile | 9 (`font-size/{estilo}`) | Sí (un archivo por modo) |

- Todas tienen code syntax Web `var(--t101-…)` (D03). Ninguna con `ALL_SCOPES`.
- **Si ya exportaste antes del 2026-10-02, vuelve a exportar:** desde entonces se añadieron la colección Layout, 5 colores semánticos (`border/accent/default`, `background/neutral/hover`, `background/neutral/active`, `text/accent/hover`, `border/accent/strong`) y `size/content/max-width`.
- **Cómo exportar:** en la vista Variables, clic derecho sobre la colección → *Export modes* (todos sus modos) o sobre un modo → *Export mode* ([Figma: Modes for variables](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables)). Los archivos se guardan en `tokens/figma/` del repositorio, sin editarlos a mano (C10).
- **Modos en CSS:**
  - Semantic color: Light por defecto; Dark con el selector de tema (`light`/`dark`/`system`, D07; `system` respeta `prefers-color-scheme`).
  - Layout: Mobile por defecto; Desktop con `@media (width >= 64rem)` (D11).

### 2.1 Lo que no sale de Figma: se genera desde `proyecto/sistema-tokens-v1.md`

| Qué | Por qué | Fuente |
|---|---|---|
| `line-height/*` (1.2 / 1.4 / 1.5) | Figma interpreta el interlineado de una variable como píxeles (D01) | §4.2 |
| `space/negative/*` | Figma no puede limitar un token al gap (D02) | §4.1 |
| `breakpoint/desktop` = 64rem (alias de `breakpoint/lg` desde S38) | Figma no tiene variables de breakpoint (D11) | §4.2 |
| Estilos de texto compuestos (10 estilos) | La exportación DTCG de Figma no incluye estilos de texto | §8 (incluye `body/strong`, D17) |

Pendiente de comprobar al exportar: el `$type` con que Figma escribe `font-weight/*` (variables Number, D04) y el `colorSpace` del color.

## 3. Componentes (paso 8)

**Regla:** las propiedades de Figma se llaman como los props de React. Las marcadas como *solo Figma* no son props.

| Componente | Props de React (en Figma) | Solo Figma | Notas |
|---|---|---|---|
| `Button` | `variant` (`primary`/`secondary`), `children`, `icon`, `href` | `showIcon`, `state` | Con `href`, `<a>`; sin él, `<button>`. |
| `IconButton` | `icon`, `label` (nombre accesible) | `state` | 40 × 40 px, sin fondo en reposo. |
| `Link` | `children`, `href` | `external` (se deduce de `href`), `size`, `state` | Subrayado obligatorio (1.4.1). Icono externo `li:external-link`. |
| `Callout` | `variant` (`note`/`warning`/`recommendation`/`pending`), `children` |: | Etiqueta fija por variante: Nota, Aviso, Recomendación, Pendiente (D18), traducible. |
| `InCode` | `title`, `children`, `defaultOpen` | `open`, `state` | Patrón Disclosure (`button` + `aria-expanded`). |
| `CodeBlock` | `children`, `language`, `filename` | `showFilename`, `showCopied` | Tras copiar, texto "Copiado". Sin resaltado de colores (D08). |
| `Code` | `children` |: | Código en línea. |
| `TableCell` | `children` | `header`, `ShowCode`, `ShowBody` | En MDX: `th` / `td` de `remark-gfm`. |
| `LessonHeader` | `section`, `title`, `description`, `lastReviewed` |: | `title` es el único `h1`. |
| `SidebarSection` | `title`, `number`, `current`, `defaultOpen`, `children` | `current`, `open`, `state`, `showNumber` | Disclosure. `current` (V30): título y chevron en `text/accent/default` (hover `text/accent/hover`); en Figma desde el 2026-10-04 (D25). |
| `SidebarItem` | `title` (frontmatter `nav_title`), `href`, `current` | `state` | `aria-current="page"`. |
| `PageNavLink` | `direction` (`previous`/`next`), `title`, `href` | `state`, `LabelPrevious`, `LabelNext` (textos fijos) | Si no hay anterior o siguiente, no se muestra. |
| `LanguageSwitcher` → `LanguageOption` | `locale`, `current` | `state` | `aria-current`, atributo `lang` en cada enlace (3.1.2). Ver §3.15. |
| `ThemeToggle` → `ThemeOption` | `value` (`light`/`dark`/`system`), `current` | `state` | `button` con `aria-pressed`. |
| `SkipLink` |: |: | Primer elemento enfocable; visible solo con el foco (2.4.1). |
| `SiteHeader` |: | `size` (`large` escritorio / `small` móvil) | En móvil, los selectores van en el panel de navegación (D19, D21). |
| `SiteFooter` |: |: | Incluye el aviso P7 y los enlaces a los issues (D41) y a la privacidad (V69, §3.14). El logotipo del autor es la instancia de `AuthorLink` (V36, D30). |
| `AuthorLink` |: (en código, el `<a>` de `SiteFooter`) | `state` (`default` / `focus`) | 39 × 24 px; anillo por fuera. |
| `Takeaways` | `children` (título y lista del MDX) | `size` (`large` / `small`) | Ver §3.4. |
| `SidebarGroup` | `label` (texto del separador de `meta.json`) |: | Las secciones del grupo van después, como hermanas (D29). |
| `ColorScale` → `ColorScaleStep` | `palette`, `caption`; en cada paso, `highlight` (variante `highlighted`) y `highlightLabel` | `size` (`large` / `small`); textos `name` y `hex` | Ver §3.5. |

### 3.1 Estados: cómo pasarlos a CSS

| En Figma | En CSS |
|---|---|
| `state=hover` | `:hover` |
| `state=active` (solo `Button`, `IconButton`, `ThemeOption`) | `:active` |
| `state=focus` | `:focus-visible`: anillo `border-width/200` con `color/border/focus`, por fuera (`outline` + `outline-offset`). En el sidebar (`SidebarSection`, `SidebarItem`), por dentro (D27, `focus-ring-inset`) |
| `current=true` | Prop `current` → `aria-current` / `aria-pressed` + estilos |
| Capa `Marker` (sidebar; en los selectores ya no, V26) | Borde de un lado (`border-inline-start` o `border-block-end`) de `border-width/200` con `color/border/accent/strong` |

Sin disabled ni loading en v1 (D14).

### 3.2 Plantilla

- Regiones: `header`, `nav` (sidebar), `main`, `footer`.
- Columna de la lección: `max-width: var(--t101-size-content-max-width)` (960 px desde V27; 720 px en D20), centrada, con padding `space/400`.
- Sidebar: las nueve secciones (0 a 7 numeradas y Recursos sin número, C19), con los grupos "Diseñar los tokens", "Tokens en código" y "Referencia" (C17, D29).
- Móvil (por debajo de 64rem): sidebar oculto; botón de menú (`IconButton` `li:menu`) que abre un panel lateral desde la izquierda, con los selectores y el sidebar, y un overlay sobre el contenido (V25, sustituye a D21). El panel tiene su botón de cerrar (`li:x`).
- Logotipos: SVG (D22), en `public/brand/` (C10).

### 3.3 `Flow` (C13): diseñado y aprobado el 2026-10-04 (D24)

Anatomía, props, tokens y accesibilidad en `componentes-v1.md` §3.7. Aquí, dónde está en Figma y lo que el dibujo añade.

**Nodos**

| Qué | Nodo |
|---|---|
| Marco con los cuatro componentes | [62:256](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=62-256) |
| `Flow` | [63:273](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=63-273) |
| `FlowGroup` (conjunto: `size=large` / `size=small`) | [64:1581](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=64-1581) |
| `FlowStep` (conjunto de 5 variantes) | [62:294](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=62-294) |
| `FlowConnector` | [62:257](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=62-257) |
| Ejemplo, Desktop Light / Dark | [64:843](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=64-843) / [64:1024](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=64-1024) |
| Ejemplo, Mobile Light / Dark | [64:1205](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=64-1205) / [64:1386](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=64-1386) |

El ejemplo es el MDX de §3.7 (cuatro fases y "Después"). Desktop mide `size/content/max-width` (variable); Mobile, 375 px (D09). Padding del marco: `space/400`.

**Propiedades** (se llaman como los props de React, §1.1)

| Componente | Props de React (en Figma) | Solo Figma |
|---|---|---|
| `Flow` | `caption` (texto), `children` (slot) |: |
| `FlowGroup` | `title`, `meta` (texto), `children` (slot) | `showMeta`, `size` (`large` / `small`) |
| `FlowStep` | `title`, `meta` (texto), `status` (`default` / `pending`) | `showMeta`, `link` (`true` si hay `href`), `state` (`default` / `hover` / `focus`) |
| `FlowConnector` |: (no es un prop: lo pone `Flow`) |: |

Variantes de `FlowStep` (5): `link=false` con `status` `default` y `pending`; `link=true` con `state` `default`, `hover` y `focus` (`status=default`). Variantes de `FlowGroup` (2): `size` `large` y `small` (D24).

**Medidas** (todo con variables)

| Parte | Tokens |
|---|---|
| `Flow`: entre elementos y conectores | gap `space/200`; los elementos se centran en horizontal y los `FlowGroup` ocupan todo el ancho |
| `Flow`: entre la lista y el pie | gap `space/300` |
| `FlowConnector` | `li:arrow-down`, 24 px, `text/neutral/subtle` |
| `FlowGroup` | padding `space/400`; gap `space/300` entre cabecera y pasos; título–meta `space/050`; borde continuo `border-width/100` `border/neutral/default`; `radius/container`; sin fondo |
| Pasos de un `FlowGroup` | gap `space/200` en los dos ejes. `size=large`: en fila, bajan de línea si no caben (`flex-wrap`). `size=small`: apilados, cada paso a todo el ancho |
| `FlowStep` | padding `space/300` arriba y abajo, `space/400` a los lados; gap `space/300` entre el texto y el icono; título–meta `space/050`; borde `border-width/100`; `radius/control`; ancho según el texto |
| Icono de enlace | `li:arrow-right`, 16 px, a la derecha del texto |

**Para desarrollo**

- **`size` de `FlowGroup` es solo de Figma** (D24), como el `size` de `SiteHeader`: Figma no deja cambiar la dirección de un slot en una instancia. En código: en fila con `flex-wrap` desde 64rem y apilados por debajo (`breakpoint/desktop`, D11).
- **Foco de `FlowStep`:** en Figma el anillo sustituye al borde de 1 px (mismo dibujo que `PageNavLink`), así que la caja enfocada mide 2 px menos. En código, el borde `border/accent/default` se queda y el anillo es un `outline` por fuera (`focus-ring`), sin cambiar el tamaño.
- **`FlowConnector`** es un componente aparte: un `li:arrow-down` decorativo. `Flow` lo pone entre cada dos elementos de primer nivel con `aria-hidden="true"`; el MDX no lo escribe. Si va dentro de la lista, que no sea un `<li>` propio: el lector de pantalla contaría un elemento de más.
- **Hover del icono de enlace:** `text/accent/hover`, igual que el título (6,90 / 10,60 sobre `background/accent/subtle`; la tabla de §3.7 no lo recoge).
- Un `FlowStep` suelto en `Flow` (sin grupo, como en el recorrido de la página 04) queda centrado y con el ancho de su texto.

**Auditoría (2026-10-04)**, como la del 2026-10-02:
- Sin valores sueltos en los componentes ni en los cuatro marcos: colores, espacios, radios y grosores con variables. Los 120 textos del ejemplo tienen estilo. Fuera de la regla, como en el resto del archivo: el tamaño de los iconos (24 y 16 px), el radio del contenedor de variantes de Figma y los 375 px del marco móvil.
- Contraste igual que la tabla de §3.7, calculado con las variables en Light / Dark: título 16,98 / 14,36; título en hover 6,90 / 10,60; meta 7,38 / 5,82; icono 4,85 / 8,30; borde en hover 3,18 / 8,30; `pending` 7,40 / 6,89; título del grupo 17,79 / 18,89; meta del grupo, pie y conector 7,74 / 7,65; anillo sobre la página 3,33 / 10,92 y sobre el paso 3,18 / 8,30.
- Pasos con enlace: 154 × 65 px en Desktop y 309 × 65 px en Mobile (≥ 24 × 24).
- Sin desbordamiento horizontal en el marco de 375 px.

### 3.4 `Takeaways`, grupos del sidebar y enlace del autor (C18 + V35, C17, V36): en Figma el 2026-10-05 (D28–D30)

Figma refleja lo implementado y comprobado en código. Anatomía en `componentes-v1.md` §3.9, §4.2 y §4.8; diferencias en §4.10.

**Nodos**

| Qué | Nodo |
|---|---|
| Marco `Takeaways` (Components) | [89:365](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=89-365) |
| `Takeaways` (conjunto `size=large` / `size=small`) | [89:364](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=89-364): [89:306](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=89-306) / [89:335](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=89-335) |
| `SidebarGroup` | [89:1418](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=89-1418) |
| `AuthorLink` (conjunto `state=default` / `state=focus`) | [89:1663](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=89-1663): [89:1658](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=89-1658) / [89:1662](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=89-1662) |
| `Takeaways` en las plantillas (antes de "Fuentes") | 89:1268 (35:843), 92:1604 (35:1479), 92:1705 (52:487), 92:1830 (52:688), 92:1955 (55:699), 92:2056 (55:833); las cinco últimas se rehicieron con el cuerpo de la lección (D31) |

**Medidas** (todo con variables)

| Parte | Tokens |
|---|---|
| `Takeaways` | fondo `background/accent/subtle`; sin borde; `radius/container`; relleno `space/600` (`large`) o `space/400` (`small`); gap título–lista `space/400` |
| Título | `heading/2`, `text/neutral/default`; icono `li:graduation-cap` 24 px en `text/accent/default`; gap `space/300`; centrados en vertical |
| Lista | gap `space/200` entre elementos; en cada uno, marca `li:check` 16 px en `text/accent/default` dentro de un marco con `space/100` arriba y abajo, gap `space/200` hasta el texto (`body/default`, `text/neutral/default`) |
| `SidebarGroup` | `space/600` encima; separador `border/neutral/default` de `border-width/100`; `space/200` hasta la etiqueta y `space/200` hasta la primera sección; relleno lateral `space/300`; etiqueta `caption/default`, `text/neutral/subtle` |
| `AuthorLink` `focus` | anillo `border/focus` de `border-width/200`, por fuera |

**Plantillas.** Las seis tienen el sidebar con los tres grupos: "Empezar aquí" (sin grupo, abierta y `current`), "Diseñar los tokens" (Fundamentos, Primitivos, Relaciones, Nombrar, Modos y temas), "Tokens en código" (De Figma al código y, desde D36, Accesibilidad) y "Referencia" (Recursos). Todas las secciones salvo la actual, cerradas; la lección de Recursos, oculta (C11). En las plantillas móviles el sidebar está oculto, como antes (solo se ve en el menú abierto).

**Auditoría (2026-10-05)**
- Sin valores sueltos en los 39 nodos de los tres componentes (colores, espacios, radios y grosores con variables). Fuera de la regla, como en el resto del archivo: el tamaño de los iconos (24 y 16 px) y el logotipo del autor (D22).
- Todo el texto con estilo (`heading/2`, `body/default`, `caption/default`).
- `AuthorLink` `focus` con el anillo por fuera; 39 × 24 px (≥ 24 × 24).
- Contraste calculado con las variables, Light / Dark: texto de `Takeaways` 16,98 / 14,36; icono y marcas 4,85 / 8,30; etiqueta de grupo 7,74 / 7,65; anillo de foco sobre el pie 3,33 / 10,92. Coincide con lo medido en código.

### 3.5 Al día con el código (2026-10-05, D31–D34)

**Plantillas (D31).** El cuerpo de las seis plantillas es el MDX actual de `what-is-designtoken101`: nueve apartados, tres `Callout` `recommendation`, `InCode`, `Takeaways` y "Fuentes". Párrafos y listas en `text/neutral/default` (§3.1), negritas con `body/strong`, enlaces del texto en `text/accent/default` subrayados. "En esta página" con viñetas (V19). `LessonHeader` con la sección ("Empezar aquí") y `PageNavLink` con el `nav_title` ("Por qué existe").

**Panel móvil (D32).** Marcos 55:699 y 55:833: `MobileNav` (304 px, `size/sidebar/width`; logotipo y `li:x`, selectores, sidebar) sobre la página, con `Overlay` en `color/background/overlay`. Nodos: panel 55:702 / 55:836, barra superior 92:2238 / 92:2267, overlay 92:2239 / 92:2268.

**Componentes (D33).** `Callout` con la etiqueta del color de su rol; selectores sin `Marker`; `SiteHeader` con `background/neutral/translucent` (sin desenfoque en Figma); pie todo en `text/neutral/subtle`; `Link` con hueco `space/100` hasta el icono externo; `Button` sin mínimos.

**`ColorScale` (D34)**

| Qué | Nodo |
|---|---|
| Marco | [93:1020](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=93-1020) |
| `ColorScaleStep` (`highlighted=false` / `true`) | [93:328](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=93-328): 93:316 / 93:322 |
| `ColorScale` (`palette` × `size`, 10 variantes) | [93:1019](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=93-1019) |

| Parte | Tokens |
|---|---|
| `ColorScale` | gap `space/300` entre la rejilla y el pie; rejilla de 11 columnas (`large`) o 4 (`small`), huecos `space/200` (columnas) y `space/400` (filas) |
| Paso | gap `space/100`; muestra de alto `space/1200`, `radius/control`, relleno del primitivo `color/{paleta}/{paso}`, borde `border/neutral/default` de `border-width/100`. Todos los pasos con relleno `space/200` (D63). Destacado (D62, 2026-10-08): el paso va en una caja con relleno `background/neutral/strong`, borde `border/neutral/default` de `border-width/100` (fuera del auto layout, para no desplazar el contenido) y `radius/control`; la muestra, sin borde. En código, todos los pasos llevan un borde transparente de `border-width/100`, que cumple ese papel |
| Texto | número `label/default` en `text/neutral/default`; hex `caption/default` en `text/neutral/subtle`; etiqueta del destacado `caption/default` en `text/neutral/default`; pie `caption/default` en `text/neutral/subtle` |

**Auditoría (2026-10-05)**
- Sin valores sueltos en los componentes cambiados (`Callout`, `Link`, `Button`, `SiteHeader`, `SiteFooter`, selectores, `ColorScale`: 580 nodos) ni en los nodos propios de las seis plantillas. Se pusieron a 0 seis `itemSpacing` sin efecto (marcos con `SPACE_BETWEEN` o con un hijo) que la auditoría señalaba. Fuera de la regla, como siempre: tamaño de los iconos, logotipos (D22) y tamaño de pantalla (375 × 812 px).
- Todo el texto con estilo.
- Contraste, Light / Dark: etiquetas de `Callout` 5,99 / 8,10 (`note`), 4,77 / 10,32 (`warning`), 4,85 / 8,30 (`recommendation`), 7,40 / 6,89 (`pending`); texto 17,79 / 18,89; texto `subtle` y viñetas 7,74 / 7,65; enlaces 5,08 / 10,92; borde del paso destacado de `ColorScale` 4,70 / 4,20 (≥ 3:1). *Desde D62 el destacado es una caja: texto sobre ella 16,28 / 14,34 (`subtle`, 7,08 / 5,81); la caja frente a la página, 1,09 / 1,32, y la marca que cuenta es la etiqueta (1.4.1).*

### 3.6 Logotipo "DesignToken101" (P15, D35, 2026-10-05)

- Componente `Logo` (35:141), variantes `style=color`, `dark` y `light`: texto "DesignToken / 101" en contornos (JetBrains Mono ExtraBold 20/22 px), mismo símbolo, **184 × 44 px** (antes 208 × 44).
- Marcos de exportación en Pages (desde D38, en la página Logo exports), cada uno con una instancia de `Logo` y el modo de Semantic color fijado en el marco: `logo-colored` (57:749, Light) y `logo-colored-dark` (96:1997, Dark), 184 × 44; `logo-gray` (57:727, Light) y `logo-gray-dark` (96:2005, Dark), `style=dark` escalado a 34 px de alto, **143 × 34** en el SVG (142,2 de dibujo).
- SVG en `public/brand/` con los mismos nombres de archivo. `logo-gray.svg` es la exportación de Figma tal cual; `logo-colored.svg` también, salvo el semicírculo verde, que conserva el trazado del archivo anterior (Figma lo exporta con dos cifras de redondeo distintas). Las versiones Dark son las Light con el color del texto `#101A15` → `#F9FAFA` (V20).
- **Para desarrollo:** las medidas de `src/components/Logo.tsx` pasan a 184 × 44 (`colored`) y 143 × 34 (`gray`).

### 3.7 Número del módulo en `SidebarSection` (C19, V40, D36, 2026-10-06)

- **Componente** ([27:910](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=27-910)): capa de texto `Number` delante de `Label` en las 12 variantes (nodos 103:1912 a 103:1923). Propiedades nuevas: texto `number` (por defecto "0") y booleana `showNumber` (solo Figma). Estilo `label/default`; relleno con la misma variable que el título en cada variante. Hueco `space/200` (el de la fila). Fila de 304 × 40 px, sin cambios.
- **Plantillas** (35:843, 35:1479, 52:487, 52:688, 55:699, 55:833): números 0 a 6 en las secciones existentes, Recursos con `showNumber = false` y sección nueva **7 Accesibilidad** (cerrada) tras "De Figma al código": 103:1956, 103:1962, 103:1968, 103:1979, 103:1990, 103:1996.
- **Diferencia con el código:** cifras proporcionales en Figma (7 a 10 px de ancho), tabulares en código (9,08 px). Los títulos empiezan entre 27 y 30 px del borde en Figma y a 29,08 px en código. Diferencia aceptada (D36). *Desde D40 (§3.10), los títulos empiezan a 44 px en los dos.*

**Auditoría (2026-10-06)**, como la del 2026-10-02, con scripts sobre las páginas Components, Pages y Foundations:
- Sin valores sueltos en componentes ni plantillas (colores, espacios, radios y grosores con variables), salvo logotipos (D22), tamaño de los iconos y de pantalla. Se pusieron a 0 diez `itemSpacing` sin efecto (D36). Quedan sin variable, fuera de componentes y plantillas, los marcos de presentación de la página Components: relleno blanco de `Atoms`, `Molecules` y `Organisms`, y relleno de 40 px de los marcos `Takeaways` y `ColorScale` (89:365, 93:1020). Se tratan al preparar el archivo de referencia (P16).
- Todo el texto con estilo: los 42 textos con estilo mixto combinan `body/default` y `body/strong` por tramos (D17), sin tramos sin estilo.
- Todas las variantes `focus` con anillo `border/focus`; todas las variantes con `state` miden 24 × 24 px o más.
- Contraste del número: usa la misma variable y está sobre el mismo fondo que el título en cada variante, así que coincide con §4.2 de `componentes-v1.md`: 17,79 / 18,89; `current` 5,08 / 10,92; `current` en hover 6,62 / 10,58.

### 3.8 TokensDS preparado para el archivo de referencia (D37, 2026-10-06)

- **Iconos:** los 21 `li:*` son componentes del archivo (marco `Iconos`, 108:1963), copiados de la biblioteca de Lucide. Las 89 instancias se sustituyeron conservando su color vinculado. En código no cambia nada: siguen siendo `lucide-react` (D08).
- **Descripciones:** los 31 componentes tienen descripción en español, con su apartado de `componentes-v1.md`, props y decisiones. Los 33 semánticos de color tienen la suya (S37).
- **Marcos de presentación** de Components (`Atoms`, `Molecules`, `Organisms`, `Takeaways`, `ColorScale`) con tokens: `background/neutral/default` y `space/800`.
- **Nombres:** plantillas "Lección · {Desktop o Mobile} · {Light o Dark}" (y "· Menú abierto"), "Flow: metodología" y estilos de texto en español. Los nodos no cambian. *Pasados a inglés por D38.*
- Auditoría de la página Components tras los cambios: sin valores sueltos.

### 3.9 Nombres en inglés y páginas de lectura en TokensDS (D38, 2026-10-06)

- **Nombres en inglés** en los dos archivos (TokensDS y la copia de referencia): páginas, marcos, capas de auto layout, componentes e instancias. Variables, colecciones, modos, estilos de texto y propiedades de los componentes ya lo estaban. El texto que se lee en el lienzo (lección, páginas de lectura, descripciones) sigue en español (C5).
- **Páginas, en este orden:** Read me, Naming convention, Primitives, Semantics, Text styles, Components, Templates. En TokensDS, además, Logo exports (al final); en la copia, la página temporal Community images.
- **Capas renombradas:** "Cabecera" → "Section header", "Columna" → "Column", "Tabla" → "Table", "Fila" → "Row", "Muestra" → "Swatch", "Información" → "Info", "Iconos" → "Icons", "Frame 6" → "Author" y la capa de texto "P7" → "Credit" (las dos en `SiteFooter`), "Lección · …" → "Lesson · …", "Menú abierto" → "Menu open". La primera columna de la tabla "Qué hay en cada página" de Read me usa los nombres nuevos de página.
- **Páginas de lectura copiadas a TokensDS** desde la copia de referencia con un script: cada nodo se recrea con los componentes, variables y estilos de texto locales (los componentes tienen el mismo ID en los dos archivos, porque la copia se duplicó de TokensDS). Comprobado el 2026-10-06: los siete marcos miden lo mismo que en la copia (960 × 540, 1088 × 3619, 1088 × 2345, 1088 × 3349, 1088 × 3441 dos veces y 1088 × 1365), con los mismos modos y la exportación al 2× de la portada.
- **Auditoría** de las cuatro páginas nuevas: sin rellenos, trazos, huecos ni rellenos internos sin variable, y todo el texto con estilo; la única excepción es el relleno del logotipo (D22).
- **Nombre del archivo:** la API de plugins no lo puede cambiar. Lo cambia Oscar a mano: "DesignToken101: Reference system".

### 3.10 Primera versión: C19, enlace del pie y portada (D40–D42, 2026-10-07)

Punto 2 de "Para la primera versión" (`estado.md`). Hecho en TokensDS, no en la copia de referencia (D38).

**C19, número alineado al inicio (D40).** En las 12 variantes de `SidebarSection` ([27:910](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=27-910)), el texto del número (`Value`, 103:1912 a 103:1923) va dentro de un marco `Number` (135:842 a 135:853) con ancho mínimo `space/600` y el texto a la izquierda; `showNumber` está en el marco y `number` en el texto. Títulos a 44 px del borde de "0" a "10" y Recursos a 12 px, como en código (`min-w-600 text-start`, V40). Secciones nuevas 8, 9 y 10 en las diez plantillas con sidebar.

**Enlace a los issues (D41, P25).** En `SiteFooter` ([35:778](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=35-778)), bloque `Notice` (137:848, hueco `space/200`) con el aviso de P7 (`Credit`) y la línea `Report` (137:849): "¿Has encontrado un error?" (`caption/default`, `text/neutral/subtle`) y un `Link` `size=caption`, `external=true`, "Avísalo en GitHub" (137:851), con hueco `space/100`. Para el código, lo que corresponde es:

```tsx
<div className="flex flex-col gap-200">
  <p>{t('notice')}</p>
  <p>
    {t('reportError')}{' '}
    <TextLink href="https://github.com/ocarballido/design-tokens-101/issues">{t('reportLink')}</TextLink>
  </p>
</div>
```

Los nombres de las claves de `messages/es.json` son una propuesta; los textos: `reportError` "¿Has encontrado un error?" y `reportLink` "Avísalo en GitHub". En Figma, el hueco de `space/100` sustituye al espacio del párrafo (Figma no cuenta el espacio final de un texto). `Link` tiene ahora `size=caption` (136:842 a 136:855). Oscar lo resolvió con una propiedad de texto por tamaño (`children`, `children-small`, `children-caption`); en el pie, el texto va en `children-caption` (D41).

**Portada (D42, P27).** Cuatro marcos copiados de las plantillas de lección: [133:5656](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=133-5656) (Desktop Light), [137:3253](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=137-3253) (Desktop Dark), [137:3290](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=137-3290) (Mobile Light) y [137:3448](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=137-3448) (Mobile Dark). Sidebar con todas las secciones cerradas y sin lección actual. En `Content`, el marco `Hero`:

| Parte | Escritorio | Móvil |
|---|---|---|
| `Hero` | Fila, dos columnas iguales, hueco `space/1200`, centradas en vertical; relleno vertical `space/1600` | Columna, hueco `space/1200`, relleno vertical `space/600` |
| `Text` | Columna, hueco `space/600`: `Heading`, párrafo y botón | Igual |
| `Heading` | Título `heading/1`, `text/neutral/default`; subtítulo `heading/4`, `text/neutral/subtle`; hueco `space/200` | Igual |
| Párrafo | `body/default`, `text/neutral/default` | Igual |
| Botón | `Button` `primary` con icono `li:chevron-right`, "Empezar el curso", 178 × 42 px; lleva a la primera lección | Igual |
| Imagen (D43) | Render de Oscar recortado en un cuadrado de 440 × 441 con `radius/container`; versión Light o Dark según el tema | 343 × 343, debajo del texto |

En código (propuesta): `grid desktop:grid-cols-2 items-center gap-1200 py-600 desktop:py-1600` dentro de la columna de `main`. **Imagen (D43):** `public/brand/home-light.png` y `home-dark.png`, 880 × 880 px, exportadas desde los marcos `home-light` y `home-dark` de Logo exports ([142:1966](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=142-1966), [142:1968](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=142-1968); PNG 1×, ya configurado). Dos `img` como `Logo` (V20): `dark:hidden` y `hidden dark:block`, `alt=""`, `width`/`height` 880, `w-full aspect-square rounded-container`. Estilos y huecos revisados por Oscar en Figma (2026-10-07).

### 3.11 Componentes de las herramientas (D44 a D55, 2026-10-08; C21, C23, C29 y C31)

Primera versión dibujada por la sesión de diseño a petición de Oscar (D55), con la anatomía de `componentes-v1.md` §5. **Revisada por Oscar el 2026-10-08 (D56):** cambió `ChromaChart` y `ScalePreview`; los otros ocho, sin cambios. Marco `Tools` ([155:846](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=155-846)) en la página Components, a la derecha de `Icons`, con relleno `space/800` y fondo `background/neutral/default`, como los demás marcos de presentación.

| Componente | Nodo | Variantes (solo Figma, salvo las que son props) | Propiedades |
|---|---|---|---|
| `TextField` | [155:923](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=155-923) | `state` (`default`, `focus`) × `invalid` × `code` = 8 | `label`, `hint`, `showHint`, `value`, `error` |
| `Select` | [156:918](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=156-918) | `state` (`default`, `hover`, `focus`) × `invalid` = 6 | `label`, `hint`, `showHint`, `value`, `error` |
| `Slider` (C23) | [187:7933](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=187-7933) | `state` (`default`, `focus`) = 2 | `label`, `hint`, `showHint`, `value` (el texto del `output`); sin error |
| `Checkbox` | [156:951](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=156-951) | `checked` × `state` (`default`, `hover`, `focus`) = 6 | `label`, `showLabel` |
| `ErrorSummary` | [157:916](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=157-916) | `size` (`large`, `small`) × `state` (`default`, `focus`) = 4 | `title`; lista de `Link` |
| `TypeDecision` | [157:1160](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=157-1160) | `open` × `state` del `summary` (`default`, `hover`, `focus`) = 6 | `legend`, `summary`; ejemplos con `Code`; `Select` dentro |
| `FileItem` | [158:988](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=158-988) | `invalid` = 2 | `name`, `detail`, `error`; `IconButton` con `li:x` |
| `FileUpload` | [158:1079](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=158-1079) | `dragOver` = 2 | `label`, `hint`, `showHint`, `showList`; dos `Button` `secondary` (`li:upload`, `li:folder-open`), que bajan de línea si no caben; slot `files` (D57) con dos `FileItem` de ejemplo |
| `ChromaChart` | [159:1021](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=159-1021) | 1 (curva `green`, paso 500 destacado; C21) | `caption` |
| `ScalePreview` | [164:3708](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=164-3708) | `size` (`large` 159:1102, `small` 164:3579; D58) = 2 (`emerald` y `neutral`, T23) | `caption` |

**T23 (D61, 2026-10-08):** sin `CheckboxGroup` (borrado de TokensDS; solo tenía instancias en las cinco plantillas de Escalas de color) y `ScalePreview` con dos escalas, la del color y la de neutros. Quedan nueve componentes en `Tools`; diez desde C23, con `Slider` (después de `Select`).

**Medidas** (todo con variables): campos con relleno `space/200` × `space/300`, borde `border/neutral/strong` de `border-width/100`, `radius/control`, separación `space/100` entre etiqueta, ayuda, campo y error; icono de error `li:circle-alert` de 16 px. Caja de `Checkbox` de 16 × 16 (`space/400` en ancho y alto), `radius/100`, `li:check` de 12 px; fila con alto mínimo `space/600`. `ErrorSummary` con relleno `space/600` (`large`) o `space/400` (`small`), icono de 24 px y hueco `space/300`. `TypeDecision` con relleno `space/400` y hueco `space/300`; `summary` con relleno `space/100` × `space/200` y `radius/control`. Zona de `FileUpload` con relleno `space/600`, hueco `space/300`, `radius/container`; filas de `FileItem` con borde inferior. `ChromaChart` (D56): columna del número con ancho mínimo `space/800`, columna del valor de `space/2400`; barras del alto de la fila (`space/600`), sin radio, relleno `background/neutral/strong` y solo borde inferior `border/neutral/default`; la del paso destacado (C21), relleno con el primitivo `color/emerald/500` (en código, el hex del usuario: un dato, como las muestras de `ColorScale`) y borde inferior `border/neutral/strong`; el largo de cada barra es un dato (C ÷ 0,295 sobre una pista de 496 px en el componente de 640). `ScalePreview` (D56): paneles con relleno `space/400`, `radius/container`, borde `border/neutral/default` y `space/100` entre filas; cada escala es una tira continua (sin hueco, `radius/control` en la fila y recorte), con muestras de alto `space/800` rellenas con los primitivos (en la herramienta serán los hex calculados, D48). `Slider` (C23, C29, C31): 320 px de ancho de muestra, hueco `space/100` entre etiqueta, ayuda y control (los textos son clones de los de `TextField`); fila `Control` con hueco `space/300`; `Range` de alto `space/600` con la pista (`space/100` de alto, `radius/100`, relleno `border/neutral/strong`) y el pulgar (`space/600` en ancho y alto, `radius/1200`, relleno `background/accent/strong/default`, borde interior `border/accent/strong` de `border-width/200`) centrado en 0,5, fuera del auto layout; `Output` con ancho mínimo `space/1200` y el valor en `body/default`, `text/neutral/default`.

**Anillo de foco:** rectángulo `Focus ring` fuera del auto layout, con trazo `border/focus` de `border-width/200` por fuera (patrón de D39), en el campo, la caja de la casilla, el `summary` y el contenedor de `ErrorSummary`. En `Slider` (C31) el pulgar va dentro de un marco `Focus ring` con relleno interior de `border-width/200` y `radius/1200`: en `focus`, relleno `background/neutral/default` (el hueco) y trazo `border/focus` de `border-width/200` por fuera (el anillo); en `default`, sin relleno ni trazo.

**Diferencias con §5 de `componentes-v1.md`:** `size` de `ErrorSummary` es solo de Figma (en código, `p-400 desktop:p-600`), como el de `Takeaways`. `showLabel` de `Checkbox` es solo de Figma (en la columna Exportar, la etiqueta es solo accesible, D46). En `TypeDecision`, el estado con error se dibuja con la variante `invalid` del `Select` de dentro. `value` de `TextField` y `Select` es el texto que se ve, no un prop. `Slider` no tiene `hover` (C29 no lo define) y el pulgar se dibuja siempre en 0,5; `state` es solo de Figma.

**Auditoría (2026-10-08):** colores, grosores, rellenos internos, huecos y radios con variables en los diez componentes; todo el texto con estilo. Fuera de la regla, como en el resto del archivo: el tamaño de los iconos (24, 16 y 12 px), el radio del contenedor de variantes de Figma y el largo de las barras de `ChromaChart` (dato). Tras D56, auditoría repetida sin valores sueltos; el alto de las barras (24 px sin variable) se vinculó a `space/600`, mismo valor. Revisados en Light y Dark (modo de Semantic color en el marco). Objetivos: campos de 37 px de alto, `summary` de 28, filas de `Checkbox` de 24 e `IconButton` de 40 (≥ 24 × 24). El contraste es el de §5 de `componentes-v1.md`: mismos tokens sobre los mismos fondos. **C21, C23 (2026-10-08):** sin valores sueltos en `Slider` ni en la barra cambiada; objetivo del pulgar 24 × 24; pista `border/neutral/strong` 4,70 / 4,20 y borde del pulgar `border/accent/strong` 3,33 / 10,92 frente a la página (los mismos pares que `Checkbox`); borde inferior de la barra destacada 4,70 / 4,20.

### 3.12 Plantillas de las herramientas (D51, D57 a D60, 2026-10-08; C23, C24, T24, V54 y V55)

Diez marcos en Templates, en la fila `y = 6200`, copiados de las plantillas de lección (35:843 y 52:487) con la estructura de `componentes-v1.md` §5.10. Los Dark son copias de los Light con el modo Dark de Semantic color en el marco.

| Marco | Desktop Light | Desktop Dark | Mobile Light | Mobile Dark | Errores (Desktop Light) |
|---|---|---|---|---|---|
| Generar escalas (`/tools/color-scales`, T24) | 165:1963 | 166:7902 | 166:3921 | 166:8534 | 166:9166 (D59) |
| Normalizar la exportación (`/tools/normalize-export`, T24) | 167:10805 | 168:13900 | 168:11087 | 168:13985 | 168:14070 (D60) |

**Comunes a los diez**
- **Sidebar:** "Empezar aquí" cerrada y sin `current`; en el grupo Referencia, antes de Recursos, `SidebarSection` "Herramientas" con `showNumber = false`, `open = true` y `current = true`, y dos `SidebarItem`: "Generar escalas" y "Normalizar la exportación" (T24; `current` en la de su página). En los marcos móviles el sidebar sigue oculto, como en las lecciones.
- **`LessonHeader`** (D50): sección "Herramientas", título ("Generar escalas" o "Normalizar la exportación", T24), descripción y "Última revisión: 08/10/2026". Los marcos se llaman "Generate scales · …" y "Normalize export · …". El párrafo de introducción sigue enlazando a las lecciones "Escalas de color" y "Completar la exportación", que no cambian de nombre.
- **Apartados:** cada uno es un marco vertical con el `h2` (`heading/2`, `text/neutral/subtle`, como en las lecciones) y hueco `space/400`; en Escalas, `Fields` separa los campos con `space/600` y `Result` las escalas con `space/600`.
- **`PageNav`** con los dos enlaces: Generar escalas, "Conclusiones" ← → "Normalizar la exportación"; Normalizar, "Generar escalas" ← → "Fuentes consultadas" (T24). Escritorio en dos columnas con hueco `space/400`; móvil apilado (`grid gap-400 desktop:grid-cols-2`, como en el código).
- **Textos:** los provisionales de `investigacion-herramientas.md` §9 y `componentes-v1.md` §5; los definitivos, de la sesión de contenido.

**Generar escalas**
- Valores de DesignToken101 (`python3 tools/scales.py`): `#33CC99`, `emerald`, tinte 0,5, curva `green`; dos escalas, `emerald` y `neutral` (T23, D61), sin bloque de escalas de estado en Entrada. Sin recorte en ningún paso y sin avisos, así que no hay `Callout` en Resultado.
- **Hex resultante:** fila `Output` bajo el campo del color, hueco `space/200`: muestra de 24 × 24 (`space/600`, `radius/100`, borde `border/neutral/default`, relleno del primitivo `emerald/500`, que en la herramienta será el hex calculado), "Se usa el hex" (`body/small`, `text/neutral/subtle`) y `Code` con `HUG`.
- **Color y nombre (V54, V55, 2026-10-09):** en los tres marcos Desktop, marco horizontal `Color and name` con hueco `space/600` (la variable de `Fields`), alineado arriba, con `Brand color` y el `TextField` del nombre en `FILL`: dos columnas de 452 px. En móvil, apilados como antes. Ayudas con los textos del código: color "En hex, RGB o HSL: #33CC99, rgb(51 204 153) o hsl(160 60% 50%)." y nombre "Por defecto, el del tono más parecido; en minúsculas y con guiones, como brand-blue." (antes, provisionales). **Solo Figma:** Figma no tiene subgrid; en los marcos Desktop, la ayuda del color termina con un salto de línea (U+2028) para ocupar dos líneas como la del nombre, y los campos quedan a la misma altura, como en el código (decisión de Oscar; un alto mínimo no tiene variable de 34 px).
- **Curva (V54):** sin los dos párrafos; el `Select` con `showHint` y la ayuda "Por defecto, la curva del tono más parecido a tu color: suele recortar menos croma.". El valor sigue siendo `green` (la curva de DesignToken101), así que "(sugerida)", que en el código lleva la opción `emerald`, no se ve con el selector cerrado. Pie de `ChromaChart`: "Croma de cada paso de la curva green de Tailwind CSS. Tu color ocupa el paso de luminosidad más parecida y conserva su tono (Escalas de color).", con el tramo del enlace en `text/accent/default` y subrayado, como en los párrafos de las lecciones.
- **Aviso de desactualizado (V54):** instancia de `Callout` `warning`, `Stale notice`, al principio de `Generate` (encima del botón, hueco `space/400`), con el texto `staleNotice`, **oculta** en los cuatro marcos con resultado: el estado desactualizado no se dibuja (C27); se enseña al activar la capa. No está en el marco con errores (con errores no hay resultado).
- **Tinte (C23):** instancia de `Slider` en lugar del `TextField` de D45, con el ancho de la columna, valor "0,5" y la ayuda del código (`messages/es.json`, `tintHint`).
- **Generar escalas (C24):** marco `Generate` al final de `Fields`, después de la curva y su gráfica, con hueco `space/400`: `Button` `primary` sin icono, "Generar escalas"; en el marco con errores, el `ErrorSummary` encima.
- **Resultado (C24):** el `h2` va en un marco `Heading` con hueco `space/200` y, debajo, la línea de lo generado: "Escalas de", `Code` con el hex y "· tinte 0,5 · curva green" (`body/small`, `text/neutral/subtle`), en una fila con hueco `space/100` que baja de línea. El pulso del resultado desactualizado (C30) no se dibuja: `opacity/inactive` y `duration/2000` son solo de código; el aviso, desde V54, es el `Callout` oculto de `Generate`.
- **`ChromaChart`:** la barra de "Tu color" con el borde inferior de C21 (le llega del componente). En el móvil, la instancia llena la columna y el largo de cada barra se recalcula para su pista (C ÷ 0,295 × 199 px): es un dato, no un estilo.
- **Escalas:** `h3` (`heading/3`, `text/neutral/default`) con el nombre, `ColorScale` (`large` en escritorio, `small` en móvil; en `emerald`, paso 500 destacado con "Tu color") y la tabla. `ScalePreview` `large` / `small` (D58) al final de Resultado.
- **Tabla:** celdas `TableCell` y, en Exportar, un marco con el mismo relleno (`space/300` × `space/200`) y borde inferior que contiene un `Checkbox` con `showLabel = false` (D46), centrado en vertical. Anchos en escritorio: oklch llena; las otras seis columnas, `space/2400`. En móvil, todas `space/2400` salvo oklch (`space/4000`) dentro de un marco `Table` que recorta: es el scroll horizontal propio de la tabla del código (§3.6).
- **Exportar:** `Button` `primary` (`li:download`) y `secondary` (`li:link`) en una fila que baja de línea, hueco `space/200`.
- **Importar en Figma:** lista numerada (marca de `space/600` en `text/neutral/subtle`) y `Callout` `warning`.

**Normalizar la exportación**
- `FileUpload` con los cuatro .zip en el slot `files` (D57): `Primitives.zip`, `Semantic_color.zip`, `Semantic_size.zip` y `Layout.zip`, con el nombre que da *Export modes* (`investigacion-herramientas.md` §7) y el detalle "Colección · N archivos".
- **Resumen:** tabla de dos columnas con lo que da `tools/figma-to-dtcg.mjs` sobre la exportación del repositorio (2026-10-08): 6 archivos, 82 alias, 123 `color`, 56 `dimension`, 4 `fontWeight`, 2 `fontFamily` y 2 opacidades escritas con el decimal de Figma (V31).
- **Descarga:** `Button` `primary` "Descargar dtcg.zip" y un `Link` por archivo, en un marco con hueco `space/100`.
- **En tu repositorio:** párrafo, `Button` `secondary` (`li:download`), `CodeBlock` con `SCOPE_TYPES` (el mapa de §6.5 de la investigación con los scopes de hoy) y `CodeBlock` con el comando, y el enlace a "Las variables CSS".

**Marcos con errores**
- **Generar escalas (C24, sustituye a D59):** `TextField` del color con `invalid = true` y valor `#33CC9`; el tinte es el `Slider` en 0,5 (no tiene error); `ErrorSummary` `large` encima del botón "Generar escalas", con el título "Revisa los campos para generar las escalas" y un `Link`, "Escribe un color válido" (el segundo `Link` de la instancia, oculto); sin Resultado ni Exportar, como en el código; "Se usa el hex #33CC99" sigue mostrando el último color válido.
- **Normalizar la exportación (D60):** quinto `FileItem` `Foundations.zip`; apartado "Decisiones" después de Subir con dos `TypeDecision` (`LINE_HEIGHT`, 12 variables; `OPACITY`, 3), con el `Select` en `invalid = true` y "Elige un tipo"; en Resultado, `ErrorSummary` y el botón de descarga, sin tabla de resumen ni enlaces por archivo.

**Auditoría (2026-10-08)**, con un script sobre los diez marcos: sin rellenos, trazos, huecos, rellenos internos ni radios sin variable en los nodos propios de las plantillas; todo el texto con estilo (los párrafos con enlace combinan `body/default` con el relleno de `text/accent/default` y subrayado en el tramo del enlace, como en las lecciones); ningún guion largo. Fuera de la regla, como siempre: el tamaño de los iconos y el de la pantalla, y el largo de las barras de `ChromaChart` (dato). Contraste: los mismos tokens sobre los mismos fondos que en `componentes-v1.md` §5 y en las plantillas de lección (`h2` en `text/neutral/subtle` 7,74 / 7,65; texto 17,79 / 18,89; enlaces 5,08 / 10,92). Revisados en captura los marcos Desktop Light, Mobile Light, Desktop Dark y los dos de errores. **C23, C24 y T24 (2026-10-08):** huecos de los marcos nuevos (`Generate`, `Heading`, `Summary`) con variable; revisados en captura Generar escalas Desktop Light (Entrada), Mobile Light (deslizador y línea de lo generado) y el marco con errores.

**Para desarrollo**
- `ScalePreview` `size` y el ancho de las barras de `ChromaChart` en móvil son solo de Figma.
- Carpetas dentro de `dtcg.zip` y enlaces por archivo: con el nombre de la colección tal como lo escribe Figma (T24), como ya hacen las plantillas (`Primitives/Value.tokens.json`).
- Los textos de la entrada que no cambian C23, C24 ni T24 (ayudas del color y del nombre, frases de la curva, pasos de "Importar en Figma") siguen siendo los provisionales de las plantillas: en código mandan `messages/es.json` y el MDX.

### 3.13 `AnnotatedCode` (V56, 2026-10-09)

Diseño de Claude en Figma a petición de Oscar (excepción a D05, como C13 y D25), con la anatomía de `componentes-v1.md` §3.10. Marco `AnnotatedCode` ([203:1025](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=203-1025)) en la página Components. Sin tokens nuevos.

| Componente | Nodo | Variantes (solo Figma, salvo las que son props) | Propiedades |
|---|---|---|---|
| `CodeMarker` | [203:1026](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=203-1026) | 1 | `number` (texto) |
| `CodeLine` | [203:1034](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=203-1034) | `marked` = 2 | `code` (texto); con `marked`, `CodeMarker` como instancia expuesta (su número se edita desde la línea) |
| `CodeAnnotation` | [203:1035](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=203-1035) | 1 | `term`, `description` (texto); `CodeMarker` como instancia expuesta |
| `AnnotatedCode` | [203:8240](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=203-8240) | 1 | `filename`, `showFilename`, `showCopied`; `IconButton` con `li:copy`; ejemplo de `what-is-dtcg` con seis líneas marcadas y su leyenda |

**Medidas** (todo con variables): contenedor, cabecera y botón como `CodeBlock`; cuerpo con relleno vertical `space/400` y sin relleno lateral; cada línea con relleno lateral `space/400` y hueco `space/200` con la marca; línea marcada con fondo `background/accent/subtle`; marca con `background/accent/strong/default`, `text/on-accent`, `caption/default`, `radius/full` y relleno `space/050` × `space/150`; leyenda con borde superior `border/neutral/default` de `border-width/100`, relleno y hueco `space/400`; en cada explicación, marca y término (`body/strong`) con hueco `space/200` y descripción (`body/default`) a `space/050`.

**Diferencias con §3.10 de `componentes-v1.md`:** `CodeLine` y `CodeAnnotation` no son componentes en código: son una línea del bloque y un `<li>` de la leyenda. El término de Figma no lleva el punto del MDX. `showFilename` y `showCopied` son solo de Figma, como en `CodeBlock`.

### 3.14 Enlace a la privacidad en `SiteFooter` (V69, 2026-11-19)

Hecho por la sesión de desarrollo con el servidor MCP de Figma, a petición de Oscar (excepción a D05, como V56). En `SiteFooter` ([35:778](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=35-778)), bloque `Notice` (137:848, hueco `space/200`), la línea `Privacy` ([363:200](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=363-200)) debajo de `Report`, duplicada de ella: "¿Qué datos recogemos?" (`Question`, `caption/default`, `text/neutral/subtle`) y un `Link` `size=caption`, `external=false`, "Lee la política de privacidad" (en `children-caption`), con hueco `space/100` y salto de línea con `space/0`. Sin tokens nuevos. Descripción del componente al día. Las 18 instancias visibles de Templates la heredan (con ella, el pie mide 264 px de alto en Desktop y 281 en Mobile, donde el aviso de P7 ocupa dos líneas); las dos de "Menu open" están ocultas. En código, el tercer párrafo de `SiteFooter` (`PRIVACY_PATH`, claves `privacyQuestion` y `privacyLink`).

### 3.15 Selector de idioma en la cabecera (V75, V78 a V80, 2026-12-29)

Hecho por la sesión de desarrollo con el servidor MCP de Figma, con la aprobación de Oscar (excepción a D05, como V69).

- **`LanguageOption`** ([392:7611](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=392-7611), Atoms): ocho variantes, `state` (`default`, `hover`, `active`, `focus`) × `current`, y la propiedad de texto `locale`. Relleno `space/200`, `radius/control`, texto `label/default`. Colores, como `ThemeOption`. La opción actual, sin borde (V79). En `focus`, anillo `border/focus` de `border-width/200` por fuera.
- **`LanguageSwitcher`** ([392:7612](https://www.figma.com/design/yAIMfySdLHo6hyNg8E1F6O/TokensDS?node-id=392-7612), Molecules): dos opciones, "ES" (actual) y "EN", sobre `background/neutral/strong` con `radius/group`. Mide 81 × 44 px, el mismo alto que `ThemeToggle`.
- **`SiteHeader`** `size=large`: delante de `ThemeToggle`, en `Actions`, con hueco `space/200`. Lo heredan las diez cabeceras de escritorio de Templates.
- **`ThemeOption`** (31:1172, V80): el icono de las opciones no elegidas, en `default` y `focus`, pasa de `text/neutral/default` a `text/neutral/subtle`, como el código y `LanguageOption`. Seis variantes; las instancias lo heredan.
- **Panel móvil:** en `Preferences` de los dos marcos "Menu open", delante de `ThemeToggle`.

**Diferencia con el código, sin efecto a la vista:** en Figma el relleno vertical es `space/200`; en código el relleno vertical es `space/150` y la opción ocupa el alto del grupo. En los dos mide 36 px de alto. Sin tokens nuevos. El archivo de referencia de Community no lleva el selector hasta que se vuelva a duplicar (D38).

## 4. Accesibilidad comprobada en el diseño

Comprobado con scripts sobre el archivo el 2026-10-02 (contraste con la fórmula de WCAG 2.2, resolviendo cada variable en Light y Dark):

- Todos los textos ≥ 4,5:1 y todos los iconos ≥ 3:1, en todas las variantes y en las seis plantillas.
- Todas las variantes `focus` tienen el anillo `border/focus` (≥ 3:1 frente a los fondos).
- Indicadores de "actual" (`Marker`) ≥ 3:1 frente a su fondo. *Desde V26, los selectores no llevan `Marker` (riesgo de 1.4.1 y 1.4.11 aceptado por Oscar).*
- Objetivos interactivos ≥ 24 × 24 px (2.5.8).
- Ningún valor suelto: todo color, espacio, radio y grosor usa variables; todo texto usa un estilo (salvo los logotipos, D22).

Lo que solo se puede comprobar en código: orden de foco, `aria-*`, lector de pantalla, 1.4.10 Reflow a 320 px, 1.4.12 Text Spacing y el scroll horizontal propio de tablas y bloques de código.

## 5. Abierto

- **P15 (antes A14):** el logotipo dice "DesignToken101" (decisión de Oscar, 2026-10-05). Falta cambiarlo en Figma y exportar los SVG.
- **Desenfoque de la cabecera (V28):** `blur/300` es un token solo de código; en Figma la cabecera tiene el fondo translúcido, sin desenfoque. Decidido por Oscar: queda solo en código (D33; opciones en `historial.md` → Diseño).
- `tools/semantic.py` no incluye los tokens de D06, D12 y D20 (el contraste se comprobó en Figma).
