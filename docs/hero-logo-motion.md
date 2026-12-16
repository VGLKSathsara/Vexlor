# Hero logo 3D rotation

The approved SVG and exported assets remain unchanged. A finite CSS perspective rotation swivels the original icon from the front to -32 degrees, across to +32 degrees and then back to front, with a small X-axis tilt. It uses eased transform keyframes, not a full 360-degree spin (which would expose a mirrored/edge-on logo). Desktop duration is 1800 ms; mobile duration is 1400 ms with no highlight sweep. The desktop highlight is optional for accessibility.

The shared SVG is preloaded. Playback starts only after the image loads and decodes, the icon is at least 25% visible, and the tab is visible. It runs once per page load, stops when leaving view or hiding the tab, and remains static for reduced-motion preferences. The mark is visible even before JS loads, and no perpetual frame loop or animation library is used.

The production browser audit now samples the actual 3D transform during playback, asserts both rotation directions, intercepts and delays the actual SVG request on mobile, checks that playback waits for the image, verifies one run and a settled final state, and checks that resizing or changing the theme cannot replay it. This is CI coverage, not a measured guarantee of real-device frame rate or Safari performance.
