# DesignToken101: Traducción al inglés

Seguimiento de la traducción de `content/es/` a `content/en/` (P29). El español es la fuente: si una lección cambia en español, se actualiza aquí y en `content/en/`. El modelo es la traducción de ds4agents (`docs/traduccion-en.md` de ese repositorio, G49 y G50): los términos comunes son los mismos en las dos webs.

**Al cambiar una lección en español:** cambia su traducción en el mismo commit, con el glosario y los criterios de este documento, y comprueba con `npm run check:translation` y `npm test`. Si cambia un encabezado, cambia también la tabla de encabezados y anclas.

## Módulos

Un commit por módulo, en la rama `feat/en`. Los de más de 10.000 palabras se proponen en dos tandas.

| Módulo | Páginas | Palabras (es) | Estado |
|---|---|---|---|
| `00-start-here` | 7 | 6.400 | Hecho (2026-12-29) |
| `01-fundamentals` | 5 | 6.500 | Hecho (2026-12-29) |
| `02-primitives` | 9 | 13.000 | Hecho (2026-12-29, en dos tandas) |
| `03-relations` | 10 | 11.800 | Hecho (2026-12-29, en dos tandas) |
| `04-naming` | 7 | 9.100 | Hecho (2026-12-29) |
| `05-modes` | 7 | 8.500 | Hecho (2026-12-29) |
| `06-figma-to-code` | 8 | 13.200 | Hecho (2026-12-29, en dos tandas) |
| `07-accessibility` | 9 | 11.900 | Hecho (2026-12-29, en dos tandas) |
| `08-final-exercise` | 4 | 7.900 | Hecho (2026-12-29) |
| `09-components` | 8 | 9.800 | Hecho (2026-12-29) |
| `10-conclusions` | 2 | 2.600 | Hecho (2026-12-29) |
| `98-tools` | 2 | 500 | Hecho (2026-12-29), con los textos de `messages/en.json` |
| `99-resources` | 2 | 1.900 | Hecho (2026-12-29) |

## Publicación (fase 2)

Pendiente, al terminar los módulos: rutas `/en`, selector de idioma, privacidad, 404, metadatos, sitemap y comprobaciones. Mientras tanto, la web sigue solo en español y nada de `content/en/` se publica.

Anotado para entonces:

- `ScaleGenerator` enlaza al ancla en español `#el-método` de `/primitives/color-scales`.
- `tools/figma-to-dtcg.mjs` se descarga con comentarios y mensajes en español: plantear opciones a Oscar.
- La lección "How this website was made" y el pie enlazan los issues de GitHub, y la plantilla de issue está en español (P25).
- "Document the system" enlaza `proyecto/decisiones.md`, que está en español: decidir si se avisa en el enlace.
- El selector de idioma vuelve a la cabecera: si marca la opción actual como `ThemeToggle` (V26), suma otro caso de 1.4.1, y "El color no basta" ("Un riesgo aceptado") y "Contraste de lo que no es texto" (fondos del anillo y contenido de la cabecera) hablan solo del tema. Plantear opciones a Oscar.

## Criterios

- Inglés americano, claro y directo, en segunda persona. Sin guiones largos. Coma de serie ("colors, spacing, and typography").
- Títulos y encabezados con mayúscula solo en la primera palabra y en los nombres propios. Sin signo de interrogación, como en español. Los pasos de los ejercicios, sin dos puntos: "Step 1 Choose the design".
- Es un curso: *course*, *module*, *lesson*, *exercise*.
- No se añaden, quitan ni suavizan afirmaciones. Se conservan las fechas de las pruebas, `lastReviewed` y los avisos de lo que no se ha probado.
- Se traducen `title`, `meta_title`, `description` y `nav_title`.
- No cambian las URL externas, los títulos de las fuentes, los nombres de productos y menús, los comandos, las rutas, las props, los tokens ni las variantes de componentes. En los enlaces internos solo cambia el ancla.
- En los bloques de código se traducen comentarios y textos de ejemplo. Un texto que busca un script se traduce igual en el script y en el archivo que lee (tabla "Textos que leen los scripts").
- El `filename` de un bloque se traduce si es un texto. Si es una ruta, no cambia, salvo la nota entre paréntesis: "(abreviado)" es "(abridged)"; "(extracto)" y "(fragmento)", "(excerpt)".
- Los modos se nombran como en Figma (Light, Dark, Desktop, Mobile); el concepto general, en minúscula: *dark mode* (C12).
- Millares con coma (5,000) y decimales con punto (1.50).
- La traducción no corrige el original: lo ambiguo o lo que parece un error va a "Frases ambiguas o posibles errores".

## Glosario

### Términos del curso

| Español | English | Nota |
|---|---|---|
| curso, módulo, lección, ejercicio | course, module, lesson, exercise | |
| Lo que te llevas | Key takeaways | Apartado fijo; en los ejercicios, también |
| En esta página | On this page | Como en ds4agents |
| En Figma | In Figma | Apartado fijo |
| Fuentes | Sources | Apartado fijo |
| En código | In code | Etiqueta de `InCode`, ya en `messages/en.json` |
| Qué necesitas | What you need | Primer apartado de los ejercicios |
| Paso 1 … | Step 1 … | |
| Comprueba tu… / Revisa tu… | Check your… / Review your… | |
| itinerario de código | code track | |
| temario | syllabus | |
| recomendación | recommendation | |
| afirmación técnica | technical claim | |
| prueba propia | our own test | Con su fecha |
| hemos comprobado | we have verified | |
| la ayuda (de Figma) | the help center | |
| la especificación | the specification | |
| esta web | this website | |

### Tokens

| Español | English | Nota |
|---|---|---|
| token de diseño | design token | |
| decisión de diseño con nombre | named design decision | |
| primitivo | primitive | |
| los semánticos / token semántico | semantic tokens / semantic token | Nunca *semantics* |
| token de componente | component token | |
| alias, referencia | alias, reference | Plural: *aliases* |
| capa | layer | |
| fuente de verdad | source of truth | |
| valor suelto | hard-coded value | Sin token. Como en ds4agents |
| valor directo | direct value | Token semántico que no es alias |
| valor de reserva / respaldo | fallback value / fallback | |
| token solo de código | code-only token | |
| tipo simple / compuesto | simple / composite type | |
| un compuesto | composite | |
| inventario de valores | value inventory | |
| mapa de alias | alias map | |
| casi duplicados | near duplicates | |
| obsoleto | deprecated | |
| registro de decisiones | decision log | |
| registro de cambios | changelog | |
| versión mayor, menor, parche | major, minor, patch version | |

### Escalas y valores

| Español | English | Nota |
|---|---|---|
| escala, paso (de la escala) | scale, step | |
| paleta | palette | |
| espaciado / espaciado negativo | spacing / negative spacing | |
| espaciado entre letras | letter spacing | |
| radio, grosor de borde | radius, border width | |
| interlineado | line height | |
| familia / peso tipográfico | font family / font weight | |
| tipografía | typography | *typeface* para una fuente concreta |
| tono, luminosidad, croma | hue, lightness, chroma | |
| espacio de color, gama | color space, gamut | |
| fuera de gama / recorte | out of gamut / clipping | |
| tinte | tint | |
| neutros, acento | neutrals, accent | |
| escalas de estado | status scales | `danger`, `warning`… *state* solo para los de interacción |
| duración, curva de animación | duration, easing curve | |
| opacidad, transparencia | opacity, transparency | |
| sombra | shadow | |

### Nombres, modos y Figma

| Español | English | Nota |
|---|---|---|
| nivel (del nombre) | level | |
| propiedad, rol, énfasis, estado | property, role, emphasis, state | |
| hoja explícita | explicit leaf | |
| pares de rol / pares `on-` | role pairs / `on-` pairs | |
| convención de nombres | naming convention | |
| modo, tema, eje | mode, theme, axis | |
| colección | collection | |
| marco | frame | |
| estilo de texto | text style | |
| componente principal, instancia | main component, instance | |
| vincular a una variable / vinculado | bind to a variable / bound | |
| ocultar al publicar | hide from publishing | |
| clic derecho | right-click | |
| lienzo | canvas | |
| diseño de partida | starter design | |
| maquetación | layout | En minúscula; *Layout* es la colección |

### Código

| Español | English | Nota |
|---|---|---|
| herramienta de traducción | translation tool | Término de DTCG |
| normalizar, normalización | normalize, normalization | |
| DTCG estricto | strict DTCG | |
| archivo del Resolver Module | Resolver Module document / file | |
| variable CSS | CSS variable | |
| capa 1, capa 2 | layer 1, layer 2 | |
| clase (de utilidad) | (utility) class | |
| espacio de nombres | namespace | |
| punto de corte | breakpoint | |
| code syntax, scope | code syntax, scope | Nombres de Figma |

### Accesibilidad y componentes

| Español | English | Nota |
|---|---|---|
| contraste de texto / de no texto | text / non-text contrast | |
| umbral | threshold | |
| par (de color) | (color) pair | |
| anillo de foco | focus ring | |
| objetivo (2.5.8) | target | |
| movimiento reducido | reduced motion | |
| colores forzados | forced colors | |
| riesgo aceptado | accepted risk | |
| tabla de anatomía | anatomy table | |
| parte, variante | part, variant | |

## Textos que leen los scripts

Se completa al traducir cada script.

| Español | English | Dónde |
|---|---|---|

## Frases ambiguas o posibles errores

No se corrigen en la traducción. Las revisa Oscar.

