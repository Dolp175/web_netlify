import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { inspectDocument, readBuiltDocuments, validateDocumentStructure } from '../scripts/lib/html-document.mjs';
import siteOutput, { siteSitemap } from '../integrations/site-output.mjs';
import { validateBuiltSite as validateArtifact } from '../scripts/validate-built-site.mjs';
import { isNoindexDocument } from '../scripts/lib/published-routes.mjs';
import { businessSchemaContract as contract } from '../scripts/lib/business-schema-validation.mjs';

const SITE = 'https://tucerrajerolocal.com';
const fixtureContracts = new Map();
const validateBuiltSite = directory => validateArtifact(directory, SITE, { publishedRoutes: fixtureContracts.get(directory) });
const organization = { '@context': 'https://schema.org', '@type': 'Organization', '@id': contract.providerId, ...contract.identity };
function page(route, { title = `Página ${route}`, description = true, canonical = true, head = '', body = '' } = {}) {
  return `<!doctype html><html lang="es"><head><title>${title}</title>${description ? `<meta name="description" content="Descripción específica de ${route}">` : ''}${canonical ? `<link rel="canonical" href="${SITE}${route}">` : ''}${route === '/' ? `<script type="application/ld+json">${JSON.stringify(organization)}</script>` : ''}${head}</head><body><main id="contenido"><h1>${title}</h1>${body}</main></body></html>`;
}
const parsed = (route, options) => ({ route, ...inspectDocument(page(route, options)) });
async function writePage(directory, route, contents) {
  const filename = path.join(directory, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
  await mkdir(path.dirname(filename), { recursive: true });
  await writeFile(filename, contents);
}
async function fixture(t, entries = [['/', page('/')]]) {
  const directory = await mkdtemp(path.join(tmpdir(), 'tcl-site-output-test-'));
  fixtureContracts.set(directory, { version: 1, routes: entries.filter(([, html]) => !isNoindexDocument(inspectDocument(html))).map(([route]) => route), redirects: [] });
  t.after(() => rm(directory, { recursive: true, force: true }));
  for (const [route, contents] of entries) await writePage(directory, route, contents);
  const logo = path.join(directory, new URL(contract.identity.logo).pathname.slice(1));
  await mkdir(path.dirname(logo), { recursive: true });
  await writeFile(logo, 'fixture-local-logo-existence-check');
  const integration = siteOutput();
  integration.hooks['astro:config:done']({ config: { site: SITE } });
  await integration.hooks['astro:build:done']({ dir: pathToFileURL(`${directory}${path.sep}`) });
  return directory;
}

test('HTML: ignora scripts, estilos, comentarios y ejemplos escapados al contar H1 e IDs', () => {
  const html = `<main id="contenido"><H1>Principal</H1><script type="application/json">{"example":"<h1 id='contenido'>Falso</h1>"}</script><style>/* <h1 id="contenido"> */</style><!-- <h1 id="contenido"> --><pre>&lt;h1 id="contenido"&gt;Ejemplo&lt;/h1&gt;</pre></main>`;
  const document = inspectDocument(html);
  assert.equal(document.headings.length, 1);
  assert.equal(document.ids.get('contenido').length, 1);
  assert.deepEqual(validateDocumentStructure(document), []);
  assert.match(document.elements.find(element => element.name === 'script').text, /<h1/);
});

test('HTML: rechaza cero o dos H1 y detecta IDs equivalentes codificados con entidades', () => {
  assert.match(validateDocumentStructure('<main><h2>Secundario</h2></main>').join('\n'), /único H1; encontrados 0/);
  assert.match(validateDocumentStructure('<h1>Uno</h1><h1>Dos</h1>').join('\n'), /único H1; encontrados 2/);
  const errors = validateDocumentStructure('<h1>Uno</h1><h2 id="a&#38;b">Dos</h2><p id="a&amp;b">Tres</p>');
  assert.deepEqual(errors, ['ID duplicado: "a&b" (2).']);
});

test('sitemap: lista públicos, excluye previews noindex y usa la última fecha editorial', () => {
  const xml = siteSitemap([
    parsed('/'),
    parsed('/blog/articulo', { head: '<meta property="article:published_time" content="2025-01-10T00:00:00.000Z"><meta property="article:modified_time" content="2025-02-10T00:00:00.000Z">' }),
    parsed('/blog/preview', { head: '<meta name="robots" content="noindex, nofollow">' }),
    parsed('/blog/otro-preview', { head: '<meta name="GOOGLEBOT" content="NOINDEX">' }),
  ], SITE);
  assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url), [`${SITE}/`, `${SITE}/blog/articulo`]);
  assert.match(xml, /<lastmod>2025-02-10T00:00:00.000Z<\/lastmod>/);
  assert.doesNotMatch(xml, /preview|2025-01-10/);
});

