# DesignToken101: Decisiones

Qué se ha decidido, en una línea por decisión. **Si algo aquí contradice una conversación, prevalece este documento.** El motivo, las fuentes y las opciones descartadas de cada una están en `proyecto/decisiones-detalle.md` (bajo demanda, P22); si el resumen y el detalle no coinciden, manda el detalle.

Estados: **Cerrada** (no se reabre sin motivo) · **Provisional** (puede cambiar antes de publicar) · **Sustituida** · **Abierta**.

## Protocolo entre sesiones

DesignToken101 se trabaja en tres sesiones de Claude que no se ven entre sí: **contenido** y **diseño** (claude.ai) y **desarrollo** (Claude Code). La fuente de verdad compartida es este repositorio (P9).

| Documento | Qué es | Quién lo cambia |
|---|---|---|
| `proyecto/decisiones.md` | Qué se decidió, en una línea (se carga en cada sesión) | Quien decide |
| `proyecto/decisiones-detalle.md` | Por qué, con fuentes y opciones descartadas | Quien decide |
| `proyecto/estado.md` | Lo que sigue abierto en cada frente (se carga en cada sesión) | Cada sesión, su apartado |
| `proyecto/historial.md` | Detalle de lo hecho: pruebas, cifras, hallazgos | Cada sesión, al cerrar un bloque |
| `proyecto/sistema-tokens-v1.md`, `proyecto/componentes-v1.md` | Especificación de los tokens y anatomía de los componentes | Cualquier sesión, con aprobación de Oscar |
| `proyecto/entrega-diseno.md` | Dónde está cada cosa en Figma y cómo pasa a código | Sesión de diseño |
| `content/`, `tools/` | Lecciones (MDX) y scripts de escalas y comprobación | Contenido; cualquier sesión |

1. Un hueco o una contradicción en la especificación no se improvisa: se plantean las opciones y **Oscar decide** en esa sesión.
2. **Quien decide, escribe**, en el mismo commit: la fila completa en `decisiones-detalle.md`, su resumen aquí (una frase, sin motivos ni fuentes) y el documento afectado. Antes, `git pull`.
3. Numeración por sesión: contenido `P`, `T`, `C`, `S`, `A`; diseño `D01…`; desarrollo `V01…`.
4. Al empezar cada bloque se relee este documento y `estado.md`; el detalle y el historial, solo cuando la tarea lo pide.
5. Los cambios en Figma que alteran la especificación siguen 1 y 2 y vuelven a comprobar el contraste.
6. La sesión de contenido refleja las decisiones en las lecciones; lo pendiente va en `estado.md`.
7. Commits pequeños que nombran la decisión (`docs: V01 elige Terrazzo`). Todo en español.

## Producto

| # | Decisión | Estado | Fecha |
|---|---|---|---|
| P1 | Web que enseña a planificar, crear e implementar tokens con Figma, DTCG y, opcionalmente, Tailwind CSS (nombre: P12). | Cerrada | 2026-09-30 |
| P2 | Público: diseñadores UI/UX, todo se sigue en Figma; itinerario de código opcional (React) en cada lección. | Cerrada | 2026-09-30 |
| P3 | La IA como hilo conductor y módulo final del curso. | Sustituida por P23 | 2026-09-30 |
| P4 | La web usa su propio sistema de tokens, con modo claro y oscuro; se diseña en Figma antes de desarrollar. | Cerrada | 2026-09-30 |
| P5 | El alumno obtiene la misma estructura, método y convención que la web, con los valores de su diseño. | Cerrada | 2026-10-06 |
| P6 | De menos a más; cada afirmación técnica con fuente oficial; la fuente, separada de la recomendación. | Cerrada | 2026-09-30 |
| P7 | La web avisa de que se hizo con Claude (Anthropic) y con revisión humana. | Cerrada | 2026-09-30 |
| P8 | Autor: Oscar Carballido. | Cerrada | 2026-09-30 |
| P9 | La fuente de verdad compartida es el repositorio, porque Claude Code no lee los Projects de claude.ai. | Cerrada | 2026-10-03 |
| P10 | Curso técnico para diseñadores; no es guía de sistemas de diseño ni curso de Figma o de interfaces. | Cerrada | 2026-10-04 |
| P11 | Un sistema tan grande como lo que resuelve: tokens para casos de uso reales, no futuros. | Cerrada | 2026-10-04 |
| P12 | El curso se llama DesignToken101; no cambian `--t101-`, el code syntax, el Resolver, el repositorio ni TokensDS. | Cerrada | 2026-10-04 |
| P13 | El curso asume Figma Professional; el plan no decide el contenido. | Cerrada | 2026-10-04 |
| P14 | Lo que no se puede comprobar no se publica; `pending` solo para contenido en preparación; en `docs/` se anota. | Cerrada | 2026-10-04 |
| P15 | El logotipo dice "DesignToken101". | Cerrada | 2026-10-05 |
| P16 | Archivos de Figma descargables: sistema de referencia y, después, diseño de partida; en Community tras licencia y prueba con Starter. | Cerrada | 2026-10-06 |
| P17 | La web no se publica sin los módulos 9 y 10 (el inglés ya no hace falta, P24); los archivos de Figma salen en el mismo bloque. | Cerrada | 2026-10-06 |
| P18 | Los archivos de Figma se enlazan desde la página "Archivos de Figma" de Recursos, y esta desde Requisitos, el ejercicio 1 y el final. | Cerrada | 2026-10-06 |
| P19 | El texto del lienzo de los archivos de Figma, en español; los nombres técnicos, en inglés. | Cerrada | 2026-10-06 |
| P20 | Módulo 10 sobre lo que recibe un agente de IA. | Sustituida por P23 | 2026-10-07 |
| P21 | `estado.md` solo con lo abierto; el detalle de lo hecho va a `historial.md`, que se lee bajo demanda. | Cerrada | 2026-10-07 |
| P22 | `decisiones.md` con una línea por decisión; el texto completo, en `decisiones-detalle.md`, bajo demanda. | Cerrada | 2026-10-07 |
| P23 | Web de educación sobre tokens, sin contenido de IA: ni módulo, ni hipótesis, ni promesas; el módulo 10 son las conclusiones del curso. | Cerrada | 2026-10-07 |
| P24 | La web se lanza solo en español: único idioma configurado y sin selector de idioma; el inglés queda aplazado (URL sin `/es/` desde V45). | Sustituida por P29 | 2026-10-07 |
| P25 | Los errores se comunican con issues de GitHub en el repositorio público; los enlazan la lección "Cómo se hizo esta web" y el pie, con una plantilla de issue en español (resuelve A11). | Cerrada | 2026-10-07 |
| P26 | Dominio de la web: `designtokens101.com`. | Cerrada | 2026-10-07 |
| P27 | La web tiene portada en `/`: título, subtítulo, un párrafo, el botón "Empezar el curso" y el símbolo del logotipo en isométrico, válido en Light y Dark (sustituye a V04; imagen precisada por D43). | Cerrada | 2026-10-07 |
| P28 | `designtokens101` es el repositorio de la librería en el que se aplica la guía de ds4agents (G22): los documentos del proyecto pasan a `proyecto/` y `docs/` queda para la documentación del sistema. | Cerrada | 2026-10-21 |
| P29 | La web tendrá también inglés, con el español como fuente: se escribe en `content/es/` y se traduce a `content/en/`; glosario, anclas y seguimiento en `proyecto/traduccion-en.md` y comparación con `npm run check:translation` (sustituye a P24; rutas y selector, V74 y V75). | Cerrada | 2026-12-29 |