| Dónde | Qué |
|---|---|
| `messages/es.json`, `Home.subtitle` y `Home.metaDescription` | Dicen "Un curso en español". Propuesta, como en ds4agents: en inglés se quita "in Spanish". Aplicado el 2026-12-29 en `messages/en.json`. |
| `00-start-here/05`, "Cómo está organizado" y columna Estado del temario | "Los módulos que ya puedes leer llevan un enlace. El resto aparecerá enlazado a medida que se publique" y diez módulos "En redacción": la web está publicada con los módulos 0 a 10 y todos llevan enlace. Traducido literal ("Being written"). |
| `00-start-here/05`, "Lo que te llevas" | "Cada módulo termina con un ejercicio que prepara el siguiente": los módulos 0 y 10 no tienen ejercicio (T20). |
| `00-start-here/05`, "Fuentes" | Cita WCAG 2.2, que el texto no enlaza en ningún sitio. |
| `00-start-here/03`, "Un token en formato DTCG" | El ejemplo apunta a `{color.border.focus}` y `{border-width.200}`, que no están en el archivo: tal cual, las referencias no se resuelven y la lección no lo avisa. |
| `00-start-here/04`, "El recorrido de un token" | Los tokens solo de código se resumen en tres (interlineado, espaciado negativo y "el punto de corte entre móvil y escritorio"). Desde S38 hay varios breakpoints, y también viven en código los de movimiento y `opacity/inactive`. |
| `00-start-here/04`, "Lo que hemos decidido" | "Cuando escribimos esta página por primera vez, estas cuestiones estaban abiertas" se ha conservado, aunque en inglés no hubo versión anterior. |
| `01-fundamentals/02`, "Cómo se corresponden" | "Las filas en negrita son decisiones del sistema": en la tabla, la negrita está en celdas de la columna "En DesignToken101", no en filas enteras. Traducido literal ("The rows in bold"). |
| `01-fundamentals/04`, "Lo que te llevas" | Los tokens que Figma no puede guardar "viven en la especificación", y la nota de "Los tokens que viven en código" dice que se escriben en un archivo DTCG propio. Traducido literal. |
| `02-primitives/03`, "La escala de radio" (nota) | "Usan dos tokens semánticos" (`radius/control` y `radius/container`): desde D66 hay un tercero, `radius/group`, para CodeTabs y ThemeToggle. Traducido literal. |
| `02-primitives/06`, "La escala de neutros" | "Tailwind CSS tiene dos escalas grises: `neutral` y `gray`": su paleta tiene más (por ejemplo, `slate`, `zinc` y `stone`). Parece un error; quizá quiera decir "las dos que usa el método". Traducido literal. |
| `02-primitives/08`, "Los primitivos que viven en código" | "Tres grupos de primitivos no están en Figma" (interlineado, espaciado negativo y movimiento): no están los breakpoints (S38), `duration/2000` ni `opacity/inactive`. Traducido literal. |
| `03-relations/05`, "Dos radios con nombre" e introducción | Habla de dos radios semánticos, de "esos cuatro tokens" y de un radio primitivo en "el grupo de los selectores de la cabecera": desde D66 hay un tercero, `radius/group`, que es justo el de ese grupo, y ya solo queda el selector de tema (P24). Traducido literal. |
| `03-relations/01` y `03`, descripciones de variables | Las lecciones citan descripciones de Figma ("Botón principal", "Enlaces y texto de acento"), que en los archivos están en español (P19). Traducidas en el texto inglés ("Main button", "Links and accent text"). |
| `03-relations/04`, "Por qué no hay disabled" | "No hay formularios ni botones que dependan de una condición": las herramientas tienen formularios, y la descarga de "Generar escalas" se bloquea con el resultado desactualizado (C27), aunque sin `disabled`. La primera frase (ningún control se desactiva) sigue siendo cierta. Traducido literal. |
| `03-relations/07`, "Un alias no cambia la opacidad" | "DesignToken101 no tiene tokens de opacidad": existe `opacity/inactive`, solo de código (C27). Probablemente quiere decir "en Figma". Traducido literal. |
| `03-relations/09`, "Las colecciones de un vistazo" | "Un tamaño de texto por estilo" con 9 variables, pero hay diez estilos: `body/strong` no tiene la suya (usa la de `body/default`). Traducido literal. |
| `04-naming/03`, "El vocabulario" | Dice que cada nivel admite una lista cerrada, y en la de categorías no están las de los tokens solo de código (`opacity`, `duration`, `breakpoint` y la curva de movimiento). Traducido literal. |
| `05-modes/04`, "Crear la colección Layout" | **Parece un error:** dice "aunque cinco valgan lo mismo en los dos modos", y en la tabla son seis (`heading/4`, `body/default`, `body/small`, `label/default`, `caption/default` y `code/default`). Traducido literal ("five"). |
| `06-figma-to-code/02`, "Detenerse antes que adivinar" e "El script de normalización" | **Pendiente de la fase 2:** los dos bloques `txt` son la salida real de `tools/figma-to-dtcg.mjs`, que hoy está en español; en inglés van traducidos, así que solo serán exactos si el script pasa a tener mensajes en inglés. El comentario del bloque `js` conserva `'(sin scopes)'`, que es un texto literal del script. Revisar al decidir qué se hace con él. |
| `06-figma-to-code/02` y `03`, textos dentro de bloques de código | Las `$description` y los comentarios que citan los bloques (`Texto principal`, `Solo código (D01)…`) están en español en los archivos reales y en el CSS generado. Traducidos en el texto inglés, como las descripciones de Figma. |
| `06-figma-to-code/04`, `05` y `07`, cifras de la salida generada | **Parece un error:** no coinciden entre sí ni con la salida actual. `theme.css` tiene 92 variables en `05`, 94 en la salida de `07` y 2 + 87 = 89 en el párrafo siguiente; `:root` tiene 155 en la tabla de `04` y 162 en `07`. El 2026-12-29, `npm run check:tokens` da 163 en `:root`, 95 variables de tema y 65 archivos. Traducido literal. |
| `06-figma-to-code/07`, "Qué vigila la comprobación" | "Son ocho grupos de reglas": la comprobación valida además las descripciones de los semánticos (D65), y la salida actual tiene una línea más. Traducido literal. |
| `06-figma-to-code/05` a `07`, mensajes de los scripts internos | **Pendiente de la fase 2,** junto a `figma-to-dtcg.mjs`: la salida de `npm run check:tokens` y los mensajes citados de `check-tokens.mjs` y `terrazzo.config.mjs` están en español en el código; en la lección inglesa van traducidos. |
| `07-accessibility/07`, "El movimiento y 2.3.3" | **Desfasado:** dice que hay tres animaciones, todas con `duration/200` y `easing/standard`, pero el resultado desactualizado de "Generar escalas" pulsa con `duration/2000` (C30). No es movimiento (cambia la opacidad), pero su riesgo aceptado (2.2.2 y 1.4.3) no sale en ninguna lección. Traducido literal. |
| `07-accessibility/08`, "DesignToken101 con colores forzados" | **Parece un error:** dice que el botón principal no tiene borde y que hoy no se usa en ninguna página. Tiene un borde transparente (V42) y se usa en la portada y en las dos herramientas. Traducido literal. |
| `08-final-exercise/02`, "La API pública de un sistema de tokens" | **Desfasado:** la API pública de DesignToken101 son solo los nombres (S36); desde 1.3.0 incluye también componentes, props y reglas (D78). Ya estaba en `estado.md`. La misma frase sale en `10-conclusions/01`. Traducido literal. |
| `08-final-exercise/02`, "Qué cambio es qué" | **Parece un error:** dice que DesignToken101 no ha borrado ni renombrado ningún token publicado, pero `radius/nested` pasó a `radius/group` (D66, excepción a S36). Traducido literal. |
| `09-components/02`, "La tabla de Button" | **Parece un error:** "Fíjate en tres cosas" y siguen cuatro viñetas. Traducido literal. |
| `09-components/07`, "Code Connect" | **Desfasado:** dice que DesignToken101 no usa Code Connect, pero el piloto lo usa con plantillas `.figma.ts` publicadas (D68 a D71). Traducido literal. |
| `99-resources/02`, "El sistema de referencia" | El archivo de Figma que enlaza tiene el texto del lienzo y las descripciones en español (P19), y la página no lo dice. Un lector en inglés no lo espera: decidir si se avisa. |

## Títulos de módulo y grupos del menú

| Carpeta | Español | English |
|---|---|---|
| `00-start-here` | Empezar aquí | Start here |
| `01-fundamentals` | Fundamentos | Fundamentals |
| `02-primitives` | Primitivos | Primitives |
| `03-relations` | Relaciones | Relations |
| `04-naming` | Nombrar | Naming |
| `05-modes` | Modos y temas | Modes and themes |
| `06-figma-to-code` | De Figma al código | From Figma to code |
| `07-accessibility` | Accesibilidad | Accessibility |
| `08-final-exercise` | Ejercicio final | Final exercise |
| `09-components` | Componentes y código | Components and code |
| `10-conclusions` | Conclusiones | Conclusions |
| `98-tools` | Herramientas | Tools |
| `99-resources` | Recursos | Resources |
| Grupo | Diseñar los tokens | Design the tokens |
| Grupo | Tokens en código | Tokens in code |
| Grupo | Referencia | Reference |

## Títulos de página

| Página | Español | English |
|---|---|---|
| `/start-here/what-is-designtoken101` | Qué es DesignToken101 | What is DesignToken101 |
| `/start-here/why-this-site` | Por qué existe esta web | Why this website exists |
| `/start-here/what-is-dtcg` | Qué es DTCG | What is DTCG |
| `/start-here/figma-dtcg-tailwind` | Cómo encajan Figma, DTCG y Tailwind | How Figma, DTCG, and Tailwind fit together |
| `/start-here/what-we-teach` | Lo que enseñamos | What we teach |
| `/start-here/requirements` | Requisitos | Requirements |
| `/start-here/how-this-site-was-made` | Cómo se hizo esta web | How this website was made |
| `/fundamentals/what-is-a-token` | Qué es un token | What is a token |
| `/fundamentals/simple-types` | Tipos simples | Simple types |
| `/fundamentals/composite-types` | Tipos compuestos y estilos | Composite types and styles |
| `/fundamentals/source-of-truth` | Una sola fuente de verdad | A single source of truth |
| `/fundamentals/exercise-inventory` | Ejercicio: inventario de valores | Exercise: value inventory |
| `/primitives/what-is-a-primitive` | Qué es un primitivo | What is a primitive |
| `/primitives/spacing` | Espaciado | Spacing |
| `/primitives/radius-and-border` | Radio y grosor de borde | Radius and border width |
| `/primitives/typography` | Tipografía | Typography |
| `/primitives/color-space` | Espacio de color | Color space |
| `/primitives/color-scales` | Escalas de color | Color scales |
| `/primitives/status-colors` | Escalas de estado | Status scales |
| `/primitives/primitives-collection` | La colección completa | The complete collection |
| `/primitives/exercise-scales` | Ejercicio: tus primitivos | Exercise: your primitives |
| `/relations/what-is-an-alias` | Qué es un alias | What is an alias |
| `/relations/layers` | Las capas | The layers |
| `/relations/semantic-color` | Semánticos de color | Semantic color tokens |
| `/relations/states` | Estados | States |
| `/relations/semantic-size` | Semánticos de tamaño | Semantic size tokens |
| `/relations/text-styles` | Estilos de texto como capa | Text styles as a layer |
| `/relations/direct-values` | Cuando un semántico no es alias | When a semantic token is not an alias |
| `/relations/component-tokens` | La capa de componente | The component layer |
| `/relations/semantic-collections` | Las colecciones semánticas | The semantic collections |
| `/relations/exercise-aliases` | Ejercicio: tu mapa de alias | Exercise: your alias map |
| `/naming/anatomy-of-a-name` | Anatomía de un nombre | Anatomy of a name |
| `/naming/naming-schools` | Dos escuelas | Two schools |
| `/naming/naming-convention` | La convención de DesignToken101 | The DesignToken101 convention |
| `/naming/states-in-names` | Estados en el nombre | States in the name |
| `/naming/name-constraints` | Un nombre en Figma, DTCG y CSS | One name in Figma, DTCG, and CSS |
| `/naming/create-variables` | Crear las variables en Figma | Create the variables in Figma |
| `/naming/exercise-naming` | Ejercicio: nombra tu mapa y crea las colecciones | Exercise: name your map and create the collections |
| `/modes/what-is-a-mode` | Qué es un modo | What is a mode |
| `/modes/one-axis-per-collection` | Un eje por colección | One axis per collection |
| `/modes/light-and-dark` | Light y Dark | Light and Dark |
| `/modes/create-modes` | Crear los modos en Figma | Create the modes in Figma |
| `/modes/apply-modes` | Aplicar los modos al diseño | Apply the modes to the design |
| `/modes/modes-in-code` | Los modos en código | Modes in code |
| `/modes/exercise-modes` | Ejercicio: añade los modos | Exercise: add the modes |
| `/figma-to-code/what-figma-exports` | Qué sale de Figma | What comes out of Figma |
| `/figma-to-code/normalize-the-export` | Completar la exportación | Completing the export |
| `/figma-to-code/code-only-tokens` | Los tokens de código | Code-only tokens |
| `/figma-to-code/css-variables` | Las variables CSS | CSS variables |
| `/figma-to-code/tailwind-theme` | El tema de Tailwind CSS | The Tailwind CSS theme |
| `/figma-to-code/text-styles-in-code` | Los estilos de texto en código | Text styles in code |
| `/figma-to-code/check-and-update` | Comprobar y actualizar | Check and update |
| `/figma-to-code/exercise-figma-to-code` | Ejercicio: traduce tus tokens | Exercise: translate your tokens |
| `/accessibility/wcag-and-tokens` | Qué pide WCAG a los tokens | What WCAG asks of tokens |
| `/accessibility/text-contrast` | Contraste de texto | Text contrast |
| `/accessibility/non-text-contrast` | Contraste de lo que no es texto | Non-text contrast |
| `/accessibility/use-of-color` | El color no basta | Color is not enough |
| `/accessibility/focus` | El foco | Focus |
| `/accessibility/size-and-spacing` | Tamaño y espaciado | Size and spacing |
| `/accessibility/motion-and-transparency` | Movimiento y transparencia | Motion and transparency |
| `/accessibility/forced-colors-and-contrast` | Colores forzados y más contraste | Forced colors and more contrast |
| `/accessibility/exercise-accessibility` | Ejercicio: revisa tus tokens | Exercise: review your tokens |
| `/final-exercise/document-the-system` | Documentar el sistema | Document the system |
| `/final-exercise/version-the-system` | Versionar el sistema | Version the system |
| `/final-exercise/final-check` | La comprobación final | The final check |
| `/final-exercise/exercise-final` | Ejercicio: cierra tu sistema | Exercise: finish your system |
| `/components/components-and-tokens` | Componentes y tokens | Components and tokens |
| `/components/anatomy-table` | La tabla de anatomía | The anatomy table |
| `/components/component-states` | Estados | States |
| `/components/components-in-figma` | El componente en Figma | The component in Figma |
| `/components/variants-to-classes` | De la variante a la clase | From variant to class |
| `/components/component-accessibility` | La accesibilidad del componente | Component accessibility |
| `/components/design-to-code` | Del diseño al código | From design to code |
| `/components/exercise-components` | Ejercicio: tu primer componente | Exercise: your first component |
| `/conclusions/course-summary` | Resumen del curso | Course summary |
| `/conclusions/conclusions` | Conclusiones | Conclusions |
| `/tools/color-scales` | Generar escalas | Generate scales |
| `/tools/normalize-export` | Normalizar la exportación | Normalize the export |
| `/resources/sources` | Fuentes consultadas | Sources consulted |
| `/resources/figma-files` | Archivos de Figma | Figma files |

