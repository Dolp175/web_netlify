import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { inspectDocument, readBuiltDocuments } from '../scripts/lib/html-document.mjs';
import { assertPublishedRouteContract, readPublishedRouteContract, protectedRedirectDirectives, validatePublishedRoutes } from '../scripts/lib/published-routes.mjs';
import { validateBuiltSite } from '../scripts/validate-built-site.mjs';
import { siteSitemap } from '../integrations/site-output.mjs';

const site = 'https://tucerrajerolocal.com';
const contract = { version: 1, routes: ['/fixture'], redirects: [] };
const page = (route, extra = '') => `<!doctype html><html><head><title>Prueba ${route}</title><meta name="description" content="Prueba aislada de publicación"><link rel="canonical" href="${site}${route}">${extra}</head><body><main><h1>Prueba</h1></main></body></html>`;
const document = (route, extra) => ({ route, ...inspectDocument(page(route, extra)) });
async function fixture(t) {
  const directory = await mkdtemp(path.join(tmpdir(), 'tcl-publication-contract-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await writeFile(path.join(directory, 'fixture.html'), page('/fixture'));
  await writeFile(path.join(directory, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
  await writeFile(path.join(directory, 'sitemap.xml'), siteSitemap(await readBuiltDocuments(directory), site));
  return directory;
}

test('contrato de publicación: inventario versionado conserva home y rutas históricas, sin excepciones actuales', async () => {
  const inventory = await readPublishedRouteContract();
  for (const route of ['/', '/blog/porque-cerrajero-madrid-es-caro', '/zonas/centro', '/municipios/getafe', '/servicios/apertura_de_puerta', '/presupuesto/contacto']) {
    assert.ok(inventory.routes.includes(route), route);
  }
  assert.deepEqual(inventory.redirects, []);
});

test('contrato de publicación: noindex accidental falla aunque el sitemap sea coherente con la exclusión', async t => {
  const directory = await fixture(t);
  assert.deepEqual(await validateBuiltSite(directory, site, { publishedRoutes: contract }), { pages: 1, sitemapUrls: 1 });
  await writeFile(path.join(directory, 'fixture.html'), page('/fixture', '<meta name="RoBoTs" content="NoInDeX, follow">'));
  await writeFile(path.join(directory, 'sitemap.xml'), siteSitemap(await readBuiltDocuments(directory), site));
  await assert.rejects(validateBuiltSite(directory, site, { publishedRoutes: contract }), /ruta protegida no indexable[\s\S]*ruta protegida ausente del sitemap/);
});

test('contrato de publicación: none y googlebot no pueden desindexar una ruta protegida', () => {
  for (const meta of ['<meta name="googlebot" content="none">', '<meta name="ROBOTS" content="NoNe">', '<meta name="GoogleBot" content="max-snippet:5, noindex">']) {
    assert.match(validatePublishedRoutes({ contract, documents: [document('/fixture', meta)], sitemapUrls: [`${site}/fixture`], site }).join('\n'), /ruta protegida no indexable/);
  }
});

test('contrato de publicación: detecta retirada/draft por ruta concreta, aunque se publique otra y el total no varíe', async t => {
  const directory = await fixture(t);
  await rm(path.join(directory, 'fixture.html'));
  await writeFile(path.join(directory, 'sustituta.html'), page('/sustituta'));
  await writeFile(path.join(directory, 'sitemap.xml'), siteSitemap(await readBuiltDocuments(directory), site));
  await assert.rejects(validateBuiltSite(directory, site, { publishedRoutes: contract }), /\/fixture: ruta protegida ausente del artefacto/);
});

test('contrato de publicación: la CLI no relaja automáticamente el inventario para artefactos parciales', async t => {
  const directory = await fixture(t);
  await assert.rejects(validateBuiltSite(directory), /\/: ruta protegida ausente del artefacto/);
});

test('contrato de publicación: una excepción exige motivo, fecha real y destino protegido sin cadenas', () => {
  const valid = { version: 1, routes: ['/antigua', '/actual'], redirects: [{ from: '/antigua', to: '/actual', date: '2026-10-09', reason: 'Consolidación editorial aprobada.', status: 301 }] };
  assert.doesNotThrow(() => assertPublishedRouteContract(valid));
  for (const change of [{ reason: '' }, { date: '2026-02-31' }, { to: '/ausente' }, { status: 302 }, { to: '/antigua' }]) {
    assert.throws(() => assertPublishedRouteContract({ ...valid, redirects: [{ ...valid.redirects[0], ...change }] }), /Excepción:/);
  }
  assert.throws(() => assertPublishedRouteContract({ ...valid, redirects: [...valid.redirects, { ...valid.redirects[0], from: '/actual', to: '/antigua' }] }), /cadenas/);
});

test('contrato de publicación: la excepción no basta sin destino publicado y regla 301 real en el artefacto', () => {
  const redirect = { from: '/antigua', to: '/actual', date: '2026-10-09', reason: 'Consolidación editorial aprobada.', status: 301 };
  const settings = { contract: { version: 1, routes: ['/antigua', '/actual'], redirects: [redirect] }, documents: [document('/actual')], sitemapUrls: [`${site}/actual`], site };
  assert.match(validatePublishedRoutes(settings).join('\n'), /sin regla 301/);
  const htaccess = protectedRedirectDirectives(redirect, site).join('\n');
  assert.deepEqual(validatePublishedRoutes({ ...settings, htaccess }), []);
  assert.match(validatePublishedRoutes({ ...settings, htaccess: htaccess.replace('[R=301,L]', '[R=302,L]') }).join('\n'), /sin regla 301/);
  assert.match(validatePublishedRoutes({ ...settings, htaccess: htaccess.split('\n')[1] }).join('\n'), /sin regla 301/);
  assert.match(validatePublishedRoutes({ ...settings, htaccess, documents: [] }).join('\n'), /\/actual: ruta protegida ausente/);
  assert.match(validatePublishedRoutes({ ...settings, htaccess, documents: [document('/antigua'), document('/actual')] }).join('\n'), /todavía publicada/);
});

test('contrato de publicación: no puede faltar una ruta en sitemap aunque su HTML siga presente', () => {
  assert.deepEqual(validatePublishedRoutes({ contract, documents: [document('/fixture')], sitemapUrls: [], site }), ['/fixture: ruta protegida ausente del sitemap.']);
});
