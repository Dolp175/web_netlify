import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  CONSENT_COOKIE, CONSENT_VERSION, CONSENT_MAX_AGE,
  createConsent, readConsent, consentCookie, sameChoices, deniedChoices,
  googleConsent, clarityConsent, revokedCookieNames, cookieRemovalHeaders,
} from '../src/lib/tracking/consent.ts';
import { trackingConfig, isGoogleAdsLanding, safeTrackingUrls } from '../src/lib/tracking/config.ts';
import { createProviderController } from '../src/lib/tracking/providers.ts';

const now = Date.UTC(2026, 9, 2, 12);
const analytics = { analytics: true, advertising: false };
const advertising = { analytics: false, advertising: true };
const both = { analytics: true, advertising: true };
const encoded = record => `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(record))}`;

// These opaque port tokens are deliberately NOT provider IDs. Nothing here loads
// scripts, calls a real vendor, writes browser storage or sends a contact form.
const configured = { ga4Id: 'analytics-configured', adsId: 'advertising-configured', clarityId: 'clarity-configured' };
const contactEvent = { page_path: '/servicios/cambio_de_cerradura', placement: 'hero', contact_method: 'phone', service_context: 'cambio_de_cerradura' };
function harness(config = configured, overrides = {}) {
  const calls = [];
  const port = Object.fromEntries(['google', 'clarity', 'load', 'disableGa4'].map(type => [type, (...args) => calls.push({ type, args })]));
  const context = {
    pageUrl: 'https://tucerrajerolocal.com/servicios/cambio_de_cerradura',
    pagePath: '/servicios/cambio_de_cerradura',
    urlsAllowed: () => true,
    paidLanding: () => false,
    ...overrides,
  };
  return { controller: createProviderController(config, port, context), calls, context };
}
const safeUrls = (href, referrer, knownAnchors = []) => safeTrackingUrls({ href, referrer, knownAnchors, pageUrl: 'https://tucerrajerolocal.com/', pagePath: new URL(href).pathname, knownPaths: [new URL(href).pathname, '/'] });
const callsOf = (calls, type, command) => calls.filter(call => call.type === type && (command === undefined || call.args[0] === command));

test('first visit, absent/invalid consent and rejection load only Clarity with denied storage', () => {
  assert.equal(readConsent('', now), null);
  const { controller, calls } = harness();
  controller.track('contact_phone_click', contactEvent);
  assert.deepEqual(calls, []);
  assert.equal(controller.update(deniedChoices), false);
  controller.track('contact_phone_click', contactEvent);
  assert.deepEqual(calls, [
    { type: 'clarity', args: ['consentv2', clarityConsent(false)] },
    { type: 'load', args: ['clarity', configured.clarityId] },
  ]);
  assert.equal(controller.update(deniedChoices), false);
  assert.equal(calls.length, 2, 'unchanged denial neither reloads nor repeats ConsentV2');
  const rejected = createConsent(deniedChoices, now);
  assert.deepEqual(readConsent(encoded(rejected), now), rejected);
  assert.deepEqual({ analytics: rejected.analytics, advertising: rejected.advertising }, deniedChoices);
});

test('consent persistence has only version, category booleans and decision date', () => {
  const record = createConsent(analytics, now);
  assert.deepEqual(record, { version: CONSENT_VERSION, analytics: true, advertising: false, decidedAt: '2026-10-02T12:00:00.000Z' });
  assert.deepEqual(readConsent(`necessary=value; ${encoded(record)}; unrelated=value`, now), record);
  assert.equal(sameChoices(record, analytics), true);
  assert.equal(sameChoices(record, both), false);
  assert.deepEqual(createConsent({ analytics: 'yes', advertising: 1 }, now), { ...createConsent(deniedChoices, now) });
});

