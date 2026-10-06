export interface TrackingConfig { ga4Id?: string; adsId?: string; clarityId?: string; }

export function trackingConfig(values: Record<string, unknown>): TrackingConfig {
  const valid = (value: unknown, pattern: RegExp) => typeof value === 'string' && pattern.test(value.trim()) ? value.trim() : undefined;
  return {
    ga4Id: valid(values.PUBLIC_GA4_MEASUREMENT_ID, /^G-[A-Z0-9]{6,20}$/),
    adsId: valid(values.PUBLIC_GOOGLE_ADS_ID, /^AW-\d{5,20}$/),
    clarityId: valid(values.PUBLIC_CLARITY_PROJECT_ID, /^[a-z0-9]{5,24}$/),
  };
}

// Inspect only the current landing after analytics consent. No attribution persistence.
export function isGoogleAdsLanding(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.has('gclid') || params.has('gbraid') || params.has('wbraid') || params.has('gad_source') || params.has('gad_campaignid') ||
    (params.get('utm_source')?.toLowerCase() === 'google' && ['cpc', 'ppc', 'paidsearch'].includes(params.get('utm_medium')?.toLowerCase() ?? ''));
}

// These are parameter NAMES, not campaign values or an attribution store. Campaign
// operators must not put personal data in even an allowed parameter (Google policy).
export const TRACKING_QUERY_KEYS: ReadonlySet<string> = new Set([
  'gclid', 'gbraid', 'wbraid', 'gad_source', 'gad_campaignid',
  'utm_id', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
  'utm_source_platform', 'utm_creative_format', 'utm_marketing_tactic',
]);

export interface UrlPolicyContext {
  href: string;
  referrer: string;
  pageUrl: string;
  pagePath: string;
  knownAnchors: readonly string[];
  knownPaths: readonly string[];
}

/** All SDKs read native URLs, beyond our own event payloads. Fail closed before
 * loading them instead of rewriting location and breaking Google's auto-tagging.
 * This is a structural allowlist, not an unreliable PII detector for free text.
 */
export function safeTrackingUrls(context: UrlPolicyContext): boolean {
  const safe = (value: string, landing: boolean) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return false;
      const current = new URL(context.href);
      const ownOrigin = url.origin === current.origin || url.origin === new URL(context.pageUrl).origin;
      // An external referring path may itself contain personal data. Only its
      // root is admitted; same-site referrers must be a known public link path.
      if (landing ? url.pathname !== context.pagePath :
        (ownOrigin ? !context.knownPaths.includes(url.pathname) : url.pathname !== '/')) return false;
      if (url.hash && (!landing || !context.knownAnchors.includes(decodeURIComponent(url.hash.slice(1))))) return false;
      for (const key of url.searchParams.keys()) {
        if (!TRACKING_QUERY_KEYS.has(key)) return false;
      }
      return true;
    } catch { return false; }
  };
  return Boolean(context.href) && safe(context.href, true) && safe(context.referrer, false);
}
