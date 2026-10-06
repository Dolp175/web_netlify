// Messages only invalidate a cached decision. The caller must re-read its cookie
// through persistence.read(); neither transport is an authority for consent.
export const CONSENT_SYNC_CHANNEL = 'tcl-consent';
export const CONSENT_SYNC_KEY = 'tcl_consent_signal';
export const CONSENT_SYNC_SIGNAL = 'changed';
export const CONSENT_SYNC_POLL_MS = 1500;

interface ConsentSyncMessage { data: unknown; }
interface ConsentSyncStorageEvent { key: string | null; newValue: string | null; }

export interface ConsentSyncChannel {
  postMessage: (message: string) => void;
  addEventListener: (type: 'message', listener: (event: ConsentSyncMessage) => void) => void;
  removeEventListener: (type: 'message', listener: (event: ConsentSyncMessage) => void) => void;
  close: () => void;
}

export interface ConsentSyncPort {
  openChannel?: (name: string) => ConsentSyncChannel | null;
  // The browser adapter filters for this origin's localStorage events.
  listenStorage: (listener: (event: ConsentSyncStorageEvent) => void) => () => void;
  writeSignal: (key: string, value: string) => void;
  removeSignal: (key: string) => void;
  setInterval: (callback: () => void, milliseconds: number) => unknown;
  clearInterval: (handle: unknown) => void;
}

export function createConsentSync(port: ConsentSyncPort, onInvalidate: () => void) {
  let disposed = false;
  let invalidating = false;
  let channel: ConsentSyncChannel | null = null;
  let unsubscribeStorage: (() => void) | undefined;
  let polling: { handle: unknown } | undefined;

  const invalidate = () => {
    if (disposed || invalidating) return;
    invalidating = true;
    try { onInvalidate(); } finally { invalidating = false; }
  };
  const receiveMessage = (event: ConsentSyncMessage) => {
    if (event.data === CONSENT_SYNC_SIGNAL) invalidate();
  };
  const receiveStorage = (event: ConsentSyncStorageEvent) => {
    if (event.key === CONSENT_SYNC_KEY && event.newValue === CONSENT_SYNC_SIGNAL) invalidate();
  };
  const closeChannel = () => {
    const previous = channel;
    channel = null;
    try { previous?.removeEventListener('message', receiveMessage); } catch { /* Best-effort teardown. */ }
    try { previous?.close(); } catch { /* Restricted/closed channels must not block disposal. */ }
  };

  try {
    channel = port.openChannel?.(CONSENT_SYNC_CHANNEL) ?? null;
    channel?.addEventListener('message', receiveMessage);
  } catch { closeChannel(); }
  // Keep listening even with BroadcastChannel: another tab may need the fallback.
  try { unsubscribeStorage = port.listenStorage(receiveStorage); } catch { /* Polling remains available. */ }
  // Also covers mixed channel support, missed events and cookie expiration.
  // Background tabs may throttle timers; focus/pageshow/visibility belong to the caller.
  try { polling = { handle: port.setInterval(invalidate, CONSENT_SYNC_POLL_MS) }; } catch { /* Event transports still work. */ }

  return {
    notify: () => {
      if (disposed) return;
      if (channel) {
        try { channel.postMessage(CONSENT_SYNC_SIGNAL); return; } catch { closeChannel(); }
      }
      // A constant set/remove pulse contains no preference, timestamp or ID.
      // Never read a retained signal at startup: even a delayed pulse only rereads
      // the current cookie. The sender updates itself without receiving its pulse.
      try { port.writeSignal(CONSENT_SYNC_KEY, CONSENT_SYNC_SIGNAL); } catch { /* Polling is the final fallback. */ }
      finally { try { port.removeSignal(CONSENT_SYNC_KEY); } catch { /* A leftover constant cannot grant consent. */ } }
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      closeChannel();
      try { unsubscribeStorage?.(); } catch { /* Late events are ignored by the disposed guard. */ }
      if (polling) {
        try { port.clearInterval(polling.handle); } catch { /* Late ticks are ignored too. */ }
        polling = undefined;
      }
    },
  };
}
