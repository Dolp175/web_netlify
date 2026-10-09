import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, stat, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateBuiltSite } from './validate-built-site.mjs';
import { readPublishedRouteContract } from './lib/published-routes.mjs';

// Reuse the XML parser already installed by @astrojs/rss; no new dependency.
const { XMLParser, XMLValidator } = createRequire(import.meta.resolve('@astrojs/rss'))('fast-xml-parser');
// Run with Node 24. All published fixtures and build output stay outside this project.
assert.ok(Number(process.versions.node.split('.')[0]) >= 24, 'Ejecuta esta prueba con Node 24 o posterior.');
const withoutCompat = process.argv.includes('--without-content-directive-compat');
assert.ok(process.argv.slice(2).every(argument => argument === '--without-content-directive-compat'), 'Argumento de prueba desconocido.');
const project = fileURLToPath(new URL('..', import.meta.url));
const temporaryProject = await mkdtemp(path.join(tmpdir(), 'tcl-blog-integration-'));
const copyTargets = ['src', 'public', 'integrations', 'scripts', 'astro.config.mjs', 'tsconfig.json', 'package.json'];

async function fingerprint(location) {
  const info = await stat(location);
  if (!info.isDirectory()) return createHash('sha256').update(await readFile(location)).digest('hex');
  const entries = await readdir(location);
  const hashes = await Promise.all(entries.sort().map(async name => [name, await fingerprint(path.join(location, name))]));
  return createHash('sha256').update(JSON.stringify(hashes)).digest('hex');
}

const originalHashes = await Promise.all(copyTargets.map(name => fingerprint(path.join(project, name))));
// The production collection is checked by the normal build. This separate test
// must depend only on fixtures, even once real, newer articles are published.
const realCollection = path.join(project, 'src/content/blog');
await Promise.all(copyTargets.map(name => cp(path.join(project, name), path.join(temporaryProject, name), {
  recursive: true,
  filter: sourcePath => sourcePath !== realCollection,
})));
const fixtureCollection = path.join(temporaryProject, 'src/content/blog');
await assert.rejects(stat(fixtureCollection), { code: 'ENOENT' }, 'La colección real no debe copiarse al proyecto de fixtures.');
await mkdir(fixtureCollection, { recursive: true });
await symlink(path.join(project, 'node_modules'), path.join(temporaryProject, 'node_modules'), 'dir');

// Keep caches isolated too: the shared node_modules symlink must stay read-only.
const configPath = path.join(temporaryProject, 'astro.config.mjs');
const config = await readFile(configPath, 'utf8');
assert.ok(config.includes('defineConfig({') && config.includes('vite: {'), 'Revisa el aislamiento de cachés al cambiar la configuración.');
let isolatedConfig = config.replace('defineConfig({', "defineConfig({\n  cacheDir: './.cache/astro',").replace('vite: {', "vite: { cacheDir: './.cache/vite',");
if (withoutCompat) {
  // Recheck after an Astro upgrade without editing the real project's config.
  const compatImport = "import contentDirectiveCompat from './integrations/content-directive-compat.mjs';";
  assert.ok(isolatedConfig.includes(compatImport) && isolatedConfig.includes(', contentDirectiveCompat()'), 'Revisa la configuración del workaround antes de volver a comprobarlo.');
  isolatedConfig = isolatedConfig.replace(compatImport, '').replace(', contentDirectiveCompat()', '');
}
await writeFile(configPath, isolatedConfig);

