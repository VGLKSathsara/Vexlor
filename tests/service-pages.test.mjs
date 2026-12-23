import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { SERVICE_PAGE_LIST } from "../src/data/servicePages.js";
import { SITE_URL } from "../src/data/seo.js";

const pages = {};
for (const { slug } of SERVICE_PAGE_LIST) {
  pages[slug] = await readFile(new URL(`../dist/${slug}.html`, import.meta.url), "utf8");
}
const sitemap = await readFile(new URL("../dist/sitemap.xml", import.meta.url), "utf8");
const homeHtml = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");

test("Vexlor's Trustpilot review collector and fallback link are prerendered in each footer", () => {
  for (const html of [homeHtml, ...Object.values(pages)]) {
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? "";
    assert.equal((footer.match(/class="trustpilot-widget"/g) ?? []).length, 1);
    assert.ok(footer.includes('data-template-id="56278e9abfbbba0bdcd568bc"'));
    assert.ok(footer.includes('data-businessunit-id="6b16978c886ba2aea7478c57"'));
    assert.ok(footer.includes('href="https://www.trustpilot.com/review/vexlorlk.vercel.app"'));
  }
});

test("every service has its own dedicated, indexable page", () => {
  for (const { slug } of SERVICE_PAGE_LIST) {
    assert.ok(pages[slug], `${slug}.html was not built`);
  }
});

for (const page of SERVICE_PAGE_LIST) {
  const html = pages[page.slug];
  const canonical = `${SITE_URL}${page.slug}`;

  test(`${page.slug}: canonical, title and meta description match the page's own content`, () => {
    assert.ok(html.includes(`<title>${page.seoTitle}</title>`), "title tag");
    assert.ok(html.includes(`name="description" content="${page.seoDescription}"`), "meta description");
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`), "canonical tag");
    assert.ok(html.includes(`property="og:url" content="${canonical}"`), "og:url");
    assert.ok(html.includes('name="robots" content="index, follow, max-image-preview:large"'));
  });

  test(`${page.slug}: renders its own H1 and is not the homepage's hero`, () => {
    assert.ok(html.includes(`<h1>${page.h1}</h1>`.replace("&", "&amp;")) || html.includes(`<h1>${page.h1}</h1>`), "page H1");
    assert.ok(!html.includes("Trading tools."), "does not reuse the homepage hero copy");
  });

  test(`${page.slug}: FAQ content is rendered and matches FAQPage structured data`, () => {
    for (const { question } of page.faqs) {
      assert.ok(html.includes(question), `FAQ question rendered: ${question}`);
    }
    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(match, "structured data script present");
    const data = JSON.parse(match[1]);
    const faqNode = data["@graph"].find((node) => node["@type"] === "FAQPage");
    assert.ok(faqNode, "FAQPage node present");
    assert.equal(faqNode.mainEntity.length, page.faqs.length);
    for (const [index, { question, answer }] of page.faqs.entries()) {
      assert.equal(faqNode.mainEntity[index].name, question);
      assert.equal(faqNode.mainEntity[index].acceptedAnswer.text, answer);
    }
  });

  test(`${page.slug}: links back to the homepage and to its sibling service pages`, () => {
    assert.ok(html.includes('href="/#projects"'), "link back to all services");
    assert.ok(html.includes('href="/#home"'), "footer brand link home");
    const siblings = SERVICE_PAGE_LIST.filter((other) => other.slug !== page.slug);
    for (const sibling of siblings) {
      assert.ok(html.includes(`href="/${sibling.slug}"`), `links to sibling ${sibling.slug}`);
    }
  });

  test(`${page.slug}: external service CTA opens in a new tab and discloses it`, () => {
    assert.ok(html.includes(`href="${page.service.url}"`), "external CTA href");
    assert.ok(html.includes("opens in a new tab"), "discloses new tab");
    assert.match(html, new RegExp(`href="${page.service.url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*target="_blank"`));
  });

  test(`${page.slug}: hydrates from a bundled client script, not the raw JSX source`, () => {
    assert.ok(!html.includes('src="/src/main-service.jsx"'));
    assert.match(html, /src="[^"]*\/assets\/[^"]+\.js"/);
    assert.ok(html.includes(`data-page="${page.slug}"`));
    assert.ok(!html.includes("googlesyndication.com"));
    assert.ok(!html.includes("adsbygoogle"));
    assert.ok(!html.includes("ca-pub-"));
  });
}

test("sitemap includes every dedicated service page", () => {
  for (const { slug } of SERVICE_PAGE_LIST) {
    assert.ok(sitemap.includes(`${SITE_URL}${slug}`), slug);
  }
});

test("homepage project cards offer detail pages and live websites in new tabs", () => {
  for (const { slug, service } of SERVICE_PAGE_LIST) {
    const title = service.title.replaceAll("&", "&amp;");
    assert.ok(homeHtml.includes(`href="/${slug}" aria-label="View details for ${title}"`),
      `detail link for ${slug}`);
    assert.ok(homeHtml.includes(`href="${service.url}" target="_blank" rel="noopener noreferrer" aria-label="Open live ${title} website in a new tab"`),
      `safe live website link for ${slug}`);
  }
});
