import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { validateRoutingArtifact, validateRoutingRules } from '../scripts/lib/routing-validation.mjs';

const source = await readFile(new URL('../public/.htaccess', import.meta.url), 'utf8');
const fragment = await readFile(new URL('../deployment/apache/blog-legacy-redirects.conf', import.meta.url), 'utf8');
const check = text => validateRoutingRules(text, fragment);

test('routing: contrato estructural de home, paginas, host, directorios y redirect editorial', () => {
  assert.doesNotThrow(() => check(source));
});

test('routing: falla si falta el dotfile en dist o difiere del aprobado', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'tcl-routing-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await assert.rejects(validateRoutingArtifact(directory), /ENOENT/);
  await writeFile(path.join(directory, '.htaccess'), source.replace('[END]', '[L]'));
  await assert.rejects(validateRoutingArtifact(directory), /byte-identico/);
  await writeFile(path.join(directory, '.htaccess'), source);
  await assert.doesNotReject(validateRoutingArtifact(directory));
});

test('routing: bloquea el redirect editorial adelantado a la publicacion o fuera de orden', () => {
  assert.throws(() => check(source.replace('RewriteCond %{DOCUMENT_ROOT}/blog/mejores-bombines.html -f\n', '')), /redirect editorial/);
  const block = source.match(/# BEGIN blog-legacy-redirects[\s\S]*?# END blog-legacy-redirects/)[0];
  assert.throws(() => check(`${source.replace(block, '')}\n${block}`), /redirect editorial/);
});

test('routing: bloquea regresiones que reintroducen la recursion de slash o index', () => {
  assert.throws(() => check(source.replace('[END]', '[L]')), /sin tocar archivos/);
  assert.throws(() => check(source.replace('^((?:[^/]+/)*[^/]+)$', '^(.*)$')), /sin tocar archivos/);
  assert.throws(() => check(source.replace('RewriteCond %{THE_REQUEST} \\s/+index(?:\\.html|/)?[?\\s]\n', '')), /Index debe converger/);
});

test('routing: no permite resolver URLs inexistentes o interferir con archivos y directorios', () => {
  for (const guard of ['RewriteCond %{REQUEST_FILENAME} !-f', 'RewriteCond %{REQUEST_FILENAME} !-d', 'RewriteCond %{DOCUMENT_ROOT}/$1.html -f']) {
    const index = source.lastIndexOf(guard);
    assert.throws(() => check(source.slice(0, index) + source.slice(index + guard.length + 1)), /sin tocar archivos/);
  }
  assert.throws(() => check(`${source}\nDirectorySlash Off`), /DirectorySlash/);
});

test('routing: preserva .html externo y query strings; no acepta una configuracion divergente del fragmento', () => {
  assert.throws(() => check(source.replace('\\.html[?\\s]', '\\.html$')), /Quitar .html/);
  assert.throws(() => check(source.replace('[R=301,L]', '[R=301,L,QSD]')), /redirect editorial/);
  assert.throws(() => validateRoutingRules(source, fragment.replace('/blog/mejores-bombines [', '/blog/otro [')), /fragmento de referencia/);
});
