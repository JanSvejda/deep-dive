# deep-dive

An agent skill that turns a technical explanation - an architecture, a spec, a design doc, an RFC, an incident analysis - into one explainer page that an engineer understands in about ten minutes and still remembers a week later.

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

The output is a single self-contained HTML page. In Claude it is published as an artifact; elsewhere it is a file you can open or host. Optional companion skills (`artifact-diagramming`, `dataviz`) are used when available.

## Layout

```
skills/deep-dive/
  SKILL.md                  the recipe
  references/evidence.md    research behind each rule
  references/patterns.md    page components
  references/text-pass.md   writing pass
  references/DESIGN.md      the house style
  assets/                   house style (CSS, JS, Python helper)
  scripts/svg-lint.sh       diagram geometry lint
docs/index.html             example page (GitHub Pages)
```

## License

MIT