## Temario

| # | Decisión | Estado | Fecha |
|---|---|---|---|
| T1 | Módulos 0 a 10 (Empezar aquí, Fundamentos, Primitivos, Relaciones, Nombrar, Modos, De Figma al código, Accesibilidad, Ejercicio final, Componentes, Conclusiones) y Recursos. | Cerrada | 2026-09-30 |
| T2 | Las escalas van antes que los alias y las capas. | Cerrada | 2026-09-30 |
| T3 | Lección: introducción, "En esta página", contenido con fuentes, Figma, `InCode`, "Lo que te llevas", Fuentes. | Cerrada | 2026-09-30 |
| T4 | Los módulos 9 y 10 no se publican sin estudiarlos y verificarlos; el 7 lleva investigación propia. | Cerrada | 2026-09-30 |
| T5 | Fuera del curso: fundamentos de Figma, CSS, React y Tailwind, plugins de tokens de terceros y estética. | Cerrada | 2026-09-30 |
| T6 | Módulo 1: cuatro lecciones y un ejercicio; cada módulo termina con un ejercicio que prepara el siguiente. | Cerrada | 2026-10-03 |
| T7 | Módulo 2: ocho lecciones y un ejercicio; Material 3 no se cita. | Cerrada | 2026-10-04 |
| T8 | Herramienta de escalas de color en un apartado "Herramientas"; se hace al final. | Cerrada | 2026-10-04 |
| T9 | Módulo 3: nueve lecciones y un ejercicio en tabla, sin Figma. | Cerrada | 2026-10-04 |
| T10 | "Lo que te llevas" en cada lección: tres viñetas antes de Fuentes. | Cerrada | 2026-10-04 |
| T11 | Módulo 4: seis lecciones y un ejercicio; Semantic color y Semantic size con un solo modo. | Cerrada | 2026-10-04 |
| T12 | Módulo 5: seis lecciones y un ejercicio; no elegir modo en un componente principal. | Cerrada | 2026-10-05 |
| T13 | Módulo 6: siete lecciones y un ejercicio que no instala nada; Terrazzo en `InCode` opcional. | Cerrada | 2026-10-05 |
| T14 | Módulo 7: ocho lecciones y un ejercicio; objetivo WCAG 2.2 AA. | Cerrada | 2026-10-05 |
| T15 | Investigación del módulo 8: documentar, comprobar el conjunto y versionar. | Cerrada | 2026-10-06 |
| T16 | Módulo 8: tres lecciones y el ejercicio final; aprobado. | Cerrada | 2026-10-06 |
| T17 | Investigación del módulo 9: tabla parte × estado → token; React en `InCode`. | Cerrada | 2026-10-06 |
| T18 | Módulo 9: siete lecciones y un ejercicio; aprobado el 2026-10-07. | Cerrada | 2026-10-06 |
| T19 | Investigación del módulo 10 sobre IA (salvo V40, que se mantiene). | Sustituida por P23 | 2026-10-07 |
| T20 | Módulo 10, Conclusiones: resumen del curso por fases y conclusiones con las ideas que lo recorren y cómo mantener el sistema; sin ejercicio. | Cerrada | 2026-10-07 |
| T21 | Herramienta de normalización en "Herramientas": la exportación de Figma a DTCG estricto en el navegador y el mismo script descargable con un mapa de scopes al principio; una función pura para las dos vías; sin paquete de npm ni Terrazzo. | Cerrada | 2026-10-07 |
| T22 | Herramientas: sección `98-tools` sin número en Referencia; normalización con .zip o carpeta, descarga en .zip propio, tipos dudosos y conflictos los decide el usuario, un solo script con mapa, todos los errores a la vez y referencias sin destino; escalas desde el hex, con curva de referencia elegible (`green` por defecto, explicada con un gráfico) tres avisos, ajustes en la URL, vista previa en claro y oscuro y exportación de los pasos elegidos (siempre 11); pruebas con `node:test`. | Cerrada | 2026-10-08 |
| T23 | La herramienta de escalas entrega dos escalas, la del color que añade el usuario y la de neutros con su tono; sin escalas de estado (quita `CheckboxGroup`). | Cerrada | 2026-10-08 |
| T24 | Nombres de las herramientas: "Generar escalas" y "Normalizar la exportación" (las URL no cambian); en el .zip de la normalización, cada carpeta con el nombre de la colección tal como lo escribe Figma. | Cerrada | 2026-10-08 |
| T25 | El archivo de "Generar escalas" no lleva code syntax ni campo de prefijo: el usuario lo añade en Figma (paso 3 de "Importar en Figma"). | Cerrada | 2026-10-08 |

## Contenido y técnica

