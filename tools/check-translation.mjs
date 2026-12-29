// Compara cada lección de content/en con su original de content/es (P29). Adaptado de ds4agents (G49).
// La tabla de encabezados y anclas se lee de proyecto/traduccion-en.md.
// Comprueba: frontmatter, títulos (también los de meta.json), encabezados, URL externas, enlaces internos y sus anclas, bloques de
// código, tablas, listas, componentes, restos en español, guiones largos y compilación del MDX.
// Uso: node tools/check-translation.mjs [módulo]   (por ejemplo, 00-start-here; sin módulo, todos los traducidos)
// Un error hace fallar el script. Un aviso (⚠) se revisa a mano.
import fs from 'node:fs';
import path from 'node:path';
import { compile } from '@mdx-js/mdx';
import GithubSlugger from 'github-slugger';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import { parse as parseYaml } from 'yaml';

const ROOT = path.join(import.meta.dirname, '..');
const read = (...parts) => fs.readFileSync(path.join(ROOT, ...parts), 'utf8');
const only = process.argv[2];
const errors = [];
const warnings = [];

// Tabla: | ruta | encabezado | heading | `ancla` | `anchor` |, con ruta "*" para los comunes.
const table = new Map();
const titles = new Map();
for (const line of read('proyecto/traduccion-en.md').split('\n')) {
  const row = /^\| `(\*|\/[\w/-]+)` \| (.+?) \| (.+?) \| `(.+?)` \| `(.+?)` \|$/.exec(line);
  if (row) table.set(`${row[1]}#${row[4]}`, { heading: row[3], anchor: row[5] });
  // Títulos de módulo (`00-start-here`) y de página (`/start-here/requirements`): | clave | español | English |
  const title = /^\| `(\/?[\w/-]+)` \| ([^|]+?) \| ([^|]+?) \|$/.exec(line);
  if (title) titles.set(title[1], { es: title[2], en: title[3] });
  const group = /^\| Grupo \| (.+?) \| (.+?) \|$/.exec(line);
  if (group) titles.set(group[1], { es: group[1], en: group[2] });
}
const lookup = (route, anchor) => table.get(`${route}#${anchor}`) ?? table.get(`*#${anchor}`);

