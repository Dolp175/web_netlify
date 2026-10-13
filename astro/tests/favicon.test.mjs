import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { validateFaviconArtifact } from '../scripts/validate-built-site.mjs';

const icon = await readFile(new URL('../public/favicon.ico', import.meta.url));
async function fixture(t) {
  const directory = await mkdtemp(path.join(tmpdir(), 'tcl-favicon-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

test('favicon: ICO oficial con tamaños de navegador y copia íntegra en el artefacto', async t => {
  assert.equal(icon.readUInt16LE(4), 4);
  const sizes = [];
  for (let index = 0; index < 4; index++) {
    const entry = 6 + index * 16;
    sizes.push(icon[entry]);
    assert.equal(icon[entry], icon[entry + 1]);
    const bytes = icon.readUInt32LE(entry + 8);
    const offset = icon.readUInt32LE(entry + 12);
    assert.ok(bytes > 0 && offset >= 70 && offset + bytes <= icon.length);
    assert.deepEqual(icon.subarray(offset, offset + 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }
  assert.deepEqual(sizes, [16, 32, 48, 64]);
  const directory = await fixture(t);
  await writeFile(path.join(directory, 'favicon.ico'), icon);
  await assert.doesNotReject(validateFaviconArtifact(directory));
});

test('favicon: ausencia bloquea también el comando utilizado por npm run validate', async t => {
  const directory = await fixture(t);
  await assert.rejects(validateFaviconArtifact(directory), /ENOENT.*favicon\.ico/s);
  const command = spawnSync(process.execPath, [fileURLToPath(new URL('../scripts/validate-built-site.mjs', import.meta.url)), directory], { encoding: 'utf8' });
  assert.equal(command.status, 1);
  assert.match(command.stderr, /ENOENT.*favicon\.ico/s);
});

test('favicon: archivo vacío bloquea la validación del artefacto', async t => {
  const directory = await fixture(t);
  await writeFile(path.join(directory, 'favicon.ico'), '');
  await assert.rejects(validateFaviconArtifact(directory), /vacío/);
});

test('favicon: archivo alterado o truncado no pasa por una copia válida', async t => {
  const directory = await fixture(t);
  await writeFile(path.join(directory, 'favicon.ico'), icon.subarray(0, -1));
  await assert.rejects(validateFaviconArtifact(directory), /byte-idéntico/);
});
