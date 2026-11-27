import { createStorage } from './create';
import type { Storage } from './types';

export { KEY_PREFIX, createStorage } from './create';
export { createMemoryStorage } from './memory';
export type { Storage, StorageBackend } from './types';

/** Loaded on first use: the native module is looked up when it is needed, not while this file loads. */
const asyncStorage = async () => (await import('@react-native-async-storage/async-storage')).default;

export const storage: Storage = createStorage({
  getItem: async (key) => (await asyncStorage()).getItem(key),
  setItem: async (key, value) => (await asyncStorage()).setItem(key, value),
  removeItem: async (key) => (await asyncStorage()).removeItem(key),
  allKeys: async () => [...(await (await asyncStorage()).getAllKeys())],
});
