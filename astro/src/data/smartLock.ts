import { businessProvider, serviceHours } from './businessSchema';

// Metadatos y datos del negocio conservados del legacy.
const page = {
  "title": "Cerraduras inteligentes Madrid",
  "description": "Instalación de cerraduras inteligentes servicio proporcionado por Tu Cerrajero Local en Madrid.",
  "canonical": "https://tucerrajerolocal.com/servicios/cerraduras_inteligentes"
} as const;

export const smartLock = {
  ...page,
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      businessProvider,
      {
        '@type': 'Service', '@id': `${page.canonical}#servicio`,
        name: 'Instalación de cerraduras inteligentes en Madrid', serviceType: 'Instalación de cerraduras inteligentes',
        description: page.description, url: page.canonical,
        provider: { '@id': businessProvider['@id'] },
        areaServed: { '@type': 'City', name: 'Madrid' },
        hoursAvailable: serviceHours,
      },
    ],
  },
} as const;
