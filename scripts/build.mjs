import { build } from "vite";
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { optimizePublicImages } from "./optimize-public-images.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const temp = new URL("../.vexlor-ssr/", import.meta.url);
const page = new URL("../dist/index.html", import.meta.url);

try {
  await build({ root });
  await optimizePublicImages(new URL('../dist/', import.meta.url));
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
  const { render } = await import(new URL("entry-server.mjs", temp).href);
  const { html, structuredData } = render();
  const template = await readFile(page, "utf8");
  if (!template.includes('<div id="root"></div>') || !template.includes("</head>")) {
    throw new Error("Prerender template anchors missing");
  }
  const json = JSON.stringify(structuredData).replace(/</g, "\\u003c");
  const output = template
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>')
    .replace("</head>", () => '<script id="ld-site" type="application/ld+json">' + json + '</script>\n</head>');
  await writeFile(page, output);
} finally {
  await rm(temp, { recursive: true, force: true });
}
