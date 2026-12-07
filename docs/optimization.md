# Production optimization

- Static prerendering uses React's server renderer at build time, then hydrates the same components in the browser. No server runtime is required.
- Service structured data is generated from the existing service catalog.
- The original particle density, rotation, easing and sequence run on desktop and touch devices. Particle vectors are precomputed and canvas draws are batched. The animation pauses off-screen and resumes where it stopped. Settled particles redraw only for input or environmental changes; reduced-motion preferences show the final frame, and the SVG is a no-canvas/no-JS fallback.
- The existing ad publisher and slot are preserved below primary content; verify fill and revenue with the site's owner.
- Header scrolling is coalesced into animation frames; theme choice is written only on explicit toggle. Stats display their final values rather than animating from zero.
- Fonts load asynchronously with a no-script fallback; validate font-related layout shifts on real devices.
- Hashed Vite assets receive immutable caching; basic response hardening is configured for Vercel.

## Verification
Run `npm install`, `npm run build`, and `npm test`. Tests verify static content, service JSON-LD, bundled assets and existing ad markup.
Use a Vercel preview to compare Lighthouse mobile results against main (at least three cold runs per version); target LCP <= 2.5s, INP <= 200ms and CLS <= 0.1 at the 75th percentile in field data. Check 320px to desktop widths, theme persistence, keyboard navigation, all purchase links, console hydration warnings, ad fill, and browser behavior with JavaScript disabled. The mobile menu/theme button need JS; the page content and purchase links do not.
No pricing, service URLs, or advertising IDs were changed. No production deployment or measured speedup is implied by this patch.
