import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";

const THEME_KEY = "vexlor-theme";
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// A lighter header for standalone service pages: same brand mark and theme
// toggle as the homepage Header, but no scroll-spy or single-page nav, since
// these pages are their own routes rather than sections of "/".
export default function ServiceHeader() {
  const [dark, setDark] = useState(false);
  const manualTheme = useRef(false);

  useBrowserLayoutEffect(() => {
    applyTheme(document.documentElement.dataset.theme === "dark");
    try { manualTheme.current = ["dark", "light"].includes(localStorage.getItem(THEME_KEY)); } catch {}
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      if (!manualTheme.current) applyTheme(media.matches);
    };
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  function applyTheme(next) {
    document.documentElement.dataset.theme = next ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#000000" : "#F5F5F5");
    setDark(next);
  }

  function toggleTheme() {
    const next = document.documentElement.dataset.theme !== "dark";
    const theme = next ? "dark" : "light";
    manualTheme.current = true;
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
  }

  return (
    <header className="header header--service">
      <div className="header__bar">
        <a href="/" className="brand" aria-label="Vexlor home">
          <img src="/vexlor-mark.svg" width="30" height="30" alt="" className="brand__mark" />
          <span className="brand__text">Vexlor</span>
        </a>
        <nav className="service-header__nav" aria-label="Main">
          <a href="/#projects" className="service-header__back">
            <Icon name="arrowRight" className="service-header__back-icon" />
            All Vexlor services
          </a>
        </nav>
        <button className="theme-toggle" type="button" aria-label="Dark appearance" aria-pressed={dark} onClick={toggleTheme} title="Dark appearance">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {dark
              ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>
              : <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />}
          </svg>
        </button>
      </div>
    </header>
  );
}
