import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONSENT_MAX_AGE, consentCookie, createConsent, deniedChoices, readConsent } from '../src/lib/tracking/consent.ts';
import { CONSENT_BLOCK_KEY, createConsentPersistence } from '../src/lib/tracking/persistence.ts';
import { CONSENT_SYNC_CHANNEL, CONSENT_SYNC_KEY, CONSENT_SYNC_SIGNAL, CONSENT_SYNC_POLL_MS, createConsentSync } from '../src/lib/tracking/sync.ts';

const analytics = { analytics: true, advertising: false };
const advertising = { analytics: false, advertising: true };
const both = { analytics: true, advertising: true };

// Independent tabs share only browser cookies, broadcast delivery and localStorage.
// Timers/deliveries are controlled so delayed and reordered signals are reproducible.
function browser() {
  const shared = {
    cookie: '', now: Date.UTC(2026, 9, 4, 12), queue: [], signals: new Map(),
    broadcasts: [], writes: [], channels: new Set(), listeners: new Map(), timers: new Map(), nextTimer: 1,
  };
  const unavailable = () => { throw new Error('Unavailable'); };
  const enqueueStorage = (sender, key, newValue) => {
    for (const [owner, listener] of shared.listeners) {
      if (owner !== sender) shared.queue.push(() => listener({ key, newValue }));
    }
  };
  const makeTab = (options = {}) => {
    const tab = { options, invalidations: 0, states: [], current: { ...deniedChoices }, session: new Map(), history: {}, channels: [], closed: 0 };
    const persistence = createConsentPersistence({
      readCookies: () => options.cookieReadThrows ? unavailable() : shared.cookie,
      writeCookie: value => {
        if (options.cookieWritable === false) return;
        shared.cookie = value.includes('Max-Age=0;') ? '' : value.split(';')[0];
      },
      readSession: () => tab.session.get(CONSENT_BLOCK_KEY) ?? null,
      writeSession: () => tab.session.set(CONSENT_BLOCK_KEY, '1'),
      removeSession: () => tab.session.delete(CONSENT_BLOCK_KEY),
      readHistory: () => tab.history,
      writeHistory: value => { tab.history = value; },
    }, true, () => shared.now);
    const refresh = () => {
      tab.current = persistence.read() ?? { ...deniedChoices };
      tab.states.push({ analytics: tab.current.analytics, advertising: tab.current.advertising });
    };
    const port = {
      openChannel: options.broadcast === false ? undefined : name => {
        assert.equal(name, CONSENT_SYNC_CHANNEL);
        if (options.broadcastThrows) return unavailable();
        const record = { owner: tab, listener: null, name };
        shared.channels.add(record);
        tab.channels.push(record);
        return {
          postMessage: message => {
            if (options.postThrows) return unavailable();
            shared.broadcasts.push(message);
            for (const recipient of shared.channels) {
              if (recipient.owner !== tab && recipient.name === name && recipient.listener) {
                const listener = recipient.listener;
                shared.queue.push(() => listener({ data: message }));
              }
            }
          },
          addEventListener: (_type, listener) => {
            if (options.subscribeThrows) return unavailable();
            record.listener = listener;
          },
          removeEventListener: () => { record.listener = null; },
          close: () => { shared.channels.delete(record); tab.closed++; },
        };
      },
      listenStorage: listener => {
        if (options.listenThrows) return unavailable();
        shared.listeners.set(tab, listener);
        return () => shared.listeners.delete(tab);
      },
      writeSignal: (key, value) => {
        shared.writes.push(['set', key, value]);
        if (options.storageThrows) return unavailable();
        const previous = shared.signals.get(key);
        shared.signals.set(key, value);
        if (previous !== value) enqueueStorage(tab, key, value);
      },
      removeSignal: key => {
        shared.writes.push(['remove', key]);
        if (options.storageThrows || options.removeThrows) return unavailable();
        if (shared.signals.delete(key)) enqueueStorage(tab, key, null);
      },
      setInterval: (callback, milliseconds) => {
        assert.equal(milliseconds, CONSENT_SYNC_POLL_MS);
        assert.ok(milliseconds <= 2000 && milliseconds >= 1000);
        const handle = shared.nextTimer++;
        shared.timers.set(handle, { callback, owner: tab });
        return handle;
      },
      clearInterval: handle => shared.timers.delete(handle),
    };
    const sync = createConsentSync(port, () => { tab.invalidations++; refresh(); });
    refresh();
    return Object.assign(tab, {
      sync, persistence,
      save: choices => {
        shared.now++;
        const result = persistence.save(createConsent(choices, shared.now));
        refresh();
        sync.notify(); // A failed save can also have deleted the shared cookie.
        return result;
      },
    });
  };
  return {
    shared, makeTab,
    flush: (reverse = false) => {
      const pending = shared.queue.splice(0);
      if (reverse) pending.reverse();
      pending.forEach(deliver => deliver());
      assert.equal(shared.queue.length, 0, 'receiving a signal must not broadcast a reply');
    },
    tick: () => { for (const timer of [...shared.timers.values()]) timer.callback(); },
    setCookie: choices => { shared.cookie = consentCookie(createConsent(choices, shared.now), true).split(';')[0]; },
  };
}

