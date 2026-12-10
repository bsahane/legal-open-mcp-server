---
name: The Legal MCP Act, 2026
description: A pocket Bare Act typeset for the web; cloth chapter covers, grey bible paper, and the reader's own marks as the only states.
colors:
  cloth-green: "#0f4d36"
  cloth-green-deep: "#0a3828"
  cloth-blue: "#1c2e6b"
  cloth-maroon: "#6b1d28"
  cloth-mustard: "#d6a019"
  paper: "#e4e5e1"
  sheet: "#f5f5f0"
  ink: "#17171b"
  ink-2: "#45454d"
  rule: "#b7b7ad"
  rule-2: "#d0d0c7"
  highlighter: "#f0e93a"
  red-ink: "#c41e27"
  on-cloth: "#f1f0e8"
  on-green-2: "#bcd4c7"
  on-blue-2: "#c9d1ef"
  on-maroon-2: "#ecccd0"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(3.1rem, 8.6vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "0.002em"
    fontVariation: "'wdth' 62"
  headline:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 6vw, 4.75rem)"
    fontWeight: 900
    lineHeight: 0.9
    fontVariation: "'wdth' 62"
  title:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.1
    fontVariation: "'wdth' 75"
  section-number:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1
    fontVariation: "'wdth' 75"
  body:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  extract:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 2
  diglot:
    fontFamily: "Tiro Devanagari Hindi, Noto Serif Devanagari, serif"
    fontSize: "clamp(1.25rem, 2.1vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1.3
  marginal-note:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 650
    lineHeight: 1.35
    fontVariation: "'wdth' 88"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.12em"
  code:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  none: "0"
  hair: "2px"
spacing:
  head: "52px"
  margin-column: "180px"
  gutter: "48px"
  page: "1240px"
  section: "30px"
components:
  button-cover:
    backgroundColor: "{colors.on-cloth}"
    textColor: "{colors.cloth-green-deep}"
    rounded: "{rounded.hair}"
    padding: "15px 22px"
  button-cover-hover:
    backgroundColor: "{colors.cloth-mustard}"
    textColor: "{colors.ink}"
  button-line:
    textColor: "{colors.on-cloth}"
    rounded: "{rounded.hair}"
    padding: "15px 22px"
  button-mini:
    textColor: "{colors.ink}"
    rounded: "{rounded.hair}"
    padding: "7px 10px"
  button-mini-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  field-underline:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 2px 7px"
  part-tab:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "9px 12px 8px"
  part-tab-active:
    backgroundColor: "{colors.cloth-mustard}"
    textColor: "{colors.ink}"
  extract-sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.extract}"
    padding: "40px 44px 44px"
---

# Design System: The Legal MCP Act, 2026

## Overview

**Creative North Star: "The Pocket Bare Act"**

The whole surface is a diglot, annotated pocket edition of an Indian statute. Each chapter opens on a drenched cloth cover (green, blue, maroon or mustard) with extra-condensed black caps and a Devanagari line set opposite; between covers sit thin cool-grey bible-paper interiors carrying numbered sections, sub-clauses in parentheses, and a wide marginal-note column that holds only side headings. Enumerations go to Schedules as ruled tables, examples are Illustrations lettered (a), (b), (c), limits are Provisos and Explanations. The page reads as a familiar object to an advocate before it reads as software.

State is never a badge or a pill. It is a reader's mark on the paper: a fluorescent highlighter stroke for VERIFIED, a single red-pen strike for NOT_FOUND, a pencil query ring for AMBIGUOUS and UNCHECKED. Depth is paper laid on paper: flat cloth and flat interior, with only loose slips (the judgment extract, the configurator form, the skills sheet, the contents list) lifted by soft ambient shadow.

Motion is the act of reading: a ruler descends the judgment extract and marks each citation in turn; chapter titles rise out of their cloth band as they arrive; the running head names the current chapter and takes on its cloth. Everything lands finished without JS or under reduced motion.

**Key Characteristics:**
- Cloth covers per chapter alternating with grey paper interiors; some chapters keep the cloth as a full field behind their sections.
- Extra-condensed (62% width) heavy caps for covers and chapter titles; a sturdy text serif for everything statutory.
- Section-number / marginal-note / body grid on interiors.
- Reader's marks as the only state language; one red ink.
- Near-square corners (2px or 0) everywhere.

## Colors

Four bookbinding cloths, a cool paper and sheet, near-black ink, and two marking inks that are reserved strictly for state.

### Primary
- **Bottle-Green Cloth** (cloth-green): the cover, the back cover, the Second Schedule band and Chapter I band; theme color. Its deeper shade (cloth-green-deep) is the running head over green and the text of the cover button.

