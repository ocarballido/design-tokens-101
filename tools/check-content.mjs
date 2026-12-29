// Comprueba el HTML prerenderizado por `next build` (paso 4 de proyecto/estado.md):
//   1. Cada enlace "#ancla" de una lección apunta a un id que existe en la página.
//      El fragmento se compara descodificado, como hace el navegador
//      (https://html.spec.whatwg.org/multipage/browsing-the-web.html#find-a-potential-indicated-element).
//   2. El sidebar sigue el orden de los prefijos NN- de content/es y no muestra los prefijos.
//   3. Los enlaces internos de las lecciones llevan a una página generada.
//   4. Grupos del sidebar (C17): uno por separador "---Texto---" de content/{locale}/meta.json,
//      con role="group" y aria-labelledby a su etiqueta.
//   5. Números de sección (C19, V40): cada cabecera muestra el prefijo de su carpeta (01- → 1),
//      salvo las de referencia (prefijo de 90 o más), que van sin número.
//   6. CSS generado (V46): ninguna clase con valor arbitrario entre corchetes fuera de las
//      excepciones de V43 (tools/arbitrary-allowed.mjs). check:tokens lo mira en src/; aquí se mira
//      lo que se publica, venga de donde venga (V44).
//   7. CodePreview (V60): `preview` solo en bloques markdown o md. En otro lenguaje,
//      tools/rehype-code-meta.mjs no lo aplica; aquí se avisa, para que no se pierda sin decirlo.
//   8. Idiomas (V74): cada página lleva lang en <html>, su URL canónica, hreflang de todos los idiomas y
//      el selector con el idioma actual marcado; un enlace interno no cambia de idioma.
// Español sin prefijo en la URL e inglés con /en (V74). La estructura sale de content/es (P29).
// Uso: npm run build && npm run check:content

import fs from 'node:fs';
import path from 'node:path';
import { ARBITRARY_ALLOWED } from './arbitrary-allowed.mjs';
import { PREVIEW_LANGUAGES, hasPreview } from './rehype-code-meta.mjs';

const ROOT = process.cwd();
const HTML_DIR = path.join(ROOT, '.next/server/app');
const CONTENT_DIR = path.join(ROOT, 'content/es');
const SITE_URL = 'https://designtokens101.com';
const PREFIXES = { es: '', en: '/en' };
const LOCALES = Object.keys(PREFIXES);
const STATIC_DIR = path.join(ROOT, '.next/static');

if (!fs.existsSync(HTML_DIR)) {
  console.error('No hay build. Ejecuta antes `npm run build`.');
  process.exit(1);
}

const errors = [];
const decodeEntities = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// Orden esperado: carpetas y archivos ordenados por su prefijo de dos cifras, sin el prefijo.
const byPrefix = (names) =>
  names.filter((n) => /^\d{2}-/.test(n)).sort((a, b) => Number(a.slice(0, 2)) - Number(b.slice(0, 2)));
const paths = byPrefix(fs.readdirSync(CONTENT_DIR)).flatMap((section) =>
  byPrefix(fs.readdirSync(path.join(CONTENT_DIR, section)).filter((f) => f.endsWith('.mdx'))).map(
    (file) => `/${section.slice(3)}/${file.slice(3, -'.mdx'.length)}`,
  ),
);

// Separadores de meta.json raíz.
const groupLabels = (locale) => {
  const file = path.join(ROOT, 'content', locale, 'meta.json');
  return JSON.parse(fs.readFileSync(file, 'utf8')).pages.map((p) => /^---(.+)---$/.exec(p)?.[1].trim()).filter(Boolean);
};

// C19, V40: número de cada sección en el orden de meta.json, sacado del prefijo de su carpeta
// ("-" = sin número: prefijo de 90 o más, secciones de referencia).
const sectionNumbers = (locale) => {
  const file = path.join(ROOT, 'content', locale, 'meta.json');
  return JSON.parse(fs.readFileSync(file, 'utf8'))
    .pages.filter((p) => !/^---(.+)---$/.test(p))
    .map((p) => (Number(p.slice(0, 2)) >= 90 ? '-' : String(Number(p.slice(0, 2)))));
};

