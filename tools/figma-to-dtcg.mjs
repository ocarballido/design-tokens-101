// Converts the Figma export (tokens/figma/, C10) into strict DTCG 2025.10 (tokens/dtcg/).
// Reasons and tests: proyecto/paso-7-tokens.md §1 and §3 (V06) and proyecto/investigacion-herramientas.md §6 (T21, T22).
// The "Normalize the export" tool on the website uses this same file (the normalize function).
//
// What Figma exports and what this script does:
//   1. Alias to another collection: resolved value, with the reference only in $extensions["com.figma.aliasData"]
//      → DTCG reference: "color/neutral/950" → "{color.neutral.950}". An alias within the same
//      collection already comes out as a DTCG reference in $value ("{space.100}") and is left as is.
//   2. The DTCG type comes from the Figma scope (a design decision, S22), never from the value: the Format
//      Module forbids guessing it. SCOPE_TYPES, right below, says which scope gives which type.
//   3. `dimension` has a unit: 16 → { "value": 16, "unit": "px" }.
//   4. It removes the root $extensions (com.figma.modeName): the file name already tells the mode.
//   5. Opacity (alpha) in float32: Figma exports 90% as 0.8999999761581421, which in hex gives e5
//      (89.8%). It is replaced with the shortest decimal with the same float32 (0.9 → e6): it is the value
//      typed in Figma, not an approximation (V31). If the alpha isn't a float32, it is left as is.
// If a token has no type decided in SCOPE_TYPES, or a reference has no target, the script
// reports everything at once and writes nothing.
//
// Usage: node tools/figma-to-dtcg.mjs (or npm run tokens). Messages in Spanish or English: --lang es, --lang en.

// Language of the messages when --lang isn't given. The website writes the language of the page here (V76).
export const LANG = 'es';

// <scope-types>
// Para cada tipo de Figma, qué scope (tal como lo escribe la exportación) da qué tipo DTCG.
// Añade aquí tus decisiones. La clave puede ser un scope ('LINE_HEIGHT'), varios scopes unidos
// con "+" en orden alfabético ('FONT_STYLE+GAP') o '(sin scopes)'. Tipos posibles en TYPE_OPTIONS;
// 'exclude' deja el token fuera de la salida.
export const SCOPE_TYPES = {
  number: {
    FONT_STYLE: 'fontWeight',
    GAP: 'dimension',
    CORNER_RADIUS: 'dimension',
    STROKE_FLOAT: 'dimension',
    FONT_SIZE: 'dimension',
    WIDTH_HEIGHT: 'dimension',
  },
  string: {
    FONT_FAMILY: 'fontFamily',
  },
  boolean: {},
};
// </scope-types>

// DTCG types that can be chosen for each Figma type (investigacion-herramientas.md §6.3).
export const TYPE_OPTIONS = {
  number: ['dimension', 'number', 'fontWeight', 'exclude'],
  string: ['fontFamily', 'exclude'],
  boolean: ['number', 'exclude'],
};

// The key of a token without scopes, in each language. SCOPE_TYPES accepts both.
const NO_SCOPES = { es: '(sin scopes)', en: '(no scopes)' };

// Everything the user reads: the messages of the command line and the note above SCOPE_TYPES.
const TEXTS = {
  es: {
    note: `// Para cada tipo de Figma, qué scope (tal como lo escribe la exportación) da qué tipo DTCG.
// Añade aquí tus decisiones. La clave puede ser un scope ('LINE_HEIGHT'), varios scopes unidos
// con "+" en orden alfabético ('FONT_STYLE+GAP') o '(sin scopes)'. Tipos posibles en TYPE_OPTIONS;
// 'exclude' deja el token fuera de la salida.`,
    files: 'archivos',
    excluded: 'excluidos',
    unresolved: 'Tokens sin tipo DTCG decidido:',
    without: 'sin scopes',
    with: (key) => `con ${key}`,
    decide: 'Decide el tipo de cada uno y añádelo a SCOPE_TYPES, al principio de este archivo. Por ejemplo:',
    missingRefs: 'Referencias sin destino (el token al que apuntan no está en los archivos):',
    nothingWritten: 'No se ha escrito nada en tokens/dtcg/.',
  },
  en: {
    note: `// For each Figma type, which scope (as the export writes it) gives which DTCG type.
// Add your decisions here. The key can be one scope ('LINE_HEIGHT'), several scopes joined
// with "+" in alphabetical order ('FONT_STYLE+GAP'), or '(no scopes)'. Possible types in TYPE_OPTIONS;
// 'exclude' leaves the token out of the output.`,
    files: 'files',
    excluded: 'excluded',
    unresolved: 'Tokens without a decided DTCG type:',
    without: 'without scopes',
    with: (key) => `with ${key}`,
    decide: 'Decide the type of each one and add it to SCOPE_TYPES, at the top of this file. For example:',
    missingRefs: "References without a target (the token they point to isn't in the files):",
    nothingWritten: 'Nothing has been written to tokens/dtcg/.',
  },
};

