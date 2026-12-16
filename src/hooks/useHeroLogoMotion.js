import { useEffect } from "react";

// Start once the decoded image is visible; never replay on scroll or theme changes.
export default function useHeroLogoMotion(markRef, imageRef) {
  useEffect(() => {
    const mark = markRef.current;
    const image = imageRef.current;
    if (!mark || !image) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let decoded = false;
    let visible = false;
    let frame = 0;
    let observer;
    let started = false;
    const finish = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      started = true;
      mark.dataset.logoMotion = "finished";
      observer?.disconnect();
    };
    const maybeStart = () => {
      if (disposed || started || frame || !decoded || !visible || document.hidden) return;
      if (media.matches) { finish(); return; }
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (disposed || started || !decoded || !visible || document.hidden) return;
        if (media.matches) { finish(); return; }
        started = true;
        mark.dataset.logoMotion = "playing";
      });
    };
    const ready = async () => {
      if (!image.complete || !image.naturalWidth) return;
      try { if (image.decode) await image.decode(); } catch { /* Loaded image can still be displayed. */ }
      if (disposed) return;
      decoded = true;
      maybeStart();
    };
    const onVisibility = () => {
      if (document.hidden && started) finish();
      else maybeStart();
    };
    const onPreference = () => {
      if (media.matches) finish();
      else maybeStart();
    };
    const onEnd = event => {
      if (event.target === mark && event.animationName === "ribbon-swivel") finish();
    };
    const onError = () => finish();
    if (mark.dataset.logoMotion === "finished") return;
    mark.addEventListener("animationend", onEnd);
    mark.addEventListener("animationcancel", onEnd);
    image.addEventListener("load", ready);
    image.addEventListener("error", onError);
    document.addEventListener("visibilitychange", onVisibility);
    media.addEventListener("change", onPreference);
    if (media.matches) finish();
    else if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .25;
        if (!visible && started) finish();
        else maybeStart();
      }, { threshold: [.25] });
      observer.observe(mark);
    } else {
      // On an older browser without a visibility observer keep the static logo.
      finish();
    }
    if (image.complete) {
      if (image.naturalWidth) ready();
      else finish();
    }
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      mark.removeEventListener("animationend", onEnd);
      mark.removeEventListener("animationcancel", onEnd);
      image.removeEventListener("load", ready);
      image.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", onVisibility);
      media.removeEventListener("change", onPreference);
      if (mark.dataset.logoMotion === "playing") mark.dataset.logoMotion = "finished";
    };
  }, [markRef, imageRef]);
}
