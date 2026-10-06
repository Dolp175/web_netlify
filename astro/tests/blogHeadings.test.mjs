import assert from 'node:assert/strict';
import test from 'node:test';
import { articleAnchor, prepareArticleBody } from '../src/lib/blogHeadings.ts';

test('el cuerpo editorial usa namespace y conserva las anclas del índice y los enlaces internos', () => {
  const body = prepareArticleBody('<h2 id="contenido">Contenido</h2><h3 id="otra">Otra sección</h3><a href="#contenido">Inicio</a><a href="#contacto">Contacto</a>', 'prueba');
  assert.match(body, /id="articulo-contenido"/);
  assert.match(body, /href="#articulo-contenido"/);
  assert.match(body, /href="#contacto"/);
  assert.equal(articleAnchor('contenido'), 'articulo-contenido');
});

test('rechaza H1 explícitos o emitidos por MDX en lugar de confiar solo en headings del renderer', () => {
  for (const html of ['<h1>HTML</h1>', '<section><H1>Componente</H1></section>']) {
    assert.throws(() => prepareArticleBody(html, 'prueba'), /el H1 ya lo genera el layout/);
  }
  assert.doesNotThrow(() => prepareArticleBody('<pre>&lt;h1&gt;Ejemplo&lt;/h1&gt;</pre><script type="application/json">{"ejemplo":"<h1>"}</script>', 'prueba'));
});

test('rechaza IDs duplicados incluso con codificaciones HTML equivalentes', () => {
  for (const html of ['<h2 id="mismo">Uno</h2><p id="mismo">Dos</p>', '<h2 id="a&#38;b">Uno</h2><p id="a&amp;b">Dos</p>']) {
    assert.throws(() => prepareArticleBody(html, 'prueba'), /ID duplicado/);
  }
});

test('preserva relaciones ARIA y SVG al mover los IDs al namespace editorial', () => {
  const body = prepareArticleBody('<h2 id="titulo">Título</h2><div aria-labelledby="titulo exterior"><svg><defs><clipPath id="clip"></clipPath></defs><path clip-path="url(#clip)"></path></svg></div>', 'prueba');
  assert.match(body, /aria-labelledby="articulo-titulo exterior"/);
  assert.match(body, /clip-path="url\(#articulo-clip\)"/);
});
