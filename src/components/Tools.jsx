import { useState } from "react";
import Icon from "./Icon.jsx";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const presets = [0.5, 1, 2, 5];

function RiskExample() {
  const [balance, setBalance] = useState("1000");
  const [risk, setRisk] = useState("1");
  const balanceValid = Number.isFinite(Number(balance)) && Number(balance) >= 1 && Number(balance) <= 1000000000;
  const riskValid = Number.isFinite(Number(risk)) && Number(risk) >= 0.1 && Number(risk) <= 100;
  const valid = balanceValid && riskValid;
  const budget = valid ? usd.format(Number(balance) * Number(risk) / 100) : "—";

  return (
    <div className="risk-demo">
      <div className="risk-demo__header">
        <h3>Risk calculator</h3>
        <button className="risk-demo__reset" type="button" onClick={() => {
          setBalance("1000");
          setRisk("1");
        }}><Icon name="reset" /> Reset</button>
      </div>
      <p className="risk-demo__hint" id="risk-help">Try an example in USD. The full calculator also sizes positions.</p>
      <div className="risk-demo__fields">
        <label htmlFor="example-balance">Account balance
          <span className="input-shell">
            <span>$</span>
            <input id="example-balance" name="balance" autoComplete="off" type="number" inputMode="decimal"
              min="1" max="1000000000" step="any" value={balance} onChange={event => setBalance(event.target.value)}
              aria-invalid={!balanceValid} aria-describedby={balanceValid ? "risk-help" : "balance-error"} />
          </span>
          {!balanceValid && <span className="field-error" id="balance-error" role="alert">Enter $1 to $1 billion.</span>}
        </label>
        <label htmlFor="example-risk">Risk per trade
          <span className="input-shell">
            <input id="example-risk" name="risk" autoComplete="off" type="number" inputMode="decimal"
              min="0.1" max="100" step="any" value={risk} onChange={event => setRisk(event.target.value)}
              aria-invalid={!riskValid} aria-describedby={riskValid ? "risk-help" : "risk-error"} />
            <span>%</span>
          </span>
          {!riskValid && <span className="field-error" id="risk-error" role="alert">Enter 0.1% to 100%.</span>}
        </label>
      </div>
      <div className="risk-demo__actions" role="group" aria-label="Risk per trade presets">
        {presets.map(value => (
          <button type="button" key={value} aria-pressed={Number(risk) === value}
            onClick={() => setRisk(String(value))}>{value}%</button>
        ))}
      </div>
      <div className="risk-demo__result">
        <div>
          <span id="budget-label">Risk budget</span>
          <output htmlFor="example-balance example-risk" aria-labelledby="budget-label" aria-live="polite">{budget}</output>
          <p id="risk-feedback">{valid ? `${usd.format(Number(balance))} × ${Number(risk)}%` : "Check the highlighted values."}</p>
        </div>
        <Icon name="shield" />
      </div>
    </div>
  );
}

export default function Tools() {
  return (
    <section id="tools" className="section tools-section" aria-labelledby="tools-title">
      <div className="container tool-showcase">
        <div>
          <p className="eyebrow">Premium Lot Calculator</p>
          <h2 id="tools-title" className="section__title">Plan your risk<br />before you trade.</h2>
          <p className="section__text">See how much of your account a single trade would put at risk. Enter a balance and choose a percentage to see the amount in dollars.</p>
          <ul className="tool-features">
            <li><Icon name="chart" /> Size Forex and crypto positions</li>
            <li><Icon name="journal" /> Record trades in your journal</li>
            <li><Icon name="wallet" /> Track wallet changes over time</li>
          </ul>
          <a href="#prices" className="button button--secondary">Compare access plans <Icon name="arrowDown" /></a>
        </div>
        <RiskExample />
      </div>
    </section>
  );
}
