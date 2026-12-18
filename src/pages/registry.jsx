import ServicePage from "../components/ServicePage.jsx";
import { SERVICE_PAGES } from "../data/servicePages.js";
import { servicePageStructuredData } from "../data/seo.js";

// One entry per dedicated service page: the HTML template at the project
// root loads src/main-service.jsx or src/entry-server-service.jsx with
// `<div id="root" data-page="<slug>">`, and both look up the right
// component/structured-data pair here by slug.
export const PAGES = Object.fromEntries(
  Object.entries(SERVICE_PAGES).map(([slug, page]) => [
    slug,
    {
      Component: () => <ServicePage page={page} />,
      structuredData: () => servicePageStructuredData(page),
      page,
    },
  ])
);