### Secondary
- **Ink-Blue Cloth** (cloth-blue): chapter bands and full-field chapters (Citations; Harness pack).
- **Maroon Cloth** (cloth-maroon): chapter bands and full-field chapters (Commencement; Hosting). Also the single "Writes" marker in the First Schedule.

### Tertiary
- **Mustard Cloth** (cloth-mustard): chapter bands for Tools and the First Schedule, with ink text (secondary text on mustard is a dark bronze, #3b2c05). Hover fill of the cover button; active Part tab.

### Neutral
- **Bible Paper** (paper): page ground and resting running head.
- **Sheet** (sheet): lifted slips, code slips, tabs, blockquotes, the search field.
- **Statute Ink** (ink): all body type on paper; heavy rules under Part heads and form heads.
- **Faded Ink** (ink-2): marginal notes, clause numbers, table heads, secondary text.
- **Rules** (rule, rule-2): hairline section dividers and table rows; rule-2 for quieter blockquote frames.
- **Text on Cloth** (on-cloth) plus per-cloth secondary tints (on-green-2, on-blue-2, on-maroon-2): every cloth carries its own tinted secondary, never a generic grey or opacity.

### Named Rules
**The Reader's Marks Rule.** Highlighter (highlighter) means VERIFIED; red ink (red-ink) means NOT_FOUND; a pencil ring (graphite #58595f stroke) means AMBIGUOUS or UNCHECKED. These inks carry state and nothing else, except text selection and table-row hover, which borrow the highlighter at partial strength because that is what a reader does with one.

**The One Red Ink Rule.** There is exactly one red. It strikes, it marks invalid fields, it labels the "Not found" margin mark. It is never decoration, never a brand accent, never a button.

**The Own-Secondary Rule.** Secondary text on a cloth uses that cloth's tinted secondary (on-green-2, on-blue-2, on-maroon-2, bronze on mustard). Mixing them across cloths is wrong.

## Typography

**Display Font:** Archivo, variable width, used at 62% width (with Arial Narrow)
**Body Font:** Source Serif 4 (with Georgia)
**Diglot Font:** Tiro Devanagari Hindi (with Noto Serif Devanagari)
**Mono Font:** JetBrains Mono, for code, tool names and config only

**Character:** Squeezed heavy cover caps against a calm, optically sized book serif; the condensed face is the binding, the serif is the statute.

### Hierarchy
- **Display** (900, clamp 3.1–6rem, 0.86, 62% width, uppercase): the cover title and back-cover title only.
- **Headline** (900, clamp 2.4–4.75rem, 0.9, 62% width, uppercase): chapter titles on cloth bands; "CHAPTER I" sits above at 70% width in the cloth's secondary tint.
- **Title** (800, 1.375–1.75rem, 1.1, 72–78% width): Part heads, Schedule captions, Illustration titles, Form titles.
- **Section number** (800, 1.375rem, 75% width): the bold "3." that opens every section.
- **Body** (400, 1.0625rem, 1.65): section text, max 68ch beside the margin column.
- **Extract** (400, 1.125rem, line-height 2): the judgment extract, double-spaced so the ruler and highlighter have room.
- **Diglot** (Tiro, 400): the Hindi title line on covers and opposite every chapter title.
- **Marginal note** (650, 0.8125rem, 88% width, right-aligned): side headings only.
- **Label** (600–700, 0.6875–0.75rem, 0.12–0.14em, uppercase): table heads, Part numbers, NOTE / EXPLANATION run-ins, the cover top band.
- **Code** (JetBrains Mono 400–600, 0.8125rem): tool names, config, file paths.

### Named Rules
**The Mono Stays in the Code Rule.** JetBrains Mono appears only where the content is literally code, a tool name, or a state token such as VERIFIED. Never for headings or UI chrome.

**The Diglot Rule.** Every cover and chapter title carries its Hindi line in Tiro Devanagari, set opposite or beneath in the cloth's secondary tint, never translated by machine-styled caps.

## Layout

Interiors are a three-column statute grid: a right-aligned marginal-note column (180px; 140px under 1080px), a 48px gutter (32px under 1080px), and a text measure capped at 68ch, inside a 1240px page. Sections are separated by a full hairline rule with about 30px of space above and below. Chapter bands run full-bleed with titles aligned to the page edge. The judgment extract sits in the text column with its margin marks in a 260px column to its right, each mark level with its citation.

The sticky running head is 52px. Under 860px the marginal column disappears and its side heading moves into the section heading; the cover drops its Arrangement of Sections spine; the Hindi chapter line moves under the title. Under 640px the cover buttons go full width and the First Schedule table collapses to a number column plus stacked cells.

## Elevation & Depth

Flat cloth, flat paper. Depth exists only where a loose slip lies on the page, and its shadow is soft, ambient and two-layered. There are no hard offset shadows, no glows and no glass.

### Shadow Vocabulary
- **Extract slip** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.07), 0 12px 32px rgb(23 23 27 / 0.09)`): the judgment extract on paper.
- **Slip on cloth** (`box-shadow: 0 2px 4px rgb(0 0 0 / 0.18), 0 22px 48px rgb(0 0 0 / 0.28)`): the configurator form and skills sheet on a cloth field (18–40px variant for the skills sheet).
- **Dropdown** (`box-shadow: 0 2px 4px rgb(0 0 0 / 0.06), 0 16px 40px rgb(0 0 0 / 0.16)`): the Contents list.
- **Cover button** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.25), 0 6px 18px rgb(0 0 0 / 0.18)`): the primary action on cloth.

