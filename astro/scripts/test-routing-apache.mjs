/** Pre-release HTTP smoke test. Requires Apache 2.4, curl and OpenSSL; never contacts production. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { access, cp, mkdir, mkdtemp, readFile, readdir, writeFile } from 'node:fs/promises';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readPublishedRouteContract } from './lib/published-routes.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const canonical = 'https://tucerrajerolocal.com';
const hosts = ['tucerrajerolocal.com', 'www.tucerrajerolocal.com'];
const origins = [canonical, 'http://tucerrajerolocal.com', 'https://www.tucerrajerolocal.com', 'http://www.tucerrajerolocal.com'];
const args = process.argv.slice(2);
let evidenceDirectory;
let dist = path.join(root, 'dist');
let browserTests = false;
for (let index = 0; index < args.length; index++) {
  if (args[index] === '--browser') browserTests = true;
  else if (['--evidence', '--dist'].includes(args[index]) && args[index + 1] && !args[index + 1].startsWith('--')) {
    if (args[index] === '--evidence') evidenceDirectory = path.resolve(args[++index]);
    else dist = path.resolve(args[++index]);
  } else throw new Error('Usage: node scripts/test-routing-apache.mjs [--browser] [--evidence DIRECTORY] [--dist DIRECTORY]');
}
const evidence = evidenceDirectory ?? await mkdtemp(path.join(os.tmpdir(), 'tcl-routing-apache-'));
await mkdir(evidence, { recursive: true });
const run = await mkdtemp(path.join(evidence, 'run-'));
const docroot = path.join(run, 'document-root');
const httpd = process.env.APACHE_BIN || '/usr/sbin/httpd';
const moduleDir = process.env.APACHE_MODULE_DIR || '/usr/libexec/apache2';
const mimeTypes = process.env.APACHE_MIME_TYPES || '/etc/apache2/mime.types';
const openssl = process.env.OPENSSL_BIN || 'openssl';
const curl = process.env.CURL_BIN || 'curl';
const rows = [];
let server;

const command = (bin, argv) => execFileSync(bin, argv, { encoding: 'utf8', maxBuffer: 4 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
const quote = (value) => `"${String(value).replaceAll('\\', '\\\\').replaceAll('"', '\\"')}"`;
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
async function files(directory, prefix = '') {
  const entries = await readdir(directory, { withFileTypes: true });
  const result = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const relative = path.posix.join(prefix, entry.name);
    if (entry.isDirectory()) result.push(...await files(path.join(directory, entry.name), relative));
    else if (entry.isFile()) result.push(relative);
    else throw new Error(`Unexpected symlink or special file in release: ${relative}`);
  }
  return result;
}
async function manifest(directory) {
  return Object.fromEntries(await Promise.all((await files(directory)).map(async (file) => [file, hash(await readFile(path.join(directory, file)))])));
}
async function unusedPort() {
  const listener = net.createServer();
  listener.listen(0, '127.0.0.1');
  await once(listener, 'listening');
  const port = listener.address().port;
  await new Promise((resolve, reject) => listener.close((error) => error ? reject(error) : resolve()));
  return port;
}
async function persist() {
  await writeFile(path.join(run, 'matrix.json'), JSON.stringify(rows, null, 2));
}
async function stop() {
  if (!server || server.exitCode !== null || server.signalCode !== null) return;
  const exited = once(server, 'exit');
  server.kill('SIGTERM');
  let timer;
  await Promise.race([exited, new Promise((resolve) => { timer = setTimeout(() => { try { process.kill(-server.pid, 'SIGKILL'); } catch {} resolve(); }, 5000); })]);
  clearTimeout(timer);
  await writeFile(path.join(run, 'server-stopped.json'), JSON.stringify({ pid: server.pid, exitCode: server.exitCode, signal: server.signalCode }));
}
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => { void stop().finally(() => process.exit(1)); });

let before;
try {
  await access(path.join(dist, '.htaccess'));
  before = await manifest(dist);
  await cp(dist, docroot, { recursive: true });
  assert.deepEqual(await manifest(docroot), before, 'Apache must start from an exact copy of dist');
  await writeFile(path.join(run, 'artifact-before.json'), JSON.stringify(before, null, 2));
  const versions = { apache: command(httpd, ['-v']).trim(), curl: command(curl, ['--version']).split('\n')[0], openssl: command(openssl, ['version']).trim() };
  const httpPort = await unusedPort();
  let tlsPort = await unusedPort();
  while (tlsPort === httpPort) tlsPort = await unusedPort();
  const cert = path.join(run, 'localhost-test.crt');
  const key = path.join(run, 'localhost-test.key');
  command(openssl, ['req', '-x509', '-newkey', 'rsa:2048', '-sha256', '-days', '1', '-nodes', '-keyout', key, '-out', cert, '-subj', '/CN=tucerrajerolocal.com', '-addext', 'subjectAltName=DNS:tucerrajerolocal.com,DNS:www.tucerrajerolocal.com', '-addext', 'basicConstraints=critical,CA:FALSE']);
  const modules = ['mpm_prefork', 'authz_core', 'authz_host', 'unixd', 'dir', 'autoindex', 'mime', 'log_config', 'env', 'headers', 'filter', 'deflate', 'expires', 'rewrite', 'ssl', 'socache_shmcb'];
  const config = `ServerRoot ${quote(run)}
PidFile ${quote(path.join(run, 'httpd.pid'))}
DefaultRuntimeDir ${quote(run)}
Mutex ${quote(`file:${run}`)} default
Listen 127.0.0.1:${httpPort}
Listen 127.0.0.1:${tlsPort}
ServerName tucerrajerolocal.com
${modules.map((module) => `LoadModule ${module}_module ${quote(path.join(moduleDir, `mod_${module}.so`))}`).join('\n')}
User ${command('id', ['-un']).trim()}
Group ${command('id', ['-gn']).trim()}
ErrorLog ${quote(path.join(run, 'error.log'))}
LogLevel warn
LogFormat "%h %l %u %t \\"%r\\" %>s %b \\"%{Host}i\\" \\"%{Location}o\\" \\"%f\\"" routing
CustomLog ${quote(path.join(run, 'access.log'))} routing
TypesConfig ${quote(mimeTypes)}
SSLSessionCache ${quote(`shmcb:${path.join(run, 'ssl-cache')}(512000)`)}
DirectoryIndex index.html
UseCanonicalPhysicalPort Off
DocumentRoot ${quote(docroot)}
<Directory ${quote(docroot)}>
  Options FollowSymLinks
  AllowOverride All
  Require all granted
</Directory>
<VirtualHost 127.0.0.1:${httpPort}>
  ServerName http://tucerrajerolocal.com:80
  ServerAlias www.tucerrajerolocal.com
</VirtualHost>
<VirtualHost 127.0.0.1:${tlsPort}>
  ServerName https://tucerrajerolocal.com:443
  ServerAlias www.tucerrajerolocal.com
  SSLEngine on
  SSLCertificateFile ${quote(cert)}
  SSLCertificateKeyFile ${quote(key)}
</VirtualHost>
`;
  const configFile = path.join(run, 'httpd.conf');
  await writeFile(configFile, config);
  command(httpd, ['-f', configFile, '-t']);
  server = spawn(httpd, ['-f', configFile, '-DFOREGROUND'], { detached: true, stdio: ['ignore', 'pipe', 'pipe'] });
  let processLog = '';
  server.stdout.on('data', (data) => { processLog += data; });
  server.stderr.on('data', (data) => { processLog += data; });
  for (let attempt = 0; attempt < 50; attempt++) {
    if (server.exitCode !== null) throw new Error(`Apache exited: ${processLog}`);
    const ready = await new Promise((resolve) => {
      const socket = net.connect(tlsPort, '127.0.0.1');
      socket.once('connect', () => { socket.destroy(); resolve(true); });
      socket.once('error', () => { socket.destroy(); resolve(false); });
    });
    if (ready) break;
    assert(attempt < 49, `Apache did not become ready: ${processLog}`);
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  await writeFile(path.join(run, 'environment.json'), JSON.stringify({ ...versions, httpPort, tlsPort, docroot, tls: 'Real TLS; self-signed SAN certificate explicitly trusted with curl --cacert', network: 'All approved hosts connect to loopback only. Redirect destinations checked before following.' }, null, 2));

  async function request(label, source, expected) {
    const chain = [];
    let url = source;
    let finalBody;
    let info;
    for (let hop = 0; hop <= 3; hop++) {
      const parsed = new URL(url);
      assert(hosts.includes(parsed.hostname) && ['http:', 'https:'].includes(parsed.protocol) && !parsed.port && !parsed.username && !parsed.password, `Refusing unexpected destination: ${url}`);
      const stem = path.join(run, `${String(rows.length + 1).padStart(3, '0')}-${hop}`);
      const curlArgs = ['--silent', '--show-error', '--noproxy', '*', '--connect-timeout', '2', '--max-time', '10', '--cacert', cert, '--compressed', '--dump-header', `${stem}.headers`, '--output', `${stem}.body`, '--write-out', '%{json}'];
      for (const host of hosts) curlArgs.push('--connect-to', `${host}:80:127.0.0.1:${httpPort}`, '--connect-to', `${host}:443:127.0.0.1:${tlsPort}`);
      info = JSON.parse(command(curl, [...curlArgs, url]));
      assert.equal(info.remote_ip, '127.0.0.1', 'No requests may leave loopback');
      if (parsed.protocol === 'https:') assert.equal(info.ssl_verify_result, 0, 'Local TLS certificate must validate');
      const raw = await readFile(`${stem}.headers`, 'utf8');
      const headerLines = raw.trim().split(/\r?\n/);
      const headers = Object.fromEntries(headerLines.slice(1).filter((line) => line.includes(':')).map((line) => [line.slice(0, line.indexOf(':')).toLowerCase(), line.slice(line.indexOf(':') + 1).trim()]));
      chain.push({ url, status: info.http_code, location: headers.location ?? null, contentType: info.content_type, headers, headersFile: path.basename(`${stem}.headers`) });
      if (![301, 302, 303, 307, 308].includes(info.http_code)) { finalBody = await readFile(`${stem}.body`); break; }
      assert(headers.location, `Missing Location: ${url}`);
      assert(hop < 3, `Redirect loop or chain above 3 redirects: ${source}`);
      url = new URL(headers.location, url).href;
    }
    const physicalFile = expected.file ?? null;
    const byteIdentical = physicalFile ? finalBody.equals(await readFile(path.join(docroot, physicalFile))) : null;
    const row = { label, request: source, status: chain[0].status, location: chain[0].location, hops: chain.length - 1, finalUrl: url, finalStatus: info.http_code, contentType: info.content_type, physicalFile, byteIdentical, chain };
    rows.push(row);
    await persist();
    assert.equal(row.finalStatus, expected.status ?? 200, label);
    assert.equal(row.hops, expected.hops, `${label}: redirect count`);
    assert.equal(row.finalUrl, expected.url, `${label}: final URL`);
    if (expected.hops) assert(chain.slice(0, -1).every((hop) => hop.status === 301), `${label}: permanent redirects only`);
    if (physicalFile) assert(byteIdentical, `${label}: response differs from ${physicalFile}`);
    if (expected.mime) assert(expected.mime.test(row.contentType ?? ''), `${label}: unexpected MIME ${row.contentType}`);
    if (expected.cache) assert(expected.cache.test(chain.at(-1).headers['cache-control'] ?? ''), `${label}: cache policy`);
    return row;
  }

  const htmlFiles = Object.keys(before).filter((file) => file.endsWith('.html'));
  // Future removals from the protected publication inventory require a real
  // permanent redirect, not just a documented exception or a matching rule text.
  const publicationContract = await readPublishedRouteContract();
  for (const redirect of publicationContract.redirects) {
    const file = redirect.to === '/' ? 'index.html' : `${redirect.to.slice(1)}.html`;
    assert(Object.hasOwn(before, file), `Protected redirect target missing: ${redirect.to}`);
    for (const suffix of ['', '.html', '/']) {
      await request('protected-publication-redirect', canonical + redirect.from + suffix, { hops: 1, url: canonical + redirect.to, file });
    }
  }
  // Every generated page, not just the representative matrix, must resolve without redirect.
  for (const file of htmlFiles) {
    const route = file === 'index.html' ? '/' : `/${file.slice(0, -5)}`;
    const page = await request('all-pages-clean', canonical + route, { hops: 0, url: canonical + route, file, mime: /^text\/html\b/, cache: /no-cache/ });
    assert.equal(page.chain.at(-1).headers['content-encoding'], 'gzip', `${route}: text compression`);
  }
  const pages = ['/', '/zonas/carabanchel', '/zonas/ciudad_lineal', '/servicios/apertura_de_puerta', '/municipios/san-sebastian-de-los-reyes', '/blog/indice'];
  for (const route of pages) {
    const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
    const variants = route === '/' ? ['/', '/index', '/index.html', '/index/'] : [route, `${route}.html`, `${route}/`];
    for (const origin of origins) for (const variant of variants) {
      await request('canonical-matrix', origin + variant, { hops: origin === canonical && variant === route ? 0 : 1, url: canonical + route, file, mime: /^text\/html\b/ });
    }
    await request('query-preserved', `http://www.tucerrajerolocal.com${route === '/' ? '/index.html' : `${route}.html`}?utm_source=test&value=a%20b&repeat=1&repeat=2`, { hops: 1, url: `${canonical}${route}?utm_source=test&value=a%20b&repeat=1&repeat=2`, file });
  }
  const resources = Object.keys(before).filter((file) => !file.endsWith('.html') && !file.split('/').some((part) => part.startsWith('.')));
  const types = { '.css': /^text\/css\b/, '.js': /^(?:text|application)\/javascript\b/, '.png': /^image\/png\b/, '.svg': /^image\/svg\+xml\b/, '.avif': /^image\/avif\b/, '.webp': /^image\/webp\b/, '.ico': /^image\/(?:x-icon|vnd\.microsoft\.icon)\b/, '.xml': /^(?:text\/xml|application\/(?:xml|rss\+xml))\b/, '.txt': /^text\/plain\b/ };
  for (const file of resources) for (const origin of origins) {
    const cache = /^(?:_astro\/.*\.(?:css|js))$/.test(file) ? /max-age=31536000.*immutable/ : /\.(?:xml|txt)$/.test(file) ? /no-cache/ : file === 'images/header/logo.png' ? /max-age=604800/ : undefined;
    const resource = await request('static-resource', `${origin}/${file}`, { hops: origin === canonical ? 0 : 1, url: `${canonical}/${file}`, file, mime: types[path.extname(file)], cache });
    if (/\.(?:png|webp|avif|woff2?)$/.test(file)) assert.equal(resource.chain.at(-1).headers['content-encoding'], undefined, `${file}: binary asset should not be recompressed`);
  }
  for (const missing of ['/esta-ruta-no-existe', '/zonas/esta-ruta-no-existe', '/archivo-inexistente.css', '/zonas/esta-ruta-no-existe/', '/zonas/carabanchel/extra', '/zonas/carabanchel.html/extra', '/images/header/logo.png/extra']) {
    await request('real-404', canonical + missing, { hops: 0, url: canonical + missing, status: 404 });
  }
  for (const directory of ['blog', 'images', '_astro']) {
    await access(path.join(docroot, directory));
    await request('directory-slash', `${canonical}/${directory}`, { hops: 1, url: `${canonical}/${directory}/`, status: 403 });
    await request('no-directory-listing', `${canonical}/${directory}/`, { hops: 0, url: `${canonical}/${directory}/`, status: 403 });
  }
  const target = 'blog/mejores-bombines.html';
  const redirect = '/blog/mejores-bombines-2024';
  const targetExists = Object.hasOwn(before, target);
  for (const suffix of ['', '.html', '/']) {
    const url = canonical + redirect + suffix;
    await request('release-legacy-redirect', url, targetExists ? { hops: 1, url: `${canonical}/blog/mejores-bombines`, file: target } : { hops: 0, url, status: 404 });
  }
  // A separate phase changes only the isolated copy to model publication; never edits dist/content.
  if (!targetExists) {
    await writeFile(path.join(docroot, target), '<!doctype html><html lang="es"><title>Temporary routing fixture</title><body>Only in isolated Apache test.</body></html>');
  }
  for (const origin of origins) for (const suffix of ['', '.html', '/']) {
    await request(targetExists ? 'published-target' : 'published-target-fixture', origin + redirect + suffix, { hops: 1, url: `${canonical}/blog/mejores-bombines`, file: target });
  }
  await request('published-target-query', `http://www.tucerrajerolocal.com${redirect}.html?utm_source=test`, { hops: 1, url: `${canonical}/blog/mejores-bombines?utm_source=test`, file: target });
  for (const suffix of ['', '.html', '/']) await request('published-destination', `${canonical}/blog/mejores-bombines${suffix}`, { hops: suffix ? 1 : 0, url: `${canonical}/blog/mejores-bombines`, file: target });
  assert.deepEqual(await manifest(dist), before, 'The real public artifact must remain untouched');
  const errorLog = await readFile(path.join(run, 'error.log'), 'utf8');
  assert(!errorLog.includes('AH00124'), 'Internal rewrite recursion in Apache log');
  const summary = { result: 'PASS', cases: rows.length, publicPages: htmlFiles.length, resources: resources.length, httpAndTls: true, realArtifactUnmodified: true, legacyTargetPublished: targetExists, evidence: run, ...versions };
  if (browserTests) {
    const { runBrowserInteractions } = await import('./lib/browser-interactions.mjs');
    summary.browser = await runBrowserInteractions({ tlsPort, cert, evidence: run });
  }
  await writeFile(path.join(run, 'summary.json'), JSON.stringify(summary, null, 2));
  console.log(JSON.stringify(summary, null, 2));
} catch (error) {
  await persist();
  await writeFile(path.join(run, 'failure.txt'), error.stack ?? String(error));
  console.error(`Routing Apache: FAIL. Evidence: ${run}\n${error.stack ?? error}`);
  process.exitCode = 1;
} finally {
  await stop();
}
