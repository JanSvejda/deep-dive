# Page components for explainers

Reusable building blocks. Each names the principle it serves (see `evidence.md`). Copy the
markup shape, not the styling: styling follows the page's own tokens.

## Idea colour tokens

Define one token pair per core idea and use nothing else for idea-coded elements.

```css
:root { --i1: #2b59c3; --i1-soft: #e6ecfa; --i2: #2f6f73; --i2-soft: #e2f0ef; /* ... */ }
.i1 { --c: var(--i1); --c-soft: var(--i1-soft); }   /* any element: class="i1" */
.tag { color: var(--c); background: var(--c-soft); }
```

Signalling: the same colour on the overview marker, the idea block, the story step, the quiz
feedback and the reference section ties them into one schema. Pick hues that stay
distinguishable for colour-blind readers and always pair colour with the idea number.

## Overview picture (advance organizer)

One SVG of the whole system at a single zoom level, with numbered idea markers placed on
the parts that change, and a dashed boundary around what stays the same for callers. It
appears twice: under the title and again as the closing recap. Max ~9 boxes.

## Before / after pair (contrasting cases)

Two panels with *identical layout*; only the changed element is coloured. Optional toggle
that swaps one panel in place (the eye sees exactly what moves).

```html
<figure class="ba">
  <div class="ba-panel old"><span class="ba-label">Today</span><svg>…</svg><p>one line</p></div>
  <div class="ba-panel new i2"><span class="ba-label">New</span><svg>…</svg><p>one line</p></div>
</figure>
```

## Analogy map (structure mapping)

```html
<table class="map"><tr><th>In the analogy</th><th>In the system</th></tr>
  <tr><td>drawer per kind of paper</td><td>table per object definition</td></tr>
  <tr><td>labelled tabs in a drawer</td><td>index per property</td></tr>
  <tr class="breaks"><td colspan="2">Breaks down: …</td></tr></table>
```

## Step animation of a small example (representational animation, segmenting, learner pacing)

One SVG, one caption list, three buttons. Elements carry declarative step attributes and a
small controller toggles classes; CSS transitions do the motion.

```html
<figure class="anim i3" aria-label="...">
  <div class="anim-head"><span>Small example</span>
    <button data-a="back">◀</button><button data-a="play">Play</button><button data-a="next">▶</button>
    <span class="anim-n"></span></div>
  <div class="anim-stage"><svg viewBox="0 0 440 220">
    <g data-hot="1">Alex</g>                  <!-- highlighted at step 1 only -->
    <g data-hot="2-4" class="edge">...</g>    <!-- highlighted at steps 2-3 -->
    <g data-show="4">result</g>               <!-- appears at step 4 and stays -->
    <g data-dim="4">case 42</g>               <!-- faded from step 4 -->
    <g class="mv" data-move="5:0,0 6:242,-76">message</g>  <!-- slides between positions -->
  </svg></div>
  <ol class="anim-cap" aria-live="polite"><li>step 0 caption</li>...</ol>
</figure>
```

Ranges: a single number stays on from that step to the end, so a highlight meant for one
step is written `data-hot="2-3"`. Phones: the drawing shrinks until its smallest label
would render below 9 px, then scrolls sideways; so keep labels at 11-12 px and the viewBox
narrow (about 340-440 wide). Controller (`assets/page.js`): `set(k)` toggles `.off` / `.dim` / `.hot` from the ranges ("a" = from a, "a-b"
= a up to b-1), applies the last `data-move` translate with step ≤ k, shows caption k,
updates "step k+1 of n". Play runs `set(k+1)` on an interval of ~1.8 s and stops at the
end; Back/Next stop playback. CSS: `transition: opacity .45s` for show/dim, `transform .8s`
for `.mv`, none under `prefers-reduced-motion`. Without JS nothing is hidden, so the final
frame and the caption list are the fallback. On phones give the SVG `min-width: ~400px`
inside an `overflow-x: auto` stage so SVG text stays readable.

Good subjects: a path walked hop by hop (highlight start, then each join, then the result,
dim what has no path); a full scan (highlight document 1..n one per step) next to an index
read (done at step 1); revisions appearing on a timeline with an "active" marker sliding
along and a table column fading on delete; rows appearing inside a dashed transaction box
that turns solid on commit, then a message token sliding to the broker.