## Encabezados y anclas

La lee `tools/check-translation.mjs`: si cambia un encabezado en inglés, se cambia aquí y en los enlaces que apuntan a su ancla. `*` vale para todas las páginas.

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `*` | Lo que te llevas | Key takeaways | `lo-que-te-llevas` | `key-takeaways` |
| `*` | Fuentes | Sources | `fuentes` | `sources` |
| `*` | En Figma | In Figma | `en-figma` | `in-figma` |
| `*` | Qué necesitas | What you need | `qué-necesitas` | `what-you-need` |

### 00-start-here

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/start-here/what-is-designtoken101` | Qué vas a construir | What you will build | `qué-vas-a-construir` | `what-you-will-build` |
| `/start-here/what-is-designtoken101` | Para quién es | Who it is for | `para-quién-es` | `who-it-is-for` |
| `/start-here/what-is-designtoken101` | Un curso técnico para diseñadores | A technical course for designers | `un-curso-técnico-para-diseñadores` | `a-technical-course-for-designers` |
| `/start-here/what-is-designtoken101` | Lo que no es | What it is not | `lo-que-no-es` | `what-it-is-not` |
| `/start-here/what-is-designtoken101` | Cómo funciona el curso | How the course works | `cómo-funciona-el-curso` | `how-the-course-works` |
| `/start-here/what-is-designtoken101` | Esta web es el ejemplo | This website is the example | `esta-web-es-el-ejemplo` | `this-website-is-the-example` |
| `/start-here/what-is-designtoken101` | Un sistema tan grande como lo que resuelve | A system as big as the problem it solves | `un-sistema-tan-grande-como-lo-que-resuelve` | `a-system-as-big-as-the-problem-it-solves` |
| `/start-here/why-this-site` | El problema que resuelven los tokens | The problem tokens solve | `el-problema-que-resuelven-los-tokens` | `the-problem-tokens-solve` |
| `/start-here/why-this-site` | El problema de aprenderlos | The problem of learning them | `el-problema-de-aprenderlos` | `the-problem-of-learning-them` |
| `/start-here/why-this-site` | Por qué Figma DTCG y Tailwind CSS | Why Figma, DTCG, and Tailwind CSS | `por-qué-figma-dtcg-y-tailwind-css` | `why-figma-dtcg-and-tailwind-css` |
| `/start-here/what-is-dtcg` | El problema que resuelve | The problem it solves | `el-problema-que-resuelve` | `the-problem-it-solves` |
| `/start-here/what-is-dtcg` | Qué define la especificación | What the specification defines | `qué-define-la-especificación` | `what-the-specification-defines` |
| `/start-here/what-is-dtcg` | Un token en formato DTCG | A token in DTCG format | `un-token-en-formato-dtcg` | `a-token-in-dtcg-format` |
| `/start-here/what-is-dtcg` | Estado actual | Current status | `estado-actual` | `current-status` |
| `/start-here/what-is-dtcg` | DTCG en Figma | DTCG in Figma | `dtcg-en-figma` | `dtcg-in-figma` |
| `/start-here/what-is-dtcg` | Cómo lo usamos en DesignToken101 | How we use it in DesignToken101 | `cómo-lo-usamos-en-designtoken101` | `how-we-use-it-in-designtoken101` |
| `/start-here/figma-dtcg-tailwind` | El recorrido de un token | The journey of a token | `el-recorrido-de-un-token` | `the-journey-of-a-token` |
| `/start-here/figma-dtcg-tailwind` | 1 Figma define las decisiones | 1 Figma defines the decisions | `1-figma-define-las-decisiones` | `1-figma-defines-the-decisions` |
| `/start-here/figma-dtcg-tailwind` | 2 Figma exporta casi DTCG | 2 What Figma exports is almost DTCG | `2-figma-exporta-casi-dtcg` | `2-what-figma-exports-is-almost-dtcg` |
| `/start-here/figma-dtcg-tailwind` | 3 Una herramienta de traducción las convierte | 3 A translation tool converts them | `3-una-herramienta-de-traducción-las-convierte` | `3-a-translation-tool-converts-them` |
| `/start-here/figma-dtcg-tailwind` | 4 Tailwind CSS las convierte en clases | 4 Tailwind CSS turns them into classes | `4-tailwind-css-las-convierte-en-clases` | `4-tailwind-css-turns-them-into-classes` |
| `/start-here/figma-dtcg-tailwind` | Un solo nombre en todo el recorrido | One name along the whole journey | `un-solo-nombre-en-todo-el-recorrido` | `one-name-along-the-whole-journey` |
| `/start-here/figma-dtcg-tailwind` | Lo que hemos decidido | What we decided | `lo-que-hemos-decidido` | `what-we-decided` |
| `/start-here/what-we-teach` | Cómo está organizado | How it is organized | `cómo-está-organizado` | `how-it-is-organized` |
| `/start-here/what-we-teach` | Temario | Syllabus | `temario` | `syllabus` |
| `/start-here/what-we-teach` | Cómo es cada lección | What each lesson looks like | `cómo-es-cada-lección` | `what-each-lesson-looks-like` |
| `/start-here/what-we-teach` | Qué tendrás al terminar | What you will have at the end | `qué-tendrás-al-terminar` | `what-you-will-have-at-the-end` |
| `/start-here/what-we-teach` | Qué no enseñamos | What we don't teach | `qué-no-enseñamos` | `what-we-dont-teach` |
| `/start-here/requirements` | Figma | Figma | `figma` | `figma` |
| `/start-here/requirements` | Itinerario de código | Code track | `itinerario-de-código` | `code-track` |
| `/start-here/requirements` | Conocimientos previos | Background knowledge | `conocimientos-previos` | `background-knowledge` |
| `/start-here/how-this-site-was-made` | Quién hace qué | Who does what | `quién-hace-qué` | `who-does-what` |
| `/start-here/how-this-site-was-made` | Cómo verificamos el contenido | How we verify the content | `cómo-verificamos-el-contenido` | `how-we-verify-the-content` |
| `/start-here/how-this-site-was-made` | Si encuentras un error | If you find an error | `si-encuentras-un-error` | `if-you-find-an-error` |

### 01-fundamentals

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/fundamentals/what-is-a-token` | El problema de los valores sueltos | The problem with hard-coded values | `el-problema-de-los-valores-sueltos` | `the-problem-with-hard-coded-values` |
| `/fundamentals/what-is-a-token` | Un token es una decisión con nombre | A token is a named decision | `un-token-es-una-decisión-con-nombre` | `a-token-is-a-named-decision` |
| `/fundamentals/what-is-a-token` | Las partes de un token | The parts of a token | `las-partes-de-un-token` | `the-parts-of-a-token` |
| `/fundamentals/what-is-a-token` | Token, variable y clase no son lo mismo | Token, variable, and class are not the same | `token-variable-y-clase-no-son-lo-mismo` | `token-variable-and-class-are-not-the-same` |
| `/fundamentals/simple-types` | Los tipos simples de DTCG | The DTCG simple types | `los-tipos-simples-de-dtcg` | `the-dtcg-simple-types` |
| `/fundamentals/simple-types` | Los tipos de variable de Figma | Figma's variable types | `los-tipos-de-variable-de-figma` | `figmas-variable-types` |
| `/fundamentals/simple-types` | Cómo se corresponden | How they map to each other | `cómo-se-corresponden` | `how-they-map-to-each-other` |
| `/fundamentals/simple-types` | Color | Color | `color` | `color` |
| `/fundamentals/simple-types` | Dimensiones px y rem | Dimensions in px and rem | `dimensiones-px-y-rem` | `dimensions-in-px-and-rem` |
| `/fundamentals/simple-types` | Peso y familia tipográfica | Font weight and font family | `peso-y-familia-tipográfica` | `font-weight-and-font-family` |
| `/fundamentals/simple-types` | Interlineado | Line height | `interlineado` | `line-height` |
| `/fundamentals/simple-types` | Duración y curva de animación | Duration and easing curve | `duración-y-curva-de-animación` | `duration-and-easing-curve` |
| `/fundamentals/simple-types` | Opacidad | Opacity | `opacidad` | `opacity` |
| `/fundamentals/composite-types` | Los tipos compuestos de DTCG | The DTCG composite types | `los-tipos-compuestos-de-dtcg` | `the-dtcg-composite-types` |
| `/fundamentals/composite-types` | En Figma los compuestos son estilos | In Figma, composites are styles | `en-figma-los-compuestos-son-estilos` | `in-figma-composites-are-styles` |
| `/fundamentals/composite-types` | Los estilos de texto de DesignToken101 | The DesignToken101 text styles | `los-estilos-de-texto-de-designtoken101` | `the-designtoken101-text-styles` |
| `/fundamentals/composite-types` | Lo que no se exporta | What is not exported | `lo-que-no-se-exporta` | `what-is-not-exported` |
| `/fundamentals/composite-types` | Sombras | Shadows | `sombras` | `shadows` |
| `/fundamentals/source-of-truth` | Qué es una fuente de verdad | What is a source of truth | `qué-es-una-fuente-de-verdad` | `what-is-a-source-of-truth` |
| `/fundamentals/source-of-truth` | Dónde está la fuente en DesignToken101 | Where the source lives in DesignToken101 | `dónde-está-la-fuente-en-designtoken101` | `where-the-source-lives-in-designtoken101` |
| `/fundamentals/source-of-truth` | Por qué Figma y no el código | Why Figma and not the code | `por-qué-figma-y-no-el-código` | `why-figma-and-not-the-code` |
| `/fundamentals/source-of-truth` | Los tokens que viven en código | Tokens that live in code | `los-tokens-que-viven-en-código` | `tokens-that-live-in-code` |
| `/fundamentals/source-of-truth` | Cómo se mantiene un solo nombre | How we keep a single name | `cómo-se-mantiene-un-solo-nombre` | `how-we-keep-a-single-name` |
| `/fundamentals/exercise-inventory` | Paso 1 Elige el diseño | Step 1 Choose the design | `paso-1-elige-el-diseño` | `step-1-choose-the-design` |
| `/fundamentals/exercise-inventory` | Paso 2 Anota cada valor distinto | Step 2 Write down each distinct value | `paso-2-anota-cada-valor-distinto` | `step-2-write-down-each-distinct-value` |
| `/fundamentals/exercise-inventory` | Paso 3 Clasifica por tipo | Step 3 Classify by type | `paso-3-clasifica-por-tipo` | `step-3-classify-by-type` |
| `/fundamentals/exercise-inventory` | Paso 4 Busca casi duplicados | Step 4 Look for near duplicates | `paso-4-busca-casi-duplicados` | `step-4-look-for-near-duplicates` |
| `/fundamentals/exercise-inventory` | Paso 5 Agrupa los compuestos | Step 5 Group the composites | `paso-5-agrupa-los-compuestos` | `step-5-group-the-composites` |
| `/fundamentals/exercise-inventory` | Paso 6 Decide dónde viviría cada valor | Step 6 Decide where each value would live | `paso-6-decide-dónde-viviría-cada-valor` | `step-6-decide-where-each-value-would-live` |
| `/fundamentals/exercise-inventory` | Comprueba tu inventario | Check your inventory | `comprueba-tu-inventario` | `check-your-inventory` |

