import { SERVICES } from "./site.js";

export function serviceStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Vexlor services",
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.text,
        url: service.url,
        provider: { "@id": "https://vexlorlk.vercel.app/#organization" },
        areaServed: "LK",
      },
    })),
  };
}
