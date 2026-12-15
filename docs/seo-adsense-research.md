# SEO and AdSense research for Vexlor

Reviewed 2026-12-15 against the deployed site (`https://vexlorlk.vercel.app/`) and the repository. Guidance below uses only Google first-party documentation and Schema.org.

## Executive findings

Vexlor already has a solid technical baseline: the live home page, `robots.txt`, `sitemap.xml`, and `ads.txt` return `200`; the React page is statically prerendered into the initial HTML and then hydrated; and the initial HTML contains a title, description, self-canonical, Organization/WebSite/Service JSON-LD, AdSense account metadata, and one manual responsive ad unit.

Highest-priority improvements:

1. Add an accessible privacy policy before treating the AdSense setup as production-complete. Google requires publishers to disclose data collection, sharing, usage, cookies and other identifiers; merely including an ad tag can cause data transfer or cookie activity. Configure a suitable consent flow for visitors in the EEA, UK, and Switzerland.
2. Keep the existing prerendering. It is Google's recommended direction for JavaScript sites. Verify the deployed render in Search Console URL Inspection after every material release.
3. Make the visible main heading describe the actual business/services more directly. Google's title link system considers the `<title>`, visible main title, headings, `og:title`, links, and WebSite data; Vexlor's current title is descriptive, but “Move forward. Stay precise.” is much less specific.
4. Reserve meaningful space for the manual ad. `.site-ad` currently has only `min-height: 1px`, so a filled ad can create layout shift. Validate the result with field Core Web Vitals, not a single Lighthouse run.
5. Keep structured data strictly factual. The existing Organization and WebSite nodes are appropriate. Service/Offer markup may improve machine understanding, but Google does not list `Service` as a dedicated rich-result type, so it must not be embellished in pursuit of a visual result.

## Search metadata and canonical URL

