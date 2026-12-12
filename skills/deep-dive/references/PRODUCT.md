# Product

## Platform

web

## Stack

Static HTML, CSS and vanilla JavaScript, published as one self-contained file (inline CSS/JS, Google Fonts only), opened as a file, put on any static host, or published as an artifact. `scripts/build.py` assembles each page from a source written like `assets/template.html`.

## Users

Engineers on a software team. They open a page link shared in chat or a pull request, mostly on a laptop, sometimes on a phone, and spend about ten minutes understanding an architecture, rewrite or spec before reviewing it or building on it.

## Product Purpose

The deep-dive skill turns dense technical material into one explainer page, designed so that a colleague understands it in about ten minutes and still remembers it a week later. Success: the reader can state the 3-5 core ideas, apply them to a new situation, and find the technical detail when needed.

## Positioning

Built on learning research (cognitive load, multimedia learning, retrieval practice) rather than on document templates: few colour-coded ideas, the product's own vocabulary, small examples as reader-paced step animations, questions before and after.

## Operating Context

Read in a browser. Light is the primary look (positive polarity reads more accurately); dark stays available. Content comes from design docs, code and specs of the reader's own product.

## Capabilities and Constraints

- Must stay: a persistent section menu showing where the reader is; guesses before reading, a check-yourself quiz with explained feedback, and a re-check when the reader returns after a day.
- Open to redesign: how the 3-5 ideas are marked (colour is optional), and how small examples are shown (step animations are optional).
- Layers: headline, guesses, overview picture, idea blocks, story stepper, evidence or numbers, check-yourself quiz, recap, collapsed reference.
- Inline SVG diagrams and step animations; `scripts/svg-lint.sh` must report 0 findings at 760 px and 400 px.
- Page contract: own `<title>`, colour tokens on `:root` with dark variants, no external assets except Google Fonts, no horizontal page scroll at phone width.
- Writing follows the user's matter-of-fact style: plain descriptive headings, qualified claims, plain hyphens, no marketing tone.

## Brand Commitments

Quality bar set by the user: Distill.pub articles, Apple keynote-style sections (one idea per screen, large type and visuals), Bartosz Ciechanowski's explorable explanations.

None beyond that. The skill has its own identity, independent of any company branding.

## Evidence on Hand

- Deep-dive skill explainer: `docs/index.html` in this repository.
- Research with effect sizes: `references/evidence.md`. No testimonials or usage numbers exist; do not invent any.

## Product Principles

1. Understanding first: every visual element must carry an idea or the reading path; nothing decorative competes with the diagrams.
2. One concept, one word, one colour.
3. The reader sets the pace.
4. Honest about strength of evidence.

## Accessibility & Inclusion

Idea colours always paired with the idea number; WCAG AA contrast in both themes; reduced motion respected; keyboard-operable controls.
