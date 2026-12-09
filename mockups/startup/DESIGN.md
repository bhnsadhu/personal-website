---
name: "Bhanu Sadhu — separate portfolio preview"
description: "A concise personal overview with direct routes into the full work."
colors:
  bg: "#f5f5f3"
  surface: "#fff"
  ink: "#171719"
  muted: "#62636b"
  line: "#e3e3e3"
  accent: "#684395"
  soft: "#eeebf6"
  dark-bg: "#18181a"
  dark-surface: "#222225"
  dark-ink: "#f4f3f1"
  dark-muted: "#b7b7c0"
  dark-line: "#39393f"
  dark-accent: "#c4a9f2"
  dark-soft: "#343042"
  map-land: "#bfc0c7"
  dark-map-land: "#52525c"
  chip-lilac-bg: "#e6dcf1"
  chip-lilac-ink: "#443457"
  chip-teal-bg: "#dcebea"
  chip-teal-ink: "#285656"
  chip-sand-bg: "#f0e6cc"
  chip-sand-ink: "#625025"
  chip-mauve-bg: "#e7deed"
  chip-mauve-ink: "#5c3b69"
  chip-rose-bg: "#e7d9df"
  chip-rose-ink: "#6e3548"
  chip-blue-bg: "#e0e7f3"
  chip-blue-ink: "#3f4d74"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "42px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.04em"
  display-mobile:
    fontFamily: "Manrope, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.035em"
  project-title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "16px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  directory-title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
  detail-body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.55
rounded:
  row: "8px"
  input: "10px"
  media: "12px"
  panel: "16px"
  shell: "22px"
  pill: "999px"
spacing:
  chip-gap: "7px"
  tight: "8px"
  compact: "12px"
  control: "16px"
  tablet-gap: "18px"
  panel-gap: "22px"
  row: "24px"
  gutter: "32px"
  section: "48px"
  hero-top: "72px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  overview-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "23px"
  search-input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "13px 16px"
    width: "100%"
  skill-chip:
    backgroundColor: "{colors.chip-lilac-bg}"
    textColor: "{colors.chip-lilac-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "7px 12px"
  resume-tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    rounded: "{rounded.pill}"
    padding: "7px 10px"
---

# Design System: Bhanu Sadhu — Separate Portfolio Preview

## Overview

**Creative North Star: "A concise personal overview"**

Gauri Menon’s compact personal composition is the primary reference: a portrait introduction, three project previews, and a Skills / Resume / Where snapshot. The neutral canvas and restrained panels keep the work readable; rounded actions and muted lavender carry the smaller Beacons influence.

This system belongs only to the separate preview in mockups/startup. It does not redefine the original website. Its structure and copy remain governed by CONCEPT.md; portfolio.css, directory-pages.css, and detail-pages.css are the implementation sources.

**Key Characteristics:**

- A short homepage with direct routes to the full content.
- One portrait, actual product screenshots, and existing personal favorites.
- Neutral light and dark themes with small colored skill chips.
- Upright media, compact type, visible focus, and immediate tab changes.

## Colors

The palette is neutral first. `ink` drives text and primary actions; `accent` marks links, focus, and map pins. `bg`, `surface`, `muted`, and `line` separate the canvas, panels, secondary copy, and quiet row dividers. Dark mode substitutes the corresponding `dark-*` values without changing the hierarchy. Navigation uses `surface`; the implementation’s lavender alias equals `soft`.

Six pastel chip pairs distinguish selected skills. These pairs retain their own dark text in both themes. Land dots use the dedicated map colors; they should remain visible behind the smaller accent pins.

**The Small Accent Rule.** Keep accent color on controls, links, chips, and map details rather than broad promotional fields.

## Typography

Local Manrope serves every role. The declared font files supply regular (400), semibold (600), and extrabold (800); component rules also request intermediate weights. The frontmatter records the actual role declarations.

The desktop greeting is compact, with the mobile greeting reduced at 600px and again at 360px. Overview section headings use the headline role; project captions and résumé metadata stay secondary. Directory pages use smaller headings and mostly 15px reading copy. Detail titles are 44px for projects and 38px for experience; their reading text is 15px with a generous 1.85 line height. Metadata varies from 12–14px by component and viewport; the small map tooltip reaches 11px on phones. Avoid treating every label as a display heading.

## Layout

The shared content container is capped at 1160px with 32px side gutters. Header/footer shells cap at 1240px. The centered homepage hero caps at 880px, with a flexible text column, a 228px portrait column, and a 72px gap. Projects form three equal columns. The About snapshot uses `1fr 1.16fr 1fr` with equal panel heights; the middle column accommodates résumé titles.

