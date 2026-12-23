import { build } from "vite";
import { optimizePublicImages } from "./optimize-public-images.mjs";
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { SERVICE_PAGE_LIST } from "../src/data/servicePages.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const temp = new URL("../.vexlor-ssr/", import.meta.url);
const distDir = new URL("../dist/", import.meta.url);

function injectPrerender(template, { html, structuredData, rootAttrs = "" }) {
  const rootOpenTag = `<div id="root"${rootAttrs}>`;
  const emptyRoot = `${rootOpenTag}</div>`;
  if (!template.includes(emptyRoot) || !template.includes("</head>")) {
    throw new Error(`Prerender template anchors missing for root${rootAttrs}`);
  }
  const json = JSON.stringify(structuredData).replace(/</g, "\\u003c");
  return template
    .replace(emptyRoot, () => rootOpenTag + html + "</div>")
    .replace("</head>", () => '<script type="application/ld+json">' + json + "</script>\n</head>");
}

try {
  await build({ root });

  await optimizePublicImages(distDir);

  // Home page: single render(), as before.
  await build({
    root,
    build: {
      ssr: "src/entry-server.jsx",
      outDir: fileURLToPath(temp),
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "entry-server.mjs" } },
    },
  });
  {
    const { render } = await import(new URL("entry-server.mjs", temp).href);
    const result = render();
    const page = new URL("index.html", distDir);
    const template = await readFile(page, "utf8");
    // The home page's structured-data script keeps its historical id.
    const json = JSON.stringify(result.structuredData).replace(/</g, "\\u003c");
    if (!template.includes('<div id="root"></div>') || !template.includes("</head>")) {
      throw new Error("Prerender template anchors missing for home page");
    }
    const output = template
      .replace('<div id="root"></div>', () => '<div id="root">' + result.html + "</div>")
      .replace("</head>", () => '<script id="ld-site" type="application/ld+json">' + json + "</script>\n</head>");
    await writeFile(page, output);
  }

  // One SSR bundle serves every dedicated service page; render() is called
  // once per slug below rather than re-running a Vite build per page.
  await build({
    root,
    build: {
      ssr: "src/entry-server-service.jsx",
      outDir: fileURLToPath(temp),
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "entry-server-service.mjs" } },
    },
  });
  const { render: renderServicePage } = await import(new URL("entry-server-service.mjs", temp).href);
  for (const { slug } of SERVICE_PAGE_LIST) {
    const result = renderServicePage(slug);
    const page = new URL(`${slug}.html`, distDir);
    const template = await readFile(page, "utf8");
    const output = injectPrerender(template, { ...result, rootAttrs: ` data-page="${slug}"` });
    await writeFile(page, output);
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}
