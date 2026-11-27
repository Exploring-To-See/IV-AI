import { del, get, keys, set } from 'idb-keyval';

import { createStorage } from './create';
import { createMemoryStorage } from './memory';
import type { Storage } from './types';

export { KEY_PREFIX, createStorage } from './create';
export { createMemoryStorage } from './memory';
export type { Storage, StorageBackend } from './types';

/** IndexedDB through idb-keyval. The database opens on the first call, never while the module loads. */
const indexedDbStorage = (): Storage =>
  createStorage({
    getItem: async (key) => (await get<string>(key)) ?? null,
    setItem: (key, value) => set(key, value),
    removeItem: (key) => del(key),
    allKeys: async () => (await keys()).filter((key): key is string => typeof key === 'string'),
  });

/** The static export renders pages in Node, where there is no IndexedDB: memory there, IndexedDB in a browser. */
export const storage: Storage =
  typeof indexedDB === 'undefined' ? createMemoryStorage() : indexedDbStorage();
