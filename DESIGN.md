---
name: Lorenzo Arteaga · TheDanilore Portfolio
description: Dual-theme Obsidian Dark and Daylight engineering studio system built around live production software proof.
colors:
  obsidian-canvas: "#090D16"
  obsidian-alt: "#0D1320"
  obsidian-surface: "#101726"
  obsidian-surface-elevated: "#162033"
  obsidian-surface-hover: "#1B273E"
  snow-ink: "#F8FAFC"
  slate-ink-secondary: "#CBD5E1"
  mist-ink-muted: "#A8B7CC"
  electric-azure: "#38BDF8"
  cobalt-primary: "#2563EB"
  cobalt-hover: "#1E40AF"
  live-emerald: "#10B981"
  coral-danger: "#F87171"
  mint-success: "#34D399"
  slate-hairline: "#1E293B"
  slate-border-strong: "#334155"
  daylight-canvas: "#FFFFFF"
  daylight-alt: "#F6F8FC"
  daylight-surface-elevated: "#F1F5F9"
  daylight-surface-hover: "#E8EEF6"
  midnight-ink: "#0B1220"
  daylight-ink-muted: "#475569"
  daylight-cobalt: "#1D4ED8"
  daylight-emerald: "#065F46"
  daylight-danger: "#DC2626"
  daylight-hairline: "#E2E8F0"
typography:
  display:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw, 3.45rem)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Onest, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.03em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  full: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "24px"
  xl: "32px"
  section: "clamp(3.75rem, 6.5vw, 5.75rem)"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: "0.78rem 1.25rem"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-hover}"
  button-secondary:
    backgroundColor: "{colors.obsidian-surface-elevated}"
    textColor: "{colors.snow-ink}"
    rounded: "{rounded.sm}"
    padding: "0.78rem 1.25rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.slate-ink-secondary}"
    rounded: "{rounded.sm}"
    padding: "0.78rem 1.25rem"
  filter-chip:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.slate-ink-secondary}"
    rounded: "{rounded.full}"
    padding: "0.5rem 0.9rem"
  filter-chip-active:
    backgroundColor: "{colors.cobalt-primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    padding: "0.5rem 0.9rem"
  project-card:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.snow-ink}"
    rounded: "{rounded.md}"
    padding: "1.2rem"
  form-input:
    backgroundColor: "{colors.obsidian-canvas}"
    textColor: "{colors.snow-ink}"
    rounded: "{rounded.sm}"
    padding: "0.72rem 0.88rem"
---

# Design System: Lorenzo Arteaga · TheDanilore Portfolio

## Overview

**Creative North Star: "The Production Showcase"**

This design system powers a clean, dual-theme personal engineering studio built around verifiable shipped software rather than abstract claims or prose walls. It defaults to a deep Obsidian Dark workspace layered with subtle hairline borders and crisp cobalt/azure highlights, while offering a one-click Daylight White mode that preserves exact hierarchy and WCAG AA contrast.

Every section pairs direct personal authorship with structured technical evidence: an interactive live product stage leads the first viewport, followed by a numbered `01–12` project catalog, modular service and architecture matrices, and frictionless WhatsApp and email conversion panels. Confirmed visual rejections exclude any maritime or "DESPACHO" metaphor, the ivory/copper-orange (`#F4F3EE` / `#C84B24`) palette, kickers or eyebrows above headings, and dense text walls.

**Key Characteristics:**
- Dual-theme Obsidian Dark (`:root`) and Daylight White (`[data-theme="light"]`) driven by CSS custom properties
- Border-first surface hierarchy (`1px solid var(--border)`) alternating between primary and secondary band backgrounds
- Interactive Live Product Showcase (`hero-stage`) with zero-shift tab switching and live status indicators
- Three-font pairing uniting geometric display weight (`Schibsted Grotesk`), clean UI prose (`Onest`), and tabular technical metadata (`JetBrains Mono`)
- Scannable modular grids with `01–12` numbered indexing and inline SVG iconography

## Colors

The palette balances deep obsidian neutrals (default) and crisp daylight paper neutrals (`[data-theme="light"]`) against high-intent cobalt and electric azure interactive accents, reserving emerald strictly for live production indicators.