let anchorCount = 0;
let accentedCount = 0;

for (const locale of LOCALES) {
  const expected = paths.map((href) => `${PREFIXES[locale]}${href}`);
  const pages = new Set(expected);

  for (const [index, page] of expected.entries()) {
    const file = path.join(HTML_DIR, locale, `${paths[index].slice(1)}.html`);
    if (!fs.existsSync(file)) {
      errors.push(`${page}: no se generó la página`);
      continue;
    }
    const html = fs.readFileSync(file, 'utf8');

    // 1. Anclas
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => decodeEntities(m[1])));
    for (const [, raw] of html.matchAll(/href="#([^"]+)"/g)) {
      const fragment = decodeURIComponent(decodeEntities(raw));
      anchorCount++;
      if (/[^\x00-\x7F]/.test(fragment)) accentedCount++;
      if (!ids.has(fragment)) errors.push(`${page}: el enlace #${fragment} no tiene destino`);
    }

    // 2. Sidebar
    const nav = /<nav[^>]*data-component="Sidebar"[^>]*>([\s\S]*?)<\/nav>/.exec(html);
    if (!nav) {
      errors.push(`${page}: no hay sidebar`);
    } else {
      const order = [...nav[1].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
      if (order.join() !== expected.join()) {
        errors.push(`${page}: orden del sidebar inesperado:\n    ${order.join('\n    ')}`);
      }
      if (order.some((h) => /\/\d{2}-/.test(h))) errors.push(`${page}: el sidebar muestra prefijos numéricos`);
      const current = [...nav[1].matchAll(/<a[^>]*aria-current="page"[^>]*href="([^"]+)"|<a[^>]*href="([^"]+)"[^>]*aria-current="page"/g)];
      if (current.length !== 1 || (current[0][1] ?? current[0][2]) !== page) {
        errors.push(`${page}: aria-current="page" no marca solo la lección actual`);
      }
      // 4. Grupos
      const groups = [...nav[1].matchAll(/<div role="group" aria-labelledby="([^"]+)"[^>]*>\s*<p id="([^"]+)"[^>]*>([^<]*)<\/p>/g)];
      const labels = groups.map((m) => decodeEntities(m[3]));
      if (labels.join() !== groupLabels(locale).join()) {
        errors.push(`${page}: grupos del sidebar inesperados: ${labels.join(', ') || 'ninguno'}`);
      }
      if (groups.some((m) => m[1] !== m[2])) errors.push(`${page}: un grupo del sidebar no apunta a su etiqueta`);
      // 5. Números de sección (C19, V40)
      const numbers = [...nav[1].matchAll(/<button[^>]*aria-expanded[^>]*>([\s\S]*?)<\/button>/g)].map(
        (m) => /<span[^>]*data-section-number[^>]*>([^<]*)<\/span>/.exec(m[1])?.[1] ?? '-',
      );
      if (numbers.join() !== sectionNumbers(locale).join()) {
        errors.push(`${page}: números de sección inesperados: ${numbers.join(', ')} (se esperaba ${sectionNumbers(locale).join(', ')})`);
      }
    }

    // 3. Enlaces internos del contenido
    const article = /<article[\s\S]*<\/article>/.exec(html)?.[0] ?? '';
    for (const [, target] of article.matchAll(/href="(\/[^"#]*)(?:#[^"]*)?"/g)) {
      if (!pages.has(target)) errors.push(`${page}: enlace interno roto o en otro idioma ${target}`);
    }

    // 8. Idiomas (V74)
    if (!new RegExp(`<html[^>]*\\slang="${locale}"`).test(html)) errors.push(`${page}: <html> sin lang="${locale}"`);
    if (!html.includes(`<link rel="canonical" href="${SITE_URL}${page}"/>`)) errors.push(`${page}: URL canónica inesperada`);
    for (const [language, prefix] of [...Object.entries(PREFIXES), ['x-default', PREFIXES.es]]) {
      const link = `<link rel="alternate" hrefLang="${language}" href="${SITE_URL}${prefix}${paths[index]}"/>`;
      if (!html.includes(link)) errors.push(`${page}: falta el hreflang ${language}`);
    }
    const header = /<header[\s\S]*?<\/header>/.exec(html)?.[0] ?? '';
    for (const other of LOCALES) {
      const link = [...header.matchAll(/<a [^>]*>/g)].map((m) => m[0]).find((tag) => tag.includes(` lang="${other}"`));
      if (!link?.includes(`href="${PREFIXES[other]}${paths[index]}"`)) errors.push(`${page}: el selector no lleva a la misma página en ${other}`);
      else if (link.includes('aria-current="true"') !== (other === locale)) errors.push(`${page}: idioma actual mal marcado en el selector`);
    }
  }
}

