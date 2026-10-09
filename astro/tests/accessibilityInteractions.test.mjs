import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import { inspectDocument } from '../scripts/lib/html-document.mjs';

// Exercise the actual client scripts. Only browser/provider boundaries are faked;
// no provider loads or form requests can leave these tests.
function script(file) {
  const source = readFileSync(new URL(`../src/scripts/${file}`, import.meta.url), 'utf8').replace(/^import .*;\n/gm, '');
  return ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText.replace(/export \{\};?\s*$/, '');
}
class Element {
  attributes = {};
  constructor(parent = null) {
    Object.assign(this, { parent, dataset: {}, hidden: false, isConnected: true, style: {}, listeners: {}, children: [], parts: {}, textContent: '', value: '', focusCount: 0, replacements: 0 });
  }
  addEventListener(type, listener) { (this.listeners[type] ??= []).push(listener); }
  async fire(type, extra = {}) {
    const event = { type, target: this, isTrusted: true, preventDefault() {}, ...extra };
    for (const listener of this.listeners[type] ?? []) await listener(event);
  }
  dispatchEvent() { return true; }
  querySelector(selector) { return this.parts[selector] ??= new Element(this); }
  querySelectorAll() { return []; }
  closest(selector) {
    for (let node = this; node; node = node.parent) {
      if (selector === '[hidden]' && node.hidden) return node;
      if (selector === '[data-consent-action]' && node.dataset.consentAction) return node;
    }
    return null;
  }
  focus() { this.focusCount++; }
  getClientRects() { return this.hidden ? [] : [{}]; }
  getAttribute(name) { return this.attributes[name] ?? null; }
  hasAttribute(name) { return name in this.attributes; }
  setAttribute(name, value) { this.attributes[name] = value; }
  removeAttribute(name) { delete this.attributes[name]; }
  append(child) { this.children.push(child); }
  replaceChildren() { this.children = []; this.replacements++; }
  showModal() { this.open = true; }
  close() { this.open = false; }
  reset() {}
}

function consentHarness({ persisted = true, reload = false } = {}) {
  const document = new Element();
  document.documentElement = { style: { getPropertyValue: () => '', removeProperty() {} } };
  document.cookie = '';
  const root = document.querySelector('#consent-manager');
  const banner = root.querySelector('[data-consent-banner]');
  const dialog = root.querySelector('[data-consent-dialog]');
  const form = root.querySelector('[data-consent-form]');
  const fields = { analytics: { checked: false }, advertising: { checked: false } };
  form.elements = { namedItem: name => fields[name] };
  document.querySelector('#tcl-tracking-config').textContent = JSON.stringify({ pagePath: '/', pageUrl: 'https://tucerrajerolocal.com/' });
  let saved = null;
  let updates = 0;
  let reloads = 0;
  runInNewContext(script('tracking.ts'), {
    document, window: new Element(), Element,
    location: { protocol: 'https:', hostname: 'tucerrajerolocal.com', pathname: '/', reload() { reloads++; } },
    localStorage: { removeItem() {} }, sessionStorage: { removeItem() {} },
    ResizeObserver: class { observe() {} }, setTimeout: () => 1, clearTimeout() {},
    deniedChoices: { analytics: false, advertising: false }, CONSENT_MAX_AGE: 100,
    createConsent: choices => ({ ...choices, decidedAt: new Date().toISOString() }),
    createConsentPersistence: () => ({ read: () => saved, save(next) { if (persisted) saved = next; return persisted; } }),
    revokedCookieNames: () => [], cookieRemovalHeaders: () => [],
    sameChoices: () => true, initContactTracking() {},
    createConsentSync: () => ({ notify() {}, dispose() {} }),
    createProviderController: () => ({ update() { updates++; return reload && updates > 1; } }),
  });
  const main = document.querySelector('main');
  const trigger = (action, parent = null) => Object.assign(new Element(parent), { dataset: { consentAction: action } });
  const click = element => document.fire('click', { target: element });
  return { root, banner, dialog, form, main, trigger, click, reloads: () => reloads };
}

test('F18: saving preferences returns focus to the persistent footer/legal opener', async () => {
  const h = consentHarness();
  const opener = h.trigger('configure');
  await h.click(opener);
  assert.equal(h.dialog.open, true);
  await h.form.fire('submit');
  assert.equal(h.dialog.open, false);
  assert.equal(h.banner.hidden, true);
  assert.equal(opener.focusCount, 1);
  assert.equal(h.main.focusCount, 0);
});

test('F18: disappearing banner opener falls back to main; direct reject also has a focus destination', async () => {
  for (const action of ['configure', 'reject']) {
    const h = consentHarness();
    const opener = h.trigger(action, h.banner);
    await h.click(opener);
    if (action === 'configure') await h.form.fire('submit');
    assert.equal(h.banner.hidden, true);
    assert.equal(opener.focusCount, 0);
    assert.equal(h.main.focusCount, 1);
    assert.equal(h.main.tabIndex, -1);
  }
});

