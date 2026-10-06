import { business } from './business';
import { businessProvider } from './businessSchema';

export const contact = {
  email: business.email,
  path: '/presupuesto/contacto',
  title: 'Contacto y presupuesto | Tu Cerrajero Local',
  description: 'Contacta con Tu Cerrajero Local por teléfono, WhatsApp, email o formulario. Presupuesto previo y sin compromiso. Llamadas todos los días de 7:00 a 24:00.',
  canonical: 'https://tucerrajerolocal.com/presupuesto/contacto',
  formAction: `https://formsubmit.co/${business.email}`,
  formEndpoint: `https://formsubmit.co/ajax/${business.email}`,
};

export const contactSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    businessProvider,
    {
      '@type': 'ContactPage', '@id': `${contact.canonical}#pagina`,
      url: contact.canonical, name: contact.title, description: contact.description,
      inLanguage: 'es-ES', mainEntity: { '@id': businessProvider['@id'] },
      breadcrumb: { '@id': `${contact.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${contact.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: business.name, item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Contacto y presupuesto', item: contact.canonical },
      ],
    },
  ],
};
