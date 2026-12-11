---
name: rise-browser-build
description: "Build a Rise 360 course by driving the Rise editor in a browser from an approved storyboard. Covers autosave races, element targeting, text replacement and placeholder cleanup."
---

# Building a Rise 360 Course in the Browser

There is no Rise authoring API. Building means driving the Rise editor through browser
automation. It works, but Rise fights it in specific, repeatable ways. This skill is the
record of those ways, measured against a live build.

**Companion skills:** `rise-storyboard-handoff` turns an approved storyboard into the block-by-block
build spec this works from. `rise-360` holds the block catalogue. Read the storyboard in full before opening a browser.

## Before opening a browser

### 1. Check the AI tier first

Open the block library and look for **Magic text import**. If it is available, use it:
it converts pasted text into structured Rise blocks while keeping the original wording,
and covers most block types a storyboard uses. It replaces the majority of this skill.

If it returns *"There's a new Articulate. Your org hasn't added it yet,"* the account is
on a non-AI plan. The AI block tools in the shortcut bar are gated the same way. Proceed
block by block.

### 2. The human must close the lesson

Rise has real-time collaborative editing. If the person has the same lesson open in their
own window, Rise shows a modal — *"[Name] is editing [Lesson]"* — and **blocks the
automation entirely**. The modal also blocks script injection, so browser tools stop
returning useful results and time out instead. This presents as a hung page, not as a
permissions error.

Ask the person to close the lesson or navigate their window back to the course outline
before starting. Do not click the take-over option: it ejects their session mid-edit.

### 3. Set expectations on cost

Measured on a real build: **~4 browser calls per simple text block**, **~6–8 per accordion
item**. A 50-block course is 300+ calls. Say so before starting rather than after.

Blocks needing media the storyboard marks `[PLACEHOLDER]` **cannot be completed** — there
is no asset to upload. Insert the empty block to hold the position and report it.

## Element targeting

| Target | Lifetime | Use |
| --- | --- | --- |
| Shortcut-bar refs (`find`) | Survive block inserts; die after major DOM churn | Repeated inserts of the same type |
| Block library refs | **Die on category switch** | One category's inserts only |
| Canvas coordinates | Valid until anything above changes height | Filling fields |

Re-run `find` after any failed ref. A stale ref returns *"No element found with
reference"* and stops the batch safely — it does not corrupt anything.

**Verify with the Manage blocks sidebar, not canvas screenshots.** It lists every block in
order in one view. It is the cheapest and most reliable way to confirm block count and
sequence.

**Prefer `find` over `screenshot`.** Screenshots dominate token cost in browser work and
that cost does not shrink on a cheaper model. Screenshot only when position genuinely
matters; use `find` to locate anything named.

## Text entry — the failure modes

### Never batch multiple records in one burst

Typing six lesson titles with newlines between them **outran Rise's autosave and merged
three of them into a single title**. Rise shows "Processing…" after each record; typing
through it loses the boundary.

One record per action, with `wait` 2s after typing and 3s after a structural change.

### `cmd+a` is unreliable and destructive

Two distinct failures observed:

- In the **course title** field it inserted a literal `a` at the start of the existing title
  instead of selecting it.
- In an **accordion body** it did not select at all; the replacement text was inserted
  into the middle of the existing placeholder.

Do not use it.

### `triple_click` selects ONE paragraph

Fine for single-paragraph fields: block headings, lesson titles, statement text, accordion
labels. **Fails silently on multi-paragraph placeholders** — it replaces the first
paragraph and leaves the rest, producing copy that runs from real text into lorem
mid-sentence.

### The reliable multi-paragraph replacement

```
left_click   (start of the field)
key          Home
key          shift+Down   repeat 8
key          shift+End
type         <replacement>
```

This selects the whole field regardless of paragraph count. It also **removes any default
image inside the field**, which is exactly what is wanted in accordion items.

Use repeat 8 as a default; raise it for longer placeholders. Over-selecting is harmless
because the selection stops at the field boundary.

## Structure

### Adding lessons

The **"Insert new lesson" button inserts above the current position**, not at the end. It
also discards text typed into the field it creates if focus moves.

To append a lesson reliably:

```
triple_click (last lesson title)
key          End
key          Return
wait         2
type         <lesson title>
wait         3
```

### Fixing a broken outline

When titles merge or land out of order, **correct the titles in place and append the
remainder**. Do not attempt drag-reordering — it is the most fragile interaction in the
editor and there is no undo you can rely on.

### Filling blocks

Insert every block for a lesson first, verify the sequence in Manage blocks, then fill
**bottom-up**. Editing a block changes its height and shifts everything below it; working
upward means the coordinates of blocks still to be filled never move.

## Rise inserts placeholder content — clean it up

Every block arrives populated. Left alone, a client's course fills with stock imagery.

| Block | Default content |
| --- | --- |
| Video | Stock footage (an aerial beach clip) |
| Text on image | Stock photo plus placeholder overlay copy |
| Accordion | Three items, each with lorem body **and a stock photo** |
| Paragraph / Statement / headings | Lorem copy |

Accordion images are removed by the multi-paragraph selection pattern above. A Video
block's stock clip cannot be removed without uploading a replacement — report it rather
than leaving it unmentioned, because a stock beach video in a corporate course reads as
intentional to a reviewer.

**Do not click an image to select it** — it opens a lightbox. Press Escape to close.

## What building reveals about the storyboard

Two defect classes only surface at build time. Feed them back into the storyboard.

1. **A block carrying a heading must be `Paragraph with heading`.** Rise's `Paragraph`
   block has no heading field. A storyboard entry labelled `Paragraph` with a header
   cannot be built as specified.
2. **Lead-in and summary lines need their own blocks.** Rise's Accordion, Tabs, Process
   and Labeled Graphic blocks have a header and items — no description field. A storyboard
   that requires a lead-in above and a summary below must allocate a `Paragraph` block for
   each, or the manifest will not match what gets built.

## Dialogs to avoid

Do not trigger browser modals. Rise's own modals — the collaborative lock, the upgrade
notice, the image lightbox — block script injection and present as a hung page. If tool
calls start timing out, suspect a modal before suspecting the network, and take one
screenshot to confirm.

## When to stop

Stop and report rather than grinding when:

- The same action fails twice.
- A recovery would risk existing content (drag-reorder, take-over, forced navigation).
- You are degrading content rather than improving it. Two bad replacements in a row means
  the selection method is wrong — change it, do not retry.

Report the block count completed, what remains, and the measured call cost. That number is
the deliverable when the question is whether to automate this at all.