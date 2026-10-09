import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { srcsetCandidates } from '../scripts/lib/srcset.mjs';
import { validateBuiltSite } from '../scripts/validate-built-site.mjs';

const site = 'https://tucerrajerolocal.com';
const contract = { version: 1, routes: ['/fixture'], redirects: [] };
const page = body => `<html><head><title>Prueba srcset</title><meta name="description" content="Recursos responsive de prueba"><link rel="canonical" href="${site}/fixture"></head><body><main><h1>Prueba</h1>${body}</main></body></html>`;
async function fixture(t, body) {
  const directory = await mkdtemp(path.join(tmpdir(), 'tcl-srcset-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await writeFile(path.join(directory, 'fixture.html'), page(body));
  for (const asset of ['base.png', 'small.png', 'large.png', 'comma,image.png']) await writeFile(path.join(directory, asset), 'test-asset');
  await writeFile(path.join(directory, 'sitemap.xml'), `<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/fixture</loc></url></urlset>`);
  await writeFile(path.join(directory, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
  return directory;
}
const validate = directory => validateBuiltSite(directory, site, { publishedRoutes: contract });

test('srcset: extrae candidatos con densidades, anchos, espacios y saltos de línea', () => {
  for (const srcset of ['/small.png 1x, /large.png 2x', '/small.png 320w,\n\t/large.png 1280w', '/small.png, /large.png 2x', ', /small.png 1.5x, /large.png 2x,']) {
    assert.deepEqual(srcsetCandidates(srcset), ['/small.png', '/large.png']);
  }
});

test('srcset: no rompe data URI, comas en URL ni query strings', () => {
  assert.deepEqual(srcsetCandidates('data:image/png;base64,AAAA 1x, /large.png 2x'), ['data:image/png;base64,AAAA', '/large.png']);
  assert.deepEqual(srcsetCandidates('/comma,image.png?v=a,b 320w, /large.png 1280w'), ['/comma,image.png?v=a,b', '/large.png']);
  assert.deepEqual(srcsetCandidates('data:image/png;base64,AAAA, /large.png 2x'), ['data:image/png;base64,AAAA', '/large.png']);
  assert.deepEqual(srcsetCandidates(''), []);
});

test('srcset: un src válido no oculta un candidato local inexistente en img o source', async t => {
  for (const body of ['<img src="/base.png" srcset="/small.png 1x, /missing.png 2x" alt="Prueba">', '<picture><source srcset="/small.png 320w, /missing.png 1280w"><img src="/base.png" alt="Prueba"></picture>']) {
    const directory = await fixture(t, body);
    await assert.rejects(validate(directory), /Recurso srcset ausente: \/missing.png/);
  }
});

test('srcset: varios candidatos válidos con 1x/2x y 320w/1280w pasan sin modificar el artefacto', async t => {
  const directory = await fixture(t, '<picture><source srcset="/small.png 320w, /large.png 1280w"><img src="/base.png" srcset="/small.png 1x, /large.png 2x" alt="Prueba"></picture>');
  assert.deepEqual(await validate(directory), { pages: 1, sitemapUrls: 1 });
});

test('srcset: permite recursos externos/data y comprueba URLs locales con comas o entidades HTML', async t => {
  const directory = await fixture(t, '<img src="/base.png" srcset="data:image/png;base64,AAAA 1x, https://example.org/image.png 2x" alt="Prueba"><img src="/base.png" srcset="/comma,image.png?width=320&amp;mode=fit 320w, /large.png 1280w" alt="Prueba">');
  assert.deepEqual(await validate(directory), { pages: 1, sitemapUrls: 1 });
});
