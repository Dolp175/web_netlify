import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import ts from 'typescript';
import * as consent from '../src/lib/tracking/consent.ts';
import * as configuration from '../src/lib/tracking/config.ts';
import { CONSENT_BLOCK_KEY, createConsentPersistence } from '../src/lib/tracking/persistence.ts';
import { CONSENT_SYNC_POLL_MS, createConsentSync } from '../src/lib/tracking/sync.ts';
import { createProviderController } from '../src/lib/tracking/providers.ts';

// Execute the actual client and contact-event scripts in independent documents.
// Only DOM, storage, timers and channel delivery are simulated. Script insertion
// is observed, never executed: these tests cannot contact an SDK or submit a form.
function clientSource(path) {
  const source = readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8').replace(/^import .*;\n/gm, '');
  return ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } })
    .outputText.replace(/^export /gm, '').replace(/^\{\};?\s*$/gm, '');
}
const trackingSource = clientSource('scripts/tracking.ts');
const eventsSource = clientSource('lib/tracking/events.ts');
const allProviders = { ga4Id: 'G-TESTCLIENT', adsId: 'AW-123456789', clarityId: 'testclient' };
const ga4Only = { ga4Id: allProviders.ga4Id };
const analyticsProviders = { ...ga4Only, clarityId: allProviders.clarityId };
const analytics = { analytics: true, advertising: false };
const advertising = { analytics: false, advertising: true };
const both = { analytics: true, advertising: true };
const denied = { ...consent.deniedChoices };

class Target {
  listeners = new Map();
  addEventListener(type, callback) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type).add(callback);
  }
  removeEventListener(type, callback) { this.listeners.get(type)?.delete(callback); }
  fire(type, properties = {}) {
    const event = { type, target: this, button: 0, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...properties };
    for (const callback of [...(this.listeners.get(type) ?? [])]) callback(event);
    return event;
  }
  listenerCounts() { return Object.fromEntries([...this.listeners].map(([type, callbacks]) => [type, callbacks.size])); }
}
class Element extends Target {
  constructor(tag = 'div', owner = null) {
    super();
    Object.assign(this, { tag, ownerDocument: owner, children: [], parent: null, dataset: {}, attributes: {}, style: {}, hidden: false, disabled: false,
      isConnected: true, textContent: '', value: '', checked: false, open: false, focusCount: 0, offsetHeight: 170 });
  }
  get id() { return this.attributes.id ?? ''; }
  set id(value) { this.attributes.id = value; }
  get href() { return new URL(this.attributes.href ?? '', this.ownerDocument.baseURI).href; }
  set href(value) { this.attributes.href = value; }
  getAttribute(name) { return this.attributes[name] ?? null; }
  hasAttribute(name) { return name in this.attributes; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  removeAttribute(name) { delete this.attributes[name]; }
  append(child) { child.parent = this; child.ownerDocument ??= this.ownerDocument; this.children.push(child); }
  matches(selector) {
    if (selector.includes(', ')) return selector.split(', ').some(part => this.matches(part));
    if (selector.startsWith('#')) return this.id === selector.slice(1);
    if (selector === '[id]') return Boolean(this.id);
    if (selector === '[hidden]') return this.hidden;
    if (selector === 'a[href]') return this.tag === 'a' && this.hasAttribute('href');
    if (selector === 'form:not([data-consent-form])') return this.tag === 'form' && !('consentForm' in this.dataset);
    if (selector === 'input:not(:disabled)') return this.tag === 'input' && !this.disabled;
    if (selector.startsWith('.')) return (this.attributes.class ?? '').split(' ').includes(selector.slice(1));
    const provider = selector.match(/^script\[data-tcl-provider="(.*)"\]$/);
    if (provider) return this.tag === 'script' && this.dataset.tclProvider === provider[1];
    const data = selector.match(/^\[data-([a-z-]+)\]$/);
    if (data) return data[1].replace(/-([a-z])/g, (_, char) => char.toUpperCase()) in this.dataset;
    return this.tag === selector;
  }
  querySelectorAll(selector) {
    return this.children.flatMap(child => [...(child.matches(selector) ? [child] : []), ...child.querySelectorAll(selector)]);
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] ?? null; }
  closest(selector) { for (let node = this; node; node = node.parent) if (node.matches(selector)) return node; return null; }
  getClientRects() { return this.closest('[hidden]') ? [] : [{}]; }
  focus() { this.focusCount++; this.ownerDocument.activeElement = this; }
  showModal() { this.open = true; }
  close() { this.open = false; }
}
class FormElement extends Element { constructor(owner) { super('form', owner); } }
class CustomEvent { constructor(type, options = {}) { this.type = type; this.detail = options.detail; } }

