import { PRICING } from "./site.js";

// Keep displayed prices and inquiry prices derived from the same offer state.
export function isOfferActive(now = Date.now(), offer = PRICING.offer) {
  const deadline = Date.parse(offer.endsAt);
  return Boolean(offer.active && Number.isFinite(deadline) && now < deadline);
}

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: PRICING.currency,
    currencyDisplay: "code",
  }).format(amount);
}
