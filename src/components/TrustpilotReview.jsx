import { useEffect, useRef } from "react";

const bootstrap = "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js";

export default function TrustpilotReview() {
  const widget = useRef(null);

  useEffect(() => {
    // Let React hydrate the link before Trustpilot replaces it with its iframe.
    function loadCollector() {
      if (document.querySelector(`script[src="${bootstrap}"]`)) return;
      const script = document.createElement("script");
      script.src = bootstrap;
      script.async = true;
      document.head.appendChild(script);
    }

    if (!("IntersectionObserver" in window)) {
      loadCollector();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadCollector();
    }, { rootMargin: "300px" });
    observer.observe(widget.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={widget}
      className="trustpilot-widget"
      data-locale="en-US"
      data-template-id="56278e9abfbbba0bdcd568bc"
      data-businessunit-id="6b16978c886ba2aea7478c57"
      data-style-height="52px"
      data-style-width="100%"
    >
      <a href="https://www.trustpilot.com/review/vexlorlk.vercel.app" target="_blank"
        rel="noopener noreferrer" aria-label="Review Vexlor on Trustpilot (opens in a new tab)">
        Review Vexlor on Trustpilot
      </a>
    </div>
  );
}