function sharedBrowser() {
  const state = { cookies: new Map(), local: new Map(), tabs: [], channels: new Set(), pending: [], nextTimer: 1, broadcastMessages: [] };
  const makeTab = (options = {}) => {
    const tab = { options, reloads: 0, intervals: new Map(), timeouts: new Map(), session: new Map(), history: { state: null }, observers: 0,
      resizeObservers: [], layoutReads: 0, reservationWrites: [], clearanceWrites: [] };
    const document = new Element('document');
    const properties = new Map();
    document.documentElement = { style: {
      getPropertyValue: name => properties.get(name) ?? '',
      setProperty: (name, value) => { properties.set(name, value); tab.clearanceWrites.push(value); },
      removeProperty: name => { properties.delete(name); tab.clearanceWrites.push(''); },
    } };
    document.ownerDocument = document;
    document.referrer = options.referrer ?? '';
    document.visibilityState = 'visible';
    document.baseURI = options.href ?? 'https://tucerrajerolocal.com/presupuesto/contacto';
    document.createElement = tag => tag === 'form' ? new FormElement(document) : new Element(tag, document);
    Object.defineProperty(document, 'cookie', {
      get() {
        if (options.cookieReadThrows) throw new Error('Cookie read unavailable');
        return [...state.cookies].map(([key, value]) => `${key}=${value}`).join('; ');
      },
      set(value) {
        if (options.cookieWriteThrows) throw new Error('Cookie write unavailable');
        if (options.cookieWritable === false) return;
        const pair = value.split(';', 1)[0];
        const equals = pair.indexOf('=');
        const key = pair.slice(0, equals);
        if (/Max-Age=0(?:;|$)/.test(value)) state.cookies.delete(key);
        else state.cookies.set(key, pair.slice(equals + 1));
      },
    });
    const element = (tag, parent, attributes = {}, dataset = {}) => {
      const node = document.createElement(tag);
      Object.assign(node.attributes, attributes);
      Object.assign(node.dataset, dataset);
      parent.append(node);
      return node;
    };
    document.head = element('head', document);
    const main = element('main', document, { id: 'main-content' });
    const contactForm = options.editableForm ? element('form', main, { id: 'contact-form' }) : null;
    const contactFieldset = contactForm ? element('fieldset', contactForm) : null;
    const draftFields = contactFieldset ? Object.fromEntries(['name', 'phone', 'email', 'message'].map(name => [
      name, element(name === 'message' ? 'textarea' : 'input', contactFieldset, { id: `contact-${name}` }),
    ])) : null;
    const draft = draftFields?.message ?? null;
    const contactSubmit = contactForm ? element('button', contactForm, { id: 'contact-submit' }) : null;
    const phone = element('a', main, { href: 'tel:+34611754389' });
    const whatsapp = element('a', main, { href: 'https://wa.me/34611754389' });
    const email = element('a', main, { href: 'mailto:info@tucerrajerolocal.com' });
    element('a', main, { href: '/' });
    const footer = element('footer', document);
    const opener = element('button', footer, {}, { consentAction: 'configure' });
    const root = element('div', document, { id: 'consent-manager' });
    const banner = element('div', root, {}, { consentBanner: '' });
    banner.hidden = true; // The server-rendered banner starts hidden.
    Object.defineProperty(banner, 'offsetHeight', { get() { tab.layoutReads++; return 170; } });
    root.style = new Proxy({ minHeight: '' }, {
      set(style, property, value) {
        if (property === 'minHeight') tab.reservationWrites.push(value);
        style[property] = value;
        return true;
      },
    });
    const accept = element('button', banner, {}, { consentAction: 'accept' });
    const reject = element('button', banner, {}, { consentAction: 'reject' });
    const dialog = element('dialog', root, {}, { consentDialog: '' });
    const form = element('form', dialog, {}, { consentForm: '' });
    const fields = {
      analytics: element('input', form, { name: 'analytics' }),
      advertising: element('input', form, { name: 'advertising' }),
    };
    form.elements = { namedItem: name => fields[name] ?? null };
    element('button', form);
    const status = element('p', root, {}, { consentStatus: '' });
    const configurationElement = element('script', document, { id: 'tcl-tracking-config' });
    configurationElement.textContent = JSON.stringify({ ...(options.providers ?? allProviders), pagePath: '/presupuesto/contacto', pageUrl: 'https://tucerrajerolocal.com/presupuesto/contacto' });
    const window = new Target();
    if (options.clarityThrows) window.clarity = () => { throw new Error('Clarity unavailable'); };
    const location = new URL(document.baseURI);
    location.reload = () => { tab.reloads++; };
    const dispatchStorage = (key, newValue) => {
      for (const peer of state.tabs) if (peer !== tab) state.pending.push(() => peer.window.fire('storage', { key, newValue, storageArea: peer.localStorage }));
    };
    const localStorage = {
      getItem: key => { if (options.storageThrows) throw new Error('Storage unavailable'); return state.local.get(key) ?? null; },
      setItem: (key, value) => {
        if (options.storageThrows) throw new Error('Storage unavailable');
        const old = state.local.get(key);
        state.local.set(key, String(value));
        if (old !== String(value)) dispatchStorage(key, String(value));
      },
      removeItem: key => {
        if (options.storageThrows) throw new Error('Storage unavailable');
        if (state.local.delete(key)) dispatchStorage(key, null);
      },
    };
    const sessionStorage = {
      getItem: key => tab.session.get(key) ?? null,
      setItem: (key, value) => tab.session.set(key, String(value)),
      removeItem: key => tab.session.delete(key),
    };
    class BroadcastChannel extends Target {
      constructor(name) { super(); this.name = name; this.owner = tab; state.channels.add(this); }
      postMessage(message) {
        state.broadcastMessages.push(message);
        for (const peer of state.channels) if (peer !== this && peer.name === this.name) state.pending.push(() => peer.fire('message', { data: message }));
      }
      close() { state.channels.delete(this); }
    }
    const setTimeout = (callback, delay) => { const id = state.nextTimer++; tab.timeouts.set(id, { callback, delay }); return id; };
    const clearTimeout = id => tab.timeouts.delete(id);
    window.setInterval = (callback, delay) => { const id = state.nextTimer++; tab.intervals.set(id, { callback, delay }); return id; };
    window.clearInterval = id => tab.intervals.delete(id);
    tab.history.replaceState = value => { tab.history.state = value; };
    const context = createContext({
      document, window, Element, HTMLFormElement: FormElement, CustomEvent, location, history: tab.history,
      localStorage, sessionStorage, URL, URLSearchParams, Date, setTimeout, clearTimeout,
      BroadcastChannel: options.broadcast === false ? undefined : BroadcastChannel,
      ResizeObserver: class {
        constructor(callback) { this.callback = callback; }
        observe(target, options) {
          tab.observers++;
          tab.resizeObservers.push({ target, options, callback: this.callback });
        }
      },
      ...consent, ...configuration, CONSENT_BLOCK_KEY, createConsentPersistence, createConsentSync, createProviderController,
    });
    Object.assign(tab, {
      document, window, location, context, localStorage, root, banner, dialog, form, fields, status, opener,
      contactForm, contactFieldset, contactSubmit, draftFields, draft, contactLinks: [phone, whatsapp, email],
      click: target => document.fire('click', { target }),
      accept: () => document.fire('click', { target: accept }),
      reject: () => document.fire('click', { target: reject }),
      choose: choices => {
        document.fire('click', { target: opener });
        fields.analytics.checked = choices.analytics;
        fields.advertising.checked = choices.advertising;
        form.fire('submit');
      },
      clickPhone: () => document.fire('click', { target: phone }),
      formEvent: status => {
        assert.ok(contactForm, 'enable editableForm when testing contact form events');
        const event = new CustomEvent('tcl:contact-form', { detail: { status } });
        event.target = contactForm;
        for (const listener of document.listeners.get(event.type) ?? []) listener(event);
      },
      scripts: () => document.head.querySelectorAll('script'),
      google: () => Array.from(window.dataLayer ?? [], args => Array.from(args)),
      clarity: () => Array.from(window.clarity?.q ?? [], args => Array.from(args)),
      rerun: () => runInContext(trackingSource, context),
      resizeBanner: blockSize => {
        for (const observer of tab.resizeObservers) {
          observer.callback([{ target: observer.target, borderBoxSize: [{ blockSize, inlineSize: 380 }] }]);
        }
      },
    });
    state.tabs.push(tab);
    runInContext(`${eventsSource}\n${trackingSource}`, context);
    return tab;
  };
  return {
    state, makeTab,
    flush: (reverse = false) => {
      const pending = state.pending.splice(0);
      if (reverse) pending.reverse();
      pending.forEach(deliver => deliver());
      assert.equal(state.pending.length, 0, 'synchronizing a received signal must not echo it');
    },
    tick: () => { for (const tab of state.tabs) for (const timer of [...tab.intervals.values()]) timer.callback(); },
    setConsent: (choices, date = Date.now()) => state.cookies.set(consent.CONSENT_COOKIE, encodeURIComponent(JSON.stringify(consent.createConsent(choices, date)))),
    readConsent: () => consent.readConsent([...state.cookies].map(([key, value]) => `${key}=${value}`).join('; ')),
  };
}
const destinations = tab => tab.google().filter(call => call[0] === 'config').map(call => call[1]);
const pageViews = tab => tab.google().filter(call => call[0] === 'event' && call[1] === 'page_view');
const contactEvents = tab => tab.google().filter(call => call[0] === 'event' && call[1].startsWith('contact_'));
const clarityConsents = tab => plain(tab.clarity().filter(call => call[0] === 'consentv2').map(call => call[1]));
const providerNames = tab => tab.scripts().map(script => script.dataset.tclProvider);
const plain = value => JSON.parse(JSON.stringify(value));

