import { useEffect, useState } from "react";
import { isOfferActive, formatPrice } from "../data/pricing.js";
import { PRICING, ABOUT } from "../data/site.js";
import Icon from "./Icon.jsx";
import Reveal from "./Reveal.jsx";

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
          <p className="eyebrow">{PRICING.eyebrow}</p>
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
                    {plan.icon && <span className="pricing-card__icon" aria-hidden="true"><Icon name={plan.icon}/></span>}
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
                      <span className="pricing-card__offer-sparkle" aria-hidden="true"><Icon name="sparkle"/></span>
                    </div>
                  )}

                  <ul className="pricing-card__features">
                    {plan.features.map((feature) => (
                      <li key={feature.label} className={feature.included ? "pricing-feature" : "pricing-feature pricing-feature--excluded"}>
                        <span className="pricing-feature__icon" aria-hidden="true"><Icon name={feature.included ? "check" : "minus"}/></span>
                        <span>{!feature.included && <span className="pricing-sr-only">Not included: </span>}{feature.label}{feature.note && <strong className="pricing-feature__note">{feature.note}</strong>}</span>
                      </li>
                    ))}
                  </ul>

                  <a className={`button button--block pricing-card__cta${plan.featured ? " button--primary pricing-card__cta--featured" : " button--secondary"}`} href={purchaseUrl} target="_blank" rel="noopener noreferrer" aria-label={`${plan.cta} via WhatsApp (opens in a new tab)`} onClick={(event) => {
                    event.currentTarget.href = makePurchaseUrl(isOfferActive());
                  }}>
                    {plan.cta} via WhatsApp
                    {plan.featured && <Icon name="arrowRight" className="pricing-cta-arrow" />}
                  </a>
                  <p className="pricing-card__footnote">{plan.footnote}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="pricing-trust">
          <Icon name="sparkle" /> Clear plans. No confusing bundles. Choose what fits your trading.
        </Reveal>
      </div>
    </section>
  );
}
