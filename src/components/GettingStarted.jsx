import { ABOUT } from "../data/site.js";
import Icon from "./Icon.jsx";
import Reveal from "./Reveal.jsx";

const STEPS = [
  { title: "Find your fit", text: "Explore the tools, browse the shop or discover your next stay. Each service has its own place to get started." },
  { title: "Get the details", text: "Open the service or contact us on WhatsApp. Ask about access, availability, payment and the details that matter to you." },
  { title: "Make your next move", text: "Confirm the details with the service before paying or booking, then follow the agreed steps to get started." },
];

export default function GettingStarted() {
  const whatsapp = ABOUT.socials.find(social => social.id === "whatsapp");
  return (
    <section className="section getting-started" aria-labelledby="start-title">
      <div className="container">
        <Reveal className="section-heading section-heading--center"><p className="eyebrow">From possibility to action</p><h2 id="start-title" className="section__title">Your next move.<br /><span className="text-secondary">Three simple steps.</span></h2></Reveal>
        <ol className="steps-grid">
          {STEPS.map((step, index) => <Reveal as="li" className="step-card" key={step.title} delay={index * 60}><span className="step-card__number">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></Reveal>)}
        </ol>
        <Reveal className="start-note"><Icon name="journal" /><span>Have a question before you start?</span><a href={whatsapp.url} target="_blank" rel="noopener noreferrer" aria-label="Talk to Vexlor on WhatsApp (opens in a new tab)">Talk to Vexlor <Icon name="arrowRight" /></a></Reveal>
      </div>
    </section>
  );
}