test('F18: failed persistence preserves visible opener; revocation reload is not interrupted', async () => {
  const failed = consentHarness({ persisted: false });
  const opener = failed.trigger('configure', failed.banner);
  await failed.click(opener);
  await failed.form.fire('submit');
  assert.equal(failed.banner.hidden, false);
  assert.equal(opener.focusCount, 1);
  const reload = consentHarness({ reload: true });
  const persistent = reload.trigger('configure');
  await reload.click(persistent);
  await reload.form.fire('submit');
  assert.equal(reload.reloads(), 1);
  assert.equal(persistent.focusCount + reload.main.focusCount, 0);
});

function formHarness({ failInitialization = false } = {}) {
  const document = new Element();
  document.createElement = () => new Element();
  const form = document.querySelector('#contact-form');
  const fieldset = form.querySelector('fieldset');
  const button = form.querySelector('button[type="submit"]');
  fieldset.disabled = button.disabled = true;
  if (failInitialization) form.querySelector('[data-new-message]').addEventListener = () => { throw new Error('Initialization interrupted'); };
  let errors = { name: 'Escribe tu nombre.', message: 'Escribe tu consulta.' };
  let submissions = 0;
  const initialize = () => runInNewContext(script('contactForm.ts'), {
    document, CustomEvent: class {},
    validateContact: () => errors,
    submitContact: async () => { submissions++; },
  });
  if (failInitialization) assert.throws(initialize, /Initialization interrupted/);
  else initialize();
  return { form, setErrors(value) { errors = value; }, submissions: () => submissions };
}

test('contact fallback: the HTML stays protected and includes alternatives without relying on noscript', () => {
  const source = readFileSync(new URL('../src/components/ContactForm.astro', import.meta.url), 'utf8');
  const { elements } = inspectDocument(source.slice(source.indexOf('<form'), source.indexOf('</form>') + 7));
  const fallback = elements.find(element => element.attributes.id === 'contact-unavailable');
  assert.ok(fallback, 'A visible HTML fallback exists even when JS is enabled but the bundle fails');
  assert.equal(fallback.attributes.hidden, undefined);
  assert.equal(elements.find(element => element.name === 'fieldset')?.attributes.disabled, '');
  assert.equal(elements.find(element => element.attributes.id === 'contact-submit')?.attributes.disabled, '');
  assert.doesNotMatch(source, /<noscript>/);
});

test('contact fallback: only completed enhancement hides the message and enables controls', () => {
  for (const failInitialization of [false, true]) {
    const { form } = formHarness({ failInitialization });
    assert.equal(form.querySelector('#contact-unavailable').hidden, !failInitialization);
    assert.equal(form.querySelector('fieldset').disabled, failInitialization);
    assert.equal(form.querySelector('button[type="submit"]').disabled, failInitialization);
    assert.equal(form.dataset.contactEnhanced, failInitialization ? undefined : 'true');
  }
});

test('F19: summary is a labelled/described focus group, not an alert rewritten on each keystroke', () => {
  const source = readFileSync(new URL('../src/components/ContactForm.astro', import.meta.url), 'utf8');
  const { elements, ids } = inspectDocument(source.slice(source.indexOf('<form'), source.indexOf('<fieldset')));
  const summary = elements.find(element => element.attributes.id === 'contact-errors');
  assert.equal(summary.attributes.role, 'group');
  assert.equal(summary.attributes['aria-live'], undefined);
  assert.equal(summary.attributes.tabindex, '-1');
  assert.ok(ids.has(summary.attributes['aria-labelledby']));
  assert.ok(ids.has(summary.attributes['aria-describedby']));
});

test('F19: invalid submit focuses summary; unchanged errors do not rebuild; corrections and resubmit work', async () => {
  const h = formHarness();
  const summary = h.form.querySelector('#contact-errors');
  const list = summary.querySelector('ul');
  const name = h.form.querySelector('#contact-name');
  await h.form.fire('submit');
  assert.equal(summary.focusCount, 1);
  assert.equal(list.children.length, 2);
  assert.equal(list.replacements, 1);
  await list.children[0].children[0].fire('click');
  assert.equal(name.focusCount, 1);
  await name.fire('input');
  await name.fire('input');
  assert.equal(list.replacements, 1);
  assert.equal(summary.focusCount, 1);
  h.setErrors({ message: 'Escribe tu consulta.' });
  await name.fire('input');
  assert.equal(list.children.length, 1);
  assert.equal(name.getAttribute('aria-invalid'), 'false');
  h.setErrors({});
  await name.fire('input');
  assert.equal(summary.hidden, true);
  await h.form.fire('submit');
  assert.equal(h.submissions(), 1);
  assert.equal(h.form.querySelector('#contact-success').focusCount, 1);
});
