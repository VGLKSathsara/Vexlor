import { useRef } from "react";
import useHeroLogoMotion from "../hooks/useHeroLogoMotion.js";
import { HERO } from "../data/site.js";
import Icon from "./Icon.jsx";

export default function Hero() {
  const markRef = useRef(null);
  const imageRef = useRef(null);
  useHeroLogoMotion(markRef, imageRef);
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
<<<<<<< HEAD
      <div className="hero__aurora" aria-hidden="true">
        <span className="hero__orb hero__orb--violet" />
        <span className="hero__orb hero__orb--indigo" />
        <span className="hero__orb hero__orb--rose" />
      </div>
      <div className="container hero__layout">
        <div className="hero__copy">
          <p className="eyebrow"><span className="status-dot" /> Sri Lankan digital studio</p>
=======
      <div className="container hero__layout">
        <div className="hero__copy">
          <p className="eyebrow"><span className="status-dot" /> Vexlor · Sri Lanka</p>
>>>>>>> 93826b4d82b025f5174f903be8e7f06b53c4e06b
          <h1 id="hero-title" className="hero__title">
            {HERO.titleTop}
            <span>{HERO.titleBrand}</span>
          </h1>
          <p className="hero__description">{HERO.text}</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#projects">
              Explore the work <Icon name="arrowDown" />
            </a>
            <a className="button button--secondary" href="#prices">View pricing</a>
          </div>
<<<<<<< HEAD
          <div className="hero__proof" aria-label="Vexlor specialties">
            <span>Trading</span>
            <span>Commerce</span>
            <span>Stays</span>
          </div>
=======
>>>>>>> 93826b4d82b025f5174f903be8e7f06b53c4e06b
        </div>
        <div className="hero__art" aria-hidden="true">
          <div className="hero__visual">
            <div className="hero__mark" ref={markRef}>
              <img className="hero__mark-face" ref={imageRef} src="/vexlor-mark.svg" width="360" height="360" alt="" fetchPriority="high" />
            </div>
            <span className="hero__wordmark">Vexlor</span>
          </div>
        </div>
      </div>
    </section>
  );
}
