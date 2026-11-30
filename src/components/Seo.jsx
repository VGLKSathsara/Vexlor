import { useEffect } from "react";
import { SERVICES } from "../data/site.js";

const SCRIPT_ID = "ld-services";

// Keeps the "Service" structured data in sync with SERVICES in data/site.js,
// so adding a service there automatically gives it a rich-result entry too —
// no separate JSON-LD block to remember to update by hand.
export default function Seo() {
  useEffect(() => {
    const data = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Vexlor services",
      "itemListElement": SERVICES.map((s, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "item": {
          "@type": "Service",
          "name": s.title,
          "description": s.text,
          "url": s.url,
          "provider": { "@id": "https://vexlorlk.vercel.app/#organization" },
          "areaServed": "LK",
        },
      })),
    };

    let script = document.getElementById(SCRIPT_ID);
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);

    return () => {
      script?.remove();
    };
  }, []);

  return null;
}
