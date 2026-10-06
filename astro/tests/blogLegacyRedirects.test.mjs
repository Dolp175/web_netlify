import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile, readdir } from 'node:fs/promises';

const retiredSlug = 'mejores-bombines-2024';
const target = 'https://tucerrajerolocal.com/blog/mejores-bombines';
const fragment = await readFile(new URL('../deployment/apache/blog-legacy-redirects.conf', import.meta.url), 'utf8');
const directives = fragment.split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith('#'));
const [directive, pattern, destination, flags] = directives[1].split(/\s+/);

// Verifica el contrato del fragmento, no emula el motor de Apache.
// La prueba HTTP real y el punto de insercion se documentan por separado.
test('redirect editorial: una sola regla permanente al destino canonico aprobado', () => {
  assert.equal(directives.length, 2);
  assert.equal(directives[0], 'RewriteCond %{DOCUMENT_ROOT}/blog/mejores-bombines.html -f');
  assert.equal(directive, 'RewriteRule');
  assert.equal(destination, target);
  assert.equal(flags, '[R=301,L]');
  assert.ok(pattern.startsWith('^') && pattern.endsWith('$'));
  assert.equal(new URL(destination).search, '');
});

test('redirect editorial: cubre las tres variantes sin coincidir con el destino u otras rutas', () => {
  const matcher = new RegExp(pattern);
  for (const suffix of ['', '.html', '/']) assert.ok(matcher.test(`blog/${retiredSlug}${suffix}`));
  for (const pathname of [
    'blog/mejores-bombines', 'blog/mejores-bombines.html', 'blog/mejores-bombines/',
    `blog/${retiredSlug}/otra`, `blog/${retiredSlug}-otro`, `otra/blog/${retiredSlug}`,
    'blog/mejores-cerrojos', 'blog/indice',
  ]) assert.equal(matcher.test(pathname), false, pathname);
});

test('redirect editorial: la coleccion conserva el destino y nunca crea el articulo retirado', async () => {
  const directory = new URL('../src/content/blog/', import.meta.url);
  const entries = await readdir(directory, { recursive: true });
  const articles = await Promise.all(entries.filter(name => /\.mdx?$/.test(name)).map(async name => ({
    name,
    content: await readFile(new URL(name, directory), 'utf8'),
  })));
  const slugOf = content => content.match(/^slug:\s*['"]?([^'"\s]+)['"]?\s*$/m)?.[1];
  assert.equal(articles.filter(({ content }) => slugOf(content) === 'mejores-bombines').length, 1);
  assert.equal(articles.some(({ name, content }) => name === `${retiredSlug}.mdx` || slugOf(content) === retiredSlug), false);
  // Impide reintroducir enlaces/relacionados al slug retirado, sin borrar las auditorias historicas.
  for (const { name, content } of articles) assert.equal(content.includes(retiredSlug), false, name);
});
