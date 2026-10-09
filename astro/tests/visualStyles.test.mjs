import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const style = file => source(file).match(/<style(?:\s[^>]*)?>([\s\S]*?)<\/style>/)[1];
function declarations(css, selector) {
  const rule = [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .find(([, selectors]) => selectors.trim() === selector);
  assert.ok(rule, `Missing CSS rule: ${selector}`);
  return Object.fromEntries(rule[2].split(';').filter(value => value.includes(':')).map(value => {
    const colon = value.indexOf(':');
    return [value.slice(0, colon).trim(), value.slice(colon + 1).trim()];
  }));
}
function luminance(hex) {
  let value = hex.replace('#', '');
  if (value.length === 3) value = [...value].map(char => char + char).join('');
  assert.match(value, /^[0-9a-f]{6}$/i);
  return [0.2126, 0.7152, 0.0722].reduce((sum, weight, index) => {
    const channel = parseInt(value.slice(index * 2, index * 2 + 2), 16) / 255;
    return sum + weight * (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  }, 0);
}
function contrast(first, second) {
  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test('V01: normal form borders contrast at least 3:1 against both actual adjacent backgrounds', () => {
  const fields = declarations(style('src/components/ContactForm.astro'), 'input, textarea');
  const surface = declarations(style('src/pages/presupuesto/contacto.astro'), '.form-surface');
  const border = fields.border.match(/#[0-9a-f]{3,6}\b/i)?.[0];
  assert.ok(border, 'Expected a solid color for the normal field border');
  for (const background of [fields.background, surface.background]) {
    assert.ok(contrast(border, background) >= 3, `${border} against ${background} must reach 3:1`);
    // Reproduces the original regression; a passing calculation must reject it.
    assert.ok(contrast('#9cabbd', background) < 3);
  }
});

test('V02: desktop TOC is bounded by viewport height with scroll and an unclipped focus outline', () => {
  const css = style('src/components/blog/ArticleToc.astro');
  const desktopStart = css.indexOf('@media (min-width: 1040px)');
  assert.ok(desktopStart >= 0);
  const mobile = declarations(css.slice(0, desktopStart), '.article-toc');
  assert.equal(mobile.position, undefined, 'Tablet/mobile TOC must remain in document flow');
  assert.equal(mobile['max-height'], undefined, 'Do not constrain the inline mobile TOC');
  assert.equal(mobile['overflow-y'], undefined);
  const desktop = css.slice(desktopStart);
  const toc = declarations(desktop, '.article-toc');
  assert.equal(toc.position, 'sticky');
  assert.equal(toc['overflow-y'], 'auto');
  const cap = toc['max-height'].match(/^calc\(100dvh - ([\d.]+)rem - var\(--consent-banner-space, 0px\)\)$/);
  assert.ok(cap, 'Sticky TOC must retain a dynamic-viewport maximum height');
  const top = Number.parseFloat(toc.top);
  assert.ok(Number(cap[1]) > top, 'Leave room below the scrollport as well as its sticky top');
  const focus = declarations(desktop, 'a:focus-visible');
  assert.ok(Number.parseFloat(focus['outline-offset']) < 0, 'Focus must fit inside the scrollport');
  // Geometry, all 13 links and real Tab scrolling are checked in the browser fixture.
});
