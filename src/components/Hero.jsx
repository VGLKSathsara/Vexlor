import { HERO } from "../data/site.js";
import Icon from "./Icon.jsx";

const CAPABILITIES = ["Digital tools", "Online commerce", "Local stays"];

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__layout">
        <div className="hero__copy">
          <p className="eyebrow">Vexlor · Sri Lanka</p>
          <h1 id="hero-title" className="hero__title">
            {HERO.titleTop}
            <span>{HERO.titleBrand}</span>
          </h1>
          <p className="hero__description">{HERO.text}</p>
          <div className="hero__actions" aria-label="Primary actions">
            <a className="button button--primary" href="#service">
              Explore services
              <Icon name="arrowDown" />
            </a>
            <a className="button button--secondary" href="#prices">View pricing</a>
          </div>
          <ul className="hero__capabilities" aria-label="Vexlor services at a glance">
            {CAPABILITIES.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__visual-grid" />
          <div className="hero__orbit hero__orbit--outer" />
          <div className="hero__orbit hero__orbit--inner" />
          <div className="hero__mark">
            <img src="/vexlor-mark.svg" width="176" height="176" alt="" />
          </div>
          <span className="hero__visual-label">Precision in motion</span>
        </div>
      </div>
    </section>
  );
}