### Primary
- **Cobalt Primary** (`cobalt-primary`): Primary conversion fill for main CTAs, active filter pills, active intent chips, portrait switch toggles, and the `LD` brand mark in dark mode.
- **Electric Azure** (`electric-azure`): High-luminance text accent in dark mode for hero name emphasis, active stage tabs, monospace project codes, timeline dates, hover borders, and focus outlines.
- **Cobalt Hover** (`cobalt-hover`): Darkened hover fill applied to primary buttons on pointer interaction.
- **Daylight Cobalt** (`daylight-cobalt`): Unified primary fill and text accent in `[data-theme="light"]` to preserve crisp contrast on white surfaces, paired with soft translucent tints (`rgba(56, 189, 248, 0.14)` dark, `rgba(29, 78, 216, 0.09)` light) and translucent accent borders (`rgba(56, 189, 248, 0.36)` dark, `rgba(29, 78, 216, 0.32)` light) on featured service cards and credential links.

### Secondary
- **Live Emerald** (`live-emerald` / `daylight-emerald`): Used strictly for live availability dots (`.status-dot`, `.live-dot`) and the `En vivo` pill background (`rgba(16, 185, 129, 0.14)` dark, `rgba(6, 95, 70, 0.1)` light).
- **Semantic Feedback** (`mint-success` / `coral-danger` / `daylight-danger`): Reserved for contact form validation errors and Formspree submission success/error banners.

### Neutral
- **Obsidian Canvas & Alt Bands** (`obsidian-canvas` / `obsidian-alt`): Alternating page background bands in dark mode separated by `1px` hairlines (`slate-hairline`).
- **Obsidian Surfaces** (`obsidian-surface` / `obsidian-surface-elevated` / `obsidian-surface-hover`): Stepped tonal containers for cards, stages, tag chips, secondary buttons, and hover states, framed by `slate-hairline` and `slate-border-strong`.
- **Obsidian Inks** (`snow-ink` / `slate-ink-secondary` / `mist-ink-muted`): Three-step text hierarchy from primary headings down to muted captions and metadata.
- **Daylight Neutrals** (`daylight-canvas` / `daylight-alt` / `daylight-surface-elevated` / `daylight-surface-hover` / `midnight-ink` / `daylight-ink-muted` / `daylight-hairline`): Light-mode equivalents toggled via `[data-theme="light"]`, reusing `#334155` for secondary ink and `#CBD5E1` for strong borders.

### Named Rules
**The Dual-Surface Parity Rule.** Every surface, ink, border, and semantic token defined on `:root` has a direct `[data-theme="light"]` counterpart so theme switching preserves contrast and structural boundaries without layout or style drift.

**The Semantic Live-Only Emerald Rule.** Emerald (`live-emerald` / `daylight-emerald`) is reserved exclusively for real-time availability indicators, `En vivo` production chips, and form success states; interactive CTAs always use Cobalt or Electric Azure.

**The Technical Plate Dark Anchor Rule.** Architectural diagram plates (`.project-circuit`), vertical code-video plates (`.project-media-portrait`), and screenshot overlay badges (`.project-index`, `.project-badge`) remain anchored on dark `#0B1220` / `rgba(9, 13, 22, 0.9)` grounds across both themes so technical diagrams and screenshot overlays stay legible.

## Typography

**Display Font:** Schibsted Grotesk (with `-apple-system, BlinkMacSystemFont, sans-serif`)
**Body Font:** Onest (with `-apple-system, BlinkMacSystemFont, sans-serif`)
**Label/Mono Font:** JetBrains Mono (with `ui-monospace, SFMono-Regular, monospace`)

**Character:** Compact, authoritative geometric display headings (`-0.025em` to `-0.03em` tracking with `text-wrap: balance`) pair with neutral, readable `Onest` body copy and tabular `JetBrains Mono` technical codes.

