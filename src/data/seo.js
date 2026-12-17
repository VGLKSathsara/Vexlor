import { ABOUT, SERVICES } from "./site.js";

export const SITE_URL = "https://vexlorlk.vercel.app/";
export const SITE_NAME = "Vexlor";
export const SITE_LANGUAGE = "en-LK";
export const SITE_TITLE = "Vexlor | Trading Tools & Digital Services in Sri Lanka";
export const SITE_DESCRIPTION = "Explore Vexlor's trading tools, Chart Skin Pro, online shopping and local stays in Sri Lanka, built around clarity, quality and progress.";

export const BRAND_LOGO_URL = SITE_URL + "icon-512.png";
export const BRAND_SOCIAL_URL = SITE_URL + "vexlor-ribbon-social.png";
export const BRAND_SOCIAL_ALT = "Vexlor wordmark beneath a blue and white ribbon V on a dark rounded-square icon";

const organizationId = `${SITE_URL}#organization`;
const websiteId = `${SITE_URL}#website`;
const webpageId = `${SITE_URL}#webpage`;
const primaryImageId = `${SITE_URL}#primaryimage`;
const servicesId = `${SITE_URL}#services`;

export function serviceStructuredData() {
  return {
    "@type": "ItemList",
    "@id": servicesId,
    name: "Vexlor services",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: SERVICES.length,
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.text,
        url: service.url,
        provider: { "@id": organizationId },
        areaServed: { "@type": "Country", name: "Sri Lanka" },
      },
    })),
  };
}

export function siteStructuredData() {
  const whatsapp = ABOUT.socials.find((social) => social.id === "whatsapp");
  const identityProfiles = ABOUT.socials
    .filter((social) => social.id !== "whatsapp")
    .map((social) => social.url);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE_NAME,
        url: SITE_URL,
        description: ABOUT.text,
        logo: {
          "@type": "ImageObject",
          "@id": SITE_URL + "#logo",
          url: BRAND_LOGO_URL,
          contentUrl: BRAND_LOGO_URL,
          encodingFormat: "image/png",
          caption: "Vexlor blue and white ribbon V logo",
          width: 512,
          height: 512,
        },
        image: { "@id": primaryImageId },
        areaServed: { "@type": "Country", name: "Sri Lanka" },
        sameAs: identityProfiles,
        ...(whatsapp ? {
          contactPoint: {
            "@type": "ContactPoint",
            telephone: whatsapp.handle,
            contactType: "customer service",
            url: whatsapp.url,
          },
        } : {}),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: SITE_LANGUAGE,
        publisher: { "@id": organizationId },
      },
      {
        "@type": "ImageObject",
        "@id": primaryImageId,
        url: BRAND_SOCIAL_URL,
        contentUrl: BRAND_SOCIAL_URL,
        encodingFormat: "image/png",
        width: 1200,
        height: 630,
        caption: BRAND_SOCIAL_ALT,
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: SITE_LANGUAGE,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        primaryImageOfPage: { "@id": primaryImageId },
        mainEntity: { "@id": servicesId },
      },
      serviceStructuredData(),
    ],
  };
}
