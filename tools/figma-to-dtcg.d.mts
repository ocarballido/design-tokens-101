// Tipos de tools/figma-to-dtcg.mjs para la web (TypeScript). La lógica está en el .mjs.

/** Idiomas de los mensajes del script (V76). */
export type Lang = 'es' | 'en';
export type FigmaType = 'number' | 'string' | 'boolean';
export type ScopeTypes = Record<FigmaType, Record<string, string>>;
export type SourceFile = { path: string; text: string };
export type Unresolved = { type: FigmaType; key: string; scopes: string[]; ids: string[] };
export type MissingRef = { id: string; ref: string; file: string };
export type Count = {
  files: number;
  alias: number;
  dimension: number;
  fontWeight: number;
  fontFamily: number;
  color: number;
  alpha: number;
  number: number;
  excluded: number;
};

export const LANG: Lang;
export const SCOPE_TYPES: ScopeTypes;
export const TYPE_OPTIONS: Record<FigmaType, string[]>;
export function scopeKey(scopes: string[], lang?: Lang): string;
export function typeFor(type: string, scopes: string[], map?: ScopeTypes): string | null;
export function normalize(
  files: SourceFile[],
  options?: { map?: ScopeTypes },
): { files: SourceFile[]; count: Count; unresolved: Unresolved[]; missingRefs: MissingRef[] };
export function summary(count: Count, lang?: Lang): string;
export function problems(result: { unresolved: Unresolved[]; missingRefs: MissingRef[] }, lang?: Lang): string;
export function withScopeTypes(source: string, map: ScopeTypes, lang?: Lang): string;