### Hierarchy
- **Display** (`800`, `clamp(2.25rem, 4.2vw, 3.45rem)`, `1.06` line-height, `-0.03em` letter-spacing): Used exclusively for the hero greeting headline (`#hero-title`).
- **Headline** (`800`, `clamp(1.75rem, 3vw, 2.4rem)`, `1.12` line-height, `-0.025em` letter-spacing): Section titles (`<h2>`) and contact heading (`1.65rem–2.15rem`).
- **Title** (`700`–`800`, `1.05rem–1.7rem`, `1.2`–`1.3` line-height): Featured project title (`clamp(1.35rem, 2vw, 1.7rem)`, `800`), modal title (`1.35rem`, `800`), service card headings (`1.25rem`, `700`), column headings (`1.25rem`, `700`), stack headings (`1.15rem`, `700`), and grid card titles (`1.125rem`, `700`).
- **Body** (`400`, `1rem` / `16px` base, `1.6` line-height, `70ch` max-width on `<p>`): Lead narrative (`1.0625rem`), section intros (`1rem`), card summaries (`0.9rem`–`0.96rem`), and list items.
- **Label** (`500`–`600`, `0.74rem`–`0.8125rem`, `0.03em`–`0.04em` letter-spacing): Monospace `.mono` indices, stack tags, URL bars, status pills, credential labels (`uppercase`), and certification tags using `font-variant-numeric: tabular-nums`.

### Named Rules
**The Direct Heading Rule.** Headings lead sections and cards directly without decorative kickers or eyebrows above them; technical codes, dates, and category labels sit beneath the heading or inside media corner badges.

**The Tabular Mono Index Rule.** All project numbers (`01–12`), dates, URLs, and stack badges use `JetBrains Mono` with `font-variant-numeric: tabular-nums` so numbers and metadata align cleanly across tabs and cards.

## Layout

Content sits inside a centered `1300px` (`--container-max`) container with fluid horizontal padding (`clamp(1.25rem, 3.5vw, 2.5rem)`). A sticky `70px` header anchors navigation above alternating full-bleed `.section` (`--bg`) and `.section-alt` (`--bg-alt`) bands separated by `1px solid var(--border)` dividers, each carrying `clamp(3.75rem, 6.5vw, 5.75rem)` vertical padding and `76px` scroll margin.

- **Asymmetric & Modular Grids:** The hero splits `minmax(0, 1fr) minmax(0, 1.18fr)` (`clamp(2rem, 4vw, 3.5rem)` gap), the flagship project splits `minmax(0, 1.15fr) minmax(0, 1fr)`, the project catalog runs 3 equal columns (`1.35rem` gap), services and stack matrices run 2 equal columns (`1.35rem` gap), and trajectory/contact layouts run 2-column splits (`clamp(1.75rem, 3.5vw, 3rem)` gap).
- **Responsive Breakpoints:**
  - `1080px`: Collapses hero, featured project, trajectory, contact, and modal body grids to `1fr`, and drops the project catalog from 3 columns to 2 columns.
  - `780px`: Hides desktop navigation and switches to the slide-over mobile drawer, collapses all grids to 1 column, splits hero credentials and showcase tabs into 2-column grids, reduces `.section` padding to `2rem`, and adjusts media ratios to `16 / 9`.
  - `480px`: Compacts header actions (`30px` brand mark, `34px` icon buttons), stacks hero credentials into 1 column, tightens hero padding (`1.15rem` top / `1.5rem` bottom), and caps `.portrait-frame` at `210px`.

## Elevation & Depth

This system uses a **hybrid border-first and ambient shadow** model. Standard cards, stack layers, timeline items, certification rows, and form inputs sit flat on `--surface` or `--surface-2` with `1px solid var(--border)` or `var(--border-strong)` borders. Ambient shadows appear strictly to anchor hero/flagship focal containers, hover-lifted cards, and the lightbox modal.

### Shadow Vocabulary
- **Card & Stage Shadow** (`box-shadow: 0 14px 36px rgba(2, 6, 23, 0.42)` in dark mode / `0 12px 32px rgba(15, 23, 42, 0.07)` in light mode): Grounds the hero interactive stage (`.hero-stage`), the flagship project plate (`.project-featured`), and `.project-card:hover` alongside a subtle `translateY(-2px)` lift.
- **Modal Lightbox Shadow** (`box-shadow: 0 28px 64px rgba(2, 6, 23, 0.72)` in dark mode / `0 28px 64px rgba(15, 23, 42, 0.22)` in light mode): Elevates `.case-modal-dialog` above the `rgba(2, 6, 23, 0.78)` backdrop.
- **Active Underline Indicator** (`box-shadow: inset 0 -2px 0 var(--accent)`): Marks the current desktop navigation link and active hero stage tab without shifting layout.