test('real client: banner reservation follows observed border size without synchronous layout reads', () => {
  const browser = sharedBrowser();
  const tab = browser.makeTab();
  assert.equal(tab.banner.hidden, false);
  assert.equal(tab.layoutReads, 0, 'Showing the initial banner must not synchronously measure it');
  assert.equal(tab.root.style.minHeight, '');
  assert.equal(tab.resizeObservers[0].options.box, 'border-box');

  tab.resizeBanner(170.4);
  assert.equal(tab.root.style.minHeight, '202px');
  assert.equal(tab.document.documentElement.style.getPropertyValue('--consent-banner-space'), '202px');
  tab.resizeBanner(170.4);
  browser.tick();
  tab.window.fire('focus');
  tab.clickPhone();
  assert.deepEqual(tab.reservationWrites, ['202px'], 'Unchanged dimensions and consent must not rewrite layout styles');
  assert.deepEqual(tab.clearanceWrites, ['202px'], 'Sharing TOC clearance must not add redundant style writes');

  tab.resizeBanner(270.8);
  assert.equal(tab.root.style.minHeight, '303px', 'Responsive height includes padding and borders');
  tab.resizeBanner(0);
  assert.equal(tab.root.style.minHeight, '', 'A CSS-hidden banner must leave no empty footer space');
  assert.equal(tab.document.documentElement.style.getPropertyValue('--consent-banner-space'), '', 'Inline/mobile and desktop TOCs recover the full viewport');
  tab.resizeBanner(88.1);
  assert.equal(tab.root.style.minHeight, '120px');
  assert.equal(tab.layoutReads, 0);
  assert.deepEqual(providerNames(tab), ['clarity']);
  assert.equal(browser.readConsent(), null);
});

test('real client: every saved choice clears the reservation immediately and ignores late visible sizes', () => {
  for (const choice of ['accept', 'reject', 'configure']) {
    const browser = sharedBrowser();
    const tab = browser.makeTab({ providers: {} });
    tab.resizeBanner(170);
    if (choice === 'configure') tab.choose(analytics);
    else tab[choice]();
    assert.equal(tab.banner.hidden, true);
    assert.equal(tab.root.style.minHeight, '', 'Do not wait for the hidden resize notification to release space');
    tab.resizeBanner(170); // A queued delivery from before the decision.
    tab.resizeBanner(0);
    assert.deepEqual(tab.reservationWrites, ['202px', '']);
    assert.deepEqual(tab.clearanceWrites, ['202px', ''], 'All saved choices clear the TOC allowance immediately');
    assert.equal(tab.layoutReads, 0);
  }
});

