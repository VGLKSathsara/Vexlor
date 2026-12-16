# Motion and scroll performance

Source inspection identified several avoidable rendering costs: a fixed 20px backdrop blur, nested blur on mobile navigation, large blurred gallery pseudo-elements and cards, animated navigation width/height, and whole-page React updates when the active section changes. These are plausible causes of lag, not a measured device profile.

Changes: lighter desktop header glass; opaque mobile/touch header and menu; static radial gradient gallery; no blur on project cards or contact card; shorter transform/opacity transitions, immediately visible mobile hero and content; cached section geometry refreshed on resize/layout changes; scroll state contained within Header; cached scroll progress extent. Native scrolling and keyboard navigation remain. No changes to pricing, links, screenshots, or approved logo.

Regression coverage: existing production/browser audit plus checks for mobile blur and hero animation, gallery blur, navigation transition properties, and bottom-of-page navigation. CI is responsible for runtime checks. No measured FPS or real-device Safari performance is claimed; third-party AdSense execution, network conditions and image decoding may still contribute. AdSense remains unchanged intentionally. Verify on the affected phone after deploying.
