import { CONSENT_COOKIE, consentCookie, readConsent, sameChoices, type ConsentRecord } from './consent.ts';

// A necessary, tab-scoped safety flag, created only when saving a choice fails.
// It never stores categories, dates, attribution or an identifier.
export const CONSENT_BLOCK_KEY = 'tcl_consent_blocked';

export interface ConsentPersistencePort {
  readCookies: () => string;
  writeCookie: (value: string) => void;
  readSession: () => string | null;
  writeSession: () => void;
  removeSession: () => void;
  readHistory: () => unknown;
  writeHistory: (value: Record<string, unknown>) => void;
}

export function createConsentPersistence(port: ConsentPersistencePort, secure: boolean, now = Date.now) {
  let memoryBlocked = false;
  const sessionBlocked = () => { try { return port.readSession() === '1'; } catch { return false; } };
  const historyState = (): Record<string, unknown> => {
    try {
      const state = port.readHistory();
      return state && typeof state === 'object' && !Array.isArray(state) ? state as Record<string, unknown> : {};
    } catch { return {}; }
  };
  const historyBlocked = () => historyState()[CONSENT_BLOCK_KEY] === true;
  const rawRead = () => { try { return readConsent(port.readCookies(), now()); } catch { return null; } };

  const block = () => {
    memoryBlocked = true;
    try { port.writeSession(); } catch { /* Cookie/storage restrictions can differ. */ }
    if (!sessionBlocked()) {
      // Reload retains history.state. This fallback cannot cover a new document's
      // independent history entry when sessionStorage is unavailable.
      try { port.writeHistory({ ...historyState(), [CONSENT_BLOCK_KEY]: true }); } catch { /* Keep this document blocked. */ }
    }
  };

  const clearBlock = () => {
    try { port.removeSession(); } catch { /* A surviving flag remains a denial. */ }
    if (historyBlocked()) {
      const state = { ...historyState() };
      delete state[CONSENT_BLOCK_KEY];
      try { port.writeHistory(state); } catch { /* A surviving flag remains a denial. */ }
    }
    memoryBlocked = sessionBlocked() || historyBlocked();
    return !memoryBlocked;
  };

  return {
    read: (): ConsentRecord | null => memoryBlocked || sessionBlocked() || historyBlocked() ? null : rawRead(),
    save: (next: ConsentRecord): boolean => {
      let persisted = false;
      try {
        port.writeCookie(consentCookie(next, secure));
        // Deliberately read the cookie without the failure guard: an explicit,
        // successful later choice is the only operation that may clear it.
        const stored = rawRead();
        persisted = stored?.decidedAt === next.decidedAt && sameChoices(stored, next);
      } catch { /* Fail closed on inaccessible or ignored cookie writes. */ }
      if (persisted && clearBlock()) return true;
      block();
      try { port.writeCookie(`${CONSENT_COOKIE}=; Max-Age=0; Path=/; SameSite=Lax${secure ? '; Secure' : ''}`); } catch { /* The guard also covers an undeletable old grant. */ }
      return false;
    },
  };
}
