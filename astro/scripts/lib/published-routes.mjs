import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const inventory = new URL('../data/published-routes.json', import.meta.url);
const isRoute = route => typeof route === 'string' && (route === '/' || /^\/[a-z0-9_-]+(?:\/[a-z0-9_-]+)*$/.test(route));

export function assertPublishedRouteContract(contract) {
  assert.equal(contract?.version, 1, 'Contrato de publicación: versión desconocida.');
  assert.ok(Array.isArray(contract.routes) && contract.routes.length, 'Contrato de publicación: inventario vacío.');
  assert.ok(contract.routes.every(isRoute), 'Contrato de publicación: ruta no definitiva.');
  assert.equal(new Set(contract.routes).size, contract.routes.length, 'Contrato de publicación: rutas duplicadas.');
  assert.ok(Array.isArray(contract.redirects), 'Contrato de publicación: redirects debe ser explícito.');
  const sources = new Set();
  for (const redirect of contract.redirects) {
    assert.ok(contract.routes.includes(redirect.from) && redirect.from !== '/', 'Excepción: origen protegido no válido.');
    assert.ok(contract.routes.includes(redirect.to) && redirect.to !== redirect.from, 'Excepción: destino debe ser otra ruta protegida.');
    assert.ok(typeof redirect.reason === 'string' && redirect.reason.trim().length >= 10, 'Excepción: documenta el motivo de la retirada.');
    assert.ok(typeof redirect.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(redirect.date)
      && Number.isFinite(Date.parse(redirect.date)) && new Date(redirect.date).toISOString().slice(0, 10) === redirect.date,
    'Excepción: fecha ISO real obligatoria.');
    assert.equal(redirect.status, 301, 'Excepción: solo redirects permanentes 301.');
    assert.ok(!sources.has(redirect.from), 'Excepción: origen duplicado.');
    sources.add(redirect.from);
  }
  for (const redirect of contract.redirects) assert.ok(!sources.has(redirect.to), 'Excepción: no se permiten cadenas de redirects.');
  return contract;
}

export async function readPublishedRouteContract() {
  return assertPublishedRouteContract(JSON.parse(await readFile(inventory, 'utf8')));
}

export function isNoindexDocument(document) {
  return document.elements.some(({ name, attributes }) => name === 'meta'
    && ['robots', 'googlebot'].includes(attributes.name?.toLowerCase())
    && /(?:^|[\s,])(?:noindex|none)(?=$|[\s,])/i.test(attributes.content ?? ''));
}

// A documented exception cannot merely suppress an error: its exact, limited
// Apache rule must be deployed, its target must exist, and the Apache HTTP suite
// separately checks the real 301 -> 200 response. No rewrite-engine emulation.
export function protectedRedirectDirectives({ from, to }, site) {
  const target = to === '/' ? 'index.html' : `${to.slice(1)}.html`;
  return [
    `RewriteCond %{DOCUMENT_ROOT}/${target} -f`,
    `RewriteRule ^${from.slice(1)}(?:\\.html|/)?$ ${new URL(to, site).href} [R=301,L]`,
  ];
}

export function validatePublishedRoutes({ contract, documents, sitemapUrls, site, htaccess = '' }) {
  assertPublishedRouteContract(contract);
  const errors = [];
  const routes = new Map(documents.map(document => [document.route, document]));
  const listed = new Set(sitemapUrls);
  const exceptions = new Map(contract.redirects.map(redirect => [redirect.from, redirect]));
  const directives = htaccess.split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith('#'));
  for (const route of contract.routes) {
    const redirect = exceptions.get(route);
    if (redirect) {
      if (routes.has(route) || listed.has(new URL(route, site).href)) errors.push(`${route}: excepción redirect todavía publicada como HTML o en sitemap.`);
      const required = protectedRedirectDirectives(redirect, site);
      const found = directives.some((line, index) => line === required[0] && directives[index + 1] === required[1]);
      if (!found) errors.push(`${route}: excepción sin regla 301 condicionada al destino en .htaccess.`);
      continue;
    }
    const document = routes.get(route);
    if (!document) errors.push(`${route}: ruta protegida ausente del artefacto; no puede desaparecer por draft, fecha futura o retirada sin excepción.`);
    else if (isNoindexDocument(document)) errors.push(`${route}: ruta protegida no indexable (noindex/none).`);
    if (!listed.has(new URL(route, site).href)) errors.push(`${route}: ruta protegida ausente del sitemap.`);
  }
  return errors;
}
