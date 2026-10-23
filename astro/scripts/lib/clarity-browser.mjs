import assert from 'node:assert/strict';

// A local contract fixture, NOT Microsoft's SDK or evidence of its server behavior.
// Contract references: Microsoft Learn /clarity/setup-and-installation/{
// cmp-integration-guide,clarity-consent-api-v2,consent-mode}.
// No provider bytes are downloaded. Every simulated /collect request is intercepted.
export const clarityFixtureScript = `(${function clarityContractFixture() {
  const queued = Array.from(window.clarity?.q ?? [], entry => Array.from(entry));
  const audit = window.__clarityFixture = {
    simulated: true, loads: 1, queued, insertionQueues: window.__clarityInsertionQueues, calls: [], collections: [],
    consent: { analytics_Storage: 'denied', ad_Storage: 'denied' },
  };
  const subscribers = [];
  // Match the consent fields observed in the real SDK diagnostic callback.
  // The SDK also reports its own source identifier; this fixture does not assign it.
  const metadata = () => ({
    analytics_Storage: audit.consent.analytics_Storage,
    ad_Storage: audit.consent.ad_Storage,
  });
  const cookies = () => {
    const granted = audit.consent.analytics_Storage === 'granted';
    for (const name of ['_clck', '_clsk']) {
      document.cookie = name + '=' + (granted ? 'local-contract-fixture' : '') +
        '; Path=/; Secure; SameSite=Lax; Max-Age=' + (granted ? '3600' : '0');
    }
    // This exercises the application's ad signal; a bad grant is observable.
    if (audit.consent.ad_Storage === 'granted') {
      document.cookie = 'MUID=local-contract-fixture; Path=/; Secure; SameSite=Lax';
    }
  };
  const collect = async reason => {
    const item = { simulated: true, reason, consent: { ...audit.consent }, cookieNames: document.cookie.split(';').map(value => value.trim().split('=')[0]).filter(Boolean) };
    audit.collections.push(item);
    await fetch('https://www.clarity.ms/collect', { method: 'POST', credentials: 'omit', headers: { 'content-type': 'text/plain' }, body: JSON.stringify(item) });
  };
  let loading = true;
  window.clarity = function (command, ...args) {
    audit.calls.push([command, ...args.map(value => typeof value === 'function' ? '[callback]' : value)]);
    if (command === 'consentv2') {
      const value = args[0];
      for (const key of ['analytics_Storage', 'ad_Storage']) {
        if (value?.[key] !== undefined) {
          if (!['granted', 'denied'].includes(value[key])) throw new Error('Invalid local Clarity consent fixture value');
          audit.consent[key] = value[key];
        }
      }
      if (!loading) {
        cookies();
        for (const callback of subscribers) callback({}, false, metadata());
        void collect('consent-update');
      }
    } else if (command === 'metadata') {
      subscribers.push(args[0]);
      args[0]({}, false, metadata());
    }
  };
  for (const args of queued) window.clarity(...args);
  loading = false;
  cookies();
  audit.pulse = () => collect('simulated-page-interaction');
  void collect('sdk-start');
}.toString()})();`;

export const clarityRequests = providers => providers.filter(({ url }) => new URL(url).hostname === 'www.clarity.ms');
export const googleRequests = providers => providers.filter(({ url }) => new URL(url).hostname === 'www.googletagmanager.com');
export const sdkRequests = providers => providers.filter(({ url }) => /\/tag\/|\/gtag\/js/.test(new URL(url).pathname));

export function assertOnlyClarity(providers, message = 'Only the local Clarity fixture may be requested before Google consent') {
  assert.equal(providers.filter(item => !clarityRequests([item]).length).length, 0, message);
}

export async function clarityState(page) {
  return page.evaluate(() => {
    const fixture = window.__clarityFixture;
    return fixture ? { simulated: fixture.simulated, loads: fixture.loads, queued: fixture.queued, insertionQueues: fixture.insertionQueues, calls: fixture.calls, consent: fixture.consent, collections: fixture.collections } : null;
  });
}

export async function assertClarityState(page, context, analytics) {
  const state = await clarityState(page);
  assert.equal(state?.simulated, true, 'Assertions exercise a local contract fixture, not the Microsoft SDK');
  assert.deepEqual(state.consent, { analytics_Storage: analytics ? 'granted' : 'denied', ad_Storage: 'denied' });
  assert.equal(state.calls.some(([command, value]) => command === 'consentv2' && value.ad_Storage !== 'denied'), false, 'Microsoft advertising is always denied');
  const names = (await context.cookies()).map(cookie => cookie.name);
  assert.equal(names.includes('_clck'), analytics, 'Clarity user cookie follows analytics consent');
  assert.equal(names.includes('_clsk'), analytics, 'Clarity session cookie follows analytics consent');
  assert.equal(names.includes('MUID'), false, 'Microsoft advertising cookie must never appear');
  return state;
}

