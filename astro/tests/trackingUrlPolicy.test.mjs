import test from 'node:test';
import assert from 'node:assert/strict';
import { safeTrackingUrls, isGoogleAdsLanding } from '../src/lib/tracking/config.ts';

const production = 'https://tucerrajerolocal.com';
const pagePath = '/presupuesto/contacto';
const pageUrl = `${production}${pagePath}`;
const knownPaths = ['/', pagePath, '/servicios/apertura_de_puerta', '/zonas/centro'];
const context = (overrides = {}) => ({
  href: pageUrl,
  referrer: '',
  pageUrl,
  pagePath,
  knownAnchors: ['contacto', 'preguntas', 'información'],
  knownPaths,
  ...overrides,
});
const allowed = (href, referrer = '') => safeTrackingUrls(context({ href, referrer }));

test('URL policy: clean landing and an empty referrer are admissible', () => {
  assert.equal(allowed(pageUrl), true);
  assert.equal(safeTrackingUrls(context({ href: 'http://127.0.0.1:4322/presupuesto/contacto' })), true);
  assert.equal(safeTrackingUrls(context({ href: `${production}/`, pagePath: '/', pageUrl: `${production}/` })), true);
});

test('URL policy: native click identifiers remain admissible individually and together', () => {
  for (const query of ['gclid=synthetic-click', 'gbraid=synthetic-braid', 'wbraid=synthetic-braid', 'gclid=synthetic-click&gbraid=synthetic-braid&wbraid=synthetic-braid']) {
    assert.equal(allowed(`${pageUrl}?${query}`), true, query);
  }
});

test('URL policy: standard campaign parameters and mixed auto-tagging are admissible', () => {
  const campaign = 'utm_id=campaign-test&utm_source=google&utm_medium=cpc&utm_campaign=aperturas&utm_term=cerrajero&utm_content=texto&utm_source_platform=ads&utm_creative_format=text&utm_marketing_tactic=search';
  assert.equal(allowed(`${pageUrl}?${campaign}`), true);
  assert.equal(allowed(`${pageUrl}?gclid=synthetic-click&${campaign}#contacto`), true);
  assert.equal(allowed(`${pageUrl}?utm_source=newsletter&utm_medium=email`), true);
});

test('URL policy: unknown parameters block loading even alongside valid attribution', () => {
  for (const query of ['email=person%40example.invalid', 'phone=000000000', 'telefono=000000000', 'name=Persona', 'query=consulta', 'gclid=synthetic-click&email=person%40example.invalid', 'utm_source=google&customer_id=synthetic']) {
    assert.equal(allowed(`${pageUrl}?${query}`), false, query);
  }
});

test('URL policy: encoded parameter names are decoded before their allowlist check', () => {
  assert.equal(allowed(`${pageUrl}?%67clid=synthetic-click&%75tm_source=google`), true);
  for (const query of ['%65mail=person%40example.invalid', '%70hone=000000000', '%2565mail=person%40example.invalid', 'utm_source%00=google', 'UTM_SOURCE=google']) {
    assert.equal(allowed(`${pageUrl}?${query}`), false, query);
  }
});

test('URL policy: every parameter is checked, including duplicates and empty values', () => {
  assert.equal(allowed(`${pageUrl}?utm_source=google&utm_source=campaign-test`), true);
  assert.equal(allowed(`${pageUrl}?gclid=&utm_campaign=`), true);
  assert.equal(allowed(`${pageUrl}?utm_source=google&email=&utm_source=campaign-test`), false);
  assert.equal(allowed(`${pageUrl}?=synthetic-value`), false);
});

test('URL policy: only actual known landing anchors are admissible', () => {
  assert.equal(allowed(`${pageUrl}#contacto`), true);
  assert.equal(allowed(`${pageUrl}#informaci%C3%B3n`), true);
  assert.equal(allowed(`${pageUrl}#%63ontacto`), true);
  for (const fragment of ['unknown', 'person%40example.invalid', 'contacto?email=person', '%E0%A4%A']) {
    assert.equal(allowed(`${pageUrl}#${fragment}`), false, fragment);
  }
});

