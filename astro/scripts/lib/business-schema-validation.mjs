import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';

// F16 contract: one Organization identity and page-specific Services. Geographic
// entities, existing IDs and complete breadcrumbs are preserved from the baseline.
export const businessSchemaContract = JSON.parse(readFileSync(new URL('../../tests/fixtures/business-schema-contract.json', import.meta.url), 'utf8'));

const storefrontTypes = new Set(['ProfessionalService', 'Locksmith', 'LocalBusiness', 'HomeAndConstructionBusiness', 'Store']);
const privateProperties = new Set(['address', 'streetAddress', 'postalCode', 'geo', 'hasMap', 'latitude', 'longitude']);
const unsupportedProperties = new Set(['review', 'reviews', 'aggregateRating', 'branchOf', 'subOrganization', 'department']);
const businessLocationProperties = new Set(['containedInPlace', 'location', 'hasPOS']);
const privateAddress = /\b(?:cactus|pantoja|28039)\b/i;

function visit(value, callback, location = '$') {
  if (!value || typeof value !== 'object') return callback(value, location);
  if (Array.isArray(value)) return value.forEach((item, index) => visit(item, callback, `${location}[${index}]`));
  callback(value, location);
  for (const [key, item] of Object.entries(value)) visit(item, callback, `${location}.${key}`);
}

export function schemaStructure(schemas) {
  return schemas.flatMap(schema => schema?.['@graph'] ?? [schema]).map(entity => {
    const result = { type: entity?.['@type'] ?? null, id: entity?.['@id'] ?? null };
    for (const key of ['provider', 'mainEntity', 'areaServed', 'containedInPlace', 'containsPlace', 'breadcrumb', 'itemListElement']) {
      if (entity && Object.hasOwn(entity, key)) result[key] = entity[key];
    }
    if (entity && (Object.hasOwn(entity, 'containsPlace') || Object.hasOwn(entity, 'containedInPlace'))) result.name = entity.name;
    if (entity?.['@type'] === 'Service') {
      for (const key of ['name', 'serviceType', 'description', 'url', 'hoursAvailable', 'audience']) {
        if (Object.hasOwn(entity, key)) result[key] = entity[key];
      }
    }
    return result;
  });
}

export function validateBusinessSchemas(schemas, route, contract = businessSchemaContract) {
  const errors = [];
  const expected = contract.routes[route];
  if (expected && !isDeepStrictEqual(schemaStructure(schemas), expected)) {
    errors.push('Contrato de schema alterado: tipos, @id, vínculos, servicio, horario, breadcrumbs o cobertura local.');
  }
  visit(schemas, (entity, location) => {
    if (!entity || typeof entity !== 'object') {
      if (typeof entity === 'string' && privateAddress.test(entity)) errors.push(`Domicilio privado o geolocalización no permitidos en JSON-LD: ${location}.`);
      return;
    }
    const types = [].concat(entity['@type'] ?? []);
    for (const key of Object.keys(entity)) {
      if (privateProperties.has(key)) errors.push(`Domicilio privado o geolocalización no permitidos en JSON-LD: ${location}.${key}.`);
      if (unsupportedProperties.has(key)) errors.push(`Reseñas o sucursales no respaldadas en JSON-LD: ${location}.${key}.`);
    }
    if (types.includes('PostalAddress')) errors.push(`Domicilio privado o geolocalización no permitidos en JSON-LD: ${location}.`);
    if (types.some(type => storefrontTypes.has(type))) errors.push(`Tipo de establecimiento no permitido en ${location}.`);

    if (types.includes('Service')) {
      if (types.length !== 1) errors.push(`Tipo de servicio ambiguo en ${location}.`);
      if (!isDeepStrictEqual(entity.provider, { '@id': contract.providerId })) errors.push(`Proveedor de Service incoherente en ${location}.`);
      if (!isDeepStrictEqual(entity.hoursAvailable, contract.serviceHours)) errors.push(`Horario de Service incoherente en ${location}.`);
      if (!entity.areaServed) errors.push(`Service sin cobertura contextual en ${location}.`);
      for (const key of ['name', 'serviceType', 'description', 'url']) {
        if (typeof entity[key] !== 'string' || !entity[key].trim()) errors.push(`Service sin ${key} en ${location}.`);
      }
      if (entity.url !== `${contract.identity.url}${route}` || entity['@id'] !== `${entity.url}#servicio`) errors.push(`Identidad o URL de Service incoherente en ${location}.`);
    }

    // References containing only @id and the editorial author/publisher name+url
    // are not full commercial definitions. Keep the existing blog schema intact.
    const isBusiness = types.length > 0 && entity['@id'] === contract.providerId
      || entity.name === contract.identity.name && ['telephone', 'email', 'logo', 'openingHoursSpecification'].some(key => Object.hasOwn(entity, key));
    if (!isBusiness) return;
    if (types.length !== 1 || types[0] !== 'Organization') errors.push(`Tipo comercial inesperado en ${location}.`);
    for (const [key, value] of Object.entries(contract.identity)) {
      if (!isDeepStrictEqual(entity[key], value)) errors.push(`Identidad comercial incoherente: ${location}.${key}.`);
    }
    if (entity['@id'] !== contract.providerId) errors.push(`@id comercial incoherente en ${location}.`);
    if (Object.hasOwn(entity, 'areaServed')) errors.push(`areaServed debe permanecer en el servicio local, no en el proveedor: ${location}.`);
    if (Object.hasOwn(entity, 'openingHoursSpecification')) errors.push(`El horario debe pertenecer a Service.hoursAvailable: ${location}.`);
    for (const key of businessLocationProperties) {
      if (Object.hasOwn(entity, key)) errors.push(`Ubicación comercial no permitida: ${location}.${key}.`);
    }
  });
  return errors;
}
