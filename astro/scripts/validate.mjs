import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

if (Number(process.versions.node.split('.')[0]) < 24) throw new Error('npm run validate requiere Node 24 o posterior, igual que la integración del blog.');
const cwd = fileURLToPath(new URL('..', import.meta.url));
const tests = readdirSync(new URL('../tests/', import.meta.url)).filter(name => name.endsWith('.test.mjs')).sort().map(name => `tests/${name}`);
const commands = [
  ['Tests unitarios', ['--test', ...tests]],
  ['Astro check y build', [process.env.npm_execpath, 'run', 'build']],
  ['Artefacto público', ['scripts/validate-built-site.mjs']],
  ['Routing Apache del artefacto', ['scripts/validate-routing.mjs']],
  ['Regresiones de publicación SEO en builds aislados', ['scripts/test-publication-contract.mjs']],
  ['Integración aislada del blog y casos negativos', ['scripts/test-blog-build.mjs']],
  ['Apache e interacciones reales en navegador', ['scripts/test-routing-apache.mjs', '--browser']],
];
for (const [label, args] of commands) {
  if (args.some(value => !value)) throw new Error('Ejecuta este comando mediante npm run validate.');
  console.log(`\n${label}`);
  const result = spawnSync(process.execPath, args, { cwd, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024, env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', NO_COLOR: '1' } });
  process.stdout.write(result.stdout ?? '');
  process.stderr.write(result.stderr ?? '');
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
  if (label === 'Astro check y build' && /\bWARN\b|\bwarning:|\b[1-9]\d* (?:warnings?|hints?)\b/i.test(`${result.stdout}${result.stderr}`)) {
    throw new Error('La puerta de calidad no admite advertencias ni hints en Astro check/build.');
  }
}
console.log('\nVALIDACIÓN COMPLETA CORRECTA');
