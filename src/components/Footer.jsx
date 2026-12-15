import { NAV, ABOUT } from "../data/site.js";
import Icon from "./Icon.jsx";
import SocialIcon from "./SocialIcons.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="brand" aria-label="Vexlor home">
            <img src="/vexlor-mark.svg" width="30" height="30" alt="" className="brand__mark" />
            <span className="brand__text">vexlor</span>
          </a>
          <p className="footer__tagline">Precision in Motion. · Sri Lanka</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="footer__link">
              {item.label}
            </a>
          ))}
          <a href="/privacy.html" className="footer__link">Privacy</a>
        </nav>

        <ul className="footer__socials">
          {ABOUT.socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn social-btn--sm"
                aria-label={`${social.label}: ${social.handle} (opens in a new tab)`}
                title={`${social.label} – ${social.handle}`}
              >
                <SocialIcon name={social.id} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container footer__bottom">
        <small suppressHydrationWarning>© {new Date().getFullYear()} Vexlor. All rights reserved.</small>
        <a href="#home" className="footer__top">
          Back to top <Icon name="arrowUp" />
        </a>
      </div>
    </footer>
  );
}