### Named Rules
**The Border-First Hierarchy Rule.** Structural separation relies on `1px` hairline borders and stepped `--bg` / `--surface` / `--surface-2` fills at rest; `--shadow-card` and `translateY(-2px)` lift are reserved for flagship containers and card hover states.

## Shapes

The system uses a clean, moderately rounded rectangular geometry scaled across four `--radius-*` steps:
- **Small (`8px` / `--radius-sm`):** Buttons (`.btn`), icon toggles (`.theme-toggle`, `.icon-btn`, `.menu-toggle`), form inputs/textareas, intent buttons, channel rows, circuit nodes, and mobile drawer links. (`.brand-mark` uses `9px`, `.stack-pills li` uses `7px`, and inline tags/badges/cert links/thumbnails use `6px`, while inline `<code>` uses `4px`.)
- **Medium (`12px` / `--radius-md`):** Hero identity pill, project cards, service cards, stack layer cards, timeline items, certification rows, and modal gallery stage.
- **Large (`16px` / `--radius-lg`):** Hero interactive stage, featured project card, portrait frame, WhatsApp conversion box, contact form container, and case-study modal dialog.
- **Pill / Circle (`999px` / `--radius-full` and `50%`):** Filter buttons, `En vivo` chips, hero avatar, browser dots, status dots, and list markers.

Media frames enforce consistent `16 / 10` aspect ratios on desktop (`16 / 9` under `780px`) with `object-fit: cover` and `object-position: top center` on `.stage-figure`, `.project-featured-media`, and `.project-media`, `4 / 5` on `.portrait-frame img`, and `object-fit: contain` inside `.modal-stage`.

## Components

### Buttons
Tactile, single-line actions with `180ms cubic-bezier(0.16, 1, 0.3, 1)` transitions and `translateY(-1px)` hover lift.
- **Shape:** Small rounded corners (`8px`).
- **Primary:** Cobalt fill (`#2563EB` dark / `#1D4ED8` light), white `#FFFFFF` label (`600` weight, `0.9375rem`), `0.78rem 1.25rem` padding (`0.54rem 0.95rem` for `.btn-sm`).
- **Hover / Focus:** Primary shifts to `#1E40AF` with `translateY(-1px)`; all interactive elements display a `2px solid var(--accent)` outline with `2px` offset on `:focus-visible`.
- **Secondary / Ghost / Icon Toggle:** Secondary uses `--surface-2` fill with `--border-strong`; Ghost uses transparent fill with `--border`; Theme/Icon/Menu buttons use `38px × 38px` (`34px` below `480px`) squares on `--surface` with `1px solid var(--border)`.

### Chips
Compact pill and badge selectors for filtering, intent selection, stack tagging, and live status.
- **Filter Pills (`.filter-btn`):** `999px` pill radius, `0.5rem 0.9rem` padding, `--surface` background and `--border-strong` border, inverting to `--accent-strong` with `#FFFFFF` text on `.is-active`.
- **Intent Chips (`.intent-btn`):** `8px` radius, `0.48rem 0.8rem` padding, `--surface-2` background, inverting to `--accent-strong` on `.is-active`.
- **Tech & Horizon Tags (`.tech-tags li`, `.stack-pills li`):** `6px`–`7px` radius in `JetBrains Mono` (`0.75rem`–`0.78rem`), `--surface-2` fill, `--border` stroke; future learning pills (`.pill-horizon`) switch to a dashed border and transparent background.
- **Live Chip (`.live-chip`):** `999px` pill in `--live-soft` with `--live` text and `6px` dot.

### Cards / Containers
Structured content plates anchored by `1px` borders and clean vertical rhythm.
- **Corner Style:** `16px` (`--radius-lg`) on `.project-featured`, `.whatsapp-box`, and `.contact-form`; `12px` (`--radius-md`) on `.project-card`, `.service-card`, `.stack-layer`, `.timeline-item`, and `.cert-row`.
- **Background:** `--surface` by default; `--surface-2` with `--accent-border` on `.service-card-featured`.
- **Shadow Strategy:** Flat at rest except `.project-featured` (`--shadow-card`) and `.project-card:hover` (`--shadow-card` + `translateY(-2px)`).
- **Internal Padding:** `1.2rem` on project cards, `clamp(1.35rem, 2.5vw, 1.9rem)` on service cards, `1.5rem` on stack layers, `1.25rem` on timeline items, and `1rem 1.15rem` on certification rows.

