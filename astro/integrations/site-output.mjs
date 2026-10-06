import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { readBuiltDocuments, validateDocumentStructure } from '../scripts/lib/html-document.mjs';

const escapeXml = value => value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]);

export function siteSitemap(documents, site) {
  const origin = new URL(site).origin;
  const seen = new Set();
  const entries = [];
  for (const document of documents) {
    const metas = document.elements.filter(element => element.name === 'meta');
    if (metas.some(({ attributes }) => ['robots', 'googlebot'].includes(attributes.name?.toLowerCase()) && /\bnoindex\b/i.test(attributes.content ?? ''))) continue;
    const canonicals = document.elements.filter(element => element.name === 'link' && element.attributes.rel?.toLowerCase() === 'canonical');
    if (canonicals.length !== 1) throw new Error(`${document.route}: se exige un canonical para el sitemap.`);
    const url = new URL(canonicals[0].attributes.href);
    if (url.origin !== origin || url.search || url.hash || url.pathname !== document.route) throw new Error(`${document.route}: canonical no definitivo: ${url.href}`);
    if (seen.has(url.href)) throw new Error(`Canonical duplicado en sitemap: ${url.href}`);
    seen.add(url.href);
    const date = metas.find(element => element.attributes.property === 'article:modified_time') ?? metas.find(element => element.attributes.property === 'article:published_time');
    const lastmod = date?.attributes.content;
    if (lastmod && !Number.isFinite(Date.parse(lastmod))) throw new Error(`${document.route}: fecha de sitemap inválida.`);
    entries.push(`<url><loc>${escapeXml(url.href)}</loc>${lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : ''}</url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
}

/** @returns {import('astro').AstroIntegration} */
export default function siteOutput() {
  let site;
  return {
    name: 'site-output-validation',
    hooks: {
      'astro:config:done': ({ config }) => { site = config.site; },
      'astro:build:done': async ({ dir }) => {
        const directory = fileURLToPath(dir);
        const documents = await readBuiltDocuments(directory);
        const errors = documents.flatMap(document => validateDocumentStructure(document).map(error => `${document.route}: ${error}`));
        if (errors.length) throw new Error(`HTML final inválido:\n${errors.join('\n')}`);
        if (!site) throw new Error('Configura site antes de generar sitemap y robots.');
        await writeFile(path.join(directory, 'sitemap.xml'), siteSitemap(documents, site));
        await writeFile(path.join(directory, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`);
      },
    },
  };
}
