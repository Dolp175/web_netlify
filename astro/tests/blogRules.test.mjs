import assert from 'node:assert/strict';
import test from 'node:test';
import {
  blogPath,
  formatBlogDate,
  isBlogSlug,
  publishedPosts,
  validateBlogSlugs,
} from '../src/lib/blogRules.ts';

const now = new Date('2026-10-01T12:00:00Z');
const entry = (id, overrides = {}) => ({
  id,
  data: {
    slug: id,
    draft: false,
    publishDate: new Date('2026-09-15T00:00:00Z'),
    category: 'Consejos',
    ...overrides,
  },
});

test('publicación: excluye borradores y fechas futuras, incluyendo el límite exacto', () => {
  const entries = [
    entry('publicado'),
    entry('borrador', { draft: true }),
    entry('programado', { publishDate: new Date(now.getTime() + 1) }),
    entry('justo-ahora', { publishDate: new Date(now) }),
  ];

  assert.deepEqual(publishedPosts(entries, now).map(({ id }) => id), ['justo-ahora', 'publicado']);
  assert.deepEqual(publishedPosts([], now), []);
});

test('ordena de reciente a antiguo con desempate estable por slug, sin mutar la colección', () => {
  const entries = [
    entry('archivo', { publishDate: new Date('2025-03-01T00:00:00Z') }),
    entry('zeta'),
    entry('alfa'),
  ];
  const originalOrder = entries.map(({ id }) => id);
  const expected = ['alfa', 'zeta', 'archivo'];

  assert.deepEqual(publishedPosts(entries, now).map(({ id }) => id), expected);
  assert.deepEqual(publishedPosts([...entries].reverse(), now).map(({ id }) => id), expected);
  assert.deepEqual(entries.map(({ id }) => id), originalOrder);
});

test('el filtro de categoría mantiene las reglas de publicación y el orden cronológico', () => {
  const entries = [
    entry('cerradura-nueva', { category: 'Cerraduras' }),
    entry('consejo'),
    entry('cerradura-antigua', { category: 'Cerraduras', publishDate: new Date('2025-01-01T00:00:00Z') }),
    entry('cerradura-borrador', { category: 'Cerraduras', draft: true }),
    entry('cerradura-futura', { category: 'Cerraduras', publishDate: new Date('2027-01-01T00:00:00Z') }),
  ];

  assert.deepEqual(publishedPosts(entries, now, 'Cerraduras').map(({ id }) => id), ['cerradura-nueva', 'cerradura-antigua']);
  assert.deepEqual(publishedPosts(entries, now, 'Accesos y comunidades'), []);
});

test('conserva slugs públicos explícitos con guiones y guiones bajos, independientemente del nombre del archivo', () => {
  const slug = 'cambio_de-cerradura_2024';
  const entries = [entry('nombre-editorial-del-archivo', { slug })];

  assert.equal(isBlogSlug(slug), true);
  assert.equal(validateBlogSlugs(entries), entries);
  assert.equal(publishedPosts(entries, now)[0].data.slug, slug);
  assert.equal(blogPath(slug), '/blog/cambio_de-cerradura_2024');
});

test('rechaza rutas reservadas del blog', () => {
  for (const slug of ['indice', 'page', 'rss', 'sitemap']) {
    assert.equal(isBlogSlug(slug), false, slug);
    assert.throws(() => validateBlogSlugs([entry('archivo', { slug })]), /Slug de blog inválido/);
  }
});

test('rechaza slugs ambiguos, rutas completas y caracteres no permitidos', () => {
  const invalidSlugs = [
    '', 'Artículo', 'articulo nuevo', '/articulo', 'blog/articulo', 'articulo.html',
    'https://example.com/articulo', 'articulo?x=1', 'articulo#apartado', '../articulo',
    '-articulo', 'articulo_', 'articulo--nuevo', 'articulo__nuevo', 'articulo-_nuevo',
  ];

  for (const slug of invalidSlugs) {
    assert.equal(isBlogSlug(slug), false, slug);
    assert.throws(() => validateBlogSlugs([entry('archivo', { slug })]), /Slug de blog inválido/);
  }
});

test('impide que dos archivos publicados reclamen la misma URL', () => {
  const entries = [entry('primero', { slug: 'misma-ruta' }), entry('segundo', { slug: 'misma-ruta' })];

  assert.throws(() => publishedPosts(entries, now), /Slug de blog duplicado «misma-ruta»: primero y segundo/);
});

test('detecta colisiones también entre borradores y publicados antes de aplicar filtros', () => {
  const entries = [
    entry('publicado', { slug: 'ruta-historica', category: 'Consejos' }),
    entry('borrador', { slug: 'ruta-historica', category: 'Cerraduras', draft: true }),
  ];

  assert.throws(() => publishedPosts(entries, now, 'Consejos'), /Slug de blog duplicado «ruta-historica»/);
  assert.throws(() => publishedPosts([entry('borrador-invalido', { slug: 'indice', draft: true })], now), /Slug de blog inválido/);
});

test('publicación y fechas visibles se basan en el instante y en UTC, sin desplazamientos de día', () => {
  const justBeforeOctoberUtc = new Date('2026-10-01T00:30:00+02:00');
  assert.equal(formatBlogDate(justBeforeOctoberUtc), '30 de septiembre de 2026');
  assert.equal(formatBlogDate(new Date('2026-09-30T23:30:00-02:00')), '1 de octubre de 2026');

  const entries = [entry('mismo-instante', { publishDate: new Date('2026-10-01T14:00:00+02:00') })];
  assert.deepEqual(publishedPosts(entries, now).map(({ id }) => id), ['mismo-instante']);
  assert.deepEqual(publishedPosts(entries, new Date(now.getTime() - 1)), []);
});
