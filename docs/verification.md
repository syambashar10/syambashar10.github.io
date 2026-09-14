# Verification

Local revision checked on 14 September 2026. This is a tested working copy, not a deployment report.

## Automated checks

- Build succeeds using Node with no external packages.
- Static page matches its source, has 48 unique IDs, and passes internal-anchor and 55 local asset/module-reference checks, including CSS background URLs.
- Twelve tests pass: content IDs/fallbacks, skills-to-project mappings, static content, confirmed GPA, HTML escaping, game word set, scoring, clock boundaries, shuffle integrity, local-server behavior, the background SVG budget, and original poster attribution/dimensions.
- Local-server tests include HTML, JavaScript MIME type, image HEAD requests, missing resources, malformed URLs, forbidden hidden paths, and unsupported methods.
- Both downloadable résumés have identical SHA-256 hashes to the supplied PDFs.

## Browser checks

- Header refinement: photo treatment retained, full name aligned with navigation, and narrow-screen name wrapping checked.
- About refinement: shared-panel columns have matching top/bottom edges at 1024 and 1440 pixels; content stacks at 320, 390, and 768 pixels. The GPA displays 3.52 / 4.0.
- Layout widths: 320, 390, 768, 1024, and 1440 pixels, without horizontal page overflow.
- Desktop project story and workflow diagrams visually inspected.
- Mobile masthead, navigation, project expansion, and skills layout visually inspected.
- Mobile menu opens, follows a section link, and closes.
- Skills selection works by click and arrow keys; Home and End select the first and last route.
- Skills evidence links open the matching project before navigating to it.
- Native project summaries open/close with Enter.
- Signal Sorter: a useful pick adds one; Reset restarts the state; the full round ends at zero seconds and exposes Play again.
- Portrait and all used organization images load. FIFA uses the complete 867×1195 source inside a contained, proportionate image box; emblem and lettering are visible on mobile.
- Background revision: desktop contour drawing, repeating margin marks, section washes, project archive, and mobile hero/skills visually inspected. Decorative pseudo-elements have `pointer-events: none`; margin rails are hidden on narrow screens.
- Rechecked 320, 390, 768, 1024, and 1440-pixel viewports after the background change: no horizontal page overflow, About columns align/stack as intended, and GPA remains correct.
- The archived poster loads at its original 1973×2500 dimensions and preserves its ratio. No browser warning/error logs were reported during the revision's checks.
- Background SVGs total 3,041 bytes and contain no external images or animation. Print suppression and reduced-motion behavior were checked in CSS; device-level preference emulation was not performed.

## Remaining editorial decisions

- Website GPA is 3.52 / 4.0, confirmed directly by the owner. Original résumé PDFs are unchanged.
- Text initials remain for Sehtana, FIA WEC, and World Traveller until matching logos are supplied.
- The LinkedIn portrait is the original 200×200 image. A higher-resolution original would improve sharpness; it has not been artificially recreated.
- This document records pre-publication verification. Deployment status is tracked separately by the repository's GitHub Pages build and deployment workflow.

Without-JavaScript support is covered by static rendering checks and code inspection; a full assistive-technology or cross-browser certification has not been performed.
