# src/storage

The key-value storage interface and its two adapters (decision L-05): IndexedDB on web (through `idb-keyval`) and AsyncStorage on native. It will hold the session, the theme override (wired into `ThemeProvider` through `initialPreference` and `onPreferenceChange`), the referee's offline rally queue and the query cache. Views and the API client depend on the interface, never on an adapter. No code yet.