test('real client: expired or missing consent restores the observed reservation after a saved decision', () => {
  const browser = sharedBrowser();
  browser.setConsent(denied);
  const tab = browser.makeTab();
  assert.equal(tab.banner.hidden, true);
  tab.resizeBanner(0);
  assert.deepEqual(tab.reservationWrites, []);

  browser.setConsent(denied, Date.now() - consent.CONSENT_MAX_AGE * 1000 - 1);
  browser.tick();
  assert.equal(tab.banner.hidden, false);
  tab.resizeBanner(250.6);
  assert.equal(tab.root.style.minHeight, '283px');

  browser.setConsent(denied);
  tab.window.fire('focus');
  assert.equal(tab.banner.hidden, true);
  assert.equal(tab.root.style.minHeight, '');
  tab.resizeBanner(250.6);
  assert.equal(tab.root.style.minHeight, '');

  browser.state.cookies.delete(consent.CONSENT_COOKIE);
  browser.tick();
  assert.equal(tab.banner.hidden, false);
  tab.resizeBanner(320);
  assert.equal(tab.root.style.minHeight, '352px');
  assert.equal(tab.layoutReads, 0);
  assert.deepEqual(providerNames(tab), ['clarity']);
});

test('real client: hide and show between resize deliveries restores the last measured reservation', () => {
  const browser = sharedBrowser();
  const tab = browser.makeTab();
  tab.resizeBanner(170.4);
  tab.reject();
  assert.equal(tab.root.style.minHeight, '');
  browser.state.cookies.delete(consent.CONSENT_COOKIE);
  browser.tick();
  // The observer can see the same final size and deliver no notification.
  assert.equal(tab.banner.hidden, false);
  assert.equal(tab.root.style.minHeight, '202px');
  assert.deepEqual(tab.reservationWrites, ['202px', '', '202px']);
  tab.resizeBanner(170.4);
  assert.deepEqual(tab.reservationWrites, ['202px', '', '202px']);

  tab.reject();
  tab.resizeBanner(170.4); // A late visible size cannot reserve space while hidden.
  assert.equal(tab.root.style.minHeight, '');
  tab.resizeBanner(0); // Once hidden layout is delivered, showing requires a new size.
  browser.state.cookies.delete(consent.CONSENT_COOKIE);
  browser.tick();
  assert.equal(tab.root.style.minHeight, '');
  tab.resizeBanner(270.8);
  assert.equal(tab.root.style.minHeight, '303px');
  assert.equal(tab.layoutReads, 0);
  assert.deepEqual(providerNames(tab), ['clarity']);
});

test('real client: no decision/rejection keeps Clarity denied and all choices propagate to an unfocused document', () => {
  for (const choices of [denied, analytics, advertising, both]) {
    const browser = sharedBrowser();
    const a = browser.makeTab();
    const b = browser.makeTab();
    a.clickPhone();
    assert.deepEqual(providerNames(a), ['clarity']);
    assert.deepEqual(providerNames(b), ['clarity']);
    assert.deepEqual(clarityConsents(a), [consent.clarityConsent(false)]);
    assert.deepEqual(clarityConsents(b), [consent.clarityConsent(false)]);
    assert.deepEqual(a.google(), []);
    assert.deepEqual(b.google(), []);
    assert.deepEqual(contactEvents(a), []);
    if (choices === both) a.accept();
    else if (choices === denied) a.reject();
    else a.choose(choices);
    browser.flush();
    for (const tab of [a, b]) {
      assert.deepEqual(providerNames(tab), ['clarity', ...(choices.analytics || choices.advertising ? ['google'] : [])]);
      assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(false), ...(choices.analytics ? [consent.clarityConsent(true)] : [])]);
      assert.deepEqual(destinations(tab), [choices.analytics && allProviders.ga4Id, choices.advertising && allProviders.adsId].filter(Boolean));
      assert.equal(tab.banner.hidden, true);
      assert.equal(tab.reloads, 0);
      for (const script of tab.scripts()) assert.equal(script.referrerPolicy, 'no-referrer');
    }
    assert.deepEqual(plain(browser.readConsent()), plain(a.context.createConsent(choices, Date.parse(browser.readConsent().decidedAt))));
    assert.deepEqual(browser.state.broadcastMessages, ['changed']);
  }
});

test('real client: repeated grants, polls and initialization do not duplicate scripts, configs, pageviews or listeners', () => {
  const browser = sharedBrowser();
  const a = browser.makeTab();
  const b = browser.makeTab();
  const initialDocumentListeners = a.document.listenerCounts();
  const initialWindowListeners = a.window.listenerCounts();
  a.accept();
  browser.flush();
  for (let i = 0; i < 4; i++) {
    a.accept();
    browser.flush();
    browser.tick();
    a.window.fire('focus');
    a.document.fire('visibilitychange');
    a.window.fire('pageshow', { persisted: false });
    a.rerun();
  }
  for (const tab of [a, b]) {
    assert.deepEqual(providerNames(tab), ['clarity', 'google']);
    assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(false), consent.clarityConsent(true)]);
    assert.deepEqual(destinations(tab), [allProviders.ga4Id, allProviders.adsId]);
    assert.equal(pageViews(tab).length, 1);
    assert.equal(tab.intervals.size, 1);
    assert.equal([...tab.intervals.values()][0].delay, CONSENT_SYNC_POLL_MS);
    assert.equal(tab.observers, 1);
  }
  assert.deepEqual(a.document.listenerCounts(), initialDocumentListeners);
  assert.deepEqual(a.window.listenerCounts(), initialWindowListeners);
});