### 02-primitives

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/primitives/what-is-a-primitive` | Primitivos y semánticos | Primitives and semantic tokens | `primitivos-y-semánticos` | `primitives-and-semantic-tokens` |
| `/primitives/what-is-a-primitive` | El nombre dice qué valor es | The name says what the value is | `el-nombre-dice-qué-valor-es` | `the-name-says-what-the-value-is` |
| `/primitives/what-is-a-primitive` | Qué es una escala | What is a scale | `qué-es-una-escala` | `what-is-a-scale` |
| `/primitives/what-is-a-primitive` | Dos formas de numerar el color | Two ways to number color | `dos-formas-de-numerar-el-color` | `two-ways-to-number-color` |
| `/primitives/what-is-a-primitive` | Los primitivos de DesignToken101 | The DesignToken101 primitives | `los-primitivos-de-designtoken101` | `the-designtoken101-primitives` |
| `/primitives/spacing` | La escala de DesignToken101 | The DesignToken101 scale | `la-escala-de-designtoken101` | `the-designtoken101-scale` |
| `/primitives/spacing` | De dónde sale la base de 4 px | Where the 4 px base comes from | `de-dónde-sale-la-base-de-4-px` | `where-the-4-px-base-comes-from` |
| `/primitives/spacing` | Encajar tu inventario en la escala | Fit your inventory to the scale | `encajar-tu-inventario-en-la-escala` | `fit-your-inventory-to-the-scale` |
| `/primitives/spacing` | Espaciado negativo | Negative spacing | `espaciado-negativo` | `negative-spacing` |
| `/primitives/radius-and-border` | La escala de radio | The radius scale | `la-escala-de-radio` | `the-radius-scale` |
| `/primitives/radius-and-border` | El radio full | The full radius | `el-radio-full` | `the-full-radius` |
| `/primitives/radius-and-border` | La escala de grosor de borde | The border width scale | `la-escala-de-grosor-de-borde` | `the-border-width-scale` |
| `/primitives/typography` | Los primitivos tipográficos | The typography primitives | `los-primitivos-tipográficos` | `the-typography-primitives` |
| `/primitives/typography` | Familias | Families | `familias` | `families` |
| `/primitives/typography` | Tamaños | Sizes | `tamaños` | `sizes` |
| `/primitives/typography` | Tu escala puede ser otra | Your scale can be different | `tu-escala-puede-ser-otra` | `your-scale-can-be-different` |
| `/primitives/typography` | Pesos | Weights | `pesos` | `weights` |
| `/primitives/typography` | Interlineado y espaciado entre letras | Line height and letter spacing | `interlineado-y-espaciado-entre-letras` | `line-height-and-letter-spacing` |
| `/primitives/color-space` | Cómo se crearon los colores de DesignToken101 | How the DesignToken101 colors were created | `cómo-se-crearon-los-colores-de-designtoken101` | `how-the-designtoken101-colors-were-created` |
| `/primitives/color-space` | Espacio de color y gama | Color space and gamut | `espacio-de-color-y-gama` | `color-space-and-gamut` |
| `/primitives/color-space` | Por qué construir en oklch | Why build in oklch | `por-qué-construir-en-oklch` | `why-build-in-oklch` |
| `/primitives/color-space` | Por qué guardar en sRGB | Why store in sRGB | `por-qué-guardar-en-srgb` | `why-store-in-srgb` |
| `/primitives/color-space` | Colores fuera de gama | Out-of-gamut colors | `colores-fuera-de-gama` | `out-of-gamut-colors` |
| `/primitives/color-space` | Los límites de Figma | Figma's limits | `los-límites-de-figma` | `figmas-limits` |
| `/primitives/color-space` | El contraste se mide sobre lo que se guarda | Contrast is measured on what is stored | `el-contraste-se-mide-sobre-lo-que-se-guarda` | `contrast-is-measured-on-what-is-stored` |
| `/primitives/color-scales` | El método | The method | `el-método` | `the-method` |
| `/primitives/color-scales` | La escala del acento | The accent scale | `la-escala-del-acento` | `the-accent-scale` |
| `/primitives/color-scales` | La escala de neutros | The neutral scale | `la-escala-de-neutros` | `the-neutral-scale` |
| `/primitives/color-scales` | Lo que la escala dice sobre su uso | What the scale says about its use | `lo-que-la-escala-dice-sobre-su-uso` | `what-the-scale-says-about-its-use` |
| `/primitives/color-scales` | El nombre de las paletas | Palette names | `el-nombre-de-las-paletas` | `palette-names` |
| `/primitives/status-colors` | Escalas por tono, no por rol | Scales by hue, not by role | `escalas-por-tono-no-por-rol` | `scales-by-hue-not-by-role` |
| `/primitives/status-colors` | Cómo se construyen | How they are built | `cómo-se-construyen` | `how-they-are-built` |
| `/primitives/status-colors` | Por qué no hay escala verde | Why there is no green scale | `por-qué-no-hay-escala-verde` | `why-there-is-no-green-scale` |
| `/primitives/status-colors` | Las tres escalas | The three scales | `las-tres-escalas` | `the-three-scales` |
| `/primitives/status-colors` | red | red | `red` | `red` |
| `/primitives/status-colors` | amber | amber | `amber` | `amber` |
| `/primitives/status-colors` | blue | blue | `blue` | `blue` |
| `/primitives/status-colors` | Blanco y negro | White and black | `blanco-y-negro` | `white-and-black` |
| `/primitives/primitives-collection` | La colección de un vistazo | The collection at a glance | `la-colección-de-un-vistazo` | `the-collection-at-a-glance` |
| `/primitives/primitives-collection` | Qué se publica y qué se oculta | What is published and what is hidden | `qué-se-publica-y-qué-se-oculta` | `what-is-published-and-what-is-hidden` |
| `/primitives/primitives-collection` | Para qué sirve el scope | What the scope is for | `para-qué-sirve-el-scope` | `what-the-scope-is-for` |
| `/primitives/primitives-collection` | Lo que guarda la exportación | What the export keeps | `lo-que-guarda-la-exportación` | `what-the-export-keeps` |
| `/primitives/primitives-collection` | Los primitivos que viven en código | Primitives that live in code | `los-primitivos-que-viven-en-código` | `primitives-that-live-in-code` |
| `/primitives/primitives-collection` | Revisa tu colección | Review your collection | `revisa-tu-colección` | `review-your-collection` |
| `/primitives/exercise-scales` | Paso 1 Espaciado radio y borde | Step 1 Spacing, radius, and border | `paso-1-espaciado-radio-y-borde` | `step-1-spacing-radius-and-border` |
| `/primitives/exercise-scales` | Paso 2 Tipografía | Step 2 Typography | `paso-2-tipografía` | `step-2-typography` |
| `/primitives/exercise-scales` | Paso 3 Color | Step 3 Color | `paso-3-color` | `step-3-color` |
| `/primitives/exercise-scales` | Paso 4 Crea la colección en Figma | Step 4 Create the collection in Figma | `paso-4-crea-la-colección-en-figma` | `step-4-create-the-collection-in-figma` |
| `/primitives/exercise-scales` | Paso 5 Anota qué primitivo usa cada elemento | Step 5 Note which primitive each element uses | `paso-5-anota-qué-primitivo-usa-cada-elemento` | `step-5-note-which-primitive-each-element-uses` |
| `/primitives/exercise-scales` | Comprueba tus primitivos | Check your primitives | `comprueba-tus-primitivos` | `check-your-primitives` |

### 03-relations

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/relations/what-is-an-alias` | Un token que apunta a otro | A token that points to another | `un-token-que-apunta-a-otro` | `a-token-that-points-to-another` |
| `/relations/what-is-an-alias` | Cómo se escribe en DTCG | How it is written in DTCG | `cómo-se-escribe-en-dtcg` | `how-it-is-written-in-dtcg` |
| `/relations/what-is-an-alias` | Cadenas y referencias circulares | Chains and circular references | `cadenas-y-referencias-circulares` | `chains-and-circular-references` |
| `/relations/what-is-an-alias` | Por qué conservar la referencia | Why keep the reference | `por-qué-conservar-la-referencia` | `why-keep-the-reference` |
| `/relations/layers` | Las capas son una convención | Layers are a convention | `las-capas-son-una-convención` | `layers-are-a-convention` |
| `/relations/layers` | Tres capas | Three layers | `tres-capas` | `three-layers` |
| `/relations/layers` | Cómo se resuelve un token | How a token is resolved | `cómo-se-resuelve-un-token` | `how-a-token-is-resolved` |
| `/relations/layers` | Por qué no aplicar los primitivos | Why not to apply primitives | `por-qué-no-aplicar-los-primitivos` | `why-not-to-apply-primitives` |
| `/relations/layers` | Las capas de DesignToken101 | The DesignToken101 layers | `las-capas-de-designtoken101` | `the-designtoken101-layers` |
| `/relations/semantic-color` | Del uso al token | From use to token | `del-uso-al-token` | `from-use-to-token` |
| `/relations/semantic-color` | Fondo, texto y borde | Background, text, and border | `fondo-texto-y-borde` | `background-text-and-border` |
| `/relations/semantic-color` | Light y Dark, lo justo | Light and Dark, just enough | `light-y-dark-lo-justo` | `light-and-dark-just-enough` |
| `/relations/semantic-color` | Los semánticos de color de DesignToken101 | The DesignToken101 semantic color tokens | `los-semánticos-de-color-de-designtoken101` | `the-designtoken101-semantic-color-tokens` |
| `/relations/semantic-color` | Neutros | Neutrals | `neutros` | `neutrals` |
| `/relations/semantic-color` | Acento | Accent | `acento` | `accent` |
| `/relations/semantic-color` | Mensajes | Messages | `mensajes` | `messages` |
| `/relations/semantic-color` | El contraste decide el paso | Contrast decides the step | `el-contraste-decide-el-paso` | `contrast-decides-the-step` |
| `/relations/semantic-color` | Varios semánticos, un primitivo | Several semantic tokens, one primitive | `varios-semánticos-un-primitivo` | `several-semantic-tokens-one-primitive` |
| `/relations/semantic-color` | Un token nuevo cuando hace falta | A new token when you need one | `un-token-nuevo-cuando-hace-falta` | `a-new-token-when-you-need-one` |
| `/relations/states` | Un estado es otro token | A state is another token | `un-estado-es-otro-token` | `a-state-is-another-token` |
| `/relations/states` | Los estados de DesignToken101 | The DesignToken101 states | `los-estados-de-designtoken101` | `the-designtoken101-states` |
| `/relations/states` | Qué pide WCAG a cada estado | What WCAG asks of each state | `qué-pide-wcag-a-cada-estado` | `what-wcag-asks-of-each-state` |
| `/relations/states` | El texto en hover y active | Text in hover and active | `el-texto-en-hover-y-active` | `text-in-hover-and-active` |
| `/relations/states` | Por qué no hay disabled | Why there is no disabled | `por-qué-no-hay-disabled` | `why-there-is-no-disabled` |
| `/relations/states` | Mismo primitivo, distinto significado | Same primitive, different meaning | `mismo-primitivo-distinto-significado` | `same-primitive-different-meaning` |
| `/relations/semantic-size` | Dos radios con nombre | Two named radii | `dos-radios-con-nombre` | `two-named-radii` |
| `/relations/semantic-size` | Por qué el espaciado no tiene semánticos | Why spacing has no semantic tokens | `por-qué-el-espaciado-no-tiene-semánticos` | `why-spacing-has-no-semantic-tokens` |
| `/relations/semantic-size` | Dos medidas de maquetación | Two layout measurements | `dos-medidas-de-maquetación` | `two-layout-measurements` |
| `/relations/semantic-size` | Un hueco que apareció en código | A gap that showed up in code | `un-hueco-que-apareció-en-código` | `a-gap-that-showed-up-in-code` |
| `/relations/text-styles` | El estilo es el semántico | The style is the semantic token | `el-estilo-es-el-semántico` | `the-style-is-the-semantic-token` |
| `/relations/text-styles` | Los diez estilos | The ten styles | `los-diez-estilos` | `the-ten-styles` |
| `/relations/text-styles` | De un estilo a sus primitivos | From a style to its primitives | `de-un-estilo-a-sus-primitivos` | `from-a-style-to-its-primitives` |
| `/relations/text-styles` | Un texto sin estilo es un valor suelto | Text without a style is a hard-coded value | `un-texto-sin-estilo-es-un-valor-suelto` | `text-without-a-style-is-a-hard-coded-value` |
| `/relations/direct-values` | La regla | The rule | `la-regla` | `the-rule` |
| `/relations/direct-values` | Las cuatro excepciones | The four exceptions | `las-cuatro-excepciones` | `the-four-exceptions` |
| `/relations/direct-values` | Sin escala a la que apuntar | No scale to point to | `sin-escala-a-la-que-apuntar` | `no-scale-to-point-to` |
| `/relations/direct-values` | Un alias no cambia la opacidad | An alias doesn't change opacity | `un-alias-no-cambia-la-opacidad` | `an-alias-doesnt-change-opacity` |
| `/relations/direct-values` | Cómo se controla una excepción | How an exception is controlled | `cómo-se-controla-una-excepción` | `how-an-exception-is-controlled` |
| `/relations/component-tokens` | Qué es un token de componente | What is a component token | `qué-es-un-token-de-componente` | `what-is-a-component-token` |
| `/relations/component-tokens` | Cuándo se justifica | When it is justified | `cuándo-se-justifica` | `when-it-is-justified` |
| `/relations/component-tokens` | Lo que cuesta | What it costs | `lo-que-cuesta` | `what-it-costs` |
| `/relations/component-tokens` | Por qué DesignToken101 no la tiene | Why DesignToken101 doesn't have one | `por-qué-designtoken101-no-la-tiene` | `why-designtoken101-doesnt-have-one` |
| `/relations/component-tokens` | Cómo se añadiría | How it would be added | `cómo-se-añadiría` | `how-it-would-be-added` |
| `/relations/semantic-collections` | Las colecciones de un vistazo | The collections at a glance | `las-colecciones-de-un-vistazo` | `the-collections-at-a-glance` |
| `/relations/semantic-collections` | Los semánticos se publican | Semantic tokens are published | `los-semánticos-se-publican` | `semantic-tokens-are-published` |
| `/relations/semantic-collections` | Un scope por propiedad | One scope per property | `un-scope-por-propiedad` | `one-scope-per-property` |
| `/relations/semantic-collections` | La cadena completa | The complete chain | `la-cadena-completa` | `the-complete-chain` |
| `/relations/semantic-collections` | Alias que cruzan colecciones | Aliases that cross collections | `alias-que-cruzan-colecciones` | `aliases-that-cross-collections` |
| `/relations/semantic-collections` | Revisa tus colecciones | Review your collections | `revisa-tus-colecciones` | `review-your-collections` |
| `/relations/exercise-aliases` | Paso 1 Agrupa los usos por función | Step 1 Group the uses by function | `paso-1-agrupa-los-usos-por-función` | `step-1-group-the-uses-by-function` |
| `/relations/exercise-aliases` | Paso 2 Describe cada función | Step 2 Describe each function | `paso-2-describe-cada-función` | `step-2-describe-each-function` |
| `/relations/exercise-aliases` | Paso 3 Elige el primitivo de cada modo | Step 3 Choose the primitive for each mode | `paso-3-elige-el-primitivo-de-cada-modo` | `step-3-choose-the-primitive-for-each-mode` |
| `/relations/exercise-aliases` | Paso 4 Añade los estados | Step 4 Add the states | `paso-4-añade-los-estados` | `step-4-add-the-states` |
| `/relations/exercise-aliases` | Paso 5 Marca las excepciones | Step 5 Mark the exceptions | `paso-5-marca-las-excepciones` | `step-5-mark-the-exceptions` |
| `/relations/exercise-aliases` | Paso 6 Decide sobre la capa de componente | Step 6 Decide on the component layer | `paso-6-decide-sobre-la-capa-de-componente` | `step-6-decide-on-the-component-layer` |
| `/relations/exercise-aliases` | Comprueba tu mapa | Check your map | `comprueba-tu-mapa` | `check-your-map` |

