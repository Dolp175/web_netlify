import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const origin = 'https://tucerrajerolocal.com';
const sourceUrl = new URL('../../public/.htaccess', import.meta.url);
const fragmentUrl = new URL('../../deployment/apache/blog-legacy-redirects.conf', import.meta.url);

export const routingDirectives = text => text.split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith('#'));

// Contrato estructural del routing aprobado. No intenta emular mod_rewrite:
// la semantica HTTP se comprueba aparte con test:routing-apache.
export function validateRoutingRules(text, fragment) {
  const lines = routingDirectives(text);
  const rules = [];
  let conditions = [];
  for (const line of lines) {
    if (line.startsWith('RewriteCond ')) conditions.push(line);
    if (line.startsWith('RewriteRule ')) {
      rules.push({ rule: line, conditions });
      conditions = [];
    }
  }
  assert.deepEqual(conditions, [], 'Condicion de rewrite sin regla.');
  assert.equal(rules.length, 6, 'Revisar el contrato y el orden de las seis reglas de routing.');
  assert.ok(lines.includes('RewriteEngine On'), 'RewriteEngine debe estar activo.');
  assert.ok(lines.includes('Options -Indexes -MultiViews'), 'Evitar listado y negociacion MultiViews.');
  assert.ok(lines.includes('DirectoryIndex index.html'), 'Home fisica explicita.');
  assert.ok(!lines.some(line => /^DirectorySlash\s+Off/i.test(line)), 'No desactivar DirectorySlash para directorios reales.');

  assert.deepEqual(rules[0], {
    conditions: ['RewriteCond %{DOCUMENT_ROOT}/blog/mejores-bombines.html -f'],
    rule: `RewriteRule ^blog/mejores-bombines-2024(?:\\.html|/)?$ ${origin}/blog/mejores-bombines [R=301,L]`,
  }, 'El redirect editorial condicionado precede a todas las reglas genericas.');
  assert.deepEqual(routingDirectives(fragment), [...rules[0].conditions, rules[0].rule], 'El fragmento de referencia debe coincidir con el integrado.');
  assert.deepEqual(rules[1], {
    conditions: ['RewriteCond %{THE_REQUEST} \\s/+index(?:\\.html|/)?[?\\s]'],
    rule: `RewriteRule ^index(?:\\.html|/)?$ ${origin}/ [R=301,L]`,
  }, 'Index debe converger a home sin redirigir DirectoryIndex interno.');
  assert.deepEqual(rules[2], {
    conditions: ['RewriteCond %{THE_REQUEST} \\s/+[^?\\s]*\\.html[?\\s]', 'RewriteCond %{REQUEST_FILENAME} -f'],
    rule: `RewriteRule ^(.+)\\.html$ ${origin}/$1 [R=301,L]`,
  }, 'Quitar .html solo de peticiones externas y archivos existentes.');
  assert.deepEqual(rules[3], {
    conditions: ['RewriteCond %{REQUEST_FILENAME} !-d', 'RewriteCond %{DOCUMENT_ROOT}/$1.html -f'],
    rule: `RewriteRule ^(.+?)/+$ ${origin}/$1 [R=301,L]`,
  }, 'Normalizar slash antes del rewrite y preservar directorios reales.');
  assert.deepEqual(rules[4], {
    conditions: ['RewriteCond %{HTTPS} !=on [OR]', 'RewriteCond %{HTTP_HOST} !^tucerrajerolocal\\.com$ [NC]'],
    rule: `RewriteRule ^ ${origin}%{REQUEST_URI} [R=301,L,NE]`,
  }, 'Canonicalizar hacia origen fijo, despues de normalizar paginas.');
  assert.deepEqual(rules[5], {
    conditions: ['RewriteCond %{REQUEST_FILENAME} !-f', 'RewriteCond %{REQUEST_FILENAME} !-d', 'RewriteCond %{DOCUMENT_ROOT}/$1.html -f'],
    rule: 'RewriteRule ^((?:[^/]+/)*[^/]+)$ $1.html [END]',
  }, 'Resolver solo HTML existente, sin tocar archivos/directorios ni reentrar.');
  assert.ok(!lines.some(line => /\[(?:[^\]]*,)?(?:QSD|QSA)(?:,|\])/i.test(line)), 'No manipular queries en los redirects.');
}

export async function validateRoutingArtifact(directory, source = sourceUrl, fragmentSource = fragmentUrl) {
  const [expected, emitted, fragment] = await Promise.all([
    readFile(source),
    readFile(path.join(directory, '.htaccess')),
    readFile(fragmentSource, 'utf8'),
  ]);
  assert.ok(expected.equals(emitted), 'dist/.htaccess debe ser byte-identico a public/.htaccess.');
  validateRoutingRules(emitted.toString('utf8'), fragment);
}