// Separa los bloques de código del resto.
function parse(source) {
  const block = /^---\n([\s\S]*?)\n---\n/.exec(source);
  const prose = [];
  const code = [];
  let fence = null;
  for (const line of source.slice(block[0].length).split('\n')) {
    const mark = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
    if (!fence && mark) {
      fence = mark[1];
      code.push({ info: mark[2].trim(), lines: [] });
    } else if (fence && mark && mark[1].startsWith(fence) && !mark[2].trim()) fence = null;
    else if (fence) code.at(-1).lines.push(line);
    else prose.push(line);
  }
  const text = prose.join('\n');
  const slugger = new GithubSlugger();
  return {
    frontmatter: parseYaml(block[1]),
    text,
    code,
    headings: prose.flatMap((line) => {
      const h = /^(#{1,6}) (.+)$/.exec(line);
      return h ? [{ level: h[1].length, text: h[2], anchor: slugger.slug(h[2].replace(/`/g, '')) }] : [];
    }),
  };
}

const all = (text, regex) => [...text.matchAll(regex)].map((m) => m[1] ?? m[0]);
const sorted = (list) => [...list].sort();
function same(label, es, en, page, target = errors) {
  const a = sorted(es);
  const b = sorted(en);
  if (JSON.stringify(a) === JSON.stringify(b)) return;
  const minus = (x, y) => {
    const rest = [...y];
    return x.filter((item) => {
      const i = rest.indexOf(item);
      if (i >= 0) rest.splice(i, 1);
      return i < 0;
    });
  };
  target.push(`${page}: ${label}\n    solo en es: ${minus(a, b).join(' · ') || 'nada'}\n    solo en en: ${minus(b, a).join(' · ') || 'nada'}`);
}

const URLS = /https?:\/\/[^\s)"'`<>|]+/g;
const INTERNAL = /\]\((\/[^)]*|#[^)]*)\)|href="(\/[^"]*)"/g;
const internal = (text) => [...text.matchAll(INTERNAL)].map((m) => (m[1] ?? m[2]).split('#'));
const TEXT_PROPS = /\b(title|meta|caption|highlightLabel)=(?:"[^"]*"|'[^']*')/g;
const tags = (text) => all(text.replace(/`[^`\n]*`/g, ''), /<\/?[A-Z][^>]*>/g).map((tag) => tag.replace(TEXT_PROPS, '$1'));
const tableRows = (text) => all(text, /^\s*\|.*$/gm).map((row) => `${row.replace(/\\\||`[^`]*`/g, '').split('|').length - 2} columnas`);
// En un filename que empieza por una ruta solo cambia la nota entre paréntesis; si no, es un texto ("Válido en DTCG 2025.10") y se traduce.
const NOTES = { abreviado: 'abridged', extracto: 'excerpt', fragmento: 'excerpt', fragmentos: 'excerpts', ejercicio: 'exercise', continuación: 'continued' };
// Nombres de archivo de ejemplo que el alumno crea: se traducen igual en el nombre y en el código que lo lee.
const FILES = { 'tokens/sistema.resolver.json': 'tokens/system.resolver.json' };
const info = (text) =>
  text.replace(/filename="([^"]*)"/, (_, name) =>
    /^[\w./-]+\.\w+(?: |$)/.test(name) ? `filename=${(FILES[name] ?? name).replace(/ y /g, ' and ').replace(/ \(([^)]+)\)$/, (m, notes) => ` (${notes.split(', ').map((note) => NOTES[note] ?? note).join(', ')})`)}` : 'filename=texto',
  );
const listItems = (text) => all(text, /^\s*(?:[-*]|\d+\.) /gm).map((item) => item.trim());
// En español el signo % va separado (150 %) y en inglés no. --lang en solo está en inglés (V76).
const inlineCode = (text) => all(text, /`([^`\n]+)`/g).map((code) => code.replace(/(\d) %/g, '$1%').replace(/ ?--lang en$/, '')).filter(Boolean);
const numbers = (text) => all(text.replace(URLS, '').replace(/(\d)[.,](?=\d{3}\b)/g, '$1'), /\d+(?:[.,]\d+)*/g).map((n) => n.replace(',', '.'));
const SPANISH = /[áéíóúüñÁÉÍÓÚÑ¿¡«»]|(?<![\w/.#-])(?:el|la|los|las|un|una|del|al|que|con|para|por|se|es|en|de|si|sin|cuando|como|más|página|módulo|lección|sí)(?![\w/-]|\.\w)/i;
const SPANISH_Y = /(?<![\w/.#-])y(?![\w/-]|\.\w)/; // en minúscula: "use Y" es inglés

const chapters = fs.readdirSync(path.join(ROOT, 'content/es')).filter((n) => /^\d{2}-/.test(n) && (!only || n === only));
if (!chapters.length) throw new Error(`No existe el módulo ${only}`);
const keys = (value, prefix = '') =>
  value && typeof value === 'object' ? Object.entries(value).flatMap(([k, v]) => keys(v, `${prefix}.${k}`)) : [prefix];

// Los textos de la interfaz se traducen con 98-tools: hasta entonces no se comparan.
if (only ? only === '98-tools' : fs.existsSync(path.join(ROOT, 'content/en/98-tools'))) {
  same('claves de messages', keys(JSON.parse(read('messages/es.json'))), keys(JSON.parse(read('messages/en.json'))), 'messages/en.json');
}
{
  const pages = (locale) => JSON.parse(read('content', locale, 'meta.json')).pages;
  const expected = pages('es').map((p) => p.replace(/^---(.+)---$/, (m, name) => `---${titles.get(name)?.en}---`));
  if (expected.join() !== pages('en').join()) errors.push('content/en/meta.json: no coincide con el de es y la tabla de grupos');
}

const pending = [];
let checked = 0;
for (const chapter of chapters) {
  const dir = path.join(ROOT, 'content/en', chapter);
  if (!fs.existsSync(dir)) {
    if (only) errors.push(`${chapter}: sin traducir`);
    else pending.push(chapter);
    continue;
  }
  same('archivos', fs.readdirSync(path.join(ROOT, 'content/es', chapter)), fs.readdirSync(dir), chapter);
  const { title } = JSON.parse(read('content/en', chapter, 'meta.json'));
  if (title !== titles.get(chapter)?.en) errors.push(`${chapter}/meta.json: "${title}" debería ser "${titles.get(chapter)?.en}"`);
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.mdx'))) {
    const page = `${chapter}/${file}`;
    const route = `/${chapter.slice(3)}/${file.slice(3, -4)}`;
    const source = read('content/en', page);
    const es = parse(read('content/es', page));
    const en = parse(source);
    checked++;

    same('claves del frontmatter', Object.keys(es.frontmatter), Object.keys(en.frontmatter), page);
    if (String(es.frontmatter.lastReviewed) !== String(en.frontmatter.lastReviewed)) errors.push(`${page}: lastReviewed distinto`);
    if (es.frontmatter.title !== titles.get(route)?.es || en.frontmatter.title !== titles.get(route)?.en) {
      errors.push(`${page}: el título no coincide con la tabla ("${titles.get(route)?.en}")`);
    }

    if (es.headings.length !== en.headings.length) errors.push(`${page}: ${es.headings.length} encabezados en es y ${en.headings.length} en en`);
    es.headings.forEach((h, i) => {
      const expected = lookup(route, h.anchor);
      const actual = en.headings[i];
      if (!expected) errors.push(`${page}: "${h.text}" no está en la tabla`);
      else if (!actual || actual.text !== expected.heading || actual.level !== h.level || actual.anchor !== expected.anchor) {
        errors.push(`${page}: "${h.text}" debería ser "${expected.heading}" y es "${actual?.text}"`);
      }
    });

    const code = (doc) => doc.code.flatMap((block) => block.lines).join('\n');
    same('URL externas', all(es.text, URLS), all(en.text, URLS), page);
    same('URL en bloques de código', all(code(es), URLS).map((url) => url.replace('ejemplo.com', 'example.com')), all(code(en), URLS), page);
    const translate = ([target, anchor]) => {
      if (!anchor) return target;
      const row = lookup(target || route, decodeURIComponent(anchor));
      if (!row) errors.push(`${page}: el ancla ${target}#${anchor} no está en la tabla`);
      return `${target}#${row?.anchor}`;
    };
    same('enlaces internos', internal(es.text).map(translate), internal(en.text).map((l) => l.join('#')), page);
    same('bloques de código', es.code.map((b) => info(b.info)), en.code.map((b) => info(b.info)), page);
    es.code.forEach((block, i) => {
      if (en.code[i] && en.code[i].lines.length !== block.lines.length) {
        warnings.push(`${page}: bloque ${i + 1} (${block.info}) con ${block.lines.length} líneas en es y ${en.code[i].lines.length} en en`);
      }
    });
    same('tablas (filas y columnas)', tableRows(es.text), tableRows(en.text), page);
    same('listas', listItems(es.text), listItems(en.text), page);
    same('componentes', tags(es.text), tags(en.text), page);
    same('código en línea', inlineCode(es.text), inlineCode(en.text), page, warnings);
    same('números', numbers(es.text), numbers(en.text), page, warnings);
    same('negritas', all(es.text, /\*\*[^*]+\*\*/g).map(() => '**'), all(en.text, /\*\*[^*]+\*\*/g).map(() => '**'), page, warnings);

    source.split('\n').forEach((line, i) => {
      const clean = line.replace(URLS, '').replace(/Cubic Bézier|--lang en/g, ''); // término en inglés con tilde y opción del script (V76)
      if (SPANISH.test(clean) || SPANISH_Y.test(clean)) errors.push(`${page}:${i + 1}: posible resto en español: ${line.trim()}`);
      if (line.includes('—')) errors.push(`${page}:${i + 1}: guion largo`);
    });
    try {
      await compile(source, { remarkPlugins: [remarkFrontmatter, remarkGfm] });
    } catch (error) {
      errors.push(`${page}: no compila: ${error.message}`);
    }
  }
}

if (warnings.length) console.log(`${warnings.length} aviso(s) para revisar:\n⚠ ${warnings.join('\n⚠ ')}\n`);
if (errors.length) {
  console.error(`${errors.length} error(es):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
if (pending.length) console.log(`Sin traducir: ${pending.join(', ')}.`);
console.log(`Lecciones comparadas: ${checked}. Sin errores.`);
