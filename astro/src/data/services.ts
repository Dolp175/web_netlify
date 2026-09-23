export interface Service {
  title: string;
  description: string;
  href: string;
  icon: 'door' | 'lock' | 'key' | 'tools' | 'smart-lock';
}

// Enlaces a las páginas actuales hasta que se migren sus rutas a Astro.
export const services: readonly Service[] = [
  {
    title: 'Apertura de puertas',
    description: 'Apertura de puertas en Madrid. Valoramos el tipo de cerradura y la situación para elegir el método de apertura adecuado.',
    href: 'https://tucerrajerolocal.com/servicios/apertura_de_puerta',
    icon: 'door',
  },
  {
    title: 'Cambio de cerraduras',
    description: 'Sustitución de cerraduras por pérdida de llaves, desgaste o para mejorar la seguridad de tu vivienda o local.',
    href: 'https://tucerrajerolocal.com/servicios/cambio_de_cerradura',
    icon: 'lock',
  },
  {
    title: 'Amaestramiento de bombillos',
    description: 'Una única llave para abrir varias cerraduras. Una solución para organizar los accesos en comunidades, oficinas y viviendas.',
    href: 'https://tucerrajerolocal.com/servicios/amaestramiento_de_bombillos',
    icon: 'key',
  },
  {
    title: 'Reparación de cerraduras',
    description: 'Revisamos cerraduras que se atascan, giran con dificultad o no cierran correctamente para recuperar su funcionamiento.',
    href: 'https://tucerrajerolocal.com/servicios/reparacion_de_cerraduras',
    icon: 'tools',
  },
  {
    title: 'Cerraduras inteligentes',
    description: 'Asesoramiento e instalación de cerraduras inteligentes. Te ayudamos a elegir una opción compatible con tu puerta y tus necesidades.',
    href: 'https://tucerrajerolocal.com/servicios/cerraduras_inteligentes',
    icon: 'smart-lock',
  },
];
