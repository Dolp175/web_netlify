import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';
import { businessSchemaContract as contract, schemaStructure, validateBusinessSchemas } from '../scripts/lib/business-schema-validation.mjs';
import { inspectDocument } from '../scripts/lib/html-document.mjs';
import { validateBuiltSite as validateArtifact } from '../scripts/validate-built-site.mjs';
import siteOutput from '../integrations/site-output.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const centroPath = path.join(root, 'src/data/centro');
const site = contract.identity.url;
const moduleUrls = new Map();
async function loadTypeScript(filename) {
  filename = path.resolve(root, filename);
  if (!moduleUrls.has(filename)) {
    let source = await readFile(filename, 'utf8');
    const ast = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true);
    const imports = ast.statements.filter(node => ts.isImportDeclaration(node) && node.importClause?.phaseModifier !== ts.SyntaxKind.TypeKeyword && ts.isStringLiteral(node.moduleSpecifier));
    for (const node of imports.reverse()) {
      const specifier = node.moduleSpecifier.text;
      assert.ok(specifier.startsWith('.'), 'Los datos comerciales solo deben depender de módulos locales.');
      const imported = path.resolve(path.dirname(filename), specifier.replace(/\.js$/, '.ts'));
      const url = await loadTypeScript(path.extname(imported) ? imported : `${imported}.ts`);
      source = source.slice(0, node.moduleSpecifier.getStart(ast)) + JSON.stringify(url) + source.slice(node.moduleSpecifier.end);
    }
    const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } }).outputText;
    moduleUrls.set(filename, `data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
  }
  return moduleUrls.get(filename);
}

const readModule = async filename => import(await loadTypeScript(filename));
const provider = () => ({ '@type': 'Organization', '@id': contract.providerId, ...structuredClone(contract.identity) });
function schemasFor(route) {
  const entities = contract.routes[route].map(({ type, id, ...properties }) => {
    if (type === 'Organization') return provider();
    return { '@type': type, ...(id === null ? {} : { '@id': id }), ...structuredClone(properties) };
  });
  return entities.length === 1 ? [{ '@context': 'https://schema.org', ...entities[0] }] : [{ '@context': 'https://schema.org', '@graph': entities }];
}
const jsonDocument = (route, schemas) => ({ route, ...inspectDocument(schemas.map(schema => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`).join('')) });
const parseSchemas = document => document.elements.filter(element => element.name === 'script' && element.attributes.type === 'application/ld+json').map(element => JSON.parse(element.text));
const entitiesFor = schemas => schemas.flatMap(schema => schema['@graph'] ?? [schema]);

test('business: Organization central conserva identidad y canales sin dirección ni horario de establecimiento', async () => {
  const { business } = await readModule('src/data/business.ts');
  const { businessOrganization, businessProvider, serviceHours } = await readModule('src/data/businessSchema.ts');
  assert.deepEqual(businessOrganization, provider());
  assert.equal(businessProvider, businessOrganization, 'El alias de proveedor debe ser la misma identidad.');
  assert.deepEqual(serviceHours, contract.serviceHours);
  assert.equal(business.name, contract.identity.name);
  assert.equal(business.phone, '611 754 389');
  assert.equal(business.phoneHref, 'tel:+34611754389');
  assert.equal(business.whatsappHref, 'https://wa.me/34611754389');
  assert.equal(business.hours, 'Todos los días, de 7:00 a 24:00');
  for (const key of ['telephone', 'email', 'url']) assert.deepEqual(business[key], contract.identity[key]);
  assert.equal(business.logo, contract.identity.logo);
  assert.equal(business.id, contract.providerId);
  assert.equal(business.openingHoursSpecification[0].closes, '24:00', 'El horario corporativo visible no se modifica.');
  assert.deepEqual(Object.keys(businessOrganization).sort(), ['@id', '@type', ...Object.keys(contract.identity)].sort());
});

