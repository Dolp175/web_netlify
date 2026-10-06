// Presentation only: the non-modal consent banner must not cover navigation
// or a focused page control. Consent choices and providers remain independent.
export function initNavigationViewport(navigation: HTMLElement) {
  const banner = document.querySelector<HTMLElement>('[data-consent-banner]');
  if (!banner) return;
  const groups = [...navigation.querySelectorAll<HTMLDetailsElement>('details')];
  const focusGap = 8; // Clearance for the existing 3px outline + 4px offset.
  let frame = 0;
  let revealMenu = false;
  let focused: HTMLElement | null = null;

  const update = () => {
    frame = 0;
    const viewport = window.visualViewport;
    const top = viewport?.offsetTop ?? 0;
    const bottom = top + (viewport?.height ?? window.innerHeight);
    const visibleBanner = !banner.hidden;
    const limit = visibleBanner ? Math.min(bottom, banner.getBoundingClientRect().top) - focusGap : bottom - focusGap;
    document.documentElement.style.scrollPaddingBottom = visibleBanner ? `${bottom - limit}px` : '';

    for (const group of groups) {
      const menu = group.querySelector<HTMLElement>('.navigation-dropdown');
      if (!menu) continue;
      if (!group.open || !visibleBanner) {
        menu.style.removeProperty('max-height');
        menu.style.removeProperty('scroll-padding-block');
        continue;
      }
      const link = menu.querySelector<HTMLElement>('a');
      if (!link) continue;
      const rect = menu.getBoundingClientRect();
      const style = getComputedStyle(menu);
      // Measure a complete first row, including the heading and lower padding.
      const firstRow = link.getBoundingClientRect().bottom - rect.top + menu.scrollTop
        + parseFloat(style.paddingBottom) + parseFloat(style.borderBottomWidth) + focusGap;
      if (revealMenu && limit - rect.top < firstRow) {
        const roomAbove = Math.max(0, navigation.getBoundingClientRect().top - top - focusGap);
        const shift = Math.min(roomAbove, firstRow - (limit - rect.top));
        if (shift > 0) window.scrollBy({ top: shift, behavior: 'instant' });
      }
      const available = Math.max(0, limit - menu.getBoundingClientRect().top);
      menu.style.maxHeight = `${Math.min(window.innerHeight * .6, available)}px`;
      menu.style.scrollPaddingBlock = `${focusGap}px`;
    }
    revealMenu = false;

    if (visibleBanner && focused?.isConnected && !banner.contains(focused) && !focused.closest('dialog')) {
      const rect = focused.getBoundingClientRect();
      if (rect.height && (rect.bottom > limit || rect.top < top)) {
        focused.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      }
    }
    focused = null;
  };
  const schedule = (reveal = false) => {
    revealMenu ||= reveal;
    if (!frame) frame = requestAnimationFrame(update);
  };
  for (const group of groups) group.addEventListener('toggle', () => schedule(group.open));
  const resize = new ResizeObserver(() => schedule());
  resize.observe(navigation);
  resize.observe(banner);
  new MutationObserver(() => schedule()).observe(banner, { attributes: true, attributeFilter: ['hidden'] });
  window.addEventListener('resize', () => schedule(true));
  window.addEventListener('scroll', () => schedule(), { passive: true });
  window.visualViewport?.addEventListener('resize', () => schedule(true));
  window.visualViewport?.addEventListener('scroll', () => schedule());
  document.addEventListener('focusin', event => {
    focused = event.target instanceof HTMLElement ? event.target : null;
    schedule();
  });
  schedule();
}
