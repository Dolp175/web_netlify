import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const source = readFileSync(new URL('../src/scripts/navigationViewport.ts', import.meta.url), 'utf8');
const code = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText.replace('export function', 'function');

// Exercise the presentation coordinator; browser geometry/focus is verified
// separately in the 25-link keyboard runs. No consent or provider API is faked.
function harness({ height = 568, bannerTop = 278, navTop = 92, hidden = false } = {}) {
  const callbacks = []; const scrolls = []; const observers = [];
  let scrollY = 0;
  class Element {
    constructor() { this.listeners = {}; this.isConnected = true; this.style = { removeProperty(name) { delete this[name.replace(/-([a-z])/g, (_, c) => c.toUpperCase())]; } }; }
    addEventListener(name, fn) { (this.listeners[name] ??= []).push(fn); }
    fire(name, event = {}) { for (const fn of this.listeners[name] ?? []) fn(event); }
    contains(node) { return node === this; }
    closest() { return null; }
    scrollIntoView(options) { this.scrolled = options; }
  }
  const banner = new Element(); banner.hidden = hidden;
  banner.getBoundingClientRect = () => ({ top: bannerTop, bottom: height - 16 });
  const menu = new Element(); menu.scrollTop = 0;
  menu.getBoundingClientRect = () => ({ top: navTop + 46 - scrollY });
  const first = new Element();
  first.getBoundingClientRect = () => ({ bottom: navTop + 46 - scrollY + 88 });
  menu.querySelector = () => first;
  const group = new Element(); group.open = false; group.querySelector = () => menu;
  const navigation = new Element();
  navigation.getBoundingClientRect = () => ({ top: navTop - scrollY });
  navigation.querySelectorAll = () => [group];
  const document = new Element(); document.documentElement = new Element(); document.querySelector = () => banner;
  const window = new Element(); window.innerHeight = height;
  window.scrollBy = ({ top }) => { scrolls.push(top); scrollY += top; };
  class Observer { constructor(fn) { observers.push(fn); } observe() {} }
  runInNewContext(`${code}\ninitNavigationViewport(navigation);`, {
    navigation, document, window, HTMLElement: Element,
    getComputedStyle: () => ({ paddingBottom: '16px', borderBottomWidth: '1px' }),
    ResizeObserver: Observer, MutationObserver: Observer,
    requestAnimationFrame(fn) { callbacks.push(fn); return callbacks.length; },
  });
  const flush = () => { while (callbacks.length) callbacks.shift()(); };
  flush();
  return { banner, menu, group, navigation, document, window, scrolls, observers, flush,
    open() { group.open = true; group.fire('toggle'); flush(); },
    focus(element) { document.fire('focusin', { target: element }); flush(); }, Element };
}

test('V03: menu is bounded above the measured banner in 320 and 390 viewports', () => {
  for (const [height, bannerTop] of [[568, 278], [844, 573]]) {
    const h = harness({ height, bannerTop }); h.open();
    assert.equal(h.menu.getBoundingClientRect().top + parseFloat(h.menu.style.maxHeight), bannerTop - 8);
    assert.equal(h.scrolls.length, 0);
    assert.equal(h.menu.style.scrollPaddingBlock, '8px');
  }
});

test('V03: short landscape makes room for a complete first row before bounding the menu', () => {
  const h = harness({ height: 390, bannerTop: 214.45, navTop: 93.375 }); h.open();
  assert.equal(h.scrolls.length, 1);
  assert.ok(h.scrolls[0] > 40 && h.scrolls[0] < 50);
  assert.ok(parseFloat(h.menu.style.maxHeight) >= 113);
  assert.equal(h.menu.getBoundingClientRect().top + parseFloat(h.menu.style.maxHeight), 206.45);
  assert.ok(h.navigation.getBoundingClientRect().top >= 8);
});

test('V03: hiding the banner restores original menu styles without reserved scroll padding', () => {
  const h = harness(); h.open(); h.banner.hidden = true; h.observers.forEach(fn => fn()); h.flush();
  assert.equal(h.menu.style.maxHeight, undefined);
  assert.equal(h.menu.style.scrollPaddingBlock, undefined);
  assert.equal(h.document.documentElement.style.scrollPaddingBottom, '');
  assert.equal(h.group.open, true);
});

test('V03: resizing/scrolling recomputes geometry and closing releases the menu constraint', () => {
  const h = harness(); h.open();
  h.menu.getBoundingClientRect = () => ({ top: 100 });
  h.window.fire('scroll'); h.flush();
  assert.equal(h.menu.style.maxHeight, '170px');
  h.group.open = false; h.group.fire('toggle'); h.flush();
  assert.equal(h.menu.style.maxHeight, undefined);
});

test('V03: covered page focus is revealed; banner and modal focus remain untouched', () => {
  const h = harness();
  const field = new h.Element(); field.getBoundingClientRect = () => ({ top: 450, bottom: 495, height: 45 });
  h.focus(field); assert.equal(field.scrolled.block, 'nearest');
  h.focus(h.banner); assert.equal(h.banner.scrolled, undefined);
  const modal = new h.Element(); modal.closest = () => ({});
  h.focus(modal); assert.equal(modal.scrolled, undefined);
  h.banner.hidden = true; field.scrolled = undefined; h.focus(field);
  assert.equal(field.scrolled, undefined);
});
