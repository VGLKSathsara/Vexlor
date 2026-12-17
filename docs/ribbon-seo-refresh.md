# Ribbon brand SEO refresh

Updated December 17, 2026. Approved artwork reused without changing the design or hero animation.

- Stable SVG favicon and 192px PNG alternative; 512px organization PNG with explicit ImageObject identity, dimensions and caption.
- New social preview URL `/vexlor-ribbon-social.png` with the exact current 1200 × 630 artwork. Legacy path remains available. Generator maintains both.
- Homepage and privacy Open Graph and X metadata aligned; description names actual Forex and crypto tools, trading journal, Chart Skin Pro, shopping and stays.
- Manifest name, description, language, scope and icon purpose consistent. Sitemap updated; privacy text, Search Console verification and AdSense preserved.
- Tests check image bytes, dimensions, schema and metadata consistency.

References: https://developers.google.com/search/docs/appearance/favicon-in-search ; https://developers.google.com/search/docs/appearance/structured-data/organization ; https://developers.google.com/search/docs/appearance/site-names ; https://ogp.me/

After deployment: verify canonical HTML and public image URLs, validate structured data, request indexing in Search Console, and refresh social platform caches. Google and social platforms determine when the new logo appears; no ranking guarantee. No live Search Console or social cache updates are performed by this PR.

## Search recovery follow-up

The reported ranking drop predates deployment of PR #47 (production was b82715a on inspection). Comparing December 15 and current main showed matching canonical title and description, but the redesign removed the legacy ICO and diluted visible brand copy. Restore a compatible ICO from the new logo, preserve the previous search description, make the brand and real services explicit in visible content, restore the pricing shortcut, and optimize the 2,441,273-byte combined source project screenshots using responsive WebP variants. The report URL was opened but its metrics were inaccessible, so these are source-based fixes, not measured PageSpeed improvements. Keep Search Console verification, ads configuration, canonical URL, site name and approved logo unchanged. Check URL Inspection, Performance query comparisons, indexing and crawl reports after deployment; do not guarantee a top-three result.
