import assert from 'node:assert/strict';
import test from 'node:test';
import { parseBlogDate } from '../src/lib/blogDates.ts';
import { readBlogFrontmatterDates } from '../src/lib/blogFrontmatter.mjs';

test('fechas editoriales: acepta calendario real y timestamps con zona explícita', () => {
  for (const value of ['2026-01-10', '2024-02-29', '2000-02-29', '2026-10-01T00:30:00+02:00', '2026-10-01T00:30:00.123Z']) {
    assert.equal(parseBlogDate(value)?.toISOString(), new Date(value).toISOString());
  }
  assert.equal(parseBlogDate(new Date('2026-01-10'))?.toISOString(), '2026-01-10T00:00:00.000Z');
});

test('fechas editoriales: rechaza vacíos, números, calendario imposible y horas ambiguas', () => {
  for (const value of [null, undefined, '', ' ', 0, 20260110, true, new Date('invalid'), '2026-02-31', '2026-02-29', '1900-02-29', '2026-04-31', '2026-13-01', '2026-01-00', '0000-01-01', '2026-1-1', '10/01/2026', '2026-01-10T12:00:00', '2026-01-10T24:00:00Z', '2026-01-10T12:60:00Z', '2026-01-10T12:00:60Z', '2026-01-10T12:00:00+25:00']) {
    assert.equal(parseBlogDate(value), undefined, String(value));
  }
});

test('frontmatter YAML: valida el token original y evita normalizar 31 de febrero', () => {
  for (const date of ['', 'null', '0', '2026-02-31', '"2026-02-31"', '""']) {
    assert.throws(() => readBlogFrontmatterDates(`---\npublishDate: ${date}\n---\nTexto`, 'articulo.md'), /publishDate debe ser una fecha ISO real/);
  }
  for (const date of ['', 'null', '2026-04-31']) {
    assert.throws(() => readBlogFrontmatterDates(`---\npublishDate: 2026-01-10\nupdatedDate: ${date}\n---\nTexto`, 'articulo.md'), /updatedDate debe ser una fecha ISO real/);
  }
  assert.equal(readBlogFrontmatterDates('---\npublishDate: 2024-02-29\n---\nTexto', 'articulo.md').publishDate.toISOString(), '2024-02-29T00:00:00.000Z');
  assert.equal(readBlogFrontmatterDates('---\npublishDate: "2026-10-01T00:30:00+02:00"\n---\nTexto', 'articulo.md').publishDate.toISOString(), '2026-09-30T22:30:00.000Z');
});
