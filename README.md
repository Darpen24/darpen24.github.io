# Darpen Bhandari — Portfolio

Professional portfolio for Darpen Bhandari — Data Engineer | Analytics & Applied AI — building reliable data pipelines, analytics systems and practical AI applications.

Live site: [darpenbhandari.com](https://darpenbhandari.com/)

## Stack

- Semantic HTML
- Modern CSS (responsive layout, animations, reduced-motion support)
- Vanilla JavaScript (translations, navigation, interactions and contact fallback)
- GitHub Pages custom domain (CNAME)

## Project structure

~~~
index.html          Main portfolio
projects.html       Project index with client-side filters
assets/style.css    Shared visual system and responsive styles
assets/projects.css Projects-page-only styles
assets/main.js      EN/DE, animation and interaction logic
assets/evidence-copy.js Additional EN/DE project, evidence and accessibility copy
assets/enhancements.js Native disclosure animation, filters, welcome strip and subject shortcuts
assets/enhancements.css Additions using the original visual tokens
docs/               Enhancement plan, evidence review and validation record
tests/browser.cjs   Optional Playwright browser regression checks
~~~

## Local development

No build step or package installation is required. Serve the repository with any static HTTP server, for example:

~~~powershell
python -m http.server 8080
~~~

Then open [http://localhost:8080](http://localhost:8080). Using a local server is recommended so browser behaviour, local storage and links match production.

## Design and features

- Data-systems console design focused on Data Engineering and Analytics Engineering
- Lightweight SVG/CSS animated data-flow visualization
- Responsive mobile navigation, project grid and contact form
- EN/DE language switching persisted with localStorage
- Scroll reveals, one-time metric counters, experience timeline progress and restrained pointer effects
- Safe mailto contact fallback plus copy-email interaction
- SEO metadata, Open Graph tags and Person JSON-LD

## Accessibility and performance

The portfolio uses semantic sections, a skip link, keyboard-focusable controls, visible focus states, responsive images and meaningful image alternatives. Non-essential movement is disabled under prefers-reduced-motion. It deliberately has no framework, animation dependency, video background or WebGL dependency.

## Deployment

The repository is configured for GitHub Pages with the custom domain stored in CNAME. Publish by merging approved changes to the branch configured as the GitHub Pages source (currently main in the existing repository configuration).

## Evidence enhancements (October 2026)

The original palette, fonts, sections, hero pipeline, timeline, four skill cards and all their technology chips remain. Two matching cards cover Applied AI and Data Science. Every card has a native `details` disclosure separating professional experience from independent projects and planned work; JavaScript adds a 200ms transition. Links and disclosures work without JavaScript. The homepage has the five selected projects; the complete index has eleven and preserves the original Service Operations case study with corrected development scope.

Both pages offer All, Data Engineering, Analytics & BI, Applied AI and Data Science filters with pressed states and a live result count. Added content and accessible labels have EN/DE equivalents. Language persistence tolerates blocked storage. The welcome strip is nonblocking, lasts 850ms, has Skip, runs once per browser session and is omitted with reduced motion or unavailable session storage. The original SVG also pauses under reduced motion.

The existing contact form still opens an email draft. Recruitment and collaboration shortcuts fill the subject; copy-email, LinkedIn and GitHub actions remain. No CV download/upload, backend, new runtime dependency or framework was added.

See [enhancement plan](docs/ENHANCEMENT-PLAN.md), [evidence review](docs/EVIDENCE-REVIEW.md) and [validation](docs/VALIDATION.md). When updating project scope, edit the static HTML fallback and the corresponding `en`/`de` keys in `assets/evidence-copy.js` together. Professional history translations remain in `assets/main.js`.

## Optional browser checks

There are no dependencies to serve the website. For the development-only regression checks, install Playwright in an external tools directory or as an uncommitted local package, install its Chromium browser, and serve this repository on port 8080. Then run `node tests/browser.cjs`. `PLAYWRIGHT_MODULE` may point to an installed Playwright module; `PORTFOLIO_TEST_OUTPUT` selects a screenshot/report directory (default `test-results`). The checks cover keyboard disclosures, filters, language persistence, mobile navigation, overflow, contact draft navigation, clipboard, motion and storage fallbacks. They launch a headless browser and do not send messages.

GitHub Pages configuration was read through the API on 22 October 2026: legacy branch publishing from `main`, root `/`, custom domain `darpenbhandari.com`. No deployment configuration was changed. Review branch changes must be explicitly approved before merging or deployment.

## Portfolio refresh — December 2026

Featured MedSupply Monitor and Retail Revenue Intelligence using screenshots from their public repositories. Updated profile copy, project index and skills with English/German equivalents. Added FastAPI, PostgreSQL, DuckDB, SQLite, BM25, LangChain, star schema and semantic modelling with project references. Existing employment history remains unchanged.

Verified both pages in a browser, project filters, English/German switching, loaded screenshots and absence of browser console errors. Static checks covered local assets, unique IDs and disclosure targets. The optional Playwright regression suite was updated for the new project counts but was not run because Playwright is not installed. LinkedIn profile details could not be retrieved; this refresh uses the existing professional history and inspected public repositories. Private repositories were not added to the public site.

## Lake MRV project

Lake MRV is featured on the homepage and full project index with English/German descriptions, prototype scope and a private-source label. The source repository remains private. Skills now include ridge regression and bootstrap intervals.

## 3D AI twin page (December 2026)

`ai/` is a standalone 3D page at [darpenbhandari.com/ai/](https://darpenbhandari.com/ai/), linked from the homepage hero button (it replaces the old "Explore 3D world" link; `experience/` stays in the repo).

- Opening animation: about 16,600 points stream out of six pipeline stages (Source, Ingest, Transform, Model, Serve, AI) and form a point-cloud portrait built from the profile photo. It plays once per browser session, can be skipped and is left out under reduced motion or with `?nointro`.
- `twin.png` is the background-removed portrait and `depth.png` a hand-built depth map. Together they give the point cloud its 3D shape. The twin follows the cursor, blinks and floats; the photo's own smile is kept, with no mouth warping.
- An "Anime me" button switches to a stylised toon-shaded 3D character.
- A rule-based chat answers from the page content only. No API keys and no backend.
- Three.js 0.160 loads from cdn.jsdelivr.net; there is no build step.
- Optional: an `ai/avatar.glb` with ARKit blendshapes replaces both twins and is driven by the same moods.