test('consent cookie lasts 365 days, is first-party at root and Secure in production', () => {
  assert.equal(CONSENT_MAX_AGE, 365 * 24 * 60 * 60);
  const header = consentCookie(createConsent(both, now), true);
  assert.match(header, /^tcl_consent=/);
  assert.match(header, /; Max-Age=31536000; Path=\/; SameSite=Lax; Secure$/);
  assert.doesNotMatch(header, /Domain=|localStorage|gclid|email/);
  assert.doesNotMatch(consentCookie(createConsent(both, now), false), /; Secure/);
});

test('expired, future-dated and mismatched-version decisions need a new choice', () => {
  const record = createConsent(both, now);
  assert.deepEqual(readConsent(encoded(record), now + CONSENT_MAX_AGE * 1000 - 1), record);
  assert.equal(readConsent(encoded(record), now + CONSENT_MAX_AGE * 1000), null);
  assert.equal(readConsent(encoded(record), now - 1), null);
  assert.equal(readConsent(encoded({ ...record, version: CONSENT_VERSION + 1 }), now), null);
  assert.equal(readConsent(encoded({ ...record, version: 0 }), now), null);
});

test('malformed, ambiguous, incomplete and expanded consent records are rejected', () => {
  const valid = createConsent(both, now);
  for (const raw of [null, [], {}, true, { ...valid, analytics: 'true' }, { ...valid, advertising: 1 },
    { ...valid, decidedAt: 'not-a-date' }, { ...valid, decidedAt: null }, { ...valid, email: 'private@example.com' }]) {
    assert.equal(readConsent(encoded(raw), now), null);
  }
  assert.equal(readConsent(`${CONSENT_COOKIE}=%not-encoded`, now), null);
  assert.equal(readConsent(`${CONSENT_COOKIE}=not-json`, now), null);
  assert.equal(readConsent(`${encoded(valid)}; ${encoded(valid)}`, now), null);
});

