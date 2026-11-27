# src/storage

The key-value storage interface (decision L-05) and its adapters. It holds the session, the theme choice (wired into `ThemeProvider` through `initialPreference` and `onPreferenceChange`), the referee's offline rally queue, the mock backend's snapshot and the query cache.

| File | What it is |
|---|---|
| `types.ts` | `Storage`: `get(key, schema)`, `set`, `remove`, `keys(prefix?)`. Every read is parsed by a Zod schema; a missing key or a value that no longer fits gives `null`. |
| `create.ts` | `createStorage(backend)`: the one place with the `flexon:` key prefix, JSON and the schema check. |
| `memory.ts` | `createMemoryStorage()`: for tests and for Node. |
| `index.web.ts` | Web: IndexedDB through `idb-keyval` (memory while the static export renders in Node). |
| `index.native.ts` | iOS and Android: AsyncStorage, loaded on first use. |
| `index.ts` | What the type checker and plain Node resolve: the memory adapter. |

Import `storage` from `@/storage`; the bundler picks the file by platform, so the web bundle never holds AsyncStorage and the native one never holds `idb-keyval`. Code that must be testable takes a `Storage` as an argument and gets `createMemoryStorage()` in tests.
