import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { NAV, SERVICES, PRICING } from "../src/data/site.js";
import { isOfferActive, formatPrice } from "../src/data/pricing.js";
import { siteStructuredData, SITE_DESCRIPTION, SITE_LANGUAGE, SITE_TITLE } from "../src/data/seo.js";

const html = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
test("production HTML contains navigable content without JavaScript", () => {
  for (const { id } of NAV) assert.ok(html.includes('id="' + id + '"'), id);
  for (const { title } of SERVICES) assert.ok(html.includes(title), title);
  for (const plan of PRICING.plans) assert.ok(html.includes(plan.name), plan.name);
  const snapshot = html.match(/data-offer-active="(true|false)"/);
  assert.ok(snapshot, "prerendered offer snapshot");
  const featured = PRICING.plans.find(plan => plan.featured);
  const expected = snapshot[1] === "true" ? PRICING.offer.promotionalPrice : featured.price;
  assert.ok(html.includes(formatPrice(expected)), "featured price matches offer snapshot");
  assert.ok(html.includes('class="hero__visual"'));
  assert.ok(html.includes('href="#main-content"'));
});
test("static structured data matches source data and describes the page graph", () => {
  const match = html.match(/<script id="ld-site" type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match);
  const data = JSON.parse(match[1]);
  assert.deepEqual(data, siteStructuredData());
  const types = data["@graph"].map((item) => item["@type"]);
  for (const type of ["Organization", "WebSite", "WebPage", "ImageObject", "ItemList"]) {
    assert.ok(types.includes(type), type);
  }
});
test("existing advertising unit remains below main content", () => {
  assert.ok(html.indexOf('id="root"') < html.indexOf('class="site-ad"'));
  assert.ok(html.includes('data-ad-slot="9991450679"'));
  assert.ok(html.includes('content="ca-pub-4321351170191904"'));
  assert.ok(html.includes(">Advertisements</span>"));
  assert.equal((html.match(/data-ad-slot=/g) || []).length, 1);
});
test("built page uses bundled client assets", () => {
  assert.ok(!html.includes('src="/src/main.jsx"'));
  assert.match(html, /src="[^"]*\/assets\/[^"]+\.js"/);
});

test("built page uses the local system font stack without remote font delivery", () => {
  assert.ok(!html.includes("fonts.googleapis.com"));
  assert.ok(!html.includes("fonts.gstatic.com"));
});

test("SEO metadata is canonical, consistent and free of obsolete keywords", () => {
  assert.ok(html.includes(`<html lang="${SITE_LANGUAGE}">`));
  assert.ok(html.includes(`<title>${SITE_TITLE}</title>`));
  assert.ok(html.includes(`name="description" content="${SITE_DESCRIPTION}"`));
  assert.ok(html.includes('rel="canonical" href="https://vexlorlk.vercel.app/"'));
  assert.ok(!html.includes('name="keywords"'));
});

test("privacy and sitemap files are published and linked", async () => {
  const privacy = await readFile(new URL("../dist/privacy.html", import.meta.url), "utf8");
  const sitemap = await readFile(new URL("../dist/sitemap.xml", import.meta.url), "utf8");
  assert.ok(html.includes('href="/privacy.html"'));
  assert.ok(privacy.includes("Google AdSense"));
  assert.ok(privacy.includes("policies.google.com/technologies/partner-sites"));
  assert.ok(sitemap.includes("https://vexlorlk.vercel.app/privacy.html"));
});


test("AdSense authorization is published at the site root", async () => {
  const source = await readFile(new URL("../public/ads.txt", import.meta.url), "utf8");
  const published = await readFile(new URL("../dist/ads.txt", import.meta.url), "utf8");
  assert.equal(published, source);
  assert.equal(published.trim(), "google.com, pub-4321351170191904, DIRECT, f08c47fec0942fa0");
});


test("promotion expires at the configured instant and respects manual disable", () => {
  const end = Date.parse(PRICING.offer.endsAt);
  assert.ok(Number.isFinite(end));
  assert.equal(isOfferActive(end - 1, { ...PRICING.offer, active: true }), true);
  assert.equal(isOfferActive(end, { ...PRICING.offer, active: true }), false);
  assert.equal(isOfferActive(end - 1, { ...PRICING.offer, active: false }), false);
  assert.equal(isOfferActive(end - 1, { ...PRICING.offer, endsAt: "invalid" }), false);
});
test("static purchase CTAs disclose WhatsApp and the currency", () => {
  assert.ok(html.includes("via WhatsApp"));
  assert.ok(html.includes("All prices in " + PRICING.currency));
  assert.ok(html.includes("opens in a new tab"));
  assert.ok(html.includes('href="https://wa.me/'));
  assert.ok(!html.includes("100+"));
});
test("service rows use block containers and mobile no-script navigation is present", () => {
  assert.ok(html.includes('<div class="service-row__body">'));
  assert.ok(html.includes(".nav { position: static !important"));
});