const source = await readFile(path.join(project, 'tests/fixtures/blog/editorial-preview.mdx'), 'utf8');
// Test-only imports exercise the same alias from Astro and typed TypeScript.
// These probes exist only in the isolated project, never in the editorial library.
await writeFile(path.join(temporaryProject, 'src/lib/blog-alias-probe.ts'), `
import EditorialSteps from '@blog-editorial/EditorialSteps.astro';
import type { ComponentProps } from 'astro/types';
export { EditorialSteps };
export const items: ComponentProps<typeof EditorialSteps>['items'] = [
  { title: 'Alias TypeScript verificado', description: 'Import y props comprobados en el proyecto aislado.' },
];
`);
await writeFile(path.join(temporaryProject, 'src/components/blog/editorial/AliasProbe.astro'), `---
import EditorialCallout from '@blog-editorial/EditorialCallout.astro';
import { EditorialSteps, items } from '../../../lib/blog-alias-probe';
---
<EditorialCallout title="Alias Astro verificado">Prueba de resolución del alias.</EditorialCallout>
<EditorialSteps items={items} />
`);
const fixtures = [
  { filename: 'fixture-source-alpha', slug: 'test_ruta-antigua', year: 2001, category: 'Consejos' },
  { filename: 'nested/fixture-source-beta', slug: 'test_ruta-reciente', year: 2003, category: 'Consejos', related: true },
  { filename: 'nested/deeper/fixture-source-gamma', slug: 'test_ruta-intermedia', year: 2002, category: 'Accesos y comunidades', updated: false },
  { filename: 'fixture-source-future', slug: 'test_ruta-futura', year: 9999, category: 'Consejos' },
  { filename: 'fixture-source-draft', slug: 'test_ruta-borrador', year: 2004, category: 'Consejos', draft: true },
];
for (const fixture of fixtures) {
  fixture.title = `TEST AISLADO — ${fixture.slug}`;
  fixture.seoTitle = `TEST SEO histórico — ${fixture.slug}`;
  fixture.description = `Contenido de prueba aislado para ${fixture.slug}. No publicar.`;
  const contents = source
    .replace(/^title:.*$/m, `title: '${fixture.title}'\nseoTitle: '${fixture.seoTitle}'`)
    .replace(/^description:.*$/m, `description: '${fixture.description}'`)
    .replace(/^slug:.*$/m, `slug: ${fixture.slug}`)
    .replace(/^publishDate:.*$/m, `publishDate: ${fixture.year}-01-10`)
    .replace(/^updatedDate:.*\n/m, fixture.updated === false ? '' : `updatedDate: ${fixture.year}-01-12\n`)
    .replace(/^category:.*$/m, `category: ${fixture.category}`)
    .replace(/^draft: true$/m, `draft: ${fixture.draft ?? false}`)
    .replace(/^related: false$/m, `related: ${fixture.related ?? false}`)
    .replace('Solo se puede visitar durante el desarrollo y no aparece en el índice, la home, el RSS ni el sitemap.', 'Esta copia solo existe en el directorio temporal de validación.')
    .replace("import EditorialCallout", "import AliasProbe from '@blog-editorial/AliasProbe.astro';\nimport EditorialCallout")
    .concat('\n<AliasProbe />\n\n## Contenido\n\n[Ir al contenido](#contenido)\n');
  const fixturePath = path.join(temporaryProject, `src/content/blog/${fixture.filename}.mdx`);
  await mkdir(path.dirname(fixturePath), { recursive: true });
  await cp(path.join(project, 'tests/fixtures/blog/preview-assets'), path.join(path.dirname(fixturePath), 'preview-assets'), { recursive: true });
  await writeFile(fixturePath, contents);
}

console.log(`Proyecto aislado: ${temporaryProject}`);
const astroPackagePath = path.join(project, 'node_modules/astro/package.json');
const astroPackage = JSON.parse(await readFile(astroPackagePath, 'utf8'));
const astroBin = typeof astroPackage.bin === 'string' ? astroPackage.bin : astroPackage.bin.astro;
const cli = path.resolve(path.dirname(astroPackagePath), astroBin);
await mkdir(path.join(temporaryProject, '.cache'), { recursive: true });
let log = '';
for (const command of ['check', 'build']) {
  const result = spawnSync(process.execPath, [cli, command], {
    cwd: temporaryProject,
    encoding: 'utf8',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', NO_COLOR: '1' },
    maxBuffer: 20 * 1024 * 1024,
  });
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
  log += `\n[astro ${command}]\n${output}`;
  await writeFile(path.join(temporaryProject, 'build-test.log'), log);
  assert.ifError(result.error);
  assert.equal(result.status, 0, `astro ${command} falló:\n${output}`);
  assert.doesNotMatch(output, /\bWARN\b|\bwarning:|\b[1-9]\d* warnings?\b/i, `astro ${command} produjo advertencias:\n${output}`);
  assert.doesNotMatch(output, /\b[1-9]\d* hints?\b/i, `astro ${command} produjo hints inesperados:\n${output}`);
}

