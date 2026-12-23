import { useRef } from "react";
import useHeroLogoMotion from "../hooks/useHeroLogoMotion.js";
import { HERO } from "../data/site.js";
import Icon from "./Icon.jsx";

// Decorative chart, with no market data or polling.
const candles = [
  [112, 321, 22], [134, 309, -11], [156, 292, 33], [178, 264, 20],
  [200, 260, -18], [222, 278, -29], [244, 298, 14], [266, 258, 48],
  [288, 226, 25], [310, 206, -17], [332, 188, 26], [354, 150, 39],
  [376, 165, -25], [398, 206, -42], [420, 232, 29], [442, 206, -20],
  [464, 199, 30], [486, 178, 19], [508, 186, -40], [530, 225, -12],
  [552, 203, 27], [574, 154, 45], [596, 144, -24], [618, 128, 35],
  [640, 98, 21], [662, 91, -28], [684, 126, -16], [706, 111, 33],
];

function RibbonScene() {
  const markRef = useRef(null);
  const imageRef = useRef(null);
  useHeroLogoMotion(markRef, imageRef);
  return (
    <div className="hero__art" aria-hidden="true">
      <div className="hero__visual">
        <svg className="hero__chart" viewBox="0 0 800 480" fill="none">
          <defs>
            {/* Isolate the two original folds from the app icon background. */}
            <clipPath id="ribbon" clipPathUnits="objectBoundingBox">
              <path transform="scale(.001)" d="M505 540 616 329C635 290 670 268 714 268H865Q875 268 869 277L649 674 605 751C588 776 562 790 527 790H477C438 790 408 776 389 741L142 277Q137 268 143 268H295C342 268 372 285 398 330L505 540Z" />
            </clipPath>
            <linearGradient id="wave">
              <stop stopColor="var(--palette-primary)" stopOpacity="0" />
              <stop offset=".25" stopColor="var(--palette-secondary)" />
              <stop offset=".6" stopColor="var(--palette-primary)" />
              <stop offset=".85" stopColor="var(--palette-secondary)" />
              <stop offset="1" stopColor="var(--palette-primary)" stopOpacity="0" />
            </linearGradient>
            <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0V48" stroke="currentColor" strokeOpacity=".15" />
            </pattern>
          </defs>
          <path fill="url(#grid)" d="M0 0h800v480H0z" />
          <path d="M144 91v10m-5-5h10M528 43v10m-5-5h10M624 331v10m-5-5h10M240 379v10m-5-5h10" stroke="currentColor" />
          <g opacity=".55">
            {candles.map(([x, y, height]) => (
              <g key={x} transform={`translate(${x} ${y})`} opacity={height > 0 ? 1 : .54}>
                <path d={`M0 -12v${Math.abs(height) + 25}`} stroke="currentColor" />
                <rect x="-5" width="10" height={Math.abs(height)} rx="1.5" fill="currentColor" />
              </g>
            ))}
          </g>
          <g stroke="url(#wave)">
            {Array.from({ length: 32 }, (_, i) => (
              <path key={i} opacity={1 - i / 35} strokeWidth={i === 0 ? 2 : .8}
                d={`M0 ${345 + i * 3} C175 ${420 - i * 4} 215 ${187 + i * 8} 381 ${297 + i * 3} S605 ${298 - i * 6} 800 ${103 + i * 9}`} />
            ))}
          </g>
        </svg>
        <div className="hero__mark" ref={markRef}>
          <img className="hero__mark-face" ref={imageRef} src="/vexlor-mark.svg" width="360" height="360" alt="" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__layout">
        <div className="hero__copy">
          <p className="eyebrow"><Icon name="pin" /> Sri Lankan digital studio</p>
          <h1 id="hero-title" className="hero__title">
            {HERO.titleTop} <span>{HERO.titleBrand}</span>
          </h1>
          <p className="hero__description">{HERO.text}</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#projects">Explore work <Icon name="arrowDown" /></a>
            <a className="button button--secondary" href="#prices">View pricing</a>
          </div>
        </div>
        <RibbonScene />
      </div>
    </section>
  );
}
