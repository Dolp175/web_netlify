import { businessProvider, serviceHours } from './businessSchema';

// Metadatos exactos del legacy, incluido el title sin tilde.
const page = {
  "title": "Reparacion de cerradura en Madrid",
  "description": "Reparación de cerraduras en Madrid, servicio ofrecido por Tu Cerrajero Local",
  "canonical": "https://tucerrajerolocal.com/servicios/reparacion_de_cerraduras"
} as const;

export const lockRepair = {
  ...page,
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      businessProvider,
      {
        '@type': 'Service', '@id': `${page.canonical}#servicio`,
        name: 'Reparación de cerraduras en Madrid', serviceType: 'Reparación de cerraduras',
        description: page.description, url: page.canonical,
        provider: { '@id': businessProvider['@id'] },
        areaServed: { '@type': 'City', name: 'Madrid' },
        hoursAvailable: serviceHours,
      },
    ],
  },
} as const;