test('two tabs read the cookie for grants and category-specific withdrawals', () => {
  const env = browser();
  const a = env.makeTab();
  const b = env.makeTab();
  for (const choices of [analytics, both, advertising, deniedChoices]) {
    assert.equal(a.save(choices), true);
    env.flush();
    assert.deepEqual(b.current, readConsent(env.shared.cookie, env.shared.now));
    assert.deepEqual(b.states.at(-1), choices);
  }
  assert.deepEqual(env.shared.broadcasts, Array(4).fill(CONSENT_SYNC_SIGNAL));
  assert.deepEqual(env.shared.writes, []);
  assert.equal(a.invalidations, 0, 'the sender is updated by its own save, not an echo');
  assert.equal(b.invalidations, 4);
});

test('rapid alternating decisions and delayed/reversed messages cannot restore stale preferences', () => {
  const env = browser();
  const a = env.makeTab();
  const b = env.makeTab();
  a.save(both);
  b.save(analytics);
  a.save(advertising);
  b.save(deniedChoices);
  env.flush(true);
  assert.deepEqual(a.states.at(-1), deniedChoices);
  assert.deepEqual(b.states.at(-1), deniedChoices);
  assert.ok(a.states.slice(-2).every(value => !value.analytics && !value.advertising));
  assert.ok(b.states.slice(-2).every(value => !value.analytics && !value.advertising));
  assert.ok(env.shared.broadcasts.every(value => value === 'changed'));
});

test('only the literal invalidation signal is accepted; even a stale valid signal cannot grant', () => {
  const env = browser();
  const a = env.makeTab();
  const b = env.makeTab();
  const receive = b.channels[0].listener;
  for (const data of [null, {}, { analytics: true, advertising: true }, ['changed'], 'accept', 1]) receive({ data });
  assert.equal(b.invalidations, 0);
  a.save(both);
  env.shared.cookie = '';
  env.flush();
  assert.deepEqual(b.current, deniedChoices);
  receive({ data: CONSENT_SYNC_SIGNAL });
  assert.deepEqual(b.current, deniedChoices);
});

test('storage fallback emits a constant ephemeral pulse with no duplicate invalidation for removal', () => {
  const env = browser();
  const a = env.makeTab({ broadcast: false });
  const b = env.makeTab({ broadcast: false });
  for (const choices of [analytics, advertising, deniedChoices]) {
    a.save(choices);
    assert.equal(env.shared.signals.size, 0);
    env.flush();
    assert.deepEqual(b.states.at(-1), choices);
  }
  assert.equal(b.invalidations, 3);
  assert.deepEqual(env.shared.writes, Array.from({ length: 3 }, () => [
    ['set', CONSENT_SYNC_KEY, CONSENT_SYNC_SIGNAL], ['remove', CONSENT_SYNC_KEY],
  ]).flat());
  const receive = env.shared.listeners.get(b);
  for (const event of [{ key: null, newValue: null }, { key: 'other', newValue: 'changed' }, { key: CONSENT_SYNC_KEY, newValue: '{"analytics":true}' }]) receive(event);
  assert.equal(b.invalidations, 3);
});

test('BroadcastChannel construction, subscription and send errors degrade to storage', () => {
  for (const options of [{ broadcastThrows: true }, { subscribeThrows: true }, { postThrows: true }]) {
    const env = browser();
    const a = env.makeTab(options);
    const b = env.makeTab();
    a.save(analytics);
    env.flush();
    assert.deepEqual(b.states.at(-1), analytics);
    assert.equal(env.shared.signals.size, 0);
    if (!options.broadcastThrows) assert.equal(a.closed, 1);
    a.sync.dispose();
    b.sync.dispose();
    assert.equal(env.shared.channels.size, 0);
  }
});