| # | Decisión | Estado | Fecha |
|---|---|---|---|
| C1 | Stack: Next.js (App Router), TypeScript, Tailwind CSS v4, next-intl, Git y Vercel. | Cerrada | 2026-09-30 |
| C2 | Lecciones en MDX. | Cerrada | 2026-09-30 |
| C3 | `@next/mdx` con `remark-frontmatter`, `remark-mdx-frontmatter`, `remark-gfm` y `rehype-slug`; navegación hecha a mano. | Cerrada | 2026-09-30 |
| C4 | Contenido portable; no se migra a Fumadocs Core: ningún módulo necesita búsqueda, `llms.txt` ni MCP (P23). | Cerrada | 2026-09-30 |
| C5 | Inglés por defecto y español (cambiada por P24: solo español). | Sustituida por P24 | 2026-09-30 |
| C6 | `content/{locale}/NN-seccion/NN-pagina.mdx`; el prefijo ordena y no sale en la URL. | Cerrada | 2026-09-30 |
| C7 | Slugs en inglés en todos los idiomas. | Cerrada | 2026-09-30 |
| C8 | Componentes de contenido: `Callout` (note, warning, recommendation, pending) e `InCode`. | Cerrada | 2026-09-30 |
| C9 | Guía de redacción adaptada de Next.js (`content/README.md`). | Cerrada | 2026-09-30 |
| C10 | Exportación de Figma en `tokens/figma/`, una carpeta por colección, sin editar. | Cerrada | 2026-10-03 |
| C11 | En el sidebar solo está abierta la sección de la lección actual. | Cerrada | 2026-10-03 |
| C12 | Los modos del sistema se nombran como en Figma; el concepto general, en español. | Cerrada | 2026-10-04 |
| C13 | Gráficos con el componente `Flow`, hecho con tokens. | Cerrada | 2026-10-04 |
| C14 | Componente `ColorScale`, con el hex leído de los tokens (o de la herramienta con `colors`, D54). | Cerrada | 2026-10-04 |
| C15 | Sin guiones largos. | Cerrada | 2026-10-04 |
| C16 | Vídeos externos: enlace, no inserción. | Cerrada | 2026-10-04 |
| C17 | Grupos del sidebar: Diseñar los tokens, Tokens en código y Referencia. | Cerrada | 2026-10-05 |
| C18 | Componente `Takeaways` para "Lo que te llevas" (diseño cambiado por V35). | Cerrada | 2026-10-05 |
| C19 | Secciones del sidebar numeradas desde el prefijo de la carpeta; Recursos sin número; el número, alineado al inicio (cambia V40). | Cerrada | 2026-10-06 |
| C20 | Campo `meta_title` en el frontmatter: `<title>` para buscadores cuando el título solo se entiende dentro del curso; sin meta keywords. | Cerrada | 2026-10-07 |
| C21 | La barra "Tu color" de `ChromaChart` se rellena con el hex del usuario (dato, como las muestras de `ColorScale`) y lleva el borde inferior `border/neutral/strong` (cambia D56). | Cerrada | 2026-10-08 |
| C22 | En "Generar escalas", cada campo muestra su error al salir de él, además de al pulsar la descarga; el tinte sigue siendo un campo de texto con `inputMode="decimal"` (D45), sin `type="number"` (el tinte, sustituido por C23). | Cerrada | 2026-10-08 |
| C23 | El tinte de los neutros se elige con un deslizador nativo de 0 a 1 (paso 0,05) con el valor visible al lado (sustituye a D45). | Cerrada | 2026-10-08 |
| C24 | "Generar escalas" con un botón "Generar escalas": se genera al abrir la página y al pulsarlo; con un campo no válido, resumen de errores y ningún resultado (sustituye el resultado de la última entrada válida de D59). | Cerrada | 2026-10-08 |
| C25 | La curva de referencia la propone la herramienta por el tono más cercano (paso 500 de Tailwind CSS 4.3.3) hasta que el usuario elige otra (cambia el `green` por defecto de T22); el aviso de recorte pasa a nota. | Cerrada | 2026-10-08 |
| C26 | El nombre de la paleta lo propone la herramienta con el de esa curva (`gray` sin croma) hasta que el usuario lo edita. | Cerrada | 2026-10-08 |
| C27 | Resultado desactualizado en "Generar escalas": al cambiar color, tinte o curva, aviso sobre el resultado, muestras al 40 % (`opacity/inactive`, solo código, nunca texto) y descarga bloqueada hasta generar; el nombre se aplica al momento. | Cerrada | 2026-10-08 |
| C28 | El nombre propuesto pasa al resultado al generar (el escrito por el usuario, al momento); un nombre no válido bloquea la descarga. | Cerrada | 2026-10-08 |
| C29 | Deslizador del tinte con estilo propio: pulgar de 24 px (`space/600`) con borde `border/accent/strong`, pista de 4 px (`space/100`) en `border/neutral/strong`. | Cerrada | 2026-10-08 |
| C30 | El resultado desactualizado pulsa entero sin parar (de 1 a `opacity/inactive`, ciclo `duration/2000`) hasta generar; sin pulso con `prefers-reduced-motion`; riesgo de accesibilidad aceptado (2.2.2 y 1.4.3, cambia C27); no pulsan el título, el resumen de lo generado ni el aviso. | Cerrada | 2026-10-08 |
| C31 | Foco del pulgar del deslizador: hueco de `border-width/200` en `background/neutral/default` y, por fuera, el anillo de `border-width/200` en `border/focus`. | Cerrada | 2026-10-08 |

## Sistema de tokens

