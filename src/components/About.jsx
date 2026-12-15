import { ABOUT } from "../data/site.js";
import SocialIcon from "./SocialIcons.jsx";
import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about">
        <Reveal className="about__intro">
          <p className="eyebrow">Designed around clarity</p>
          <h2 id="about-title" className="section__title">{ABOUT.title}</h2>
          <p className="section__text">{ABOUT.text}</p>
          <ul className="about__principles" aria-label="Vexlor principles">
            <li><strong>Clear interfaces</strong><span>Simple paths from intent to action.</span></li>
            <li><strong>Focused services</strong><span>Purpose-built tools and local experiences.</span></li>
            <li><strong>Sri Lankan roots</strong><span>Digital products shaped close to home.</span></li>
          </ul>
        </Reveal>

        <div id="connect" className="connect">
          <Reveal delay={90}>
            <h3 className="connect__title">Connect with us</h3>
          </Reveal>
          <ul className="connect__list">
            {ABOUT.socials.map((s, i) => (
              <Reveal as="li" variant="zoom" delay={160 + i * 90} key={s.id}>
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
              </Reveal>
            ))}
          </ul>
        </div>

        {ABOUT.stats.length > 0 && <Reveal as="ul" delay={120} className="stats">
          {ABOUT.stats.map((s) => (
            <li key={s.label} className="stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </Reveal>}
      </div>
    </section>
  );
}
