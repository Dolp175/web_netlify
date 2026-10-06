import assert from 'node:assert/strict';
import test from 'node:test';
import plugin, { removeContentDirective } from '../integrations/content-directive-compat.mjs';

test('elimina únicamente la directiva obsoleta del wrapper y conserva la propagación de assets', () => {
  const directive = '"use astro:head-inject";';
  const assetCode = '\nexport const __astroPropagation = true;\nimport "./article.css";\nexport default function Content() {}';
  const original = `\n${directive}${assetCode}`;
  const result = removeContentDirective(original, '/article.mdx?astroPropagatedAssets');

  assert.ok(result);
  assert.equal(result.code.length, original.length, 'No deben desplazarse las posiciones del resto del módulo.');
  assert.equal(result.code.slice(original.indexOf(assetCode)), assetCode);
  assert.doesNotMatch(result.code, /use astro:head-inject/);
  assert.equal(result.map, null);
});

test('no altera otros módulos, directivas o contenidos que no sean wrappers propagados', () => {
  const marker = '"use astro:head-inject";\nexport const __astroPropagation = true;';
  assert.equal(removeContentDirective(marker, '/article.mdx'), null);
  assert.equal(removeContentDirective('"use astro:head-inject";\nexport default 1;', '/article.mdx?astroPropagatedAssets'), null);
  assert.equal(removeContentDirective('"use strict";\nexport const __astroPropagation = true;', '/article.mdx?astroPropagatedAssets'), null);
  assert.equal(removeContentDirective('export const __astroPropagation = true;\n"use astro:head-inject";', '/article.mdx?astroPropagatedAssets'), null);
});

test('la compatibilidad se limita al build y se ejecuta después de generar el wrapper', () => {
  const integration = plugin();
  assert.equal(integration.apply, 'build');
  assert.equal(integration.enforce, 'post');
  assert.equal(integration.transform, removeContentDirective);
  assert.deepEqual(Object.keys(integration).sort(), ['apply', 'enforce', 'name', 'transform'], 'No debe instalar filtros ni handlers que silencien diagnósticos.');
});

test('exige el parámetro exacto, no coincidencias en la ruta, otro parámetro o el fragmento', () => {
  const marker = '"use astro:head-inject";\nexport const __astroPropagation = true;';
  for (const id of [
    '/astroPropagatedAssets/article.mdx',
    '/article.mdx?other=astroPropagatedAssets',
    '/article.mdx#astroPropagatedAssets',
    '/article.mdx?astroPropagatedAssetsOther',
  ]) assert.equal(removeContentDirective(marker, id), null, id);
  assert.ok(removeContentDirective(marker, '/article.mdx?other=1&astroPropagatedAssets&next=2'));
});

test('conserva posiciones con BOM, CRLF y comillas simples y deja intactas otras directivas', () => {
  const prefix = "\uFEFF\r\n'use astro:head-inject';";
  const body = '\r\n"use client";\r\nexport const __astroPropagation = true;\r\nimport "./article.css";';
  const code = prefix + body;
  const result = removeContentDirective(code, '/article.mdx?astroPropagatedAssets');
  assert.ok(result);
  assert.equal(result.code.length, code.length);
  assert.equal(result.code.slice(prefix.length), body);
  assert.match(result.code.slice(0, prefix.length), /^\uFEFF\r\n +$/);
});

test('solo retira la directiva inicial y no transforma formatos distintos del wrapper esperado', () => {
  const marker = '"use astro:head-inject";';
  const body = `\nexport const __astroPropagation = true;\nconst example = ${JSON.stringify(marker)};`;
  const result = removeContentDirective(marker + body, '/article.mdx?astroPropagatedAssets');
  assert.ok(result);
  assert.equal(result.code.slice(marker.length), body);
  for (const code of [
    `// comment\n${marker}\nexport const __astroPropagation = true;`,
    '"use astro:head-inject"\nexport const __astroPropagation = true;',
    '"use client";\nexport const __astroPropagation = true;',
  ]) assert.equal(removeContentDirective(code, '/article.mdx?astroPropagatedAssets'), null);
});
