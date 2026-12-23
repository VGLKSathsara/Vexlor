import ServiceHeader from "./ServiceHeader.jsx";
import Footer from "./Footer.jsx";
import Icon from "./Icon.jsx";
import { SERVICE_PAGE_LIST } from "../data/servicePages.js";

export default function ServicePage({ page }) {
  const { service, eyebrow, h1, intro, highlights, faqs } = page;
  const otherPages = SERVICE_PAGE_LIST.filter((other) => other.slug !== page.slug);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ServiceHeader />
      <main id="main-content" tabIndex={-1} className="service-page">
        <nav aria-label="Breadcrumb" className="service-page__breadcrumb">
          <ol>
            <li><a href="/">Vexlor</a></li>
            <li aria-current="page">{service.title}</li>
          </ol>
        </nav>

        <section className="section service-page__hero" aria-label={service.title}>
          <div className="service-page__hero-inner container">
            <div className="service-page__hero-copy">
              <p className="eyebrow">{eyebrow}</p>
              <h1>{h1}</h1>
              <div className="service-page__intro">
                {intro.map((paragraph) => <p className="section__text" key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="service-page__cta-row">
                <a className="button button--primary" href={service.url} target="_blank" rel="noopener noreferrer" aria-label={`${service.cta}: ${service.title} (opens in a new tab)`}>
                  {service.cta} <Icon name="external" />
                </a>
                {service.telegram && (
                  <a className="button button--secondary" href={service.telegram} target="_blank" rel="noopener noreferrer">
                    Join on Telegram <Icon name="arrowRight" />
                  </a>
                )}
              </div>
            </div>
            <aside className="service-page__hero-aside" aria-label="Service overview">
              <p className="service-page__aside-title">{service.title}</p>
              <ul>{service.details.map(detail => <li key={detail}><Icon name="check" />{detail}</li>)}</ul>
            </aside>
          </div>
        </section>

        <section className="section service-page__highlights" aria-labelledby="service-highlights-title">
          <div className="container">
            <div className="service-page__section-heading">
              <div><p className="eyebrow">The details</p><h2 id="service-highlights-title" className="section__title">What it offers<span className="service-page__heading-period">.</span></h2></div>
              <p className="section__text">The essentials, laid out clearly so you can decide what works for you.</p>
            </div>
            <ul className="service-page__highlight-grid">
              {highlights.map((item, index) => (
                <li key={item.title} className="service-page__highlight-card">
                  <span className="service-page__card-index">0{index + 1}</span>
                  <span className="service-page__card-icon"><Icon name="sparkle" /></span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {faqs?.length > 0 && (
          <section className="section questions-section service-page__faq" aria-labelledby="service-faq-title">
            <div className="container questions-layout">
              <div className="questions-intro">
                <p className="eyebrow">Good to know</p>
                <h2 id="service-faq-title" className="section__title">Before you reach out<span className="service-page__heading-period">.</span></h2>
                <p className="section__text">A few straightforward answers to help you take the next step with confidence.</p>
              </div>
              <div className="questions-list">
                {faqs.map(({ question, answer }) => (
                  <details key={question} className="question">
                    <summary><span>{question}</span><Icon name="plus" /></summary>
                    <div className="question__answer"><p>{answer}</p></div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="section service-page__next" aria-labelledby="service-next-title">
          <div className="container service-page__next-inner">
            <div><p className="eyebrow">Ready when you are</p><h2 id="service-next-title">Make your next move<span className="service-page__heading-period">.</span></h2><p>Visit {service.title} to explore the service and confirm the details directly.</p></div>
            <a className="button button--primary" href={service.url} target="_blank" rel="noopener noreferrer">{service.cta} <Icon name="external" /></a>
          </div>
        </section>

        <section className="section service-page__related" aria-labelledby="service-related-title">
          <div className="container">
            <div className="service-page__section-heading"><div><p className="eyebrow">Keep exploring</p><h2 id="service-related-title" className="section__title">More from Vexlor<span className="service-page__heading-period">.</span></h2></div><a href="/#projects" className="service-page__all-link">All services <Icon name="arrowRight" /></a></div>
            <ul className="service-page__related-grid">
              {otherPages.map((other, index) => (
                <li key={other.slug}><a href={`/${other.slug}`} className="service-page__related-link"><span className="service-page__related-number">0{index + 1}</span><span>{other.service.title}</span><Icon name="arrowRight" /></a></li>
              ))}
              <li><a href="/#projects" className="service-page__related-link"><span className="service-page__related-number">↗</span><span>All Vexlor services</span><Icon name="arrowRight" /></a></li>
            </ul>
          </div>
        </section>
      </main>
      <Footer basePath="/" />
    </>
  );
}
