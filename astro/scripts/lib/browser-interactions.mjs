/** Real Chrome events against the isolated production Apache artifact. No external traffic or submissions. */
import assert from 'node:assert/strict';
import { access, readFile, writeFile } from 'node:fs/promises';
import https from 'node:https';
import path from 'node:path';
import { chromium } from 'playwright';
import { CONSENT_MAX_AGE, createConsent } from '../../src/lib/tracking/consent.ts';
import { assertClarityState, assertOnlyClarity, clarityFixtureScript, clarityState, googleRequests, runClarityBrowserScenarios, sdkRequests } from './clarity-browser.mjs';

const origin = 'https://tucerrajerolocal.com';
const viewports = [[1440, 900], [1920, 1080], [1024, 768], [768, 1024], [390, 844], [320, 568]];
const frames = page => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));

export async function runBrowserInteractions({ tlsPort, cert, evidence }) {
  const ca = await readFile(cert);
  let executablePath = process.env.BROWSER_BIN;
  if (!executablePath && process.platform === 'darwin') {
    const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
    try { await access(chrome); executablePath = chrome; } catch { /* Use installed Playwright Chromium otherwise. */ }
  }
  const browser = await chromium.launch({ executablePath, headless: true });
  const rows = [];
  const failures = [];
  const screenshots = [];

  async function scenario(name, width, height, run, touch = false, options = {}) {
    const context = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', hasTouch: touch });
    const providers = [];
    const clicks = [];
    const errors = [];
    const consoleErrors = [];
    let page;
    try {
      await context.route('**/*', async route => {
        const url = new URL(route.request().url());
        // Production hostname stays in the browser for Secure cookies. Every byte comes from loopback.
        if (url.hostname !== 'tucerrajerolocal.com' || route.request().method() !== 'GET') {
          const request = { url: url.href, method: route.request().method() };
          providers.push(request);
          if (url.hostname === 'www.clarity.ms' && url.pathname.startsWith('/tag/')) {
            if (options.blockClarity) return route.abort('blockedbyclient');
            return route.fulfill({ status: 200, contentType: 'application/javascript', body: clarityFixtureScript });
          }
          if (url.hostname === 'www.clarity.ms' && url.pathname === '/collect') {
            request.body = JSON.parse(route.request().postData());
            return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': origin }, body: '' });
          }
          if (url.hostname === 'www.googletagmanager.com') {
            return route.fulfill({ status: 200, contentType: 'application/javascript', body: '/* Test transport: SDK intentionally not executed. */' });
          }
          return route.abort();
        }
        const response = await new Promise((resolve, reject) => {
          const request = https.request({ host: '127.0.0.1', port: tlsPort, servername: 'tucerrajerolocal.com', ca, path: url.pathname + url.search, headers: { host: 'tucerrajerolocal.com' } }, res => {
            const chunks = [];
            res.on('data', chunk => chunks.push(chunk));
            res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
          });
          request.on('error', reject);
          request.end();
        });
        await route.fulfill(response);
      });
      await context.exposeBinding('recordContactClick', (_source, event) => clicks.push(event));
      await context.addInitScript(() => {
        // Observe the queue synchronously at insertion, before an async tag can run.
        // This catches code that appends the script before setting default consent.
        window.__clarityInsertionQueues = [];
        const originalAppend = Element.prototype.append;
        Element.prototype.append = function (...nodes) {
          for (const node of nodes) {
            if (node instanceof HTMLScriptElement && node.dataset.tclProvider === 'clarity') {
              window.__clarityInsertionQueues.push(Array.from(window.clarity?.q ?? [], entry => Array.from(entry)));
            }
          }
          return Reflect.apply(originalAppend, this, nodes);
        };
        window.auditLayoutShift = 0;
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.auditLayoutShift += entry.value;
        }).observe({ type: 'layout-shift', buffered: true });
        // Window bubble runs after the application's document tracking listeners.
        // Observe cancellation first, then suppress only the real external handler for test safety.
        window.addEventListener('click', event => {
          const link = event.target.closest?.('a');
          if (link && /^(tel:|mailto:|https:\/\/wa.me\/)/.test(link.href)) {
            window.lastContactRecorded = window.recordContactClick({ href: link.href, canceledByApplication: event.defaultPrevented });
            event.preventDefault();
          }
        });
      });
      page = await context.newPage();
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') consoleErrors.push({ text: message.text(), url: message.location().url }); });
      assert.equal((await context.cookies()).length, 0, 'Every scenario starts without cookies');
      if (options.storedConsent) {
        await context.addCookies([{ name: 'tcl_consent', value: encodeURIComponent(JSON.stringify(createConsent(options.storedConsent))), url: origin, secure: true, sameSite: 'Lax', expires: Date.now() / 1000 + CONSENT_MAX_AGE }]);
      }
      await page.goto(origin + (options.initialPath ?? ''), { waitUntil: 'load' });
      await page.waitForFunction(() => window.__tclConsentReady === true);
      await frames(page);
      assert.deepEqual(await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage) })), { local: [], session: [] }, 'No residual storage state');
      if (!options.storedConsent) assert.equal(await page.evaluate(() => document.cookie), '', 'No cookie before a choice');
      if (options.allowClarity !== false && !options.blockClarity) {
        await page.waitForFunction(() => Boolean(window.__clarityFixture));
        await assertClarityState(page, context, options.storedConsent?.analytics ?? false);
      }
      if (!options.storedConsent?.analytics && !options.storedConsent?.advertising) assertOnlyClarity(providers, 'Clarity loads denied; Google and other providers stay blocked');
      await run({ page, context, providers, clicks, touch, consoleErrors });
      assert.deepEqual(errors, [], 'No uncaught browser exceptions');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'No horizontal overflow');
      rows.push({ name, width, height, touch, result: 'PASS', ...(name.startsWith('clarity-') ? { clarityFixture: await clarityState(page), providerRequests: providers, consoleErrors } : {}) });
    } catch (error) {
      const screenshot = `${name}-${width}-failure.png`.replaceAll(/[^a-zA-Z0-9.-]/g, '-');
      await page?.screenshot({ path: path.join(evidence, screenshot) }).catch(() => {});
      rows.push({ name, width, height, touch, result: 'FAIL', error: error.message, stack: error.stack, screenshot });
      failures.push(`${name} ${width}: ${error.message}`);
    } finally {
      await context.close();
      await writeFile(path.join(evidence, 'browser-matrix.json'), JSON.stringify(rows, null, 2));
    }
  }

  async function physicalClick(page, locator, touch = false, settle = true) {
    const box = await locator.boundingBox();
    assert(box?.width > 0 && box.height > 0, 'Target has a hitbox');
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    assert(await locator.evaluate((node, point) => node.contains(document.elementFromPoint(point.x, point.y)), { x, y }), 'Target is not covered before pointerdown');
    // No locator.click/scrollIntoViewIfNeeded: auto-scroll would mask RC1's first-click bug.
    if (touch) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y, { delay: 120 }); // Human press held across animation frames.
    if (settle) await frames(page);
  }
  async function position(page, locator) {
    // For below-fold controls only, explicitly position BEFORE the first interaction.
    await locator.evaluate(node => {
      const banner = document.querySelector('[data-consent-banner]');
      const limit = banner && getComputedStyle(banner).display !== 'none' ? banner.getBoundingClientRect().top : innerHeight;
      window.scrollBy({ top: node.getBoundingClientRect().top - Math.max(16, limit / 3), behavior: 'instant' });
    });
    await frames(page);
  }
  async function bannerVisible(page, expected) {
    assert.equal(await page.locator('[data-consent-banner]').isVisible(), expected);
  }
  async function bannerReservation(page) {
    // Let ResizeObserver deliver the browser's completed border-box measurement.
    await page.waitForFunction(() => {
      const banner = document.querySelector('[data-consent-banner]');
      const height = banner.getBoundingClientRect().height;
      const expected = height > 0 ? `${Math.round(height) + 32}px` : '';
      return document.getElementById('consent-manager').style.minHeight === expected;
    });
  }
  async function saveScreenshot(page, name) {
    await page.screenshot({ path: path.join(evidence, name) });
    screenshots.push(name);
  }
  async function verifyContact(page, locator, clicks, protocol, touch) {
    const count = clicks.length;
    await physicalClick(page, locator, touch);
    await page.evaluate(() => window.lastContactRecorded);
    assert.equal(clicks.length, count + 1, 'First physical click must reach the link');
    assert.equal(clicks.at(-1).canceledByApplication, false, 'Application/tracking must not cancel contact links');
    assert(clicks.at(-1).href.startsWith(protocol), `Expected ${protocol}`);
  }

  try {
    for (const [width, height] of viewports) {
      for (const hidden of [false, true]) {
        const mode = hidden ? 'css-hidden' : 'visible';
        for (const label of ['Servicios', 'Madrid', 'Municipios']) {
          await scenario(`${mode}-${label}`, width, height, async ({ page, providers }) => {
            if (hidden) await page.addStyleTag({ content: '.consent-banner { display:none!important }' });
            await frames(page);
            const summary = page.locator('.navigation-group > summary').filter({ hasText: label });
            const group = summary.locator('..');
            await physicalClick(page, summary);
            assert.equal(await group.evaluate(node => node.open), true, 'First click opens details');
            const session = await page.context().newCDPSession(page);
            const tree = await session.send('Accessibility.getFullAXTree');
            await session.detach();
            const disclosure = tree.nodes.find(node => /^DisclosureTriangle/.test(node.role?.value ?? '') && node.name?.value === label);
            assert.equal(disclosure?.properties?.find(property => property.name === 'expanded')?.value.value, true, 'Native accessibility tree must expose expanded');
            await frames(page);
            const menu = group.locator('.navigation-dropdown');
            const first = menu.locator('a').first();
            const geometry = await first.evaluate(link => {
              const menu = link.closest('.navigation-dropdown');
              const a = link.getBoundingClientRect();
              const m = menu.getBoundingClientRect();
              const banner = document.querySelector('[data-consent-banner]');
              const limit = getComputedStyle(banner).display === 'none' ? innerHeight : banner.getBoundingClientRect().top;
              return { menu: m.height, link: a.height, top: a.top, bottom: a.bottom, visibleBottom: Math.min(m.bottom, limit) };
            });
            assert(geometry.menu >= geometry.link + 20, `Useful dropdown height, not a white strip: ${JSON.stringify(geometry)}`);
            assert(geometry.top >= 0 && geometry.bottom <= geometry.visibleBottom + 1, `First link fully visible: ${JSON.stringify(geometry)}`);
            if (label === 'Servicios') await saveScreenshot(page, `${mode}-menu-${width}.png`);
            const href = await first.getAttribute('href');
            await Promise.all([
              page.waitForURL(origin + href, { waitUntil: 'load' }),
              physicalClick(page, first, false, false),
            ]);
            assertOnlyClarity(providers);
          });
        }
        for (const contact of ['phone', 'whatsapp']) {
          await scenario(`${mode}-${contact}`, width, height, async ({ page, clicks }) => {
            if (hidden) await page.addStyleTag({ content: '.consent-banner { display:none!important }' });
            await frames(page);
            const selector = `${width < 640 ? '.hero' : '.header-main'} .${contact === 'phone' ? 'call' : 'whatsapp'}-button`;
            const link = page.locator(selector);
            if (width < 640) await position(page, link);
            await verifyContact(page, link, clicks, contact === 'phone' ? 'tel:+34611754389' : 'https://wa.me/34611754389', false);
          });
        }
      }
      await scenario('clean-reload-navigation', width, height, async ({ page, providers }) => {
        await bannerVisible(page, true);
        await bannerReservation(page);
        await saveScreenshot(page, `fresh-${width}.png`);
        // Ignoring the banner must still leave the footer usable after a resize.
        await page.setViewportSize(width > 390 ? { width: 320, height: 568 } : { width: 1440, height: 900 });
        await bannerReservation(page);
        await page.setViewportSize({ width, height });
        await bannerReservation(page);
        await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
        await frames(page);
        const configure = page.locator('footer [data-consent-action="configure"]');
        assert.equal(await configure.evaluate(node => {
          const rect = node.getBoundingClientRect();
          const banner = document.querySelector('[data-consent-banner]').getBoundingClientRect();
          return rect.top >= 0 && rect.bottom <= banner.top;
        }), true, 'The ignored fixed banner must not cover the footer cookie control');
        await physicalClick(page, configure);
        assert.equal(await page.locator('[data-consent-dialog]').evaluate(node => node.open), true);
        await page.keyboard.press('Escape');
        await page.reload({ waitUntil: 'load' });
        await bannerVisible(page, true);
        await bannerReservation(page);
        await page.goto(origin + '/servicios/apertura_de_puerta', { waitUntil: 'load' });
        await bannerVisible(page, true);
        await bannerReservation(page);
        assertOnlyClarity(providers);
      });
      for (const choice of ['reject', 'accept', 'configure']) {
        await scenario(`consent-${choice}`, width, height, async ({ page, context, providers, clicks }) => {
          const opener = page.locator(`[data-consent-banner] [data-consent-action="${choice}"]`);
          await physicalClick(page, opener);
          if (choice === 'configure') {
            const dialog = page.locator('[data-consent-dialog]');
            assert.equal(await dialog.evaluate(node => node.open), true);
            assert.equal(await page.evaluate(() => document.activeElement.closest('dialog') !== null), true);
            await saveScreenshot(page, `preferences-${width}.png`);
            await page.keyboard.press('Escape');
            assert.equal(await dialog.evaluate(node => node.open), false);
            assert.equal(await opener.evaluate(node => node === document.activeElement), true, 'Return focus to opener');
            await physicalClick(page, opener);
            const analytics = page.locator('#consent-analytics');
            await analytics.check();
            const save = page.locator('[data-consent-action="save"]');
            await save.scrollIntoViewIfNeeded();
            await physicalClick(page, save);
          }
          await bannerVisible(page, false);
          await bannerReservation(page);
          const cookie = (await context.cookies()).find(cookie => cookie.name === 'tcl_consent');
          assert(cookie?.secure && cookie.expires > Date.now() / 1000, 'Persistent Secure consent cookie');
          const record = JSON.parse(decodeURIComponent(cookie.value));
          assert.equal(record.analytics, choice !== 'reject');
          assert.equal(record.advertising, choice === 'accept');
          const sdkURLs = sdkRequests(providers).map(request => request.url);
          assert.equal(sdkURLs.some(url => url.includes('G-7Z7DRY8V01')), choice !== 'reject');
          assert.equal(sdkURLs.some(url => url.includes('yreuixuypu')), true, 'Clarity already loaded before this choice');
          await assertClarityState(page, context, choice !== 'reject');
          const configurations = await page.evaluate(() => (window.dataLayer ?? []).map(entry => Array.from(entry)).filter(entry => entry[0] === 'config').map(entry => entry[1]));
          assert.equal(configurations.includes('AW-11297998145'), choice === 'accept', 'Ads shares the Google SDK; assert its config, not a second loader');
          assert.equal(new Set(sdkURLs).size, sdkURLs.length, 'SDK loads once per document');
          await page.reload({ waitUntil: 'load' });
          await bannerVisible(page, false);
          const footer = page.locator('footer');
          for (const [href, protocol] of [['tel:', 'tel:+34611754389'], ['https://wa.me/', 'https://wa.me/34611754389']]) {
            const link = footer.locator(`a[href^="${href}"]`).first();
            await position(page, link);
            await verifyContact(page, link, clicks, protocol, false);
          }
          const reopen = footer.locator('[data-consent-action="configure"]');
          await position(page, reopen);
          if (choice === 'reject') await saveScreenshot(page, `footer-${width}.png`);
          await physicalClick(page, reopen);
          assert.equal(await page.locator('[data-consent-dialog]').evaluate(node => node.open), true);
          await page.keyboard.press('Escape');
          await page.goto(origin + '/presupuesto/contacto', { waitUntil: 'load' });
          const email = page.locator('#contact-email-main');
          await position(page, email);
          await verifyContact(page, email, clicks, 'mailto:info@tucerrajerolocal.com', false);
          if (choice === 'reject') await saveScreenshot(page, `contact-${width}.png`);
        });
      }
    }
    for (const [width, height] of [[320, 568], [390, 844], [844, 390]]) for (const hidden of [false, true]) {
      await scenario(`touch-${hidden ? 'css-hidden' : 'visible'}`, width, height, async ({ page, clicks, touch }) => {
        if (hidden) await page.addStyleTag({ content: '.consent-banner { display:none!important }' });
        const summary = page.locator('.navigation-group > summary').first();
        await physicalClick(page, summary, touch);
        assert.equal(await summary.locator('..').evaluate(node => node.open), true);
        await page.keyboard.press('Escape');
        const phone = page.locator('.hero .call-button');
        await position(page, phone);
        await verifyContact(page, phone, clicks, 'tel:', touch);
      }, true);
    }
    for (const [width, height] of [[1440, 900], [320, 568]]) {
      await scenario('pointer-then-keyboard', width, height, async ({ page }) => {
        const summary = page.locator('.navigation-group > summary').first();
        await physicalClick(page, summary);
        await page.keyboard.press('Tab');
        await frames(page);
        const first = summary.locator('..').locator('a').first();
        assert.equal(await first.evaluate(node => node === document.activeElement), true);
        assert.equal(await first.evaluate(node => node.getBoundingClientRect().bottom <= document.querySelector('[data-consent-banner]').getBoundingClientRect().top), true);
      });
    }
    await scenario('advertising-and-withdrawal', 1440, 900, async ({ page, context, providers }) => {
      await physicalClick(page, page.locator('[data-consent-banner] [data-consent-action="configure"]'));
      await page.locator('#consent-advertising').check();
      await physicalClick(page, page.locator('[data-consent-action="save"]'));
      assert.deepEqual(googleRequests(providers).map(item => item.url), ['https://www.googletagmanager.com/gtag/js?id=AW-11297998145']);
      await assertClarityState(page, context, false);
      const reopen = page.locator('footer [data-consent-action="configure"]');
      await position(page, reopen);
      await physicalClick(page, reopen);
      await page.locator('#consent-advertising').uncheck();
      const navigation = page.waitForEvent('load');
      await physicalClick(page, page.locator('[data-consent-action="save"]'), false, false);
      await navigation;
      await bannerVisible(page, false);
      const saved = JSON.parse(decodeURIComponent((await context.cookies()).find(cookie => cookie.name === 'tcl_consent').value));
      assert.equal(saved.advertising, false);
      assert.equal(saved.analytics, false);
      assert.equal(await page.locator('script[data-tcl-provider="google"]').count(), 0, 'Ads withdrawal must not reload Google');
      assert.equal(await page.locator('script[data-tcl-provider="clarity"]').count(), 1, 'Clarity restarts cookieless after the Ads-required reload');
      await assertClarityState(page, context, false);
    });
    for (const [width, height] of [[1440, 900], [390, 844], [320, 568]]) {
      await scenario('keyboard', width, height, async ({ page }) => {
        const summary = page.locator('.navigation-group > summary').filter({ hasText: 'Municipios' });
        // Reach it via native Tab, not script focus. Keep the consent layer visible.
        for (let count = 0; count < 20 && !await summary.evaluate(node => node === document.activeElement); count++) await page.keyboard.press('Tab');
        assert.equal(await summary.evaluate(node => node === document.activeElement), true);
        await page.keyboard.press('Enter');
        await frames(page);
        assert.equal(await summary.locator('..').evaluate(node => node.open), true);
        const links = summary.locator('..').locator('.navigation-dropdown a');
        for (let index = 0; index < await links.count(); index++) {
          await page.keyboard.press('Tab');
          await frames(page);
          assert.equal(await links.nth(index).evaluate(node => node === document.activeElement), true, 'Every municipality reachable');
          assert.equal(await links.nth(index).evaluate(node => {
            const rect = node.getBoundingClientRect();
            return rect.top >= 0 && rect.bottom <= document.querySelector('[data-consent-banner]').getBoundingClientRect().top;
          }), true, 'Focused link not covered by banner');
        }
        await page.keyboard.press('Escape');
        assert.equal(await summary.locator('..').evaluate(node => node.open), false);
        assert.equal(await summary.evaluate(node => node === document.activeElement), true);
      });
    }
    for (const height of [900, 568]) for (const choice of ['visible', 'reject', 'accept']) {
      await scenario(`article-toc-${choice}-${height}`, 1440, height, async ({ page }) => {
        await page.goto(origin + '/blog/amaestramiento-de-llaves', { waitUntil: 'load' });
        await bannerReservation(page);
        if (choice !== 'visible') {
          await physicalClick(page, page.locator(`[data-consent-banner] [data-consent-action="${choice}"]`));
          await bannerVisible(page, false);
          await bannerReservation(page);
        }
        const toc = page.locator('.article-toc');
        const dimensions = await toc.evaluate(node => ({
          cap: parseFloat(getComputedStyle(node).maxHeight),
          allowance: parseFloat(document.documentElement.style.getPropertyValue('--consent-banner-space')) || 0,
          rem: parseFloat(getComputedStyle(document.documentElement).fontSize),
        }));
        assert.equal(dimensions.cap, height - 3 * dimensions.rem - dimensions.allowance, 'Only the observed banner space reduces the existing TOC viewport cap');
        const summary = toc.locator('summary');
        // Set the starting point, then exercise every link using native forward/reverse Tab.
        await summary.focus();
        await frames(page);
        const links = toc.locator('a');
        assert(await links.count() > 8, 'A real long article exercises internal TOC scrolling');
        const checkFocus = async index => {
          const geometry = await links.nth(index).evaluate(node => {
            const rect = node.getBoundingClientRect();
            const port = node.closest('.article-toc').getBoundingClientRect();
            const banner = document.querySelector('[data-consent-banner]');
            const bottom = banner.hidden ? innerHeight : banner.getBoundingClientRect().top;
            return {
              focused: node === document.activeElement,
              top: rect.top, bottom: rect.bottom, visibleTop: Math.max(0, port.top), visibleBottom: Math.min(bottom, port.bottom),
              uncovered: node.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)),
            };
          });
          assert(geometry.focused && geometry.uncovered && geometry.top >= geometry.visibleTop - 1 && geometry.bottom <= geometry.visibleBottom + 1,
            `Focused TOC link ${index} must stay inside its scrollport and above the banner: ${JSON.stringify(geometry)}`);
        };
        for (let index = 0; index < await links.count(); index++) {
          await page.keyboard.press('Tab');
          await frames(page);
          await checkFocus(index);
        }
        await saveScreenshot(page, `toc-${choice}-${height}.png`);
        for (let index = await links.count() - 2; index >= 0; index--) {
          await page.keyboard.press('Shift+Tab');
          await frames(page);
          await checkFocus(index);
        }
        assert.equal(dimensions.allowance > 0, choice === 'visible', 'Banner dismissal restores the original available TOC height');
        assert.equal(await page.evaluate(() => window.auditLayoutShift), 0, 'The TOC allowance must not create initial layout shifts');
      });
    }
    for (const [width, height] of [[1440, 900], [390, 844], [320, 568]]) for (const blocked of [false, true]) {
      await scenario(`contact-bundle-${blocked ? 'blocked' : 'available'}`, width, height, async ({ page, providers, clicks }) => {
        let blockedBundles = 0;
        if (blocked) await page.route('**/_astro/ContactForm.*.js', async route => { blockedBundles++; await route.abort(); });
        await page.goto(origin + '/presupuesto/contacto', { waitUntil: 'load' });
        await frames(page);
        const form = page.locator('#contact-form');
        const fallback = page.locator('#contact-unavailable');
        assert.equal(await fallback.isVisible(), blocked, 'The fallback remains only if enhancement could not complete');
        assert.equal(await form.locator('fieldset').evaluate(node => node.disabled), blocked);
        assert.equal(await page.locator('#contact-submit').isDisabled(), blocked);
        assert.equal(await form.getAttribute('data-contact-enhanced'), blocked ? null : 'true');
        assert.equal(blockedBundles, blocked ? 1 : 0, 'Block only the ContactForm bundle, leaving consent and navigation functional');
        await bannerVisible(page, true);
        if (blocked) {
          assert.match(await fallback.textContent(), /Si el formulario no se activa/);
          for (const [href, protocol] of [['tel:', 'tel:+34611754389'], ['https://wa.me/', 'https://wa.me/34611754389'], ['mailto:', 'mailto:info@tucerrajerolocal.com']]) {
            const link = fallback.locator(`a[href^="${href}"]`);
            await position(page, link);
            await verifyContact(page, link, clicks, protocol, false);
          }
          await saveScreenshot(page, `contact-fallback-${width}.png`);
        } else {
          assert.equal(await page.evaluate(() => window.auditLayoutShift), 0, 'Successful enhancement hides the fallback without visible layout shifts');
          const submit = page.locator('#contact-submit');
          await position(page, submit);
          await physicalClick(page, submit);
          assert.equal(await page.locator('#contact-errors').isVisible(), true, 'Existing client validation remains active');
          assert.equal(await page.locator('#contact-errors').evaluate(node => node === document.activeElement), true);
        }
        assertOnlyClarity(providers, 'Only cookieless Clarity runs; no Google or form request in fallback or invalid-submit flow');
      });
    }
    assert.equal(rows.length, 108, 'Preserve the existing navigation/contact/consent browser matrix');
    await runClarityBrowserScenarios({ scenario, physicalClick, position, frames, bannerVisible });
    const exercisedViewports = [...new Map(rows.map(({ width, height }) => [`${width}x${height}`, [width, height]])).values()];
    const result = { result: failures.length ? 'FAIL' : 'PASS', browser: browser.version(), cases: rows.length, passed: rows.length - failures.length, failures, viewports: exercisedViewports, screenshots, externalNetwork: 'All intercepted. Clarity uses a local contract fixture (not the Microsoft SDK); Google SDK responses are empty. Mock /collect payloads are local evidence only. Contact handlers prevented only after observation; no form submission.', clarityEvidence: 'Local API-contract simulation only; does not verify Microsoft project settings, remote SDK execution, or ingestion.' };
    await writeFile(path.join(evidence, 'browser-summary.json'), JSON.stringify(result, null, 2));
    assert.equal(failures.length, 0, failures.join('\n'));
    return result;
  } finally {
    await browser.close();
  }
}
