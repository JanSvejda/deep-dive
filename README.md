# deep-dive

An agent skill that turns a technical explanation - an architecture, a spec, a design doc, an RFC, an incident analysis - into one explainer page. The goal: an engineer understands it in about ten minutes and still remembers it a week later. The rules are built on learning research; whether a given page reaches that goal is not measured.

<!-- Add a GIF of a step animation and a screenshot of the example page here. -->

**Example page:** [the skill explained by itself](https://jansvejda.github.io/deep-dive/) (built with the skill, source in `docs/index.html`).

## What the page does

The rules come from learning research, with effect sizes in [`references/evidence.md`](skills/deep-dive/references/evidence.md):

- **3-5 core ideas**, each with one number, name and colour that stay the same everywhere on the page (chunking, signalling).
- **The product's own vocabulary** - no invented words, no synonyms for variety.
- **Small examples first**, shown as step animations the reader advances themselves (segmenting, learner pacing).
- **Guesses before reading** and a **check-yourself quiz** after, with a re-check when the reader comes back a day later (pretesting, retrieval practice, spacing).
- **Layers**: headline, ideas, story, check, collapsed reference - the reader can stop at any of them.
- **A text pass** that removes common AI writing patterns ([`references/text-pass.md`](skills/deep-dive/references/text-pass.md)).
- **A geometry lint** for the SVG diagrams that reports overlapping labels and lines (`scripts/svg-lint.sh`, needs Node and Chromium).

## Install

**Claude Code** (plugin marketplace):

```
/plugin marketplace add JanSvejda/deep-dive
/plugin install deep-dive@deep-dive
```

**Any agent that reads `SKILL.md`** (Claude Code, Codex, others):

```
npx skills add JanSvejda/deep-dive
```

or copy `skills/deep-dive/` into the agent's skills folder (for Claude Code: `~/.claude/skills/deep-dive/`).

## Use

```
/deep-dive path/to/design-doc.md
```

The output is a single self-contained HTML file (`scripts/build.py` assembles it from a page source) that opens in any browser, no account needed. Where the agent can publish pages, such as Claude artifacts, it publishes it. Optional companion skills (`artifact-diagramming`, `dataviz`) are used when available.

## Layout

```
skills/deep-dive/
  SKILL.md                  the recipe
  references/evidence.md    research behind each rule
  references/patterns.md    page components
  references/text-pass.md   writing pass
  references/DESIGN.md      the house style
  assets/template.html      page source to start from
  assets/                   house style (CSS, JS)
  scripts/build.py          source -> one self-contained HTML page
  scripts/svg-lint.sh       diagram geometry lint
docs/                       example pages (GitHub Pages), sources in docs/src/
```

## License

MIT
