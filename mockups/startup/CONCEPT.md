# Startup concept — exploration only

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
No live contact form, analytics, backend, or live statistics requests. Project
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
