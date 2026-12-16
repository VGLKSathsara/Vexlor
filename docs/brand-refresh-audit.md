# Vexlor ribbon identity and source audit — 16 December 2026

## Scope and decisions

The approved reference is a dark rounded-square icon with a white and blue ribbon V and a capitalized Vexlor wordmark. The web mark is a vector reconstruction, not the original presentation bitmap. The install icons are full bleed so platform masks can be applied. The social preview uses the same icon and a matching geometric wordmark. Actual screenshots of Kadadev Sadaluva, Premium Lot Calculator and LY Sweet & Fancy House and third-party social-service marks remain unchanged to avoid misrepresenting products or other brands.

## Changes

- Replace the shared SVG, 192px and 512px install icons, 180px Apple touch icon and 1200 × 630 social preview in place; existing SEO, favicon and manifest URLs remain valid.
- Make brand generation deterministic and browser-independent, with source-to-export byte checks and PNG decompression tests.
- Simplify the hero to one fully opaque mark, a readable wordmark and short entry animations; remove duplicative glass/ribbon overlays and continuous animation. Honor reduced motion and preserve the existing four-color UI palette separately from the logo.
- Standardize Vexlor capitalization across header, footer and privacy page; preserve purchase terms, project URLs and pricing.
- Correct the risk example's conflicting minimum values and steps; keep the numeric calculation, accessible error text and browser validity aligned.
- Make the active navigation settle on the last navigable section when the document reaches the bottom.
- Clarify the privacy page wording: the site includes AdSense integration but has no dedicated advertisement placements.
- Extend production build and browser assertions; run the existing Chromium audit in CI and retain screenshots for review.

## Review coverage and limitations

Source review covered page structure, navigation, hero, pricing and purchase links, interactive example, project cards, FAQ, theme and accessibility hooks, styles, assets, prerendering, SEO metadata, manifest, privacy page, hosting headers and CI configuration. Existing code already includes keyboard menu dismissal, a skip link, price-expiration handling, safe external links and static prerendering.

The local work environment cannot resolve GitHub's host or install packages; changes were prepared with the connected GitHub API. No local production build, browser run, live external link verification, deployment or dependency vulnerability scan was performed. CI must pass before merge. Review the screenshot artifacts at desktop and mobile sizes; the vector is an approximation of the approved image and needs visual sign-off.

Follow-up items not changed without business confirmation: verify AdSense consent/CMP settings and actual advertising behavior by region, confirm pricing/access terms with the business owner, verify production and external-service links, add and maintain an npm lockfile for reproducible dependency installation, and run a dependency security audit. Do not claim these checks passed until results are available.
