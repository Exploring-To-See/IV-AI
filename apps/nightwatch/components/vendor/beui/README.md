# beUI components (vendored)

Copied by hand from github.com/starc007/ui-components at commit `149769ae7986dd06626c93dc0bc928492576028b` (2 Dec 2026), MIT (`LICENSE.upstream`). Vetted 3 Dec 2026 with `skill-vetting`: no network calls, no install scripts run. Not installed through the shadcn registry or the beUI MCP, since those serve the newest version rather than a pinned one.

| File | Upstream | Changes |
|---|---|---|
| `tilt-card.tsx` | `components/motion/tilt-card.tsx` | Imports point at local helpers; the glare uses Nightwatch's bone colour instead of `--foreground`; the hover hook and spring are inlined |
| `ringing-bell.tsx` | `components/motion/notification-bell.tsx` | Bell glyph only (the header keeps its link and badge); rings once after load when there is something unread, and whenever the count goes up; strobe ring waves; no sound or i18n |
| `morph-glyph.tsx` | the plus/check glyph inside `components/motion/follow-button.tsx` | Only the two-stroke morph, used inside Nightwatch's own follow button |
