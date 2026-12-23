import { useEffect, useLayoutEffect, useState } from "react";

const THEME_KEY = "vexlor-theme";
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function ThemeToggle() {
  // Match the static HTML on the first render; the head bootstrap already
  // applies the saved theme before paint.
  const [dark, setDark] = useState(true);
  useBrowserLayoutEffect(() => {
    applyTheme(document.documentElement.dataset.theme === "dark");
  }, []);

  function applyTheme(next) {
    document.documentElement.dataset.theme = next ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#1E2433" : "#F3F4F9");
    setDark(next);
  }

  function toggleTheme() {
    const next = document.documentElement.dataset.theme !== "dark";
    const theme = next ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
  }

  return (
    <button className="theme-toggle" type="button" aria-label="Dark appearance" aria-pressed={dark} onClick={toggleTheme} title={dark ? "Switch to light mode" : "Switch to dark mode"}>
      <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {dark ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></> : <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/>}
      </svg>
    </button>
  );
}
