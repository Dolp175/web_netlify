import { clarityConsent, deniedChoices, googleConsent, sameChoices, type ConsentChoices } from './consent.ts';
import type { TrackingConfig } from './config.ts';
import type { ContactEventName, ContactEventPayload } from './events.ts';

export interface ProviderPort {
  google: (...args: unknown[]) => void;
  clarity: (...args: unknown[]) => boolean | void;
  load: (provider: 'google' | 'clarity', id: string) => void;
  disableGa4: (id: string, disabled: boolean) => void;
}
export interface TrackingContext { pageUrl: string; pagePath: string; urlsAllowed: () => boolean; paidLanding: () => boolean; }

/** Pure lifecycle with injected browser side effects, so tests never contact providers. */
export function createProviderController(config: TrackingConfig, port: ProviderPort, context: TrackingContext) {
  let current: ConsentChoices = { ...deniedChoices };
  let googleLoaded = false;
  let clarityLoaded = false;
  let clarityAnalytics: boolean | undefined;
  let clarityPaidTagged = false;
  let ga4Configured = false;
  let adsConfigured = false;
  let stopped = false;

  const google = (...args: unknown[]) => port.google(...args);
  const updateClarity = (choices: ConsentChoices) => {
    if (!config.clarityId) return;
    if (clarityAnalytics !== choices.analytics) {
      if (port.clarity('consentv2', clarityConsent(choices.analytics)) === false) return;
      clarityAnalytics = choices.analytics;
    }
    // Existing custom attribution/events still require analytics permission.
    if (choices.analytics && !clarityPaidTagged && context.paidLanding()) {
      port.clarity('set', 'traffic_source', 'google_ads');
      clarityPaidTagged = true;
    }
    if (!clarityLoaded) {
      clarityLoaded = true;
      port.load('clarity', config.clarityId);
    }
  };
  const update = (requested: ConsentChoices): boolean => {
    // A saved grant never bypasses the URL gate. No native SDK gets a chance to
    // capture unknown parameters from either the landing or its referrer.
    const urlsAllowed = context.urlsAllowed();
    const choices = urlsAllowed ? requested : deniedChoices;
    if (stopped) return true;
    // Clarity may stay cookieless after withdrawal, but must never keep collecting
    // an unsafe URL. Check this even when both choices were already denied.
    const withdrawing = (!urlsAllowed && clarityLoaded) ||
      (current.advertising && !choices.advertising && adsConfigured);
    if (!withdrawing && sameChoices(current, choices)) {
      if (urlsAllowed) updateClarity(choices);
      return false;
    }
    if (ga4Configured && config.ga4Id && current.analytics !== choices.analytics) {
      port.disableGa4(config.ga4Id, !choices.analytics);
    }
    current = { ...choices };
    if (withdrawing) {
      stopped = true;
      if (config.ga4Id) port.disableGa4(config.ga4Id, true);
      if (googleLoaded) google('consent', 'update', googleConsent(choices));
      if (clarityLoaded && clarityAnalytics !== choices.analytics) {
        if (port.clarity('consentv2', clarityConsent(choices.analytics)) !== false) {
          clarityAnalytics = choices.analytics;
        }
      }
      return true;
    }

    const ga4 = choices.analytics && config.ga4Id;
    const ads = choices.advertising && config.adsId;
    if ((ga4 || ads) && !googleLoaded) {
      // Queue denied defaults before loading any external code. No pre-consent request.
      google('consent', 'default', googleConsent(deniedChoices));
      google('set', 'ads_data_redaction', true);
      google('set', 'url_passthrough', false);
      google('set', 'allow_ad_personalization_signals', false);
      google('set', 'allow_google_signals', false);
      google('js', new Date());
      googleLoaded = true;
      port.load('google', (ga4 || ads) as string);
    }
    if (googleLoaded) google('consent', 'update', googleConsent(choices));
    const privacy = {
      send_page_view: false,
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: 365 * 24 * 60 * 60, cookie_update: false,
    };
    if (ga4 && !ga4Configured) {
      ga4Configured = true;
      port.disableGa4(ga4, false);
      google('config', ga4, privacy);
      // Let the consented SDK read native landing/referrer attribution. Never copy
      // click IDs into our parameters or storage. Contact events remain URL-clean.
      google('event', 'page_view', { send_to: ga4, page_path: context.pagePath });
    }
    if (ads && !adsConfigured) {
      adsConfigured = true;
      google('config', ads, privacy);
      // No labels, monetary values, remarketing audiences or invented conversions.
    }
    if (urlsAllowed) updateClarity(choices);
    return false;
  };

  const track = (name: ContactEventName, payload: ContactEventPayload) => {
    if (stopped || !current.analytics || !context.urlsAllowed()) return;
    if (ga4Configured && config.ga4Id) google('event', name, { ...payload, send_to: config.ga4Id, page_location: context.pageUrl, page_referrer: '' });
    if (clarityLoaded) port.clarity('event', name);
    // Ads conversions remain unconfigured until real conversion destinations are approved.
  };
  return { update, track };
}
