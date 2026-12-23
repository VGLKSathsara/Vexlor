import ServiceHeader from "./ServiceHeader.jsx";
import Footer from "./Footer.jsx";
import Icon from "./Icon.jsx";
import { SERVICE_PAGE_LIST } from "../data/servicePages.js";

// Shared layout for every dedicated service page. Content differs per page
// (src/data/servicePages.js); structure stays the same so each page reads as
// part of one site rather than a one-off landing page.
export default function ServicePage({ page }) {
  const { service, eyebrow, h1, intro, highlights, faqs } = page;
  const otherPages = SERVICE_PAGE_LIST.filter((other) => other.slug !== page.slug);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ServiceHeader />
      <main id="main-content" tabIndex={-1}>
        <nav aria-label="Breadcrumb" className="service-page__breadcrumb">
          <ol>
            <li><a href="/">Vexlor</a></li>
            <li aria-current="page">{service.title}</li>
          </ol>
        </nav>

        <section className="section service-page__hero">
          <div className="container service-page__hero-inner">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{h1}</h1>
            {intro.map((paragraph) => <p className="section__text" key={paragraph}>{paragraph}</p>)}
            <div className="service-page__cta-row">
              <a
                className="button button--primary"
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${service.cta}: ${service.title} (opens in a new tab)`}
              >
                {service.cta} <Icon name="external" />
              </a>
              {service.telegram && (
                <a className="button button--secondary" href={service.telegram} target="_blank" rel="noopener noreferrer" aria-label="Open Telegram channel (opens in a new tab)">
                  Join on Telegram
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="section service-page__highlights" aria-labelledby="service-highlights-title">
          <div className="container">
            <h2 id="service-highlights-title" className="section__title">What it offers</h2>
            <ul className="service-page__highlight-grid">
              {highlights.map((item) => (
                <li key={item.title} className="service-page__highlight-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {faqs?.length > 0 && (
          <section className="section questions-section" aria-labelledby="service-faq-title">
            <div className="container questions-layout">
              <div className="questions-intro">
                <p className="eyebrow">Common questions</p>
                <h2 id="service-faq-title" className="section__title">Before you reach out.</h2>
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

        <section className="section service-page__related" aria-labelledby="service-related-title">
          <div className="container">
            <h2 id="service-related-title" className="section__title">Other Vexlor services</h2>
            <ul className="service-page__related-grid">
              {otherPages.map((other) => (
                <li key={other.slug}>
                  <a href={`/${other.slug}`} className="service-page__related-link">
                    {other.service.title} <Icon name="arrowRight" />
                  </a>
                </li>
              ))}
              <li>
                <a href="/#projects" className="service-page__related-link">
                  All Vexlor services <Icon name="arrowRight" />
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer basePath="/" />
    </>
  );
}
