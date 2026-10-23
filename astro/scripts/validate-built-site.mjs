import assert from 'node:assert/strict';
import { stat, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readBuiltDocuments, validateDocumentStructure } from './lib/html-document.mjs';
import { validateBusinessSchemas } from './lib/business-schema-validation.mjs';
import { readPublishedRouteContract, validatePublishedRoutes, isNoindexDocument } from './lib/published-routes.mjs';
import { srcsetCandidates } from './lib/srcset.mjs';

const { XMLParser, XMLValidator } = createRequire(import.meta.resolve('@astrojs/rss'))('fast-xml-parser');
const SITE = 'https://tucerrajerolocal.com';
const LEGAL_DATES = new Map([
  ['/legal/aviso_legal', { date: '2026-10-02', label: '2 de octubre de 2026' }],
  ['/legal/politica_privacidad', { date: '2026-10-23', label: '23 de octubre de 2026' }],
  ['/legal/politica_cookies', { date: '2026-10-23', label: '23 de octubre de 2026' }],
]);

// Required deployable asset, checked separately from isolated HTML fixtures.
export async function validateFaviconArtifact(directory) {
  const source = await readFile(new URL('../public/favicon.ico', import.meta.url));
  const emitted = await readFile(path.join(directory, 'favicon.ico'));
  assert.ok(emitted.length > 6, 'favicon.ico ausente de contenido o vacío en el artefacto.');
  assert.ok(source.length > 6 && source.readUInt16LE(0) === 0 && source.readUInt16LE(2) === 1 && source.readUInt16LE(4) > 0,
    'public/favicon.ico debe ser un icono ICO válido.');
  assert.ok(emitted.equals(source), 'favicon.ico del artefacto debe ser byte-idéntico a public/favicon.ico.');
}

