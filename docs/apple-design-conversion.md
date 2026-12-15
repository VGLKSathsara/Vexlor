# Apple-style UI conversion report

Date: 2026-12-15

## Phase 0 — Audit and inventory

### Architecture

- React 18 single-page application built with Vite 5.
- Server-rendered/prerendered production HTML with client hydration.
- Content and pricing are centralized in `src/data/site.js` and `src/data/pricing.js`.
- Page regions: fixed header and navigation, hero, About and social links, Services, Pricing, footer, persistent WhatsApp action, and the existing AdSense unit.
- No router or UI framework; presentation is implemented with React components and plain CSS.

### Existing behavior preserved

- Active-section navigation and scrolling progress.
- Mobile disclosure menu, Escape handling, focus movement, and outside-click closing.
- Persisted light/dark appearance with system preference fallback.
- Offer expiry logic and hydration-safe price snapshot.
- WhatsApp purchase messages and all external service/social links.
- SSR/prerendering, structured data, metadata, PWA assets, AdSense placement, and `ads.txt`.
- Progressive scroll reveals and no-JavaScript navigation/content.

### Key findings

1. `global.css` had accumulated several conflicting visual systems, repeated token definitions, duplicate component rules, and hard-coded brand/social colors. This was the largest maintainability and consistency risk.
2. The hero relied on a decorative canvas/particle treatment and hard-coded colors. It was visually heavy and less predictable across themes and rendering modes.
3. Typography used remote Google fonts even though the conversion brief required the platform system stack.
4. Icon treatments were duplicated between pricing, navigation, and service controls.
5. Social contact actions were icon-only in the main content, reducing discoverability.
6. The underlying navigation, pricing, SSR, SEO, and link behavior was sound and did not require business-logic changes.

## Phase 1 — Design-system foundation

The semantic foundation lives in `src/styles/tokens.css`.

- Typography: `-apple-system`, BlinkMacSystemFont, SF Pro where installed by the OS, Helvetica Neue, Arial, and sans-serif. No Apple font files are redistributed and no remote font request is made.
- Color: neutral light/dark canvases and opaque content surfaces with one restrained teal accent. Semantic roles cover canvas, surfaces, text hierarchy, borders, focus, accent states, featured content, and functional glass.
- Spacing: a 4/8/12/16/24/32/48/64/96 rhythm.
- Shape: soft 12/18/28px corners plus capsule controls where appropriate.
- Elevation: two restrained shadow levels; hierarchy does not depend on shadow alone.
- Motion: 150/250/350ms durations with `cubic-bezier(0.22, 1, 0.36, 1)`.
- Controls: 44px minimum interaction targets and a shared outline icon language using `currentColor`.
- Appearance: explicit light/dark roles, system preference support, stronger-contrast overrides, reduced-motion handling, and reduced-transparency fallbacks.

## Phases 2 and 3 — UX and visual conversion

### Navigation and hierarchy

- Retained the useful active-section pill and fixed navigation behavior.
- Limited glass material to the fixed header and mobile navigation because those are floating functional layers. Content cards remain opaque.
- Converted navigation labels to title case and standardized controls to the 44px target.
- Theme control now derives the browser `theme-color` from the semantic canvas token rather than hard-coded values.

References: Apple HIG `layout.md`, `buttons.md`, `materials.md`, `liquid-glass.md`, and `accessibility.md`; UI UX Pro Max `pro-rules.md` focus, target, and responsive guidance.

### Hero

- Replaced the particle canvas with a deterministic, theme-aware CSS precision motif using the existing Vexlor mark.
- Added a clearer primary/secondary action hierarchy and a compact capability summary.
- Tightened responsive typography and verified no overflow at a true 390px viewport.

References: Apple HIG `typography.md`, `color.md`, `motion.md`, and `branding.md`.

### About and contact

- Added a concise principles hierarchy without unverified business metrics.
- Replaced icon-only main-content social buttons with grouped rows that expose both platform and account handle.
- Kept footer social actions icon-only with descriptive accessible names and tooltips.

References: Apple HIG `accessibility.md`, `layout.md`, `typography.md`, and `buttons.md`.

### Services

- Preserved each venture's custom motif and external destination.
- Standardized motif color, row hierarchy, border, corner, hover, and external-link icon treatment.
- Maintained the stretched primary link and independently operable Telegram action.

References: Apple HIG `layout.md`, `color.md`, `buttons.md`, and `cross-platform.md`.

### Pricing

- Preserved all plans, offer dates, expiry behavior, currency disclosure, WhatsApp messages, and renewal/access caveats.
- Consolidated duplicated price icons into the shared icon component.
- Rebuilt cards with solid semantic surfaces, a single featured state, clearer type hierarchy, and consistent full-width actions.

References: Apple HIG `typography.md`, `color.md`, `accessibility.md`, and `buttons.md`.

### Footer and cleanup

- Unified footer hierarchy and control sizing with the rest of the system.
- Removed the unused `PaperWave` component and obsolete remote-font delivery.
- Updated the architecture section in `README.md`.

## Phase 4 — Verification

- `npm.cmd run build`: pass. Client and SSR bundles build successfully and prerendering completes.
- `npm.cmd test`: 9/9 pass, covering navigable prerendered content, pricing snapshot, structured data, AdSense placement, bundled assets, `ads.txt`, offer expiry, WhatsApp purchase disclosure, no-script mobile navigation, and absence of remote font delivery.
- `git diff --check`: pass; only Windows line-ending notices were reported.
- Desktop visual capture: checked at 1440×1100 in dark appearance.
- Responsive layout: evaluated at a true emulated 390×844 viewport. `innerWidth` and document `scrollWidth` both equal 390; content has 16px gutters and the header remains within bounds.
- Accessibility CSS: visible focus rings, skip link, 44px controls, reduced motion, reduced transparency, stronger contrast, and no content hidden without JavaScript.
- Production CSS reduced from 39.78 KB to 25.80 KB before gzip (8.88 KB to 5.30 KB gzip).

## SwiftUI applicability

Skipped. The repository contains no `.swift` files, Xcode project/workspace, or Swift package manifest, so the SwiftUI-specific review skill was not applicable. No native code was created solely to satisfy the optional phase.

## Constraints and asset policy

- No Apple logos, wallpapers, product imagery, proprietary SF Symbols, or bundled Apple font files were added.
- The Vexlor mark and existing service/social marks were retained as product-owned or service-identifying assets.
- Interface symbols are custom inline vectors that follow a consistent outline language without copying proprietary assets.
