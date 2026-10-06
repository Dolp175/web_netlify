import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const compile = source => ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const source = readFileSync(new URL('../src/lib/tracking/events.ts', import.meta.url), 'utf8');
const { initContactTracking } = await import(`data:text/javascript;base64,${Buffer.from(compile(source)).toString('base64')}`);

class FakeElement {
  constructor(tag = 'div', { parent = null, classes = [], attrs = {}, id = '' } = {}) {
    Object.assign(this, { tag, parent, classes, attrs, id, listeners: new Map(), dataset: {}, value: '', checked: false });
  }
  getAttribute(name) { return this.attrs[name] ?? null; }
  setAttribute(name, value) { this.attrs[name] = value; }
  removeAttribute(name) { delete this.attrs[name]; }
  closest(selector) {
    for (let element = this; element; element = element.parent) {
      if (selector.split(',').some(value => {
        const rule = value.trim();
        if (rule === 'a[href]') return element.tag === 'a' && 'href' in element.attrs;
        return rule.startsWith('.') ? element.classes.includes(rule.slice(1)) : element.tag === rule;
      })) return element;
    }
    return null;
  }
  addEventListener(type, listener) { if (!this.listeners.has(type)) this.listeners.set(type, new Set()); this.listeners.get(type).add(listener); }
  removeEventListener(type, listener) { this.listeners.get(type)?.delete(listener); }
  dispatchEvent(event) { for (const listener of this.listeners.get(event.type) ?? []) listener(event); return true; }
  async fire(type, event = {}) {
    const complete = { type, target: this, isTrusted: true, preventDefault() {}, ...event };
    await Promise.all([...this.listeners.get(type) ?? []].map(listener => listener(complete)));
  }
  replaceChildren() {}
  focus() {}
  reset() {}
}
class FakeForm extends FakeElement { constructor() { super('form', { id: 'contact-form' }); } }
class FakeCustomEvent { constructor(type, options = {}) { this.type = type; Object.assign(this, options); } }
globalThis.Element = FakeElement;
globalThis.HTMLFormElement = FakeForm;
globalThis.CustomEvent = FakeCustomEvent;

function setup(path = '/servicios/cambio_de_cerradura') {
  globalThis.document = new FakeElement('document');
  document.baseURI = 'https://tucerrajerolocal.com/';
  const received = [];
  const cleanup = initContactTracking((name, payload) => received.push({ name, payload }), path);
  return { received, cleanup };
}
function click(element, properties = {}) { document.dispatchEvent({ type: 'click', target: element, button: 0, defaultPrevented: false, ...properties }); }
function link(href, parent) { return new FakeElement('a', { attrs: { href }, parent }); }

test('nested SVG phone clicks send only the four non-personal fields and a canonical path', () => {
  const { received, cleanup } = setup('/servicios/cambio_de_cerradura?email=private@example.com#private');
  const anchor = link('tel:+34600000000', new FakeElement('section', { classes: ['service-hero'] }));
  click(new FakeElement('path', { parent: new FakeElement('svg', { parent: anchor }) }));
  assert.deepEqual(received, [{ name: 'contact_phone_click', payload: {
    page_path: '/servicios/cambio_de_cerradura', placement: 'hero', contact_method: 'phone', service_context: 'cambio_de_cerradura',
  } }]);
  cleanup();
});

test('recognizes only contact protocols and exact HTTPS WhatsApp hosts without sending destinations', () => {
  const { received, cleanup } = setup('/');
  for (const href of ['mailto:private@example.com?body=PRIVATE', 'https://wa.me/34600000000?text=PRIVATE', 'https://api.whatsapp.com/send?phone=34600000000']) click(link(href));
  for (const href of ['/servicios/cambio_de_cerradura', '#formulario', 'https://wa.me.evil.example', 'https://example.com/?next=https://wa.me/', 'javascript:alert(1)']) click(link(href));
  assert.deepEqual(received.map(event => event.name), ['contact_email_click', 'contact_whatsapp_click', 'contact_whatsapp_click']);
  assert.ok(!JSON.stringify(received).includes('PRIVATE'));
  assert.ok(!JSON.stringify(received).includes('34600000000'));
  cleanup();
});

test('placements distinguish shared header/footer, all current heroes, contact page and inline CTAs', () => {
  const { received, cleanup } = setup('/presupuesto/contacto');
  click(link('tel:1', new FakeElement('header')));
  click(link('tel:1', new FakeElement('footer')));
  click(link('tel:1'));
  for (const hero of ['hero', 'service-hero', 'business-hero', 'local-hero', 'municipality-hero', 'municipal-masthead']) click(link('tel:1', new FakeElement('section', { classes: [hero] })));
  assert.deepEqual(received.map(event => event.payload.placement), ['header', 'footer', 'contact_page', 'hero', 'hero', 'hero', 'hero', 'hero', 'hero']);
  cleanup();
  const inline = setup('/blog/articulo');
  click(link('mailto:private@example.com', new FakeElement('section', { classes: ['final-cta'] })));
  assert.equal(inline.received[0].payload.placement, 'inline_cta');
  assert.equal(inline.received[0].payload.service_context, 'general');
  inline.cleanup();
});

