

## Follow-up — 2026-12-20 prevent browser-forced dark colors on web

- The Parent portal source uses the intended light palette, but the exported HTML did not declare a color scheme. A browser forced-dark mode or extension could therefore recolor light neutral surfaces while leaving saturated cards and the white tab bar unchanged. Added an Expo Router custom HTML document with `color-scheme: light`, `supported-color-schemes: light`, and CSS `color-scheme: only light`; preserved Expo-generated head/body nodes.
- Validation: mobile TypeScript and Expo static export passed; verified all three light-only declarations in `dist/index.html`. Preview click-through confirmed the document scheme is `light only` and the sample banner computes to its intended `#EEF0FA` background with readable navy title and muted copy. A third-party extension that forcibly overrides page styles may still need to be disabled in the browser.
