---
name: release
description: >-
  Build a release candidate and publish it to GitHub Releases — pre-check, refresh README (and bilingual copies), regenerate rendered docs, version bump + build + tag + push + GitHub Release. Use when the human says "make a release", "ship a release", "cut an RC", "publish a new version", "release", "ship it", "сделай релиз", "выпусти релиз". Trigger aliases (ru): «сделай релиз», «выпусти релиз», «опубликуй новую версию», «отгружай»
whenToUse: >-
  Build a release candidate and publish it to GitHub Releases — pre-check, refresh README (and bilingual copies), regenerate rendered docs, version bump + build + tag + push + GitHub Release. Use when the human says "make a release", "ship a release", "cut an RC", "publish a new version", "release", "ship it", "сделай релиз", "выпусти релиз". Trigger aliases (ru): «сделай релиз», «выпусти релиз», «опубликуй новую версию», «отгружай»
---

# /skill:release — publish a release to GitHub

The human asks to ship a new version. This is an **irreversible external action** (a public tag +
GitHub Release). Run the routine **in order**; narrate each step in the chat. If a step fails — stop,
show the error, do NOT continue blindly.

> ⚠️ **CONFIRMATION REQUIRED.** Before the publish itself, show the human: which version it'll be
> (current → new), that the tree is clean, that it built. Publish only on their explicit "yes"; the work
> stands until it comes, so the turn's last call is `node .kaif/tools/contour/review.mjs --call "<what you need>"`,
> then the text (`AGENT_GUIDE.md` → "Decisions the agent must NOT make alone"). A release
> = a public tag and Release, unpleasant to roll back. **In autonomous mode (`/skill:autoloop`/loops) do NOT
> publish a release.**

**RemoteLLM fork rule.** No release from this fork. Skip version changes, tags and publication. Use only the documentation, build and review checks below for an authorized pull request. The upstream author decides whether to merge and release.

## Step 0. Decide the bump type and the codename (an IDENTITY stop, not a formality)

Confirm with the human (or confirm the default): patch / minor / major. State the current → new version.

**Every release normally gets a short codename** (a memorable one- or two-word name for the theme, e.g.
*Anonymous*, *Slim*, *Savvied*). The codename drives the release **title** and headline — see Step 6.