| # | Decisión | Estado | Fecha |
|---|---|---|---|
| S1 | Capas: primitivos y semánticos; tokens de componente solo si se justifican. | Cerrada | 2026-09-30 |
| S2 | Primitivos ocultos al publicar (precisada por S22). | Cerrada | 2026-09-30 |
| S3 | Colecciones por eje: Primitives, Semantic color (Light y Dark) y Layout. | Cerrada | 2026-09-30 |
| S4 | Nombres en minúsculas, kebab-case por segmento, palabras completas, sin valores ni temas. | Cerrada | 2026-09-30 |
| S5 | Estados con hoja explícita (`…/default`, `…/hover`). | Cerrada | 2026-09-30 |
| S6 | Code syntax Web igual a la variable CSS generada. | Cerrada | 2026-09-30 |
| S7 | En código, dos capas con `@theme inline`. | Cerrada | 2026-09-30 |
| S8 | Acento `#33CC99` (HSL 160, 60 %, 50 %); neutros tintados con su tono. | Cerrada | 2026-09-30 |
| S9 | Escalas construidas en oklch y guardadas en sRGB; sin Display P3. | Cerrada | 2026-09-30 |
| S10 | Escalas de 11 pasos con las curvas de Tailwind CSS v4 (`tools/scales.py`). | Cerrada | 2026-09-30 |
| S11 | Neutros con un tinte suave del acento. | Cerrada | 2026-09-30 |
| S12 | Inter y JetBrains Mono (OFL-1.1). | Cerrada | 2026-09-30 |
| S13 | Escalas primitivas: espaciado base 4 px, tipografía 12 a 72 px, pesos, interlineados, bordes y radios. | Cerrada | 2026-09-30 |
| S14 | Nomenclatura con la propiedad primero; pares `on-` para texto sobre color. | Cerrada | 2026-09-30 |
| S15 | Orden: categoría / propiedad / rol / énfasis / estado. | Cerrada | 2026-09-30 |
| S16 | Primitivos de color por tono; los semánticos de estado son alias de ellos. | Cerrada | 2026-09-30 |
| S17 | Convención de nombres de `sistema-tokens-v1.md` §5.2 (`danger`, énfasis `default` / `subtle` / `strong`). | Cerrada | 2026-09-30 |
| S18 | Escalas de estado `red`, `amber` y `blue`. | Cerrada | 2026-09-30 |
| S19 | `success` usa `emerald`; no hay escala `green`. | Cerrada | 2026-09-30 |
| S20 | La paleta del acento se llama `emerald`. | Cerrada | 2026-09-30 |
| S21 | Tabla semántica de §6, con los primitivos `white` y `black`. | Cerrada | 2026-09-30 |
| S22 | Visibilidad y scopes de las variables en Figma (§7). | Cerrada | 2026-09-30 |
| S23 | Semánticos de radio `radius/control` y `radius/container`. | Cerrada | 2026-09-30 |
| S24 | Estilos de texto por rol (§8), que son la fuente en código. | Cerrada | 2026-09-30 |
| S25 | Interlineado generado en código (resuelta por D01). | Cerrada | 2026-09-30 |
| S26 | Espaciado negativo solo en código (precisada por D02). | Cerrada | 2026-09-30 |
| S27 | Prefijo CSS `--t101-`. | Cerrada | 2026-09-30 |
| S28 | Sin estilos de efecto en v1. | Cerrada | 2026-09-30 |
| S29 | Familia tipográfica como variable String; el peso, como Number (D04). | Cerrada | 2026-09-30 |
| S30 | `scales.py` calcula el contraste sobre el hex guardado. | Cerrada | 2026-10-04 |
| S31 | Se mantienen los semánticos de mensaje aún sin uso. | Cerrada | 2026-10-04 |
| S32 | Un alias de Figma o con llaves no cambia la opacidad; `$ref` podría, pero no se usa. | Cerrada | 2026-10-04 |
| S33 | Tokens de componente: componente / variante / propiedad / estado. | Cerrada | 2026-10-04 |
| S34 | `focus` y `overlay` son roles; los semánticos de tamaño siguen categoría / elemento / medida. | Cerrada | 2026-10-04 |
| S35 | `background/neutral/translucent` al 96 % en Light, por el contraste del anillo de foco. | Cerrada | 2026-10-05 |
| S36 | Versión semántica del sistema; 1.0.0 al cerrar el módulo 8 (API pública ampliada por D78). | Cerrada | 2026-10-06 |
| S37 | Descripción obligatoria en los semánticos y opcional en los primitivos. | Cerrada | 2026-10-06 |
| S38 | Breakpoints de Tailwind (`sm` a `2xl`) como tokens de código, con sus nombres (excepción a S4); `breakpoint/desktop` pasa a alias de `breakpoint/lg`; sistema 1.1.0. | Cerrada | 2026-10-09 |

## Diseño