// A DTCG reference: the whole value in braces (Format Module 2025.10, Aliases / References).
const isReference = (value) => typeof value === 'string' && /^\{[^{}]+\}$/.test(value);

// Shortest decimal that Figma stores as the same float32 (point 5).
function float32Decimal(value) {
  if (Math.fround(value) !== value) return value;
  for (let digits = 1; digits <= 9; digits++) {
    const candidate = Number(value.toPrecision(digits));
    if (Math.fround(candidate) === value) return candidate;
  }
  return value;
}

// Figma type: a Boolean comes out as `number` with com.figma.type "boolean" (checked on 2026-10-08).
function figmaType(token) {
  const declared = token.$extensions?.['com.figma.type'];
  return token.$type === 'number' && declared === 'boolean' ? 'boolean' : token.$type;
}

export function scopeKey(scopes, lang = LANG) {
  return scopes.length ? [...scopes].sort().join('+') : NO_SCOPES[lang];
}

// The type decided for these scopes, or null if there is no decision (no scopes, ALL_SCOPES, a scope
// without a type in the map, or scopes that would give different types).
export function typeFor(type, scopes, map = SCOPE_TYPES) {
  const byScope = map[type] ?? {};
  const keys = scopes.length ? [scopeKey(scopes)] : Object.values(NO_SCOPES);
  const key = keys.find((item) => item in byScope);
  if (key) return byScope[key];
  const types = [...new Set(scopes.map((scope) => byScope[scope]).filter(Boolean))];
  return types.length === 1 && !scopes.includes('ALL_SCOPES') ? types[0] : null;
}

function convertToken(token, id, ctx) {
  const extensions = token.$extensions ?? {};
  const scopes = extensions['com.figma.scopes'] ?? [];
  const alias = extensions['com.figma.aliasData'];
  const out = { ...token };

  if (token.$type === 'color') {
    ctx.count.color++;
    const alpha = token.$value?.alpha;
    if (typeof alpha === 'number' && float32Decimal(alpha) !== alpha) {
      out.$value = { ...token.$value, alpha: float32Decimal(alpha) };
      ctx.count.alpha++;
    }
  } else {
    const type = figmaType(token);
    const dtcgType = typeFor(type, scopes, ctx.map);
    if (!dtcgType || !(TYPE_OPTIONS[type] ?? ['exclude']).includes(dtcgType)) {
      const key = `${type}|${scopeKey(scopes)}`;
      const entry = ctx.unresolved.get(key) ?? { type, key: scopeKey(scopes), scopes, ids: [] };
      if (!entry.ids.includes(id)) entry.ids.push(id); // once per variable, even if it is in several modes
      ctx.unresolved.set(key, entry);
      return undefined;
    }
    if (dtcgType === 'exclude') {
      ctx.count.excluded++;
      return undefined;
    }
    out.$type = dtcgType;
    if (dtcgType === 'dimension' && !isReference(token.$value)) out.$value = { value: token.$value, unit: 'px' };
    ctx.count[dtcgType] = (ctx.count[dtcgType] ?? 0) + 1;
  }

  if (alias) {
    out.$value = `{${alias.targetVariableName.replace(/\//g, '.')}}`;
    ctx.count.alias++;
  } else if (isReference(token.$value)) {
    ctx.count.alias++;
  }
  return out;
}

function convertGroup(group, pathParts, ctx) {
  const out = {};
  for (const [key, value] of Object.entries(group)) {
    if (key === '$extensions' && pathParts.length === 0) continue;
    if (key.startsWith('$')) {
      out[key] = value;
    } else if (value && typeof value === 'object' && '$value' in value) {
      const id = [...pathParts, key].join('.');
      const token = convertToken(value, id, ctx);
      if (token) {
        out[key] = token;
        ctx.tokens.push({ id, value: token.$value, file: ctx.file });
      }
    } else {
      out[key] = convertGroup(value, [...pathParts, key], ctx);
    }
  }
  return out;
}

/**
 * Pure function: no file system, no network, no global state. Used by the script and the website.
 * @param {{ path: string, text: string }[]} files  paths relative to the export ("Primitives/Value.tokens.json")
 * @param {{ map?: typeof SCOPE_TYPES }} options
 * @returns {{
 *   files: { path: string, text: string }[],
 *   count: Record<string, number>,
 *   unresolved: { type: string, key: string, scopes: string[], ids: string[] }[],
 *   missingRefs: { id: string, ref: string, file: string }[],
 * }}
 */
export function normalize(files, { map = SCOPE_TYPES } = {}) {
  const ctx = {
    map,
    unresolved: new Map(),
    tokens: [],
    count: { files: 0, alias: 0, dimension: 0, fontWeight: 0, fontFamily: 0, color: 0, alpha: 0, number: 0, excluded: 0 },
  };
  const out = [];
  for (const file of [...files].sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))) {
    ctx.file = file.path;
    const source = JSON.parse(file.text);
    out.push({ path: file.path, text: `${JSON.stringify(convertGroup(source, [], ctx), null, 2)}\n` });
    ctx.count.files++;
  }
  const ids = new Set(ctx.tokens.map((token) => token.id));
  const missingRefs = ctx.tokens
    .filter((token) => isReference(token.value) && !ids.has(token.value.slice(1, -1)))
    .map((token) => ({ id: token.id, ref: token.value, file: token.file }));
  return { files: out, count: ctx.count, unresolved: [...ctx.unresolved.values()], missingRefs };
}

