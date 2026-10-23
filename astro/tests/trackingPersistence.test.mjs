import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONSENT_COOKIE, createConsent, deniedChoices } from '../src/lib/tracking/consent.ts';
import { CONSENT_BLOCK_KEY, createConsentPersistence } from '../src/lib/tracking/persistence.ts';
import { createProviderController } from '../src/lib/tracking/providers.ts';

const now = Date.UTC(2026, 9, 2, 12);
const both = { analytics: true, advertising: true };
const encoded = record => `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(record))}`;

function browserState({ cookie = '', writable = true, sessionAvailable = true, historyAvailable = true } = {}) {
  const session = new Map();
  const state = { cookie, writable, sessionAvailable, historyAvailable, history: { page: 'existing-state' }, writes: [] };
  const unavailable = () => { throw new Error('Storage unavailable'); };
  const port = {
    readCookies: () => state.cookie,
    writeCookie: value => {
      state.writes.push(['cookie', value]);
      if (state.writable) state.cookie = value.includes('Max-Age=0;') ? '' : value.split(';')[0];
    },
    readSession: () => state.sessionAvailable ? session.get(CONSENT_BLOCK_KEY) ?? null : unavailable(),
    writeSession: () => { if (!state.sessionAvailable) unavailable(); session.set(CONSENT_BLOCK_KEY, '1'); },
    removeSession: () => { if (!state.sessionAvailable) unavailable(); session.delete(CONSENT_BLOCK_KEY); },
    readHistory: () => state.history,
    writeHistory: value => { if (!state.historyAvailable) unavailable(); state.history = value; },
  };
  return { state, session, port, load: () => createConsentPersistence(port, true, () => now) };
}

test('normal consent uses only its cookie and creates no failure marker', () => {
  const browser = browserState();
  const storage = browser.load();
  assert.equal(storage.read(), null);
  const accepted = createConsent(both, now);
  assert.equal(storage.save(accepted), true);
  assert.deepEqual(storage.read(), accepted);
  assert.equal(browser.session.size, 0);
  assert.deepEqual(browser.state.history, { page: 'existing-state' });
});

test('an undeletable old grant stays blocked after rejection, reload and same-tab navigation', () => {
  const old = createConsent(both, now - 10_000);
  const browser = browserState({ cookie: encoded(old), writable: false });
  const before = browser.load();
  assert.deepEqual(before.read(), old);
  assert.equal(before.save(createConsent(deniedChoices, now)), false);
  assert.equal(browser.state.cookie, encoded(old)); // Getter still exposes the stale grant.
  assert.equal(before.read(), null);
  assert.deepEqual([...browser.session], [[CONSENT_BLOCK_KEY, '1']]);
  assert.equal(browser.load().read(), null); // Fresh module instance after reload.
  browser.state.history = { page: 'another-local-page' };
  assert.equal(browser.load().read(), null); // Same sessionStorage, new document/history entry.

  const requests = [];
  const controller = createProviderController({ ga4Id: 'configured-analytics', clarityId: 'configured-clarity', adsId: 'configured-ads' }, {
    google: (...args) => requests.push(args), clarity: (...args) => requests.push(args),
    load: (...args) => requests.push(args), disableGa4: (...args) => requests.push(args),
  }, { pageUrl: 'https://tucerrajerolocal.com/', pagePath: '/', urlsAllowed: () => true, paidLanding: () => false });
  controller.update(browser.load().read() ?? deniedChoices);
  assert.deepEqual(requests, [
    ['consentv2', { analytics_Storage: 'denied', ad_Storage: 'denied' }],
    ['clarity', 'configured-clarity'],
  ]);
});

test('history.state protects reload if sessionStorage is unavailable and preserves other state', () => {
  const old = createConsent(both, now - 10_000);
  const browser = browserState({ cookie: encoded(old), writable: false, sessionAvailable: false });
  assert.equal(browser.load().save(createConsent(deniedChoices, now)), false);
  assert.deepEqual(browser.state.history, { page: 'existing-state', [CONSENT_BLOCK_KEY]: true });
  assert.equal(browser.load().read(), null);
  assert.equal(browser.state.cookie, encoded(old));
});

test('only an explicitly saved, verified choice clears a previous failure marker', () => {
  const old = createConsent(both, now - 10_000);
  const browser = browserState({ cookie: encoded(old), writable: false });
  const storage = browser.load();
  assert.equal(storage.save(createConsent(deniedChoices, now)), false);
  browser.state.writable = true;
  assert.equal(storage.read(), null);
  assert.equal(browser.load().read(), null); // Merely revisiting cannot clear the flag.
  const analyticsOnly = createConsent({ analytics: true, advertising: false }, now);
  assert.equal(storage.save(analyticsOnly), true);
  assert.equal(browser.session.size, 0);
  assert.deepEqual(storage.read(), analyticsOnly);
  assert.deepEqual(browser.load().read(), analyticsOnly);
});

test('successful saving also clears a history fallback without changing its other fields', () => {
  const browser = browserState({ cookie: encoded(createConsent(both, now - 10_000)), writable: false, sessionAvailable: false });
  assert.equal(browser.load().save(createConsent(deniedChoices, now)), false);
  browser.state.writable = true;
  const storage = browser.load();
  assert.equal(storage.read(), null);
  assert.equal(storage.save(createConsent(deniedChoices, now)), true);
  assert.deepEqual(browser.state.history, { page: 'existing-state' });
  assert.deepEqual(browser.load().read(), createConsent(deniedChoices, now));
});

test('if both fallback stores fail, the current document still refuses the stale grant', () => {
  const browser = browserState({ cookie: encoded(createConsent(both, now - 10_000)), writable: false, sessionAvailable: false, historyAvailable: false });
  const storage = browser.load();
  assert.equal(storage.save(createConsent(deniedChoices, now)), false);
  assert.equal(storage.read(), null);
  assert.equal(storage.read(), null);
  assert.equal(browser.session.size, 0);
});