| # | Decisión | Estado | Fecha |
|---|---|---|---|
| D01 | Interlineado sin variable en Figma (la lee como píxeles); 120, 140 y 150 %. | Cerrada | 2026-09-30 |
| D02 | `space/negative/*` solo en código. | Cerrada | 2026-09-30 |
| D03 | Code syntax `var(--t101-…)`, que Dev Mode escribe tal cual y sin valor de reserva. | Cerrada | 2026-09-30 |
| D04 | Pesos tipográficos como variables Number. | Cerrada | 2026-09-30 |
| D05 | Oscar diseña los componentes; la sesión de diseño aporta la anatomía y revisa. | Cerrada | 2026-09-30 |
| D06 | `Callout` `recommendation` con el acento y `border/accent/default`; `pending` con neutros. | Cerrada | 2026-09-30 |
| D07 | `ThemeToggle`: light, dark y system; por defecto, system. | Cerrada | 2026-09-30 |
| D08 | Iconos de Lucide; código sin resaltado de colores. | Cerrada | 2026-09-30 |
| D09 | Marcos de escritorio (1440 px) y móvil (375 px); el corte se fija en código. | Cerrada | 2026-09-30 |
| D10 | Colección Layout con los tamaños de texto en Desktop y Mobile. | Cerrada | 2026-09-30 |
| D11 | Corte de escritorio en 64rem, solo en código (alias de `breakpoint/lg` desde S38). | Cerrada | 2026-09-30 |
| D12 | Tokens de estado de los controles: `hover`, `active`, `text/accent/hover` y `border/accent/strong`. | Cerrada | 2026-10-01 |
| D13 | El estado ocupa el lugar del énfasis (`text/accent/hover`). | Cerrada | 2026-10-01 |
| D14 | Sin `disabled` en v1. | Cerrada | 2026-10-01 |
| D15 | Componente `Button` con `primary` y `secondary`. | Cerrada | 2026-10-01 |
| D16 | "En esta página" sin componente propio. | Cerrada | 2026-10-01 |
| D17 | Estilo de texto `body/strong`. | Cerrada | 2026-10-02 |
| D18 | `Callout` con etiqueta fija por variante. | Cerrada | 2026-10-02 |
| D19 | En móvil, los selectores de idioma y de tema pasan al panel de navegación. | Cerrada | 2026-10-02 |
| D20 | `size/content/max-width` (960 px desde V27). | Cerrada | 2026-10-02 |
| D21 | Panel móvil a pantalla completa. | Sustituida por V25 | 2026-10-02 |
| D22 | Logotipos como imagen, fuera de "solo tokens". | Cerrada | 2026-10-02 |
| D23 | Botón principal `emerald/500` con texto `neutral/950`; fondos `white` (Light) y `neutral/950` (Dark). | Cerrada | 2026-10-02 |
| D24 | Diseño de `Flow` aprobado; `size` solo de Figma. | Cerrada | 2026-10-04 |
| D25 | `SidebarSection` con variante `current` en Figma. | Cerrada | 2026-10-04 |
| D26 | `SidebarSection` sin radio. | Cerrada | 2026-10-04 |
| D27 | Anillo de foco por dentro en el sidebar. | Cerrada | 2026-10-04 |
| D28 | `Takeaways` en Figma. | Cerrada | 2026-10-05 |
| D29 | Grupos del sidebar en Figma. | Cerrada | 2026-10-05 |
| D30 | Enlace del logotipo del autor en Figma. | Cerrada | 2026-10-05 |
| D31 | Plantillas de Figma al día con el código y la lección. | Cerrada | 2026-10-05 |
| D32 | Panel móvil lateral en Figma. | Cerrada | 2026-10-05 |
| D33 | Componentes de Figma al día con el código; el desenfoque de la cabecera, solo en código. | Cerrada | 2026-10-05 |
| D34 | `ColorScale` en Figma. | Cerrada | 2026-10-05 |
| D35 | Logotipo "DesignToken101" en Figma: 184 × 44 y 143 × 34 px. | Cerrada | 2026-10-05 |
| D36 | Número del módulo en `SidebarSection`; en Figma se aceptan las cifras proporcionales (columna de ancho mínimo desde D40). | Cerrada | 2026-10-06 |
| D37 | Estructura del archivo de referencia; iconos como componentes locales. | Cerrada | 2026-10-06 |
| D38 | Nombres en inglés en Figma; TokensDS con todas las páginas; la referencia se obtiene duplicándolo. | Cerrada | 2026-10-06 |
| D39 | Borde del `Button` `primary` con la variable del fondo; `secondary` corregido; anillo en capa aparte. | Cerrada | 2026-10-06 |
| D40 | Número de `SidebarSection` en un marco de ancho mínimo `space/600`, alineado al inicio (C19); secciones 8 a 10 en las plantillas. | Cerrada | 2026-10-07 |
| D41 | Enlace a los issues en `SiteFooter`, junto al aviso de P7; `Link` con `size=caption`. | Cerrada | 2026-10-07 |
| D42 | Plantilla de la portada con sidebar: texto, botón y hueco para la imagen de Oscar. | Cerrada | 2026-10-07 |
| D43 | Imagen de la portada: dos renders en mapa de bits (Light y Dark), PNG de 880 px con el radio en CSS (cambia el SVG de P27). | Cerrada | 2026-10-07 |
| D44 | Anatomía de los componentes de las herramientas aprobada (`componentes-v1.md` §5): `TextField`, `Select`, `Checkbox` y `CheckboxGroup`, `FileUpload` y `FileItem`, `TypeDecision`, `ErrorSummary`, `ChromaChart` y `ScalePreview`; sin tokens nuevos. | Cerrada | 2026-10-08 |
| D45 | Tinte de los neutros con un `TextField` numérico de 0 a 1, sin deslizador. | Cerrada | 2026-10-08 |
| D46 | Los pasos que se exportan se eligen en una columna "Exportar" de la tabla de cada escala, con los 11 marcados. | Cerrada | 2026-10-08 |
| D47 | Un campo con error no cambia de borde: el error lo dicen el texto y el icono en `text/danger/default`; sin token `border/danger/strong`. | Cerrada | 2026-10-08 |
| D48 | La vista previa de las escalas va sobre blanco y sobre el `neutral/950` generado para el usuario, no sobre los fondos de la web. | Cerrada | 2026-10-08 |
| D49 | La zona para soltar de `FileUpload` tiene el borde continuo. | Cerrada | 2026-10-08 |
| D50 | Las páginas de Herramientas usan `LessonHeader` como las lecciones, con sección, título, descripción y fecha de revisión. | Cerrada | 2026-10-08 |
| D51 | Plantillas de las herramientas: el estado con resultado en Desktop y Mobile, Light y Dark, y un marco Desktop Light con errores por página. | Cerrada | 2026-10-08 |
| D52 | `ErrorSummary` va encima del botón de descarga. | Cerrada | 2026-10-08 |
| D53 | Cinco iconos nuevos de Lucide en TokensDS: `li:upload`, `li:folder-open`, `li:download`, `li:link` y `li:circle-alert`. | Cerrada | 2026-10-08 |
| D54 | `ColorScale` acepta los hex de la herramienta con una prop `colors` (y `name`) en lugar de `palette` (cambia C14). | Cerrada | 2026-10-08 |
| D55 | Componentes de las herramientas en Figma (marco `Tools`): primera versión de la sesión de diseño, a petición de Oscar, que la revisa (excepción puntual a D05). | Cerrada | 2026-10-08 |
| D56 | Cambios de Oscar en los componentes de las herramientas (revisión de D55): `ChromaChart` con barras como filas de tabla (relleno `background/neutral/strong`, borde inferior, sin radio; la destacada en `background/accent/strong/default`) y `ScalePreview` con cada escala en una tira continua; los otros ocho, sin cambios. | Cerrada | 2026-10-08 |
| D57 | La lista de `FileUpload` es un slot `files` (como `children` de `Flow`): la instancia lleva tantos `FileItem` como archivos. | Cerrada | 2026-10-08 |
| D58 | `ScalePreview` con variante `size` solo de Figma: `large`, dos columnas; `small`, paneles apilados (por debajo de 64rem). | Cerrada | 2026-10-08 |
| D59 | Plantilla con errores de Escalas de color: color y tinte no válidos, `ErrorSummary` con dos enlaces y el resultado de la última entrada válida. | Cerrada | 2026-10-08 |
| D60 | Plantilla con errores de Completar la exportación: los cuatro .zip de DesignToken101 más un `Foundations.zip` de ejemplo, dos `TypeDecision` sin tipo y `ErrorSummary`; sin resumen ni descargas por archivo mientras falte una decisión. | Cerrada | 2026-10-08 |
| D61 | T23 en Figma: plantillas de Escalas de color sin el bloque "Escalas de estado" ni las escalas red, amber y blue; `ScalePreview` con `emerald` y `neutral`; `CheckboxGroup` borrado de TokensDS. | Cerrada | 2026-10-08 |
| D62 | Cambio de Oscar en `ColorScaleStep`: el paso destacado va en una caja (`background/neutral/strong`, borde `border/neutral/default`, `radius/control`, relleno `space/200`) y su muestra no lleva borde; la etiqueta sigue siendo obligatoria. | Cerrada | 2026-10-08 |
| D63 | `ColorScale`: todos los pasos con relleno `space/200` (y borde transparente en código) para que el destacado quede alineado; la etiqueta del destacado se parte después de cada "/". | Cerrada | 2026-10-08 |
| D64 | Fase 2 de la guía de ds4agents en TokensDS (G28): piloto en los marcos de su nivel, descripciones con la plantilla de la guía, anotaciones en la variante (no en el conjunto), dev resources al archivo de código y capa del icono de `Icon` renombrada a `Glyph`. | Cerrada | 2026-10-21 |
| D65 | Fase 3 de la guía de ds4agents (G29): descripciones de token con dos partes (para qué sirve y su restricción) y sin referencias internas, en `sistema-tokens-v1.md`; regla de capas por categoría según S22 en `docs/rules/rules-tokens.md`; `radius/nested` nuevo para elementos dentro de un contenedor; sistema 1.2.0 (token renombrado en D66). | Cerrada | 2026-10-21 |
| D66 | `radius/nested` pasa a `radius/group` (mismo ID, alias de `radius/300`): el radio del carril que agrupa varios controles, en CodeTabs y ThemeToggle (corrige D65); el sistema sigue en 1.2.0, con su fila corregida (excepción a S36). | Cerrada | 2026-10-21 |
| D67 | Fase 4 de la guía de ds4agents terminada: `docs/` con fundamento de color, cinco componentes del piloto, dos patrones, voz y tono y reglas; guidelines de Figma generadas desde `docs/`; `validate-docs` en CI; línea "Docs:" y enlace de documentación en TokensDS. | Cerrada | 2026-10-22 |
| D68 | Code Connect del piloto con archivos de plantilla `.figma.ts` (CLI), uno por componente de Figma y junto a su componente en `src/components`, para los seis del piloto; no con Code Connect UI, que no traduce propiedades. | Cerrada | 2026-10-22 |
| D69 | Las conexiones con plantilla (D68) no llevan instrucciones para el MCP; las reglas llegan al agente por la descripción del componente en Figma (con la línea "Docs:") y por `docs/`. | Cerrada | 2026-10-22 |
| D70 | Los 26 iconos `li:*` de TokensDS se conectan con Code Connect con un archivo batch, cada uno a su componente de lucide-react; Button lee el icono anidado con `executeTemplate` y no con `name`, que no está documentado. Amplía D68 fuera del piloto. | Cerrada | 2026-10-22 |
| D71 | Los fragmentos de Code Connect de CodeBlock, CodePreview y AnnotatedCode usan la sintaxis del MDX (bloque de código con metadatos, `preview` y `<AnnotatedCode>`), no JSX de `<CodeBlock>`; Takeaways, también. Fuera: `showCopied`, `size`, `tab`, CodeTabs y CodeTab. El lenguaje sigue siendo jsx: no se puede cambiar por plantilla. | Cerrada | 2026-10-22 |
| D72 | ds4agents copia literalmente `docs/`, salvo `inventory.md` y `content/voice-and-tone.md`, a su `docs/sistema/libreria/` (G35 de ds4agents, ampliada el 2026-10-23); un cambio en lo copiado incluye, en la misma tarea, avisar a Oscar de que hay que copiarlo. | Cerrada | 2026-10-23 |
| D73 | `AGENTS.md` en la raíz con las reglas del sistema, el mapa de `docs/`, el uso del MCP de Figma y Code Connect y los comandos (fase 6 de G22, paso 1); `CLAUDE.md` lo importa con `@AGENTS.md` y guarda el flujo del proyecto. | Cerrada | 2026-10-23 |
| D74 | Skills `build-ui` y `review-ui` en `.claude/skills/` (fase 6 de G22, paso 3), coherentes con `AGENTS.md`; cada comprobación de `review-ui` sale de una regla de `docs/` o de las reglas no negociables de `AGENTS.md` y la cita, con `check:tokens` y `check:content` donde ya comprueban. | Cerrada | 2026-10-23 |
| D75 | Sistema de diseño DesignToken101 en Claude con `/design-sync` (fase 6 de G22): solo los cinco componentes del piloto, con un paquete propio en `.design-sync/` (sin `dist/` ni Storybook), la cabecera de convenciones sacada de `AGENTS.md` y `docs/`, y revisión visual de Oscar en Light en lugar de la captura automática. | Cerrada | 2026-10-23 |
| D76 | DesignToken101 pasa de claude.ai/design a Claude después de la próxima `/design-sync`, con las variables `--tw-*` y los tokens de duración, curva y opacidad marcados `/* @kind other */` desde `.design-sync/` y `Takeaways` con ejemplo en JSX en `docs/components/takeaways.md` (G36 de ds4agents; precisada por V62). | Cerrada | 2026-11-01 |
| D77 | Fase 6 de G22 cerrada: `data-theme` documentado en `docs/foundations/color.md` y el paso 6 de la lista del capítulo 6 (Project) no se aplica, porque Oscar trabaja solo (G38 de ds4agents). | Cerrada | 2026-11-01 |
| D78 | Un `CHANGELOG.md` para todo el sistema (Keep a Changelog): la API pública de S36 incluye también los componentes, sus props y las reglas escritas de `docs/` y `AGENTS.md`; 1.3.0 con `docs/`, Code Connect y la capa de agente; la tabla de versiones sale de `sistema-tokens-v1.md` (fase 7 de G22). | Cerrada | 2026-11-01 |
| D79 | Evaluaciones de la fase 7 de G22 en `evals/`: diez tareas, tres intentos por tarea con `claude -p` en copias limpias sin `evals/`, por tandas; se puntúan con `npm run check:ui`, `check:tokens`, `check:content`, `review-ui` y la nota de Oscar; la segunda tarea desde Figma usa un marco nuevo de Oscar. | Cerrada | 2026-11-01 |

