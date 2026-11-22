# Outline Format

The output structure. Follow the section order; drop sections that don't apply rather than padding them.

## Section order

1. Title block
2. Scope — in scope / out of scope
3. What the source review changed *(only when sources conflict or a SME interview shifted the design)*
4. Learning objectives
5. Course structure table
6. Lesson detail
7. Assessment
8. Video library
9. Custom interactives *(only if proposing any)*
10. Assets needed
11. Open items

---

## 1. Title block

Course title, subtitle, then a short metadata list: prepared for, prepared by, version, date, format, audience. One line each.

Follow it with a short callout stating how the deliverables divide — what the course carries versus what the videos and job aids carry. This sets the reviewer's expectations before they hit the lesson detail and prevents "where are the steps?" feedback.

## 2. Scope

Two bulleted lists, **In scope** and **Out of scope**. Out of scope is the more useful of the two — it is where you record that step-by-step instruction lives elsewhere.

## 3. What the source review changed

Include when the source review produced findings that altered the design. A two-column table: topic, then finding and consequence. Name the lesson each finding lands in.

This section is where conflicts between sources go. It is also where you record existing assets worth requesting from the client.

## 4. Learning objectives

Three to six. More than six means the course is doing too much.

Each begins with an observable action verb: explain, trace, identify, describe, determine, connect, distinguish, select.

Never use *understand*, *know*, *learn*, *be aware of*, or *appreciate* — they cannot be assessed.

Each objective maps to exactly one lesson, and every lesson maps to an objective. If a lesson has no objective, cut it or write one.

**Examples:**

> Trace a work order from request through closeout, and identify what must be true at each stage before the next can start.

> Connect each configuration decision — service types, pricing rules, scheduling, permissions, and billing — to what a customer actually experiences.

Both name the content and the cognitive action. Neither could be satisfied by reading passively.

## 5. Course structure table

Columns: number, lesson, focus, time, objective. One row per lesson plus the assessment. State total seat time below it.

Target 5–8 minutes per lesson for microlearning. State plainly that each lesson stands alone and can be assigned individually — that is what makes partial pathways possible without building variants.

## 6. Lesson detail

One block table per lesson, preceded by a one-sentence **Point of the lesson** and followed by a **Links out to** line naming the SOPs, job aids, and videos.

Block table columns: **#**, **Block type**, **What it contains**.

Number blocks by lesson (1.1, 1.2, 1.3). Name the actual authoring-tool block type, not a generic label. For Rise 360: Text, Image, Process, Tabs, Accordion, Flip Cards, Labeled Graphic, Sorting Activity, Scenario, Knowledge Check, Quiz, Statement, Button, Code Block, Custom Block.

In the content column:

- Say what goes in the block, not how to write it
- Prefix `SCREENSHOT NEEDED` or `VISUAL` where an asset is required
- Note `ALT TEXT REQUIRED` on every image and graphic block
- Flag accessibility risks in caps — e.g. `ACCESSIBILITY CHECK REQUIRED`
- Note the fixed-canvas constraint on Custom Blocks with target widths
- Where content is blocked by an open item, say `CONTENT HELD` and name the item

**Example row:**

> | 3.3 | Custom Block (beta) — Cause and Effect | VISUAL. Setting → customer experience, four pairs: pricing rule not activated → wrong price quoted / service area not mapped → booking refused / time slot disabled → cannot be selected / confirmation setting off → no reminder sent. |

State once, at the top of the lesson detail section, that lead-in lines, summary lines, alt text, and character-limit checks are written at the storyboard stage. That keeps the outline reviewable without committing to copy.

## 7. Assessment

Question count, pass mark, attempts, tracking, and permitted question types. State the blueprint — how many questions per objective — and the prohibition on click-level or field-name recall. Include two or three sample stems so the reviewer can calibrate difficulty.

## 8. Video library

Split **Core** and **Second wave**. Table columns: ID, title, length, why it earns a video.

Rules:

- Title as the task someone would search for, not as a topic
- Length in seconds, 60–180
- The justification column must reference evidence — support volume, SME statement, consequence of error. "Useful background" is not a justification
- State production standards once: screen recording with callouts, captions, transcript, chaptered over two minutes, no reference to the surrounding course so each works standalone
- Where a video overlaps an existing written guide, say so and name which to cut if scope tightens

## 9. Custom interactives

Only when proposing one. For each: placement, why a native block cannot do it (name the block), why the alternative authoring tool is not a better fit, why it is worth building, and a paste-ready build prompt.

The build prompt should specify: single file, no external libraries, the controls, the exact outcomes to encode, accessibility requirements (real form controls, ARIA live region, keyboard navigation, visible focus, reduced-motion support, contrast, meaning not carried by colour alone), no browser storage, and an instruction to invent nothing beyond the stated outcomes.

Also record what you considered and rejected, with the reason. It shows the bar was applied rather than assumed.

## 10. Assets needed

Grouped lists: screenshots, custom diagrams, custom blocks with canvas dimensions, video shot lists and sandbox data, interactives, and anything requested from the client. Specific enough to scope from.

## 11. Open items

Numbered table: item, effect. Order by whether it blocks the build. State plainly which items must resolve before development and which can follow.

Each item should name the lesson or video it affects. An open item with no consequence attached is a note, not an open item.
