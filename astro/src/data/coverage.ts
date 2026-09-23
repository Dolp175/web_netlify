import { navigationGroups } from './navigation';

export interface CoverageLink {
  readonly label: string;
  readonly href: string;
}
export interface CoverageGroup {
  id: string;
  title: string;
  description: string;
  featured: readonly CoverageLink[];
  remaining: readonly CoverageLink[];
  expandLabel: string;
  collapseLabel: string;
}

function selectLinks(label: 'Madrid' | 'Municipios', slugs: readonly string[]) {
  const links = navigationGroups.find(group => group.label === label)!.links;
  const featured = slugs.map(slug => {
    const link = links.find(item => item.href.endsWith(`/${slug}`));
    if (!link) throw new Error(`Ruta de cobertura desconocida: ${slug}`);
    return link;
  });
  return { featured, remaining: links.filter(link => !featured.includes(link)) };
}

export const coverageGroups: readonly CoverageGroup[] = [
  {
    id: 'madrid-capital',
    title: 'Madrid capital',
    description: 'Cerrajería en los distritos de Madrid.',
    ...selectLinks('Madrid', ['centro', 'chamberi', 'chamartin', 'salamanca', 'tetuan', 'retiro']),
    expandLabel: 'Ver todos los distritos',
    collapseLabel: 'Ocultar distritos',
  },
  {
    id: 'municipios',
    title: 'Municipios',
    description: 'También trabajamos en la Comunidad de Madrid.',
    ...selectLinks('Municipios', ['alcobendas', 'alcorcon', 'getafe', 'leganes', 'mostoles', 'pozuelo-de-alarcon']),
    expandLabel: 'Ver todos los municipios',
    collapseLabel: 'Ocultar municipios',
  },
];
