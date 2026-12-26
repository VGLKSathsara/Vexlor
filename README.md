# Vexlor

Vexlor’s single-page site presents three projects, an interactive trading-risk example, the brand, and trading-tool pricing. It is built with React 18, Vite 5, and plain CSS. The production build prerenders the page so its content and metadata remain available without JavaScript.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173/
npm run build     # writes dist/
npm test          # run after build
npm run preview   # preview the production build
```

Node 18 or newer is required.

## Page structure

Home → Work → Tools → About → Pricing → Questions. Work is the only gallery for Premium Lot Calculator, LY Sweet & Fancy House, and Kadadev Sadaluva. The previous duplicate Services list and Getting Started chooser are no longer rendered. Contact links appear together in About; each project card has one live-project link. The four plan actions in Pricing are distinct purchase enquiries, not a checkout.

Project content, social links, navigation, and pricing are in `src/data/site.js`. The screenshot assets are in `public/project-*.png`. SEO metadata and structured data are in `index.html` and `src/data/seo.js`; edit both when changing page identity or description. Promotion timing is controlled by `PRICING.offer`; verify prices and terms with the business before publishing changes.

## Visual system

The interface uses the VEXLOR Aurora Purple palette: signature purple `#8B2BEE`, bright violet `#B94BFF`, deep purple `#5B16C9`, soft lavender `#D9B8FF`, and midnight `#090617`. Dark mode is the default, with a complete light theme. Layered aurora gradients add slow ambient light; section reveals and card hover states use restrained motion and respect reduced-motion preferences. There are no snow, snowfall, winter, or particle effects. Project screenshots remain content images and retain their original colors. The tokens live in `src/styles/tokens.css`, with components in `global.css`, aurora lighting and hero motion in `motion.css`, and section layouts in `showcase.css`. The palette guide is in `docs/VEXLOR-aurora-purple-design-system.md`. The privacy page has a matching standalone stylesheet at `public/legal.css`.

The font stack uses the system UI face (SF Pro on Apple platforms) without bundling or remotely loading Apple fonts. The layout uses clear hierarchy, generous spacing, native disclosures, 44px minimum controls, reduced-motion support, and glass only where it helps convey layers. The active logo is the approved Vexlor ribbon-V, reconstructed as scalable vector artwork in `public/vexlor-mark.svg`. Run `npm run brand:generate` to deterministically regenerate the SVG, full-bleed install icons, Apple touch icon and social-share image without a browser. Commit all six files together, including the fresh social preview alias (the legacy URL remains valid). The three actual project screenshots are kept intact; the obsolete logo artwork is replaced in place.

## Deployment and checks

`npm run build` creates a static `dist/` site for Vercel. Run `npm test` afterward; tests read that build. `scripts/visual-audit.mjs` can run browser checks when a Chromium browser with remote debugging is available on port 9230. The development server is normally `http://localhost:5173/`. GitHub Actions also runs the responsive browser audit against the production preview, including 320px layouts, menu interactions and reduced motion; screenshots are uploaded as workflow artifacts.

The site includes canonical metadata, a sitemap, robots.txt, a privacy page, and JSON-LD. No third-party advertising scripts or advertisement placements are included.

## Ribbon SEO identity

Homepage and privacy metadata declare the same stable SVG and 192px PNG favicons, Apple touch icon and manifest. Organization JSON-LD uses the approved 512px icon; social metadata uses `/vexlor-ribbon-social.png` (1200 × 630). The older `/social-share.png` path remains valid. After deployment, refresh social link previews. External platforms control display and cache timing.

## Search recovery and mobile images

The original canonical URL, page title and description are preserved. Production generates responsive WebP screenshots (480 and 960px for hospitality and shopping) from the unmodified source PNGs and recreates the legacy favicon.ico URL with the current ribbon artwork. The calculator uses the supplied WebP. Live previews load only on request. Local Vite dev uses PNG fallback; production builds use WebP source selection. Actual PageSpeed scores and search ranking require live verification.
