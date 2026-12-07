import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { NAV, SERVICES, PRICING } from "../src/data/site.js";
import { serviceStructuredData } from "../src/data/seo.js";

const html = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
test("production HTML contains navigable content without JavaScript", () => {
  for (const { id } of NAV) assert.ok(html.includes('id="' + id + '"'), id);
  for (const { title } of SERVICES) assert.ok(html.includes(title), title);
  for (const plan of PRICING.plans) assert.ok(html.includes(plan.name), plan.name);
  assert.ok(html.includes("$" + PRICING.offer.promotionalPrice.toFixed(2)));
  assert.ok(html.includes('class="vex-fallback"'));
  assert.ok(html.includes('href="#main-content"'));
});
test("static service structured data matches source data", () => {
  const match = html.match(/<script id="ld-services" type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match);
  assert.deepEqual(JSON.parse(match[1]), serviceStructuredData());
});
test("existing advertising unit remains below main content", () => {
  assert.ok(html.indexOf('id="root"') < html.indexOf('class="site-ad"'));
  assert.ok(html.includes('data-ad-slot="9991450679"'));
  assert.equal((html.match(/data-ad-slot=/g) || []).length, 1);
});
test("built page uses bundled client assets", () => {
  assert.ok(!html.includes('src="/src/main.jsx"'));
  assert.match(html, /src="[^"]*\/assets\/[^"]+\.js"/);
});


test("AdSense authorization is published at the site root", async () => {
  const source = await readFile(new URL("../public/ads.txt", import.meta.url), "utf8");
  const published = await readFile(new URL("../dist/ads.txt", import.meta.url), "utf8");
  assert.equal(published, source);
  assert.equal(published.trim(), "google.com, pub-4321351170191904, DIRECT, f08c47fec0942fa0");
});
