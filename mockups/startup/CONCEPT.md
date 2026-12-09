# Startup design preview

The user selected the Beacons + Gauri direction for a complete, separately hosted
preview. This does not authorize replacing bhanusadhu.com or merging into main.

## Hosted preview

https://bhanu-startup-preview.vercel.app/

Deployment: `dpl_BhKUUnthgoi1nH4YcwNQiQe71a7S` on the separate
`bhanu-startup-preview` Vercel project. Standard browser request returns 200;
GPTBot returns 403. The published robots file includes the named bot block.
Unknown URLs return the designed 404 page with HTTP 404.
The concise update passes live browser checks at 1440 and 390px, including
personal tabs, picture links, repeated selections, search, and keyboard controls.
All 12 detail routes return 200. The original site's production deployment
remains `dpl_FUQDg6ECvVh7uckBdL6A4PHTu1x7`.

## Complete-site verification

- All 14 generated pages, 586 internal links, assets, search anchors, and unique
  IDs pass the static integrity check.
- All 12 detail pages pass browser checks at 1440, 390, and 320px, including the
  longest role and confidential-company names, screenshot galleries, and hashes.
- Homepage controls pass at 1440, 1024, 768, 390, and 320px: all project choices,
  all resume tabs, expanded disclosures, keyboard navigation, search, the mobile
  menu, map pins, persisted theme, and reduced motion. No horizontal overflow.
- Final visual review at 1440, 1024, 768, and 390px: no measurement failures.
  The first pass's small text, clipped shelves, and tablet alignment are fixed.
  All five films and bottles fit on phones in a deliberate 3+2 arrangement.
- The remaining inspector advisories are intentional: responsive display type
  creates a broader scale; existing screenshots are the authentic product proof;
  the simple wordmark and reading surfaces stay still. Product changes retain
  short crossfades; reduced motion makes them immediate.
- Cross-checked the live site's public bundle: no missing notable content beyond
  the shared source data. Its current project and role facts match.
- The original production build still passes. No production app source, assets,
  routes, or Vercel project settings were changed.
- Browser tests use Chromium with emulated widths; physical phones were not used.

## Current direction

The latest user preferences supersede the original exploration below:

- Beacons' visual style with Gauri's concise overview and click-through depth.
- Plain `bhanu` wordmark, direct headings, and short descriptions.
- All images stay upright. No decorative arrows or hover underlines.
- Projects and all seven experience entries open their own detail pages.
- Education and leadership share the resume selector; longer notes start closed.
- Skills and personal notes start closed. Four personal tabs reveal one category
  at a time; bottles, posters, and map pins open the matching note.
- Search and deep links reveal the correct category and disclosure, including
  when someone closes a note and selects the same picture again.

The initial homepage is now approximately 370 visible words. Current checks pass
at 1440, 768, 390, and 320px, including keyboard controls, straight screenshots,
no overflow, closed initial disclosures, and links into hidden personal panels.
The visual inspector's still-page flag is intentional: the user withdrew the
animated-logo idea, and decorative entrance motion adds no useful behavior here.

## Complete-site build

- `npm run build:startup` generates 14 static pages in `output/startup-site/`:
  home, five projects, seven experience entries, and a real 404 page.
- `npm run verify:startup` checks internal links, assets, search targets, anchors,
  duplicate IDs, headings, unfinished content, and crawler rules.
- `npm run preview:startup` serves this build at http://127.0.0.1:4320/.
- The build also emits `.vercel/output/` with explicit static routes. Publish
  with `vercel deploy --prebuilt --prod --cwd output/startup-site` after verifying
  that its `.vercel/project.json` still names `bhanu-startup-preview`.
- Content comes from `src/data`, plus the existing Natural Earth dot map. All
  roles, leadership, education, 89 skills, two credentials, personal favorites,
  photos, screenshots, and contact links use the existing site's content.
- Native disclosures keep the longer content manageable. Project and experience
  details stay inside the new design; search, mobile navigation, screenshot
  galleries, theme persistence, and keyboard navigation connect the full site.
- The generated directory contains only static output and referenced public
  assets. There are no functions, databases, third-party fonts, analytics, or
  simulated contact submissions. Contact opens the visitor's email application.
- Preview pages and robots exclude search indexing. The separate Vercel project
  enables AI Crawlers = Deny; AI Assistants remains off.
- The original production app and original project link stay unchanged. Deploy
  only from `output/startup-site/` linked to `bhanu-startup-preview`.

The earlier exploration and research notes follow for design context.

---

## Original exploration

This is a standalone visual mockup, not an approved replacement for the website.
The production entry point, content, routes, and styles remain unchanged. Vercel
Git deployments are disabled for `codex/startup-concept` before its first push.
The mockup is outside `public/` and the Vite entry graph, so the production build
does not include it. Do not merge or deploy this concept without a decision.

## Direction

On this page, Bhanu's games and fragrance tools become the product demonstration
for a startup whose product is his ability to research, decide, and build.

