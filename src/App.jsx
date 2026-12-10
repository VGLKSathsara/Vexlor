import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Prices from "./components/Prices.jsx";
import Footer from "./components/Footer.jsx";
import FloatingWhatsApp from "./components/FloatingWhatsApp.jsx";
import useActiveSection from "./hooks/useActiveSection.js";
import useReveal from "./hooks/useReveal.js";
import useOffscreenPause from "./hooks/useOffscreenPause.js";
import { SECTION_IDS } from "./data/site.js";

export default function App({ initialOfferActive } = {}) {
  const active = useActiveSection(SECTION_IDS);
  useReveal();
  useOffscreenPause();

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header active={active} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Prices initialOfferActive={initialOfferActive} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