### 04-naming

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/naming/anatomy-of-a-name` | Un nombre se lee por niveles | A name is read in levels | `un-nombre-se-lee-por-niveles` | `a-name-is-read-in-levels` |
| `/naming/anatomy-of-a-name` | Una taxonomía de referencia | A reference taxonomy | `una-taxonomía-de-referencia` | `a-reference-taxonomy` |
| `/naming/anatomy-of-a-name` | Los niveles necesarios y ninguno más | The levels you need and no more | `los-niveles-necesarios-y-ninguno-más` | `the-levels-you-need-and-no-more` |
| `/naming/anatomy-of-a-name` | Lo que no va en el nombre | What doesn't belong in the name | `lo-que-no-va-en-el-nombre` | `what-doesnt-belong-in-the-name` |
| `/naming/anatomy-of-a-name` | DTCG no fija una convención | DTCG doesn't set a convention | `dtcg-no-fija-una-convención` | `dtcg-doesnt-set-a-convention` |
| `/naming/naming-schools` | Propiedad primero | Property first | `propiedad-primero` | `property-first` |
| `/naming/naming-schools` | Pares de rol | Role pairs | `pares-de-rol` | `role-pairs` |
| `/naming/naming-schools` | Las dos escuelas frente a frente | The two schools side by side | `las-dos-escuelas-frente-a-frente` | `the-two-schools-side-by-side` |
| `/naming/naming-schools` | Por qué DesignToken101 pone la propiedad primero | Why DesignToken101 puts the property first | `por-qué-designtoken101-pone-la-propiedad-primero` | `why-designtoken101-puts-the-property-first` |
| `/naming/naming-schools` | Los pares on | The on pairs | `los-pares-on` | `the-on-pairs` |
| `/naming/naming-convention` | El orden de los niveles | The order of the levels | `el-orden-de-los-niveles` | `the-order-of-the-levels` |
| `/naming/naming-convention` | Las reglas | The rules | `las-reglas` | `the-rules` |
| `/naming/naming-convention` | El vocabulario | The vocabulary | `el-vocabulario` | `the-vocabulary` |
| `/naming/naming-convention` | Las paletas se nombran por su tono | Palettes are named after their hue | `las-paletas-se-nombran-por-su-tono` | `palettes-are-named-after-their-hue` |
| `/naming/naming-convention` | Los semánticos de tamaño | Semantic size tokens | `los-semánticos-de-tamaño` | `semantic-size-tokens` |
| `/naming/naming-convention` | Los tokens de componente | Component tokens | `los-tokens-de-componente` | `component-tokens` |
| `/naming/naming-convention` | Cómo queda en el archivo | How it looks in the file | `cómo-queda-en-el-archivo` | `how-it-looks-in-the-file` |
| `/naming/states-in-names` | Un token no puede ser también un grupo | A token can't also be a group | `un-token-no-puede-ser-también-un-grupo` | `a-token-cant-also-be-a-group` |
| `/naming/states-in-names` | La hoja explícita | The explicit leaf | `la-hoja-explícita` | `the-explicit-leaf` |
| `/naming/states-in-names` | La alternativa de DTCG | The DTCG alternative | `la-alternativa-de-dtcg` | `the-dtcg-alternative` |
| `/naming/states-in-names` | El estado en el lugar del énfasis | The state in place of the emphasis | `el-estado-en-el-lugar-del-énfasis` | `the-state-in-place-of-the-emphasis` |
| `/naming/states-in-names` | Dónde va el estado | Where the state goes | `dónde-va-el-estado` | `where-the-state-goes` |
| `/naming/states-in-names` | El vocabulario de estados fuera de los tokens | State vocabulary outside tokens | `el-vocabulario-de-estados-fuera-de-los-tokens` | `state-vocabulary-outside-tokens` |
| `/naming/name-constraints` | Un nombre, tres formas | One name, three forms | `un-nombre-tres-formas` | `one-name-three-forms` |
| `/naming/name-constraints` | La barra no se puede deshacer | The slash can't be undone | `la-barra-no-se-puede-deshacer` | `the-slash-cant-be-undone` |
| `/naming/name-constraints` | Los caracteres que admite cada formato | The characters each format allows | `los-caracteres-que-admite-cada-formato` | `the-characters-each-format-allows` |
| `/naming/name-constraints` | Mayúsculas y minúsculas | Uppercase and lowercase | `mayúsculas-y-minúsculas` | `uppercase-and-lowercase` |
| `/naming/name-constraints` | Lo que Figma deja pasar | What Figma lets through | `lo-que-figma-deja-pasar` | `what-figma-lets-through` |
| `/naming/name-constraints` | Los nombres largos | Long names | `los-nombres-largos` | `long-names` |
| `/naming/create-variables` | Las colecciones de este módulo | The collections in this module | `las-colecciones-de-este-módulo` | `the-collections-in-this-module` |
| `/naming/create-variables` | Crear una variable completa | Create a complete variable | `crear-una-variable-completa` | `create-a-complete-variable` |
| `/naming/create-variables` | Trabajar con muchas variables | Working with many variables | `trabajar-con-muchas-variables` | `working-with-many-variables` |
| `/naming/create-variables` | Si tienes que renombrar | If you have to rename | `si-tienes-que-renombrar` | `if-you-have-to-rename` |
| `/naming/exercise-naming` | Paso 1 Escribe tu convención | Step 1 Write your convention | `paso-1-escribe-tu-convención` | `step-1-write-your-convention` |
| `/naming/exercise-naming` | Paso 2 Nombra cada función | Step 2 Name each function | `paso-2-nombra-cada-función` | `step-2-name-each-function` |
| `/naming/exercise-naming` | Paso 3 Nombra los estados | Step 3 Name the states | `paso-3-nombra-los-estados` | `step-3-name-the-states` |
| `/naming/exercise-naming` | Paso 4 Revisa la lista de nombres | Step 4 Review the list of names | `paso-4-revisa-la-lista-de-nombres` | `step-4-review-the-list-of-names` |
| `/naming/exercise-naming` | Paso 5 Crea las colecciones | Step 5 Create the collections | `paso-5-crea-las-colecciones` | `step-5-create-the-collections` |
| `/naming/exercise-naming` | Paso 6 Crea tus estilos de texto | Step 6 Create your text styles | `paso-6-crea-tus-estilos-de-texto` | `step-6-create-your-text-styles` |
| `/naming/exercise-naming` | Paso 7 Pruébalas en tu diseño | Step 7 Try them in your design | `paso-7-pruébalas-en-tu-diseño` | `step-7-try-them-in-your-design` |
| `/naming/exercise-naming` | Paso 8 Prepara los modos | Step 8 Prepare the modes | `paso-8-prepara-los-modos` | `step-8-prepare-the-modes` |
| `/naming/exercise-naming` | Comprueba tus colecciones | Check your collections | `comprueba-tus-colecciones` | `check-your-collections` |

### 05-modes

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/modes/what-is-a-mode` | Una columna de valores | A column of values | `una-columna-de-valores` | `a-column-of-values` |
| `/modes/what-is-a-mode` | Tema y modo | Theme and mode | `tema-y-modo` | `theme-and-mode` |
| `/modes/what-is-a-mode` | Para qué se usan los modos | What modes are used for | `para-qué-se-usan-los-modos` | `what-modes-are-used-for` |
| `/modes/what-is-a-mode` | El modo por defecto | The default mode | `el-modo-por-defecto` | `the-default-mode` |
| `/modes/what-is-a-mode` | Lo que ya sabes | What you already know | `lo-que-ya-sabes` | `what-you-already-know` |
| `/modes/one-axis-per-collection` | Qué es un eje | What is an axis | `qué-es-un-eje` | `what-is-an-axis` |
| `/modes/one-axis-per-collection` | Dos ejes en una sola colección | Two axes in a single collection | `dos-ejes-en-una-sola-colección` | `two-axes-in-a-single-collection` |
| `/modes/one-axis-per-collection` | Una colección por eje | One collection per axis | `una-colección-por-eje` | `one-collection-per-axis` |
| `/modes/one-axis-per-collection` | Cuándo dos variaciones son un mismo eje | When two variations are the same axis | `cuándo-dos-variaciones-son-un-mismo-eje` | `when-two-variations-are-the-same-axis` |
| `/modes/one-axis-per-collection` | Las colecciones de DesignToken101 | The DesignToken101 collections | `las-colecciones-de-designtoken101` | `the-designtoken101-collections` |
| `/modes/light-and-dark` | Los patrones de la columna Dark | The patterns in the Dark column | `los-patrones-de-la-columna-dark` | `the-patterns-in-the-dark-column` |
| `/modes/light-and-dark` | No es un espejo | It is not a mirror | `no-es-un-espejo` | `it-is-not-a-mirror` |
| `/modes/light-and-dark` | Los fondos de cada modo | The backgrounds in each mode | `los-fondos-de-cada-modo` | `the-backgrounds-in-each-mode` |
| `/modes/light-and-dark` | Tokens que no cambian | Tokens that don't change | `tokens-que-no-cambian` | `tokens-that-dont-change` |
| `/modes/light-and-dark` | Valores directos por modo | Direct values per mode | `valores-directos-por-modo` | `direct-values-per-mode` |
| `/modes/light-and-dark` | Lo que los tokens no cambian | What tokens don't change | `lo-que-los-tokens-no-cambian` | `what-tokens-dont-change` |
| `/modes/create-modes` | Añadir el modo Dark | Add the Dark mode | `añadir-el-modo-dark` | `add-the-dark-mode` |
| `/modes/create-modes` | Cambiar los alias de Dark | Change the Dark aliases | `cambiar-los-alias-de-dark` | `change-the-dark-aliases` |
| `/modes/create-modes` | Cambiar el modo por defecto | Change the default mode | `cambiar-el-modo-por-defecto` | `change-the-default-mode` |
| `/modes/create-modes` | Crear la colección Layout | Create the Layout collection | `crear-la-colección-layout` | `create-the-layout-collection` |
| `/modes/create-modes` | Vincular los estilos de texto | Bind the text styles | `vincular-los-estilos-de-texto` | `bind-the-text-styles` |
| `/modes/create-modes` | Borrar un modo | Delete a mode | `borrar-un-modo` | `delete-a-mode` |
| `/modes/create-modes` | Exportar los modos | Export the modes | `exportar-los-modos` | `export-the-modes` |
| `/modes/apply-modes` | Elegir el modo de un marco | Choose a frame's mode | `elegir-el-modo-de-un-marco` | `choose-a-frames-mode` |
| `/modes/apply-modes` | En un elemento | On an element | `en-un-elemento` | `on-an-element` |
| `/modes/apply-modes` | En una página | On a page | `en-una-página` | `on-a-page` |
| `/modes/apply-modes` | Auto y la herencia | Auto and inheritance | `auto-y-la-herencia` | `auto-and-inheritance` |
| `/modes/apply-modes` | Un marco dentro de otro | A frame inside another | `un-marco-dentro-de-otro` | `a-frame-inside-another` |
| `/modes/apply-modes` | Las pantallas de DesignToken101 | The DesignToken101 screens | `las-pantallas-de-designtoken101` | `the-designtoken101-screens` |
| `/modes/apply-modes` | Instancias y componentes | Instances and components | `instancias-y-componentes` | `instances-and-components` |
| `/modes/modes-in-code` | De la colección al CSS | From the collection to CSS | `de-la-colección-al-css` | `from-the-collection-to-css` |
| `/modes/modes-in-code` | DTCG no tiene modos | DTCG has no modes | `dtcg-no-tiene-modos` | `dtcg-has-no-modes` |
| `/modes/modes-in-code` | Un bloque por modo | One block per mode | `un-bloque-por-modo` | `one-block-per-mode` |
| `/modes/modes-in-code` | El tema | The theme | `el-tema` | `the-theme` |
| `/modes/modes-in-code` | El ancho de pantalla | The screen width | `el-ancho-de-pantalla` | `the-screen-width` |
| `/modes/exercise-modes` | Paso 1 Añade el modo Dark | Step 1 Add the Dark mode | `paso-1-añade-el-modo-dark` | `step-1-add-the-dark-mode` |
| `/modes/exercise-modes` | Paso 2 Cambia los alias de Dark | Step 2 Change the Dark aliases | `paso-2-cambia-los-alias-de-dark` | `step-2-change-the-dark-aliases` |
| `/modes/exercise-modes` | Paso 3 Crea la colección Layout | Step 3 Create the Layout collection | `paso-3-crea-la-colección-layout` | `step-3-create-the-layout-collection` |
| `/modes/exercise-modes` | Paso 4 Vincula los estilos de texto | Step 4 Bind the text styles | `paso-4-vincula-los-estilos-de-texto` | `step-4-bind-the-text-styles` |
| `/modes/exercise-modes` | Paso 5 Aplica los modos a tus pantallas | Step 5 Apply the modes to your screens | `paso-5-aplica-los-modos-a-tus-pantallas` | `step-5-apply-the-modes-to-your-screens` |
| `/modes/exercise-modes` | Paso 6 Revisa las cuatro pantallas | Step 6 Review the four screens | `paso-6-revisa-las-cuatro-pantallas` | `step-6-review-the-four-screens` |
| `/modes/exercise-modes` | Paso 7 Exporta tus colecciones | Step 7 Export your collections | `paso-7-exporta-tus-colecciones` | `step-7-export-your-collections` |
| `/modes/exercise-modes` | Comprueba tus modos | Check your modes | `comprueba-tus-modos` | `check-your-modes` |