At 1100px the hero and panel gaps tighten. At 900px navigation switches to its mobile disclosure. At 800px the About snapshot becomes two columns with the map across the next row. At 600px previews and panels stack; the small portrait stays beside the greeting while study, availability, and actions span the width. The 360px rules protect narrow controls and labels.

Directories cap at 1000px and use ruled rows, compact disclosures, and an image/text split for projects. Their 850px and 600px adjustments reduce gaps and stack content. Detail pages use a 180px sticky contents column beside reading text; it narrows at 800px and becomes an ordinary wrapped contents list at 600px. Personal galleries show five items on desktop and a centered three-plus-two arrangement on phones.

## Elevation & Depth

Panels are flat at rest: surface color, a fine border, and generous internal spacing provide separation. Header and footer use the same quiet construction. Depth is reserved for native dialogs, which use the modal shadow and dark backdrop recorded in the sidecar. There is no ambient page glow or floating screenshot stack.

## Shapes

Pill actions and skill chips sit within gently rounded panels. Smaller radii frame detail screenshots, search fields, and directory controls. The header rounds only its lower corners; the footer mirrors this at the top. Portraits and screenshots remain upright. Thin row dividers are part of the directory and résumé vocabulary.

## Components

- **Actions and links:** high-contrast primary pills, outlined secondary pills, and plain text links. Hover changes color without underlines; the primary action takes the accent. Focus uses a two-pixel accent outline with a five-pixel offset.
- **Project previews:** an upright screenshot, title, and short noun caption, all within one link to the project. Image hover scales only to 1.025 over 220ms; it does not tilt or move the panel.
- **Skills:** twelve selected homepage chips, balanced across Product and Software, link into the complete skill groups on About.
- **Resume:** three accessible tabs share a compact panel. Roles link directly to their full destination. Selection and keyboard changes are immediate. The inactive panels remain hidden until selected.
- **Directories:** experience and project rows open their detail pages. Leadership, coursework, skills, and favorite notes use native disclosures, closed initially. Personal category tabs show one category at a time; image and map links reveal the appropriate note.
- **Search and screenshots:** native dialogs, named close controls, keyboard support, and focus restoration. Search uses a bordered field rather than an inset decorative panel.
- **Map:** the existing Natural Earth dot grid and the five sourced places. Pins reveal labels on hover/focus and link to the corresponding About note.
- **Motion:** only small feedback and image/disclosure transitions. Reduced motion disables transitions and smooth scrolling. No automated logo animation or tab motion.

### Existing media

All 29 shipping raster files are unchanged assets already in the repository. Their exact source/deployed mappings are recorded in the sidecar.

| Media | Existing sources | Use |
| --- | --- | --- |
| Portrait | `public/bhanu.jpg` | Homepage only; cropped by CSS. |
| Product screenshots | `public/{cambio,accord,scentlens,dishwise,replay,replit}/*.jpg` | Three homepage previews, directories, and detail galleries. |
| Film posters | `public/posters/{vip,mersal,leo,vishwanath-and-sons,ghajini}.jpg` | Personal films, sourced through the existing project assets. |
| Fragrance bottles | `public/fragrances/{stronger-with-you,coffee-whiskey}.webp`; `{santal-33,cypress-grapevine,ombre-leather}.png` | Personal shelf; existing crop frames and relative bottle heights. Source records remain in `public/fragrances/sources.json`. |
| Type | `mockups/startup/assets/manrope-{regular,semibold,extrabold}.ttf` | Local Manrope, upstream `https://github.com/googlefonts/manrope`. |
| Font license | `mockups/startup/assets/OFL.txt` | SIL Open Font License 1.1; copied into the build with the fonts. |

Visual review artifacts live in `output/gauri-final-check/`. They are verification output, not reusable design assets.

## Do's and Don'ts

### Do

- Do keep Product & Software equally visible.
- Do use the real portrait once and preserve the existing product, poster, and bottle assets.
- Do send detailed reading to Work, Projects, About, or the matching detail page.
- Do preserve keyboard navigation, visible focus, reduced motion, and deep links into tabs and disclosures.

### Don't

- Do not turn the overview into tall marketing sections or a product-stack hero.
- Do not add decorative arrows, hover underlines, rotated images, or an animated logo.
- Do not invent metrics, affiliations, testimonials, or replacement imagery.
- Do not apply this preview’s tokens to the original site.
