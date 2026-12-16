import { useState } from "react";
import Icon from "./Icon.jsx";
import Reveal from "./Reveal.jsx";

const FEATURES = [
  { icon: "chart", title: "Size with intention", text: "Start with your account balance and the amount you are prepared to risk. Bring a consistent approach to position sizing in your chosen market." },
  { icon: "journal", title: "Keep the full picture", text: "Record your trades and the thinking behind them. A trading journal gives your decisions a place to live beyond the chart." },
  { icon: "wallet", title: "Make room for reflection", text: "Track wallet changes and review your progress alongside your trades. Turn separate actions into a workflow you can revisit." },
];

export default function Tools() {
  const [balance, setBalance] = useState("1000");
  const [risk, setRisk] = useState("1");
  const balanceValid = Number.isFinite(Number(balance)) && Number(balance) >= 1 && Number(balance) <= 1000000000;
  const riskValid = Number.isFinite(Number(risk)) && Number(risk) >= 0.1 && Number(risk) <= 100;
  const valid = balanceValid && riskValid;
  const budget = valid ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(Number(balance) * Number(risk) / 100) : "—";

  return (
    <section id="tools" className="section tools-section" aria-labelledby="tools-title">
      <div className="container">
        <Reveal className="section-heading section-heading--split">
          <div><p className="eyebrow">The trading toolkit</p><h2 id="tools-title" className="section__title">More clarity.<br /><span className="text-secondary">Before your next trade.</span></h2></div>
          <p className="section__text">Position sizing, journaling and wallet tracking. A focused workspace for Forex and crypto traders who want a clearer view of their decisions.</p>
        </Reveal>

        <div className="tool-showcase">
          <Reveal className="tool-showcase__copy">
            <span className="product-label"><span className="status-dot" /> Premium Lot Calculator</span>
            <h3>A little structure.<br />A better workflow.</h3>
            <p>Choose a market, set your risk and keep your trading activity in perspective. Try the example, then choose the access plan that suits your workflow.</p>
            <a href="#prices" className="button button--primary">Compare access plans <Icon name="arrowRight" /></a>
          </Reveal>

          <Reveal className="risk-demo">
            <div className="risk-demo__header"><span className="risk-demo__brand"><Icon name="chart" /> A clearer starting point</span><span className="demo-pill">Interactive example</span></div>
            <div className="risk-demo__body">
              <p className="eyebrow">Your risk, in perspective</p>
              <h3>Start with the numbers.</h3>
              <p className="risk-demo__hint" id="risk-help">Adjust the values to see the amount allocated to risk. This example is separate from the full calculator.</p>
              <div className="risk-demo__fields">
                <label htmlFor="example-balance">Account balance<span className="input-shell"><span>$</span><input id="example-balance" type="number" inputMode="decimal" min="1" max="1000000000" step="any" value={balance} onChange={event => setBalance(event.target.value)} aria-invalid={!balanceValid} aria-describedby={balanceValid ? "risk-help" : "risk-help risk-feedback"} /></span></label>
                <label htmlFor="example-risk">Risk per trade<span className="input-shell"><input id="example-risk" type="number" inputMode="decimal" min="0.1" max="100" step="any" value={risk} onChange={event => setRisk(event.target.value)} aria-invalid={!riskValid} aria-describedby={riskValid ? "risk-help" : "risk-help risk-feedback"} /><span>%</span></span></label>
              </div>
              <div className="risk-demo__result"><div><span>Risk budget</span><output htmlFor="example-balance example-risk" aria-live="polite">{budget}</output></div><Icon name="shield" /></div>
              <p id="risk-feedback" className="risk-demo__formula" aria-live="polite">{valid ? "Account balance × risk percentage ÷ 100" : "Enter a balance from $1 to $1 billion and a risk from 0.1% to 100%."}</p>
            </div>
          </Reveal>
        </div>

        <div className="feature-grid">
          {FEATURES.map((feature, index) => <Reveal as="article" className="feature-card" key={feature.title} delay={index * 60}><span className="feature-card__icon"><Icon name={feature.icon} /></span><h3>{feature.title}</h3><p>{feature.text}</p></Reveal>)}
        </div>
      </div>
    </section>
  );
}
