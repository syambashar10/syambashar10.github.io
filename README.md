# Mohd Soad Bin Bashar — Portfolio

My data science, applied AI, research, and operations portfolio. The original light visual direction and Signal Sorter are preserved, with a personal masthead, project case studies, an interactive skills workbench, and updated résumés.

Live address: [syambashar10.github.io](https://syambashar10.github.io/). Local edits are not live until they are published.

## Run locally

Use Node.js 20 or newer. There are **no third-party packages to install**.

~~~sh
npm run dev
~~~

Open **http://127.0.0.1:4173/**. Stop with Ctrl+C. To use another port in PowerShell:

~~~powershell
$env:PORT = '4174'
npm run dev
~~~

The dev command builds the HTML once and starts a local-only static server. Refresh after changing CSS or browser scripts. After changing data or templates, run the build command in another terminal, then refresh. No account, API key, database, or environment file is required.

## Source layout

~~~text
portfolio/
├── index.html                 # Generated, committed static page
├── src/
│   ├── data/
│   │   ├── profile.js          # Name, contact, education, skills, résumés
│   │   ├── experience.js       # Roles, dates, company logos
│   │   ├── projects.js         # Technical records and resource links
│   │   ├── project-stories.js  # Project questions, approach, results
│   │   └── workbench.js        # Skills routes linked to project evidence
│   ├── templates/             # Page, components, workflow diagrams
│   ├── styles/                # Layout, sections, backgrounds, responsive rules
│   └── scripts/               # Navigation, skills interactions, Signal Sorter
├── assets/
│   ├── images/                # Portrait, also used as favicon
│   ├── logos/                 # Supplied organization logos
│   ├── documents/             # Both updated résumés
│   ├── backgrounds/           # Lightweight, original SVG drawings and texture
│   └── ...                    # Original project files keep their old URLs
├── scripts/                   # Build, local server, structural checks
├── tests/                     # Node's built-in test runner
├── docs/                      # Architecture, sources, and verification
├── package.json
├── package-lock.json
├── .editorconfig
├── robots.txt
└── sitemap.xml
~~~

## Update and verify

1. Edit the relevant file in **src/data/**. Layout lives separately in **src/templates/** and **src/styles/**.
2. Add new photos, logos, or documents in the corresponding asset folder.
3. Run the following before publishing:

~~~sh
npm run build
npm run check
npm test
~~~

Build generates actual HTML, not a client-side placeholder. Do not edit the generated root page directly.

Checks cover reproducible HTML, unique IDs, internal anchors, local assets/imports, project/skills mappings, escaping, game rules, and server responses. Also test visually: narrow screens, navigation, project disclosures, skills tabs, résumé links, and game controls.

## How the site works

- Projects are native expandable case studies; the first is open by default.
- The skills workbench connects four visitor goals to actual methods, tools, and project examples. Arrows, Home, and End work on its tabs.
- The photo-stamp header pairs the full name with aligned navigation and a compact mobile index.
- The background uses paper texture, contour drawings, and small margin marks. It is CSS/SVG only, with less detail on mobile and no animation loop.
- The ICU case includes the original team poster, labeled as an archived version; its figures are separate from the current résumé-based results.
- Signal Sorter supports click, touch, Enter/Space, and number keys 1–6. Switching tabs pauses its timer.
- Without browser JavaScript, navigation stays visible, projects still expand, and all skills routes are readable. Only the game requires JavaScript.
- The site makes no analytics calls. Google Fonts can fall back to system fonts.

## GitHub Pages

This is a plain static site. Build locally and commit the generated **index.html**, **src/**, and **assets/** together. GitHub Pages can serve the repository root. No Node server runs in production and no new hosting service is needed.

The included server is for local preview only. It binds to 127.0.0.1 and refuses hidden paths such as .git and .env.

## Documentation and ownership

- [Architecture](docs/architecture.md)
- [Content and asset sources](docs/content-sources.md)
- [Verification checklist](docs/verification.md)

Original project files are retained for existing direct links. Résumés include contact information; review them before publishing. Organization marks and project materials retain their respective ownership; there is no blanket license on those assets.
