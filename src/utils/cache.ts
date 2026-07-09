const CACHE_DURATION = 10 * 60 * 1000;

type CacheEnvelope<T> = {
  value: T;
  expiresAt: number;
};

export function readCache<T>(key: string): T | null {
  if (typeof window === "undefined") return null;

  try {
    const cached = window.localStorage.getItem(key);
    if (!cached) return null;

    const parsed = JSON.parse(cached) as CacheEnvelope<T>;
    if (Date.now() > parsed.expiresAt) {
      window.localStorage.removeItem(key);
      return null;
    }

    return parsed.value;
  } catch {
    window.localStorage.removeItem(key);
    return null;
  }
}

export function writeCache<T>(key: string, value: T) {
  if (typeof window === "undefined") return;

  const payload: CacheEnvelope<T> = {
    value,
    expiresAt: Date.now() + CACHE_DURATION
  };

  window.localStorage.setItem(key, JSON.stringify(payload));
}

export { CACHE_DURATION };
