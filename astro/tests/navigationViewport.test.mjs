import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const source = readFileSync(new URL('../src/scripts/navigationViewport.ts', import.meta.url), 'utf8');
const code = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText.replace('export function', 'function');

// Exercise queued viewport updates and input ordering. Real hit-testing and
// native activation are covered separately by the browser regression suite.
function harness({ width = 390, height = 568, bannerTop = 278, navTop = 92, hidden = false } = {}) {
  const callbacks = []; const scrolls = []; const observers = [];
  let scrollY = 0;
  class Element {
    constructor() { this.listeners = {}; this.isConnected = true; this.computed = {}; this.style = { removeProperty(name) { delete this[name.replace(/-([a-z])/g, (_, c) => c.toUpperCase())]; } }; }
    addEventListener(name, fn) { (this.listeners[name] ??= []).push(fn); }
    fire(name, event = {}) { for (const fn of this.listeners[name] ?? []) fn(event); }
    contains(node) { return node === this; }
    closest() { return null; }
    scrollIntoView(options) { this.scrolled = options; }
  }
  const banner = new Element(); banner.hidden = hidden;
  banner.computed = { display: 'grid', visibility: 'visible', opacity: '1' };
  banner.getBoundingClientRect = () => ({ top: bannerTop, bottom: height - 16, left: 16, right: width - 16, width: width - 32, height: height - 16 - bannerTop });
  const menu = new Element(); menu.scrollTop = 0;
  menu.computed = { paddingBottom: '16px', borderBottomWidth: '1px' };
  menu.getBoundingClientRect = () => ({ top: navTop + 46 - scrollY });
  const first = new Element();
  first.getBoundingClientRect = () => ({ bottom: navTop + 46 - scrollY + 88 });
  menu.querySelector = () => first;
  const group = new Element(); group.open = false; group.querySelector = () => menu;
  const navigation = new Element();
  navigation.getBoundingClientRect = () => ({ top: navTop - scrollY });
  navigation.querySelectorAll = () => [group];
  const document = new Element(); document.documentElement = new Element(); document.querySelector = () => banner;
  const window = new Element(); window.innerHeight = height; window.innerWidth = width;
  window.scrollBy = ({ top }) => { scrolls.push(top); scrollY += top; };
  class Observer { constructor(fn) { observers.push(fn); } observe() {} }
  runInNewContext(`${code}\ninitNavigationViewport(navigation);`, {
    navigation, document, window, HTMLElement: Element,
    getComputedStyle: element => element.computed,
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

test('RC2: a CSS-hidden banner with hidden=false never bounds menus or moves focus', () => {
  const h = harness();
  h.banner.computed.display = 'none';
  h.banner.getBoundingClientRect = () => ({ top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0 });
  h.open();
  const phone = new h.Element(); phone.getBoundingClientRect = () => ({ top: 41, bottom: 83, height: 42 });
  h.focus(phone);
  assert.equal(h.banner.hidden, false);
  assert.equal(h.menu.style.maxHeight, undefined);
  assert.equal(h.menu.style.scrollPaddingBlock, undefined);
  assert.equal(h.document.documentElement.style.scrollPaddingBottom, '');
  assert.equal(phone.scrolled, undefined);
  assert.equal(h.scrolls.length, 0);
});

test('RC2: unpainted or offscreen banners release existing constraints', () => {
  const changes = [
    h => { h.banner.computed.visibility = 'hidden'; },
    h => { h.banner.computed.visibility = 'collapse'; },
    h => { h.banner.computed.opacity = '0'; },
    h => { h.banner.getBoundingClientRect = () => ({ top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0 }); },
    h => { h.banner.getBoundingClientRect = () => ({ top: 600, bottom: 700, left: 16, right: 374, width: 358, height: 100 }); },
    h => { h.banner.getBoundingClientRect = () => ({ top: 278, bottom: 552, left: 400, right: 758, width: 358, height: 274 }); },
  ];
  for (const change of changes) {
    const h = harness(); h.open();
    assert.ok(h.menu.style.maxHeight);
    change(h); h.observers.forEach(fn => fn()); h.flush();
    assert.equal(h.menu.style.maxHeight, undefined);
    assert.equal(h.document.documentElement.style.scrollPaddingBottom, '');
  }
});

test('RC2: opacity transitions release and restore the measured banner reservation', () => {
  const h = harness(); h.open();
  h.banner.computed.opacity = '0'; h.banner.fire('transitionend'); h.flush();
  assert.equal(h.menu.style.maxHeight, undefined);
  assert.equal(h.document.documentElement.style.scrollPaddingBottom, '');
  h.banner.computed.opacity = '1'; h.banner.fire('transitioncancel'); h.flush();
  assert.equal(h.menu.style.maxHeight, '132px');
  assert.equal(h.document.documentElement.style.scrollPaddingBottom, '298px');
});

test('RC2: visual viewport intersection clamps reservation to its visible height', () => {
  const h = harness();
  h.window.visualViewport = { offsetTop: 300, offsetLeft: 0, width: 390, height: 268 };
  h.window.fire('resize'); h.flush();
  assert.equal(h.document.documentElement.style.scrollPaddingBottom, '268px');
  h.window.visualViewport.offsetTop = 560;
  h.window.fire('resize'); h.flush();
  assert.equal(h.document.documentElement.style.scrollPaddingBottom, '');
});

test('RC2: pointer focus never moves its target before activation, including queued touch focus', () => {
  for (const pointerType of ['mouse', 'touch', 'pen']) {
    for (const focusAfterUp of [false, true]) {
      const h = harness();
      const control = new h.Element(); control.getBoundingClientRect = () => ({ top: 450, bottom: 495, height: 45 });
      h.document.fire('pointerdown', { pointerId: 1, pointerType });
      if (!focusAfterUp) {
        h.focus(control); // A frame passes while the pointer is still down.
        assert.equal(control.scrolled, undefined);
      }
      h.document.fire('pointerup', { pointerId: 1, pointerType });
      h.document.fire('focusin', { target: control });
      h.flush();
      assert.equal(control.scrolled, undefined);
      h.document.fire('keydown', { key: 'Tab' });
      h.focus(control);
      assert.equal(control.scrolled.block, 'nearest');
    }
  }
});

test('RC2: pointerdown discards queued focus and cancellation preserves subsequent keyboard access', () => {
  const h = harness();
  const control = new h.Element(); control.getBoundingClientRect = () => ({ top: 450, bottom: 495, height: 45 });
  h.document.fire('focusin', { target: control });
  h.document.fire('pointerdown', { pointerId: 1 });
  h.document.fire('pointercancel', { pointerId: 1 });
  h.flush();
  assert.equal(control.scrolled, undefined);
  // A quick Tab after pointerup also wins over its still-pending frame.
  h.document.fire('pointerdown', { pointerId: 2 });
  h.document.fire('pointerup', { pointerId: 2 });
  h.document.fire('keydown', { key: 'Tab' });
  h.focus(control);
  assert.equal(control.scrolled.block, 'nearest');
});

test('RC2: additional touch pointers and a lost window focus cannot leave focus handling stuck', () => {
  const h = harness();
  const control = new h.Element(); control.getBoundingClientRect = () => ({ top: 450, bottom: 495, height: 45 });
  h.document.fire('pointerdown', { pointerId: 1, pointerType: 'touch' });
  h.document.fire('pointerdown', { pointerId: 2, pointerType: 'touch' });
  h.document.fire('pointerup', { pointerId: 1, pointerType: 'touch' });
  h.flush(); h.focus(control);
  assert.equal(control.scrolled, undefined);
  // Releasing outside the window may not deliver the remaining pointerup.
  h.window.fire('blur');
  h.document.fire('keydown', { key: 'Tab' });
  h.focus(control);
  assert.equal(control.scrolled.block, 'nearest');
});