test('contacto: email, ruta, endpoints y vínculo de identidad permanecen intactos', async () => {
  const { contact, contactSchema } = await readModule('src/data/contact.ts');
  for (const [key, value] of Object.entries(contract.contact)) assert.equal(contact[key], value, key);
  assert.deepEqual(validateBusinessSchemas([contactSchema], contract.contact.path), []);
  assert.equal(contactSchema['@graph'].find(node => node['@type'] === 'ContactPage').mainEntity['@id'], contract.providerId);
  assert.equal(contactSchema['@graph'].some(node => node['@type'] === 'Service'), false);
});

test('contrato F16: 54 bloques, una identidad, 52 Service, 46 áreas locales y breadcrumbs conservados', () => {
  assert.equal(Object.keys(contract.routes).length, 54);
  const entities = Object.values(contract.routes).flat();
  const organizations = entities.filter(entity => entity.type === 'Organization');
  assert.equal(organizations.length, 54);
  assert.deepEqual([...new Set(organizations.map(entity => entity.id))], [contract.providerId]);
  assert.equal(entities.filter(entity => entity.type === 'Service').length, 52);
  assert.equal(entities.filter(entity => entity.type === 'BreadcrumbList').length, 48);
  assert.equal(entities.filter(entity => entity.type === 'WebPage').length, 47);
  assert.equal(entities.filter(entity => entity.type === 'ContactPage').length, 1);
  assert.equal(entities.filter(entity => entity.type === 'City' || entity.type === 'AdministrativeArea').length, 46);
  assert.equal(Object.keys(contract.routes).filter(route => route.startsWith('/zonas/')).length, 21);
  assert.equal(Object.keys(contract.routes).filter(route => route.startsWith('/municipios/')).length, 25);
  assert.deepEqual(contract.routes['/'], [{ type: 'Organization', id: contract.providerId }]);
});