test('real client: GA4-only withdrawal disables measurement without reloading or destroying a draft; later grant reuses its SDK', () => {
  const browser = sharedBrowser();
  const a = browser.makeTab({ providers: ga4Only });
  const b = browser.makeTab({ providers: ga4Only, editableForm: true });
  a.choose(analytics);
  browser.flush();
  b.draft.value = 'Consulta sin enviar: información privada de la puerta.';
  const originalForm = b.contactForm;
  b.clickPhone();
  b.formEvent('start');
  assert.equal(contactEvents(b).length, 2);
  a.reject();
  browser.flush();
  for (const tab of [a, b]) {
    assert.equal(tab.reloads, 0);
    assert.equal(tab.window[`ga-disable-${allProviders.ga4Id}`], true);
  }
  b.clickPhone();
  b.formEvent('success');
  assert.equal(contactEvents(b).length, 2);
  assert.equal(b.contactForm, originalForm);
  assert.equal(b.draft.value, 'Consulta sin enviar: información privada de la puerta.');
  assert.doesNotMatch(JSON.stringify(b.google()), /información privada|Consulta sin enviar/);
  a.choose(analytics);
  browser.flush();
  assert.equal(b.window[`ga-disable-${allProviders.ga4Id}`], false);
  assert.deepEqual(providerNames(b), ['google']);
  assert.deepEqual(destinations(b), [allProviders.ga4Id]);
  assert.equal(pageViews(b).length, 1);
  b.clickPhone();
  assert.equal(contactEvents(b).length, 3);
});

test('real client: editable forms permit GA4 and Clarity but no Ads; remote withdrawal preserves idle and sending drafts', () => {
  for (const formState of ['idle', 'sending']) {
    const browser = sharedBrowser();
    const peer = browser.makeTab();
    const tab = browser.makeTab({ editableForm: true });
    const values = { name: 'Nombre privado', phone: '+34600111222', email: 'draft@example.test', message: 'Consulta pendiente de respuesta.' };
    for (const [name, value] of Object.entries(values)) tab.draftFields[name].value = value;
    tab.contactForm.dataset.state = formState;
    tab.contactFieldset.disabled = formState === 'sending';
    tab.contactSubmit.disabled = formState === 'sending';
    const originalForm = tab.contactForm;
    const documentListeners = tab.document.listenerCounts();
    peer.accept();
    browser.flush();
    assert.deepEqual(providerNames(peer), ['clarity', 'google']);
    assert.deepEqual(providerNames(tab), ['clarity', 'google']);
    assert.deepEqual(destinations(tab), [allProviders.ga4Id]);
    assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(false), consent.clarityConsent(true)]);
    assert.ok(tab.google().filter(call => call[0] === 'consent').every(call => call[2].ad_storage === 'denied'));
    assert.equal(browser.readConsent().advertising, true, 'the saved preference is independent of this page restriction');
    peer.reject();
    browser.flush();
    assert.equal(peer.reloads, 1, 'an ordinary page unloads its previously loaded Ads');
    assert.equal(tab.reloads, 0);
    assert.deepEqual(clarityConsents(tab).at(-1), consent.clarityConsent(false));
    assert.equal(tab.window[`ga-disable-${allProviders.ga4Id}`], true);
    assert.equal(tab.contactForm, originalForm);
    assert.equal(tab.contactForm.dataset.state, formState);
    assert.equal(tab.contactFieldset.disabled, formState === 'sending');
    assert.equal(tab.contactSubmit.disabled, formState === 'sending');
    assert.deepEqual(Object.fromEntries(Object.entries(tab.draftFields).map(([name, input]) => [name, input.value])), values);
    for (let index = 0; index < 3; index++) {
      tab.accept();
      browser.flush();
      browser.tick();
    }
    assert.equal(tab.reloads, 0);
    assert.equal(tab.window[`ga-disable-${allProviders.ga4Id}`], false);
    assert.deepEqual(providerNames(tab), ['clarity', 'google']);
    assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(false), consent.clarityConsent(true), consent.clarityConsent(false), consent.clarityConsent(true)]);
    assert.deepEqual(destinations(tab), [allProviders.ga4Id]);
    assert.equal(pageViews(tab).length, 1);
    assert.deepEqual(tab.document.listenerCounts(), documentListeners);
    assert.equal(tab.intervals.size, 1);
    assert.equal(tab.contactForm.dataset.state, formState);
    const storedOrMeasured = JSON.stringify({ cookies: [...browser.state.cookies], local: [...browser.state.local], session: [...tab.session], events: tab.google(), clarity: tab.clarity() });
    for (const value of Object.values(values)) assert.ok(!storedOrMeasured.includes(value), 'draft values must remain outside tracking and persistence');
  }
});

test('real client: a sensitive query blocks SDKs but does not cancel contact links or change a form draft', () => {
  const browser = sharedBrowser();
  const tab = browser.makeTab({ editableForm: true, href: 'https://tucerrajerolocal.com/presupuesto/contacto?email=private@example.test' });
  tab.draft.value = 'Mensaje aún sin enviar';
  for (const choose of [() => {}, () => tab.reject(), () => tab.accept()]) {
    choose();
    for (const link of tab.contactLinks) {
      const href = link.href;
      const event = tab.click(link);
      assert.equal(event.defaultPrevented, false);
      assert.equal(link.href, href);
    }
    assert.deepEqual(providerNames(tab), []);
    assert.equal(tab.reloads, 0);
    assert.equal(tab.draft.value, 'Mensaje aún sin enviar');
    assert.equal(tab.contactFieldset.disabled, false);
    assert.equal(tab.contactSubmit.disabled, false);
  }
});

test('real client: loaded Ads withdrawal requests one reload in both documents and gates contact events', () => {
  for (const [initial, remaining] of [[both, analytics], [advertising, denied], [both, denied]]) {
    const browser = sharedBrowser();
    const a = browser.makeTab();
    const b = browser.makeTab();
    a.choose(initial);
    browser.flush();
    const before = contactEvents(b).length;
    a.choose(remaining);
    browser.flush();
    for (const tab of [a, b]) {
      assert.equal(tab.reloads, 1);
      const updates = tab.google().filter(call => call[0] === 'consent' && call[1] === 'update');
      assert.deepEqual(plain(updates.at(-1)[2]), consent.googleConsent(remaining));
    }
    browser.tick();
    b.window.fire('focus');
    b.clickPhone();
    assert.equal(b.reloads, 1);
    assert.equal(contactEvents(b).length, before);
  }
});

