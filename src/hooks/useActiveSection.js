import { useEffect, useState } from "react";

// Use a consistent viewport marker, not only the changed observer entries.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    let frame = 0;
    let mounted = true;
    const update = () => {
      frame = 0;
      const marker = Math.max(100, window.innerHeight * 0.4);
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= marker) current = el.id;
      }
      // At the end of the document the final navigable section may never
      // reach the marker (short pages or tall viewports).
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY >= max - 2) current = els[els.length - 1].id;
      setActive(current);
    };
    const schedule = () => {
      if (mounted && !frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    document.fonts?.ready.then(schedule);
    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [ids]);

  return active;
}
