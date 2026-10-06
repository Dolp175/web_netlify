import { businessProvider, serviceHours } from './businessSchema';

const page = {
  "title": "Cambio de cerradura Madrid",
  "description": "Cambio de cerradura en Madrid, servicio ofrecido por Tu cerrajero Local.",
  "canonical": "https://tucerrajerolocal.com/servicios/cambio_de_cerradura"
} as const;

export const lockChange = {
  ...page,
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      businessProvider,
      {
        '@type': 'Service', '@id': `${page.canonical}#servicio`,
        name: 'Cambio de cerraduras y bombillos en Madrid', serviceType: 'Cambio de cerraduras y bombillos',
        description: page.description, url: page.canonical,
        provider: { '@id': businessProvider['@id'] },
        areaServed: { '@type': 'City', name: 'Madrid' },
        hoursAvailable: serviceHours,
      },
    ],
  },
} as const;