test('real client: a grant that never loaded a provider does not trigger a reload when withdrawn', () => {
  for (const options of [{ providers: {} }, { href: 'https://tucerrajerolocal.com/presupuesto/contacto?email=private@example.com' }]) {
    const browser = sharedBrowser();
    const a = browser.makeTab(options);
    a.accept();
    a.reject();
    assert.deepEqual(providerNames(a), []);
    assert.equal(a.reloads, 0);
  }
});

test('real client: rapid opposing decisions use the latest cookie even when notification delivery is reversed', () => {
  const browser = sharedBrowser();
  const a = browser.makeTab({ providers: ga4Only });
  const b = browser.makeTab({ providers: ga4Only });
  a.choose(both);
  b.choose(advertising);
  a.choose(analytics);
  b.reject();
  browser.flush(true);
  for (const tab of [a, b]) {
    tab.click(tab.opener);
    assert.equal(tab.fields.analytics.checked, false);
    assert.equal(tab.fields.advertising.checked, false);
    assert.equal(tab.reloads, 0);
    const before = contactEvents(tab).length;
    tab.clickPhone();
    assert.equal(contactEvents(tab).length, before);
  }
});

test('real client: pagehide disposes sync and BFCache pageshow restarts once, rereading the current cookie', () => {
  const browser = sharedBrowser();
  const a = browser.makeTab({ providers: ga4Only });
  const b = browser.makeTab({ providers: ga4Only });
  a.choose(analytics);
  browser.flush();
  const originalDocumentListeners = b.document.listenerCounts();
  b.window.fire('pagehide', { persisted: true });
  assert.equal(b.intervals.size, 0);
  assert.equal(b.window.listenerCounts().storage, 0);
  assert.equal([...browser.state.channels].filter(channel => channel.owner === b).length, 0);
  a.reject();
  browser.flush();
  assert.equal(b.window[`ga-disable-${allProviders.ga4Id}`], false);
  b.window.fire('pageshow', { persisted: true });
  b.window.fire('pageshow', { persisted: true });
  assert.equal(b.window[`ga-disable-${allProviders.ga4Id}`], true);
  assert.equal(b.intervals.size, 1);
  assert.equal(b.window.listenerCounts().storage, 1);
  assert.equal([...browser.state.channels].filter(channel => channel.owner === b).length, 1);
  assert.deepEqual(b.document.listenerCounts(), originalDocumentListeners);
  assert.equal(b.reloads, 0);
  b.window.fire('pagehide', { persisted: false });
  assert.equal(b.intervals.size, 0);
});

test('real client: focus and becoming visible reread cookies without requiring a channel signal', () => {
  const browser = sharedBrowser();
  const tab = browser.makeTab({ providers: ga4Only });
  browser.setConsent(analytics);
  tab.document.visibilityState = 'hidden';
  tab.document.fire('visibilitychange');
  assert.deepEqual(providerNames(tab), []);
  tab.document.visibilityState = 'visible';
  tab.document.fire('visibilitychange');
  assert.deepEqual(providerNames(tab), ['google']);
  browser.setConsent(denied);
  tab.window.fire('focus');
  assert.equal(tab.window[`ga-disable-${allProviders.ga4Id}`], true);
  assert.equal(tab.reloads, 0);
});

test('real client: polling denies invalid, missing, expired and unreadable cookies after prior GA4 consent', () => {
  for (const fault of ['invalid', 'missing', 'expired', 'unreadable']) {
    const browser = sharedBrowser();
    const tab = browser.makeTab({ providers: ga4Only });
    tab.choose(analytics);
    if (fault === 'invalid') browser.state.cookies.set(consent.CONSENT_COOKIE, 'not-json');
    if (fault === 'missing') browser.state.cookies.delete(consent.CONSENT_COOKIE);
    if (fault === 'expired') browser.setConsent(analytics, Date.now() - consent.CONSENT_MAX_AGE * 1000 - 1);
    if (fault === 'unreadable') tab.options.cookieReadThrows = true;
    browser.tick();
    assert.equal(tab.window[`ga-disable-${allProviders.ga4Id}`], true);
    assert.equal(tab.banner.hidden, false);
    assert.equal(tab.reloads, 0);
    tab.clickPhone();
    assert.equal(contactEvents(tab).length, 0);
  }
});

test('real client: ignored cookie writes fail closed and incoming grants cannot clear the local persistence guard', () => {
  const browser = sharedBrowser();
  browser.setConsent(analytics);
  const a = browser.makeTab({ providers: ga4Only, cookieWritable: false });
  const b = browser.makeTab({ providers: ga4Only });
  a.reject();
  browser.flush();
  assert.equal(a.window[`ga-disable-${allProviders.ga4Id}`], true);
  assert.equal(a.banner.hidden, false);
  assert.match(a.status.textContent, /No hemos podido guardar/);
  assert.equal(a.session.get(CONSENT_BLOCK_KEY), '1');
  // A tab-local guard cannot change the other document's undeletable shared cookie.
  assert.equal(b.window[`ga-disable-${allProviders.ga4Id}`], false);
  b.choose(analytics);
  browser.flush();
  browser.tick();
  assert.equal(a.window[`ga-disable-${allProviders.ga4Id}`], true);
  a.clickPhone();
  assert.equal(contactEvents(a).length, 0);
  a.options.cookieWritable = true;
  a.choose(analytics);
  browser.flush();
  assert.equal(a.window[`ga-disable-${allProviders.ga4Id}`], false);
  assert.equal(a.session.has(CONSENT_BLOCK_KEY), false);
  assert.equal(a.reloads, 0);
});

