import { useEffect, useState } from "react";
import { isOfferActive, formatPrice } from "../data/pricing.js";
import { PRICING, ABOUT } from "../data/site.js";
import Reveal from "./Reveal.jsx";

const ICON_PATHS = {
  check: "m5 12 4 4L19 6",
  minus: "M5 12h14",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  sparkle: "M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z",
  // Plan icons shown in each pricing card's icon tile.
  leaf: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",
  shield: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z",
  star: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16Z",
  bolt: "M13 2 4 14h6l-1 8 9-12h-6z",
};

function PriceIcon({ kind }) {
  return <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={ICON_PATHS[kind]}/></svg>;
}

export default function Prices({ initialOfferActive } = {}) {
  const { offer } = PRICING;
  // Match prerendered HTML on hydration, then update expired offers in the browser.
  const [offerActive, setOfferActive] = useState(() => initialOfferActive ?? isOfferActive());
  useEffect(() => {
    let timer;
    const refresh = () => {
      clearTimeout(timer);
      const active = isOfferActive();
      setOfferActive(active);
      if (active) timer = setTimeout(refresh, Math.min(2147483647, Math.max(1, Date.parse(offer.endsAt) - Date.now())));
    };
    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [offer]);

  return (
    <section id="prices" className="section pricing-section" aria-labelledby="pricing-title" data-offer-active={offerActive}>
      <div className="container">
        <Reveal className="pricing-heading">
          <h2 id="pricing-title" className="section__title">{PRICING.title}</h2>
          <p className="section__text">{PRICING.description}</p>
          <p className="pricing-purchase-info">{`All prices in ${PRICING.currency}. Choose a plan to contact us on WhatsApp and confirm payment, Chart Skin Pro access duration and any renewal terms before purchase.`}</p>
        </Reveal>

        <div className="pricing-grid" data-live data-count={PRICING.plans.length}>
          {PRICING.plans.map((plan, index) => {
            const hasOffer = plan.featured && offerActive;
            const price = hasOffer ? offer.promotionalPrice : plan.price;
            const whatsapp = ABOUT.socials.find(s => s.id === "whatsapp").url;
            const makePurchaseUrl = (active) => {
              const quotedPrice = plan.featured && active ? offer.promotionalPrice : plan.price;
              const period = plan.period.trim().replace(/[.]+$/, "");
              const message = `Hi Vexlor! I am interested in the ${plan.name} plan (${formatPrice(quotedPrice)}). ${period}.${plan.name === "Standard" ? " I would like to discuss my Forex or Crypto market choice." : ""} Please confirm current pricing and purchase details.`;
              return `${whatsapp}?text=${encodeURIComponent(message)}`;
            };
            const purchaseUrl = makePurchaseUrl(offerActive);
            const savings = hasOffer ? Math.round((1 - price / offer.regularPrice) * 100) : 0;

            return (
              <Reveal key={plan.name} delay={index * 100} className="pricing-cell">
                <article className={`pricing-card${plan.featured ? " pricing-card--featured" : ""}`}>
                  <div className="pricing-card__top">
                    {plan.icon && <span className="pricing-card__icon" aria-hidden="true"><PriceIcon kind={plan.icon}/></span>}
                    {plan.featured && <span className="pricing-card__badge">{hasOffer ? "Best value" : "Lifetime bundle"}</span>}
                  </div>
                  <h3 className="pricing-card__name">{plan.name}</h3>
                  <p className="pricing-card__subtitle">{plan.subtitle}</p>

                  <div className="pricing-card__price-row">
                    <span className="pricing-card__price">{hasOffer && <span className="pricing-sr-only">Sale price: </span>}{formatPrice(price)}</span>
                    {hasOffer && <del className="pricing-card__old-price"><span className="pricing-sr-only">Original price: </span>{formatPrice(offer.regularPrice)}</del>}
                  </div>
                  <p className="pricing-card__period">{plan.period}</p>
                  {hasOffer && (
                    <div className="pricing-card__offer">
                      <span>{offer.label} · Save {savings}% through {offer.deadlineLabel}. Confirm eligibility before payment.</span>
                      <span className="pricing-card__offer-sparkle" aria-hidden="true"><PriceIcon kind="sparkle"/></span>
                    </div>
                  )}

                  <ul className="pricing-card__features">
                    {plan.features.map((feature) => (
                      <li key={feature.label} className={feature.included ? "pricing-feature" : "pricing-feature pricing-feature--excluded"}>
                        <span className="pricing-feature__icon" aria-hidden="true"><PriceIcon kind={feature.included ? "check" : "minus"}/></span>
                        <span>{!feature.included && <span className="pricing-sr-only">Not included: </span>}{feature.label}{feature.note && <strong className="pricing-feature__note">{feature.note}</strong>}</span>
                      </li>
                    ))}
                  </ul>

                  <a className={`btn btn--block pricing-card__cta${plan.featured ? " pricing-card__cta--featured" : ""}`} href={purchaseUrl} target="_blank" rel="noopener noreferrer" aria-label={`${plan.cta} via WhatsApp (opens in a new tab)`} onClick={(event) => {
                    event.currentTarget.href = makePurchaseUrl(isOfferActive());
                  }}>
                    {plan.cta} via WhatsApp
                    {plan.featured && <span className="pricing-cta-arrow" aria-hidden="true"><PriceIcon kind="arrow"/></span>}
                  </a>
                  <p className="pricing-card__footnote">{plan.footnote}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="pricing-trust">
          <span aria-hidden="true"><PriceIcon kind="sparkle" /></span> Clear plans. No confusing bundles. Choose what fits your trading.
        </Reveal>
      </div>
    </section>
  );
}
