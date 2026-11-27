import { createStorage } from './create';
import type { Storage } from './types';

/** Storage that lives as long as the object: for tests, and for places with no IndexedDB (static export). */
export function createMemoryStorage(): Storage {
  const items = new Map<string, string>();
  return createStorage({
    getItem: async (key) => items.get(key) ?? null,
    setItem: async (key, value) => void items.set(key, value),
    removeItem: async (key) => void items.delete(key),
    allKeys: async () => [...items.keys()],
  });
}