test('productores TypeScript: los 29 schemas reales conservan identidad, tipos, IDs y cobertura', async () => {
  const checked = new Set();
  for (const filename of await readdir(path.join(root, 'src/data'))) {
    if (!filename.endsWith('.ts')) continue;
    const source = await readFile(path.join(root, 'src/data', filename), 'utf8');
    if (!/["']@context["']/.test(source)) continue;
    for (const value of Object.values(await readModule(`src/data/${filename}`))) {
      if (!value || typeof value !== 'object') continue;
      const schema = value.schema ?? (value['@context'] ? value : undefined);
      if (!schema) continue;
      const canonical = value.canonical ?? schema['@graph']?.find(entity => ['WebPage', 'ContactPage'].includes(entity['@type']))?.url;
      assert.ok(canonical, `Schema sin ruta identificable: ${filename}`);
      const route = new URL(canonical).pathname;
      const parsed = parseSchemas(jsonDocument(route, [schema]));
      assert.deepEqual(validateBusinessSchemas(parsed, route), [], `${filename}: ${route}`);
      checked.add(route);
    }
  }
  // Home and the other 24 municipal schemas are composed in Astro; the existing
  // validateBuiltSite stage checks their real generated HTML after the build.
  assert.equal(checked.size, 29);
});

test('JSON-LD: parser HTML y contrato aceptan home, cobertura local, servicios y contacto', () => {
  for (const route of Object.keys(contract.routes)) {
    const schemas = parseSchemas(jsonDocument(route, schemasFor(route)));
    assert.deepEqual(schemaStructure(schemas), contract.routes[route], route);
    assert.deepEqual(validateBusinessSchemas(schemas, route), [], route);
  }
  const editorial = [{ '@type': 'BlogPosting', author: { '@type': 'Organization', name: contract.identity.name, url: `${site}/` }, publisher: { '@type': 'Organization', name: contract.identity.name, url: `${site}/` } }];
  assert.deepEqual(validateBusinessSchemas(editorial, '/blog/ejemplo'), []);
  assert.match(validateBusinessSchemas([], '/').join('\n'), /Contrato de schema alterado/);
});

test('schema: detecta cambios de nombre, teléfono, correo, logo, URL, descripción e ID comercial', () => {
  const route = '/municipios/loeches';
  for (const key of [...Object.keys(contract.identity), '@id']) {
    const schemas = schemasFor(route);
    schemas[0]['@graph'][0][key] = 'valor cambiado';
    assert.match(validateBusinessSchemas(schemas, route).join('\n'), /Identidad comercial incoherente|@id comercial incoherente/, key);
  }
});

test('schema: rechaza direcciones completas/parciales y geolocalización también fuera del proveedor', () => {
  for (const [key, value] of Object.entries({ address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' }, streetAddress: 'Otra calle', postalCode: '00000', geo: { '@type': 'GeoCoordinates' }, hasMap: 'https://maps.example', latitude: 40, longitude: -3, description: 'Calle Cactus 26', name: 'Juan Pantoja 21', text: '28039 Madrid' })) {
    const schemas = schemasFor('/municipios/loeches');
    schemas[0]['@graph'].push({ '@type': 'Place', [key]: value });
    assert.match(validateBusinessSchemas(schemas, '/municipios/loeches').join('\n'), /Domicilio privado o geolocalización/, key);
  }
  assert.match(validateBusinessSchemas([{ '@type': 'PostalAddress', addressLocality: 'Madrid' }], '/blog/ejemplo').join('\n'), /Domicilio privado o geolocalización/);
});

test('schema: bloquea ProfessionalService, Locksmith, LocalBusiness y tipos múltiples ambiguos', () => {
  for (const type of ['ProfessionalService', 'Locksmith', 'LocalBusiness', 'HomeAndConstructionBusiness', 'Store', ['Organization', 'Locksmith'], ['Organization', 'Service']]) {
    const schemas = schemasFor('/');
    schemas[0]['@type'] = type;
    assert.match(validateBusinessSchemas(schemas, '/').join('\n'), /Tipo comercial inesperado/, JSON.stringify(type));
  }
  assert.match(validateBusinessSchemas([{ '@type': 'Locksmith', name: 'Sucursal inventada' }], '/blog/ejemplo').join('\n'), /Tipo de establecimiento no permitido/);
});

test('schema: una sola entidad global y ningún domicilio, sucursal, reseña o ubicación comercial', () => {
  for (const [key, value] of Object.entries({ containedInPlace: { '@type': 'City', name: 'Madrid' }, location: 'Madrid', hasPOS: {}, branchOf: { '@id': contract.providerId }, department: { '@type': 'Organization' }, subOrganization: {}, review: {}, reviews: [], aggregateRating: { ratingValue: 5 } })) {
    const schemas = schemasFor('/');
    schemas[0][key] = value;
    assert.match(validateBusinessSchemas(schemas, '/').join('\n'), /Ubicación comercial no permitida|Reseñas o sucursales no respaldadas/, key);
  }
  const duplicate = schemasFor('/municipios/loeches');
  duplicate[0]['@graph'].push(provider());
  assert.match(validateBusinessSchemas(duplicate, '/municipios/loeches').join('\n'), /Contrato de schema alterado/);
  const hours = schemasFor('/');
  hours[0].openingHoursSpecification = structuredClone(contract.serviceHours);
  assert.match(validateBusinessSchemas(hours, '/').join('\n'), /horario debe pertenecer a Service/);
  const regionalBusiness = schemasFor('/');
  regionalBusiness[0].areaServed = { '@type': 'City', name: 'Madrid' };
  assert.match(validateBusinessSchemas(regionalBusiness, '/').join('\n'), /areaServed debe permanecer en el servicio local/);
});

test('schema: cada Service conserva proveedor por referencia, identidad propia, horario y descripción', () => {
  const route = '/servicios/apertura_de_puerta';
  for (const mutate of [
    service => { service.provider = provider(); },
    service => { service.provider = { '@id': `${site}/#otro` }; },
    service => { delete service.hoursAvailable; },
    service => { service.hoursAvailable[0].closes = '24:00'; },
    service => { service.hoursAvailable[0].opens = '00:00:00'; },
    service => { service.hoursAvailable[0].dayOfWeek.pop(); },
    service => { service.description = ''; },
    service => { delete service.areaServed; },
    service => { service['@id'] = contract.providerId; },
    service => { service.url = `${site}/servicios/otro`; },
    service => { service['@type'] = ['Service', 'Organization']; },
  ]) {
    const schemas = schemasFor(route);
    mutate(entitiesFor(schemas).find(entity => entity['@type'] === 'Service'));
    assert.match(validateBusinessSchemas(schemas, route).join('\n'), /Service|Tipo de servicio ambiguo/);
  }
});

test('schema: cobertura contextual y breadcrumbs completos se conservan sin sucursales locales', () => {
  const cases = [
    ['/municipios/loeches', schemas => { schemas[0]['@graph'][2].areaServed = { '@id': `${site}/zonas/centro#distrito` }; }],
    ['/municipios/loeches', schemas => { schemas[0]['@graph'][1].containsPlace.pop(); }],
    ['/municipios/loeches', schemas => { schemas[0]['@graph'][1].name = 'Otra ciudad'; }],
    ['/zonas/arganzuela', schemas => { delete schemas[0]['@graph'][1].containsPlace[5].alternateName; }],
    ['/presupuesto/contacto', schemas => { schemas[0]['@graph'][1].mainEntity['@id'] = `${site}/#otro`; }],
    ['/municipios/loeches', schemas => { schemas[0]['@graph'][4].itemListElement[1].item = `${site}/otro`; }],
    ['/municipios/loeches', schemas => { schemas[0]['@graph'][4].itemListElement[2].name = 'Otra ciudad'; }],
  ];
  for (const [route, mutate] of cases) {
    const schemas = schemasFor(route);
    mutate(schemas);
    assert.match(validateBusinessSchemas(schemas, route).join('\n'), /Contrato de schema alterado/, route);
  }
  assert.match(validateBusinessSchemas([], '/presupuesto/contacto').join('\n'), /Contrato de schema alterado/);
  assert.deepEqual(validateBusinessSchemas(schemasFor('/zonas/centro'), '/zonas/centro'), [], 'containedInPlace geográfico sigue permitido.');
});

const validateBuiltSite = directory => validateArtifact(directory, site, {
  publishedRoutes: { version: 1, routes: ['/presupuesto/contacto'], redirects: [] },
});

async function builtFixture(t, schemas) {
  const directory = await mkdtemp(path.join(tmpdir(), 'tcl-business-schema-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const route = '/presupuesto/contacto';
  const filename = path.join(directory, `${route.slice(1)}.html`);
  const html = json => `<!doctype html><html><head><title>Contacto</title><meta name="description" content="Contacto de prueba"><link rel="canonical" href="${site}${route}"><script type="application/ld+json">${json}</script></head><body><main><h1>Contacto</h1></main></body></html>`;
  await mkdir(path.dirname(filename), { recursive: true });
  await writeFile(filename, html(JSON.stringify(schemas[0])));
  const logo = path.join(directory, new URL(contract.identity.logo).pathname.slice(1));
  await mkdir(path.dirname(logo), { recursive: true });
  await writeFile(logo, 'asset de prueba');
  const integration = siteOutput();
  integration.hooks['astro:config:done']({ config: { site } });
  await integration.hooks['astro:build:done']({ dir: pathToFileURL(`${directory}${path.sep}`) });
  return { directory, filename, html };
}

test('validador existente: admite fixture parcial y rechaza identidad, contrato y JSON-LD inválidos', async t => {
  const schemas = schemasFor('/presupuesto/contacto');
  const { directory, filename, html } = await builtFixture(t, schemas);
  assert.deepEqual(await validateBuiltSite(directory), { pages: 1, sitemapUrls: 1 });
  schemas[0]['@graph'][0].email = 'otro@example.com';
  await writeFile(filename, html(JSON.stringify(schemas[0])));
  await assert.rejects(validateBuiltSite(directory), /Identidad comercial incoherente:[^\n]*email/);
  await writeFile(filename, html('{"@type":'));
  await assert.rejects(validateBuiltSite(directory), /JSON-LD inválido/);
  await writeFile(filename, html('{}'));
  await assert.rejects(validateBuiltSite(directory), /Contrato de schema alterado/);
});

// This guard follows static bindings (including namespace aliases), not arbitrary
// computed strings or runtime code. TypeScript symbols keep local shadowing valid.
function centroProviderDependencies(source, filename) {
  const ast = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const host = ts.createCompilerHost({ noLib: true });
  host.getSourceFile = file => file === filename ? ast : undefined;
  const checker = ts.createProgram([filename], { noLib: true, noResolve: true }, host).getTypeChecker();
  const namespaces = new Set();
  const errors = [];
  const nodes = [];
  const walk = node => { nodes.push(node); ts.forEachChild(node, walk); };
  walk(ast);
  const isCentro = node => node && ts.isStringLiteralLike(node) && node.text.startsWith('.')
    && path.resolve(path.dirname(filename), node.text).replace(/\.(?:[cm]?[jt]s|astro)$/, '') === centroPath;
  const keyOf = node => ts.isIdentifier(node) || ts.isStringLiteralLike(node) ? node.text : undefined;
  const unwrap = node => {
    while (node && (ts.isParenthesizedExpression(node) || ts.isAwaitExpression(node) || ts.isAsExpression(node) || ts.isNonNullExpression(node))) node = node.expression;
    return node;
  };
  const isNamespace = expression => {
    const node = unwrap(expression);
    return Boolean(node && (ts.isIdentifier(node) && namespaces.has(checker.getSymbolAtLocation(node))
      || ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && isCentro(node.arguments[0])));
  };
  const addNamespace = name => {
    if (name && ts.isIdentifier(name)) {
      const symbol = checker.getSymbolAtLocation(name);
      if (symbol) namespaces.add(symbol);
    }
  };
  const report = node => errors.push(`${filename}:${ast.getLineAndCharacterOfPosition(node.getStart(ast)).line + 1}: dependencia de centroProvider`);
  for (const node of nodes) {
    if (ts.isImportDeclaration(node) && isCentro(node.moduleSpecifier)) {
      const bindings = node.importClause?.namedBindings;
      if (bindings && ts.isNamespaceImport(bindings)) addNamespace(bindings.name);
      if (bindings && ts.isNamedImports(bindings)) for (const specifier of bindings.elements) if (keyOf(specifier.propertyName ?? specifier.name) === 'centroProvider') report(specifier);
    }
    if (ts.isExportDeclaration(node) && isCentro(node.moduleSpecifier)) {
      if (node.exportClause && ts.isNamedExports(node.exportClause)) {
        for (const specifier of node.exportClause.elements) if (keyOf(specifier.propertyName ?? specifier.name) === 'centroProvider') report(specifier);
      }
    }
  }
  // A finite pass reaches a fixed point for ordinary const aliases and dynamic callbacks.
  let previousSize;
  do {
    previousSize = namespaces.size;
    for (const node of nodes) {
      if (ts.isVariableDeclaration(node) && isNamespace(node.initializer)) addNamespace(node.name);
      if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === 'then' && isNamespace(node.expression.expression)) {
        const callback = node.arguments[0];
        if (callback && (ts.isArrowFunction(callback) || ts.isFunctionExpression(callback))) addNamespace(callback.parameters[0]?.name);
      }
    }
  } while (namespaces.size > previousSize);
  const checkBinding = (name, node) => {
    if (name && ts.isObjectBindingPattern(name)) for (const element of name.elements) if (keyOf(element.propertyName ?? element.name) === 'centroProvider') report(node);
  };
  for (const node of nodes) {
    if (ts.isPropertyAccessExpression(node) && isNamespace(node.expression) && node.name.text === 'centroProvider') report(node);
    if (ts.isElementAccessExpression(node) && isNamespace(node.expression) && keyOf(node.argumentExpression) === 'centroProvider') report(node);
    if (ts.isVariableDeclaration(node) && isNamespace(node.initializer)) checkBinding(node.name, node);
    if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === 'then' && isNamespace(node.expression.expression)) {
      const callback = node.arguments[0];
      if (callback && (ts.isArrowFunction(callback) || ts.isFunctionExpression(callback))) checkBinding(callback.parameters[0]?.name, node);
    }
  }
  // A namespace/wildcard may legitimately expose Centro's editorial data.
  // Inspect Centro itself to block reintroducing its old commercial export.
  if (filename.replace(/\.ts$/, '') === centroPath) {
    const moduleSymbol = checker.getSymbolAtLocation(ast);
    if (moduleSymbol && checker.getExportsOfModule(moduleSymbol).some(symbol => symbol.name === 'centroProvider')) report(ast);
  }
  return [...new Set(errors)];
}

test('AST: bloquea imports y reexports de centroProvider, alias, namespace y dynamic imports', () => {
  for (const source of [
    "import { centroProvider } from './centro';",
    "import { centroProvider as provider } from './centro.ts';",
    "export { centroProvider as provider } from './centro.js';",
    "import * as data from './centro'; const p = data.centroProvider;",
    "import * as data from './centro'; const alias = data; const p = alias['centroProvider'];",
    "import * as data from './centro'; const {centroProvider: p} = data;",
    "const {centroProvider: p} = await import('./centro');",
    "const p = (await import('./centro')).centroProvider;",
    "import('./centro').then(({centroProvider: p}) => p);",
    "import('./centro').then(data => data.centroProvider);",
  ]) assert.ok(centroProviderDependencies(source, path.join(root, 'src/data/example.ts')).length, source);
  assert.ok(centroProviderDependencies('export const centroProvider = {};', `${centroPath}.ts`).length);
});

test('AST: permite datos editoriales de Centro, alias comerciales y variables locales sin falsos positivos', () => {
  for (const source of [
    "import { centro as page } from './centro';",
    "export { centro as centroMetadata } from './centro';",
    "export * from './centro';",
    "export * as district from './centro';",
    "import * as data from './centro'; export {data};",
    "import * as data from './centro'; const title = data.centro.title;",
    "const {centro} = await import('./centro');",
    "import { centroSchema } from './centroGuide';",
    "import { businessProvider as centroProvider } from './businessSchema';",
    "// import {centroProvider} from './centro'\nconst example = \"data.centroProvider\";",
    "import * as data from './centro'; function example(data) { return data.centroProvider; }",
  ]) assert.deepEqual(centroProviderDependencies(source, path.join(root, 'src/data/example.ts')), [], source);
});

test('AST: el código de producción ya no depende ni reexporta el proveedor desde Centro', async () => {
  const errors = [];
  async function visit(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const filename = path.join(directory, entry.name);
      if (entry.isDirectory()) await visit(filename);
      else if (/\.(?:ts|js|mjs|astro)$/.test(entry.name)) {
        const source = await readFile(filename, 'utf8');
        if (entry.name.endsWith('.astro')) {
          const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
          if (frontmatter) errors.push(...centroProviderDependencies(frontmatter[1], filename));
          for (const script of inspectDocument(source.replace(/^---[\s\S]*?\r?\n---/, '')).elements.filter(element => element.name === 'script' && !element.attributes.type?.includes('json'))) errors.push(...centroProviderDependencies(script.text, filename));
        } else errors.push(...centroProviderDependencies(source, filename));
      }
    }
  }
  await visit(path.join(root, 'src'));
  assert.deepEqual(errors, []);
});
