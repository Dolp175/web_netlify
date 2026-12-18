/** Local release packaging only. Validation is mandatory; this script never deploys. */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { link, lstat, mkdir, mkdtemp, readFile, readdir, realpath, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const archiveHelper = fileURLToPath(new URL('./lib/release-archive.py', import.meta.url));
const forbiddenDirectories = new Set(['dist', 'src', 'public', 'node_modules', 'tests', 'test', 'docs', 'scripts', 'releases', 'coverage']);
const forbiddenFiles = /^(?:package(?:-lock)?\.json|npm-shrinkwrap\.json|(?:astro|vite|tailwind|vitest|playwright)\.config\..+|tsconfig(?:\..+)?\.json|AGENTS\.md)$/i;
const forbiddenExtensions = /\.(?:astro|tsx?|jsx|mdx?|map|log|tmp|bak|pem|key|p12|pfx|py|sh|ya?ml)$/i;
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

function command(binary, args, cwd) {
  const result = spawnSync(binary, args, { cwd, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${path.basename(binary)} terminó con código ${result.status}: ${result.stderr || result.stdout}`);
  return result.stdout.trim();
}

async function requireMissing(file) {
  try { await lstat(file); }
  catch (error) { if (error.code === 'ENOENT') return; throw error; }
  throw new Error(`No se sobrescribe un artefacto existente: ${file}`);
}

/** Public bytes only. Reject unexpected files instead of silently changing dist. */
export async function publicManifest(directory) {
  assert((await lstat(directory)).isDirectory(), 'dist debe ser un directorio real, no un enlace simbólico');
  const entries = [];
  async function visit(relative = '') {
    for (const name of (await readdir(path.join(directory, relative))).sort()) {
      const file = path.posix.join(relative, name);
      const stat = await lstat(path.join(directory, file));
      assert(!name.startsWith('.') || file === '.htaccess', `Archivo oculto o de desarrollo no permitido: ${file}`);
      assert(!forbiddenFiles.test(name) && !forbiddenExtensions.test(name), `Archivo de desarrollo o sensible no permitido: ${file}`);
      if (stat.isDirectory()) {
        assert(!forbiddenDirectories.has(name.toLowerCase()), `Directorio de desarrollo no permitido: ${file}`);
        await visit(file);
      } else {
        assert(stat.isFile(), `Enlace simbólico o archivo especial no permitido: ${file}`);
        const bytes = await readFile(path.join(directory, file));
        entries.push({ file, bytes: bytes.length, sha256: sha256(bytes) });
      }
    }
  }
  await visit();
  assert(entries.some(entry => entry.file === '.htaccess'), 'Falta dist/.htaccess');
  assert(entries.some(entry => entry.file === 'index.html'), 'Falta dist/index.html');
  return entries.sort((a, b) => a.file < b.file ? -1 : a.file > b.file ? 1 : 0);
}

/** Also exported for negative fixtures; accepts an expected manifest, never a skip flag. */
export function verifyArchive(artifact, manifestPath, dist) {
  return JSON.parse(command('python3', [archiveHelper, 'verify', artifact, manifestPath, dist], project));
}

/** Low-level fixture-testable packaging; the public CLI always validates first. */
export async function packagePublicDirectory({ dist, destination, commitEpoch, releaseCommit, beforePublish = async () => {} }) {
  dist = path.resolve(dist);
  destination = path.resolve(destination);
  const relativeOutput = path.relative(dist, destination);
  assert(relativeOutput.startsWith(`..${path.sep}`) || relativeOutput === '..' || path.isAbsolute(relativeOutput), 'El artefacto no puede guardarse dentro de dist');
  assert(Number.isSafeInteger(commitEpoch) && commitEpoch >= 0, 'Fecha del commit inválida');
  await requireMissing(destination);
  let expected = await publicManifest(dist);
  if (releaseCommit) {
    const release = path.basename(destination);
    const pages = expected.filter(entry => entry.file.endsWith('.html'));
    const metadata = {
      version: release.slice(0, -'.tar.gz'.length).replace(/^tucerrajerolocal-rc\d*-/, ''),
      release,
      commit: releaseCommit,
      buildDate: new Date().toISOString(),
      pages: pages.length,
      articles: pages.filter(({ file }) => file.startsWith('blog/') && file !== 'blog/indice.html').length,
    };
    const file = path.join(dist, 'version.json');
    await writeFile(file, JSON.stringify(metadata, null, 2) + '\n', { flag: 'wx' });
    expected = await publicManifest(dist);
    assert.deepEqual(JSON.parse(await readFile(file, 'utf8')), metadata);
  }
  await mkdir(path.dirname(destination), { recursive: true });
  assert((await lstat(path.dirname(destination))).isDirectory(), 'El directorio de destino no puede ser un enlace simbólico');
  const temporary = await mkdtemp(path.join(path.dirname(destination), '.pack-'));
  try {
    const manifestPath = path.join(temporary, 'manifest.json');
    const archive = path.join(temporary, 'artifact.tar.gz');
    await writeFile(manifestPath, JSON.stringify(expected));
    command('python3', [archiveHelper, 'create', dist, archive, manifestPath, String(commitEpoch)], project);
    const verified = verifyArchive(archive, manifestPath, dist);
    assert.equal(verified.files, expected.length, 'El número de archivos extraídos no coincide');
    assert.deepEqual(await publicManifest(dist), expected, 'dist cambió mientras se empaquetaba');
    await beforePublish();
    const bytes = await readFile(archive);
    // Atomic exclusive publication: unlike rename, link never replaces an existing file.
    await link(archive, destination);
    return { artifact: destination, files: expected.length, extractedFiles: verified.files, bytes: bytes.length, sha256: sha256(bytes), byteIdentical: true };
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

function cleanCommit(root) {
  const commit = command('git', ['rev-parse', 'HEAD'], root);
  assert(!command('git', ['status', '--porcelain=v1', '--untracked-files=all', '--', '.'], root), 'El proyecto debe estar versionado y limpio antes de empaquetar');
  command('git', ['ls-files', '--error-unmatch', '--', 'package.json', 'package-lock.json'], root);
  return { commit, commitEpoch: Number(command('git', ['show', '-s', '--format=%ct', 'HEAD'], root)) };
}

export async function packRelease({ root = project, name }) {
  assert(Number(process.versions.node.split('.')[0]) >= 24, 'release:pack requiere Node 24 o posterior');
  assert(typeof name === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9._-]*\.tar\.gz$/.test(name), 'Uso: npm run release:pack -- NOMBRE-NUEVO.tar.gz');
  root = await realpath(root);
  const destination = path.join(root, 'releases', name);
  await requireMissing(destination);
  const identity = cleanCommit(root);
  // No CLI option bypasses this gate; a stale pre-existing dist is never sufficient.
  const npm = process.env.npm_execpath;
  const validation = spawnSync(npm ? process.execPath : 'npm', npm ? [npm, 'run', 'validate'] : ['run', 'validate'], {
    cwd: root, stdio: 'inherit', env: { ...process.env, NODE_ENV: 'production', ASTRO_TELEMETRY_DISABLED: '1' },
  });
  if (validation.error) throw validation.error;
  assert.equal(validation.status, 0, `Validación fallida (código ${validation.status}); no se genera el artefacto`);
  assert.deepEqual(cleanCommit(root), identity, 'El commit o las fuentes cambiaron durante la validación');
  const result = await packagePublicDirectory({
    dist: path.join(root, 'dist'), destination, commitEpoch: identity.commitEpoch, releaseCommit: identity.commit,
    beforePublish: async () => assert.deepEqual(cleanCommit(root), identity, 'El commit o las fuentes cambiaron durante el empaquetado'),
  });
  return { commit: identity.commit, node: process.version, validation: 'PASS', ...result };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    assert.equal(process.argv.length, 3, 'Uso: npm run release:pack -- NOMBRE-NUEVO.tar.gz');
    console.log(JSON.stringify(await packRelease({ name: process.argv[2] }), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