test('real client: absent BroadcastChannel uses storage pulses; inaccessible storage still synchronizes by polling', () => {
  for (const storageThrows of [false, true]) {
    const browser = sharedBrowser();
    const a = browser.makeTab({ providers: ga4Only, broadcast: false, storageThrows });
    const b = browser.makeTab({ providers: ga4Only, broadcast: false, storageThrows });
    a.choose(analytics);
    browser.flush();
    if (storageThrows) assert.deepEqual(providerNames(b), []);
    else assert.deepEqual(providerNames(b), ['google']);
    browser.tick();
    assert.deepEqual(providerNames(b), ['google']);
    a.reject();
    browser.flush();
    browser.tick();
    assert.equal(b.window[`ga-disable-${allProviders.ga4Id}`], true);
    assert.equal(b.reloads, 0);
    assert.equal(browser.state.local.size, 0);
    assert.equal(browser.state.broadcastMessages.length, 0);
  }
});

test('real client: a saved choice initializes Clarity immediately with its effective analytics permission', () => {
  for (const choices of [denied, analytics, advertising, both]) {
    const browser = sharedBrowser();
    browser.setConsent(choices);
    const tab = browser.makeTab();
    assert.deepEqual(providerNames(tab), [...(choices.analytics || choices.advertising ? ['google'] : []), 'clarity']);
    assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(choices.analytics)]);
    assert.deepEqual(destinations(tab), [choices.analytics && allProviders.ga4Id, choices.advertising && allProviders.adsId].filter(Boolean));
    assert.equal(pageViews(tab).length, choices.analytics ? 1 : 0);
    assert.equal(tab.banner.hidden, true);
    browser.tick();
    tab.window.fire('pageshow', { persisted: false });
    tab.rerun();
    assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(choices.analytics)]);
    assert.equal(tab.scripts().filter(script => script.dataset.tclProvider === 'clarity').length, 1);
  }
});

test('real client: analytics withdrawal synchronizes cookieless Clarity, cleans storage and supports reacceptance without reload', () => {
  for (const [initial, remaining] of [[analytics, denied], [both, advertising]]) {
    const browser = sharedBrowser();
    const a = browser.makeTab();
    const b = browser.makeTab();
    a.choose(initial);
    browser.flush();
    browser.state.cookies.set('_clck', 'synthetic-client');
    browser.state.cookies.set('_clsk', 'synthetic-session');
    for (const tab of [a, b]) {
      tab.session.set('_cltk', 'synthetic-tab');
      tab.clickPhone();
    }
    a.choose(remaining);
    browser.flush();
    for (const tab of [a, b]) {
      assert.equal(tab.reloads, 0);
      assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(false), consent.clarityConsent(true), consent.clarityConsent(false)]);
      assert.equal(tab.window[`ga-disable-${allProviders.ga4Id}`], true);
      assert.equal(tab.session.has('_cltk'), false);
      const count = tab.clarity().length;
      tab.clickPhone();
      assert.equal(tab.clarity().length, count, 'own contact events stay gated in cookieless mode');
      assert.equal(contactEvents(tab).length, 1);
    }
    assert.equal(browser.state.cookies.has('_clck'), false);
    assert.equal(browser.state.cookies.has('_clsk'), false);
    a.choose(initial);
    browser.flush();
    browser.tick();
    for (const tab of [a, b]) {
      assert.equal(tab.reloads, 0);
      assert.deepEqual(providerNames(tab), ['clarity', 'google']);
      assert.deepEqual(destinations(tab), [allProviders.ga4Id, ...(initial.advertising ? [allProviders.adsId] : [])]);
      assert.equal(pageViews(tab).length, 1);
      assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(false), consent.clarityConsent(true), consent.clarityConsent(false), consent.clarityConsent(true)]);
      assert.equal(tab.window[`ga-disable-${allProviders.ga4Id}`], false);
      tab.clickPhone();
      assert.equal(contactEvents(tab).length, 2);
    }
  }
});

test('real client: expired, invalid, absent or unreadable consent returns Clarity to denied without reloading', () => {
  for (const fault of ['invalid', 'missing', 'expired', 'unreadable']) {
    const browser = sharedBrowser();
    browser.setConsent(analytics);
    const tab = browser.makeTab({ providers: analyticsProviders });
    assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(true)]);
    if (fault === 'invalid') browser.state.cookies.set(consent.CONSENT_COOKIE, 'not-json');
    if (fault === 'missing') browser.state.cookies.delete(consent.CONSENT_COOKIE);
    if (fault === 'expired') browser.setConsent(analytics, Date.now() - consent.CONSENT_MAX_AGE * 1000 - 1);
    if (fault === 'unreadable') tab.options.cookieReadThrows = true;
    browser.tick();
    assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(true), consent.clarityConsent(false)]);
    assert.equal(tab.window[`ga-disable-${allProviders.ga4Id}`], true);
    assert.equal(tab.banner.hidden, false);
    assert.equal(tab.reloads, 0);
    tab.clickPhone();
    assert.equal(contactEvents(tab).length, 0);
    assert.equal(tab.clarity().filter(call => call[0] === 'event').length, 0);
    assert.equal(tab.scripts().filter(script => script.dataset.tclProvider === 'clarity').length, 1);
  }
});

test('real client: blocked cookie writes never grant Clarity and remote grants cannot clear the local guard', () => {
  for (const fault of [{ cookieWritable: false }, { cookieWriteThrows: true }]) {
    const browser = sharedBrowser();
    const tab = browser.makeTab({ providers: analyticsProviders, ...fault });
    const peer = browser.makeTab({ providers: analyticsProviders });
    tab.choose(analytics);
    browser.flush();
    assert.deepEqual(providerNames(tab), ['clarity']);
    assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(false)]);
    assert.deepEqual(tab.google(), []);
    assert.match(tab.status.textContent, /No hemos podido guardar/);
    assert.equal(tab.session.get(CONSENT_BLOCK_KEY), '1');
    peer.choose(analytics);
    browser.flush();
    browser.tick();
    assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(false)]);
    assert.deepEqual(tab.google(), []);
    tab.options.cookieWritable = true;
    tab.options.cookieWriteThrows = false;
    tab.choose(analytics);
    assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(false), consent.clarityConsent(true)]);
    assert.deepEqual(providerNames(tab), ['clarity', 'google']);
    assert.equal(tab.session.has(CONSENT_BLOCK_KEY), false);
    assert.equal(tab.reloads, 0);
  }
});

