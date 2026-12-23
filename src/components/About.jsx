import { ABOUT } from "../data/site.js";
import SocialIcon from "./SocialIcons.jsx";

export default function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="container about">
        <div className="about__intro">
          <p className="eyebrow">About Vexlor</p>
          <h2 id="about-title" className="section__title">{ABOUT.title}</h2>
          <p className="section__text">{ABOUT.text}</p>
        </div>

        <div id="connect" className="connect">
          <h3 className="connect__title">Get in touch</h3>
          <ul className="connect__list">
            {ABOUT.socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={`${s.label}: ${s.handle} (opens in a new tab)`}
                  title={`${s.label} – ${s.handle}`}
                >
                  <span className="social-link__icon"><SocialIcon name={s.id} /></span>
                  <span className="social-link__copy"><strong>{s.label}</strong><small>{s.handle}</small></span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {ABOUT.stats.length > 0 && <ul className="stats">
          {ABOUT.stats.map((s) => (
            <li key={s.label} className="stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>}
      </div>
    </section>
  );
}