The user specifically wants Beacons' typography, theme, placement, and an original
animated b in place of its logo. Use that reference-led direction over the random
design draw (pinned-poster, seed 389054611), whose condensed type and poster hero
conflict with the clarified request. Preserve the useful single-frame showcase.
Rounded navigation, soft lavender, pink-purple accents, and restrained depth are
intentional reference choices, overriding the design skill's generic prohibitions.

## Research

- https://beacons.ai/ — inspected in the browser: a rounded floating navigation,
  bold left-aligned sans hero, right-hand product stage, rounded actions, a product
  switcher, large pale and dark section fields. Borrow the composition and rhythm.
- https://resend.com/ — researched page content: short proposition followed by
  concrete product proof. Keep copy concise and demonstrate the work.
- https://posthog.com/ — researched page content: organize around what visitors
  want to accomplish. Keep every example and proof claim honest.
- https://www.gaurimenon.com/ — the user's second reference, for personal content
  organization. Its Experience / Education / Leadership selector becomes a
  compact resume browser inside the dark section. Product and Software skill
  summaries sit beside the biography. All personal content remains Bhanu's own.
  Beacons remains the visual reference; no Gauri restyle is applied.
- https://vercel.com/docs/project-configuration/git-configuration — branch-specific
  `git.deploymentEnabled` keeps pushes from creating deployments.

## Argument and source material

- Hero: ideas become working products. Proof: real Cambio, Accord, and ScentLens
  screenshots from `public/`, selected with accessible buttons.
- Products: personal interests drive useful software. Proof: five projects in
  the existing order, drawn from `src/data/projects.ts`.
- Experience: product judgment plus implementation. Proof: CatchBack Cards
  (YC W26), Replit, and Ingenio Care, with roles and attribution preserved.
- About: Computer Science + Economics and a person behind the work. Proof:
  existing biography and the single real portrait.
- Contact: Summer 2027 internships in Product & Software, equally weighted.

No fabricated testimonials, investor affiliations, funding claims, or new metrics.
No live contact form, analytics, backend, or live statistics requests. The single
portrait, product screenshots, and resume are existing repository assets. Project
screens are screenshots, with separately labelled links to the actual products.

## Viewing

Run `node mockups/startup/serve.mjs`, then open http://127.0.0.1:4317/.
Run `node mockups/startup/export.mjs` to copy a self-contained folder to the
Desktop. Its `index.html` can be opened directly. Both are local-only previews.

The animated mark is an original lowercase b built from circular forms. Its
entrance assembles once; pointer hover gently separates the forms. Project
selection has a short crossfade; reduced motion removes travel. Keyboard
selection stays immediate.

All new copy and the whole visual direction remain proposals for review.


## Visual review

ROUND 2
Seen in one second: a bold personal proposition beside Bhanu's real products.
Idea (one sentence): Bhanu's own games and fragrance tools demonstrate the builder.
Live thing: switch the product in the hero or the five-project feature; browse
Experience / Education / Leadership; compare light and dark themes.
Layout words by section: hero=split-stage / credibility=names / work=feature-demo /
resume=split-list / about=story-and-product / contact=statement.
Scores: design 8.0 · usability 8.0 · creativity 7.0 · content 8.5 → overall 7.85.
Caps applied: the reference-specific gradients, rounded navigation, and soft depth
are explicit user preferences, rather than unsolicited decorations. This is an
exploratory reference adaptation, not a claim of a novel design language.
Top three problems from the first review and fixes:
1. desktop-fold.jpg: backing screenshot ran into the caption. Tightened the layer
   geometry and removed perspective magnification.
2. mobile-page-01.jpg: small labels and long close. Raised text to 13px at target
   widths and shortened the close and fragrance statement.
3. Source review: entrance fill overrode logo hover. Changed logo entrance fill to
   backwards so the pointer feedback remains available after entrance.

The final visual inspector reports zero failures at 1440, 1024, 768, and 390px.
Two warnings remain by choice: the reference uses a broader type scale; no honest
video is supplied, so the concept uses the real static product screenshots.
The small 320px header and headings receive an additional compact layout.

Local fonts: Manrope by Mikhail Sharanda and Mirko Velimirovic, distributed by
Google Fonts under the SIL Open Font License. The license is included in both
source and Desktop exports. No stock or generated imagery is used.

The existing production build passes. A Git comparison confirms no changes to
src/, public/, the production index, package files, or Vite configuration. The
GitHub deployments query returned no deployments for the concept commit.

Interaction validation also passes at 1440, 1024, 768, 390, and 320px: all five
project images load; exactly one resume panel is visible; arrow keys change tab
focus and selection; dark theme updates browser chrome; reduced motion leaves no
active animation; document and navigation remain within the viewport. The
original b mark responds to pointer hover after its entrance. The Desktop export
was opened through file:// in a test browser and its dynamic image and bundled
font both loaded. Physical phone testing remains outside this mockup review.
