# Native readiness: from this codebase to iOS and Android

L-02 locks one codebase: the web app now, iOS and Android later with Expo and no rewrite. This page lists what in the code is web-only today, what native counterpart already exists, and the work left to ship the two native builds. It comes from reading the code in this folder (paths below). Nothing here has been run on a device or simulator.

**What was run:** `EXPO_PUBLIC_API_ADAPTER=mock npx expo export -p ios -p android` bundles without error. iOS: 2,278 modules. Android: 2,274. Each comes to a Hermes bytecode bundle of about 7 MB. So no web-only import breaks the native JavaScript build. It says nothing about how the views behave at run time.

## Already in place for native

| Area | Web | Native counterpart | Where |
|---|---|---|---|
| Key-value storage (session, theme choice, the referee's rally queue, query cache, mock snapshot) | IndexedDB through `idb-keyval`, falling back to memory when the browser refuses (`isDurable()` false) | AsyncStorage, loaded on first use. One test suite runs over the memory, web and native adapters | `src/storage/index.web.ts`, `index.native.ts`, `__tests__/adapters.test.ts` |
| Fonts | WOFF2 subsets | The package TTFs; the splash screen waits for them (`SplashScreen.preventAutoHideAsync`) | `src/theme/fontFiles.web.ts`, `fontFiles.ts`, `app/_layout.tsx` |
| Theme colours | CSS variables from `global.css`, plus a `data-theme` attribute set before first paint | NativeWind `vars()` per scheme on the root view (`nativeVars`) | `src/theme/ThemeProvider.tsx` |
| Hero, court art, icons, outline numerals | Sizes and colours from CSS classes (so the static HTML is right before hydration) | Sizes worked out from `useWindowDimensions`, colours from `useTheme().colors` | `src/ui/Hero.tsx`, `src/ui/art/CourtPerspective.tsx`, `src/ui/art/Icon.tsx`, `src/ui/art/OutlineNumeral.tsx` |
| Date field | A real `<input type="date">` under a drawn box, with a `<label>` | `NativeDateField`, a DD/MM/YYYY text field | `src/ui/DateField.tsx` |
| Sharing a match | Web Share API, then a copied link, plus a score card drawn on a canvas | React Native `Share.share` with the text and link (no card image) | `src/features/play/match/share.ts` |
| Gesture handler root | A plain view (no gestures on the web) | `GestureHandlerRootView` | `src/ui/GestureRoot.tsx`, `GestureRoot.web.tsx` |
| Enter on links | A key listener that makes Enter open `role="link"` elements | No-op (no keyboard links) | `src/ui/useLinkKeys.ts`, `useLinkKeys.web.ts` |
| Reanimated | A slim entry with only the names the code uses (bundle size) | The full package | `scripts/metro/reanimated-web.js`, `metro.config.js` (web only) |
| Photo resize before upload | Canvas, WebP or JPEG | A typed stub that answers `not_implemented` (D-C21 names `expo-image-manipulator` for it) | `src/api/media/resize.ts`, `resize.native.ts` |
| CSS-only props (scroll snap, hidden scrollbars) | Passed through by `webStyle()` | `webStyle()` returns `{}` | `src/ui/webStyle.ts` |
| Deep links | URLs | `scheme: "flexon"` in `app.json`; Expo Router maps the same paths | `app.json`, `app/` |

## Web-only today, with no native counterpart yet

| Feature | Web code | What happens on native today | Native work |
|---|---|---|---|
| Screen wake lock for the scorer (NEW-021) | `navigator.wakeLock`, asked again when the tab is shown | `useWakeLock` stays `idle`: the screen can sleep mid-match | `expo-keep-awake` (`activateKeepAwakeAsync` while the scorer is open) behind the same `WakeState` |
| One scorer per device (a second tab is read-only) | Web Locks (`navigator.locks`) in `tabLock` | No lock (there are no tabs). Fine as is | None |
| Tab-to-tab sync in the mock | `BroadcastChannel('flexon-mock')`, leader election with Web Locks, per-tab session in `sessionStorage` | Channel and lock are `null`: one instance, which is right for an app | None for the mock. The Supabase adapter uses Realtime |
| Service worker, offline shell, update banner | `app/+html.tsx` registers `/sw.js` (written by `scripts/postexport-pwa.mjs`); `src/api/hooks/app-update.ts` reads `navigator.serviceWorker` | `+html.tsx` is web only; the update hook finds no service worker and stays quiet | Updates through `expo-updates` (EAS Update) if wanted. Offline matters only for the scorer, whose queue is already in storage |
| Install prompt, manifest, icons | `scripts/postexport-pwa.mjs` | n/a | App icons and adaptive icon in `app.json` (only `icon` is set today) |
| Choosing photos (entry, profile and squad photos, tournament cover and gallery) | A hidden `<input type="file">`, `URL.createObjectURL` for previews | Entry, profile and squad photos: hidden (`canPick`, `canPickPhoto` are false off the web). Tournament cover and gallery: the button shows, but `pickFiles` answers no files | `expo-image-picker`, then `resize.native.ts` with `expo-image-manipulator`; camera and photo-library permission strings |
| Downloads and copying (organiser's exports, links) | `src/features/organiser/create/web.ts`: Blob download, `navigator.clipboard` | `isWeb()` guards return false or empty | `expo-file-system` plus `expo-sharing` for files; `expo-clipboard` for copying |
| Pasting a login code; WebOTP | `navigator.clipboard.readText`, `navigator.credentials.get({ otp })` | Neither offered; the code is typed | `expo-clipboard` for Paste; SMS autofill comes from `textContentType="oneTimeCode"` (iOS) and `autoComplete="sms-otp"` (Android) on the input |
| Browser notifications for follows and alerts | `Notification` API (`src/features/play/notifications.tsx`, `FollowButton.tsx`), permission asked on first follow | `NotificationBridge` renders nothing; no permission is asked | Push with `expo-notifications`: device token to the backend, a server sender. This is backend work as well (not in the Supabase stub) |
| YouTube stream on the match page | An `<iframe>` after the poster is pressed | The poster shows, but pressing it renders no player (`playing && Platform.OS === 'web'`) | `react-native-webview` with the embed URL, or open YouTube through `Linking` |
| Printing (court QR sheet, schedule print view) | `window.print()` and a print stylesheet injected into the page | The print button does nothing (`Platform.OS === 'web' ? window.print() : undefined`) | `expo-print` (HTML to PDF), or share the referee links instead |
| Absolute links in copy and QR codes | `window.location.origin` (court QR, ticket, match links) | Paths only (`/ref/court/1`) | A configured public origin (an `EXPO_PUBLIC_` variable) so links and QR codes from the app point at the web app |
| Checkout hand-off to UPI | `navigator.userAgent` to tell phone from desktop | Treated as a phone | Razorpay's React Native SDK in place of the web checkout when the real gateway lands |
| Theme choice before first paint | `localStorage` mirror read by the inline script in `app/+html.tsx` | Read from storage after start (`initialPreference`); no inline script | Check for a flash of the device scheme on start |
| Referee pre-match drafts and the logout clean-up of them | `localStorage` (`src/features/ref/device.ts`, `src/api/hooks/session.ts`) | `local()` is `null`: drafts are not kept across a restart | Move the drafts to `@/storage` (AsyncStorage) so they survive a restart |
| Supabase session tokens | supabase-js keeps them in web storage (`src/api/supabase/auth.ts`, a documented stub; supabase-js is not a dependency yet) | n/a | Give supabase-js AsyncStorage as its `storage` (or `expo-secure-store` for tokens) when the adapter is built |
| Keyboard: Enter on links, focusable scrollers, `tabIndex` | `useLinkKeys.web.ts`, `tabIndex` on scroll views | Ignored on native | None. Check VoiceOver and TalkBack order and names instead |
| Static export and hydration guards | `useHydrated()`, `[id].html` shells, `generateStaticParams` | Harmless: always true after the first render | None |

## Work list to ship iOS and Android with Expo

1. **App identity and build config.** `app.json` has no `ios.bundleIdentifier`, no `android.package`, no adaptive icon and no permission strings. There is no `eas.json`. Add them, and set up EAS Build profiles (development, preview, production) with a mock build and a Supabase build, as the web has.
2. **Run it.** A development build on an iOS simulator and an Android emulator, then a pass over every view at phone and tablet sizes. The bundle compiles. Nothing has been checked on screen. Look first at Hero, CourtPerspective and the scorer, which have the most web/native branching.
3. **Scorer on a device:** keep-awake (`expo-keep-awake`), the rally queue in AsyncStorage across a restart and offline, the referee drafts moved off `localStorage`, and haptics if the design wants them.
4. **Photos:** `expo-image-picker` plus `expo-image-manipulator` in `resize.native.ts` (D-C21), and the pick controls turned on for native.
5. **Push notifications** for follows and alerts: `expo-notifications`, a device-token table and a sender on the backend. Replaces the browser `Notification` path.
6. **Stream:** `react-native-webview` for the YouTube embed, or open the YouTube app through `Linking`.
7. **Files, clipboard, print:** `expo-clipboard`, `expo-file-system` with `expo-sharing`, `expo-print` for the organiser's exports, QR sheet and schedule.
8. **Public origin** for links and QR codes made on a device (an `EXPO_PUBLIC_` variable).
9. **Payments:** Razorpay's native SDK in place of the web checkout when the real gateway goes in (L-14).
10. **Universal links and app links** (`associatedDomains`, `intentFilters`) if web links should open the app. The `flexon` scheme alone covers links made inside the app.
11. **Auth storage:** supabase-js with AsyncStorage or SecureStore once the Supabase adapter is built.
12. **Native accessibility:** VoiceOver and TalkBack over the main flows. `accessibilityLabel` and roles are already set on every control for the web, and React Native uses the same props.
13. **Unit tests:** `jest-expo` already runs the suite. The storage adapter suite covers the native adapter. Add tests for each native module wrapper as it lands.
