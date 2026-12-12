---
name: Deep-dive explainer
description: House style of the deep-dive skill - an explorable essay with a calm reading column on white and figures that break out wider and respond to the reader.
colors:
  page: "#ffffff"
  tint: "#f5f6f7"
  ink: "#1a1c1f"
  ink-2: "#41464d"
  muted: "#646a73"
  line: "#e3e5e8"
  control: "#8b929c"
  idea-1-blue: "#2153d0"
  idea-2-green: "#0a7d61"
  idea-3-red: "#b83a2e"
  idea-4-ochre: "#a67c00"
  idea-4-ochre-ink: "#866a00"
  ok-green: "#1d6b3a"
  ok-tint: "#e7f2ea"
  no-tint: "#f3f1ef"
  page-dark: "#17191c"
  tint-dark: "#202328"
  ink-dark: "#e8e9eb"
  muted-dark: "#9da3ab"
  line-dark: "#2c3036"
typography:
  display:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "clamp(2.3rem, 4.2vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.018em"
  idea-claim:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "clamp(2rem, 3.4vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.016em"
  headline:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "clamp(1.7rem, 2.6vw, 2.15rem)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 600
    lineHeight: 1.3
  lead:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "1.32rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.65
  question:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.5
  figure-text:
    fontFamily: "Source Sans 3, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Source Sans 3, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
  control:
    fontFamily: "Source Sans 3, Helvetica Neue, Arial, sans-serif"
    fontSize: "15.5px"
    fontWeight: 500
  menu:
    fontFamily: "Source Sans 3, Helvetica Neue, Arial, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.3
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.84em"
    fontWeight: 400
rounded:
  sm: "4px"
  md: "8px"
  lg: "10px"
  xl: "14px"
  full: "50%"
spacing:
  gutter: "24px"
  gutter-phone: "18px"
  block: "24px"
  figure: "48px"
  page-top: "72px"
  idea: "128px"
  section: "136px"
  page-bottom: "160px"
  text-column: "680px"
  wide-column: "1080px"
components:
  button:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "7px 14px"
  button-hover:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "7px 14px"
  button-primary-hover:
    backgroundColor: "{colors.ink-2}"
    textColor: "{colors.page}"
  answer-option:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  answer-option-right:
    backgroundColor: "{colors.ok-tint}"
    textColor: "{colors.ink}"
  answer-option-wrong:
    backgroundColor: "{colors.no-tint}"
    textColor: "{colors.ink}"
  idea-mark:
    textColor: "{colors.idea-1-blue}"
    rounded: "{rounded.full}"
    size: "1.25em"
  menu-item:
    textColor: "{colors.muted}"
    typography: "{typography.menu}"
    padding: "5px 0 5px 14px"
  menu-item-current:
    textColor: "{colors.ink}"
  recheck-panel:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "18px 22px"
  keys-dialog:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "28px 32px 24px"
---

# Design System: Deep-dive explainer

## Overview

**Creative North Star: "The Explorable Essay"**

A deep-dive page reads like a long essay that happens to contain working diagrams. One calm reading column (680px) on a white page carries the prose; figures break out of it to a wider measure (up to 1080px) and respond to the reader through step controls, guesses and a quiz. A quiet section menu sits in the left margin and marks where the reader is. Each idea opens like a keynote slide: generous space above, one large claim heading, one large figure the reader steps through.

The system is deliberately sparse. Near-black ink on white, one secondary grey for supporting prose, hairlines for structure and four colour-blind-safe idea hues that work as cues, not decoration. Literata carries everything the reader reads; Source Sans 3 carries everything the reader operates or scans; JetBrains Mono appears only for code and data. Depth comes from space and thin rules, not from panels or shadows. The visual values rest on the research summarised in `references/evidence.md`, section "Visual design (type, colour, layout)".

The world rejects the docs-site arrangement (sidebar plus bordered cards and tinted callouts) and the earlier instrument look built from hairline plates and tracked uppercase labels.

**Key Characteristics:**
- Light is the primary look; dark follows the system setting or `data-theme="dark"`.
- A 680px text column (about 70 characters at 19px) with figures breaking out to the wide measure.
- Four idea hues, each always paired with the idea's number, used inside figures and on the idea mark only.
- Two typefaces with fixed jobs, plus mono for identifiers.
- Flat: one shadow in the whole system, on the shortcuts dialog.
- Large vertical spacing between ideas and sections instead of dividers or boxes.

## Colors

A near-monochrome page with four saturated, colour-blind-separable cue hues reserved for the ideas.

### Primary
- **Idea 1 Blue** (idea-1-blue): first idea's lines, shapes, number mark and labels.
- **Idea 2 Green** (idea-2-green): second idea.
- **Idea 3 Red** (idea-3-red): third idea.
- **Idea 4 Ochre** (idea-4-ochre): fourth idea's lines and shapes. Its text uses **Deep Ochre** (idea-4-ochre-ink), because the line shade does not reach 4.5:1 as text on white.