**The codename is IDENTITY, and identity is authored by the owner — never by the agent, under ANY
breadth of approval.** A blanket "ship it, don't ask me" removes confirmation FRICTION on actions;
it does not transfer AUTHORSHIP of how the product presents itself (field incident: under a literal
"I APPROVE EVERYTHING, don't ask" an agent invented a release codename, and the owner met their
product's name as a fait accompli). This hard stop has exactly three legal outcomes:

1. **the owner names it** (or picks from candidates you offer);
2. **you do EVERYTHING else and ask ONE pointed question about the name** — one question inside
   already-authorized work costs nothing and is not what "don't ask" was about;
3. **release UNNAMED** under the neutral factual title (`<PROJECT> X.Y`) — the ALWAYS-AVAILABLE
   fallback: when the owner is unreachable, the release is never blocked forever, and only the
   owner may name it, retroactively if need be. Never a placeholder name: a placeholder is still a
   name someone must later un-decide.

**The shipped name carries a SOURCE artifact** — a line in the release notes/plan:
`codename: <owner · channel · date>` — the way a research claim carries its citation; a name
without an author must be impossible to miss. And if a shipped name proves wrong, the agent does
not rename on its own initiative — fixing a brand mistake is a brand decision too.

## Step 1. Pre-check the environment (don't release on a dirty/broken tree)

```bash
git status --short          # tree must be CLEAN (except gitignored artifacts)
git branch --show-current   # the release branch (e.g. main)
git pull --rebase           # so the push is fast-forward
gh auth status              # gh logged in (needed for the GitHub Release)
```
If the tree is dirty — commit/sort it out first (`/skill:pause` or your commit tool).

If the project keeps a **truth↔mirror pairs registry** (`AGENT_GUIDE.md` → Document & text
hygiene), run every row's check command now — a release shipped over a drifted pair pins the drift
into the delivery. Red row = stop and reconcile before proceeding.

## Step 2. Refresh README (all languages)

Bring `README.md` in line with reality: phase status, working features, instructions. If bilingual, keep
both languages in sync. Don't invent — reflect only what's actually done and verified (cross-check
`STATUS.md` and the closed `bugs/`/`ideas/` `*_DONE_*`).

**The version number also lives INSIDE images — regenerate them with a command, not by eye.** A
showcase carries its version in places no text search reaches: a caption burned into a logo or a
banner, plus the badge, the version line, the image alt text and the newest row of the version
history table. List those places once, give each a command, and run them here:

```bash
<your command that redraws the versioned image, e.g. node tools/build-logo-title.mjs>
```

Then OPEN the image and read the caption — a render is judged by eyes. Paid for in the field on
this framework's own origin: release 2.3 shipped to GitHub carrying a logo that still said
version 2.2, and a README still on the previous version, because nothing could redraw the caption
and nobody opened it.

**And the MEANING of a code name is asked of the owner, never derived from the name itself.** If
the showcase explains what the version's name means, quote the owner's word for that meaning (an
interview, the decision journal, a chat message). No such word — either ask one pointed question
or don't explain the name at all; a neutral framing is legitimate. Paid for in the same session: a
name was read as a plausible-sounding metaphor, and the guess spread through both language halves
of the release notes as paragraphs and headings while every showcase guard stayed green.

**The README and the release notes are the OWNER'S artifacts — the showcase they sign.** So if the
project has a voice portrait (`AUTHOR_STYLOMETRY.md`, `/skill:owner-voice`), OPEN it now and run its
self-check before handing the text over; no portrait, no obligation, and its absence never reddens
the release. A DRAFT portrait (thresholds unmet, no blind test passed) is written BY, never rewritten
FROM: rewrite mode does not start from a draft. Either way the verdict "this sounds like me" belongs
to the owner — the taste class is never judged by the agent (`TESTING_FRAMEWORK.md`).

**Being the owner's artifacts does NOT put provenance marks into them** (`AGENT_GUIDE.md` →
provenance marks, the showcase exemption): `README` and the release notes ship as-is, so they never
carry `[AI]…[/AI]`. Their acceptance queue is the owner's PROOFREADING, and it is just as mandatory —
file the request as homework and say plainly, in the release report, that the showcase text is not
yet proofread if it is not.

**The showcase is judged by a MACHINE, not by memory.** The storefront rules live in
`AGENT_GUIDE.md` → "The storefront — text a stranger reads": no text about the document itself, no
excuses next to a number, no hint of a backstage, no denial undermining a figure, no calque, no
impersonal voice in a procedure, no internal label as a table row name, no estimate range wider
than its source, no internal build command shown as proof, no instruction the human cannot execute
(a flag the AGENT passes is not something the reader can "add"), and the two language halves must
match in skeleton.
Check the proposed README wording against the repository and test results. Preserve the Russian interface language.

## Step 3. Regenerate rendered docs

Read the rendered Markdown preview of changed documents. This fork has no separate release artifacts.

## Step 4. Control build (before the release)

Run `npm --prefix server run build` and `npm --prefix app run build` separately. For the Codex adapter run `npm --prefix server run test:codex` as well. Keep generated output out of Git.

## Step 4.5. Judge pass — MANDATORY adversarial verification before publishing

Run `/skill:fable-judge` over the release candidate's own claims: every statement in the README/notes about
what works is re-run or re-opened (build, self-checks, artifact list, versions, links), and the change
set is diffed against the release's declared scope. The verdict must be **VERIFIED**, or **VERIFIED WITH
CAVEATS** with every caveat explicitly carried into the release notes. **REFUTED blocks the release** —
fix and re-judge before proceeding. (A release is the one artifact whose false claims the whole world
downloads.)

## Step 5. Commit the doc/build changes (before the release)

Commit the README/docs updates so the `release: X.Y` commit is a clean version bump: run
`git add each path you mean to ship by name — new, changed, deleted, and both names of a move (git status --short lists them; never -A) — check the staged set with git diff --cached --stat, then git commit -m "<msg>", then git push — each its own tool call` with `<msg>` = `docs: README for release X.Y`.

## Step 6. Publish (after the human's confirmation)

Stop here. The original author owns the release process. The only allowed handoff is an explicitly requested pull request.
