import { businessProvider, serviceHours } from './businessSchema';

// Metadatos conservados del HTML legacy de amaestramiento.
const page = {
  "title": "Amaestramiento de bombillos Madrid",
  "description": "Servicio de amaestramiento de bombillos proporcionado por Tu Cerrajero Local en Madrid.",
  "canonical": "https://tucerrajerolocal.com/servicios/amaestramiento_de_bombillos"
} as const;

export const masterKey = {
  ...page,
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      businessProvider,
      {
        '@type': 'Service', '@id': `${page.canonical}#servicio`,
        name: 'Amaestramiento de bombillos en Madrid', serviceType: 'Amaestramiento de bombillos',
        description: page.description, url: page.canonical,
        provider: { '@id': businessProvider['@id'] },
        areaServed: { '@type': 'City', name: 'Madrid' },
        hoursAvailable: serviceHours,
      },
    ],
  },
} as const;
