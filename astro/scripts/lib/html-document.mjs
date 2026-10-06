import { parse, walkSync, ELEMENT_NODE, TEXT_NODE } from 'ultrahtml';
import { decodeHTML, decodeHTMLAttribute } from 'entities';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

// Reuse Astro's installed HTML parser; do not treat scripts, comments or escaped
// examples as markup. This module runs at build/test time, never in the browser.
export function inspectDocument(html) {
  const elements = [];
  const textOf = node => node.type === TEXT_NODE ? node.value : (node.children ?? []).map(textOf).join('');
  walkSync(parse(html), node => {
    if (node.type !== ELEMENT_NODE) return;
    const name = node.name.toLowerCase();
    elements.push({
      name,
      attributes: Object.fromEntries(Object.entries(node.attributes).map(([key, value]) => [key.toLowerCase(), decodeHTMLAttribute(value)])),
      text: ['script', 'style'].includes(name) ? textOf(node) : decodeHTML(textOf(node)),
    });
  });
  const ids = new Map();
  for (const element of elements) {
    const id = element.attributes.id;
    if (id !== undefined) ids.set(id, [...(ids.get(id) ?? []), element]);
  }
  return { elements, ids, headings: elements.filter(element => /^h[1-6]$/.test(element.name)) };
}

export function validateDocumentStructure(html) {
  const document = typeof html === 'string' ? inspectDocument(html) : html;
  const errors = [];
  const h1s = document.headings.filter(heading => heading.name === 'h1');
  if (h1s.length !== 1) errors.push(`Se exige un único H1; encontrados ${h1s.length}.`);
  for (const [id, elements] of document.ids) {
    if (elements.length > 1) errors.push(`ID duplicado: "${id}" (${elements.length}).`);
  }
  return errors;
}

export async function readBuiltDocuments(directory) {
  const documents = [];
  async function visit(folder) {
    for (const entry of await readdir(folder, { withFileTypes: true })) {
      const file = path.join(folder, entry.name);
      if (entry.isDirectory()) await visit(file);
      else if (entry.name.endsWith('.html')) {
        const relative = path.relative(directory, file).split(path.sep).join('/');
        const route = relative === 'index.html' ? '/' : `/${relative.slice(0, -5)}`;
        const html = await readFile(file, 'utf8');
        documents.push({ file, route, html, ...inspectDocument(html) });
      }
    }
  }
  await visit(directory);
  return documents.sort((a, b) => a.route.localeCompare(b.route));
}
