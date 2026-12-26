/**
 * A small external store backed by localStorage (or sessionStorage), made for
 * React's useSyncExternalStore.
 *
 * - The server and the first client render both see `initial`, so hydration matches.
 * - Other tabs stay in sync through the `storage` event.
 * - If storage is blocked or full, the store keeps working in memory.
 */
export function createPersistentStore(key, { initial, sanitise, area = "localStorage" }) {
  const listeners = new Set();
  let value = initial;
  let loaded = false;

  function load() {
    loaded = true;
    try {
      const saved = window[area].getItem(key);
      value = saved === null ? initial : sanitise(JSON.parse(saved));
    } catch {
      value = initial;
    }
  }

  function notify() {
    listeners.forEach((listener) => listener());
  }

  function handleStorage(event) {
    if (event.key !== key && event.key !== null) return;
    load();
    notify();
  }

  function getSnapshot() {
    if (!loaded) load();
    return value;
  }

  return {
    getSnapshot,
    getServerSnapshot: () => initial,

    subscribe(listener) {
      if (listeners.size === 0) window.addEventListener("storage", handleStorage);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
      };
    },

    update(change) {
      value = change(getSnapshot());
      try {
        window[area].setItem(key, JSON.stringify(value));
      } catch {
        // Storage unavailable: carry on in memory for this visit.
      }
      notify();
    },
  };
}
