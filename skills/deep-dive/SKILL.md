---
name: deep-dive
description: Turn a technical explanation - software architecture, a rewrite, a technical spec, a design doc, an RFC, an incident analysis - into a page designed so that engineers understand it fast and still remember it a week later. Applies cognitive-load, multimedia-learning, program-comprehension and retrieval-practice research instead of producing a wall of text. Use when the user asks for a "deep dive" or to "explain", "make understandable", "visualize", "make an explainer/overview/one-pager" of a system, design or spec, when an existing doc or artifact is too dense, or before publishing any architecture/spec artifact meant for other people.
argument-hint: "<what to explain, or a path/URL of the dense source to rework>"
---

# Deep dive

A reader can hold about four new things in mind at once. Everything else they understand
has to be attached to something they already know, shown in a picture next to the words
that explain it, and pulled back out of memory at least once. A wall of text fails all
three. This skill is the recipe; `references/evidence.md` has the research behind every
rule (with effect sizes), `references/patterns.md` has the reusable page components,
`references/text-pass.md` the pass that takes AI writing patterns out of the words.

Read the reference files before the first explainer in a session.

## 0. Inputs

1. **Source material**: code, design doc, spec, artifact, conversation. Never invent facts
   to make a picture work; if the source lacks a number or mechanism, leave it out or ask.