- Keep one descriptive, concise `<title>` that agrees with the page's visible subject. The existing `Vexlor | Trading Tools & Digital Services in Sri Lanka` is reasonable, but the broad title should remain supported by substantial visible content. Google may generate a different title link when the title, prominent heading, or other signals do not align. [Google: influencing title links](https://developers.google.com/search/docs/appearance/title-link)
- Keep the meta description as a short, accurate page summary. Google primarily builds snippets from page content and may use the meta description only when it is a better summary. Avoid a keyword list; unique descriptions become important if Vexlor later gains separate service pages. [Google: snippets and meta descriptions](https://developers.google.com/search/docs/appearance/snippet)
- The deployed self-referencing canonical, `https://vexlorlk.vercel.app/`, is correctly present in the original HTML. Keep it stable and make the sitemap and internal links use the same URL. If Vexlor moves to a custom domain, first choose the final domain, redirect the Vercel URL, and update canonical, sitemap, Open Graph URLs, and JSON-LD together. Google describes redirects and `rel="canonical"` as strong signals and sitemap inclusion as a weaker supporting signal. [Google: canonical URL methods](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- The current `<meta name="keywords">` has no Google Search value and can be removed; Google explicitly ignores it for indexing and ranking. The explicit `index, follow` robots directives are harmless but duplicate the default behavior. [Google: supported and unsupported meta tags](https://developers.google.com/search/docs/crawling-indexing/special-tags)
- Keep important metadata in the initial HTML, as it is now. Google recommends avoiding JavaScript injection/change of meta tags where possible and specifically recommends not changing an HTML canonical with JavaScript. [Google: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

## Structured data

General rule: markup must describe content visible to users, remain current, and not misrepresent ownership, affiliation, pricing, or reviews. JSON-LD is Google's recommended format, but valid markup never guarantees a rich result. Validate supported features with Rich Results Test, general schema syntax with Schema Markup Validator, and the deployed page with URL Inspection. [Google: general structured-data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

### Organization and WebSite

- The home-page `Organization` node already has useful `name`, `url`, `logo`, `image`, `description`, `areaServed`, and social `sameAs` fields. Retain its stable `@id`. Add `telephone`, `contactPoint`, `email`, address, legal identifiers, or an alternate name only when the owner confirms they are public and accurate. Google recommends adding applicable, user-useful properties rather than inventing values; there are no universally required Organization properties. [Google: Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- The `WebSite` node is correctly on the home page with `name` and canonical `url`, and it links to the publisher Organization. This is Google's primary structured-data signal for a preferred site name. Keep the name `Vexlor` consistent with the title, `og:site_name`, logo/brand text, and visible page. An `alternateName` is optional only if the brand genuinely uses one. [Google: site-name/WebSite structured data](https://developers.google.com/search/docs/appearance/site-names)

### Service and Offer

- The build currently emits an `ItemList` of `Service` items in initial HTML. The properties `name`, `description`, `url`, `provider`, and `areaServed` are valid concepts. Schema.org also permits `serviceType`, `offers`, and service catalogs. [Schema.org: Service](https://schema.org/Service)
- Confirm that Vexlor truly provides each linked service before retaining `provider: Vexlor`; two cards lead to separate shop/stay domains, and structured data must not imply an unverified ownership or provider relationship. The JSON-LD descriptions and URLs must match what users can see.
- Google currently has no dedicated `Service` rich-result entry in its supported feature gallery. Service markup can still clarify meaning, but it should not be presented as a promise of enhanced display. [Google: supported structured-data gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)
- Add `Offer` only for genuine, currently purchasable plans whose public price and terms are confirmed. For a service offer, nest an `Offer` under the relevant `Service` and include an exact `price`, three-letter `priceCurrency`, purchase/contact `url`, appropriate `availability`, and a validity date only when the deadline is real. Schema.org supports an Offer for performing a service. [Schema.org: Offer](https://schema.org/Offer)
- Do not use Product/Offer markup solely to obtain a product rich result. Google's product rich-result guidance is for pages focused on a single product (or variants) and requires the visible page to support the marked-up price/availability. The current one-page multi-service overview is not a single-product landing page. [Google: Product and Offer snippets](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)
- The repository itself flags the advertised USD currency and some access durations for confirmation. Those business facts must be resolved before adding price Offer data. Expired promotional Offer markup must be updated or removed at the same time as the visible promotion.

## Robots, sitemap, and JavaScript rendering

- The current root `robots.txt` allows all crawlers and points to the absolute sitemap URL. `Allow: /` is effectively the same as having no restrictions, which is suitable for this public one-page site. Robots rules control crawling, not reliable de-indexing; use a crawlable `noindex` page or authentication when that is the actual goal. [Google: useful robots.txt rules](https://developers.google.com/crawling/docs/robots-txt/useful-robots-txt-rules) and [Google: noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- The sitemap correctly contains the sole canonical URL and is discoverable from `robots.txt`. Keep `<lastmod>` only when it reflects the last significant page/content/structured-data update. Google ignores the current `<changefreq>` and `<priority>` values, so they may be removed. Submit/monitor the sitemap in Search Console when verified account access is available. [Google: build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- Continue static prerendering plus hydration. Google calls dynamic rendering a workaround and recommends server-side rendering, static rendering, or hydration instead. Initial HTML should keep all primary headings, service/pricing copy, links, and structured data; avoid making essential content depend on interaction, storage, or delayed API calls. [Google: dynamic rendering guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering)
- If separate SPA routes are introduced, give each indexable view a real URL, crawlable `<a href>` links, a unique title/description/canonical, and meaningful HTTP status codes. Do not use URL fragments to represent separate pages, and ensure missing routes return a real `404` or become `noindex` rather than a soft 404. [Google: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

## Core Web Vitals

Google's “good” targets are LCP within 2.5 seconds, INP under 200 ms, and CLS under 0.1, assessed at the 75th percentile separately for mobile and desktop field visits. Core Web Vitals support good experience and Search performance but are not a substitute for useful content. Use Search Console's Core Web Vitals report and PageSpeed Insights field data; use Lighthouse/lab tests to diagnose, not to claim real-user success. Low-traffic sites may lack enough field data. [Google: Core Web Vitals and Search](https://developers.google.com/search/docs/appearance/core-web-vitals) and [Google: PageSpeed Insights data](https://developers.google.com/speed/docs/insights/v5/about)

For this site, prioritize:

- Give the responsive ad container a tested reserved size/min-height per breakpoint, or collapse it without a visible jump when no ad fills. The present `1px` minimum does not reserve realistic ad space.
- Keep explicit dimensions/aspect ratios for the hero, logo, social image, and other media; avoid inserting banners above already rendered content.
- Keep third-party scripts limited. The AdSense loader is already asynchronous, but it still adds network and main-thread cost; measure with and without ads to isolate impact.
- Keep the prerendered primary content, minimize the initial JavaScript/CSS needed for the hero, and ensure decorative animation does not delay the LCP element or create long interactions.

## AdSense implementation and policy

### ads.txt and code identity

- The live root file contains `google.com, pub-4321351170191904, DIRECT, f08c47fec0942fa0`, and that publisher number matches the `ca-pub-4321351170191904` value in the page's AdSense meta/script/ad unit. This has the format Google documents. The authoritative line must nevertheless be copied/verified in the owner's AdSense account; public matching cannot prove account ownership or authorization. [Google: ads.txt guide](https://support.google.com/adsense/answer/12171612)
- Keep `ads.txt` at `/ads.txt`, publicly readable, and monitor its status in AdSense. Changes can take days and, for low-request sites, up to a month to appear. Never invent a publisher ID, mark a reseller `DIRECT`, or add an ad network without that network's supplied record. [Google: resolving ads.txt issues](https://support.google.com/adsense/answer/12171244)

### Auto ads versus manual units

- Auto ads use the site-wide AdSense code and let Google select placements; the AdSense dashboard provides format, ad-load/spacing, excluded-area, and excluded-page controls. Manual ad units give exact placement control and require both the publisher code and an account-created `data-ad-slot`. [Google: Auto ads versus ad units](https://support.google.com/adsense/answer/7037624), [Google: Auto ads settings](https://support.google.com/adsense/answer/9305577), and [Google: obtain AdSense/ad-unit code](https://support.google.com/adsense/answer/9274019)
- The repository has one manual responsive unit below the primary React root. That is a conservative placement for a small business landing page. Keep it clearly separated from navigation, purchase/contact buttons, and the floating WhatsApp control. If a visible heading labels the unit, Google's placement guidance permits only “Advertisements” or “Sponsored Links”; the existing screen-reader-only `aria-label="Advertisement"` is not a visible click prompt.
- Auto ads can coexist with existing units, but whether Auto ads are enabled and how they are tuned is account state that source code cannot reveal. If enabled, preview placements and exclude the header/navigation, pricing CTAs, service cards, and other interactive areas. Start with low ad load and inspect mobile layouts.

### Placement and inventory policies

- Do not encourage clicks, draw unnatural attention to ads, mimic site navigation/content, or place ads close enough to links/buttons/touch controls to cause accidental clicks. [Google: ad placement policies](https://support.google.com/adsense/answer/1346295)
- Ads must not interfere with content or actions, appear on low/no-value screens, appear out of context, or exceed publisher content. A visually long page does not justify dense ads if much of the page is whitespace, navigation, footer, or outbound links; those do not all count as publisher content. [Google Publisher Policies](https://support.google.com/adsense/answer/10502938) and [Google: more ads than publisher content](https://support.google.com/publisherpolicies/answer/11169917)

### Privacy and consent

- No privacy/cookie policy or consent UI was found in the repository, while the AdSense script loads immediately. This is the most important policy gap. Google requires a privacy policy that clearly discloses data collection, sharing and use caused by Google services, including cookies, web beacons, IP addresses or other identifiers, and that third parties may place/read cookies or collect data during ad serving. Google provides a partner-sites disclosure link that can be included. [Google Publisher Policies: privacy disclosures](https://support.google.com/adsense/answer/10502938#privacy) and [Google: how AdSense uses cookies](https://support.google.com/adsense/answer/7549925)
- The policy should accurately name the site's operator/contact, purposes, Google/other vendors, cookie or identifier use, user choices/withdrawal, retention where applicable, and a link to [How Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites). This is a factual implementation checklist, not legal advice; obtain local/legal review for the final notice.
- Google's EU User Consent Policy requires disclosures and consent for cookies/local storage where legally required and for personal-data use in ad personalization. When serving personalized ads to users in the EEA or UK (since 2024-01-16) or Switzerland (since 2024-07-31), publishers must use a Google-certified CMP integrated with IAB TCF. A Sri Lankan business can still receive visitors from those regions. [Google: EEA/UK/Switzerland CMP requirement](https://support.google.com/adsense/answer/13554116) and [Google: set up/manage a CMP](https://support.google.com/adsense/answer/7670013)
- Viable paths are Google's certified European regulations message in AdSense **Privacy & messaging** or another Google-certified TCF CMP. The owner must choose vendors, purposes, personalization behavior, geographic scope, consent-revocation route, and legal wording. A homemade banner is not a safe substitute for the certified-CMP requirement for personalized ads in those regions.

## Actions that cannot be completed safely from repository code alone

- **AdSense account:** confirm publisher ownership, site approval/readiness, policy-center status, ads.txt authorization, Auto ads on/off state, ad-load/formats/exclusions, consent messages, and create/verify any manual ad-slot IDs.
- **Search Console:** verify the property, submit/inspect the sitemap, inspect the rendered URL, request recrawling, and review indexing, manual actions, search queries, and field Core Web Vitals.
- **Business facts:** confirm the legal/public organization name, ownership/provider relationship for every service, contact details, address, USD pricing, access durations, refund/renewal terms, availability, and promotion deadlines before encoding them in copy or JSON-LD.
- **Domain choice:** do not replace the current canonical with a speculative domain. A custom-domain migration requires the final domain, DNS/deployment control, redirects, Search Console properties, and coordinated metadata/sitemap changes.
- **Privacy/legal choices:** source code alone cannot determine the data controller, all vendors, applicable jurisdictions, lawful bases, retention, age audience, or exact consent configuration. The account owner and appropriate legal adviser must supply these decisions.

## Recommended order of work

1. Owner verifies AdSense account/site/ads.txt/slot state and configures a certified consent solution; publish an accurate privacy policy and withdrawal route.
2. Improve the visible H1/intro so it clearly states Vexlor's actual offering, while keeping title, description, and structured data aligned.
3. Confirm pricing, duration, provider relationships, and organization contact facts; only then refine Service/Offer markup.
4. Reserve ad space, test mobile proximity to interactive elements, and use Auto ads exclusions if Auto ads are enabled.
5. Update the truthful sitemap `<lastmod>`, remove ignored sitemap fields if desired, deploy, then validate initial HTML/schema and use Search Console URL Inspection and Core Web Vitals monitoring.

## Repository implementation completed

The following changes were implemented locally after this audit:

- Consolidated production JSON-LD into one prerendered graph containing factual Organization, WebSite, WebPage, ImageObject, and ItemList/Service nodes.
- Aligned the document language, title, meta description, Open Graph description, canonical URL, and visible H1; removed the ignored meta-keywords tag.
- Updated the sitemap with the significant-change date, removed ignored priority/change-frequency fields, and added the privacy page.
- Added a public privacy and advertising policy with Google's partner-sites disclosure and ad-choice links, then linked it from the site footer.
- Preserved the verified publisher and slot IDs, added Google's permitted visible label `Advertisements`, and reserved space around the responsive ad to reduce layout shift.
- Added automated coverage for metadata, the JSON-LD graph, privacy publication, sitemap publication, publisher ID, ad placement, and `ads.txt`.

Still requires the account owner after deployment:

1. In AdSense, confirm site approval, the manual slot, `ads.txt` status, Policy Center status, and whether Auto ads are enabled.
2. In AdSense **Privacy & messaging**, configure a Google-certified CMP message for the EEA, UK, and Switzerland, including a consent-revocation route. Preview it on mobile and desktop.
3. If Auto ads are enabled, exclude navigation, service cards, pricing/purchase controls, and the floating WhatsApp action; begin with a low ad load.
4. In Search Console, submit the updated sitemap, inspect the canonical URL, request recrawling, and monitor indexing and field Core Web Vitals.
5. Confirm Vexlor's provider relationship to each linked venture and all public organization/pricing facts before expanding Service or Offer markup.
