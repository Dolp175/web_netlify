import { CONSENT_MAX_AGE, createConsent, cookieRemovalHeaders, deniedChoices, revokedCookieNames, type ConsentChoices } from '../lib/tracking/consent';
import { isGoogleAdsLanding, safeTrackingUrls, type TrackingConfig } from '../lib/tracking/config';
import { createProviderController } from '../lib/tracking/providers';
import { initContactTracking } from '../lib/tracking/events';
import { CONSENT_BLOCK_KEY, createConsentPersistence } from '../lib/tracking/persistence';
import { createConsentSync } from '../lib/tracking/sync';

type ClarityFunction = ((...args: unknown[]) => void) & { q?: unknown[] };
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: ClarityFunction;
    __tclConsentReady?: boolean;
  }
}

function initConsent() {
  const root = document.querySelector<HTMLElement>('#consent-manager');
  const configElement = document.querySelector('#tcl-tracking-config');
  if (!root || !configElement || window.__tclConsentReady) return;
  window.__tclConsentReady = true;
  const config = JSON.parse(configElement.textContent || '{}') as TrackingConfig & { pagePath: string; pageUrl: string };
  // Ads still requires a reload after withdrawal and remains excluded from forms.
  // GA4 can be disabled; Clarity can return to cookieless without losing a draft.
  const hasEditableForm = Boolean(document.querySelector('form:not([data-consent-form])'));
  const providerConfig: TrackingConfig = hasEditableForm ? { ga4Id: config.ga4Id, clarityId: config.clarityId } : config;
  const providerChoices = (choices: ConsentChoices): ConsentChoices => ({
    analytics: choices.analytics, advertising: !hasEditableForm && choices.advertising,
  });
  const banner = root.querySelector<HTMLElement>('[data-consent-banner]')!;
  const dialog = root.querySelector<HTMLDialogElement>('[data-consent-dialog]')!;
  const form = root.querySelector<HTMLFormElement>('[data-consent-form]')!;
  const analytics = form.elements.namedItem('analytics') as HTMLInputElement;
  const advertising = form.elements.namedItem('advertising') as HTMLInputElement;
  const status = root.querySelector<HTMLElement>('[data-consent-status]')!;
  const secure = location.protocol === 'https:';
  const persistence = createConsentPersistence({
    readCookies: () => document.cookie,
    writeCookie: value => { document.cookie = value; },
    readSession: () => sessionStorage.getItem(CONSENT_BLOCK_KEY),
    writeSession: () => { sessionStorage.setItem(CONSENT_BLOCK_KEY, '1'); },
    removeSession: () => { sessionStorage.removeItem(CONSENT_BLOCK_KEY); },
    readHistory: () => history.state,
    writeHistory: value => { history.replaceState(value, ''); },
  }, secure);
  const getSaved = () => persistence.read();
  let saved = getSaved();
  let current: ConsentChoices = saved ?? { ...deniedChoices };
  let expiryTimer: ReturnType<typeof setTimeout> | undefined;
  let statusTimer: ReturnType<typeof setTimeout> | undefined;
  let leaving = false;
  let dialogOpener: HTMLElement | null = null;
  let synchronization: ReturnType<typeof createConsentSync> | undefined;
  const knownAnchors = [...document.querySelectorAll('[id]')].map(element => element.id);
  const knownPaths = ['/', config.pagePath, ...[...document.querySelectorAll<HTMLAnchorElement>('a[href]')].flatMap(link => {
    try {
      const url = new URL(link.href, location.href);
      return url.origin === location.origin && !url.search ? [url.pathname] : [];
    } catch { return []; }
  })];

  const clearStorage = (choices: ConsentChoices) => {
    try {
      for (const name of revokedCookieNames(document.cookie, choices)) {
        for (const header of cookieRemovalHeaders(name, location.hostname, location.pathname)) document.cookie = header;
      }
    } catch { /* Storage can be unavailable; never make site functionality depend on it. */ }
    if (choices.analytics) { try { sessionStorage.removeItem('_cltk'); } catch { /* Provider storage only. */ } }
    if (choices.advertising) { try { localStorage.removeItem('_gcl_ls'); } catch { /* Provider storage only. */ } }
  };

  const controller = createProviderController(providerConfig, {
    google: (...args) => {
      window.dataLayer ??= [];
      // Keep the standard gtag arguments queue. This function alone makes no request.
      window.gtag ??= function () { window.dataLayer!.push(arguments); };
      window.gtag(...args);
    },
    clarity: (...args) => {
      if (!window.clarity) {
        const queue: unknown[] = [];
        window.clarity = Object.assign(function () { queue.push(arguments); }, { q: queue });
      }
      try { window.clarity(...args); return true; }
      catch { return false; } // Do not acknowledge a failed ConsentV2 call; retry on the next preference sync.
    },
    disableGa4: (id, disabled) => { (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = disabled; },
    load: (provider, id) => {
      if (document.querySelector(`script[data-tcl-provider="${provider}"]`)) return;
      const script = document.createElement('script');
      script.async = true;
      script.referrerPolicy = 'no-referrer';
      script.dataset.tclProvider = provider;
      script.src = provider === 'google'
        ? `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
        : `https://www.clarity.ms/tag/${encodeURIComponent(id)}`;
      document.head.append(script);
    },
  }, {
    pagePath: config.pagePath,
    pageUrl: config.pageUrl,
    paidLanding: () => isGoogleAdsLanding(location.search),
    urlsAllowed: () => safeTrackingUrls({
      href: location.href, referrer: document.referrer,
      pageUrl: config.pageUrl, pagePath: config.pagePath,
      knownAnchors, knownPaths,
    }),
  });

  let bannerHeight = 0;
  const reserveBannerSpace = (height: number) => {
    // Keep the footer reachable even when the visitor ignores the fixed banner.
    const reservation = !banner.hidden && height > 0 ? `${Math.round(height) + 32}px` : '';
    if (root.style.minHeight !== reservation) root.style.minHeight = reservation;
    // Sticky article navigation shares the observed clearance; no extra layout read.
    const pageStyle = document.documentElement.style;
    if (pageStyle.getPropertyValue('--consent-banner-space') !== reservation) {
      if (reservation) pageStyle.setProperty('--consent-banner-space', reservation);
      else pageStyle.removeProperty('--consent-banner-space');
    }
  };
  const render = () => {
    const hidden = saved !== null;
    if (banner.hidden !== hidden) banner.hidden = hidden;
    reserveBannerSpace(bannerHeight);
  };
  // Use the size delivered after layout instead of forcing layout just after
  // changing hidden. Border-box observation also includes responsive padding.
  new ResizeObserver(([entry]) => {
    bannerHeight = entry?.borderBoxSize[0]?.blockSize ?? 0;
    reserveBannerSpace(bannerHeight);
  }).observe(banner, { box: 'border-box' });
  const restoreFocus = (opener: HTMLElement | null) => {
    if (opener?.isConnected && !opener.closest('[hidden]') && opener.getClientRects().length) {
      opener.focus({ preventScroll: true });
      return;
    }
    // The initial banner may have disappeared after saving. A persistent opener
    // (footer/legal page) instead retains the user's place in the document.
    const content = document.querySelector<HTMLElement>('main');
    if (!content) return;
    if (!content.hasAttribute('tabindex')) content.tabIndex = -1;
    content.focus({ preventScroll: true });
  };

  const apply = (next: ConsentChoices) => {
    const withdrawn = { analytics: current.analytics && !next.analytics, advertising: current.advertising && !next.advertising };
    current = { ...next };
    // Notify SDKs and clear accessible state. Only Ads withdrawal or the URL
    // privacy guard require a reload; Clarity stays available without cookies.
    const reload = controller.update(providerChoices(next));
    if (withdrawn.analytics || withdrawn.advertising) clearStorage(withdrawn);
    if (reload && !leaving) {
      leaving = true;
      location.reload();
    }
  };

  const scheduleExpiry = () => {
    if (expiryTimer) clearTimeout(expiryTimer);
    if (saved) {
      const remaining = Date.parse(saved.decidedAt) + CONSENT_MAX_AGE * 1000 - Date.now();
      expiryTimer = setTimeout(syncSavedChoice, Math.max(1, Math.min(remaining, 60 * 60 * 1000)));
    }
  };
  function syncSavedChoice() {
    if (leaving) return;
    saved = getSaved();
    const next = saved ?? deniedChoices;
    // The URL can change independently of cookie choices (anchors/history).
    apply(next);
    render();
    scheduleExpiry();
  }

  const save = (choices: ConsentChoices, trigger: HTMLElement | null = null) => {
    const opener = dialog.open ? dialogOpener : trigger;
    if (statusTimer) clearTimeout(statusTimer);
    const next = createConsent(choices);
    const persisted = persistence.save(next);
    // Invalidation only: a newer cookie always wins, including rapid decisions
    // in another tab. Also notify if the failure path deleted a stale grant.
    synchronization?.notify();
    dialog.close();
    if (!persisted) {
      // The necessary failure flag prevents a stale grant from returning after reload.
      saved = null;
      status.textContent = 'No hemos podido guardar tus preferencias. No se activarán las cookies opcionales. Clarity seguirá sin cookies. Comprueba que el navegador permita la cookie de preferencias.';
      apply(deniedChoices);
    } else {
      saved = getSaved();
      status.textContent = 'Preferencias de cookies guardadas.';
      statusTimer = setTimeout(() => { status.textContent = ''; }, 5000);
      apply(saved ?? deniedChoices);
    }
    render();
    scheduleExpiry();
    if (!leaving) restoreFocus(opener);
  };

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-consent-action]') : null;
    if (!target) return;
    switch (target.dataset.consentAction) {
      case 'configure':
        dialogOpener = target;
        analytics.checked = current.analytics;
        advertising.checked = current.advertising;
        status.textContent = '';
        if (!dialog.open) dialog.showModal();
        break;
      case 'close': dialog.close(); break;
      case 'accept': save({ analytics: true, advertising: true }, target); break;
      case 'reject': save({ ...deniedChoices }, target); break;
    }
  });
  form.addEventListener('submit', event => { event.preventDefault(); save({ analytics: analytics.checked, advertising: advertising.checked }); });
  // Keep Tab inside the dialog even in browsers that otherwise move to browser chrome.
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll<HTMLElement>('button, input:not(:disabled), a[href]')].filter(control => control.getClientRects().length);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  });
  // Native <dialog> implements Escape, inert background and restoring the opener.
  const startSynchronization = () => {
    synchronization ??= createConsentSync({
      openChannel: name => typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(name),
      listenStorage: listener => {
        const receive = (event: StorageEvent) => {
          try { if (event.storageArea === localStorage) listener(event); } catch { /* Polling remains available. */ }
        };
        window.addEventListener('storage', receive);
        return () => window.removeEventListener('storage', receive);
      },
      writeSignal: (key, value) => localStorage.setItem(key, value),
      removeSignal: key => localStorage.removeItem(key),
      setInterval: (callback, delay) => window.setInterval(callback, delay),
      clearInterval: handle => window.clearInterval(handle as number),
    }, syncSavedChoice);
  };
  window.addEventListener('pagehide', () => {
    synchronization?.dispose();
    synchronization = undefined;
    if (expiryTimer) clearTimeout(expiryTimer);
  });
  window.addEventListener('pageshow', () => { startSynchronization(); syncSavedChoice(); });
  window.addEventListener('focus', syncSavedChoice);
  window.addEventListener('hashchange', syncSavedChoice);
  window.addEventListener('popstate', syncSavedChoice);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') syncSavedChoice(); });
  initContactTracking((name, payload) => {
    syncSavedChoice();
    if (!leaving) controller.track(name, payload);
  }, config.pagePath);

  clearStorage({ analytics: !current.analytics, advertising: !current.advertising });
  render();
  controller.update(providerChoices(current));
  startSynchronization();
  scheduleExpiry();
}

initConsent();
