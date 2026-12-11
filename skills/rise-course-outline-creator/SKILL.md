---
name: rise-course-outline-creator
description: "Turn SOPs, job aids, SME transcripts and other sources into an evidence-based Rise 360 course outline with Rise block specs. Every claim traces to a source; gaps are flagged, not filled."
---

# Rise 360 Course Outline Creator

Turns a pile of source material into an Articulate Rise 360 course outline a client can review and a Rise developer can build from.

The central discipline: **every statement in the outline traces to a source, and anything that doesn't is flagged rather than invented.** Instructional designers get into trouble by filling gaps with plausible-sounding content. This skill is built to prevent that.

## Workflow

1. Inventory and read **all** source material — see `references/source-review.md`
2. Build the evidence base: what's verified, what conflicts, what's missing
3. Decide what belongs in the course vs. job aids vs. video
4. Write the outline — see `references/outline-format.md`
5. Deliver as a Word document — see `references/docx-build.md`

Confirm scope with the user before writing (step 4). Ask how long they have to review it. That answer sets the length more than anything else.

---

## Phase 1 — Read everything

Do not start writing until every source has been opened. Skipping one file is the most common and most damaging failure in this work; a single SME transcript can invalidate half an outline built from SOPs alone.

Read `references/source-review.md` before touching the files. It covers file-format traps, extraction commands, and the reading order that surfaces contradictions fastest.

**Never skip a transcript, meeting note, or recorded call.** They describe what is actually happening. SOPs describe what someone intended at the time of writing, which may be years stale.

---

## Phase 2 — Build the evidence base

Sort every claim into three buckets and keep the labels visible in working notes:

- **Verified** — stated explicitly in a named source. Safe to build on.
- **Partial** — supported but incomplete, or true in some contexts and not others.
- **Assumed** — your inference. Not in any source. Must be flagged for client confirmation.

Then do three specific checks:

**Hunt for conflicts between sources.** When two documents disagree, that is a finding worth more than anything you would have written on your own. Compare SOP recommendations against job aids, and both against what the SME describes as current practice. Flag the conflict, say which source appears current and why, and state what the conflict blocks.

**Verify terminology against the authoritative document.** Governing documents (bylaws, charters, governance manuals, policy) beat everything else on what a term means. Check them before putting an organisation's own vocabulary into learner-facing content. Getting a client's internal terms backwards is a credibility problem that is entirely avoidable.

**Note what no source covers.** Gaps are findings. If a topic the SME calls the top support issue appears in no SOP, say so — that is documentation work the client may not know they need.

---

## Phase 3 — Decide the split

Sort content into the right vehicle before writing lessons. Putting procedure into a course is the most common structural mistake, because step-by-step content dates the moment the interface changes and differs by permission level.

| Vehicle | Carries | Test |
|---|---|---|
| **Course** | Why it matters, how the pieces connect, what each decision causes, who does what and when to escalate | Would this still be true if the interface changed? |
| **Video** | A specific task, performed in the moment of need | Does a large share of the audience do this, or do it rarely enough to forget and get wrong at cost? |
| **Job aid / SOP** | Reference detail, edge cases, full step sequences | Would someone read this at a desk rather than mid-call? |

**Videos earn their place by evidence, not by symmetry.** Rank candidates against what the SME says generates support tickets. A concept video that restates a block already in the course is waste — cut it and say you cut it.

Where a task already has a written guide, a video is not automatically duplication: the written guide serves someone at a desk, the video serves someone on a call. But say so explicitly and name which to cut if scope tightens.

---

## Phase 4 — Write the outline

Follow `references/outline-format.md` exactly. It has the section order, the objective rules, the block-table format, and worked examples.

Two judgement calls that come up every time:

**Perspective.** Default to neutral third person — the course describes what each role does and is responsible for rather than speaking to one of them. Only write to a specific audience when the client has explicitly asked for it. Second person ("your team", "your branch") quietly excludes everyone else in the audience.

**Interactives.** Propose a custom HTML interactive only when a native block genuinely cannot produce the behaviour, and name the block it replaces and why it falls short. One or two per course, maximum. Conditional logic, computation, and accumulated state justify HTML; a decision tree with fixed feedback at each node does not — that is a Storyline scenario. Include a paste-ready build prompt so the interactive can be built without re-deriving the logic, and specify accessibility requirements in it.

---

## Phase 5 — Deliver

Word document by default, built with `docx` in Node using `assets/docx-styles.js`. See `references/docx-build.md` for the build pattern, the render-and-check loop, and how to swap the palette.

Always render to image and look at every page before presenting. Column widths that wrap numbers, labels too light to read against their fill, and tables that break across pages are invisible in code and obvious on the page.

---

## Standing rules

**Right-size to the review, not to your research.** Ask how long the client has. Ten minutes means one to three pages. Thirteen pages of persona analysis for a ten-minute meeting is a failure regardless of quality. When in doubt, go shorter — it is easier to expand on request than to make someone cut.

**One idea, one document.** When content will be reviewed on a different cycle or governs more than one course, it belongs in its own document, cross-referenced by name. Never restate it in both — duplication guarantees the two versions drift.

**Flag, don't fill.** An open-items section with four real questions is worth more than four paragraphs of confident invention. Mark what blocks the build versus what can follow.

**Ask before expanding.** If a request could reasonably produce two pages or twenty, produce the smaller one and offer the larger. Swinging between extremes wastes the reviewer's time in both directions.

**Match the client's visual conventions when they exist.** Check source material for a brand palette or style guide. Use the client's colours; skip logos unless asked.

---

## Common failure modes

These are drawn from real projects. Each one shipped before it was caught.

| Failure | What it looks like | Prevention |
|---|---|---|
| Unread source | An outline built from SOPs while a transcript in the same folder contradicts it | Inventory and open every file before writing |
| Invented roles | A responsibility matrix assembled from document header fields | Only state ownership a source states; flag the rest |
| Terminology inversion | Using a client's internal terms backwards in their own materials | Verify against governing documents |
| Concept-video padding | Videos that restate blocks already in the course | Every video maps to a task, ranked by support evidence |
| Procedure in the course | Click-level steps inside lessons | Course carries reasoning; links out for steps |
| Scope ballooning | Thirteen pages for a ten-minute review | Ask the review duration first |
| Silent duplication | Audience described in both the outline and its companion document | Cross-reference by name, state it once |
