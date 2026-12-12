# deep-dive

An agent skill that turns a technical explanation - an architecture, a spec, a design doc, an RFC, an incident analysis - into one explainer page. The goal is for an engineer to understand it in about ten to twenty minutes and still remember it a week later. The rules are built on learning research.

## Examples

<p align="center">
  <a href="https://jansvejda.github.io/deep-dive/postgres.html#idea2"><img src="docs/media/postgres-vacuum.gif" width="560" alt="Step animation from the PostgreSQL example: an open export transaction keeps VACUUM from removing dead row versions of order 42, the table grows to a second page, and the space is freed only after the export commits"></a>
</p>
<p align="center"><em>A step animation from the <a href="https://jansvejda.github.io/deep-dive/postgres.html">PostgreSQL example</a>. The reader steps through it at their own pace.</em></p>

<a href="https://jansvejda.github.io/deep-dive/postgres.html"><img src="docs/media/postgres-page.png" alt="Top of the PostgreSQL example page: title, bottom line, the four ideas in their colours, and reading goals, with the section menu on the left"></a>

Example pages built with the skill from public sources (page sources in [`docs/src/`](docs/src/)):

- [Inside the .git directory](https://jansvejda.github.io/deep-dive/git.html): How git internals work. Objects, the index, refs and the reflog (source: Pro Git, chapter 10)
- [Row versions, VACUUM and the WAL in PostgreSQL](https://jansvejda.github.io/deep-dive/postgres.html): Core of PostgreSQL (source: the PostgreSQL docs)
- [Raft: how a cluster agrees on one log](https://jansvejda.github.io/deep-dive/raft.html): elections, log replication and safety (source: the Raft paper)
- [The skill explained by itself](https://jansvejda.github.io/deep-dive/)

## What the deep-dive skill does

The rules come from learning research, with effect sizes in [`references/evidence.md`](skills/deep-dive/references/evidence.md):

- **3-5 core ideas**, each with one number, name and colour that stay the same everywhere on the page (chunking, signalling).
- **The product's own vocabulary** - no invented words, no synonyms for variety.
- **Small examples first**, shown as step animations the reader advances themselves (segmenting, learner pacing).
- **Guesses before reading** and a **check-yourself quiz** after, with a re-check when the reader comes back a day later (pretesting, retrieval practice, spacing).
- **Layers**: headline, ideas, story, check, collapsed reference - the reader can stop at any of them.
- **A text pass** that removes common AI writing patterns ([`references/text-pass.md`](skills/deep-dive/references/text-pass.md)).
- **A geometry lint** for the SVG diagrams that reports overlapping labels and lines (`scripts/svg-lint.sh`, needs a Chromium).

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

Tested with Claude Code. Other agents that read `SKILL.md` (Codex and others) should work, since the skill is plain instructions plus a Python build script, but they have not been tested yet. Reports and fixes are welcome as issues, not PRs.

**Requirements:** Python 3 for the build. The geometry lint needs bash and a Chromium (installed Chrome, a Playwright download, or `$CHROME`).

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
