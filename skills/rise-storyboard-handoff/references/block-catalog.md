# Rise 360 Block Catalog

Block names and the fields a storyboard must supply for each. Use the exact names in the
**Block** column when labelling a build spec.

**Character limits are not listed as verified.** Rise has removed or changed limits on
several blocks over time. Where copy looks long, flag it as "verify in Rise". Do not report
it as a violation.

## Fields every block needs

| Field | Applies to |
| --- | --- |
| Block type (exact name) | All |
| Lead-in line | Accordion, Tabs, Process, Flashcard, Sorting, Timeline, Labeled Graphic, Scenario, Custom Block |
| Summary line | Same list as lead-in |
| Alt text | Any block containing an image |

Accordion, Tabs, Flashcard, Sorting, Timeline and Labeled Graphic hold a set of items and
nothing else. Their lead-in and summary need **separate Paragraph blocks** above and below.
Process carries its own intro and summary.

## Text

| Block | Required fields |
| --- | --- |
| Paragraph | Body |
| Paragraph with heading | Heading, body |
| Paragraph with subheading | Subheading, body |
| Heading | Heading text |
| Subheading | Subheading text |
| Two column | Left body, right body |
| Table | Column headers, rows, stated row count |
| Statement | Statement text (name the variant, e.g. Statement A–D, if the storyboard specifies one) |
| Note | Note text |
| Quote | Quote, attribution (optional) |
| List | Items (numbered, bulleted or checkbox; state which) |

## Interactive

| Block | Required fields |
| --- | --- |
| Accordion | Item count; per item: title, body |
| Tabs | Tab count; per tab: label, body |
| Process | Intro title and text; step count; per step: 2–5 word title, body; summary title and text |
| Flashcard (grid or stack; state which) | Card count; per card: front, back |
| Timeline | Event count; per event: date, title, description |
| Sorting | Category names; items per category |
| Labeled Graphic | Image file, alt text, marker count; per marker: title, body |
| Scenario | Character, scenes in order, per response: text, feedback, next scene |
| Button | Button label, destination or URL, optional lead-in text |
| Button stack | Per button: label, destination |
| Continue | Completion type (none, complete block above, complete all above) |

## Knowledge Check blocks

Matching and Fill in the Blank exist both as Knowledge Check blocks and as Quiz lesson
question types. Confirm which the storyboard means.

| Block | Required fields |
| --- | --- |
| Multiple Choice | Question, choices, correct answer marked, feedback per storyboard convention |
| Multiple Response | Question, choices, all correct answers marked, feedback |
| Fill in the Blank | Question, acceptable answers, feedback |
| Matching | Pairs, feedback |

## Media

| Block | Required fields |
| --- | --- |
| Image (centered, full width, image & text, text on image) | File name, alt text, caption if any, body text where the variant has one |
| Banner | File name, alt text, overlay text if any |
| Gallery (carousel, grid) | Image count; per image: file name, alt text, caption |
| Audio | File name, transcript |
| Video | File name or URL, captions file, transcript |
| Embed | URL, title |
| Attachment | File name, description |

## Other

| Block | Required fields |
| --- | --- |
| Storyline | Storyline block file name, what it does, whether it reports to the LMS |
| Code snippet | Language, code |
| Bar, Line or Pie chart | Chart title, labels, values |
| Divider / Numbered Divider / Spacer | None (Numbered Divider: number) |
| Custom Block | Template name or blank canvas, canvas width (920 / 760 / 520 px), content mapped to the template's fields, alt text for meaningful objects |

## Accessibility flags

- **Sorting** is drag-and-drop and is not screen-reader accessible. Flag it when the project
  has an accessibility requirement.
- **Custom Block** is fixed-canvas and does not reflow. Flag it for mobile and 400% zoom testing.