test('polling covers unavailable storage, mixed channel support and missed messages', () => {
  const env = browser();
  const a = env.makeTab();
  const b = env.makeTab({ broadcast: false, storageThrows: true, listenThrows: true });
  a.save(analytics);
  env.flush();
  assert.deepEqual(b.states.at(-1), deniedChoices);
  env.tick();
  assert.deepEqual(b.states.at(-1), analytics);
  b.save(deniedChoices);
  env.flush();
  env.tick();
  assert.deepEqual(a.states.at(-1), deniedChoices);
  assert.equal(env.shared.signals.size, 0);
  assert.equal(env.shared.broadcasts.length, 1);
});

test('invalid, missing, expired or unreadable cookies are denied even after a grant notification', () => {
  for (const fault of ['invalid', 'missing', 'expired', 'unreadable']) {
    const env = browser();
    const a = env.makeTab();
    const b = env.makeTab();
    a.save(both);
    env.flush();
    if (fault === 'invalid') env.shared.cookie = 'tcl_consent=invalid';
    if (fault === 'missing') env.shared.cookie = '';
    if (fault === 'expired') env.shared.now += CONSENT_MAX_AGE * 1000;
    if (fault === 'unreadable') b.options.cookieReadThrows = true;
    env.tick();
    assert.deepEqual(b.current, deniedChoices);
    a.sync.notify();
    env.flush();
    assert.deepEqual(b.current, deniedChoices);
  }
});

test('a failed local save stays denied after incoming grants and polling until an explicit successful save', () => {
  const env = browser();
  env.setCookie(both);
  const a = env.makeTab({ cookieWritable: false });
  const b = env.makeTab();
  assert.equal(a.save(deniedChoices), false);
  assert.deepEqual(a.current, deniedChoices);
  env.flush();
  // The signal cannot replace an undeletable shared grant with authority of its own.
  assert.deepEqual(b.states.at(-1), both);
  b.save(analytics);
  env.flush();
  env.tick();
  assert.deepEqual(a.current, deniedChoices);
  assert.deepEqual(a.persistence.read(), null);
  a.options.cookieWritable = true;
  assert.equal(a.save(advertising), true);
  env.flush();
  assert.deepEqual(a.states.at(-1), advertising);
  assert.deepEqual(b.states.at(-1), advertising);
});

test('a retained storage signal is never read as consent or resent by polling', () => {
  const env = browser();
  const a = env.makeTab({ broadcast: false, removeThrows: true });
  a.save(both);
  assert.equal(env.shared.signals.get(CONSENT_SYNC_KEY), CONSENT_SYNC_SIGNAL);
  env.shared.cookie = '';
  const b = env.makeTab({ broadcast: false });
  assert.deepEqual(b.current, deniedChoices);
  const writes = env.shared.writes.length;
  env.tick();
  assert.deepEqual(b.current, deniedChoices);
  assert.equal(env.shared.writes.length, writes);
});

test('disposal removes listeners, closes channels and cancels polling; queued callbacks and repeated teardown are inert', () => {
  const env = browser();
  const a = env.makeTab();
  const b = env.makeTab();
  a.save(both);
  const lateTick = [...env.shared.timers.values()].find(timer => timer.owner === b).callback;
  const lateStorage = env.shared.listeners.get(b);
  b.sync.dispose();
  b.sync.dispose();
  b.sync.notify();
  env.flush();
  lateTick();
  lateStorage({ key: CONSENT_SYNC_KEY, newValue: CONSENT_SYNC_SIGNAL });
  assert.equal(b.invalidations, 0);
  assert.equal(b.closed, 1);
  assert.equal(env.shared.timers.size, 1);
  assert.equal(env.shared.listeners.size, 1);
  for (let i = 0; i < 5; i++) env.tick();
  assert.equal(a.invalidations, 5, 'one read per scheduled tick, without notification feedback');
  assert.equal(env.shared.broadcasts.length, 1);
  assert.equal(env.shared.writes.length, 0);
  a.sync.dispose();
  assert.equal(env.shared.timers.size, 0);
  assert.equal(env.shared.channels.size, 0);
});
