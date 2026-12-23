// Dedicated, indexable content for each Vexlor service. Each entry backs its
// own routed, prerendered page (see src/pages/registry.jsx) instead of the
// scroll-anchor card alone, so each service has its own URL to rank with.
// See docs/ for the SEO plan this implements ("Give each service its own URL").

import { SERVICES } from "./site.js";

function serviceByTitle(title) {
  const service = SERVICES.find((item) => item.title === title);
  if (!service) throw new Error(`Unknown service: ${title}`);
  return service;
}

export const SERVICE_PAGES = {
  "premium-lot-calculator": {
    slug: "premium-lot-calculator",
    service: serviceByTitle("Premium Lot Calculator"),
    navLabel: "Premium Lot Calculator",
    seoTitle: "Premium Lot Calculator | Forex & Crypto Lot Size Calculator \u2014 Vexlor",
    seoDescription: "Size Forex and crypto positions from your account risk, journal every trade and track your wallet over time with Vexlor's Premium Lot Calculator.",
    eyebrow: "Trading & analytics",
    h1: "Forex & crypto lot size calculator, trade journal and wallet tracker",
    intro: [
      "Premium Lot Calculator is a trading workspace built to take the guesswork out of position sizing. Enter your account balance and the risk you're willing to take on a trade, and it works out the lot size or position size to match \u2014 for Forex pairs and for crypto.",
      "Beyond the calculator, it keeps a running trade journal and tracks how your wallet changes over time, so you can review what worked (and what didn't) before you risk the next trade.",
    ],
    highlights: [
      { title: "Forex & crypto position sizing", text: "Work out lot size or position size from your account balance and chosen risk percentage, for both Forex pairs and crypto." },
      { title: "Trade journaling", text: "Log each trade with its outcome so your history is in one place, not scattered across notes and screenshots." },
      { title: "Wallet & progress tracking", text: "See how your account balance has moved over time, trade by trade." },
      { title: "Chart Skin Pro included on paid plans", text: "Paid Premium Lot Calculator plans bundle Chart Skin Pro, a custom TradingView-style chart theme, at no extra cost (see Vexlor's pricing for current plan details)." },
    ],
    faqs: [
      { question: "How is lot size calculated?", answer: "You enter your account balance and the percentage of it you're willing to risk on the trade; the calculator works out the matching lot size (Forex) or position size (crypto) from that risk amount. The homepage's pricing section has a live example calculator you can try before choosing a plan." },
      { question: "Does this cover both Forex and crypto?", answer: "Yes. The Standard plan covers one market of your choice for life; the Pro Bundle covers both Forex and crypto for life. See Vexlor's pricing section for current plan details." },
      { question: "Is Chart Skin Pro a separate product?", answer: "Chart Skin Pro is included with paid Premium Lot Calculator plans. It is not sold as a fully separate standalone product at this time \u2014 ask on WhatsApp if you only want the chart skin." },
      { question: "How do I get access?", answer: "Choose a plan on Vexlor's pricing section, which opens a WhatsApp message with the plan name and price so Vexlor can confirm current pricing, payment and access details before you purchase." },
    ],
    structuredDataType: "Service",
  },
  "ly-sweet-house": {
    slug: "ly-sweet-house",
    service: serviceByTitle("LY Sweet & Fancy House"),
    navLabel: "LY Sweet & Fancy House",
    seoTitle: "LY Sweet & Fancy House | Traditional Sweets & Pooja Items, Kataragama \u2014 Vexlor",
    seoDescription: "Order traditional Sri Lankan sweets, pooja items, toys and gifts from LY Sweet & Fancy House in Kataragama, with easy WhatsApp ordering.",
    eyebrow: "Shopping & gifting",
    h1: "Traditional sweets, pooja items & gifts in Kataragama",
    intro: [
      "LY Sweet & Fancy House is an online shop based in Kataragama, serving traditional sweets, pooja items for temple visits, and a range of toys and everyday gifts.",
      "Browse what's available and order directly through WhatsApp \u2014 no account or checkout flow to get stuck in, just a message to confirm what you'd like.",
    ],
    highlights: [
      { title: "Traditional sweets & pooja items", text: "Sweets and the items pilgrims commonly bring for temple visits, sourced for a Kataragama audience." },
      { title: "Toys, gifts & everyday finds", text: "A rotating selection of toys and small gifts alongside the sweets and pooja items." },
      { title: "WhatsApp ordering", text: "Message LY Sweet & Fancy House on WhatsApp to ask about stock, pricing and pickup or delivery." },
    ],
    faqs: [
      { question: "How do I place an order?", answer: "Use the \"Visit Shop\" link on this page, or message LY Sweet & Fancy House directly on WhatsApp, to ask about current stock and pricing." },
      { question: "Do you deliver outside Kataragama?", answer: "Delivery area and options vary by item and quantity \u2014 ask on WhatsApp when you enquire, since this isn't the same for every order." },
      { question: "What pooja items do you carry?", answer: "Stock changes, so the most reliable way to check what's currently available for an upcoming Devalaya visit is to ask directly on WhatsApp." },
    ],
    structuredDataType: "LocalBusiness",
    address: { addressLocality: "Kataragama", addressRegion: "Southern Province", addressCountry: "LK" },
  },
  "kadadev-sadaluva": {
    slug: "kadadev-sadaluva",
    service: serviceByTitle("Kadadev Sadaluva"),
    navLabel: "Kadadev Sadaluva",
    seoTitle: "Kadadev Sadaluva | Guesthouse Near Kataragama Devalaya \u2014 Vexlor",
    seoDescription: "Kadadev Sadaluva is a guesthouse and event venue in Kataragama New Town, near the Devalaya, with AC and non-AC rooms, group halls and Yala safari enquiries.",
    eyebrow: "Stays & experiences",
    h1: "Guesthouse & event venue near the Kataragama Devalaya",
    intro: [
      "Kadadev Sadaluva is a guesthouse and event venue in Kataragama New Town, a short distance from the Devalaya, with both AC and non-AC rooms for pilgrims, families and groups.",
      "The venue also hosts halls for group events, and can help arrange jeep safaris into Yala National Park during your stay.",
    ],
    highlights: [
      { title: "AC & non-AC rooms", text: "Room options to suit different budgets and group sizes, in Kataragama New Town." },
      { title: "Group halls & events", text: "Halls available for groups and events, alongside standard room stays." },
      { title: "Yala jeep safari enquiries", text: "Ask about arranging a jeep safari into Yala National Park as part of your stay." },
    ],
    faqs: [
      { question: "How close is Kadadev Sadaluva to the Devalaya?", answer: "Kadadev Sadaluva is in Kataragama New Town, a short distance from the Devalaya \u2014 message on WhatsApp for current walking or travel time and directions." },
      { question: "Can you arrange a Yala safari?", answer: "Yes, ask about jeep safari enquiries for Yala National Park when you contact Kadadev Sadaluva about your stay." },
      { question: "How do I check room availability?", answer: "Use the \"View Stay\" link on this page, or message Kadadev Sadaluva directly on WhatsApp, to check current room availability and rates for your dates." },
    ],
    structuredDataType: "LodgingBusiness",
    address: { addressLocality: "Kataragama", addressRegion: "Southern Province", addressCountry: "LK" },
  },
};

export const SERVICE_PAGE_LIST = Object.values(SERVICE_PAGES);