export async function validateBuiltSite(directory, site = SITE, { publishedRoutes } = {}) {
  // Production always uses the versioned migration contract. Isolated tests must
  // explicitly provide their own fixture inventory, never infer it from output.
  const contract = publishedRoutes ?? await readPublishedRouteContract();
  const documents = await readBuiltDocuments(directory);
  assert.ok(documents.length, 'No hay páginas HTML: ejecuta primero el build.');
  const routes = new Map(documents.map(document => [document.route, document]));
  const errors = [];
  const titles = new Map();
  const canonicalUrls = new Set();
  const origin = new URL(site).origin;
  const check = (ok, route, message) => { if (!ok) errors.push(`${route}: ${message}`); };
  const assetExists = async url => {
    const file = path.resolve(directory, `.${decodeURIComponent(url.pathname)}`);
    if (!file.startsWith(`${path.resolve(directory)}${path.sep}`)) return false;
    return stat(file).then(value => value.isFile(), () => false);
  };
  for (const document of documents) {
    const { route, elements, html, ids } = document;
    const schemas = [];
    const find = (name, key, value) => elements.filter(element => element.name === name && (!key || element.attributes[key] === value));
    errors.push(...validateDocumentStructure(document).map(error => `${route}: ${error}`));
    check(find('main').length === 1, route, 'Debe haber un único main.');
    const legalDate = LEGAL_DATES.get(route);
    if (legalDate) {
      const times = find('time');
      check(times.length === 1 && times[0].attributes.datetime === legalDate.date && times[0].text.trim() === legalDate.label,
        route, `Fecha legal incorrecta: se exige un único time con datetime="${legalDate.date}" y texto "${legalDate.label}".`);
    }
    check(!/localhost|127\.0\.0\.1/i.test(html), route, 'URL local permanente en HTML.');
    const title = find('title');
    check(title.length === 1 && title[0].text.trim(), route, 'Title ausente o duplicado.');
    if (title[0]) {
      check(!titles.has(title[0].text), route, `Title compartido con ${titles.get(title[0].text)}.`);
      titles.set(title[0].text, route);
    }
    const descriptions = find('meta', 'name', 'description');
    check(descriptions.length === 1 && descriptions[0].attributes.content?.trim(), route, 'Meta description ausente, vacía o duplicada.');
    const canonicals = find('link', 'rel', 'canonical');
    const expected = new URL(route, site).href;
    check(canonicals.length === 1 && canonicals[0].attributes.href === expected, route, `Canonical debe ser ${expected}.`);
    const noindex = isNoindexDocument(document);
    if (!noindex) canonicalUrls.add(expected);
    for (const element of elements) {
      for (const name of ['aria-controls', 'aria-labelledby', 'aria-describedby', 'for']) {
        for (const id of (element.attributes[name] ?? '').split(/\s+/).filter(Boolean)) check(ids.has(id), route, `${name} apunta a ID ausente: ${id}.`);
      }
      if (element.name === 'a' && element.attributes.href) {
        const href = element.attributes.href;
        const target = new URL(href, expected);
        if (target.origin === origin) {
          check(!/^(?:https?:)?\/\//i.test(href), route, `Enlace interno absoluto: ${href}.`);
          const destination = routes.get(target.pathname);
          check(Boolean(destination) || await assetExists(target), route, `Destino interno ausente: ${href}.`);
          if (target.hash && destination) check(destination.ids.has(decodeURIComponent(target.hash.slice(1))), route, `Ancla ausente: ${href}.`);
        }
      }
      const asset = ['img', 'script', 'source'].includes(element.name) ? element.attributes.src
        : element.name === 'link' && ['stylesheet', 'icon'].includes(element.attributes.rel) ? element.attributes.href : undefined;
      if (asset) {
        const url = new URL(asset, expected);
        if (url.origin === origin) check(await assetExists(url), route, `Recurso ausente: ${asset}.`);
      }
      if (['img', 'source'].includes(element.name) && element.attributes.srcset) {
        for (const candidate of srcsetCandidates(element.attributes.srcset)) {
          const url = new URL(candidate, expected);
          if (url.origin === origin) check(await assetExists(url), route, `Recurso srcset ausente: ${candidate}.`);
        }
      }
      if (element.name === 'script' && element.attributes.type === 'application/ld+json') {
        try {
          const schema = JSON.parse(element.text);
          schemas.push(schema);
          const images = [];
          const visit = value => {
            if (!value || typeof value !== 'object') return;
            if (Array.isArray(value)) return value.forEach(visit);
            for (const [key, item] of Object.entries(value)) {
              if (key === 'image' || key === 'logo') images.push(...(Array.isArray(item) ? item : [item]).map(image => ({ key, image })));
              visit(item);
            }
          };
          visit(schema);
          for (const { key, image } of images) {
            const src = typeof image === 'string' ? image : image?.contentUrl ?? image?.url;
            if (src) {
              const url = new URL(src, expected);
              if (url.origin === origin) check(await assetExists(url), route, `${key === 'logo' ? 'Logo' : 'Imagen'} de schema ausente: ${src}.`);
            }
          }
        } catch (error) { errors.push(`${route}: JSON-LD inválido: ${error.message}`); }
      }
    }
    // Validate only routes present in this artifact; isolated blog/test fixtures
    // are not required to include the whole commercial site.
    errors.push(...validateBusinessSchemas(schemas, route).map(error => `${route}: ${error}`));
  }
  const sitemap = await readFile(path.join(directory, 'sitemap.xml'), 'utf8');
  check(XMLValidator.validate(sitemap) === true, '/sitemap.xml', 'XML inválido.');
  const parsed = new XMLParser({ ignoreAttributes: false }).parse(sitemap);
  check(parsed.urlset?.['@_xmlns'] === 'http://www.sitemaps.org/schemas/sitemap/0.9', '/sitemap.xml', 'Namespace incorrecto.');
  const entries = parsed.urlset?.url ? [].concat(parsed.urlset.url) : [];
  const listed = entries.map(entry => entry.loc);
  check(listed.length === new Set(listed).size, '/sitemap.xml', 'URLs duplicadas.');
  check(JSON.stringify([...listed].sort()) === JSON.stringify([...canonicalUrls].sort()), '/sitemap.xml', 'Debe listar exactamente las páginas públicas definitivas.');
  for (const entry of entries) if (entry.lastmod) check(Number.isFinite(Date.parse(entry.lastmod)), '/sitemap.xml', `lastmod inválido: ${entry.loc}.`);
  const htaccess = contract.redirects?.length ? await readFile(path.join(directory, '.htaccess'), 'utf8') : '';
  errors.push(...validatePublishedRoutes({ contract, documents, sitemapUrls: listed, site, htaccess }));
  const robots = await readFile(path.join(directory, 'robots.txt'), 'utf8');
  check(/^User-agent:\s*\*\s*$/im.test(robots) && /^Allow:\s*\/\s*$/im.test(robots), '/robots.txt', 'Debe permitir rastreo.');
  check(!/^Disallow:\s*\/(?:\*|\$)?\s*$/im.test(robots), '/robots.txt', 'No bloquear el sitio.');
  check(robots.includes(`Sitemap: ${new URL('/sitemap.xml', site).href}`), '/robots.txt', 'Referencia de sitemap incorrecta.');
  if (errors.length) throw new Error(`Validación del artefacto fallida (${errors.length}):\n${errors.join('\n')}`);
  return { pages: documents.length, sitemapUrls: listed.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const directory = process.argv[2] ? path.resolve(process.argv[2]) : fileURLToPath(new URL('../dist', import.meta.url));
  await validateFaviconArtifact(directory);
  const result = await validateBuiltSite(directory);
  console.log(`PASS: ${result.pages} páginas; HTML, metadata, rutas, anclas, recursos, favicon.ico, schema, sitemap (${result.sitemapUrls} URLs) y robots.`);
}