test('sitemap: rechaza canonical ausente, duplicado, ajeno, relativo o no definitivo', () => {
  assert.throws(() => siteSitemap([parsed('/', { canonical: false })], SITE), /se exige un canonical/);
  assert.throws(() => siteSitemap([parsed('/', { head: `<link rel="canonical" href="${SITE}/">` })], SITE), /se exige un canonical/);
  for (const canonical of ['https://otro.example/', `${SITE}/otra`, `${SITE}/?preview=1`, `${SITE}/#inicio`, '/']) {
    const document = { route: '/', ...inspectDocument(page('/').replace(`${SITE}/"`, `${canonical}"`)) };
    assert.throws(() => siteSitemap([document], SITE), /canonical no definitivo|Invalid URL/);
  }
  assert.throws(() => siteSitemap([parsed('/'), parsed('/')], SITE), /Canonical duplicado/);
  assert.throws(() => siteSitemap([parsed('/', { head: '<meta property="article:published_time" content="no-es-fecha">' })], SITE), /fecha de sitemap inválida/);
});

test('hook: genera sitemap y robots sin bloquear crawling y conserva rutas anidadas', async t => {
  const directory = await fixture(t, [['/', page('/')], ['/blog/articulo', page('/blog/articulo')], ['/blog/preview', page('/blog/preview', { head: '<meta name="robots" content="noindex">' })]]);
  await writeFile(path.join(directory, 'ignorar.xml'), '<xml/>');
  assert.deepEqual((await readBuiltDocuments(directory)).map(document => document.route), ['/', '/blog/articulo', '/blog/preview']);
  assert.equal(await readFile(path.join(directory, 'robots.txt'), 'utf8'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  assert.deepEqual(await validateBuiltSite(directory), { pages: 3, sitemapUrls: 2 });
});

test('hook: un documento final con H1 o IDs duplicados impide completar el build', async t => {
  const directory = await fixture(t);
  await writePage(directory, '/', page('/', { body: '<h1>Segundo H1</h1><p id="contenido">Colisión</p>' }));
  const integration = siteOutput();
  integration.hooks['astro:config:done']({ config: { site: SITE } });
  await assert.rejects(integration.hooks['astro:build:done']({ dir: pathToFileURL(`${directory}${path.sep}`) }), /HTML final inválido:[\s\S]*único H1[\s\S]*ID duplicado/);
});

test('quality gate: detecta la ausencia de description y canonical específicos de home', async t => {
  const directory = await fixture(t);
  await writePage(directory, '/', page('/', { description: false, canonical: false }));
  await assert.rejects(validateBuiltSite(directory), /Meta description ausente[\s\S]*Canonical debe ser https:\/\/tucerrajerolocal.com\//);
});

test('quality gate: permite navegación interna, anclas, correo, teléfono y enlaces externos reales', async t => {
  const directory = await fixture(t, [
    ['/', page('/', { body: '<a href="/servicios/apertura#detalle">Servicio</a><a href="mailto:info@tucerrajerolocal.com">Email</a><a href="tel:+34611754389">Llamar</a><a href="https://wa.me/34611754389">WhatsApp</a><a href="https://example.org/recurso">Externo</a>' })],
    ['/servicios/apertura', page('/servicios/apertura', { body: '<h2 id="detalle">Detalle</h2><a href="/#contenido">Inicio</a>' })],
  ]);
  assert.deepEqual(await validateBuiltSite(directory), { pages: 2, sitemapUrls: 2 });
});

test('quality gate: rechaza navegación propia absoluta y rutas o anclas ausentes', async t => {
  const directory = await fixture(t, [['/', page('/')], ['/servicios/apertura', page('/servicios/apertura')]]);
  await writePage(directory, '/', page('/', { body: `<a href="${SITE}/servicios/apertura">Absoluto</a><a href="//tucerrajerolocal.com/servicios/apertura">Absoluto sin protocolo</a><a href="/inexistente">Roto</a><a href="/servicios/apertura#ausente">Ancla</a>` }));
  await assert.rejects(validateBuiltSite(directory), /Enlace interno absoluto:[\s\S]*Destino interno ausente: \/inexistente[\s\S]*Ancla ausente:/);
});

test('quality gate: comprueba los assets publicados y la imagen de schema', async t => {
  const route = '/blog/articulo';
  const directory = await fixture(t, [[route, page(route)]]);
  const withImages = page(route, { head: `<script type="application/ld+json">{"@type":"Organization","image":{"@type":"ImageObject","url":"${SITE}/images/logo.png"}}</script>`, body: '<img src="/images/logo.png" alt="Logo" width="1" height="1">' });
  await writePage(directory, route, withImages);
  await assert.rejects(validateBuiltSite(directory), /Imagen de schema ausente:[\s\S]*Recurso ausente:/);
  await mkdir(path.join(directory, 'images'), { recursive: true });
  await writeFile(path.join(directory, 'images/logo.png'), 'fixture-local-existence-check');
  assert.deepEqual(await validateBuiltSite(directory), { pages: 1, sitemapUrls: 1 });
});

test('quality gate: exige que el logo de Organization exista realmente en el artefacto', async t => {
  const directory = await fixture(t);
  const logo = path.join(directory, new URL(contract.identity.logo).pathname.slice(1));
  await rm(logo);
  await assert.rejects(validateBuiltSite(directory), error => {
    assert.ok(error.message.includes(`/: Logo de schema ausente: ${contract.identity.logo}.`));
    return true;
  });
  await writeFile(logo, 'fixture-local-logo-existence-check');
  assert.deepEqual(await validateBuiltSite(directory), { pages: 1, sitemapUrls: 1 });
});

test('quality gate: sitemap exacto y robots no pueden publicar previews ni bloquear el sitio', async t => {
  const directory = await fixture(t);
  const sitemap = await readFile(path.join(directory, 'sitemap.xml'), 'utf8');
  await writeFile(path.join(directory, 'sitemap.xml'), sitemap.replace('</urlset>', `<url><loc>${SITE}/blog/preview</loc></url></urlset>`));
  await writeFile(path.join(directory, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /\nSitemap: ${SITE}/sitemap.xml\n`);
  await assert.rejects(validateBuiltSite(directory), /Debe listar exactamente las páginas públicas definitivas[\s\S]*No bloquear el sitio/);
});

test('quality gate: reconoce noindex con nombre de meta en mayúsculas igual que el sitemap', async t => {
  const directory = await fixture(t, [['/', page('/')], ['/blog/preview', page('/blog/preview', { head: '<meta name="ROBOTS" content="NOINDEX">' })]]);
  assert.deepEqual(await validateBuiltSite(directory), { pages: 2, sitemapUrls: 1 });
});

test('quality gate: verifica fechas propias de las tres páginas legales en el HTML renderizado', async t => {
  const directory = await fixture(t, [
    ['/legal/aviso_legal', page('/legal/aviso_legal', { body: '<time datetime="2026-10-02">2 de octubre de 2026</time>' })],
    ['/legal/politica_privacidad', page('/legal/politica_privacidad', { body: '<time datetime="2026-10-23">23 de octubre de 2026</time>' })],
    ['/legal/politica_cookies', page('/legal/politica_cookies', { body: '<time datetime="2026-10-23">23 de octubre de 2026</time>' })],
  ]);
  assert.deepEqual(await validateBuiltSite(directory), { pages: 3, sitemapUrls: 3 });
});

test('quality gate: rechaza volver a compartir la fecha antigua o cambiar la del Aviso Legal', async t => {
  const directory = await fixture(t, [
    ['/legal/aviso_legal', page('/legal/aviso_legal', { body: '<time datetime="2026-10-23">23 de octubre de 2026</time>' })],
    ['/legal/politica_privacidad', page('/legal/politica_privacidad', { body: '<time datetime="2026-10-02">2 de octubre de 2026</time>' })],
    ['/legal/politica_cookies', page('/legal/politica_cookies', { body: '<time datetime="2026-10-02">2 de octubre de 2026</time>' })],
  ]);
  await assert.rejects(validateBuiltSite(directory), error => {
    for (const route of ['/legal/aviso_legal', '/legal/politica_privacidad', '/legal/politica_cookies']) {
      assert.ok(error.message.includes(`${route}: Fecha legal incorrecta:`));
    }
    return true;
  });
});

test('quality gate: rechaza fecha legal ausente, duplicada o incoherente entre texto y datetime', async t => {
  const route = '/legal/politica_privacidad';
  const valid = '<time datetime="2026-10-23">23 de octubre de 2026</time>';
  const directory = await fixture(t, [[route, page(route, { body: valid })]]);
  for (const body of [
    '', valid + valid,
    '<time datetime="2026-10-02">23 de octubre de 2026</time>',
    '<time datetime="2026-10-23">2 de octubre de 2026</time>',
  ]) {
    await writePage(directory, route, page(route, { body }));
    await assert.rejects(validateBuiltSite(directory), /Fecha legal incorrecta/);
  }
});