The four hues form one set, checked as all pairs under protan, deutan and tritan simulation in light and dark (see `references/evidence.md`, "Visual design", Colour blindness). A fifth idea reuses no hue; pages hold 3-5 ideas and the fifth falls back to muted. In dark mode the hues shift to separate dark-theme values and gain lighter text shades (recorded in the sidecar).

### Neutral
- **Page White** (page): the ground for prose and figures alike.
- **Ink** (ink): headings, body text, the current menu item, the primary button fill.
- **Ink Secondary** (ink-2): supporting prose in definition lists, answers, step text and the goals list.
- **Muted** (muted): captions, menu items, small labels, table heads (5.3:1 on white).
- **Hairline** (line): row dividers, the inactive menu tick, quiet borders on answer options.
- **Control Edge** (control): every edge that identifies a control or a boundary that matters (3:1 on white): buttons, radio rings, textarea, table header rule, dashed "today" rule.
- **Tint** (tint): inline code and code blocks, the collapsed reference's diagram boxes, and hover fills. Not a panel colour.
- **Correct Green** (ok-green) with **Correct Tint** (ok-tint), and **Wrong Tint** (no-tint): quiz feedback states only.

### Named Rules
**The Cue, Not Decoration Rule.** Idea hues appear only inside figures, on the idea mark and idea name, on the idea index's top rule, and as the 1px rule above a reveal or quiz feedback. They never fill an area and never colour body prose.

**The Number Travels With the Colour Rule.** An idea hue never appears without the idea's number or name next to it, so colour is never the only cue.

**The Ink Shade Rule.** Lines and shapes use the idea hue; text in an idea colour uses its ink shade. The stylesheet remaps SVG text that names a line hue to the ink shade automatically.

## Typography

**Display Font:** Literata (with Georgia, serif), optical sizing on
**Body Font:** Literata (with Georgia, serif)
**Label/Mono Font:** Source Sans 3 (with Helvetica Neue, Arial) for figures, controls and navigation; JetBrains Mono (with ui-monospace, Menlo) for code and data

**Character:** A bookish serif for the argument and a plain humanist sans for the apparatus around it, so the reader can tell at a glance what is to be read and what is to be used.

### Hierarchy
- **Display** (600, clamp 2.3-3.4rem, 1.08, -0.018em): the page title only.
- **Idea claim** (600, clamp 2-2.75rem, 1.14, -0.016em): the heading that opens each idea, a short topic label (usually the idea name).
- **Headline** (600, clamp 1.7-2.15rem, 1.18, -0.012em): section headings.
- **Title** (600, 1.3rem, 1.3): sub-headings; story steps use 1.5rem.
- **Lead** (400, 1.32rem, 1.55): the bottom-line paragraph under the title.
- **Body** (400, 19px, 1.65; 18px at phone width): prose in the 680px column, about 70 characters per line.
- **Question** (Literata 600, 19px, 1.5): guess and quiz questions.
- **Figure text** (Source Sans 3 400, 16-17px, 1.55): captions, step captions, reveals, feedback, tables.
- **Label** (Source Sans 3 600, 15px): definition terms, before/after labels, idea name, goals lead.
- **Control** (Source Sans 3 500, 15.5px): buttons and answer options (options at 17px, 400).
- **Menu** (Source Sans 3 400, 14.5px; reading times 12.5px, tabular figures).
- **Mono** (JetBrains Mono, 0.84em, ligatures off): code, identifiers, numbers in tables.

The 19px body, the line length and the floor of 12px for small labels come from the type findings in `references/evidence.md`, "Visual design". The body leading in the build is 1.65, above the 1.55 that section names; both sit on the plateau the cited studies report.

### Named Rules
**The Two Voices Rule.** Literata for what the reader reads (headings, prose, questions); Source Sans 3 for what the reader operates or scans (figure labels, controls, menu, captions, feedback). Mono only for real identifiers and data.

**The Sentence Case Rule.** No uppercase labels and no positive letter-spacing anywhere. Negative tracking is for the three large heading levels only. The build converts uppercase mono figure labels to sentence case in the UI face.

## Layout

One centred text column of 680px holds every block. Figures, the overview diagram, charts, before/after pairs and the reference list break out to the wide measure, `min(1080px, 100vw - 2 x gutter)`; from 1280px up the wide measure also stops 236px short of each edge so it never runs under the section menu. Step-animation controls and captions stay in the text column under the figure they drive.

Vertical rhythm carries the structure: 24px between blocks, 48px above a figure, 128px above each idea (88px on phones), 136px above each section (96px on phones), 72px above the page title and 160px below the last section. Space above a heading is always larger than below it.

At 1280px and wider the section menu is fixed in the left margin (28px from the edge, 180px wide). Below that it becomes a sticky horizontal strip at the top of the page with a 2px underline on the current section, scrolled to keep the current item in view. Below 1100px the idea mark moves inline before the heading and the margin idea name is hidden. Below 900px two-column comparisons stack. At 680px and below the gutter drops to 18px, definition lists and before/after pairs stack, and wide step-animation figures scroll horizontally inside their stage, never the page.

### Named Rules
**The Column and Breakout Rule.** Prose never leaves the 680px column; only figures and figure-like blocks take the wide measure.

