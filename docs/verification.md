# Verification

Completed 20 October 2026.

- `npm run lint`: passes.
- `npm run build`: passes; homepage prerendered as static HTML; TypeScript passes.
- Production HTML contains all three solution categories, all 18 offerings, contact details and footer. The intro dialog is closed in initial HTML, so JavaScript is not required to read the website.
- Actual in-app browser inspection: desktop (1440px, also 1309px at existing browser zoom), tablet (768px), mobile (390px, also 354px at existing zoom). No document horizontal overflow at inspected sizes.
- Inspected hero, solution imagery/service lists, partner logos, mobile products, contact, statistics and footer.
- All same-page anchors resolve; zero empty or `#` placeholder links; 18 offering list items present; no failed loaded images.
- Mobile menu opens, navigates to Products and closes; Escape handling is implemented. Native EnterpriseAI dialog opens, dismisses with Escape and restores trigger focus.
- Intro: muted autoplay observed, pause/resume and mute/unmute exercised, video uses object-fit contain on mobile, Skip stops playback immediately, Escape dismisses, completion reveals homepage, focus returns to main content. Refresh in the same tab has no video source attached and no replay. Fresh tabs show the intro.
- Missing-video recovery tested on production server by temporarily moving the public video file: homepage remained accessible, dialog closed, focus returned to main content. File restored immediately after testing.
- Poster fallback and Play intro action exercised during development. An effect-replay race exposed the fallback unnecessarily in development; fixed by ignoring stale play promises. Final real browser policy-based autoplay denial was not independently forced.
- Reduced-motion CSS disables smooth scrolling/transitions; intro completion checks the preference before fading. Source-reviewed; OS/browser reduced-motion emulation was not available through the supported browser API.
- Production browser error/warning log empty in the final check.
- External product URLs verified by HTTP; policy pages and company LinkedIn profile opened successfully. Email/phone hrefs validated; no messages sent or calls placed.

## Build environment note

The first sandboxed Turbopack build could not bind an internal port. A retry with local process permissions replayed the cached failure. Moving aside only the generated production Turbopack cache allowed the same build to pass. Subsequent builds passed. No build configuration workaround was added.

## Scope

Local implementation completed. No live domain deployment or external backend was added. Browser QA covered the available in-app browser; physical-device and cross-browser QA remain outside these checks.