const dist = path.join(temporaryProject, 'dist');
const productionContract = await readPublishedRouteContract();
const fixtureContract = {
  version: 1,
  routes: [
    ...productionContract.routes.filter(route => !route.startsWith('/blog/') || route === '/blog/indice'),
    ...fixtures.slice(0, 3).map(({ slug }) => `/blog/${slug}`),
  ],
  redirects: productionContract.redirects.filter(({ from }) => !from.startsWith('/blog/')),
};
await validateBuiltSite(dist, 'https://tucerrajerolocal.com', { publishedRoutes: fixtureContract });
const html = relative => readFile(path.join(dist, relative), 'utf8');
const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]));
const tags = (contents, name) => [...contents.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map(([tag]) => attributes(tag));
const expected = [...fixtures.slice(0, 3)].sort((a, b) => b.year - a.year);
const expectedPaths = expected.map(({ slug }) => `/blog/${slug}`);
const site = 'https://tucerrajerolocal.com';
const fixtureLinks = contents => tags(contents, 'a').map(({ href }) => href).filter(href => href?.startsWith('/blog/test_ruta-'));

for (const slug of ['borrador-de-ejemplo', 'vista-previa-editorial', fixtures[3].slug, fixtures[4].slug]) {
  await assert.rejects(readFile(path.join(dist, `blog/${slug}.html`)), { code: 'ENOENT' }, `${slug} no debe publicarse.`);
}
for (const fixture of fixtures) {
  await assert.rejects(readFile(path.join(dist, `blog/${fixture.filename}.html`)), { code: 'ENOENT' }, 'La URL no debe depender del nombre del archivo.');
}

const index = await html('blog/indice.html');
const home = await html('index.html');
const rss = await html('blog/rss.xml');
const sitemap = await html('blog/sitemap.xml');
assert.deepEqual(fixtureLinks(index), expectedPaths, 'El índice debe mostrar los tres artículos publicados en orden.');
assert.deepEqual(fixtureLinks(home), expectedPaths, 'LatestPosts debe obtener los tres publicados automáticamente.');
assert.equal((rss.match(/<item>/g) ?? []).length, 3);
assert.deepEqual([...rss.matchAll(/<item>[\s\S]*?<link>(.*?)<\/link>/g)].map(([, url]) => url), expectedPaths.map(route => `${site}${route}`));
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url), [`${site}/blog/indice`, ...expectedPaths.map(route => `${site}${route}`)]);
const xmlParser = new XMLParser({ ignoreAttributes: false });
assert.equal(XMLValidator.validate(rss), true, 'El RSS debe ser XML válido.');
assert.equal(XMLValidator.validate(sitemap), true, 'El sitemap debe ser XML válido.');
const urlset = xmlParser.parse(sitemap).urlset;
assert.equal(urlset['@_xmlns'], 'http://www.sitemaps.org/schemas/sitemap/0.9');
assert.deepEqual(urlset.url, [
  { loc: `${site}/blog/indice` },
  ...expected.map(fixture => ({
    loc: `${site}/blog/${fixture.slug}`,
    lastmod: `${fixture.year}-01-${fixture.updated === false ? '10' : '12'}T00:00:00.000Z`,
  })),
], 'lastmod debe usar updatedDate o publishDate si no existe una actualización.');
for (const { loc } of urlset.url) {
  const url = new URL(loc);
  assert.equal(url.origin, site, 'Cada URL debe ser absoluta y del dominio de producción.');
  await stat(path.join(dist, `${url.pathname}.html`));
}
for (const contents of [index, home, rss, sitemap]) {
  assert.doesNotMatch(contents, /borrador-de-ejemplo|vista-previa-editorial|test_ruta-futura|test_ruta-borrador/, 'Un borrador o publicación futura se ha filtrado en la navegación pública.');
}

