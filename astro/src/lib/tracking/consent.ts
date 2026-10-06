export const CONSENT_COOKIE = 'tcl_consent';
// Increment when purposes/providers change; old decisions will no longer apply.
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE = 365 * 24 * 60 * 60;

export interface ConsentChoices { analytics: boolean; advertising: boolean; }
export interface ConsentRecord extends ConsentChoices { version: number; decidedAt: string; }
export const deniedChoices: Readonly<ConsentChoices> = { analytics: false, advertising: false };

export function readConsent(cookies: string, now = Date.now()): ConsentRecord | null {
  const matches = cookies.split(';').map(part => part.trim()).filter(part => part.startsWith(`${CONSENT_COOKIE}=`));
  if (matches.length !== 1) return null;
  try {
    const value = JSON.parse(decodeURIComponent(matches[0]!.slice(CONSENT_COOKIE.length + 1)));
    if (!value || typeof value !== 'object' || Array.isArray(value) ||
      Object.keys(value).sort().join(',') !== 'advertising,analytics,decidedAt,version' ||
      value.version !== CONSENT_VERSION || typeof value.analytics !== 'boolean' ||
      typeof value.advertising !== 'boolean' || typeof value.decidedAt !== 'string') return null;
    const timestamp = Date.parse(value.decidedAt);
    if (!Number.isFinite(timestamp) || timestamp > now || now - timestamp >= CONSENT_MAX_AGE * 1000) return null;
    return value as ConsentRecord;
  } catch { return null; }
}

export function createConsent(choices: ConsentChoices, now = Date.now()): ConsentRecord {
  return { version: CONSENT_VERSION, analytics: choices.analytics === true, advertising: choices.advertising === true, decidedAt: new Date(now).toISOString() };
}

export function consentCookie(record: ConsentRecord, secure: boolean): string {
  return `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(record))}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure ? '; Secure' : ''}`;
}

export function sameChoices(a: ConsentChoices, b: ConsentChoices): boolean {
  return a.analytics === b.analytics && a.advertising === b.advertising;
}

export function googleConsent(choices: ConsentChoices) {
  return {
    analytics_storage: choices.analytics ? 'granted' : 'denied',
    ad_storage: choices.advertising ? 'granted' : 'denied',
    ad_user_data: choices.advertising ? 'granted' : 'denied',
    ad_personalization: 'denied',
  } as const;
}

export function clarityConsent(analytics: boolean) {
  return { analytics_Storage: analytics ? 'granted' : 'denied', ad_Storage: 'denied' } as const;
}

export function revokedCookieNames(cookies: string, revoked: ConsentChoices): string[] {
  return cookies.split(';').map(part => part.trim().split('=')[0]!).filter(name =>
    (revoked.analytics && /^(?:_ga(?:_|$)|_gid$|_gat(?:_|$)|_clck$|_clsk$)/.test(name)) ||
    (revoked.advertising && /^(?:_gcl_|_gac_|__gads$|__gpi$)/.test(name)),
  );
}

export function cookieRemovalHeaders(name: string, hostname: string, pathname: string): string[] {
  // Try host-only, current domain and parent domains; JS cannot erase third-party/HttpOnly cookies.
  const domains = [''];
  const labels = hostname.split('.');
  if (!/^\d+(\.\d+){3}$/.test(hostname)) {
    for (let i = 0; i < labels.length - 1; i++) {
      const domain = labels.slice(i).join('.');
      domains.push(`; Domain=${domain}`, `; Domain=.${domain}`);
    }
  }
  const paths = new Set(['/']);
  const segments = pathname.split('/').filter(Boolean);
  for (let i = 1; i <= segments.length; i++) {
    const part = `/${segments.slice(0, i).join('/')}`;
    paths.add(part); paths.add(`${part}/`);
  }
  return [...paths].flatMap(cookiePath => domains.map(domain => `${name}=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=${cookiePath}; SameSite=Lax${domain}`));
}
