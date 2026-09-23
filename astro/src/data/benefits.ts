export interface Benefit {
  title: string;
  description: string;
}

export const benefits: readonly Benefit[] = [
  {
    title: 'Más de 20 años de experiencia',
    description: 'Experiencia en aperturas, cerraduras y soluciones de seguridad.',
  },
  {
    title: 'Sin intermediarios',
    description: 'Hablas directamente con el profesional que realizará el trabajo.',
  },
  {
    title: 'Presupuesto previo y sin compromiso',
    description: 'Te explicamos el coste antes de realizar el servicio.',
  },
  {
    title: 'Atención todos los días de 7:00 a 24:00',
    description: 'También fines de semana y festivos.',
  },
  {
    title: 'Madrid capital y alrededores',
    description: 'Atención en distritos y municipios de la Comunidad de Madrid.',
  },
];
