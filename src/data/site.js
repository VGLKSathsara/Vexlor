// Single source of truth for content. Edit text here as the site grows.

export const NAV = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Work" },
  { id: "tools", label: "Tools" },
  { id: "about", label: "About" },
  { id: "prices", label: "Pricing" },
];

export const SECTION_IDS = NAV.map((n) => n.id);

export const HERO = {
<<<<<<< HEAD
  titleTop: "Build clarity.",
  titleBrand: "Move with purpose.",
  text: "Trading tools and digital services shaped for a faster, more connected Sri Lanka.",
=======
  titleTop: "Trading tools.",
  titleBrand: "Local services.",
  text: "Vexlor is a digital brand in Sri Lanka offering Forex and crypto trading tools, Chart Skin Pro, online shopping and local stays. Explore our projects and services.",
>>>>>>> 93826b4d82b025f5174f903be8e7f06b53c4e06b
};

export const ABOUT = {
  title: "Digital ambition. Local roots.",
  text: "Vexlor is a digital brand in Sri Lanka, bringing together tools and online services designed around speed, clarity and quality. Our projects include a Forex and crypto lot calculator and trading journal, chart customization, local shopping and hospitality.",
  // Publish only verified business figures.
  stats: [],
  // Shown as "Connect with us" in the About section.
  socials: [
    { id: "telegram", label: "Telegram", handle: "@vexlor_lk", url: "https://t.me/vexlor_lk" },
    { id: "whatsapp", label: "WhatsApp", handle: "+94 70 371 4386", url: "https://wa.me/94703714386" },
    { id: "tiktok", label: "TikTok", handle: "@Vexlorlk", url: "https://www.tiktok.com/@Vexlorlk" },
    { id: "facebook", label: "Facebook", handle: "Vexlor page", url: "https://www.facebook.com/share/1ECv43UeP1/" },
  ],
};

// Projects are the single source of truth for the work section.
export const SERVICES = [
  {
    icon: "calculator",
    category: "Trading & analytics",
    details: ["Forex & crypto position sizing", "Trade journaling", "Wallet & progress tracking"],
    title: "Premium Lot Calculator",
    text: "A trading workspace to size positions from your risk, journal trades, track wallet changes and review your progress.",
    url: "https://lost-size-calculator-frontend.vercel.app",
    path: "/premium-lot-calculator",
    cta: "Open Service",
    telegram: "https://t.me/PremiumLotCalculator",
  },
  {
    icon: "gift",
    category: "Shopping & gifting",
    details: ["Traditional sweets & pooja items", "Toys, gifts & everyday finds", "WhatsApp ordering"],
    title: "LY Sweet & Fancy House",
    text: "Online shop in Kataragama for traditional sweets, pooja items, toys and gifts. Order easily through WhatsApp.",
    url: "https://l-y-sweet-house.vercel.app/",
    path: "/ly-sweet-house",
    cta: "Visit Shop",
  },
  {
    icon: "stay",
    category: "Stays & experiences",
    details: ["AC & non-AC rooms", "Group halls & events", "Yala jeep safari enquiries"],
    title: "Kadadev Sadaluva",
    text: "Guesthouse and event venue in Kataragama New Town, near the Devalaya. AC and non-AC rooms, halls for groups and jeep safaris to Yala.",
    url: "https://kadadev-sadaluva.vercel.app/",
    path: "/kadadev-sadaluva",
    cta: "View Stay",
  },
];

// Pricing is intentionally centralized here so promotions can be switched off
// without changing the layout. Set offer.active to false to end it early.
// Access durations apply to Premium Lot Calculator, not Chart Skin Pro.
export const PRICING = {
  eyebrow: "Simple, transparent pricing",
  title: "The right tools.",
  titleAccent: "Your trading edge.",
  description: "Start with a better-looking chart or unlock precision position sizing for your market.",
  currency: "USD", // Confirm the advertised dollar currency before release.
  offer: {
    active: true,
    endsAt: "2027-01-01T00:00:00+05:30", // Assumed year-end cutoff in Sri Lanka.
    deadlineLabel: "31 Dec 2026 (Sri Lanka time)",
    label: "YEAR END OFFER",
    regularPrice: 14.99,
    promotionalPrice: 9.99,
  },
  plans: [
    {
      name: "Starter",
      icon: "leaf",
      subtitle: "Make every chart yours.",
      price: 1.99,
      period: "Chart Skin Pro access",
      features: [
        { label: "Chart Skin Pro", included: true },
        { label: "Premium Lot Calculator", included: false },
      ],
      cta: "Get Starter",
      footnote: "Confirm Chart Skin Pro access duration before purchase",
    },
    {
      name: "Standard",
      icon: "shield",
      subtitle: "Lock in one market, for life.",
      price: 8.99,
      period: "Lifetime calculator access",
      features: [
        { label: "Forex OR Crypto calculator", included: true, note: "Choose one market · Lifetime" },
        { label: "Chart Skin Pro", included: true, note: "FREE" },
        { label: "Both markets included", included: false },
      ],
      cta: "Choose your market",
      footnote: "Select Forex or Crypto when contacting us",
    },
    {
      name: "Pro Bundle",
      icon: "bolt",
      subtitle: "Everything you need. One price.",
      price: 14.99,
      featured: true,
      period: "Lifetime calculator access",
      features: [
        { label: "Forex calculator", included: true, note: "Lifetime" },
        { label: "Crypto calculator", included: true, note: "Lifetime" },
        { label: "Chart Skin Pro", included: true, note: "FREE" },
      ],
      cta: "Unlock Pro Bundle",
      footnote: "Forex + Crypto · Lifetime access",
    },
    {
      name: "Monthly",
      icon: "star",
      subtitle: "Trade both markets at once.",
      price: 9.99,
      period: "30 days of calculator access",
      features: [
        { label: "Forex AND Crypto calculator", included: true, note: "Both markets" },
        { label: "Chart Skin Pro", included: true, note: "FREE" },
      ],
      cta: "Get Monthly",
      footnote: "Ask about renewal terms before purchase",
    },
  ],
};
