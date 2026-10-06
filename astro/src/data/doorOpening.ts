import { businessProvider, serviceHours } from './businessSchema';

// Contenido y datos estructurados de servicios/apertura_de_puerta.html legacy.
// HTML local de confianza, sin fuentes externas.
const page = {
  "title": "Apertura de puerta en Madrid",
  "description": "Apertura de puerta en Madrid servicio proporcionado por Tu Cerrajero Local.",
  "canonical": "https://tucerrajerolocal.com/servicios/apertura_de_puerta"
} as const;

export const doorOpening = {
  ...page,
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      businessProvider,
      {
        '@type': 'Service', '@id': `${page.canonical}#servicio`,
        name: 'Apertura de puertas en Madrid', serviceType: 'Apertura de puertas',
        description: page.description, url: page.canonical,
        provider: { '@id': businessProvider['@id'] },
        areaServed: { '@type': 'City', name: 'Madrid' },
        hoursAvailable: serviceHours,
      },
    ],
  },
} as const;
