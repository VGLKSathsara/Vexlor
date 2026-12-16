import { useEffect, useState } from "react";

// Measure section positions only when layout changes, not on every scroll frame.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    let frame = 0;
    let mounted = true;
    let positions = [];
    let viewport = 0;
    let max = 0;
    let previous = ids[0];
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const marker = y + Math.max(100, viewport * .4);
      let current = els[0].id;
      for (const { id, top } of positions) if (top <= marker) current = id;
      if (max > 0 && y >= max - 2) current = els[els.length - 1].id;
      if (current !== previous) {
        previous = current;
        setActive(current);
      }
    };
    const schedule = () => {
      if (mounted && !frame) frame = requestAnimationFrame(update);
    };
    const measure = () => {
      if (!mounted) return;
      const y = window.scrollY;
      viewport = window.innerHeight;
      max = Math.max(0, document.documentElement.scrollHeight - viewport);
      positions = els.map(el => ({ id: el.id, top: el.getBoundingClientRect().top + y }));
      schedule();
    };
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    for (const el of els) observer?.observe(el);
    observer?.observe(document.body);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("hashchange", measure);
    document.fonts?.ready.then(measure);
    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("hashchange", measure);
    };
  }, [ids]);
  return active;
}