test('initialization and cleanup are idempotent and no event is replayed after consent changes', () => {
  const first = setup('/');
  let allowed = false;
  const received = [];
  const cleanup = initContactTracking((...event) => { if (allowed) received.push(event); }, '/');
  click(link('tel:1'));
  assert.equal(first.received.length, 0);
  allowed = true;
  assert.equal(received.length, 0);
  click(link('tel:1'));
  assert.equal(received.length, 1);
  first.cleanup();
  click(link('tel:1'));
  assert.equal(received.length, 2);
  cleanup();
  cleanup();
  click(link('tel:1'));
  assert.equal(received.length, 2);
});

test('form events accept only the known form and statuses, never detail data or submit-button clicks', () => {
  const { received, cleanup } = setup('/presupuesto/contacto');
  const form = new FakeForm();
  for (const status of ['start', 'success', 'error', 'sending']) document.dispatchEvent(new FakeCustomEvent('tcl:contact-form', {
    target: form, detail: { status, email: 'private@example.com', message: 'PRIVATE' },
  }));
  document.dispatchEvent(new FakeCustomEvent('tcl:contact-form', { target: new FakeElement(), detail: { status: 'success' } }));
  document.dispatchEvent({ type: 'submit', target: form });
  click(new FakeElement('button', { parent: form }));
  assert.deepEqual(received.map(event => event.name), ['contact_form_start', 'contact_form_success', 'contact_form_error']);
  assert.ok(received.every(event => event.payload.contact_method === 'form' && Object.keys(event.payload).length === 4));
  assert.ok(!JSON.stringify(received).includes('PRIVATE'));
  cleanup();
});

test('invalid paths, cancelled clicks and tracker exceptions cannot leak data or interrupt navigation', () => {
  const { received, cleanup } = setup('//private@example.com');
  click(link('tel:1'), { defaultPrevented: true });
  click(link('tel:1'), { button: 2 });
  assert.equal(received.length, 0);
  click(link('tel:1'));
  assert.equal(received[0].payload.page_path, '/');
  cleanup();
  const stop = initContactTracking(() => { throw new Error('Provider failed'); }, '/');
  assert.doesNotThrow(() => click(link('tel:1')));
  stop();
});

const formSource = readFileSync(new URL('../src/scripts/contactForm.ts', import.meta.url), 'utf8').replace(/^import .*;\n/, '');
function formHarness(submitContact) {
  const form = new FakeForm();
  const parts = new Map();
  form.querySelector = selector => {
    if (!parts.has(selector)) parts.set(selector, new FakeElement());
    return parts.get(selector);
  };
  form.querySelector('button[type="submit"]').querySelector = () => new FakeElement();
  form.querySelector('#contact-errors').querySelector = () => new FakeElement();
  form.querySelector('#contact-name').value = 'Prueba local';
  form.querySelector('#contact-message').value = 'Solo pruebas; nunca enviar.';
  form.querySelector('#contact-phone').value = '600000000';
  form.querySelector('#contact-privacy').checked = true;
  const events = [];
  form.addEventListener('tcl:contact-form', event => events.push(event.detail));
  const context = { document: { querySelector: () => form }, CustomEvent: FakeCustomEvent, submitContact, validateContact: () => ({}) };
  const run = () => runInNewContext(`(() => { ${compile(formSource)} })();`, context);
  run();
  return { form, parts, events, run };
}

test('form start observes trusted interaction once per consultation without inspecting input values', async () => {
  const { form, parts, events, run } = formHarness(async () => {});
  const field = parts.get('#contact-name');
  Object.defineProperty(field, 'value', { get() { throw new Error('Tracking must not read input'); } });
  await form.fire('input', { target: field, isTrusted: false });
  assert.equal(events.length, 0);
  await form.fire('input', { target: field });
  await form.fire('change', { target: field });
  assert.deepEqual(JSON.parse(JSON.stringify(events)), [{ status: 'start' }]);
  run(); // Re-executing enhancement cannot attach duplicate listeners.
  await parts.get('[data-new-message]').fire('click');
  await form.fire('change', { target: field });
  assert.equal(events.length, 2);
});

test('success is emitted only after submission confirmation; rejected submission emits only error', async () => {
  let accept;
  const confirmed = new Promise(resolve => { accept = resolve; });
  const harness = formHarness(() => confirmed);
  const pending = harness.form.fire('submit');
  assert.equal(harness.events.length, 0);
  accept();
  await pending;
  assert.deepEqual(JSON.parse(JSON.stringify(harness.events)), [{ status: 'success' }]);
  await harness.form.fire('submit');
  assert.equal(harness.events.length, 1);
  const rejected = formHarness(async () => { throw new Error('Not confirmed'); });
  await rejected.form.fire('submit');
  assert.deepEqual(JSON.parse(JSON.stringify(rejected.events)), [{ status: 'error' }]);
});

test('the entire contact form carries the official explicit Clarity masking attribute', () => {
  const markup = readFileSync(new URL('../src/components/ContactForm.astro', import.meta.url), 'utf8');
  assert.match(markup, /<form\b[^>]*data-clarity-mask="true"[^>]*>/);
  assert.doesNotMatch(markup, /data-clarity-unmask/);
});
