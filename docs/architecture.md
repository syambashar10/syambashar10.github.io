# Architecture

The site uses semantic HTML, CSS, and JavaScript. A small Node build separates content from markup without a framework or client-side rendering requirement.

`src/data → src/templates → scripts/build.mjs → index.html`

## Responsibilities

- **Data:** personal details, experience, project records, editorial stories, and skills routes. Content is plain text, not HTML.
- **Templates:** the page, shared experience/project components, skills workbench, and three code-native workflow diagrams. Text is HTML-escaped. These files take trusted repository content, not user input.
- **Styles:** shared tokens in `base.css`; geometry in `layout.css`; remaining sections in `sections.css`; dedicated project, workbench, game, background, and responsive files.
- **Browser scripts:** small, independent modules for navigation, the skills workbench, project deep links, and Signal Sorter. The game has pure scoring, shuffle, and clock functions for testing.
- **Development scripts:** deterministic HTML generation, structural checks, and a local-only static server. No Node process runs in production.

## Progressive enhancement

The generated page is committed for GitHub Pages. All text, links, and native project disclosures are present before JavaScript runs. Without JavaScript, the mobile navigation remains visible and all four skills routes are shown. JavaScript enables the compact menu, tabbed workbench, and game.

The menu supports Escape and moves focus out of a collapsed menu. Skills tabs support arrows, Home, and End. Project links from the workbench open their matching disclosure before navigation. There are no scroll-reveal effects that hide the portfolio while scripts load.

## Signal Sorter

Thirty seconds of active-tab time. Six words reshuffle every 1.8 seconds. Each can be picked once per shuffle. Data, Insight, and Signal earn one point; Noise, Bias, and Error subtract one, with a zero floor.

A deadline-based clock avoids relying on interval counts. Switching tabs pauses play. Persistent buttons preserve focus; mouse, touch, Enter/Space, and keys 1–6 work. Feedback includes text announcements and color. Reset and completion clear the timer.

## Deliberate limits

No analytics, contact-form backend, database, API keys, heavy animation library, simulated performance charts, or generated portrait. Email and telephone links use visitors' own applications. Google Fonts is optional; system fonts are fallbacks. The development server has no hot reload: rebuild and refresh explicitly.

The older root-level project assets remain for URL compatibility. New assets are separated into images, logos, and documents. Unused CSS from the previous project-card/skill-grid design has been removed.

## Background and project archive

`src/styles/background.css` owns the sketchbook treatment. Three local SVGs in `assets/backgrounds/` provide a small tiled paper texture, original contour drawing, and repeating margin marks. Their combined size is about 3 KB. Section-specific gradients and registration marks establish a reading rhythm. The artwork is decorative, uses non-interactive CSS pseudo-elements, and needs no browser JavaScript or animation loop. Margin traces disappear below 1320 pixels, detail is reduced on narrow screens, and decorations are removed in print. Existing reduced-motion rules also suppress the poster's hover transition.

The ICU case includes a lazy-loaded preview of the unmodified team poster with explicit dimensions to reserve its aspect ratio. Its caption identifies it as an archived version. The résumé's later evaluation figure remains in the project story. Structural checks validate CSS `url()` references as well as HTML assets and source imports; tests enforce the SVG size budget and archive attribution.