const allCssPaths = new Set();
for (const fixture of expected) {
  const article = await html(`blog/${fixture.slug}.html`);
  const meta = tags(article, 'meta');
  const metadata = (name, field = 'name') => meta.find(item => item[field] === name)?.content;
  const canonical = `${site}/blog/${fixture.slug}`;
  assert.ok(article.includes(`<title>${fixture.seoTitle}</title>`), 'Debe conservar el title SEO explícito.');
  assert.equal(metadata('description'), fixture.description);
  assert.equal(tags(article, 'link').find(item => item.rel === 'canonical')?.href, canonical);
  assert.equal(metadata('og:url', 'property'), canonical);
  assert.equal(metadata('og:title', 'property'), fixture.seoTitle);
  assert.equal(metadata('article:published_time', 'property'), `${fixture.year}-01-10T00:00:00.000Z`);
  assert.equal(metadata('article:modified_time', 'property'), fixture.updated === false ? undefined : `${fixture.year}-01-12T00:00:00.000Z`);
  assert.match(article, /Alias Astro verificado/);
  assert.match(article, /Alias TypeScript verificado/);
  assert.equal((article.match(/<h1\b/g) ?? []).length, 1);
  assert.equal((article.match(/<main\b/g) ?? []).length, 1);
  assert.doesNotMatch(article, /localhost|127\.0\.0\.1|class="preview-note|noindex|Este artículo no se publica en el build/);
  if (fixture.related) {
    assert.match(article, /class="related-posts/);
    assert.deepEqual(fixtureLinks(article), ['/blog/test_ruta-antigua'], 'Los relacionados deben excluir el propio artículo y filtrar por categoría.');
  } else {
    assert.doesNotMatch(article, /class="related-posts/);
  }
  const ids = [...article.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length, 'No debe haber IDs duplicados.');
  assert.ok(ids.includes('contenido') && ids.includes('articulo-contenido'), 'Contenido es un heading válido y no debe colisionar con el main.');
  assert.match(article, /href="#articulo-contenido"/, 'El namespace debe actualizar también enlaces internos del cuerpo.');
  const toc = article.match(/<nav\b[^>]*class="article-toc[^>]*>[\s\S]*?<\/nav>/)?.[0];
  assert.ok(toc, 'El índice automático del artículo debe renderizarse.');
  const tocLinks = tags(toc, 'a').map(({ href }) => href.slice(1));
  assert.ok(tocLinks.length >= 4);
  for (const id of tocLinks) assert.ok(ids.includes(decodeURIComponent(id)), `Ancla del TOC inexistente: ${id}`);
  assert.match(article, /class="article-prose[^>]*>[\s\S]*?class="editorial-block/, 'Debe conservarse el wrapper de lectura y el cuerpo MDX.');
  const scripts = [...article.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
  const structured = scripts.filter(([, attrs]) => attributes(attrs).type === 'application/ld+json').map(([, , body]) => JSON.parse(body));
  const graph = structured.flatMap(value => value['@graph'] ?? [value]);
  const posting = graph.find(value => value['@type'] === 'BlogPosting');
  assert.ok(posting);
  assert.equal(posting.url, canonical);
  assert.equal(posting.headline, fixture.title);
  assert.equal(posting.datePublished, `${fixture.year}-01-10T00:00:00.000Z`);
  assert.equal(posting.dateModified, fixture.updated === false ? undefined : `${fixture.year}-01-12T00:00:00.000Z`);
  assert.equal(graph.find(value => value['@type'] === 'BreadcrumbList')?.itemListElement.at(-1).item, canonical);
  for (const image of tags(article, 'img')) {
    assert.ok(Number(image.width) > 0 && Number(image.height) > 0, 'Cada imagen debe reservar sus dimensiones.');
    assert.ok(image.alt?.length > 0, 'La imagen de prueba debe tener alt.');
    if (image.src?.startsWith('/_astro/')) await stat(path.join(dist, image.src));
  }
  assert.ok(tags(article, 'source').some(source => source.type === 'image/avif'));
  assert.ok(tags(article, 'source').some(source => source.type === 'image/webp'));
  const imageUrl = metadata('og:image', 'property');
  assert.ok(imageUrl?.startsWith(`${site}/_astro/`));
  await stat(path.join(dist, new URL(imageUrl).pathname));
  for (const link of tags(article, 'link')) if (link.rel === 'stylesheet') allCssPaths.add(link.href);
}

assert.ok(allCssPaths.size > 0, 'Los estilos del artículo y sus componentes deben propagarse al head.');
const css = (await Promise.all([...allCssPaths].map(url => readFile(path.join(dist, url), 'utf8')))).join('\n');
for (const selector of ['article-prose', 'editorial-callout', 'editorial-steps', 'editorial-comparison', 'editorial-cta', 'editorial-image']) {
  assert.ok(css.includes(selector), `CSS del componente no propagado: ${selector}`);
}

// Each defect reproduced by the audit must stop a real static build, including
// raw HTML and component output that Astro's headings metadata cannot detect.
const invalidPath = path.join(fixtureCollection, 'negative-case.mdx');
const negativeFrontmatter = (overrides = '') => `---\ntitle: Prueba negativa\ndescription: No publicar\nslug: test_fallo-editorial\npublishDate: 2001-01-10\ncategory: Consejos\ndraft: false\n${overrides}---\n`;
await writeFile(path.join(temporaryProject, 'src/components/blog/editorial/InvalidHeading.astro'), '<h1>H1 emitido por un componente</h1>');
const negatives = [
  { name: 'publishDate vacío', source: negativeFrontmatter().replace('publishDate: 2001-01-10', 'publishDate:'), error: /publishDate debe ser una fecha ISO real/ },
  { name: 'fecha YAML imposible', source: negativeFrontmatter().replace('2001-01-10', '2026-02-31'), error: /publishDate debe ser una fecha ISO real/ },
  { name: 'updatedDate vacío', source: negativeFrontmatter('updatedDate:\n'), error: /updatedDate debe ser una fecha ISO real/ },
  { name: 'H1 Markdown', source: negativeFrontmatter() + '\n# Otro título principal\n', error: /el H1 ya lo genera el layout/ },
  { name: 'H1 HTML', source: negativeFrontmatter() + '\n<h1>Otro título principal</h1>\n', error: /el H1 ya lo genera el layout/ },
  { name: 'H1 emitido por MDX', source: negativeFrontmatter() + "\nimport InvalidHeading from '@blog-editorial/InvalidHeading.astro';\n\n<InvalidHeading />\n", error: /el H1 ya lo genera el layout/ },
  { name: 'IDs explícitos duplicados', source: negativeFrontmatter() + '\n<h2 id="duplicado">Uno</h2>\n<p id="duplicado">Dos</p>\n', error: /ID duplicado/ },
  { name: 'colisión Markdown y HTML', source: negativeFrontmatter() + '\n## Duplicado\n\n<div id="duplicado">Dos</div>\n', error: /ID duplicado/ },
];
for (const negative of negatives) {
  await writeFile(invalidPath, negative.source);
  const result = spawnSync(process.execPath, [cli, 'build'], { cwd: temporaryProject, encoding: 'utf8', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', NO_COLOR: '1' }, maxBuffer: 20 * 1024 * 1024 });
  assert.ifError(result.error);
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
  await writeFile(path.join(temporaryProject, 'negative-build.log'), output);
  assert.notEqual(result.status, 0, `${negative.name}: el build debería rechazar esta entrada.`);
  assert.match(output, negative.error, `${negative.name}: el build debe fallar por el defecto esperado.`);
  console.log(`PASS negativo: ${negative.name}`);
}
await rm(invalidPath);
// Leave the isolated preview in a valid state after the negative builds.
const restoredBuild = spawnSync(process.execPath, [cli, 'build'], { cwd: temporaryProject, encoding: 'utf8', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', NO_COLOR: '1' }, maxBuffer: 20 * 1024 * 1024 });
assert.ifError(restoredBuild.error);
assert.equal(restoredBuild.status, 0, `No se pudo restaurar el build de fixtures:\n${restoredBuild.stdout}${restoredBuild.stderr}`);
assert.doesNotMatch(`${restoredBuild.stdout}${restoredBuild.stderr}`, /\bWARN\b|\bwarning:|\b[1-9]\d* warnings?\b/i);
const finalHashes = await Promise.all(copyTargets.map(name => fingerprint(path.join(project, name))));
assert.deepEqual(finalHashes, originalHashes, 'La prueba ha modificado archivos del proyecto original.');
await writeFile(path.join(temporaryProject, 'fixture-manifest.json'), JSON.stringify({ temporaryProject, expectedPaths, fixtureCount: 3, futureCount: 1, draftCount: 1, negativeCount: negatives.length, checks: 'passed' }, null, 2));
console.log('PASS: colección de fixtures aislada del contenido real; alias MDX/Astro/TypeScript a tres profundidades; índice, artículos, LatestPosts, RSS/sitemap XML, fechas, drafts, metadata, TOC, imágenes, CSS y builds negativos verificados.');
console.log(`Preview de prueba conservada en: ${path.join(temporaryProject, 'dist')}`);
