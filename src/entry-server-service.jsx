import { renderToString } from "react-dom/server";
import { PAGES } from "./pages/registry.jsx";

// Prerendering entry for the dedicated service pages. scripts/build.mjs
// imports this once and calls render(slug) for each service page, mirroring
// the single-page render() in src/entry-server.jsx.
export function render(slug) {
  const page = PAGES[slug];
  if (!page) throw new Error(`Unknown service page: ${slug}`);
  return {
    html: renderToString(<page.Component />),
    structuredData: page.structuredData(),
  };
}