### 06-figma-to-code

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/figma-to-code/what-figma-exports` | Los archivos | The files | `los-archivos` | `the-files` |
| `/figma-to-code/what-figma-exports` | Un token por dentro | Inside a token | `un-token-por-dentro` | `inside-a-token` |
| `/figma-to-code/what-figma-exports` | Para qué sirve cada dato | What each piece of data is for | `para-qué-sirve-cada-dato` | `what-each-piece-of-data-is-for` |
| `/figma-to-code/what-figma-exports` | Por qué el valor viene resuelto | Why the value comes resolved | `por-qué-el-valor-viene-resuelto` | `why-the-value-comes-resolved` |
| `/figma-to-code/what-figma-exports` | Lo que no viene en la exportación | What the export leaves out | `lo-que-no-viene-en-la-exportación` | `what-the-export-leaves-out` |
| `/figma-to-code/normalize-the-export` | Por qué no se usa tal cual | Why it isn't used as is | `por-qué-no-se-usa-tal-cual` | `why-it-isnt-used-as-is` |
| `/figma-to-code/normalize-the-export` | Recuperar los alias | Recover the aliases | `recuperar-los-alias` | `recover-the-aliases` |
| `/figma-to-code/normalize-the-export` | El tipo sale del scope | The type comes from the scope | `el-tipo-sale-del-scope` | `the-type-comes-from-the-scope` |
| `/figma-to-code/normalize-the-export` | Las unidades | The units | `las-unidades` | `the-units` |
| `/figma-to-code/normalize-the-export` | La opacidad en float32 | Opacity in float32 | `la-opacidad-en-float32` | `opacity-in-float32` |
| `/figma-to-code/normalize-the-export` | Detenerse antes que adivinar | Stop rather than guess | `detenerse-antes-que-adivinar` | `stop-rather-than-guess` |
| `/figma-to-code/code-only-tokens` | La lista completa | The full list | `la-lista-completa` | `the-full-list` |
| `/figma-to-code/code-only-tokens` | Por qué se escriben en DTCG | Why they are written in DTCG | `por-qué-se-escriben-en-dtcg` | `why-they-are-written-in-dtcg` |
| `/figma-to-code/code-only-tokens` | Dónde viven | Where they live | `dónde-viven` | `where-they-live` |
| `/figma-to-code/code-only-tokens` | Los breakpoints, tokens que se usan de dos formas | Breakpoints, tokens used in two ways | `los-breakpoints-tokens-que-se-usan-de-dos-formas` | `breakpoints-tokens-used-in-two-ways` |
| `/figma-to-code/code-only-tokens` | Cuando Figma puede guardarlo, se mueve | When Figma can store it, it moves | `cuando-figma-puede-guardarlo-se-mueve` | `when-figma-can-store-it-it-moves` |
| `/figma-to-code/css-variables` | La herramienta de traducción | The translation tool | `la-herramienta-de-traducción` | `the-translation-tool` |
| `/figma-to-code/css-variables` | Qué le pasa a cada token | What happens to each token | `qué-le-pasa-a-cada-token` | `what-happens-to-each-token` |
| `/figma-to-code/css-variables` | El nombre | The name | `el-nombre` | `the-name` |
| `/figma-to-code/css-variables` | Los valores | The values | `los-valores` | `the-values` |
| `/figma-to-code/css-variables` | Los alias | The aliases | `los-alias` | `the-aliases` |
| `/figma-to-code/css-variables` | Los modos | The modes | `los-modos` | `the-modes` |
| `/figma-to-code/tailwind-theme` | La segunda capa | The second layer | `la-segunda-capa` | `the-second-layer` |
| `/figma-to-code/tailwind-theme` | Por qué el prefijo | Why the prefix | `por-qué-el-prefijo` | `why-the-prefix` |
| `/figma-to-code/tailwind-theme` | Un espacio de nombres por propiedad | One namespace per property | `un-espacio-de-nombres-por-propiedad` | `one-namespace-per-property` |
| `/figma-to-code/tailwind-theme` | Lo que no se expone | What is not exposed | `lo-que-no-se-expone` | `what-is-not-exposed` |
| `/figma-to-code/tailwind-theme` | Los breakpoints | The breakpoints | `los-breakpoints` | `the-breakpoints` |
| `/figma-to-code/tailwind-theme` | La familia tipográfica | The font family | `la-familia-tipográfica` | `the-font-family` |
| `/figma-to-code/tailwind-theme` | Un token de principio a fin | A token from start to finish | `un-token-de-principio-a-fin` | `a-token-from-start-to-finish` |
| `/figma-to-code/text-styles-in-code` | Lo que no exporta Figma | What Figma doesn't export | `lo-que-no-exporta-figma` | `what-figma-doesnt-export` |
| `/figma-to-code/text-styles-in-code` | La especificación es la fuente | The specification is the source | `la-especificación-es-la-fuente` | `the-specification-is-the-source` |
| `/figma-to-code/text-styles-in-code` | Un estilo, una clase | One style, one class | `un-estilo-una-clase` | `one-style-one-class` |
| `/figma-to-code/text-styles-in-code` | El interlineado, de porcentaje a multiplicador | Line height, from percentage to multiplier | `el-interlineado-de-porcentaje-a-multiplicador` | `line-height-from-percentage-to-multiplier` |
| `/figma-to-code/text-styles-in-code` | La negrita | Bold text | `la-negrita` | `bold-text` |
| `/figma-to-code/check-and-update` | El ciclo de un cambio | The cycle of a change | `el-ciclo-de-un-cambio` | `the-cycle-of-a-change` |
| `/figma-to-code/check-and-update` | Qué vigila la comprobación | What the check watches | `qué-vigila-la-comprobación` | `what-the-check-watches` |
| `/figma-to-code/check-and-update` | Los errores de diseño que detecta | The design errors it catches | `los-errores-de-diseño-que-detecta` | `the-design-errors-it-catches` |
| `/figma-to-code/check-and-update` | Lo que no puede ver | What it can't see | `lo-que-no-puede-ver` | `what-it-cant-see` |
| `/figma-to-code/exercise-figma-to-code` | Paso 1 Revisa tus archivos | Step 1 Review your files | `paso-1-revisa-tus-archivos` | `step-1-review-your-files` |
| `/figma-to-code/exercise-figma-to-code` | Paso 2 Revisa scopes y code syntax | Step 2 Review scopes and code syntax | `paso-2-revisa-scopes-y-code-syntax` | `step-2-review-scopes-and-code-syntax` |
| `/figma-to-code/exercise-figma-to-code` | Paso 3 Traduce cinco tokens | Step 3 Translate five tokens | `paso-3-traduce-cinco-tokens` | `step-3-translate-five-tokens` |
| `/figma-to-code/exercise-figma-to-code` | Paso 4 Escribe la capa 1 | Step 4 Write layer 1 | `paso-4-escribe-la-capa-1` | `step-4-write-layer-1` |
| `/figma-to-code/exercise-figma-to-code` | Paso 5 Escribe la capa 2 | Step 5 Write layer 2 | `paso-5-escribe-la-capa-2` | `step-5-write-layer-2` |
| `/figma-to-code/exercise-figma-to-code` | Paso 6 Lista tus tokens de código | Step 6 List your code-only tokens | `paso-6-lista-tus-tokens-de-código` | `step-6-list-your-code-only-tokens` |
| `/figma-to-code/exercise-figma-to-code` | Paso 7 Prepara los pares de color | Step 7 Prepare the color pairs | `paso-7-prepara-los-pares-de-color` | `step-7-prepare-the-color-pairs` |
| `/figma-to-code/exercise-figma-to-code` | Comprueba tu traducción | Check your translation | `comprueba-tu-traducción` | `check-your-translation` |

### 07-accessibility

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/accessibility/wcag-and-tokens` | WCAG 2.2 | WCAG 2.2 | `wcag-22` | `wcag-22` |
| `/accessibility/wcag-and-tokens` | Tres niveles | Three levels | `tres-niveles` | `three-levels` |
| `/accessibility/wcag-and-tokens` | Qué depende de los tokens | What depends on tokens | `qué-depende-de-los-tokens` | `what-depends-on-tokens` |
| `/accessibility/wcag-and-tokens` | Las preferencias de la persona | User preferences | `las-preferencias-de-la-persona` | `user-preferences` |
| `/accessibility/wcag-and-tokens` | APCA y WCAG 3 | APCA and WCAG 3 | `apca-y-wcag-3` | `apca-and-wcag-3` |
| `/accessibility/wcag-and-tokens` | Lo que necesitas para este módulo | What you need for this module | `lo-que-necesitas-para-este-módulo` | `what-you-need-for-this-module` |
| `/accessibility/text-contrast` | La fórmula | The formula | `la-fórmula` | `the-formula` |
| `/accessibility/text-contrast` | Los umbrales | The thresholds | `los-umbrales` | `the-thresholds` |
| `/accessibility/text-contrast` | Un par, no un color | A pair, not a color | `un-par-no-un-color` | `a-pair-not-a-color` |
| `/accessibility/text-contrast` | Cómo se comprueba un par | How to check a pair | `cómo-se-comprueba-un-par` | `how-to-check-a-pair` |
| `/accessibility/text-contrast` | Texto grande | Large text | `texto-grande` | `large-text` |
| `/accessibility/text-contrast` | Cómo cumple DesignToken101 | How DesignToken101 complies | `cómo-cumple-designtoken101` | `how-designtoken101-complies` |
| `/accessibility/text-contrast` | Fondos con transparencia | Backgrounds with transparency | `fondos-con-transparencia` | `backgrounds-with-transparency` |
| `/accessibility/non-text-contrast` | Qué pide 1.4.11 | What 1.4.11 asks for | `qué-pide-1411` | `what-1411-asks-for` |
| `/accessibility/non-text-contrast` | Qué no necesita 3:1 | What doesn't need 3:1 | `qué-no-necesita-31` | `what-doesnt-need-31` |
| `/accessibility/non-text-contrast` | Los pares de no texto de DesignToken101 | The DesignToken101 non-text pairs | `los-pares-de-no-texto-de-designtoken101` | `the-designtoken101-non-text-pairs` |
| `/accessibility/non-text-contrast` | Contra todos los fondos | Against every background | `contra-todos-los-fondos` | `against-every-background` |
| `/accessibility/non-text-contrast` | Un fondo que depende de lo que hay debajo | A background that depends on what is underneath | `un-fondo-que-depende-de-lo-que-hay-debajo` | `a-background-that-depends-on-what-is-underneath` |
| `/accessibility/use-of-color` | Qué pide 1.4.1 | What 1.4.1 asks for | `qué-pide-141` | `what-141-asks-for` |
| `/accessibility/use-of-color` | Cuándo la luminosidad cuenta | When lightness counts | `cuándo-la-luminosidad-cuenta` | `when-lightness-counts` |
| `/accessibility/use-of-color` | Los enlaces | Links | `los-enlaces` | `links` |
| `/accessibility/use-of-color` | Estados y mensajes | States and messages | `estados-y-mensajes` | `states-and-messages` |
| `/accessibility/use-of-color` | Un riesgo aceptado | An accepted risk | `un-riesgo-aceptado` | `an-accepted-risk` |
| `/accessibility/use-of-color` | Revisa tus estados | Review your states | `revisa-tus-estados` | `review-your-states` |
| `/accessibility/focus` | Tres preguntas | Three questions | `tres-preguntas` | `three-questions` |
| `/accessibility/focus` | Se ve | It is visible | `se-ve` | `it-is-visible` |
| `/accessibility/focus` | Se ve entero | It is entirely visible | `se-ve-entero` | `it-is-entirely-visible` |
| `/accessibility/focus` | Se ve bastante | It is visible enough | `se-ve-bastante` | `it-is-visible-enough` |
| `/accessibility/focus` | El anillo de DesignToken101 | The DesignToken101 ring | `el-anillo-de-designtoken101` | `the-designtoken101-ring` |
| `/accessibility/focus` | Outline, no box-shadow | Outline, not box-shadow | `outline-no-box-shadow` | `outline-not-box-shadow` |
| `/accessibility/focus` | Un color o dos | One color or two | `un-color-o-dos` | `one-color-or-two` |
| `/accessibility/size-and-spacing` | El tamaño de un objetivo | The size of a target | `el-tamaño-de-un-objetivo` | `the-size-of-a-target` |
| `/accessibility/size-and-spacing` | Un tamaño es una suma de tokens | A size is a sum of tokens | `un-tamaño-es-una-suma-de-tokens` | `a-size-is-a-sum-of-tokens` |
| `/accessibility/size-and-spacing` | Espaciado de texto | Text spacing | `espaciado-de-texto` | `text-spacing` |
| `/accessibility/size-and-spacing` | Alturas que pueden crecer | Heights that can grow | `alturas-que-pueden-crecer` | `heights-that-can-grow` |
| `/accessibility/motion-and-transparency` | El movimiento y 2.3.3 | Motion and 2.3.3 | `el-movimiento-y-233` | `motion-and-233` |
| `/accessibility/motion-and-transparency` | prefers-reduced-motion | prefers-reduced-motion | `prefers-reduced-motion` | `prefers-reduced-motion` |
| `/accessibility/motion-and-transparency` | El token no cambia, cambia si se aplica | The token stays the same, what changes is whether it applies | `el-token-no-cambia-cambia-si-se-aplica` | `the-token-stays-the-same-what-changes-is-whether-it-applies` |
| `/accessibility/motion-and-transparency` | prefers-reduced-transparency | prefers-reduced-transparency | `prefers-reduced-transparency` | `prefers-reduced-transparency` |
| `/accessibility/motion-and-transparency` | Un respaldo opaco para cada transparencia | An opaque fallback for each transparency | `un-respaldo-opaco-para-cada-transparencia` | `an-opaque-fallback-for-each-transparency` |
| `/accessibility/motion-and-transparency` | Cómo probarlo | How to test it | `cómo-probarlo` | `how-to-test-it` |
| `/accessibility/forced-colors-and-contrast` | Qué son los colores forzados | What forced colors are | `qué-son-los-colores-forzados` | `what-forced-colors-are` |
| `/accessibility/forced-colors-and-contrast` | Qué queda de los tokens | What is left of the tokens | `qué-queda-de-los-tokens` | `what-is-left-of-the-tokens` |
| `/accessibility/forced-colors-and-contrast` | DesignToken101 con colores forzados | DesignToken101 with forced colors | `designtoken101-con-colores-forzados` | `designtoken101-with-forced-colors` |
| `/accessibility/forced-colors-and-contrast` | Qué hacer con los tokens | What to do with the tokens | `qué-hacer-con-los-tokens` | `what-to-do-with-the-tokens` |
| `/accessibility/forced-colors-and-contrast` | prefers-contrast | prefers-contrast | `prefers-contrast` | `prefers-contrast` |
| `/accessibility/forced-colors-and-contrast` | Un modo de más contraste | A higher-contrast mode | `un-modo-de-más-contraste` | `a-higher-contrast-mode` |
| `/accessibility/forced-colors-and-contrast` | Cómo probarlo | How to test it | `cómo-probarlo` | `how-to-test-it` |
| `/accessibility/exercise-accessibility` | Paso 1 Completa la tabla de texto | Step 1 Complete the text table | `paso-1-completa-la-tabla-de-texto` | `step-1-complete-the-text-table` |
| `/accessibility/exercise-accessibility` | Paso 2 Añade los pares de no texto | Step 2 Add the non-text pairs | `paso-2-añade-los-pares-de-no-texto` | `step-2-add-the-non-text-pairs` |
| `/accessibility/exercise-accessibility` | Paso 3 Revisa los estados sin color | Step 3 Review the states without color | `paso-3-revisa-los-estados-sin-color` | `step-3-review-the-states-without-color` |
| `/accessibility/exercise-accessibility` | Paso 4 Revisa el foco | Step 4 Review the focus | `paso-4-revisa-el-foco` | `step-4-review-the-focus` |
| `/accessibility/exercise-accessibility` | Paso 5 Suma el tamaño de dos controles | Step 5 Add up the size of two controls | `paso-5-suma-el-tamaño-de-dos-controles` | `step-5-add-up-the-size-of-two-controls` |
| `/accessibility/exercise-accessibility` | Paso 6 Revisa las preferencias | Step 6 Review the preferences | `paso-6-revisa-las-preferencias` | `step-6-review-the-preferences` |
| `/accessibility/exercise-accessibility` | Paso 7 Escribe el registro de decisiones | Step 7 Write the decision log | `paso-7-escribe-el-registro-de-decisiones` | `step-7-write-the-decision-log` |
| `/accessibility/exercise-accessibility` | Comprueba tu revisión | Check your review | `comprueba-tu-revisión` | `check-your-review` |

