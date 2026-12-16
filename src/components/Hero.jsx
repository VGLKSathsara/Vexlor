import { HERO } from "../data/site.js";
import Icon from "./Icon.jsx";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__layout">
        <div className="hero__copy">
          <p className="eyebrow"><span className="status-dot" /> Vexlor · Sri Lanka</p>
          <h1 id="hero-title" className="hero__title">
            {HERO.titleTop}
            <span>{HERO.titleBrand}</span>
          </h1>
          <p className="hero__description">{HERO.text}</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#projects">
              Explore the work
              <Icon name="arrowDown" />
            </a>
          </div>
        </div>

        <div className="hero__art" data-live>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__visual-glow" />
          <span className="hero__wordmark">{Array.from("VEXLOR").map((letter, index) => <span className="hero__wordmark-letter" key={index}>{letter}</span>)}</span>
          <div className="hero__scene">
            <div className="hero__glass-pane hero__glass-pane--back" />
            <div className="hero__glass-pane hero__glass-pane--front" />
            <div className="hero__mark">
              <div className="hero__mark-depth"><img src="/vexlor-mark.svg" width="176" height="176" alt="" /></div>
              <img className="hero__mark-face" src="/vexlor-mark.svg" width="176" height="176" alt="" />
              <div className="hero__mark-dots" />
              <div className="hero__mark-light" />
            </div>
          </div>
          <span className="hero__scene-caption">Made with intention</span>
        </div>
        <div className="hero__art-footer"><span>Precision in motion.</span></div>
        </div>
      </div>
    </section>
  );
}
