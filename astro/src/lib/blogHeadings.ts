import { parse, renderSync, walkSync, ELEMENT_NODE, type DocumentNode, type ElementNode } from 'ultrahtml';
import { decodeHTMLAttribute as decode } from 'entities';
export const articleAnchor = (id: string): string => `articulo-${id}`;

/** Inspect the rendered body, including raw HTML and output from MDX components. */
export function prepareArticleBody(html: string, articleId: string): string {
  const document: DocumentNode = parse(html);
  const elements: ElementNode[] = [];
  const ids = new Set<string>();
  walkSync(document, node => {
    if (node.type !== ELEMENT_NODE) return;
    if (node.name.toLowerCase() === 'h1') throw new Error(`${articleId}: el H1 ya lo genera el layout; comienza el cuerpo con H2.`);
    elements.push(node);
    if (!Object.hasOwn(node.attributes, 'id')) return;
    const id = decode(node.attributes.id!);
    if (ids.has(id)) throw new Error(`${articleId}: ID duplicado en el cuerpo del artículo: ${id}`);
    ids.add(id);
  });
  const idReferences = new Set(['for', 'aria-labelledby', 'aria-describedby', 'aria-controls', 'aria-owns', 'aria-details', 'headers', 'list']);
  for (const element of elements) {
    for (const [name, value] of Object.entries(element.attributes)) {
      if (name === 'id') element.attributes[name] = articleAnchor(value);
      else if (idReferences.has(name)) element.attributes[name] = value.split(/\s+/).map(id => ids.has(decode(id)) ? articleAnchor(id) : id).join(' ');
      else if ((name === 'href' || name === 'xlink:href') && value.startsWith('#')) {
        let target: string;
        try { target = decodeURIComponent(decode(value.slice(1))); } catch { continue; }
        if (ids.has(target)) element.attributes[name] = `#${articleAnchor(value.slice(1))}`;
      } else {
        // Preserve SVG/CSS references when an editorial component supplies IDs.
        element.attributes[name] = value.replace(/url\(#([^)]*)\)/g, (original, id: string) => ids.has(decode(id)) ? `url(#${articleAnchor(id)})` : original);
      }
    }
  }
  return renderSync(document);
}