### 08-final-exercise

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/final-exercise/document-the-system` | Dos cosas distintas que documentar | Two different things to document | `dos-cosas-distintas-que-documentar` | `two-different-things-to-document` |
| `/final-exercise/document-the-system` | La descripción de un token | The description of a token | `la-descripción-de-un-token` | `the-description-of-a-token` |
| `/final-exercise/document-the-system` | Qué lleva | What it includes | `qué-lleva` | `what-it-includes` |
| `/final-exercise/document-the-system` | Qué tokens llevan descripción | Which tokens have a description | `qué-tokens-llevan-descripción` | `which-tokens-have-a-description` |
| `/final-exercise/document-the-system` | El registro de decisiones | The decision log | `el-registro-de-decisiones` | `the-decision-log` |
| `/final-exercise/document-the-system` | Dónde vive la documentación | Where the documentation lives | `dónde-vive-la-documentación` | `where-the-documentation-lives` |
| `/final-exercise/version-the-system` | Por qué un número | Why a number | `por-qué-un-número` | `why-a-number` |
| `/final-exercise/version-the-system` | La API pública de un sistema de tokens | The public API of a token system | `la-api-pública-de-un-sistema-de-tokens` | `the-public-api-of-a-token-system` |
| `/final-exercise/version-the-system` | Qué cambio es qué | Which change is which | `qué-cambio-es-qué` | `which-change-is-which` |
| `/final-exercise/version-the-system` | Antes y después de 1.0.0 | Before and after 1.0.0 | `antes-y-después-de-100` | `before-and-after-100` |
| `/final-exercise/version-the-system` | Dejar un token obsoleto | Deprecate a token | `dejar-un-token-obsoleto` | `deprecate-a-token` |
| `/final-exercise/version-the-system` | El registro de cambios | The changelog | `el-registro-de-cambios` | `the-changelog` |
| `/final-exercise/final-check` | Lo que ya has comprobado | What you have already checked | `lo-que-ya-has-comprobado` | `what-you-have-already-checked` |
| `/final-exercise/final-check` | Cada token tiene un uso | Every token has a use | `cada-token-tiene-un-uso` | `every-token-has-a-use` |
| `/final-exercise/final-check` | Cada valor tiene token | Every value has a token | `cada-valor-tiene-token` | `every-value-has-a-token` |
| `/final-exercise/final-check` | Cada token está en todos sus sitios | Every token is in all its places | `cada-token-está-en-todos-sus-sitios` | `every-token-is-in-all-its-places` |
| `/final-exercise/final-check` | Lo que DTCG exige a un archivo | What DTCG requires of a file | `lo-que-dtcg-exige-a-un-archivo` | `what-dtcg-requires-of-a-file` |
| `/final-exercise/exercise-final` | Paso 1 Reúne tus decisiones | Step 1 Gather your decisions | `paso-1-reúne-tus-decisiones` | `step-1-gather-your-decisions` |
| `/final-exercise/exercise-final` | Paso 2 Describe cada token semántico | Step 2 Describe each semantic token | `paso-2-describe-cada-token-semántico` | `step-2-describe-each-semantic-token` |
| `/final-exercise/exercise-final` | Paso 3 Comprueba que cada token tiene un uso | Step 3 Check that every token has a use | `paso-3-comprueba-que-cada-token-tiene-un-uso` | `step-3-check-that-every-token-has-a-use` |
| `/final-exercise/exercise-final` | Paso 4 Comprueba que cada valor tiene token | Step 4 Check that every value has a token | `paso-4-comprueba-que-cada-valor-tiene-token` | `step-4-check-that-every-value-has-a-token` |
| `/final-exercise/exercise-final` | Paso 5 Escribe la página de documentación | Step 5 Write the documentation page | `paso-5-escribe-la-página-de-documentación` | `step-5-write-the-documentation-page` |
| `/final-exercise/exercise-final` | Paso 6 Completa tus tokens de código | Step 6 Complete your code-only tokens | `paso-6-completa-tus-tokens-de-código` | `step-6-complete-your-code-only-tokens` |
| `/final-exercise/exercise-final` | Paso 7 Genera la capa 1 de todo el sistema | Step 7 Generate layer 1 for the whole system | `paso-7-genera-la-capa-1-de-todo-el-sistema` | `step-7-generate-layer-1-for-the-whole-system` |
| `/final-exercise/exercise-final` | Paso 8 Escribe la capa 2 completa | Step 8 Write the complete layer 2 | `paso-8-escribe-la-capa-2-completa` | `step-8-write-the-complete-layer-2` |
| `/final-exercise/exercise-final` | Paso 9 Comprueba cada token en todos sus sitios | Step 9 Check every token in all its places | `paso-9-comprueba-cada-token-en-todos-sus-sitios` | `step-9-check-every-token-in-all-its-places` |
| `/final-exercise/exercise-final` | Paso 10 Publica la versión 1.0.0 | Step 10 Publish version 1.0.0 | `paso-10-publica-la-versión-100` | `step-10-publish-version-100` |
| `/final-exercise/exercise-final` | Comprueba tu sistema | Check your system | `comprueba-tu-sistema` | `check-your-system` |
| `/final-exercise/exercise-final` | Compara tu sistema | Compare your system | `compara-tu-sistema` | `compare-your-system` |

### 09-components

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/components/components-and-tokens` | El componente consume tokens | Components consume tokens | `el-componente-consume-tokens` | `components-consume-tokens` |
| `/components/components-and-tokens` | Un componente en Figma | A component in Figma | `un-componente-en-figma` | `a-component-in-figma` |
| `/components/components-and-tokens` | Un componente en React | A component in React | `un-componente-en-react` | `a-component-in-react` |
| `/components/components-and-tokens` | El mismo nombre en los dos lados | The same name on both sides | `el-mismo-nombre-en-los-dos-lados` | `the-same-name-on-both-sides` |
| `/components/components-and-tokens` | Los dos ejemplos del módulo | The two examples in this module | `los-dos-ejemplos-del-módulo` | `the-two-examples-in-this-module` |
| `/components/components-and-tokens` | Lo que no enseña este módulo | What this module doesn't teach | `lo-que-no-enseña-este-módulo` | `what-this-module-doesnt-teach` |
| `/components/anatomy-table` | Parte, estado y token | Part, state, and token | `parte-estado-y-token` | `part-state-and-token` |
| `/components/anatomy-table` | La tabla de Button | The Button table | `la-tabla-de-button` | `the-button-table` |
| `/components/anatomy-table` | La tabla de Callout | The Callout table | `la-tabla-de-callout` | `the-callout-table` |
| `/components/anatomy-table` | Cada celda tiene su contraste | Every cell has its contrast | `cada-celda-tiene-su-contraste` | `every-cell-has-its-contrast` |
| `/components/anatomy-table` | Primero la tabla | The table first | `primero-la-tabla` | `the-table-first` |
| `/components/anatomy-table` | El método del módulo | The method of this module | `el-método-del-módulo` | `the-method-of-this-module` |
| `/components/component-states` | Dos clases de estado | Two kinds of state | `dos-clases-de-estado` | `two-kinds-of-state` |
| `/components/component-states` | En Figma, una variante | In Figma, a variant | `en-figma-una-variante` | `in-figma-a-variant` |
| `/components/component-states` | En código, el navegador | In code, the browser | `en-código-el-navegador` | `in-code-the-browser` |
| `/components/component-states` | Active no es current | Active is not current | `active-no-es-current` | `active-is-not-current` |
| `/components/component-states` | Estados que anuncia ARIA | States that ARIA announces | `estados-que-anuncia-aria` | `states-that-aria-announces` |
| `/components/component-states` | Un token por estado | One token per state | `un-token-por-estado` | `one-token-per-state` |
| `/components/components-in-figma` | Una variable en cada parte | A variable in every part | `una-variable-en-cada-parte` | `a-variable-in-every-part` |
| `/components/components-in-figma` | Un trazo por marco | One stroke per frame | `un-trazo-por-marco` | `one-stroke-per-frame` |
| `/components/components-in-figma` | El texto con su estilo | Text with its style | `el-texto-con-su-estilo` | `text-with-its-style` |
| `/components/components-in-figma` | Sin modo en el componente principal | No mode in the main component | `sin-modo-en-el-componente-principal` | `no-mode-in-the-main-component` |
| `/components/components-in-figma` | Pruébalo en los cuatro modos | Test it in all four modes | `pruébalo-en-los-cuatro-modos` | `test-it-in-all-four-modes` |
| `/components/components-in-figma` | Variables que eligen una variante | Variables that choose a variant | `variables-que-eligen-una-variante` | `variables-that-choose-a-variant` |
| `/components/components-in-figma` | Un token de componente o ninguno | A component token or none | `un-token-de-componente-o-ninguno` | `a-component-token-or-none` |
| `/components/variants-to-classes` | Una celda, una clase | One cell, one class | `una-celda-una-clase` | `one-cell-one-class` |
| `/components/variants-to-classes` | Clases completas | Complete classes | `clases-completas` | `complete-classes` |
| `/components/variants-to-classes` | Lo que garantiza el tema | What the theme guarantees | `lo-que-garantiza-el-tema` | `what-the-theme-guarantees` |
| `/components/variants-to-classes` | Los corchetes | Square brackets | `los-corchetes` | `square-brackets` |
| `/components/variants-to-classes` | Clases que no se contradicen | Classes that don't contradict each other | `clases-que-no-se-contradicen` | `classes-that-dont-contradict-each-other` |
| `/components/component-accessibility` | Lo que los tokens no resuelven | What tokens don't solve | `lo-que-los-tokens-no-resuelven` | `what-tokens-dont-solve` |
| `/components/component-accessibility` | El elemento correcto | The right element | `el-elemento-correcto` | `the-right-element` |
| `/components/component-accessibility` | Un nombre que contiene lo que se ve | A name that contains what you see | `un-nombre-que-contiene-lo-que-se-ve` | `a-name-that-contains-what-you-see` |
| `/components/component-accessibility` | Estados que se anuncian | States that are announced | `estados-que-se-anuncian` | `states-that-are-announced` |
| `/components/component-accessibility` | Sin depender del color | Without relying on color | `sin-depender-del-color` | `without-relying-on-color` |
| `/components/component-accessibility` | Un borde para los colores forzados | A border for forced colors | `un-borde-para-los-colores-forzados` | `a-border-for-forced-colors` |
| `/components/design-to-code` | Dev Mode | Dev Mode | `dev-mode` | `dev-mode` |
| `/components/design-to-code` | Las variables en Dev Mode | Variables in Dev Mode | `las-variables-en-dev-mode` | `variables-in-dev-mode` |
| `/components/design-to-code` | El code syntax llega al CSS | The code syntax reaches the CSS | `el-code-syntax-llega-al-css` | `the-code-syntax-reaches-the-css` |
| `/components/design-to-code` | Code Connect | Code Connect | `code-connect` | `code-connect` |
| `/components/design-to-code` | Cuando el dibujo y la especificación no coinciden | When the drawing and the specification don't match | `cuando-el-dibujo-y-la-especificación-no-coinciden` | `when-the-drawing-and-the-specification-dont-match` |
| `/components/exercise-components` | Paso 1 Elige un control | Step 1 Choose a control | `paso-1-elige-un-control` | `step-1-choose-a-control` |
| `/components/exercise-components` | Paso 2 Escribe sus partes y sus props | Step 2 Write its parts and its props | `paso-2-escribe-sus-partes-y-sus-props` | `step-2-write-its-parts-and-its-props` |
| `/components/exercise-components` | Paso 3 Escribe la tabla de anatomía | Step 3 Write the anatomy table | `paso-3-escribe-la-tabla-de-anatomía` | `step-3-write-the-anatomy-table` |
| `/components/exercise-components` | Paso 4 Comprueba los pares nuevos | Step 4 Check the new pairs | `paso-4-comprueba-los-pares-nuevos` | `step-4-check-the-new-pairs` |
| `/components/exercise-components` | Paso 5 Crea el componente en Figma | Step 5 Create the component in Figma | `paso-5-crea-el-componente-en-figma` | `step-5-create-the-component-in-figma` |
| `/components/exercise-components` | Paso 6 Pruébalo en los cuatro modos | Step 6 Test it in all four modes | `paso-6-pruébalo-en-los-cuatro-modos` | `step-6-test-it-in-all-four-modes` |
| `/components/exercise-components` | Paso 7 Decide sobre los tokens de componente | Step 7 Decide on component tokens | `paso-7-decide-sobre-los-tokens-de-componente` | `step-7-decide-on-component-tokens` |
| `/components/exercise-components` | Paso 8 Escríbelo en código | Step 8 Write it in code | `paso-8-escríbelo-en-código` | `step-8-write-it-in-code` |
| `/components/exercise-components` | Comprueba tu componente | Check your component | `comprueba-tu-componente` | `check-your-component` |