// 6. Valores arbitrarios en el CSS generado (V46). Cada selector de clase se desescapa
//    (.p-\[13px\] → p-[13px]) y se busca con las mismas expresiones que la comprobación 8 de
//    check-tokens.mjs: clase con valor arbitrario y propiedad arbitraria, sin las variantes (…]:).
const cssFiles = fs
  .readdirSync(STATIC_DIR, { recursive: true })
  .filter((file) => file.endsWith('.css'))
  .map((file) => path.join(STATIC_DIR, file));
const cssArbitrary = new Set();
for (const file of cssFiles) {
  for (const [, escaped] of fs.readFileSync(file, 'utf8').matchAll(/\.((?:\\.|[\w-])+)/g)) {
    const cls = escaped.replace(/\\(.)/g, '$1');
    for (const [match] of [
      ...cls.matchAll(/[a-z0-9-]+-\[[^\]]+\](?!:)/g),
      ...cls.matchAll(/(?<![\w-])\[[a-z-]+:[^\]]+\](?!:)/g),
    ]) {
      cssArbitrary.add(match);
    }
  }
}
if (!cssFiles.length) errors.push('No hay CSS en .next/static');
for (const cls of cssArbitrary) {
  if (!(cls in ARBITRARY_ALLOWED)) errors.push(`CSS generado: valor arbitrario ${cls} (no sale de src/ o falta su excepción, V43–V46)`);
}

// 7. `preview` fuera de un bloque markdown (V60), en las fuentes MDX de todos los idiomas.
let previewCount = 0;
const mdxFiles = fs
  .readdirSync(path.join(ROOT, 'content'), { recursive: true })
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => path.join(ROOT, 'content', file));
for (const file of mdxFiles) {
  fs.readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, index) => {
      const fence = /^\s*(`{3,}|~{3,})([\w-]*)\s*(.*)$/.exec(line);
      if (!fence || !hasPreview(fence[3])) return;
      previewCount++;
      if (!PREVIEW_LANGUAGES.includes(fence[2])) {
        errors.push(`${path.relative(ROOT, file)}:${index + 1}: \`preview\` en un bloque ${fence[2] || 'sin lenguaje'} (solo markdown o md, V60)`);
      }
    });
}

console.log(`Páginas: ${paths.length} por idioma (${LOCALES.join(', ')})`);
console.log(`CSS generado: ${cssFiles.length} archivo(s) · ${cssArbitrary.size} clases con corchetes (${[...cssArbitrary].filter((c) => c in ARBITRARY_ALLOWED).length} excepciones)`);
console.log(`Bloques con preview (CodePreview): ${previewCount}`);
console.log(`Anclas comprobadas: ${anchorCount} (${accentedCount} con tildes u otros caracteres no ASCII)`);
for (const locale of LOCALES) {
  console.log(`Grupos del sidebar (${locale}): ${groupLabels(locale).join(', ')}`);
  console.log(`Números de sección (${locale}, "-" sin número): ${sectionNumbers(locale).join(', ')}`);
}
console.log(`Orden esperado del sidebar:\n  ${paths.join('\n  ')}`);

if (errors.length) {
  console.error(`\n${errors.length} error(es):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log('\nSin errores.');