2. **Reader model** - write it down before anything else, in three lines:
   - *Who*: role and what they already know well (their anchors: e.g. "knows Postgres,
     knows today's Data module, has never seen the rewrite").
   - *Job*: what they must be able to do afterwards - decide, review, operate, build on,
     explain to someone else. Turn it into 2-4 "after reading you can ..." goals.
   - *Time*: 2 minutes (skim), 10 minutes (understand), 1 hour (work with it).
   If the reader is unclear, ask one question; default to "engineer from a neighbouring
   team, 10 minutes".
3. **Product vocabulary** - before writing, list the terms the product already uses for
   the things you will explain: names in the source, code identifiers, feature flags, API
   and UI labels, wiki pages (grep the code when it is available). This list is the only
   vocabulary the page may use for those things. Never coin a word and never swap an
   established term for a friendlier one: if the product says "queue", the page
   says "queue", not "inbox" or "bucket". A second word for one concept makes the reader
   look for a second concept.

## 1. Find the spine (chunking)

- Reduce the content to **3-5 core ideas**. More than five: group them. Each idea must be
  stateable in one sentence a colleague would repeat at lunch.
- Write each idea as **problem -> mechanism -> consequence** ("today X, which hurts because
  Y; now Z, so W"). Causal chains are remembered; feature lists are not.
- Everything that does not serve a goal from step 0 goes to the reference layer or out
  (coherence principle - interesting-but-irrelevant detail measurably hurts learning).
- For each idea, state **why** and the **main rejected alternative** in one line. "Why"
  questions are the ones engineers find hardest to answer from code and docs.
- Give every idea a **number, a short name and a colour**, and keep all three identical
  everywhere on the page: overview, diagrams, story, quiz, reference. This is the cheapest
  and strongest signalling device there is.

## 2. Pick one representation per idea

Choose by the *shape* of the idea, not by habit. A diagram earns its place only when it
shows a relation that prose would have to describe sequentially (Larkin & Simon).

| The idea is about ...            | Show it as                                              |
|----------------------------------|---------------------------------------------------------|
| what changed                     | before / after, same layout, only the difference coloured |
| structure (parts, containment)   | box diagram at one C4 level; boundary of "unchanged" dashed |
| flow over time, a request        | numbered sequence / swimlane, one step per segment      |
| state and its transitions        | timeline or state diagram with the event on each arrow  |
| comparison of options            | table with the deciding row highlighted, or side-by-side |
| quantity, speed-up               | one chart to scale (log axis for 10x-1000x), with a human anchor line ("1 s: user notices") |
| decision logic                   | decision table or small tree                            |
| a rule or permission             | the concrete instance drawn (this case -> this team -> this person) |
| something that moves or changes  | a step animation of the same diagram (see below)        |

Diagram rules: label every arrow with a verb; label shapes directly (no legend if
avoidable); at most ~7-9 nodes per diagram, otherwise zoom levels; one notation for the
whole page (same shape = same kind of thing, same colour = same idea); put the explaining
sentence *next to* or *inside* the diagram, never a screen away; never repeat the
diagram's labels as a paragraph underneath.

**Clean geometry.** The eye catches a label touching a line or two boxes almost touching
before it reads a word, and every such spot interrupts the reading. Lay diagrams out on
purpose, not by nudging:
- A grid of 4 user units; boxes in a row share size, baseline and gaps; at least 6 units
  between separate shapes and 4 between a label and the border of its box.
- No label on a line or arrow: put it beside the line, in a gap at least as wide as the
  label. No label crossing a box border. Badges and numbers sit inside their box, not on
  its corner.
- No crossing arrows; reorder the nodes until none cross. An arrow that crosses a
  boundary line on purpose (a contract line) is the exception and gets `data-lint-ok`.
- Labels that must sit on chart gridlines get a halo (`paint-order: stroke` with a stroke
  in the surface colour).
- Text renders at 9 px or more on a phone. A wide diagram keeps a `min-width` inside an
  `overflow-x: auto` frame rather than shrinking below that.
- Size a box from its longest label (about 6.5 units per character at 11 px, 7.2 for
  12 px monospace) plus padding, before placing anything else.

**Picture first.** If a sentence describes where something is, what connects to what, or
what happens in which order, draw it instead and keep the sentence as a caption. An idea
block should be understandable from its visuals and their captions alone.

**Step animations.** Animate when the idea *is* a change: a request following a path, a
scan reading row after row next to an index lookup, revisions stacking up, a message
leaving the outbox. Animation helps when it shows the change itself and hurts as
decoration. Rules:
- The reader drives it: Play / Pause, back, next, replay, arrow keys. Never autoplay,
  never loop. Play advances one step about every 1.5-2 s and stops on the last frame.
- 3-7 discrete steps. Each step changes one thing (appear, highlight, move), and a
  one-sentence caption under the picture changes with it (caption in an `aria-live`
  region). Movement is a short transition between two positions, not continuous motion.
- Same diagram, same colours, same names as the static visuals; the last frame is a
  complete static diagram on its own.
- `prefers-reduced-motion`: keep the steps, drop the transitions. Without JS the final
  frame and all captions show.
- Check every step frame at desktop and phone width: `scripts/svg-lint.sh` walks all
  steps; then look at screenshots of the busiest steps.

## 3. Concrete first, then fade to abstract

- Open every idea with a **small example**: toy data small enough to hold in your head
  at once (3-4 rows, 2 teams, 1 user, short values like "Wien", "case 41"). Show the
  mechanism working on it, usually as the step animation, before any general statement
  or real-scale number. Then one sentence connects it to the real scale ("with 2M
  orders this is the gap in the chart"). The toy example uses the running example's
  names where it can.
- Pick **one running example** from the reader's world (a real tenant, a real case, a
  real request) and use it in every section. Introduce it once; reuse names and ids.
- Order inside each idea: concrete instance -> the general rule -> the technical name.
  The technical term arrives *after* the reader has the picture (pre-training: define the
  few new terms before the mechanism that uses them).
- **At most one analogy per idea**, never mixed metaphors. Make the mapping explicit in a
  small two-column table (analogy part <-> real part) and say where it breaks. An unmapped
  analogy is decoration. Analogy words stay inside that table; headings, diagrams, the
  story and the quiz use only product vocabulary. Skip the analogy when the product term
  is already a picture (path, outbox, revision) or when the analogy's words would compete
  with a product term - then the plain term and the concrete example do the work.
- **Contrast** beats description: show today vs. new, or the case that fails vs. the case
  that works, side by side with identical layout.

## 4. Layer the page (progressive disclosure)

Readers differ; experts are slowed down by beginner scaffolding (expertise reversal).
So build layers, each complete on its own, and let the reader stop at any of them:

1. **Headline layer (30 s)**: title, one-sentence bottom line, the overview picture with
   the 3-5 ideas marked on it (advance organizer), "after reading you can ..." goals.
2. **Idea layer (3-5 min)**: one block per idea, uniform structure: topic heading ->
   small example (step animation) -> before/after visual -> 2-3 sentences -> one number
   -> analogy map if any.
3. **Story layer (3 min)**: the running example walked through all ideas in order,
   segmented into steps the reader advances themselves, with the overview picture
   highlighting where we are.
4. **Check layer (2 min)**: retrieval questions (see 5).
5. **Reference layer**: the technical detail (schemas, SQL, endpoints, tables of numbers),
   collapsed by default, each section tagged with its idea colour and headed with a topic label.

Headings are **topic labels**: they name what the section holds, in the product's words,
in sentence case, usually 2-5 words ("Order queues", "Layers of a deep-dive page"). The
claim goes into the first sentence or the caption, where it can carry its number and its
qualifier. Sentence headings drift into padded two-part sentences ("X is built in layers,
and each idea has its place in them"), one of the most reliable AI tells
(`references/text-pass.md`, section G).

## 5. Make it stick (retrieval and generation)

- **Pre-questions** at the top: 2-3 questions the reader guesses before reading (commit a
  choice, no feedback yet). Each idea block later reveals the answer to "its" question.
  Guessing first, even wrongly, improves learning of that content.
- **Check yourself** at the end: 4-6 questions that require *applying* an idea to a new
  situation, not recalling a sentence. Commit-then-reveal, feedback names the idea and
  links back to it. Equal-length options, no formatting tells. The feedback explains why
  the answer is right **and**, per wrong option, why that option is wrong (one
  `why-not` line each): feedback is what makes a quiz work, and explanations beat a bare
  right/wrong.
- **Self-explanation prompt**: "Explain idea 3 to a colleague who has not read this page,
  without scrolling up". The model answer opens only after the reader wrote something:
  explaining works as retrieval from memory, and only when the reader commits first.
- **Re-check a day or more later**: the house `check.js` remembers the answers in the
  reader's browser and, when they return after a day or more, offers the same questions
  again, missed ones first, and suggests coming back after about a week. Spaced retrieval
  is the largest effect the skill uses; the page gets it for free if the quiz follows the
  markup in `references/patterns.md`. Use the same questions; do not write a second set.
- **Closing recap**: the same overview picture as at the top, now with one line per idea.
  Seeing the organizer again closes the loop and is what people screenshot.
- **Correct a known misconception** where readers are likely to hold one (a team asked
  the same wrong question twice, a FAQ, a review comment): state the wrong belief, say it
  is wrong, then explain the mechanism. One sentence each, inside the idea it concerns.
- Not used, on purpose: asking the reader to draw or rebuild the diagram, concept maps,
  interleaving. `references/evidence.md` says why.

## 6. Write the words

Follow the user's writing-style rules if any exist (they win). On top of that:

- One idea per paragraph, 1-3 sentences, ~20 words per sentence on average.
- **One term per concept, everywhere**, and that term comes from the product vocabulary
  list (step 0). No synonyms for variety ("queue" / "inbox" / "bucket" for the
  same thing confuses), no invented or uncommon words.
- Numbers always with a comparison and a unit the reader feels: "2-4 s today, ~40 ms
  new", not "massively faster".
- Conversational, second person where it helps ("you"), no marketing adjectives.
- Plain words before jargon; a jargon word is defined at first use and then used as-is.
  Labels in the overview picture and in pre-questions count as first use, so put a short
  term strip (3-6 terms, one line each) right under the overview picture.
- Every summary number must match a number shown later on the page.
- When a sequence (steps) carries idea tags, word the tag so it cannot be read as a step
  number ("uses idea 1"), not a bare "1".
- State, do not stage: no "not X but Y" unless both halves are real states (today vs.
  new), no one-line closer after an idea block, no run-ups ("here's the thing"), no trailing
  "-ing" clauses ("..., making it faster"), no em dashes, no bold-label lists, no "this diagram shows". The full list with examples is
  `references/text-pass.md`; run it as a pass in step 8.

## 7. Build

- HTML page (default for anything with diagrams): one self-contained file (inline CSS and
  JS, Google Fonts only) that opens in any browser. Copy `assets/template.html`, fill it in
  (it shows the markup of every component), then run
  `python3 scripts/build.py source.html page.html`. The build adds the fonts, the house
  stylesheet (`assets/house.css`), the section menu, the row of ideas and the house scripts
  (`page.js`: guesses, story, step animations; `check.js`: the check layer and the re-check;
  `rail.js` and `nav.js`: the menu and keyboard shortcuts, `?` on a page lists them). The
  source holds no `<style>` or `<script>` of its own: do not restyle a page by hand; change
  the house style, so every deep-dive page stays one family. `references/DESIGN.md`
  describes the style, `references/PRODUCT.md` the readers it is made for, and
  `references/patterns.md` the components. Load `artifact-diagramming` for SVG work and
  `dataviz` before any chart when those skills are available. If the host can publish a
  page (for example Claude's Artifact tool), publish the built file; otherwise hand over
  the file.
- Markdown / wiki page: same layers; mermaid for diagrams; `<details>` for the reference
  layer; quiz as a "Check yourself" list with answers in `<details>`.
- Terminal answer: only steps 1, 3 and 6 apply - bottom line first, 3-5 numbered ideas,
  one concrete example, one small ASCII diagram if a relation matters.
- Keep interaction to what serves learning: commit-then-reveal questions, step
  animations of small examples, step-through stories, before/after toggles. No
  decorative animation (no fade-ins on scroll, no pulsing, no animated backgrounds).

## 8. Verify before showing it

Run these, fix, then publish:

1. **Squint test** - with the text blurred, can you see the 3-5 ideas and their colours?
2. **Headline-only test** - reading only the bottom line, the headings and the overview, can
   you tell what the page covers and in which order?
   **Picture-only test** - with the prose hidden, do the visuals and captions of each idea
   block still carry the idea?
3. **Text pass** - run `references/text-pass.md` over all page text: headings, prose,
   every step caption, quiz options and feedback, recap. Keep every fact; rerun the
   geometry lint afterwards, since shorter captions move SVG labels.
4. **Cold-reader test** - spawn a subagent that gets *only* the rendered page text (no
   source, no conversation) and answers the check-yourself questions plus "summarize in
   five sentences". Wrong or vague answers mark the section to rework. Do this once, not
   in a loop.
5. **Fidelity test** - every number, name and claim traces back to the source material.
   Every key noun is on the product vocabulary list; grep the page for each analogy word
   and make sure it appears only inside its analogy table.
6. **Geometry lint** - run `scripts/svg-lint.sh page.html` and `scripts/svg-lint.sh
   page.html 400` (needs a local Chromium). It checks every SVG, and every step of every
   step animation, for overlapping labels, labels on lines or box borders, crossing
   arrows, boxes that touch, clipped text and text below 9 px. Publish only at 0 findings;
   fix the layout rather than mark a finding `data-lint-ok`, unless the overlap is the
   point of the picture. Then look at one screenshot per diagram: the lint finds
   collisions, not ugliness.
7. **Budget** - per idea block: ≤ ~80 words of prose outside captions, ≤ 3 new terms,
   one small example plus at most one more visual.

When reworking an existing explainer, keep its correct content and its URL unless the user
wants a side-by-side comparison; then build a new page and say which is which.
