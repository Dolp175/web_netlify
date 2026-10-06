import { createRequire } from 'node:module';
import { parseBlogDate } from './blogDates.ts';

// Astro already uses js-yaml. CORE_SCHEMA preserves date tokens as strings,
// unlike the default YAML timestamp coercion, which normalizes impossible days.
const yaml = createRequire(import.meta.resolve('astro'))('js-yaml');

/** @param {string} source @param {string} filename @returns {{ publishDate: Date; updatedDate?: Date }} */
export function readBlogFrontmatterDates(source, filename) {
  const match = /^\uFEFF?\s*---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(source);
  if (!match) throw new Error(`${filename}: el artículo necesita frontmatter YAML con fechas ISO válidas.`);
  const data = yaml.load(match[1], { schema: yaml.CORE_SCHEMA });
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(`${filename}: frontmatter editorial inválido.`);
  const fields = /** @type {Record<string, unknown>} */ (data);
  const publishDate = parseBlogDate(fields.publishDate);
  if (!publishDate) throw new Error(`${filename}: publishDate debe ser una fecha ISO real, no vacía, con zona horaria si incluye hora.`);
  const updatedDate = Object.hasOwn(fields, 'updatedDate') ? parseBlogDate(fields.updatedDate) : undefined;
  if (Object.hasOwn(fields, 'updatedDate') && !updatedDate) throw new Error(`${filename}: updatedDate debe ser una fecha ISO real, no vacía, con zona horaria si incluye hora.`);
  return { publishDate, ...(updatedDate ? { updatedDate } : {}) };
}