test('real client: Clarity synchronization survives channel fallback, blocked local storage and BFCache restoration', () => {
  for (const options of [{}, { broadcast: false }, { broadcast: false, storageThrows: true }]) {
    const browser = sharedBrowser();
    const a = browser.makeTab({ providers: analyticsProviders, ...options });
    const b = browser.makeTab({ providers: analyticsProviders, ...options });
    a.choose(analytics);
    browser.flush();
    browser.tick();
    assert.deepEqual(clarityConsents(b), [consent.clarityConsent(false), consent.clarityConsent(true)]);
    b.window.fire('pagehide', { persisted: true });
    assert.equal(b.intervals.size, 0);
    a.reject();
    browser.flush();
    assert.deepEqual(clarityConsents(b).at(-1), consent.clarityConsent(true));
    b.window.fire('pageshow', { persisted: true });
    b.window.fire('pageshow', { persisted: true });
    browser.tick();
    assert.deepEqual(clarityConsents(b), [consent.clarityConsent(false), consent.clarityConsent(true), consent.clarityConsent(false)]);
    assert.equal(b.window[`ga-disable-${allProviders.ga4Id}`], true);
    assert.equal(b.reloads, 0);
    assert.equal(b.intervals.size, 1);
    assert.deepEqual(providerNames(b), ['clarity', 'google']);
    assert.equal(browser.state.local.size, 0);
  }
});

test('real client: URL safety loss reloads already loaded cookieless Clarity even without a consent change', () => {
  for (const navigation of ['hashchange', 'popstate']) {
    const browser = sharedBrowser();
    const tab = browser.makeTab();
    assert.deepEqual(providerNames(tab), ['clarity']);
    assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(false)]);
    if (navigation === 'hashchange') tab.location.hash = '#private@example.test';
    else tab.location.search = '?email=private@example.test';
    tab.window.fire(navigation);
    assert.equal(tab.reloads, 1);
    assert.deepEqual(tab.google(), []);
    tab.clickPhone();
    browser.tick();
    tab.window.fire('focus');
    assert.equal(tab.reloads, 1);
    assert.equal(tab.clarity().filter(call => call[0] === 'event').length, 0);
    assert.equal(browser.readConsent(), null);
  }
});

test('real client: a failing Clarity API leaves consent controls, Google and unsent form values usable', () => {
  const browser = sharedBrowser();
  const tab = browser.makeTab({ editableForm: true, clarityThrows: true });
  tab.draft.value = 'Consulta pendiente sin enviar';
  assert.equal(tab.banner.hidden, false);
  assert.deepEqual(providerNames(tab), [], 'failed denied initialization must not inject Clarity');
  tab.choose(analytics);
  assert.equal(browser.readConsent().analytics, true);
  assert.deepEqual(providerNames(tab), ['google']);
  assert.deepEqual(destinations(tab), [allProviders.ga4Id]);
  tab.clickPhone();
  assert.equal(contactEvents(tab).length, 1);
  tab.reject();
  assert.equal(browser.readConsent().analytics, false);
  assert.equal(tab.window[`ga-disable-${allProviders.ga4Id}`], true);
  assert.equal(tab.draft.value, 'Consulta pendiente sin enviar');
  assert.equal(tab.contactFieldset.disabled, false);
  assert.equal(tab.reloads, 0);
  assert.equal(tab.banner.hidden, true);
  browser.tick();
  assert.deepEqual(providerNames(tab), ['google']);
});

test('real client: a transient Clarity denial failure retries on synchronization without disturbing Google or a form draft', () => {
  const browser = sharedBrowser();
  const tab = browser.makeTab({ editableForm: true });
  tab.choose(analytics);
  tab.draft.value = 'Consulta pendiente sin enviar';
  const originalClarity = tab.window.clarity;
  let denialAttempts = 0;
  let sdkPermission = 'granted';
  tab.window.clarity = Object.assign((...args) => {
    if (args[0] === 'consentv2') {
      if (args[1].analytics_Storage === 'denied' && ++denialAttempts === 1) throw new Error('Transient Clarity failure');
      sdkPermission = args[1].analytics_Storage;
    }
    originalClarity(...args);
  }, { q: originalClarity.q });
  tab.reject();
  assert.equal(browser.readConsent().analytics, false);
  assert.equal(sdkPermission, 'granted', 'the simulated SDK rejected its first denied delivery');
  assert.equal(denialAttempts, 1);
  assert.equal(tab.window[`ga-disable-${allProviders.ga4Id}`], true);
  const googleAfterWithdrawal = plain(tab.google());
  browser.tick();
  assert.equal(sdkPermission, 'denied');
  assert.equal(denialAttempts, 2);
  assert.deepEqual(clarityConsents(tab), [consent.clarityConsent(false), consent.clarityConsent(true), consent.clarityConsent(false)]);
  assert.deepEqual(plain(tab.google()), googleAfterWithdrawal, 'retrying Clarity must not repeat Google consent, configs or pageviews');
  browser.tick();
  tab.clickPhone();
  assert.equal(denialAttempts, 2, 'successful denial is not repeated');
  assert.equal(contactEvents(tab).length, 0);
  assert.equal(tab.clarity().filter(call => call[0] === 'event').length, 0);
  assert.deepEqual(providerNames(tab), ['clarity', 'google']);
  assert.equal(tab.draft.value, 'Consulta pendiente sin enviar');
  assert.equal(tab.contactFieldset.disabled, false);
  assert.equal(tab.reloads, 0);
  assert.equal(tab.banner.hidden, true);
});