**The Slide Opening Rule.** Each idea opens with large space, its number mark in the left margin, one topic heading and one figure the reader steps through.

## Elevation & Depth

The system is flat. Separation comes from space, from 1px hairlines between rows and from 2px top rules above grouped content. The only shadow belongs to the keyboard shortcuts dialog, the one element that floats above the page. The narrow-screen menu strip uses a 94% page-colour backdrop with an 8px blur so text scrolling under it stays legible.

### Shadow Vocabulary
- **Dialog lift** (`box-shadow: 0 24px 60px -12px rgb(0 0 0 / .25)`): the shortcuts dialog only, with a 35% dark backdrop.

### Named Rules
**The Flat Page Rule.** Nothing on the page casts a shadow; if a group needs a boundary it gets a rule or space, not a lifted card.

## Shapes

Rules over boxes. Grouped content is marked by a top rule rather than an enclosure: 2px solid in the idea colour for the idea index and the new/after panel, 2px dashed in the control grey for the today/before panel, 1px in the idea colour above reveals and quiz feedback. Enclosures appear only on things the reader operates (buttons and answer options at 8px, the re-check panel at 10px, the dialog at 14px) and on code (8px blocks, 4px inline). Circles are reserved for the idea mark, radio rings and story-step dots. Expand/collapse indicators are drawn plus/minus strokes, not glyphs.

## Components

### Buttons
Plain and low-contrast at rest, ink-filled for the one action that matters.
- **Shape:** gently rounded (8px), 1px control-grey edge.
- **Default:** page fill, ink text, control font, 7px 14px padding.
- **Hover / Focus:** tint fill and ink edge on hover; focus is a 2px ink outline offset 3px, as everywhere on the page.
- **Primary:** ink fill, page text; used for Play in step animations, "Answer again" in the re-check panel and the skip link. Hover lightens to ink secondary.
- **Disabled:** 38% opacity.

### Answer options (guesses and quiz)
- **Style:** full-width rows, 8px radius, hairline edge, 16px radio ring in control grey, 17px Source Sans 3.
- **State:** selected fills the ring with ink and darkens the edge; after answering, the right option takes the correct tint and a green ring, a wrong choice takes the wrong tint, a dashed ring and a strike-through; untouched options turn muted.
- **Feedback:** below the options, separated by a 1px rule in the idea colour, ending in a link to the idea in its ink shade.

### Idea index and idea mark
- **Idea index:** under the bottom line, one row of the 3-5 ideas; each item has a 2px top rule in its idea colour, the number in the idea's ink shade (Source Sans 3 700) and the name in ink.
- **Idea mark:** a 1.25em circle with a 2px idea-colour ring and the number inside, set in the left margin beside the idea's heading, with the idea name right-aligned under it. Below 1100px the mark sits inline before the heading.

### Navigation
- **Section menu:** muted 14.5px items with a 2px hairline tick on the left and the reading time right-aligned. The current section turns ink, semibold, with an ink tick. On return the item where the reader stopped carries the note "you stopped here". A "Shortcuts" text button with a keycap sits below.
- **Narrow screens:** a sticky horizontal strip with a hairline bottom edge; reading times, the stop note and the shortcuts button are hidden.

### Step animation
The figure leads; under it in the text column sit Back, Play, Next and a muted "step n of m" counter, then the caption for the current step. Steps fade in (0.5s) and move (0.8s) on the house ease; the element being explained turns to the idea colour with a 2px stroke, and other elements dim to 22% where the figure asks for it. Nothing plays on its own.

### Reveal, re-check panel, reference
- **Reveal:** the answer to a guess, shown inside its idea in figure text with a 1px idea-colour top rule.
- **Re-check panel:** shown to a returning reader; 1px control edge, 10px radius, one primary and one default button.
- **Reference:** collapsed rows separated by hairlines; each summary row has a fixed label column with the idea number in its ink shade, the title, and a drawn plus/minus at the right; hover fills the row with tint.

## Do's and Don'ts

### Do:
- **Do** keep prose in the 680px column at 19px Literata and let only figures take the wide measure.
- **Do** pair every idea hue with the idea's number or name, and use the ink shade for any text in an idea colour.
- **Do** give every control and every boundary that matters a 3:1 edge in control grey (WCAG 1.4.11).
- **Do** mark groups with a top rule (solid idea colour for the new or the idea, dashed control grey for today) instead of a box.
- **Do** write figure labels in sentence case in Source Sans 3, with mono only for real identifiers.
- **Do** respect reduced motion: every transition is switched off under `prefers-reduced-motion`.

### Don't:
- **Don't** place a figure, reveal or note inside a tinted or bordered panel; tint is for code, the reference's diagram boxes and hover.
- **Don't** use uppercase or letter-spaced labels, or put a label line above a heading.
- **Don't** add hues outside the validated idea set to new figures; non-idea elements use ink, muted or control grey. The steel blue alias (`--pg`) exists only for carried-over reference markup and is not part of the set.
- **Don't** add shadows to cards, figures or buttons; the dialog is the only lifted element.
- **Don't** autoplay step animations.