// One-line summary of the output.
export function summary(count, lang = LANG) {
  const text = TEXTS[lang];
  const extra = [count.number ? `${count.number} number` : '', count.excluded ? `${count.excluded} ${text.excluded}` : '']
    .filter(Boolean)
    .map((item) => ` · ${item}`)
    .join('');
  return (
    `tokens/dtcg: ${count.files} ${text.files} · ${count.alias} alias · ${count.dimension} dimension · ` +
    `${count.fontWeight} fontWeight · ${count.fontFamily} fontFamily · ${count.color} color · ` +
    `${count.alpha} alpha float32${extra}`
  );
}

// What is missing, as text, for the script (the website shows it with its components).
export function problems({ unresolved, missingRefs }, lang = LANG) {
  const text = TEXTS[lang];
  const lines = [];
  if (unresolved.length) {
    lines.push(text.unresolved);
    for (const entry of unresolved) {
      const scopes = entry.scopes.length ? text.with(entry.key) : text.without;
      const n = entry.ids.length;
      lines.push(`- ${entry.type} ${scopes}: ${n} ${n === 1 ? 'token' : 'tokens'} (${entry.ids.slice(0, 3).join(', ')}${n > 3 ? '…' : ''})`);
    }
    lines.push('', text.decide);
    for (const entry of unresolved) {
      lines.push(`  ${entry.type}: { '${scopeKey(entry.scopes, lang)}': ${(TYPE_OPTIONS[entry.type] ?? ['exclude']).map((type) => `'${type}'`).join(' | ')} }`);
    }
  }
  if (missingRefs.length) {
    if (lines.length) lines.push('');
    lines.push(text.missingRefs);
    for (const ref of missingRefs) lines.push(`- ${ref.id} → ${ref.ref} (${ref.file})`);
  }
  return lines.join('\n');
}

// For the website: the same script with the user's decisions written in SCOPE_TYPES and, from LANG
// onward, in the language of the page (V76).
export function withScopeTypes(source, map, lang = LANG) {
  const body = Object.entries(map)
    .map(([type, scopes]) => {
      const entries = Object.entries(scopes).map(([key, value]) => {
        const name = Object.values(NO_SCOPES).includes(key) ? NO_SCOPES[lang] : key;
        return `    ${/^[A-Z_]+$/.test(name) ? name : `'${name}'`}: '${value}',`;
      });
      return entries.length ? `  ${type}: {\n${entries.join('\n')}\n  },` : `  ${type}: {},`;
    })
    .join('\n');
  return source
    .replace(/^export const LANG = '\w+';$/m, () => `export const LANG = '${lang}';`)
    .replace(
      /(\/\/ <scope-types>\n)[\s\S]*?(\nexport const SCOPE_TYPES = \{\n)[\s\S]*?(\n\};\n\/\/ <\/scope-types>)/,
      (_, start, open, end) => `${start}${TEXTS[lang].note}${open}${body}${end}`,
    );
}

// --- Command line: only with `node tools/figma-to-dtcg.mjs` ----------------------------------
const isCli =
  typeof process !== 'undefined' &&
  process.argv?.[1] &&
  import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href;

if (isCli) {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const IN_DIR = path.join(process.cwd(), 'tokens/figma');
  const OUT_DIR = path.join(process.cwd(), 'tokens/dtcg');

  const option = process.argv.indexOf('--lang');
  const lang = option === -1 ? LANG : process.argv[option + 1];
  if (!(lang in TEXTS)) {
    console.error(`--lang: ${Object.keys(TEXTS).join(' | ')}`);
    process.exit(1);
  }

  const files = [];
  for (const collection of fs.readdirSync(IN_DIR, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
    for (const name of fs.readdirSync(path.join(IN_DIR, collection.name)).filter((item) => item.endsWith('.tokens.json'))) {
      files.push({ path: `${collection.name}/${name}`, text: fs.readFileSync(path.join(IN_DIR, collection.name, name), 'utf8') });
    }
  }

  const result = normalize(files);
  if (result.unresolved.length || result.missingRefs.length) {
    console.error(`${TEXTS[lang].nothingWritten}\n\n${problems(result, lang)}`);
    process.exitCode = 1;
  } else {
    fs.rmSync(OUT_DIR, { recursive: true, force: true });
    for (const file of result.files) {
      fs.mkdirSync(path.dirname(path.join(OUT_DIR, file.path)), { recursive: true });
      fs.writeFileSync(path.join(OUT_DIR, file.path), file.text);
    }
    console.log(summary(result.count, lang));
  }
}