### 10-conclusions

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/conclusions/course-summary` | Planificar | Plan | `planificar` | `plan` |
| `/conclusions/course-summary` | Crear en Figma | Create in Figma | `crear-en-figma` | `create-in-figma` |
| `/conclusions/course-summary` | Llevar al código | Take it to code | `llevar-al-código` | `take-it-to-code` |
| `/conclusions/course-summary` | Revisar y cerrar | Review and finish | `revisar-y-cerrar` | `review-and-finish` |
| `/conclusions/course-summary` | Los componentes | Components | `los-componentes` | `components` |
| `/conclusions/course-summary` | Lo que has construido | What you have built | `lo-que-has-construido` | `what-you-have-built` |
| `/conclusions/conclusions` | Un nombre, de Figma al código | One name, from Figma to code | `un-nombre-de-figma-al-código` | `one-name-from-figma-to-code` |
| `/conclusions/conclusions` | Cada token en un único sitio | Each token in a single place | `cada-token-en-un-único-sitio` | `each-token-in-a-single-place` |
| `/conclusions/conclusions` | Primero la función, después el valor | Function first, then the value | `primero-la-función-después-el-valor` | `function-first-then-the-value` |
| `/conclusions/conclusions` | Tan grande como lo que resuelve | As big as the problem it solves | `tan-grande-como-lo-que-resuelve` | `as-big-as-the-problem-it-solves` |
| `/conclusions/conclusions` | Lo que no se comprueba no se da por bueno | Nothing counts as good until it is checked | `lo-que-no-se-comprueba-no-se-da-por-bueno` | `nothing-counts-as-good-until-it-is-checked` |
| `/conclusions/conclusions` | Las herramientas tienen límites | Tools have limits | `las-herramientas-tienen-límites` | `tools-have-limits` |
| `/conclusions/conclusions` | Cada decisión, con su motivo | Every decision, with its reason | `cada-decisión-con-su-motivo` | `every-decision-with-its-reason` |
| `/conclusions/conclusions` | Después del curso | After the course | `después-del-curso` | `after-the-course` |

### 98-tools

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/tools/color-scales` | Importar en Figma | Import into Figma | `importar-en-figma` | `import-into-figma` |

### 99-resources

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/resources/sources` | Especificaciones | Specifications | `especificaciones` | `specifications` |
| `/resources/sources` | Figma | Figma | `figma` | `figma` |
| `/resources/sources` | Herramientas de código | Code tools | `herramientas-de-código` | `code-tools` |
| `/resources/sources` | Sistemas de diseño de referencia | Reference design systems | `sistemas-de-diseño-de-referencia` | `reference-design-systems` |
| `/resources/sources` | Tipografías | Typefaces | `tipografías` | `typefaces` |
| `/resources/sources` | Accesibilidad | Accessibility | `accesibilidad` | `accessibility` |
| `/resources/sources` | Artículos de autor | Articles by individual authors | `artículos-de-autor` | `articles-by-individual-authors` |
| `/resources/sources` | Foros | Forums | `foros` | `forums` |
| `/resources/sources` | Sobre cómo está hecha esta web | About how this website is made | `sobre-cómo-está-hecha-esta-web` | `about-how-this-website-is-made` |
| `/resources/figma-files` | El sistema de referencia | The reference system | `el-sistema-de-referencia` | `the-reference-system` |
| `/resources/figma-files` | Cuándo usarlo | When to use it | `cuándo-usarlo` | `when-to-use-it` |
| `/resources/figma-files` | Cómo hacer tu copia | How to make your copy | `cómo-hacer-tu-copia` | `how-to-make-your-copy` |
| `/resources/figma-files` | Qué plan necesitas | Which plan you need | `qué-plan-necesitas` | `which-plan-you-need` |
| `/resources/figma-files` | Licencia | License | `licencia` | `license` |

