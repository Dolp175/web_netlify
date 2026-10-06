/** Convierte enlaces del mismo sitio solo cuando la página activa la navegación interna. */
export function navigationHref(href: string, site: URL | undefined, internalNavigation = false): string {
  if (!internalNavigation || !site || !/^https?:\/\//i.test(href)) return href;

  try {
    const target = new URL(href);
    return target.origin === site.origin ? `${target.pathname}${target.search}${target.hash}` : href;
  } catch {
    return href;
  }
}