export async function runClarityBrowserScenarios({ scenario, physicalClick, position, frames, bannerVisible }) {
  const openPreferences = async page => {
    const opener = await page.locator('[data-consent-banner]').isVisible()
      ? page.locator('[data-consent-banner] [data-consent-action="configure"]')
      : page.locator('footer [data-consent-action="configure"]');
    if (!await page.locator('[data-consent-banner]').isVisible()) await position(page, opener);
    await physicalClick(page, opener);
  };
  const saveAnalytics = async (page, enabled) => {
    await openPreferences(page);
    await page.locator('#consent-analytics').setChecked(enabled);
    const save = page.locator('[data-consent-action="save"]');
    await save.scrollIntoViewIfNeeded();
    await physicalClick(page, save);
  };
  const pulse = async page => {
    await page.evaluate(() => window.__clarityFixture.pulse());
    await frames(page);
  };
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    await scenario('clarity-denied-collect-mock', width, height, async ({ page, context, providers }) => {
      const state = await assertClarityState(page, context, false);
      assert.deepEqual(state.queued[0], ['consentv2', { analytics_Storage: 'denied', ad_Storage: 'denied' }], 'Both denied states are queued before the SDK executes');
      assert.deepEqual(state.insertionQueues[0]?.[0], state.queued[0], 'Consent is queued before the tag is inserted, not just before its response executes');
      await pulse(page);
      const collections = clarityRequests(providers).filter(({ method }) => method === 'POST');
      assert(collections.length >= 2, 'Mock collection runs before any banner choice');
      assert(collections.every(({ body }) => body.simulated && !body.cookieNames.some(name => /^_cl[cs]k$|^MUID$/.test(name))));
      assertOnlyClarity(providers);
      const metadata = await page.evaluate(() => new Promise(resolve => window.clarity('metadata', (_data, _upgrade, consent) => resolve(consent), false, true, true)));
      assert.deepEqual(metadata, { analytics_Storage: 'denied', ad_Storage: 'denied' }, 'Diagnostic callback receives the observed SDK consent fields as its third argument');
      assert.equal(await page.evaluate(() => window.auditLayoutShift), 0);
    });
    await scenario('clarity-reject-mock', width, height, async ({ page, context, providers }) => {
      await physicalClick(page, page.locator('[data-consent-banner] [data-consent-action="reject"]'));
      await bannerVisible(page, false);
      await pulse(page);
      await assertClarityState(page, context, false);
      assert.equal(sdkRequests(providers).length, 1, 'Rejecting does not reload Clarity or load Google');
      assertOnlyClarity(providers);
    });
    await scenario('clarity-analytics-withdrawal-mock', width, height, async ({ page, context, providers }) => {
      await saveAnalytics(page, true);
      await assertClarityState(page, context, true);
      assert.equal(googleRequests(providers).length, 1, 'GA4 starts only after analytics consent');
      assert.equal(await page.evaluate(() => (window.dataLayer ?? []).some(entry => entry[0] === 'config' && entry[1] === 'AW-11297998145')), false);
      await page.evaluate(() => { window.__clarityDocumentToken = 'same-document'; });
      const scripts = sdkRequests(providers).length;
      await saveAnalytics(page, false);
      assert.equal(await page.evaluate(() => window.__clarityDocumentToken), 'same-document', 'Analytic withdrawal must preserve the document');
      await assertClarityState(page, context, false);
      assert.equal(await page.evaluate(() => window['ga-disable-G-7Z7DRY8V01']), true);
      await pulse(page);
      const last = clarityRequests(providers).filter(({ method }) => method === 'POST').at(-1).body;
      assert.equal(last.consent.analytics_Storage, 'denied', 'Mock cookieless collection continues after withdrawal');
      assert(!last.cookieNames.includes('_clck') && !last.cookieNames.includes('_clsk'));
      assert.equal(sdkRequests(providers).length, scripts, 'Withdrawal does not insert another provider script');
    });
    for (const analytics of [false, true]) {
      await scenario(`clarity-stored-${analytics ? 'granted' : 'denied'}-mock`, width, height, async ({ page, context, providers }) => {
        await bannerVisible(page, false);
        const state = await assertClarityState(page, context, analytics);
        assert.deepEqual(state.queued[0], ['consentv2', { analytics_Storage: analytics ? 'granted' : 'denied', ad_Storage: 'denied' }], 'Stored preference is queued directly before loading');
        assert.deepEqual(state.insertionQueues[0]?.[0], state.queued[0]);
        assert.equal(googleRequests(providers).length, analytics ? 1 : 0);
        await page.reload({ waitUntil: 'load' });
        await page.waitForFunction(() => Boolean(window.__clarityFixture));
        await assertClarityState(page, context, analytics);
      }, false, { storedConsent: { analytics, advertising: false } });
    }
    await scenario('clarity-blocked-mock', width, height, async ({ page, providers, consoleErrors }) => {
      assert.equal(await clarityState(page), null);
      assert.equal(consoleErrors.length, 1, 'Blocked SDK causes one expected browser network console error');
      assert.match(consoleErrors[0].text, /ERR_BLOCKED_BY_CLIENT|ERR_FAILED/);
      await saveAnalytics(page, true);
      assert.equal(googleRequests(providers).length, 1, 'Blocked Clarity does not stop Google consent handling');
      await saveAnalytics(page, false);
      await bannerVisible(page, false);
      assert.equal(clarityRequests(providers).length, 1, 'Clarity is not retried or inserted twice');
    }, false, { blockClarity: true });
    await scenario('clarity-form-withdrawal-mock', width, height, async ({ page, context, providers }) => {
      const draft = page.locator('#contact-form textarea').first();
      await draft.fill('Borrador local de prueba sin datos personales.');
      await physicalClick(page, page.locator('[data-consent-banner] [data-consent-action="accept"]'));
      await assertClarityState(page, context, true);
      assert.equal(googleRequests(providers).length, 1, 'Form permits consented GA4');
      assert.equal(await page.evaluate(() => (window.dataLayer ?? []).some(entry => entry[0] === 'config' && entry[1] === 'AW-11297998145')), false, 'Form never configures Ads');
      await page.evaluate(() => { window.__clarityDocumentToken = 'draft-document'; });
      const scripts = sdkRequests(providers).length;
      await saveAnalytics(page, false);
      assert.equal(await page.evaluate(() => window.__clarityDocumentToken), 'draft-document');
      assert.equal(await draft.inputValue(), 'Borrador local de prueba sin datos personales.');
      await assertClarityState(page, context, false);
      assert.equal(sdkRequests(providers).length, scripts);
      assertOnlyClarity(providers.filter(item => !googleRequests([item]).length), 'No form submission occurs');
    }, false, { initialPath: '/presupuesto/contacto' });
    await scenario('clarity-double-initializer-mock', width, height, async ({ page, context, providers }) => {
      const source = await page.locator('script[type="module"][src*="BaseLayout"]').getAttribute('src');
      assert(source, 'Locate the emitted layout entry containing the initializer');
      const before = await clarityState(page);
      await page.evaluate(async source => { await import(source + '?local-fixture-second-evaluation=1'); }, source);
      await frames(page);
      assert.deepEqual((await clarityState(page)).calls, before.calls, 'Guard prevents a second consent initialization');
      assert.equal(sdkRequests(providers).length, 1);
      await saveAnalytics(page, true);
      const after = await assertClarityState(page, context, true);
      assert.equal(after.calls.filter(([command, value]) => command === 'consentv2' && value.analytics_Storage === 'granted').length, 1, 'One physical save has one consent listener');
    });
    await scenario('clarity-unsafe-url-mock', width, height, async ({ page, providers }) => {
      assert.equal(await clarityState(page), null);
      assert.equal(providers.length, 0, 'Unsafe landing suppresses all provider contexts, even with stored consent');
    }, false, { initialPath: '/?private_note=local-fixture', storedConsent: { analytics: true, advertising: true }, allowClarity: false });
    await scenario('clarity-unsafe-url-reload-mock', width, height, async ({ page, providers }) => {
      await page.evaluate(() => { window.__clarityDocumentToken = 'unsafe-change'; });
      const navigation = page.waitForEvent('load');
      await page.evaluate(() => { history.replaceState({}, '', '?private_note=local-fixture'); window.dispatchEvent(new PopStateEvent('popstate')); });
      await navigation;
      assert.equal(await page.evaluate(() => window.__clarityDocumentToken), undefined, 'Unsafe URL shuts down an already loaded context by navigation');
      assert.equal(await clarityState(page), null);
      assert.equal(sdkRequests(providers).length, 1, 'Unsafe destination does not reload Clarity');
    });
  }
}
