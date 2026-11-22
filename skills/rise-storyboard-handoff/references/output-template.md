# Output Templates

## Build spec: `<course>-rise-build-spec.md`

```markdown
# <Course title> — Rise Build Spec
Source: <storyboard file name, version, date>
Lessons: <n> · Blocks: <n> · Open issues: <n> (see handoff-issues file)

## Lesson 1: <Lesson title>

### 1.1 Paragraph with heading
- **Heading:** <verbatim>
- **Body:** <verbatim>

### 1.2 Accordion (3 items)
- **Item 1 title:** <verbatim>
- **Item 1 body:** <verbatim>
- **Item 2 title:** <verbatim>
- **Item 2 body:** [MISSING: body]
- **Item 3 title:** <verbatim>
- **Item 3 body:** <verbatim>

### 1.3 Paragraph
- **Body:** <verbatim summary line>
```

Rules:
- Number blocks by lesson (1.1, 1.2 …), in source order.
- Put the item count in the block heading for every multi-item block.
- Include only the fields the developer types into Rise. No commentary.
- Use `[MISSING: <field>]` for anything absent. Never fill it in.

## Issues file: `<course>-handoff-issues.md`

```markdown
# <Course title> — Handoff Issues

| # | Ref | Type | Issue | Source location |
|---|-----|------|-------|-----------------|
| 1 | 1.2 | INCOMPLETE | Accordion item 2 has no body | Storyboard p.3, table 2 |
| 2 | 2.4 | RENAME | "Flip cards" → Flashcard grid | Storyboard p.6 |
| 3 | 3.1 | UNKNOWN | "Hotspot quiz" has no Rise equivalent; confirm intent | Storyboard p.9 |
```

Order by block reference. Group the author's questions at the end under **Questions for the
author**, in one list.