## Pre-question with deferred reveal (pretesting effect)

At the top: buttons to commit a guess, stored in page state (try/catch localStorage only
as convenience). In the matching idea block, a callout shows "You guessed X. Answer: Y,
because …". No feedback at the top.

## Step-through story (segmenting, learner pacing)

Ordered steps, one visible at a time, Prev/Next buttons plus keyboard arrows, a step
counter, a mini overview that highlights the idea of the current step, and a "show all"
toggle for skimmers and print. Render step 1 at rest so the page is complete without JS.

## Commit-then-reveal question (retrieval practice, feedback, spacing)

The behaviour lives in `assets/check.js` (added by `scripts/build.py`); the page only writes the
markup:

```html
<div class="cq-list">
  <div class="cq" data-ok="b" data-idea="3">
    <div class="pq-q">A user reaches 300 of 3M cases through a team path. Where does the walk start?</div>
    <div class="opts">
      <button class="opt" data-v="a">At each case, checking the path per case</button>
      <button class="opt" data-v="b">At the user, walking back to their cases</button>
      <button class="opt" data-v="c">At a separate service, with all 3M ids</button>
    </div>
    <div class="cq-fb" hidden>Why b is right, in one or two sentences.
      <p class="why-not" data-v="a" hidden>Why a is wrong.</p>
      <p class="why-not" data-v="c" hidden>Why c is wrong.</p>
      <a href="#idea3">Idea 3</a></div>
  </div>
</div>
<p class="score" id="score" hidden></p>
```

Options of equal length. On click the choice locks, right/wrong is marked, the
explanation and the `why-not` line of the chosen wrong option appear. After the last
answer the score line names the ideas to look at again and asks the reader to come back
in about a week. The answers are stored in `localStorage` per page; on a visit at least
a day later a re-check panel under the bottom line offers the same questions, missed ones
first and marked "Missed last time". `data-idea="0"` is the whole picture.

## Self-explanation box (generative learning)

```html
<div class="selfx">
  <label class="pq-q" for="selfx-a">Explain idea 3 to a colleague who has not read this page,
    in one or two sentences, without scrolling up.</label>
  <textarea id="selfx-a" placeholder="Write it from memory, then compare."></textarea>
  <details><summary>Compare with a model answer</summary><p>…</p></details>
</div>
```

`check.js` keeps the model answer closed until the reader has typed at least a few words.
Nothing is sent anywhere.

## Keyboard (house `nav.js`)

Every page gets these from the build (`assets/nav.js`); the page markup needs nothing extra.

- Shortcuts: `j`/`k` (or `]`/`[`) next/previous sheet, `1`-`9` section as numbered in the
  rail, `t` top, `e` open/close all reference parts, `d` theme, `?` the list (a modal
  `<dialog>`, Esc closes and focus returns). Off while typing and with Ctrl/Alt/Cmd.
- Jumping moves focus to the sheet's heading, so screen readers read where you landed.
- Step animations and the story are focusable: Left/Right step, Space play/pause,
  Home/End first/last step.
- A "Skip to content" link is the first focus stop; a polite live region announces
  theme and reference changes.

## Speed-up chart (to scale)

Horizontal dot plot, log x-axis, one row per workload, two dots (old, new) joined by a
line, value labels at the dots, a vertical reference line at 1 s ("a user notices") and
maybe 100 ms. Never bar charts on a log axis. Follow the `dataviz` skill.

## Reference layer

`<details>` per technical section, summary = topic label + idea tag. Collapsed by
default. Contains schemas, SQL, endpoint walkthroughs, raw tables.

## Geometry lint (scripts/svg-lint.sh)

`svg-lint.sh page.html [width]` loads the page in headless Chromium at the given width
(default 760; use 400 for phones), steps through every `figure.anim`, and reports
collisions in SVG user units: `text-overlap`, `text-on-edge`, `text-tight`, `text-on-line`,
`text-on-gridline`, `line-crossing`, `box-overlap`, `too-close`, `clipped`, `text-small`.
Exit code 1 while anything is found. A line hidden behind a filled shape that holds the
label is not a finding; `data-lint-ok` on an element skips it for overlaps that carry
meaning. Set `CHROME` if no Chromium is found automatically.