### Inputs / Fields
Accessible dark/light native inputs paired with client-side validation messages.
- **Style:** `8px` radius, `0.72rem 0.88rem` padding, `--bg` canvas fill, `1px solid var(--border-strong)` stroke, `0.9375rem` text, `caret-color: var(--accent)`.
- **Focus:** `2px solid var(--accent)` focus-visible ring with `2px` offset.
- **Error / Status:** `.has-error` shifts border to `--danger`, paired with `.field-error` (`0.78rem`) and `.form-status` banners (`.is-success` / `.is-error`).

### Navigation
Single-row sticky header and full-height slide-over mobile drawer.
- **Desktop Header:** `70px` sticky bar with `--header-bg` (`rgba(9, 13, 22, 0.94)` dark / `rgba(255, 255, 255, 0.96)` light), `LD` brand mark (`34px`, `9px` radius), 5 text links (`0.9375rem`, `500` weight, `.is-current` inset underline), theme toggle, CV download button, and primary `Cotizar` CTA.
- **Mobile Drawer (`.mobile-drawer`):** Below `780px`, `min(340px, 88vw)` panel on `--surface` over `rgba(2, 6, 23, 0.65)` backdrop with Escape key closing and focus restoration.

### Interactive Live Product Showcase
The hero's signature right-hand preview frame (`.hero-stage`, `16px` radius, `--border-strong`, `--shadow-card`).
- **Controls:** 4-column `.stage-tabs` switcher (`01 DANILORE ONE`, `02 BarberTrack`, `03 Invitaciones`, `04 Danilore Store`) with inset bottom accent underline on `.is-active`, browser bar with 3 dots, monospace URL, and `En vivo` chip.
- **Stage & Footer:** `16 / 10` screenshot figure (`object-fit: cover; object-position: top center`) above a caption footer (`min-height: 2.625rem` description lock to prevent layout jump) and dual action buttons (`Abrir demo` + `Ver ficha`).

### Case Study Lightbox Modal
Full-detail inspection dialog (`.case-modal-dialog`, `1040px` max-width, `90vh` max-height, `16px` radius, `--shadow-modal`).
- **Behavior:** Sticky header with close icon button, 2-column body (`1.25fr / 1fr`) pairing an `object-fit: contain` stage + `78px × 52px` thumbnail selector with project summary, architecture highlights, tech tags, external links, and pre-filled WhatsApp quote CTA; supports `Escape` and returns focus to the triggering element.

## Do's and Don'ts

### Do:
- **Do** preserve both `:root` (Obsidian Dark) and `[data-theme="light"]` (Daylight White) CSS custom properties across every surface, ink, and border token.
- **Do** keep `Schibsted Grotesk` for headings, `Onest` for UI/body copy (capped at `70ch`), and `JetBrains Mono` with `tabular-nums` for numbered `01–12` indices, dates, URLs, and stack specs.
- **Do** use inline `<svg class="icon">` glyphs for UI controls and keep `:focus-visible` (`2px solid var(--accent)`, `2px` offset) plus `@media (prefers-reduced-motion: reduce)` intact.
- **Do** anchor structural depth with `1px` hairline borders (`--border` / `--border-strong`), reserving `--shadow-card` and `translateY(-2px)` for flagship stages and card hover states.

### Don't:
- **Don't** add kickers or eyebrows above headings; lead directly with the heading and place technical codes or proof badges below or inside media corner plates.
- **Don't** reintroduce maritime/"DESPACHO" metaphors, ivory/copper-orange (`#F4F3EE` / `#C84B24`) colors, or dense prose walls.
- **Don't** use emerald (`--live`) on primary conversion buttons; keep emerald strictly for live status indicators and form success feedback.
- **Don't** add unverified metrics, external icon font packages, or unstyled layout shifts when switching showcase tabs.
