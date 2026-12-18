import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { access, mkdir, mkdtemp, readFile, rm, symlink, utimes, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { packRelease, packagePublicDirectory, publicManifest, verifyArchive } from '../scripts/release-pack.mjs';

async function fixture(t) {
  const root = await mkdtemp(path.join(tmpdir(), 'tcl-pack-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const dist = path.join(root, 'dist');
  await mkdir(path.join(dist, '_astro'), { recursive: true });
  for (const [file, bytes] of Object.entries({ '.htaccess': 'Options -Indexes\n', 'index.html': '<!doctype html><h1>Fixture</h1>', '_astro/site.css': 'body{color:navy}', '_astro/app.js': 'export const fixture = true;', 'robots.txt': 'User-agent: *\nAllow: /', 'sitemap.xml': '<urlset/>', 'favicon.ico': await readFile(new URL('../public/favicon.ico', import.meta.url)) })) {
    await writeFile(path.join(dist, file), bytes);
  }
  return { root, dist, destination: path.join(root, 'releases', 'fixture.tar.gz'), commitEpoch: 1791282429 };
}

async function versionFixture(f, validateScript = 'node -e "process.exit(0)"') {
  await writeFile(path.join(f.root, '.gitignore'), 'dist/\nreleases/\n');
  await writeFile(path.join(f.root, 'package.json'), JSON.stringify({ name: 'release-pack-fixture', private: true, scripts: { validate: validateScript } }));
  await writeFile(path.join(f.root, 'package-lock.json'), '{}');
  const git = (...args) => execFileSync('git', args, { cwd: f.root, stdio: 'pipe' }).toString().trim();
  git('init', '-q');
  git('add', '.');
  git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', '-c', 'commit.gpgsign=false', 'commit', '-qm', 'Fixture only');
  return git('rev-parse', 'HEAD');
}

test('release: paquete sin carpeta dist, incluye .htaccess y verifica hashes y número de archivos', async t => {
  const f = await fixture(t);
  const expected = await publicManifest(f.dist);
  assert.ok(expected.some(entry => entry.file === 'favicon.ico' && entry.bytes > 0));
  const result = await packagePublicDirectory(f);
  const archive = await readFile(f.destination);
  assert.equal(result.files, 7);
  assert.equal(result.extractedFiles, 7);
  assert.equal(result.byteIdentical, true);
  assert.equal(result.bytes, archive.length);
  assert.equal(result.sha256, createHash('sha256').update(archive).digest('hex'));
  const manifest = path.join(f.root, 'expected.json');
  await writeFile(manifest, JSON.stringify(expected));
  assert.deepEqual(verifyArchive(f.destination, manifest, f.dist), { files: 7, byteIdentical: true });
});

test('release: mismos bytes y commit generan el mismo tar.gz independientemente del mtime local', async t => {
  const f = await fixture(t);
  const first = await packagePublicDirectory(f);
  await utimes(path.join(f.dist, 'index.html'), 1, 1);
  const second = await packagePublicDirectory({ ...f, destination: path.join(f.root, 'releases', 'second-fixture.tar.gz') });
  assert.equal(first.sha256, second.sha256);
});

test('release: nunca sobrescribe un artefacto existente', async t => {
  const f = await fixture(t);
  await mkdir(path.dirname(f.destination));
  await writeFile(f.destination, 'original');
  await assert.rejects(packagePublicDirectory(f), /No se sobrescribe/);
  assert.equal(await readFile(f.destination, 'utf8'), 'original');
});

test('release: no empaqueta si falta .htaccess', async t => {
  const f = await fixture(t);
  await rm(path.join(f.dist, '.htaccess'));
  await assert.rejects(packagePublicDirectory(f), /Falta dist\/\.htaccess/);
  await assert.rejects(access(f.destination), /ENOENT/);
});

test('release: rechaza fuentes, archivos sensibles, marcadores Git y directorios de desarrollo', async t => {
  for (const file of ['.env', '.gitkeep', '.git/config', 'package.json', 'package-lock.json', 'src/page.astro', 'node_modules/runtime.js', 'tests/fixture.html', 'docs/note.md', '_astro/app.js.map', 'private.key']) {
    const f = await fixture(t);
    await mkdir(path.dirname(path.join(f.dist, file)), { recursive: true });
    await writeFile(path.join(f.dist, file), 'not public');
    await assert.rejects(packagePublicDirectory(f), /no permitido/i, file);
    await assert.rejects(access(f.destination), /ENOENT/);
  }
});

test('release: rechaza enlaces simbólicos dentro de dist o como destino', async t => {
  const f = await fixture(t);
  await symlink(path.join(f.dist, 'index.html'), path.join(f.dist, 'alias.html'));
  await assert.rejects(packagePublicDirectory(f), /Enlace simbólico/);
  await rm(path.join(f.dist, 'alias.html'));
  const actual = path.join(f.root, 'actual');
  await mkdir(actual);
  await symlink(actual, path.dirname(f.destination));
  await assert.rejects(packagePublicDirectory(f), /directorio de destino/);
});

test('release: verifica bytes y cantidad tras extraer, no solo la existencia del tar', async t => {
  const f = await fixture(t);
  await packagePublicDirectory(f);
  const expected = await publicManifest(f.dist);
  const manifest = path.join(f.root, 'mismatch.json');
  await writeFile(manifest, JSON.stringify(expected.map(entry => entry.file === 'index.html' ? { ...entry, sha256: '0'.repeat(64) } : entry)));
  assert.throws(() => verifyArchive(f.destination, manifest, f.dist), /Comparación byte a byte fallida/);
  await writeFile(manifest, JSON.stringify([...expected, { file: 'missing.html', bytes: 0, sha256: '0'.repeat(64) }]));
  assert.throws(() => verifyArchive(f.destination, manifest, f.dist), /Número de archivos distinto/);
  await writeFile(manifest, JSON.stringify(expected));
  await writeFile(path.join(f.dist, 'index.html'), '<!doctype html><h1>Modified fixture</h1>');
  assert.throws(() => verifyArchive(f.destination, manifest, f.dist), /Comparación byte a byte con dist fallida/);
});

test('release: no publica un paquete si falla la comprobación final de fuentes', async t => {
  const f = await fixture(t);
  await assert.rejects(packagePublicDirectory({ ...f, beforePublish: async () => { throw new Error('fuentes cambiadas'); } }), /fuentes cambiadas/);
  await assert.rejects(access(f.destination), /ENOENT/);
});

test('release: ejecutar validate es obligatorio y un fallo impide generar el artefacto', async t => {
  const f = await fixture(t);
  await versionFixture(f, 'node -e "process.exit(17)"');
  await assert.rejects(packRelease({ root: f.root, name: 'fixture.tar.gz' }), /Validación fallida/);
  await assert.rejects(access(f.destination), /ENOENT/);
});

test('release: exige fuentes versionadas limpias antes de ejecutar validate', async t => {
  const f = await fixture(t);
  await versionFixture(f);
  await writeFile(path.join(f.root, 'pending.txt'), 'uncommitted');
  await assert.rejects(packRelease({ root: f.root, name: 'fixture.tar.gz' }), /versionado y limpio/);
  await assert.rejects(access(f.destination), /ENOENT/);
});

test('release: detecta fuentes modificadas durante validate', async t => {
  const f = await fixture(t);
  await versionFixture(f, 'node -e "require(\'fs\').writeFileSync(\'unexpected.txt\', \'changed\')"');
  await assert.rejects(packRelease({ root: f.root, name: 'fixture.tar.gz' }), /versionado y limpio/);
  await assert.rejects(access(f.destination), /ENOENT/);
});

test('release: integración aislada registra commit y Node después de validate', async t => {
  const f = await fixture(t);
  const commit = await versionFixture(f, 'node -e "require(\'fs\').writeFileSync(\'dist/validation.txt\', \'validated\')"');
  await mkdir(path.join(f.dist, 'blog'));
  await writeFile(path.join(f.dist, 'blog/indice.html'), 'Índice');
  await writeFile(path.join(f.dist, 'blog/guia.html'), 'Guía');
  const name = 'tucerrajerolocal-rc-2026-12-18-r2.tar.gz';
  const start = Date.now();
  const result = await packRelease({ root: f.root, name });
  const raw = await readFile(path.join(f.dist, 'version.json'), 'utf8');
  const metadata = JSON.parse(raw);
  assert.deepEqual(metadata, {
    version: '2026-12-18-r2', release: name, commit,
    buildDate: metadata.buildDate, pages: 3, articles: 1,
  });
  const date = Date.parse(metadata.buildDate);
  assert.ok(date >= start && date <= Date.now());
  assert.equal(new Date(date).toISOString(), metadata.buildDate);
  assert.equal(execFileSync('tar', ['-xOzf', result.artifact, 'version.json'], { encoding: 'utf8' }), raw);
  assert.doesNotMatch(await readFile(path.join(f.dist, 'sitemap.xml'), 'utf8'), /version[.]json/);
  await assert.rejects(packRelease({ root: f.root, name }), /No se sobrescribe/);
  assert.equal(result.commit, commit);
  assert.equal(result.node, process.version);
  assert.equal(result.validation, 'PASS');
  assert.equal(result.files, 11);
  assert.equal(result.byteIdentical, true);
});

test('release: rechaza nombres inseguros y no permite guardar el paquete dentro de dist', async t => {
  const f = await fixture(t);
  await assert.rejects(packRelease({ root: f.root, name: '../escape.tar.gz' }), /Uso:/);
  await assert.rejects(packagePublicDirectory({ ...f, destination: path.join(f.dist, 'bad.tar.gz') }), /dentro de dist/);
});
