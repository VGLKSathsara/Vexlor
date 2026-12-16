import Icon from "./Icon.jsx";
import Reveal from "./Reveal.jsx";

const QUESTIONS = [
  { question: "How do I purchase a trading plan?", answer: "Select a plan to open a WhatsApp message with its name and advertised price. We can then confirm current pricing, payment methods, access details and any renewal terms before you purchase. The website does not take a payment when you select a plan." },
  { question: "What does lifetime access cover?", answer: "The lifetime access descriptions on Standard and Pro Bundle apply to Premium Lot Calculator. Standard covers your chosen single market; Pro Bundle covers Forex and Crypto. Ask us separately about Chart Skin Pro access duration and applicable terms." },
  { question: "Do the trading plans include shopping or accommodation?", answer: "No. The plans on this page apply to the trading tools. LY Sweet & Fancy House and Kadadev Sadaluva are separate services with their own ordering, availability, booking and payment details." },
];

export default function Questions() {
  return (
      <section id="questions" className="section questions-section" aria-labelledby="questions-title">
        <div className="container questions-layout">
          <Reveal className="questions-intro"><p className="eyebrow">A little more clarity</p><h2 id="questions-title" className="section__title">Good questions.<br /><span className="text-secondary">Straight answers.</span></h2><p className="section__text">A few important details before you choose a trading plan.</p></Reveal>
          <div className="questions-list">{QUESTIONS.map(({ question, answer }) => <details key={question} className="question"><summary><span>{question}</span><Icon name="plus" /></summary><div className="question__answer"><p>{answer}</p></div></details>)}</div>
        </div>
      </section>
  );
}
