import { ABOUT, NAV } from "../data/site.js";
import Icon from "./Icon.jsx";
import SocialIcon from "./SocialIcons.jsx";
import TrustpilotReview from "./TrustpilotReview.jsx";

// basePath is "" on the homepage (section links are in-page anchors) and "/"
// on a standalone service page (section links must first navigate home).
export default function Footer({ basePath = "" } = {}) {
  const footerLinks = NAV.filter(({ id }) => id !== "home");

  return (
    <footer className="footer">
      <div className="container footer__main">
        <div className="footer__intro">
          <a className="brand footer__brand" href={`${basePath}#home`} aria-label="Vexlor home">
            <img src="/vexlor-mark.svg" width="30" height="30" alt="" className="brand__mark" />
            <span className="brand__text">Vexlor</span>
          </a>
          <p className="footer__eyebrow">Independent digital studio · Sri Lanka</p>
          <h2 className="footer__title">Useful things.<br />Thoughtfully made.</h2>
          <p className="footer__summary">Trading tools and local services designed to make the next step feel clear.</p>
          <TrustpilotReview />
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <p className="footer__label">Explore</p>
          <ul className="footer__nav-list">
            {footerLinks.map(({ id, label }) => (
              <li key={id}><a href={`${basePath}#${id}`} className="footer__link">{label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="footer__connect">
          <p className="footer__label">Find Vexlor</p>
          <ul className="footer__socials">
            {ABOUT.socials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.url}
                  className="footer-social"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label}: ${social.handle} (opens in a new tab)`}
                >
                  <span className="footer-social__icon"><SocialIcon name={social.id} /></span>
                  <span className="footer-social__copy">
                    <strong>{social.label}</strong>
                    <small>{social.handle}</small>
                  </span>
                  <Icon name="external" className="footer-social__arrow" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <small suppressHydrationWarning>© {new Date().getFullYear()} Vexlor. All rights reserved.</small>
        <div className="footer__legal">
          <a href="/privacy.html" className="footer__link">Privacy</a>
          <a href={basePath ? "#" : "#home"} className="footer__top">Back to top <Icon name="arrowUp" /></a>
        </div>
      </div>
    </footer>
  );
}
