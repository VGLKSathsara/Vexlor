import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV, SECTION_IDS } from "../data/site.js";
import useActiveSection from "../hooks/useActiveSection.js";

const THEME_KEY = "vexlor-theme";
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Header() {
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);

  // Match the static HTML on the first render; the head bootstrap already
  // applies the saved or system theme before paint.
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
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState(null);
  const [anim, setAnim] = useState(false);
  const navRef = useRef(null);
  const barRef = useRef(null);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  // shadow + scroll progress bar
  useEffect(() => {
    let frame = 0;
    let previousScrolled;
    let previousProgress = -1;
    let max = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const nextScrolled = y > 8;
      if (previousScrolled !== nextScrolled) {
        previousScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }
      const progress = max > 0 ? Math.min(1, y / max) : 0;
      if (barRef.current && progress !== previousProgress) {
        previousProgress = progress;
        barRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      onScroll();
    };
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    observer?.observe(document.body);
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
    };
  }, []);

  // sliding "active" pill behind the nav links
  const measure = useCallback(() => {
    if (window.matchMedia("(max-width: 51.25rem)").matches) return setPill(null);
    const link = navRef.current?.querySelector(".nav__link.is-active");
    if (!link) return setPill(null);
    const next = { left: link.offsetLeft, top: link.offsetTop, width: link.offsetWidth, height: link.offsetHeight };
    setPill(previous => previous && Object.keys(next).every(key => previous[key] === next[key]) ? previous : next);
  }, []);

  useBrowserLayoutEffect(() => {
    measure();
  }, [active, open, measure]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    let mounted = true;
    document.fonts?.ready.then(() => { if (mounted) measure(); });
    const t = setTimeout(() => setAnim(true), 150); // no slide-in on first paint
    return () => {
      mounted = false;
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, [measure]);

  // The disclosure follows the nav in DOM order; move focus into it on open.
  useBrowserLayoutEffect(() => {
    if (!open) return;
    // Wait for the disclosure's visibility change before focusing its first link.
    const frame = requestAnimationFrame(() => navRef.current?.querySelector("a")?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  // close mobile menu with Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 820) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const go = () => setOpen(false);
  const navigate = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (open) {
      const section = document.getElementById(id);
      if (section) {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      }
    }
    go();
  };

  const pillStyle = pill
    ? { opacity: 1, width: pill.width, height: pill.height, transform: `translate(${pill.left}px, ${pill.top}px)` }
    : undefined;

  return (
    <header ref={headerRef} className={`header ${scrolled ? "is-scrolled" : ""}`} onBlur={(event) => {
      if (open && event.relatedTarget && !headerRef.current?.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="progress" ref={barRef} aria-hidden="true" />
      <div className="header__bar">
        <a href="#home" className="brand" onClick={go} aria-label="Vexlor home">
          <img src="/vexlor-mark.svg" width="30" height="30" alt="" className="brand__mark" />
          <span className="brand__text">
            Vexlor
          </span>
        </a>

        <button className="theme-toggle" type="button" aria-label="Dark appearance" aria-pressed={dark} onClick={toggleTheme} title="Dark appearance"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{dark ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></> : <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/>}</svg></button>
        <button
          className={`burger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          ref={menuButtonRef}
          type="button"
          aria-controls="main-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
        <nav id="main-navigation" ref={navRef} className={`nav ${open ? "is-open" : ""}${pill ? " has-pill" : ""}`} aria-label="Main">
          <span className={`nav__pill ${anim ? "is-anim" : ""}`} style={pillStyle} aria-hidden="true" />
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => navigate(event, item.id)}
              className={`nav__link ${active === item.id ? "is-active" : ""}`}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
