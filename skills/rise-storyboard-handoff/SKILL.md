---
name: rise-storyboard-handoff
description: "Convert an approved .docx storyboard into a block-by-block Rise 360 build spec. Transcribes and validates only: copy stays verbatim and missing fields are flagged, never invented."
---

# Rise 360 Storyboard Handoff

Turns an approved .docx storyboard into a Rise 360 build specification.

## What this skill is and is not

**It is a transcription and validation tool.** The storyboard copy is already approved.
Move it into build order, map it to real Rise block types, check every required field is
present, and flag what is missing.

**It is not an authoring tool.** Never rewrite, tighten, expand, improve or paraphrase
storyboard copy. Never invent a lead-in, a distractor, a feedback line or alt text that
is not in the source. Missing content is reported, not filled in.

There is no public Rise 360 authoring API. The output of this skill is a human build
sheet, not something that writes into Rise.

## Workflow

### 1. Read the storyboard

Extract the text with a tool that preserves tables (for example `pandoc storyboard.docx -t markdown`).

Read it in full before doing anything. Storyboards commonly put block type, screen ID
and copy in table cells, so table structure must survive extraction.

### 2. Build the inventory

Before writing any output, list every unit in source order:

| # | Lesson | Screen/ID | Declared block type | Status |
|---|--------|-----------|---------------------|--------|

`Status` is one of `OK`, `RENAME`, `UNKNOWN`, `INCOMPLETE`.

### 3. Normalise block names

Map each declared type to the exact Rise block name in
`references/block-catalog.md`. Rise's UI names are specific — "Statement B", not
"statement"; "Flashcard grid", not "flip cards"; "Accordion", not "dropdown".

- Exact match → `OK`.
- Clear synonym → `RENAME`, and record both names so the author can see what changed.
- No confident match → `UNKNOWN`. Do not guess. Ask the author.

Two traps that recur:
- **Matching** and **Fill in the Blank** exist as *Knowledge Check* blocks and as *Quiz
  lesson* question types. They are not general interactive blocks. Ask which the
  storyboard means if it is not stated.
- **Sorting Activity** is drag-and-drop and is not screen-reader accessible. If the
  project has an accessibility requirement, flag it rather than silently specifying it.

### 4. Validate required fields

For each block, check the required fields listed in `references/block-catalog.md`.
Anything absent becomes a literal `[MISSING: <field>]` token in the output. Do not omit
the field and do not supply a plausible value.

Check separately, because these are the failures that actually happen:
- Every image block has alt text.
- Every Process step has a title and body.
- Every Knowledge Check has all options, the marked correct answer, and feedback if the
  storyboard's convention includes feedback.
- Every Accordion/Tabs/Timeline item has both its label and its body.
- Multi-item blocks have the item count stated, so the developer knows when to stop.

### 5. Emit two files

Write both files:

1. `<course>-rise-build-spec.md` — the build sheet. Format in
   `references/output-template.md`. One numbered entry per block, in build order,
   containing only the fields the developer types into Rise.
2. `<course>-handoff-issues.md` — every `RENAME`, `UNKNOWN`, `INCOMPLETE` and
   `[MISSING]`, each with its source location, so the author can resolve them in one
   pass.

Deliver both, build spec first.

### 6. Report

In chat: block count, lesson count, and the number of open issues. Nothing else. The
detail belongs in the files.

## Rules

1. Copy is verbatim. Preserve the author's wording, capitalisation and punctuation.
2. Preserve source order. Do not reorder blocks to improve flow.
3. One storyboard unit maps to one Rise block. Never merge two into one because the
   output reads shorter, and never split one into two without flagging it.
4. If the storyboard names a block type that does not exist in Rise, say so and stop —
   do not substitute the nearest thing on your own authority.
5. Character limits: Rise has removed limits on several blocks over time. Do not assert
   a specific limit unless it is in `references/block-catalog.md` as verified. Where a
   limit is unverified, flag long copy as "verify in Rise" rather than as a violation.
6. Media referenced by filename stays as a filename. Do not describe images you cannot
   see.

## Asking the author

Ask, rather than assume, when:
- A block type is ambiguous or absent.
- The storyboard mixes Knowledge Check and Quiz lesson questions without saying which.
- Lesson boundaries are unclear.
- Feedback, alt text or correct answers are systematically missing (one question is a
  gap; every question is a convention you need explained).

Batch the questions into a single message. Do not ask one at a time.