test('URL policy: external referrers allow only an origin root with permitted parameters', () => {
  for (const referrer of ['https://www.google.com/', 'https://search.example.invalid/', 'https://search.example.invalid/?gclid=synthetic-click', 'https://search.example.invalid/?utm_source=google&utm_medium=cpc']) {
    assert.equal(allowed(pageUrl, referrer), true, referrer);
  }
  for (const referrer of ['https://search.example.invalid/path', 'https://search.example.invalid/person%40example.invalid', 'https://search.example.invalid/?email=person%40example.invalid', 'https://search.example.invalid/?q=synthetic', 'https://search.example.invalid/#contacto']) {
    assert.equal(allowed(pageUrl, referrer), false, referrer);
  }
});

test('URL policy: same-site referrers must be known public paths', () => {
  for (const path of knownPaths) assert.equal(allowed(pageUrl, `${production}${path}`), true, path);
  assert.equal(allowed(pageUrl, `${production}/zonas/centro?utm_source=campaign-test`), true);
  for (const referrer of [`${production}/not-a-public-page`, `${production}/person%40example.invalid`, `${production}/zonas/centro?email=person%40example.invalid`, `${production}/zonas/centro#contacto`]) {
    assert.equal(allowed(pageUrl, referrer), false, referrer);
  }
});

test('URL policy: local preview accepts public paths from its origin and the canonical origin', () => {
  const href = 'http://127.0.0.1:4322/presupuesto/contacto';
  assert.equal(safeTrackingUrls(context({ href, referrer: 'http://127.0.0.1:4322/zonas/centro' })), true);
  assert.equal(safeTrackingUrls(context({ href, referrer: `${production}/zonas/centro` })), true);
  assert.equal(safeTrackingUrls(context({ href, referrer: 'http://127.0.0.1:4323/zonas/centro' })), false);
});

test('URL policy: unsafe referrer vetoes an otherwise permitted campaign landing', () => {
  const href = `${pageUrl}?wbraid=synthetic-braid&utm_source=google#contacto`;
  assert.equal(allowed(href, `${production}/zonas/centro`), true);
  assert.equal(allowed(href, `${production}/zonas/centro?phone=000000000`), false);
  assert.equal(allowed(href, 'https://search.example.invalid/arbitrary-path'), false);
  assert.equal(allowed(`${pageUrl}?phone=000000000`, 'https://www.google.com/'), false);
});

test('URL policy: malformed URLs, credentials, non-web protocols and unexpected landing paths fail closed', () => {
  for (const href of ['', 'not a URL', `ftp://tucerrajerolocal.com${pagePath}`, `https://user:password@tucerrajerolocal.com${pagePath}`, `${production}/other-page`]) {
    assert.equal(allowed(href), false, href);
  }
  for (const referrer of ['not a URL', 'file:///tmp/example', 'https://user:password@search.example.invalid/']) {
    assert.equal(allowed(pageUrl, referrer), false, referrer);
  }
});

test('URL policy: a decision neither rewrites URLs nor copies attribution into its result', () => {
  const original = context({
    href: `${pageUrl}?gclid=synthetic%2Dclick&utm_campaign=campaign%20test#contacto`,
    referrer: `${production}/zonas/centro?utm_source=campaign-test`,
  });
  const before = structuredClone(original);
  Object.freeze(original.knownAnchors);
  Object.freeze(original.knownPaths);
  Object.freeze(original);
  assert.equal(safeTrackingUrls(original), true);
  assert.deepEqual(original, before);
  assert.equal(typeof safeTrackingUrls(original), 'boolean');
});

test('URL policy: admitting a campaign key does not certify arbitrary campaign text as free of personal data', () => {
  // Synthetic reserved-domain value demonstrates the explicit structural limit.
  // Campaign configuration must never put customer information in allowed keys.
  assert.equal(allowed(`${pageUrl}?utm_campaign=person%40example.invalid`), true);
  assert.equal(allowed(`${pageUrl}?email=person%40example.invalid`), false);
});

test('URL policy: Google aggregate auto-tagging parameters are admitted without wildcarding gad names', () => {
  for (const query of ['gad_source=1', 'gad_campaignid=123', 'gclid=TEST&gad_source=1&gad_campaignid=123']) {
    assert.equal(allowed(`${pageUrl}?${query}`), true);
    assert.equal(isGoogleAdsLanding(`?${query}`), true);
  }
  assert.equal(allowed(`${pageUrl}?gad_private=test`), false);
});