## Desarrollo

| # | Decisión | Estado | Fecha |
|---|---|---|---|
| V01 | Esqueleto: Next.js 16.3, next-intl 4.14, Tailwind CSS 4.3, `@next/mdx` y TypeScript 7. | Cerrada | 2026-10-03 |
| V02 | Una lección sin traducir se muestra en español, con aviso. | Cerrada | 2026-10-03 |
| V03 | Prefijo de idioma siempre en la URL. | Sustituida por V45 | 2026-10-03 |
| V04 | Sin portada: `/` lleva a la primera lección (antes `/{locale}`, V45). | Sustituida por P27 | 2026-10-03 |
| V05 | El nombre de cada sección va en su `meta.json`. | Cerrada | 2026-10-03 |
| V06 | Terrazzo 2.7 con una normalización propia delante (`tools/figma-to-dtcg.mjs`). | Cerrada | 2026-10-03 |
| V07 | Color en hex en el CSS. | Cerrada | 2026-10-03 |
| V08 | Modos con el Resolver de DTCG 2025.10. | Cerrada | 2026-10-03 |
| V09 | Tailwind: espacios de nombres por propiedad y `--*: initial` (riesgo aceptado: no documentado). | Cerrada | 2026-10-03 |
| V10 | Dark con `[data-theme="dark"]` y con `prefers-color-scheme` en modo system. | Cerrada | 2026-10-03 |
| V11 | Familias tipográficas de reserva en la capa de Tailwind. | Cerrada | 2026-10-03 |
| V12 | `npm run tokens` genera las capas 1 y 2; `npm run check:tokens` las comprueba. | Cerrada | 2026-10-03 |
| V13 | Fuentes con `next/font`. | Cerrada | 2026-10-03 |
| V14 | Grosor de borde con `border-(length:--t101-…)`. | Cerrada | 2026-10-03 |
| V15 | Estilos de texto como utilidades `type-*`. | Cerrada | 2026-10-03 |
| V16 | `size/sidebar/width` = 304 px. | Cerrada | 2026-10-03 |
| V17 | Sidebar fijo en escritorio. | Cerrada | 2026-10-03 |
| V18 | Icono y etiqueta del `Callout` en `text/{rol}/default`. | Cerrada | 2026-10-03 |
| V19 | "En esta página" con viñetas. | Cerrada | 2026-10-03 |
| V20 | Logotipos para Dark. | Cerrada | 2026-10-03 |
| V21 | El tema elegido se guarda en `localStorage`. | Cerrada | 2026-10-03 |
| V22 | Panel móvil como `<dialog>` modal. | Cerrada | 2026-10-03 |
| V23 | `SidebarItem` sin radio. | Cerrada | 2026-10-03 |
| V24 | Tokens de movimiento solo en código; sin animación con `prefers-reduced-motion`. | Cerrada | 2026-10-03 |
| V25 | Panel móvil lateral con overlay (sustituye a D21). | Cerrada | 2026-10-03 |
| V26 | Selectores sin marca inferior en la opción actual (riesgo de accesibilidad aceptado). | Cerrada | 2026-10-03 |
| V27 | Ancho máximo del contenido: 960 px. | Cerrada | 2026-10-03 |
| V28 | Cabecera sticky con fondo translúcido y desenfoque. | Cerrada | 2026-10-03 |
| V29 | `ColorScale` entre 1024 y ~1060 px: se acepta que el hex baje de línea. | Cerrada | 2026-10-04 |
| V30 | `SidebarSection` con estado `current` (no `active`). | Cerrada | 2026-10-04 |
| V31 | La opacidad se escribe con el decimal de Figma, no en float32. | Cerrada | 2026-10-04 |
| V32 | Cada bloque de modo lleva todos los tokens de su colección. | Cerrada | 2026-10-04 |
| V33 | `check:tokens` exige que el code syntax sea la ruta de la variable. | Cerrada | 2026-10-04 |
| V34 | Icono de la web (favicon) desde el símbolo del logotipo. | Cerrada | 2026-10-05 |
| V35 | `Takeaways` con fondo de acento y sin borde. | Cerrada | 2026-10-05 |
| V36 | El logotipo del autor enlaza a su web. | Cerrada | 2026-10-05 |
| V37 | `semantic.py` comprueba todos los pares y su cifra de referencia. | Cerrada | 2026-10-05 |
| V38 | El título de `LessonHeader` parte las palabras que no caben. | Cerrada | 2026-10-05 |
| V39 | El nombre de archivo de `CodeBlock` baja de línea, sin puntos suspensivos. | Cerrada | 2026-10-05 |
| V40 | Número de sección desde el prefijo; ancho mínimo `space/600`; alineado al inicio desde C19 (antes, al final). | Cerrada | 2026-10-06 |
| V41 | El tema se conserva cuando React vuelve a montar el layout (nació con el cambio de idioma, que ya no existe: V45). | Cerrada | 2026-10-06 |
| V42 | Borde transparente en `Button` `primary`. | Cerrada | 2026-10-06 |
| V43 | `check:tokens` busca valores arbitrarios en `src/`. | Cerrada | 2026-10-06 |
| V44 | Tailwind solo busca clases en `src/` (`source("..")`). | Cerrada | 2026-10-07 |
| V45 | Sin enrutado por idioma (configuración básica de next-intl): idioma fijo `es`, sin `[locale]`, proxy ni selector; URL `/{sección}/{lección}`. | Sustituida por V74 | 2026-10-07 |
| V46 | `check:content` busca clases con corchetes en el CSS generado, fuera de las excepciones de V43. | Cerrada | 2026-10-07 |
| V47 | Portada en `/` según §3.10: subtítulo en `<hgroup>`, metadatos con el nombre delante, imágenes como `Logo` (V20); C19 y pie de P25 aplicados. | Cerrada | 2026-10-07 |
| V48 | Portada centrada en vertical en `main` (`main` en columna flex, `Hero` con `my-auto`); imágenes de 440 × 441 con `object-cover`. | Cerrada | 2026-10-07 |
| V49 | `<title>` de lección = `meta_title` o `title` + " · DesignToken101" (C20), con una función y no con `title.template`. | Cerrada | 2026-10-07 |
| V50 | `metadataBase` `https://designtokens101.com` en el layout raíz y URL canónica en cada página. | Cerrada | 2026-10-07 |
| V51 | `sitemap.ts` (portada y lecciones, sin `lastmod`, `priority` ni `changefreq`) y `robots.ts`. | Cerrada | 2026-10-07 |
| V52 | Open Graph y X en cada página con su título y descripción; imagen `share.png` de 1200 × 630 y tarjeta `summary_large_image` (antes, `home-light.png` y `summary`). | Cerrada | 2026-10-07 |
| V53 | Node 24.x en Vercel con `"engines": { "node": "24.x" }` en `package.json`. | Cerrada | 2026-10-07 |
| V54 | Generar escalas: color y nombre en una fila desde desktop; la explicación de la curva, como pie de `ChromaChart` con enlace a la lección; la propuesta, como ayuda del `Select` y "(sugerida)" en su opción; el aviso de desactualizado (C27), en un `Callout` `warning` con `role="status"` encima de "Generar escalas". | Cerrada | 2026-10-09 |
| V55 | Generar escalas: color y nombre en dos columnas iguales con las filas compartidas (`TextField` con `subgrid` y `children` para el hex resultante) y ayuda del nombre más corta (precisa V54). | Cerrada | 2026-10-09 |
| V56 | Componente `AnnotatedCode` (diseño de Claude en Figma, excepción a D05): bloque de código con `marks="…"` por número de línea dentro de `<AnnotatedCode>` y leyenda como lista ordenada de Markdown; marca con número y "nota" oculto, sin copiarse. | Cerrada | 2026-10-09 |
| V57 | "Tipos simples": sin variables de opacidad en Figma; dos colores con `alpha` y `opacity/inactive` solo de código. | Cerrada | 2026-10-09 |
| V58 | "Por qué Figma y no el código": sin Enterprise queda *Import mode* (manual, modo a modo); motivos: el público, la importación manual y el CSS en `rem`; *Import mode* también en "Qué es DTCG". | Cerrada | 2026-10-09 |
| V59 | "Generar escalas" enlaza a colorgods (https://colorgods.com), su versión ampliada, con un `Callout` `recommendation` después de la herramienta; también en el README. | Cerrada | 2026-10-14 |
| V60 | Componente `CodePreview` (diseño de Claude en Figma, excepción a D05, como V56): `CodeBlock` con pestañas Markdown / Vista previa para bloques markdown marcados con `preview`; la vista previa se renderiza en el build; copiar copia siempre el markdown fuente. | Cerrada | 2026-10-21 |
| V61 | Primer archivo de guidelines de la librería de Figma: `docs/rules/anti-patterns.md`, con tres escenarios (dos `Button` `primary` en una vista, `Callout` elegido por el color, `Takeaways` fuera del final), sacados de la especificación; se sube a mano a TokensDS. | Cerrada | 2026-10-21 |
| V62 | `/* @kind other */` solo después de las declaraciones, en la misma línea, y no dentro de los `@property` de Tailwind (precisa D76). | Cerrada | 2026-11-01 |
| V63 | La cabecera de convenciones de Claude dice que la navegación (`SiteHeader`, `Sidebar`, `LessonHeader`, `PageNav`, `SiteFooter`, `MobileNav`, `ThemeToggle`) no está en el paquete y que en una página de lección se diseña solo la columna de contenido; el paquete sigue con los cinco componentes del piloto (D75). | Cerrada | 2026-11-01 |
| V64 | Primera tanda de D79 puntuada: 3 en los nueve intentos; en la conversión de `review-ui`, una fila de voz y tono cuenta como un valor literal y no cuentan las de texto de la tarea o del diseño; E02 se supera con `lesson-page.md` y `checklist.md` dice que es solo para ds4agents. | Cerrada | 2026-11-02 |
| V65 | Las evaluaciones de la fase 7 se cierran con la primera tanda: un intento por tarea, sin intentos 2 y 3 ni E08 (precisa D79). | Cerrada | 2026-11-02 |
| V66 | `CONTRIBUTING.md`: se aceptan las dos propuestas de desarrollo, la tarea de `evals/` en la Definition of Done (un intento) y retirar un componente fuera de las páginas de componentes de TokensDS. | Cerrada | 2026-11-02 |
| V67 | Hallazgos de la primera tanda decididos: 35:843 se actualiza al pasar los marcos Lesson a ejemplos (al ampliar el sistema); texto de relleno de Code Connect aceptado; `build-ui` sin cambios; sin navegador en los intentos; la próxima tanda convierte las nueve en regresión; `review-ui` con tres o más filas, 1; `components.md` sigue en las guidelines; `rounded-100` fuera del piloto, al ampliar. | Cerrada | 2026-11-02 |
| V68 | CodePreview pasa a `stable`: texto `text/neutral/default` en `hover` y `active` de la pestaña no actual (D12, como `ThemeToggle`; 9,84:1 en Dark) en código y en TokensDS, y código en línea de la vista previa con `Code` (en Figma, sin fondo). | Cerrada | 2026-11-02 |
| V69 | Vercel Web Analytics en el layout raíz (solo visitas, activado sin esperar a Vercel), página `/privacy` fuera de `content/` con los issues de GitHub como canal de contacto, y tercer párrafo en `SiteFooter` con el patrón de P25 (TokensDS, §4.8 y código; G42 de ds4agents). | Cerrada | 2026-11-19 |
| V70 | Sistema 1.3.1 (PATCH) con V64, V68 y V69; TokensDS se publica con la nota "1.3.1". | Cerrada | 2026-11-19 |
| V71 | `/design-sync` publica directamente en Claude: el repositorio es la única fuente y el sistema de Claude no se edita a mano. No se borra el sistema en Claude para volver a moverlo. Primera sincronización con el flujo nuevo, hecha el 2026-12-29 (precisa D76; G43 de ds4agents). | Cerrada | 2026-12-29 |
| V72 | Las guidelines de TokensDS se suben con el servidor MCP de Figma desde `npm run docs:figma`; Oscar revisa y publica la librería (G45 de ds4agents). | Cerrada | 2026-12-29 |
| V73 | La próxima tanda de evaluaciones repite cada tarea sin la capa de agente, como línea de base (precisa D79 y V67; G46 de ds4agents). | Cerrada | 2026-12-29 |
| V74 | Web en español e inglés: el español sin prefijo (sus URL no cambian) y el inglés en `/en`; sin detección de idioma ni cookies; 404 propio en cada idioma, `hreflang` y sitemap con los dos (sustituye a V45). | Cerrada | 2026-12-29 |
| V75 | `LanguageSwitcher` vuelve a la cabecera y al panel móvil: enlaces normales que recargan la página y el mismo alto que `ThemeToggle` (la marca de la opción actual, V79). | Cerrada | 2026-12-29 |
| V76 | `tools/figma-to-dtcg.mjs`, un solo script en dos idiomas: comentarios en inglés, mensajes en español por defecto y en inglés con `--lang en`; la web lo descarga en el idioma de la página; los demás scripts siguen en español. | Cerrada | 2026-12-29 |
| V77 | GitHub Actions ejecuta `npm test`, `check:translation`, `build` y `check:content` en cada pull request y en `main` (`ci.yml`), además de `docs:check`. | Cerrada | 2026-12-29 |
| V78 | Sistema 1.4.0 (MINOR): `LanguageOption` y `LanguageSwitcher` vuelven a TokensDS, en la cabecera y en el panel móvil, sin tokens nuevos. | Cerrada | 2026-12-29 |
| V79 | `LanguageSwitcher` sin borde en la opción actual: se marca igual que `ThemeToggle`, con el mismo riesgo de 1.4.1 y 1.4.11 aceptado en V26 (cambia V75). | Cerrada | 2026-12-29 |
| V80 | Las lecciones presentan los selectores de idioma y de tema como un mismo riesgo aceptado (V26, V79), en los dos idiomas; en TokensDS, los iconos no elegidos de `ThemeOption` pasan a `text/neutral/subtle`, como el código. | Cerrada | 2026-12-29 |
| V81 | Los errores del original anotados en `proyecto/traduccion-en.md` se corrigen en los dos idiomas; plantilla de issue también en inglés; `feat/en` se fusiona en `main`. | Cerrada | 2026-12-29 |
| V82 | La página 404 lleva `<title>` en los dos idiomas ("Página no encontrada · DesignToken101"), con el componente `<title>` de React en `not-found.tsx`. | Cerrada | 2026-12-29 |

## Abiertas

| # | Decisión | Quién | Bloquea |
|---|---|---|---|
| Ninguna | | | |
