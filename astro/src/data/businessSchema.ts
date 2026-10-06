import { business } from './business';

// Una sola identidad, sin establecimiento visitable. Repetir el mismo @id en
// cada grafo permite identificar al proveedor sin crear sucursales locales.
export const businessOrganization = {
  '@type': 'Organization',
  '@id': business.id,
  name: business.name,
  url: business.url,
  logo: business.logo,
  telephone: business.telephone,
  email: business.email,
  description: 'Servicios de cerrajería a domicilio para viviendas, comunidades y negocios.',
} as const;

export const businessProvider = businessOrganization;

// El cierre a medianoche es el inicio del día siguiente (Schema.org).
// hoursAvailable pertenece a Service; no representa la apertura de un local.
export const serviceHours = business.openingHoursSpecification.map(hours => ({
  ...hours,
  opens: `${hours.opens}:00`,
  closes: hours.closes === '24:00' ? '00:00:00' : `${hours.closes}:00`,
}));
