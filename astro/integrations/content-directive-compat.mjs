/**
 * Astro 7.3.3 emits this obsolete marker in content asset wrappers. Its current
 * head propagation uses the query flag and __astroPropagation, not the directive.
 * Remove only the inert marker before Rolldown parses it; keep all asset logic.
 * Recheck on Astro upgrades. This does not suppress bundler diagnostics.
 */
export function removeContentDirective(code, id) {
  if (!new URL(id, 'file:///').searchParams.has('astroPropagatedAssets') || !code.includes('__astroPropagation')) return null;
  const marker = /^(\s*)["']use astro:head-inject["'];/;
  if (!marker.test(code)) return null;
  return { code: code.replace(marker, match => match.replace(/[^\s]/g, ' ')), map: null };
}

/** @returns {import('vite').Plugin} */
export default function contentDirectiveCompat() {
  return { name: 'content-directive-compat', apply: 'build', enforce: 'post', transform: removeContentDirective };
}
