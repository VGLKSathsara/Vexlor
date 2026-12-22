import { useEffect } from "react";

// Keep mobile/touch content visible; on desktop use short, one-time reveals.
export default function useReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const media = window.matchMedia("(max-width: 51.25rem), (pointer: coarse), (prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const els = [...document.querySelectorAll("[data-reveal]")];
    let observer;
    const configure = () => {
      observer?.disconnect();
      root.classList.remove("reveal-ready");
      if (media.matches) {
        // Do not hide content again after rotating or resizing a touch device.
        for (const el of els) el.classList.add("is-in");
        return;
      }
      const near = window.innerHeight + 100;
      for (const el of els) if (el.getBoundingClientRect().top < near) el.classList.add("is-in");
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      }, { threshold: 0, rootMargin: "0px 0px 100px 0px" });
      for (const el of els) if (!el.classList.contains("is-in")) observer.observe(el);
      root.classList.add("reveal-ready");
    };
    configure();
    media.addEventListener("change", configure);
    return () => {
      observer?.disconnect();
      media.removeEventListener("change", configure);
      root.classList.remove("reveal-ready");
    };
  }, []);
}
