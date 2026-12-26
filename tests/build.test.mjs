import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { inflateSync } from "node:zlib";
import sharp from "sharp";
import { brandAssets } from "../scripts/generate-brand-assets.mjs";
import { NAV, SERVICES, PRICING } from "../src/data/site.js";
import { isOfferActive, formatPrice } from "../src/data/pricing.js";
import { siteStructuredData, SITE_DESCRIPTION, SITE_LANGUAGE, SITE_TITLE, SITE_URL, SITE_NAME, BRAND_LOGO_URL, BRAND_SOCIAL_URL, BRAND_SOCIAL_ALT } from "../src/data/seo.js";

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
test("project showcase defers live frames and provides responsive previews in the supplied order", async () => {
  const projects = ["Kadadev Sadaluva", "Premium Lot Calculator", "LY Sweet &amp; Fancy House"];
  let previous = -1;
  for (const title of projects) {
    const position = html.indexOf(`<h3>${title}</h3>`, previous + 1);
    assert.ok(position > previous, `${title} project order`);
    previous = position;
  }
  assert.ok(!html.includes("<iframe"), "no third-party previews before user interaction");
  assert.equal((html.match(/class="preview-toggle"/g) ?? []).length, 2);
  for (const name of ["project-kadadev", "project-sweet-house"]) {
    for (const width of [480, 960]) {
      const src = "/" + name + "-" + width + ".webp";
      assert.ok(html.includes(src + " " + width + "w"));
      const metadata = await sharp(await readFile(new URL("../dist" + src, import.meta.url))).metadata();
      assert.equal(metadata.width, width);
      assert.equal(metadata.format, "webp");
    }
  }
  assert.ok(html.includes('src="/project-calculator-live.webp"'));
  assert.ok(html.includes('Open live website'));
  for (const name of ["project-kadadev", "project-calculator", "project-sweet-house"]) {
    assert.ok(!html.includes(`src="/${name}.png"`), `${name} old screenshot hidden`);
  }
  assert.ok(!html.includes("motion-toggle"));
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
test("Google advertising integration is absent from the built page", () => {
  assert.ok(!html.includes('class="site-ad"'));
  assert.ok(!html.includes("googlesyndication.com"));
  assert.ok(!html.includes("adsbygoogle"));
  assert.ok(!html.includes("ca-pub-"));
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
  assert.ok(!privacy.includes("Google AdSense"));
  assert.ok(!privacy.includes("My Ad Center"));
  assert.ok(!privacy.includes("advertising"));
  assert.equal((privacy.match(/href="\/"/g) ?? []).length, 1, "one route back to the home page");
  assert.ok(privacy.includes("does not store appearance preferences"));
  assert.ok(sitemap.includes("https://vexlorlk.vercel.app/privacy.html"));
});


test("AdSense authorization is not published", async () => {
  const files = await readdir(new URL("../dist/", import.meta.url));
  assert.ok(!files.includes("ads.txt"));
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

test("pricing comparison preserves each plan, duration and quoted purchase price", () => {
  const cards = [...html.matchAll(/<article class="pricing-card[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(match => match[1]);
  assert.equal(cards.length, PRICING.plans.length);
  assert.equal(new Set(PRICING.plans.map(plan => plan.name)).size, PRICING.plans.length, "no duplicate plan options");
  assert.equal(PRICING.plans.filter(plan => plan.featured).length, 1, "one featured plan");
  const active = html.includes('data-offer-active="true"');
  PRICING.plans.forEach((plan, index) => {
    const card = cards[index];
    const amount = plan.featured && active ? PRICING.offer.promotionalPrice : plan.price;
    assert.ok(card.includes(plan.name));
    assert.ok(card.includes(plan.period));
    assert.ok(card.includes(formatPrice(amount)), 'accessible displayed amount');
    const purchase = card.match(/href="(https:\/\/wa.me\/[^\"]+)"/);
    assert.ok(purchase);
    const message = new URL(purchase[1].replaceAll('&amp;', '&')).searchParams.get('text');
    assert.ok(message.includes(plan.name));
    assert.ok(message.includes(formatPrice(amount)));
  });
});
test("work is shown once and mobile no-script navigation is present", () => {
  assert.ok(!html.includes('id="service"'));
  assert.ok(!html.includes('class="service-row__body"'));
  assert.ok(!html.includes('class="whatsapp-float"'));
  assert.equal((html.match(/aria-label="View details for /g) ?? []).length, SERVICES.length);
  assert.ok(html.includes(".nav { position: static !important"));
});

test("interface styles and metadata use the VEXLOR Aurora Purple brand palette", async () => {
  const files = [
    "../src/styles/tokens.css",
    "../src/styles/global.css",
    "../src/styles/servicepage.css",
    "../ly-sweet-house.html",
    "../kadadev-sadaluva.html",
    "../premium-lot-calculator.html",
    "../src/styles/motion.css",
    "../src/styles/showcase.css",
    "../public/legal.css",
    "../public/site.webmanifest",
    "../public/privacy.html",
    "../index.html",
  ];
  const allowed = new Set(["#8B2BEE", "#B94BFF", "#5B16C9", "#D9B8FF", "#F8F6FC", "#090617", "#F8F5FF", "#BC6BFF", "#A43BFF", "#FFFFFF", "#B8ADC9", "#827694", "#302443", "#34D399", "#FB7185", "#1B1228", "#5F19B5", "#625873", "#81768F", "#E4DCEC", "#7624D6", "#9C45E8", "#FFF"]);
  const tokens = await readFile(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
  for (const required of allowed) {
    assert.ok(tokens.includes(required), `tokens.css retains ${required}`);
  }
  for (const file of files) {
    const source = await readFile(new URL(file, import.meta.url), "utf8");
    for (const color of source.match(/#[\da-fA-F]{3,8}\b/g) ?? []) {
      assert.ok(allowed.has(color.toUpperCase()), `${file} contains ${color}`);
    }
  }
});

test("approved ribbon branding is consistent across the active logo and exported assets", async () => {
  const mark = await readFile(new URL("../public/vexlor-mark.svg", import.meta.url), "utf8");
  const tokens = await readFile(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
  assert.ok(mark.includes('viewBox="0 0 1000 1000"'));
  assert.ok(mark.includes('#D34DFF'));
  assert.ok(mark.includes('#FFFFFF'));
  assert.ok(mark.includes('#070512'));
  const expected = brandAssets();
  assert.equal(mark.replaceAll("\r\n", "\n"), expected["vexlor-mark.svg"], "canonical SVG matches generator");
  assert.equal((html.match(/class="hero__mark-face"/g) ?? []).length, 1);
  assert.ok(html.includes('class="brand__text">Vexlor</span>'));
  assert.ok(!html.includes("hero__mark-depth"));
  assert.ok(!html.includes("hero__mark-dots"));
  assert.ok(tokens.includes('--color-featured: var(--palette-primary)'));
  for (const [file, width, height] of [
    ["icon-192.png", 192, 192],
    ["icon-512.png", 512, 512],
    ["apple-touch-icon.png", 180, 180],
    ["social-share.png", 1200, 630],
    ["vexlor-ribbon-social.png", 1200, 630],
  ]) {
    const bytes = await readFile(new URL(`../public/${file}`, import.meta.url));
    assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `${file} is PNG`);
    assert.equal(bytes.readUInt32BE(16), width, `${file} width`);
    assert.equal(bytes.readUInt32BE(20), height, `${file} height`);
    assert.deepEqual(bytes, Buffer.from(expected[file]), `${file} matches approved generator`);
    const chunks = [];
    for (let offset = 8; offset < bytes.length;) {
      const length = bytes.readUInt32BE(offset);
      if (bytes.toString("ascii", offset + 4, offset + 8) === "IDAT")
        chunks.push(bytes.subarray(offset + 8, offset + 8 + length));
      offset += length + 12;
    }
    assert.equal(inflateSync(Buffer.concat(chunks)).length, height * (width * 3 + 1), `${file} decodes to RGB scanlines`);
    const published = await readFile(new URL(`../dist/${file}`, import.meta.url));
    assert.deepEqual(published, bytes, `${file} published unchanged`);
  }
  for (const file of ["logo.png", "logo-mark.png"]) {
    await assert.rejects(readFile(new URL(`../public/${file}`, import.meta.url)), { code: "ENOENT" });
  }
  assert.ok(html.includes('href="/vexlor-mark.svg" type="image/svg+xml"'));
  assert.ok(html.includes('content="' + BRAND_SOCIAL_URL + '"'));
});

test("navigation has glass styling, solid accessibility fallback and a scrollable mobile menu", async () => {
  const css = await readFile(new URL("../src/styles/global.css", import.meta.url), "utf8");
  assert.ok(css.includes("--color-nav-glass-top"));
  assert.ok(css.includes("backdrop-filter: blur(12px)"));
  assert.ok(css.includes("(max-width: 51.25rem), (pointer: coarse)"));
  assert.ok(css.includes("max-height: calc(100dvh"));
  assert.ok(css.includes("overflow-y: auto"));
  assert.ok(css.includes("(prefers-reduced-transparency: reduce), (prefers-contrast: more)"));
  assert.ok(html.includes('aria-label="Dark appearance"'));
  assert.ok(html.includes('aria-pressed="true"'));
  assert.ok(html.includes('name="color-scheme" content="dark light"'));
});

test("purple and featured surfaces retain visible focus and text contrast rules", async () => {
  const globalCss = await readFile(new URL("../src/styles/global.css", import.meta.url), "utf8");
  const showcaseCss = await readFile(new URL("../src/styles/showcase.css", import.meta.url), "utf8");
  const legalCss = await readFile(new URL("../public/legal.css", import.meta.url), "utf8");
  assert.ok(globalCss.includes(":focus-visible { outline: 3px solid var(--color-focus)"));
  assert.ok(showcaseCss.includes(".input-shell:focus-within { outline: 2px solid var(--color-focus)"));
  assert.ok(showcaseCss.includes(".pricing-card:focus-within { border-color: var(--color-link)"));
  const tokens = await readFile(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
  assert.ok(tokens.includes("--color-focus: var(--color-link)"));
  assert.match(legalCss, /\.legal-eyebrow\s*\{[^}]*color:\s*var\(--legal-link\)/);
});

test("prices and invalid calculator inputs have accessible text feedback", () => {
  assert.ok(html.includes('class="pricing-card__price"><span class="pricing-sr-only">'));
  assert.ok(!html.includes('class="pricing-card__price" aria-label='));
  assert.ok(html.includes('id="risk-feedback"'));
  assert.ok(html.includes('aria-label="Risk per trade presets"'));
  assert.match(html, /aria-pressed="true">1(?:<!-- -->)?%<\/button>/);
  assert.match(html, /<output[^>]+aria-live="polite">\$10\.00<\/output>/);
  assert.ok(html.includes('class="risk-demo__reset" type="button"'));
  assert.ok(html.includes('aria-invalid="false"'));
  assert.match(html, /id="example-balance"[^>]*min="1"[^>]*step="any"/);
  assert.match(html, /id="example-risk"[^>]*min="0.1"[^>]*step="any"/);
});

test("motion avoids expensive animated layout and nested backdrop filters", async () => {
  const global = await readFile(new URL("../src/styles/global.css", import.meta.url), "utf8");
  const showcase = await readFile(new URL("../src/styles/showcase.css", import.meta.url), "utf8");
  const app = await readFile(new URL("../src/App.jsx", import.meta.url), "utf8");
  const header = await readFile(new URL("../src/components/Header.jsx", import.meta.url), "utf8");
  const pill = global.match(/\.nav__pill\.is-anim\s*\{([^}]+)\}/)[1];
  assert.doesNotMatch(pill, /\b(width|height)\s+var\(/);
  assert.doesNotMatch(showcase, /blur\(110px\)|blur\(26px\)/);
  assert.ok(!app.includes("useActiveSection"));
  assert.ok(header.includes("useActiveSection(SECTION_IDS)"));
});

test("hero logo motion is finite, perspective-based and image gated", async () => {
  const css = await readFile(new URL("../src/styles/motion.css", import.meta.url), "utf8");
  const hook = await readFile(new URL("../src/hooks/useHeroLogoMotion.js", import.meta.url), "utf8");
  assert.ok(css.includes("animation: ribbon-swivel 1800ms ease-in-out 1"));
  assert.ok(css.includes("animation-duration: 1400ms"));
  assert.ok(css.includes('prefers-reduced-motion: reduce'));
  const logoAnimation = css.match(/\.hero__mark\[data-logo-motion="playing"\]\s*\{\s*animation:\s*([^;]+);/);\n  assert.ok(logoAnimation, "hero logo animation is defined");\n  assert.doesNotMatch(logoAnimation[1], /infinite/, "hero logo animation must play once");
  const swivel = css.slice(css.indexOf("@keyframes ribbon-swivel"), css.indexOf("@keyframes ribbon-glint"));
  assert.doesNotMatch(swivel, /(?:width|height|filter|box-shadow|opacity)\s*:/);
  assert.match(swivel, /perspective\(900px\) rotateY\(-32deg\)/);
  assert.match(swivel, /rotateY\(32deg\)/);
  assert.ok(hook.includes("await image.decode()"));
  assert.ok(hook.includes("!decoded || !visible || document.hidden"));
  assert.ok(html.includes('rel="preload" href="/vexlor-mark.svg" as="image"'));
  assert.equal((html.match(/class="hero__mark-face"/g) ?? []).length, 1);
  assert.ok(!html.includes('data-logo-motion="playing"'));
});

test("ribbon SEO identity is consistent across homepage, schema, privacy and manifest", async () => {
  const privacy = await readFile(new URL("../dist/privacy.html", import.meta.url), "utf8");
  const manifest = JSON.parse(await readFile(new URL("../dist/site.webmanifest", import.meta.url), "utf8"));
  const graph = siteStructuredData()["@graph"];
  const organization = graph.find(node => node["@type"] === "Organization");
  const website = graph.find(node => node["@type"] === "WebSite");
  const page = graph.find(node => node["@type"] === "WebPage");
  const primary = graph.find(node => node["@id"] === page.primaryImageOfPage["@id"]);
  assert.equal(organization.name, SITE_NAME);
  assert.equal(website.name, SITE_NAME);
  assert.equal(organization.logo.url, BRAND_LOGO_URL);
  assert.equal(organization.logo.contentUrl, BRAND_LOGO_URL);
  assert.equal(organization.logo.width, 512);
  assert.equal(organization.logo.height, 512);
  assert.equal(primary.url, BRAND_SOCIAL_URL);
  assert.equal(primary.contentUrl, BRAND_SOCIAL_URL);
  assert.equal(primary.caption, BRAND_SOCIAL_ALT);
  assert.equal(primary.width, 1200);
  assert.equal(primary.height, 630);
  for (const doc of [html, privacy]) {
    for (const tag of [
      'property="og:site_name" content="' + SITE_NAME + '"',
      'property="og:image" content="' + BRAND_SOCIAL_URL + '"',
      'name="twitter:image" content="' + BRAND_SOCIAL_URL + '"',
      'property="og:image:alt" content="' + BRAND_SOCIAL_ALT + '"',
      'name="twitter:image:alt" content="' + BRAND_SOCIAL_ALT + '"',
      'href="/icon-192.png" type="image/png" sizes="192x192"',
      'href="/vexlor-mark.svg" type="image/svg+xml" sizes="any"',
      'href="/apple-touch-icon.png"'
    ]) assert.ok(doc.includes(tag), tag);
    assert.ok(!doc.includes('content="' + SITE_URL + 'social-share.png"'));
  }
  assert.ok(html.includes('property="og:image:secure_url" content="' + BRAND_SOCIAL_URL + '"'));
  assert.ok(html.includes('property="og:description" content="' + SITE_DESCRIPTION + '"'));
  assert.ok(html.includes('name="twitter:description" content="' + SITE_DESCRIPTION + '"'));
  assert.equal(manifest.name, SITE_NAME);
  assert.equal(manifest.short_name, SITE_NAME);
  assert.equal(manifest.description, SITE_DESCRIPTION);
  assert.equal(manifest.lang, SITE_LANGUAGE);
  for (const icon of manifest.icons) {
    const bytes = await readFile(new URL("../dist" + icon.src, import.meta.url));
    const [w, h] = icon.sizes.split("x").map(Number);
    assert.equal(bytes.readUInt32BE(16), w);
    assert.equal(bytes.readUInt32BE(20), h);
    assert.equal(icon.purpose, "any");
  }
  const logo = await readFile(new URL("../dist/icon-512.png", import.meta.url));
  assert.equal(logo.readUInt32BE(16), organization.logo.width);
  assert.equal(logo.readUInt32BE(20), organization.logo.height);
  const preview = await readFile(new URL("../dist/vexlor-ribbon-social.png", import.meta.url));
  assert.deepEqual(preview, await readFile(new URL("../dist/social-share.png", import.meta.url)));
  assert.equal(preview.readUInt32BE(16), primary.width);
  assert.equal(preview.readUInt32BE(20), primary.height);
});

test("search recovery preserves canonical metadata, brand copy and favicon compatibility", async () => {
  assert.equal(SITE_TITLE, "Vexlor | Trading Tools & Digital Services in Sri Lanka");
  assert.equal(SITE_DESCRIPTION, "Explore Vexlor's trading tools, Chart Skin Pro, online shopping and local stays in Sri Lanka, built around clarity, quality and progress.");
  assert.ok(html.includes("Vexlor is a digital brand in Sri Lanka"));
  assert.ok(html.includes('href="#prices">View pricing'));
  assert.ok(html.includes('href="/favicon.ico" sizes="48x48"'));
  const ico = await readFile(new URL("../dist/favicon.ico", import.meta.url));
  assert.equal(ico.readUInt16LE(2), 1);
  assert.equal(ico.readUInt16LE(4), 1);
  assert.equal(ico[6], 48);
  assert.equal(ico[7], 48);
  const image = await sharp(ico.subarray(22)).metadata();
  assert.equal(image.width, 48);
  assert.equal(image.height, 48);
  assert.ok(html.includes('name="robots" content="index, follow, max-image-preview:large"'));
  const robots = await readFile(new URL("../dist/robots.txt", import.meta.url), "utf8");
  assert.ok(robots.includes("Allow: /"));
  assert.ok(robots.includes("Sitemap: https://vexlorlk.vercel.app/sitemap.xml"));
});