### Named Rules
**The Loose Slip Rule.** Only things a reader could pick up off the page cast a shadow. Sections, tables, cards of text and chapter bands are flat.

## Shapes

Book corners: square, or 2px at most on buttons, code and the focus ring; inputs and tabs are 0. Structure comes from rules, not boxes: hairlines between sections and rows, 2px ink rules under Part heads and form heads, a dashed rule before NOTE and EXPLANATION. The cover carries a blind-stamped double frame inset 14px, as on a cloth binding. Hand-drawn marks are the only curves: the pencil query ellipse, the angled red strike, the tick in margin marks.

## Components

### Buttons
- **Shape:** near-square (2px).
- **Cover (primary):** on-cloth sheet with deep-green text, 700 Archivo 0.9375rem, a short trailing rule that extends on hover. Hover fills mustard with ink text and lifts 1px.
- **Line (secondary):** transparent with a currentColor 55% border; hover takes the full border and a faint white wash.
- **Mini:** 0.75rem ink-outlined action (Copy, Download, Copy prompt); hover inverts to ink; done state turns green.
- **Focus:** 2px outline at 3px offset in the local ink (on-cloth over cloth).

### Inputs / Fields
- **Style:** form-ledger fields: transparent, a single 1.5px ink underline, mono value text, square.
- **Focus:** the field is highlighted (highlighter at 35%) and the underline thickens to 2.5px; no outline ring.
- **Error:** underline turns red ink.
- **Search:** sheet fill, hairline frame, 2px ink bottom rule; focus turns white with a green bottom rule.
- **Checkboxes and harness choices:** printed tick-boxes, 1.5px ink square; checked shows an ink tick or a filled inset square.

### Navigation
- **Running head:** sticky 52px bar; imprint in condensed caps left, current chapter name centred in small tracked caps, Contents disclosure and GitHub right. It wears the cloth of the chapter under it.
- **Part tabs:** a row of sheet tabs on a 2px ink rule, lifting 2px on hover; the active Part fills mustard.
- **Contents:** a sheet list of chapters with bold numerals.

### Citation Sweep (signature)
A judgment extract on a sheet, its citations inline. A translucent ruler with tick marks descends to each citation in turn (520ms ease-out); a VERIFIED citation fills with highlighter left to right, the NOT_FOUND one turns red and takes an angled red strike; the matching margin mark slides in level with it (tick for verified, red cross for not found). A tally below counts the result. Without JS or under reduced motion the finished marks show at once.

### First Schedule
Ruled tables per Part: tabular section number, mono tool name with its display name beneath, use case, and a Read-only / Writes column where Writes is maroon with a small square. Rows take a highlighter wash on hover.

### Illustrations
Lettered (a)–(j) in italic serif, a condensed title, a sheet blockquote holding the prompt, the tool chain as green-tinted code chips, and an outcome list with short dash bullets.

## Do's and Don'ts

### Do:
- **Do** open every chapter with a full-bleed cloth band: condensed 62%-width caps, "CHAPTER n" above, the Hindi line opposite.
- **Do** keep interiors on the marginal-note / section-number / text grid, with hairline rules between sections.
- **Do** express every state as a reader's mark: highlighter, red strike, pencil ring.
- **Do** give each cloth its own tinted secondary text colour.
- **Do** ship a finished, readable state without JS and under prefers-reduced-motion.

### Don't:
- **Don't** introduce a second red, or use red or highlighter for anything but state.
- **Don't** use rounded pills, badges or coloured chips for citation status.
- **Don't** put a shadow on anything that is not a loose slip; no hard offset shadows.
- **Don't** set headings or UI in JetBrains Mono.
- **Don't** drift to the legal-tech default (a navy brand shell with gavel and scales imagery) or to a dark dev-tool page; ink-blue is one cloth among four, never the whole identity.
