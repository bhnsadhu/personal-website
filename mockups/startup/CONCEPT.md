# Separate portfolio preview

The user explicitly chose: “make like gauri menon mostly but some changes inspired
by current bhanusadhu.com and beacons.” This supersedes the earlier Beacons-led
startup landing page. Only the separate preview may be deployed. Do not replace
bhanusadhu.com, merge into main, or deploy the original Vercel project.

## Direction contract

THESIS: A concise personal overview with obvious routes into each body of work.
Gauri’s short homepage sets the composition and density.

OWN-WORLD: Light neutral canvas, restrained white panels, local Manrope type,
black actions, and small muted color chips. Dark mode follows the same structure.
Beacons contributes rounded controls and small lavender accents; Bhanu supplies
his real portrait, products, experience, skills, favorites, and map.

STORY: Meet Bhanu, inspect three projects, skim Product & Software skills and the
résumé, then open Work, Projects, or About for the full content.

FIRST VIEWPORT: A compact 42px greeting and portrait, degree and university,
Summer 2027 availability, résumé/contact links, followed by three upright project
screenshots. No product-stack hero, giant section fields, or animated logo.

FORM: `seed: none (pinned)` — “make like gauri menon mostly”. Portrait introduction,
project thumbnails, three-column Skills / Resume / Where snapshot, one deeper
About action. Tabs update immediately; project hover only subtly scales the image.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish
review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Routes and content

- `/`: concise intro, three projects, skills, résumé tabs, map and personal links.
- `/work/`: all seven experiences and six leadership entries.
- `/projects/`: all five projects with real screenshots.
- `/about/`: biography, education/coursework, 89 skills, two credentials, all four
  personal categories and 20 favorites, contact details.
- Twelve existing project/experience detail routes remain in the same new design.
- Search results and map/picture links open the right page, tab, and disclosure.
- The user requires straight images, concise copy, no hover underlines, no
  decorative arrows, and no animated logo. Keyboard focus remains visible.

All factual content comes from `src/data`. All image assets already exist under
`public/`; the original portrait is used once, on the homepage. Project screenshots
are existing captures of Bhanu’s products. Film poster and fragrance source
records stay with the original public assets. Local Manrope files retain OFL.txt.
No generated imagery, stock people, invented claims, backend, or analytics.

## Build and deployment

- `npm run build:startup` generates 17 static pages and the prebuilt Vercel output.
- `npm run verify:startup` checks pages, links, assets, anchors, search, and robots.
- `npm run preview:startup` serves http://127.0.0.1:4320/.
- Deploy only with `vercel deploy --prebuilt --prod --cwd output/startup-site`
  after checking `.vercel/project.json` names `bhanu-startup-preview`.
- Public preview: https://bhanu-startup-preview.vercel.app/
- Current deployment: `dpl_6ezPm3aZ3vTiNcbz6FHzvoic4qH8`.
- Original production remains `dpl_FUQDg6ECvVh7uckBdL6A4PHTu1x7`.
- All pages are noindex; named bulk crawlers are blocked in robots and the
  separate project’s Vercel AI Crawlers setting is Deny. No dynamic requests.
- The explicit Build Output API routes preserve real HTTP 404s.
- The branch `codex/startup-concept` keeps automatic deployments disabled.
- The previous standalone exploration on port 4317 is historical, not this build.

## Review

The new homepage matches Gauri’s three-band composition and approximately two
screens of desktop content. Independent review confirmed the intended direction;
the faint map dots were strengthened. Full content remains behind direct links.
Directory pages passed 24 browser combinations: three pages, four widths, two
themes. Homepage interactions pass at 1440, 1024, 768, 390, and 320px; all twelve
detail routes pass at 1440 and 390px. The final independent visual verdict is ship.
The static verifier checks 17 pages and 485 links. Hosted browser checks pass at
1440 and 390px, including search navigation, repeated selections, persisted theme,
and deep links. All fifteen content routes return 200, unknown/private paths 404,
and GPTBot 403. No-JavaScript navigation and resume tabs remain accessible at
320px without overflow. Testing uses Chromium viewport emulation.

The general marketing-site inspector flags the deliberately small heading,
compact typography, panels, and subtle row separators. Those are explicit
reference choices. Its “eyebrow” match is a project caption in a preceding section,
not a label above a heading. No fabricated video is added to satisfy its heuristic.
