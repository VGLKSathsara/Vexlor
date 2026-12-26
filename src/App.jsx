import { useEffect } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import About from "./components/About.jsx";
import Prices from "./components/Prices.jsx";
import Tools from "./components/Tools.jsx";
import Questions from "./components/Questions.jsx";
import Footer from "./components/Footer.jsx";

export default function App({ initialOfferActive } = {}) {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    root.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });
    document.querySelectorAll("main .section").forEach((section) => observer.observe(section));
    return () => { observer.disconnect(); root.classList.remove("motion-ready"); };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Tools />
        <About />
        <Prices initialOfferActive={initialOfferActive} />
        <Questions />
      </main>
      <Footer />
    </>
  );
}
