# FLEXON frontend

FLEXON, the sports ecosystem: one web app on one domain, built with Expo, Expo Router, TypeScript and NativeWind. It ships as a static export served by nginx, and the same codebase becomes the iOS and Android builds later. Decisions and their reasons are in `docs/decisions.md`.

This folder is self-contained: copy it anywhere and it runs.

## Run

```bash
npm install          # Node 22 (see .nvmrc)
npm run web          # dev server with fast refresh
```

## Verify

```bash
npm run verify       # typecheck -> lint -> unit tests -> web export; prints VERIFY PASS or FAIL
npm run e2e          # Playwright smoke tests against the built dist/ (run verify or build:web first)
```

Playwright is pinned to 1.63.0. Its Chromium must already be installed on the machine.

## Build and preview the static export

```bash
npm run build:web    # expo export -p web, then the PWA step (manifest, icons, service worker)
npm run serve        # serves dist/ on http://127.0.0.1:4321 with the production URL rules
```

`npm run serve` answers URLs the way nginx must: exact file, then `path.html`, then `path/index.html`, then the dynamic shell (`/play/t/anything` is answered by `/play/t/[id].html`), then `+not-found.html` with a 404. The matching nginx `location` rules for the dynamic shells are generated into `dist/.nginx/routes.conf` on every build.

## Where things live

| Path                                                    | What                                                                                                                   |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `app/`                                                  | Expo Router routes. Thin files: each imports a screen from `src/features`                                              |
| `src/theme/`                                            | Design tokens (`tokens.ts` is the single source), `ThemeProvider`, `useTheme`. Read its README before styling anything |
| `src/ui/`                                               | The component kit (two primitives so far: `Screen`, `Text`)                                                            |
| `src/features/<view>/`                                  | Screens, one folder per view. Placeholders for now                                                                     |
| `src/contract/`, `src/api/`, `src/lib/`, `src/storage/` | Stubs with a README each                                                                                               |
| `e2e/`                                                  | Playwright tests                                                                                                       |
| `scripts/`                                              | `verify.sh`, `postexport-pwa.mjs`, `serve-dist.mjs`, `generate-pwa-icons.mjs`                                          |

The full README is written at handover.