test('Google and Clarity consent maps keep all personalization and Microsoft advertising denied', () => {
  assert.deepEqual(googleConsent(deniedChoices), { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  assert.deepEqual(googleConsent(analytics), { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  assert.deepEqual(googleConsent(advertising), { analytics_storage: 'denied', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied' });
  assert.equal(googleConsent(both).ad_personalization, 'denied');
  assert.deepEqual(clarityConsent(true), { analytics_Storage: 'granted', ad_Storage: 'denied' });
  assert.deepEqual(clarityConsent(false), { analytics_Storage: 'denied', ad_Storage: 'denied' });
});

test('analytics-only loads GA4 and Clarity once, with no Ads configuration', () => {
  const { controller, calls } = harness();
  assert.equal(controller.update(analytics), false);
  assert.deepEqual(callsOf(calls, 'load').map(call => call.args), [['google', configured.ga4Id], ['clarity', configured.clarityId]]);
  assert.deepEqual(callsOf(calls, 'google', 'config').map(call => call.args[1]), [configured.ga4Id]);
  assert.ok(callsOf(calls, 'google', 'consent').some(call => call.args[1] === 'update' && call.args[2].ad_storage === 'denied'));
  assert.deepEqual(callsOf(calls, 'clarity', 'consentv2')[0].args[1], clarityConsent(true));
});

test('advertising-only keeps Clarity cookieless without activating GA4 or paid-landing tags', () => {
  let inspected = 0;
  const { controller, calls } = harness(configured, { urlsAllowed: () => { inspected++; return true; }, paidLanding: () => { inspected++; return true; } });
  controller.update(advertising);
  controller.track('contact_form_success', { ...contactEvent, contact_method: 'form' });
  assert.deepEqual(callsOf(calls, 'load').map(call => call.args), [['google', configured.adsId], ['clarity', configured.clarityId]]);
  assert.deepEqual(callsOf(calls, 'google', 'config').map(call => call.args[1]), [configured.adsId]);
  assert.equal(callsOf(calls, 'google', 'event').length, 0);
  assert.deepEqual(callsOf(calls, 'clarity').map(call => call.args), [['consentv2', clarityConsent(false)]]);
  assert.equal(callsOf(calls, 'disableGa4').length, 0);
  assert.equal(inspected, 1);
});

test('accept-all loads each SDK once and configures each Google destination once', () => {
  const { controller, calls } = harness();
  controller.update(both);
  controller.update(both);
  assert.deepEqual(callsOf(calls, 'load').map(call => call.args), [['google', configured.ga4Id], ['clarity', configured.clarityId]]);
  assert.deepEqual(callsOf(calls, 'google', 'config').map(call => call.args[1]), [configured.ga4Id, configured.adsId]);
  assert.equal(callsOf(calls, 'google', 'event').filter(call => call.args[1] === 'page_view').length, 1);
});

test('adding the other category reuses Google and initializes only the newly authorized destination', () => {
  for (const first of [analytics, advertising]) {
    const { controller, calls } = harness();
    controller.update(first);
    controller.update(both);
    assert.equal(callsOf(calls, 'load').filter(call => call.args[0] === 'google').length, 1);
    assert.equal(callsOf(calls, 'load').filter(call => call.args[0] === 'clarity').length, 1);
    assert.equal(callsOf(calls, 'google', 'config').length, 2);
  }
});

test('denied defaults precede loading; native attribution is preserved without duplicate page views', () => {
  const { controller, calls, context } = harness();
  controller.update(both);
  const defaultAt = calls.findIndex(call => call.type === 'google' && call.args[0] === 'consent' && call.args[1] === 'default');
  const loadAt = calls.findIndex(call => call.type === 'load');
  assert.ok(defaultAt >= 0 && defaultAt < loadAt);
  assert.deepEqual(calls[defaultAt].args[2], googleConsent(deniedChoices));
  for (const { args } of callsOf(calls, 'google', 'config')) {
    assert.deepEqual(args[2], {
      send_page_view: false,
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: CONSENT_MAX_AGE, cookie_update: false,
    });
  }
  assert.ok(callsOf(calls, 'google', 'set').some(call => call.args[1] === 'ads_data_redaction' && call.args[2] === true));
  assert.ok(callsOf(calls, 'google', 'set').some(call => call.args[1] === 'url_passthrough' && call.args[2] === false));
  assert.ok(!callsOf(calls, 'google', 'set').some(call => typeof call.args[1] === 'object' && ('page_location' in call.args[1] || 'page_referrer' in call.args[1])));
  assert.deepEqual(callsOf(calls, 'google', 'event').filter(call => call.args[1] === 'page_view').map(call => call.args[2]), [
    { send_to: configured.ga4Id, page_path: context.pagePath },
  ]);
});

test('contact events route only to GA4 and generic Clarity events, never Ads conversion labels', () => {
  const { controller, calls, context } = harness();
  controller.update(both);
  const before = calls.length;
  controller.track('contact_phone_click', contactEvent);
  assert.deepEqual(calls.slice(before), [
    { type: 'google', args: ['event', 'contact_phone_click', { ...contactEvent, send_to: configured.ga4Id, page_location: context.pageUrl, page_referrer: '' }] },
    { type: 'clarity', args: ['event', 'contact_phone_click'] },
  ]);
  const pageView = callsOf(calls, 'google', 'event').find(call => call.args[1] === 'page_view');
  assert.equal(pageView.args[2].send_to, configured.ga4Id);
  assert.doesNotMatch(JSON.stringify(calls), /conversion_label|"conversion"|user_id|"value"|"currency"|"email"|"phone"\s*:/);
});

test('full withdrawal notifies providers, disables GA4 and requests reload before restarting', () => {
  const { controller, calls } = harness();
  controller.update(both);
  assert.equal(controller.update(deniedChoices), true);
  assert.deepEqual(callsOf(calls, 'google', 'consent').at(-1).args, ['consent', 'update', googleConsent(deniedChoices)]);
  assert.deepEqual(callsOf(calls, 'clarity', 'consentv2').at(-1).args, ['consentv2', clarityConsent(false)]);
  assert.deepEqual(callsOf(calls, 'disableGa4').at(-1).args, [configured.ga4Id, true]);
  const stoppedAt = calls.length;
  controller.track('contact_form_success', { ...contactEvent, contact_method: 'form' });
  assert.equal(controller.update(both), true);
  controller.track('contact_phone_click', contactEvent);
  assert.equal(calls.length, stoppedAt);
});

test('withdrawing Ads preserves the remaining mapping and halts events until controlled reload', () => {
  const { controller, calls } = harness();
  controller.update(both);
  assert.equal(controller.update(analytics), true);
  assert.deepEqual(callsOf(calls, 'google', 'consent').at(-1).args[2], googleConsent(analytics));
  assert.deepEqual(callsOf(calls, 'clarity', 'consentv2').map(call => call.args[1]), [clarityConsent(true)]);
  const length = calls.length;
  controller.track('contact_email_click', { ...contactEvent, contact_method: 'email' });
  assert.equal(calls.length, length);
});

test('withdrawing only analytics returns Clarity to denied and disables GA4 without reloading', () => {
  for (const [initial, remaining] of [[analytics, deniedChoices], [both, advertising]]) {
    const { controller, calls } = harness();
    controller.update(initial);
    assert.equal(controller.update(remaining), false);
    assert.deepEqual(callsOf(calls, 'google', 'consent').at(-1).args[2], googleConsent(remaining));
    assert.deepEqual(callsOf(calls, 'disableGa4').at(-1).args, [configured.ga4Id, true]);
    assert.deepEqual(callsOf(calls, 'clarity', 'consentv2').map(call => call.args[1]), [clarityConsent(true), clarityConsent(false)]);
    const length = calls.length;
    controller.track('contact_phone_click', contactEvent);
    assert.equal(calls.length, length);
    assert.equal(controller.update(initial), false);
    assert.deepEqual(callsOf(calls, 'disableGa4').at(-1).args, [configured.ga4Id, false]);
    assert.deepEqual(callsOf(calls, 'clarity', 'consentv2').at(-1).args[1], clarityConsent(true));
    assert.equal(callsOf(calls, 'load').filter(call => call.args[0] === 'clarity').length, 1);
    assert.equal(callsOf(calls, 'load').filter(call => call.args[0] === 'google').length, 1);
    assert.equal(callsOf(calls, 'google', 'event').filter(call => call.args[1] === 'page_view').length, 1);
    controller.track('contact_phone_click', contactEvent);
    assert.deepEqual(callsOf(calls, 'clarity', 'event').at(-1).args, ['event', 'contact_phone_click']);
  }
});

test('GA4 alone can be withdrawn and regranted without reload or a duplicate SDK/pageview', () => {
  const { controller, calls } = harness({ ga4Id: configured.ga4Id });
  controller.update(analytics);
  assert.equal(controller.update(deniedChoices), false);
  assert.deepEqual(callsOf(calls, 'disableGa4').at(-1).args, [configured.ga4Id, true]);
  const afterWithdrawal = calls.length;
  controller.track('contact_phone_click', contactEvent);
  assert.equal(calls.length, afterWithdrawal);
  assert.equal(controller.update(analytics), false);
  assert.deepEqual(callsOf(calls, 'disableGa4').at(-1).args, [configured.ga4Id, false]);
  controller.track('contact_phone_click', contactEvent);
  assert.equal(callsOf(calls, 'google', 'event').at(-1).args[1], 'contact_phone_click');
  assert.equal(callsOf(calls, 'load').length, 1);
  assert.equal(callsOf(calls, 'google', 'config').length, 1);
  assert.equal(callsOf(calls, 'google', 'event').filter(call => call.args[1] === 'page_view').length, 1);
});

test('an unsafe URL prevents every destination from seeing automatic context despite a saved grant', () => {
  const base = 'https://tucerrajerolocal.com/servicios/cambio_de_cerradura';
  for (const query of ['?email=test@example.invalid', '?phone=600000000', '?gclid=TEST&unknown=private', '#private']) {
    const { controller, calls } = harness(configured, { urlsAllowed: () => safeUrls(base + query, '') });
    controller.update(both);
    controller.track('contact_email_click', contactEvent);
    assert.deepEqual(calls, [], query);
  }
});

test('loss of URL eligibility stops own events and requests teardown of previously loaded SDKs', () => {
  let allowed = true;
  const { controller, calls } = harness(configured, { urlsAllowed: () => allowed });
  controller.update(both);
  allowed = false;
  const count = calls.length;
  controller.track('contact_phone_click', contactEvent);
  assert.equal(calls.length, count);
  assert.equal(controller.update(both), true);
  assert.deepEqual(callsOf(calls, 'google', 'consent').at(-1).args[2], googleConsent(deniedChoices));
});

test('repeated unchanged synchronizations do not repeat SDK calls or pageviews', () => {
  const { controller, calls } = harness();
  controller.update(both);
  const count = calls.length;
  for (let i = 0; i < 20; i++) controller.update(both);
  assert.equal(calls.length, count);
});

test('missing and malformed provider IDs leave providers disabled without errors', () => {
  assert.deepEqual(trackingConfig({}), { ga4Id: undefined, adsId: undefined, clarityId: undefined });
  for (const value of ['', '   ', null, 123, {}, '<script>', 'legacy-disabled']) {
    const config = trackingConfig({ PUBLIC_GA4_MEASUREMENT_ID: value, PUBLIC_GOOGLE_ADS_ID: value, PUBLIC_CLARITY_PROJECT_ID: value });
    assert.deepEqual(config, { ga4Id: undefined, adsId: undefined, clarityId: undefined });
    const { controller, calls } = harness(config);
    assert.equal(controller.update(both), false);
    controller.track('contact_phone_click', contactEvent);
    assert.equal(controller.update(deniedChoices), false);
    assert.deepEqual(calls, []);
  }
});

test('each missing destination remains inactive even when its category is allowed', () => {
  const clarityOnly = harness({ clarityId: configured.clarityId });
  clarityOnly.controller.update(both);
  assert.deepEqual(callsOf(clarityOnly.calls, 'load').map(call => call.args), [['clarity', configured.clarityId]]);
  assert.equal(callsOf(clarityOnly.calls, 'google').length, 0);
  const googleOnly = harness({ ga4Id: configured.ga4Id });
  googleOnly.controller.update(both);
  assert.deepEqual(callsOf(googleOnly.calls, 'load').map(call => call.args), [['google', configured.ga4Id]]);
  assert.equal(callsOf(googleOnly.calls, 'clarity').length, 0);
});

test('category-specific cookie cleanup preserves consent and unrelated necessary cookies', () => {
  const cookies = `${CONSENT_COOKIE}=choice; necessary=keep; _ga=value; _ga_destination=value; _gid=value; _gat=value; _clck=value; _clsk=value; _gcl_aw=value; _gcl_au=value; _gac_destination=value; __gads=value; __gpi=value`;
  assert.deepEqual(revokedCookieNames(cookies, analytics), ['_ga', '_ga_destination', '_gid', '_gat', '_clck', '_clsk']);
  assert.deepEqual(revokedCookieNames(cookies, advertising), ['_gcl_aw', '_gcl_au', '_gac_destination', '__gads', '__gpi']);
  assert.deepEqual(revokedCookieNames(cookies, deniedChoices), []);
  assert.ok(!revokedCookieNames(cookies, both).some(name => [CONSENT_COOKIE, 'necessary'].includes(name)));
});

test('cookie deletion covers root/current path and host/parent domains without retaining values', () => {
  const headers = cookieRemovalHeaders('_ga', 'www.tucerrajerolocal.com', '/servicios/cambio_de_cerradura');
  assert.ok(headers.some(header => header.includes('Path=/;') && !header.includes('Domain=')));
  assert.ok(headers.some(header => header.includes('Domain=www.tucerrajerolocal.com')));
  assert.ok(headers.some(header => header.includes('Domain=.tucerrajerolocal.com')));
  assert.ok(headers.some(header => header.includes('Path=/servicios;')));
  assert.ok(headers.some(header => header.includes('Path=/servicios/cambio_de_cerradura;')));
  assert.ok(headers.every(header => header.startsWith('_ga=; Max-Age=0; Expires=Thu, 01 Jan 1970')));
  assert.ok(!headers.some(header => /Domain=\.?com$/.test(header)));
  assert.ok(cookieRemovalHeaders('_clck', '127.0.0.1', '/').every(header => !header.includes('Domain=')));
});

test('paid landing detection returns only a boolean, never click identifiers or campaign values', () => {
  for (const search of ['?gclid=private-click-reference', '?gbraid=private-click-reference', '?wbraid=private-click-reference', '?utm_source=google&utm_medium=cpc', '?utm_source=GOOGLE&utm_medium=paidsearch']) {
    assert.equal(isGoogleAdsLanding(search), true);
    assert.equal(typeof isGoogleAdsLanding(search), 'boolean');
  }
  for (const search of ['', '?utm_source=google&utm_medium=organic', '?utm_source=other&utm_medium=cpc', '?utm_campaign=private-campaign']) assert.equal(isGoogleAdsLanding(search), false);
});

test('shared URL gate allows native attribution but blocks unknown/personal parameter names', () => {
  const base = 'https://tucerrajerolocal.com/servicios/cambio_de_cerradura';
  assert.equal(safeUrls(base, ''), true);
  assert.equal(safeUrls(`${base}?utm_source=google&utm_medium=cpc`, 'https://www.google.com/'), true);
  assert.equal(safeUrls(`${base}#solicitar`, '', ['solicitar']), true);
  for (const key of ['gclid', 'gbraid', 'wbraid']) {
    assert.equal(safeUrls(`${base}?${key}=native-click-reference`, ''), true);
    assert.equal(safeUrls(base, `${base}?${key}=native-click-reference`), true);
    assert.equal(safeUrls(`${base}?${key}=native-click-reference&utm_source=google&utm_medium=cpc`, ''), true);
    assert.equal(safeUrls(`${base}?${key}=native-click-reference&email=private@example.com`, ''), false);
  }
  for (const query of ['?email=private@example.invalid', '?unknown=private', '?utm_campaign=public&unknown=private', '#private']) {
    assert.equal(safeUrls(`${base}${query}`, ''), false);
  }
  assert.equal(safeUrls(base, 'https://www.google.com/?q=private'), false);
  assert.equal(safeUrls('https://private:password@example.com/', ''), false);
  assert.equal(safeUrls('javascript:alert(1)', ''), false);
});

test('the three authorized IDs respect separate category consent and never configure legacy destinations', () => {
  const config = trackingConfig({ PUBLIC_GA4_MEASUREMENT_ID: 'G-7Z7DRY8V01', PUBLIC_CLARITY_PROJECT_ID: 'yreuixuypu', PUBLIC_GOOGLE_ADS_ID: 'AW-11297998145' });
  assert.deepEqual(config, { ga4Id: 'G-7Z7DRY8V01', clarityId: 'yreuixuypu', adsId: 'AW-11297998145' });
  for (const choices of [deniedChoices, analytics, advertising, both]) {
    const { controller, calls } = harness(config);
    controller.update(choices);
    const destinations = callsOf(calls, 'google', 'config').map(call => call.args[1]);
    assert.deepEqual(destinations, [choices.analytics && config.ga4Id, choices.advertising && config.adsId].filter(Boolean));
    assert.equal(callsOf(calls, 'load').filter(call => call.args[0] === 'clarity').length, 1);
    assert.deepEqual(callsOf(calls, 'clarity', 'consentv2').map(call => call.args[1]), [clarityConsent(choices.analytics)]);
    assert.ok(callsOf(calls, 'google', 'consent').every(call => call.args[2].ad_personalization === 'denied'));
    assert.doesNotMatch(JSON.stringify(calls), /G-G2SV4VB9PJ|GT-/);
    if (!choices.analytics && !choices.advertising) assert.equal(callsOf(calls, 'google').length, 0);
  }
});

test('an auto-tagged landing only creates a generic Clarity tag after analytics consent', () => {
  const landing = new URL('https://tucerrajerolocal.com/?gclid=native-click-reference');
  const { controller, calls } = harness(configured, {
    urlsAllowed: () => safeUrls(landing.href, ''),
    paidLanding: () => isGoogleAdsLanding(landing.search),
  });
  controller.update(deniedChoices);
  assert.deepEqual(callsOf(calls, 'clarity').map(call => call.args), [['consentv2', clarityConsent(false)]]);
  assert.deepEqual(callsOf(calls, 'load').map(call => call.args), [['clarity', configured.clarityId]]);
  controller.update(analytics);
  controller.track('contact_phone_click', contactEvent);
  assert.deepEqual(callsOf(calls, 'clarity', 'set').map(call => call.args), [['set', 'traffic_source', 'google_ads']]);
  assert.ok(callsOf(calls, 'load').some(call => call.args[0] === 'clarity'));
  assert.doesNotMatch(JSON.stringify(calls), /native-click-reference|gclid/);
});

test('shared URL gate blocks every SDK, not just Clarity', () => {
  let allowed = false;
  let paidChecks = 0;
  const { controller, calls } = harness(configured, { urlsAllowed: () => allowed, paidLanding: () => { paidChecks++; return true; } });
  controller.update(analytics);
  assert.deepEqual(calls, []);
  assert.equal(callsOf(calls, 'clarity').length, 0);
  assert.equal(paidChecks, 0);
  allowed = true;
  controller.update(analytics);
  assert.deepEqual(callsOf(calls, 'clarity', 'set').map(call => call.args), [['set', 'traffic_source', 'google_ads']]);
  assert.equal(paidChecks, 1);
  assert.doesNotMatch(JSON.stringify(calls), /gclid|gbraid|wbraid|utm_campaign/);
});

test('Clarity consent is queued before its loader and changes only with analytics permission', () => {
  for (const initial of [deniedChoices, analytics]) {
    const { controller, calls } = harness({ clarityId: configured.clarityId });
    controller.update(initial);
    assert.deepEqual(calls, [
      { type: 'clarity', args: ['consentv2', clarityConsent(initial.analytics)] },
      { type: 'load', args: ['clarity', configured.clarityId] },
    ]);
    controller.update({ ...initial, advertising: true });
    controller.update({ ...initial, advertising: false });
    controller.update(initial);
    assert.equal(calls.length, 2, 'advertising and unchanged synchronization never update Clarity consent');
    const opposite = { analytics: !initial.analytics, advertising: false };
    assert.equal(controller.update(opposite), false);
    assert.equal(controller.update(initial), false);
    assert.deepEqual(callsOf(calls, 'clarity', 'consentv2').map(call => call.args[1]), [
      clarityConsent(initial.analytics), clarityConsent(opposite.analytics), clarityConsent(initial.analytics),
    ]);
    assert.equal(callsOf(calls, 'load').length, 1);
    assert.equal(callsOf(calls, 'google').length, 0);
  }
});

test('Clarity cookieless startup followed by analytics permission preserves a single Google pageview', () => {
  const { controller, calls } = harness();
  controller.update(deniedChoices);
  controller.update(analytics);
  controller.update(deniedChoices);
  controller.update(analytics);
  assert.deepEqual(callsOf(calls, 'load').map(call => call.args), [['clarity', configured.clarityId], ['google', configured.ga4Id]]);
  assert.deepEqual(callsOf(calls, 'google', 'config').map(call => call.args[1]), [configured.ga4Id]);
  assert.equal(callsOf(calls, 'google', 'event').filter(call => call.args[1] === 'page_view').length, 1);
  assert.deepEqual(callsOf(calls, 'clarity', 'consentv2').map(call => call.args[1]), [
    clarityConsent(false), clarityConsent(true), clarityConsent(false), clarityConsent(true),
  ]);
});

test('URL safety loss tears down loaded cookieless Clarity even when both choices stay denied', () => {
  let allowed = true;
  const { controller, calls } = harness(configured, { urlsAllowed: () => allowed });
  controller.update(deniedChoices);
  assert.deepEqual(callsOf(calls, 'load').map(call => call.args), [['clarity', configured.clarityId]]);
  allowed = false;
  assert.equal(controller.update(deniedChoices), true);
  assert.equal(callsOf(calls, 'google').length, 0);
  assert.equal(callsOf(calls, 'clarity', 'event').length, 0);
  const count = calls.length;
  allowed = true;
  assert.equal(controller.update(analytics), true, 'unsafe loaded SDK remains stopped until navigation');
  controller.track('contact_phone_click', contactEvent);
  assert.equal(calls.length, count);
});

test('initially unsafe denied context loads Clarity only after URL eligibility is restored', () => {
  let allowed = false;
  const { controller, calls } = harness(configured, { urlsAllowed: () => allowed });
  assert.equal(controller.update(deniedChoices), false);
  assert.deepEqual(calls, []);
  allowed = true;
  assert.equal(controller.update(deniedChoices), false);
  assert.deepEqual(calls, [
    { type: 'clarity', args: ['consentv2', clarityConsent(false)] },
    { type: 'load', args: ['clarity', configured.clarityId] },
  ]);
});

test('a failed Clarity denial is retried on the next unchanged update and acknowledged only after success', () => {
  const calls = [];
  let sdkPermission = 'denied';
  let denialAttempts = 0;
  const controller = createProviderController(configured, {
    google: (...args) => { calls.push({ type: 'google', args }); },
    load: (...args) => { calls.push({ type: 'load', args }); },
    disableGa4: (...args) => { calls.push({ type: 'disableGa4', args }); },
    clarity: (...args) => {
      calls.push({ type: 'clarity', args });
      if (args[0] === 'consentv2') {
        if (args[1].analytics_Storage === 'denied' && ++denialAttempts === 1) return false;
        sdkPermission = args[1].analytics_Storage;
      }
      return true;
    },
  }, { pagePath: '/', pageUrl: 'https://tucerrajerolocal.com/', urlsAllowed: () => true, paidLanding: () => false });
  controller.update(analytics);
  assert.equal(sdkPermission, 'granted');
  assert.equal(controller.update(deniedChoices), false);
  assert.equal(sdkPermission, 'granted');
  const googleAfterWithdrawal = callsOf(calls, 'google');
  const disabledAfterWithdrawal = callsOf(calls, 'disableGa4');
  const count = calls.length;
  controller.track('contact_phone_click', contactEvent);
  assert.equal(calls.length, count, 'own events are gated immediately even while the denial awaits retry');
  assert.equal(controller.update(deniedChoices), false);
  assert.equal(sdkPermission, 'denied');
  assert.equal(denialAttempts, 2);
  assert.deepEqual(callsOf(calls, 'google'), googleAfterWithdrawal);
  assert.deepEqual(callsOf(calls, 'disableGa4'), disabledAfterWithdrawal);
  assert.equal(controller.update(deniedChoices), false);
  assert.equal(denialAttempts, 2);
  assert.deepEqual(callsOf(calls, 'load').map(call => call.args), [['google', configured.ga4Id], ['clarity', configured.clarityId]]);
});
