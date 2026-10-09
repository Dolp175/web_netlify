// Reproduce both SEO regressions with real Astro builds in an isolated copy.
// No production content, caches, dist or publication state are modified.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, readFile, stat, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateBuiltSite } from './validate-built-site.mjs';

const project = fileURLToPath(new URL('..', import.meta.url));
const temporary = await mkdtemp(path.join(tmpdir(), 'tcl-publication-negative-'));
const targets = ['src', 'public', 'integrations', 'scripts', 'tests/fixtures', 'astro.config.mjs', 'tsconfig.json', 'package.json'];
await Promise.all(targets.map(name => cp(path.join(project, name), path.join(temporary, name), { recursive: true })));
await symlink(path.join(project, 'node_modules'), path.join(temporary, 'node_modules'), 'dir');
const configPath = path.join(temporary, 'astro.config.mjs');
const config = await readFile(configPath, 'utf8');
assert.ok(config.includes('defineConfig({') && config.includes('vite: {'), 'Revisar el aislamiento de caché tras cambiar la configuración.');
await writeFile(configPath, config.replace('defineConfig({', "defineConfig({\n  cacheDir: './.cache/astro',").replace('vite: {', "vite: { cacheDir: './.cache/vite',"));

const homePath = 'src/pages/index.astro';
const articlePath = 'src/content/blog/porque-cerrajero-madrid-es-caro.mdx';
const home = await readFile(path.join(project, homePath), 'utf8');
const article = await readFile(path.join(project, articlePath), 'utf8');
assert.ok(home.includes('<SiteHeader />'), 'No se encontró el punto de inserción de la prueba noindex.');
assert.match(article, /^draft: false$/m, 'El artículo histórico debe seguir publicado antes de probar su retirada accidental.');
const packagePath = path.join(project, 'node_modules/astro/package.json');
const astro = JSON.parse(await readFile(packagePath, 'utf8'));
const cli = path.resolve(path.dirname(packagePath), typeof astro.bin === 'string' ? astro.bin : astro.bin.astro);
const dist = path.join(temporary, 'dist');
const cases = [
  {
    name: 'home noindex con sitemap coherentemente reducido',
    file: homePath,
    source: home.replace('<SiteHeader />', '<meta slot="head" name="robots" content="noindex, follow" />\n  <SiteHeader />'),
    error: /\/: ruta protegida no indexable/,
    verify: async () => {
      assert.match(await readFile(path.join(dist, 'index.html'), 'utf8'), /name="robots" content="noindex, follow"/);
      assert.doesNotMatch(await readFile(path.join(dist, 'sitemap.xml'), 'utf8'), /<loc>https:\/\/tucerrajerolocal\.com\/<\/loc>/);
    },
  },
  {
    name: 'artículo histórico retirado mediante draft real',
    file: articlePath,
    source: article.replace(/^draft: false$/m, 'draft: true'),
    error: /\/blog\/porque-cerrajero-madrid-es-caro: ruta protegida ausente del artefacto/,
    verify: async () => {
      await assert.rejects(stat(path.join(dist, 'blog/porque-cerrajero-madrid-es-caro.html')), { code: 'ENOENT' });
      assert.doesNotMatch(await readFile(path.join(dist, 'sitemap.xml'), 'utf8'), /<loc>https:\/\/tucerrajerolocal\.com\/blog\/porque-cerrajero-madrid-es-caro<\/loc>/);
    },
  },
];

for (const [index, negative] of cases.entries()) {
  await writeFile(path.join(temporary, homePath), home);
  await writeFile(path.join(temporary, articlePath), article);
  await writeFile(path.join(temporary, negative.file), negative.source);
  const build = spawnSync(process.execPath, [cli, 'build'], {
    cwd: temporary, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', NO_COLOR: '1' },
  });
  const output = `${build.stdout ?? ''}${build.stderr ?? ''}`;
  await writeFile(path.join(temporary, `negative-${index + 1}-build.log`), output);
  assert.ifError(build.error);
  assert.equal(build.status, 0, `La regresión debe llegar a generar HTML para probar la puerta de calidad:\n${output}`);
  assert.doesNotMatch(output, /\bWARN\b|\bwarning:|\b[1-9]\d* (?:warnings?|hints?)\b/i);
  await negative.verify();
  // The exact CLI used by npm run validate must return non-zero, not merely log
  // a warning; the positive unit cases prove valid artifacts continue to pass.
  const validation = spawnSync(process.execPath, ['scripts/validate-built-site.mjs'], { cwd: temporary, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
  assert.ifError(validation.error);
  await writeFile(path.join(temporary, `negative-${index + 1}-validation.log`), `${validation.stdout ?? ''}${validation.stderr ?? ''}`);
  assert.notEqual(validation.status, 0, `${negative.name}: validate debe rechazar el artefacto.`);
  assert.match(`${validation.stdout}${validation.stderr}`, negative.error);
  console.log(`PASS negativo de publicación: ${negative.name}`);
}
assert.equal(await readFile(path.join(project, homePath), 'utf8'), home, 'La home real no debe modificarse.');
assert.equal(await readFile(path.join(project, articlePath), 'utf8'), article, 'El artículo real no debe modificarse.');
// The normal artifact is still subject to the production inventory; no fallback
// inferred from the reduced negative-build output is accepted here.
await validateBuiltSite(path.join(project, 'dist'));
console.log(`PASS: 2 regresiones SEO bloqueadas por validate; evidencias aisladas en ${temporary}`);
