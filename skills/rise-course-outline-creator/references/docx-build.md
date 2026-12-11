# Building the Word Document

Build with the `docx` Node library using `assets/docx-styles.js`. Verify `require('docx')` resolves before starting.

## Setup

```bash
mkdir -p build && cp <skill>/assets/docx-styles.js build/common.js
```

Write a build script in the same directory that requires `./common.js`, assembles an array of children, and packs the document.

## What docx-styles.js provides

| Helper | Use |
|---|---|
| `titleBlock(title, subtitle, metaPairs)` | Title, subtitle with accent rule, metadata lines |
| `H1 / H2 / H3` | Headings; H1 carries an accent underline |
| `P(text, opts)` | Paragraph |
| `RP([{t, bold, italics, color}], opts)` | Mixed-format paragraph |
| `bullet / bulletRich / numbered` | Lists |
| `table(widths, headerRow, bodyRows, opts)` | Table with header fill and banded rows |
| `callout(title, lines, fill, barColor)` | Left-bar callout box |
| `spacer(h)` | Vertical space |
| `docOptions(children, footerText)` | Page setup, numbering, footer with page numbers |

Colour constants are exported. Reassign them at the top of the module to change palette.

## Layout rules

**Page width.** Letter with 1-inch margins gives **9360 DXA** of usable width. Column widths must total exactly this or tables will not align with each other.

**Number columns need 480 DXA minimum.** At 420 or below, two-digit numbers wrap to a second line. This is the single most common layout defect.

**Body text 21 half-points (10.5pt); table text 18–19.** Drop table text to 18 for wide tables with many columns.

**Text on coloured fill must stay readable.** Anything lighter than roughly `#6E6E6E` on a light fill fails. Check it on the rendered page rather than reasoning about the hex value.

**Colour must not be the only signal.** If rows or tiers are colour-coded, they also carry a number or a label.

**Don't colour-code sequences.** Numbered steps already convey order — giving each step a different colour adds noise and makes the palette harder to distinguish. Use one colour for the set.

## Palette

Default to the client's brand colours where the source material contains a style guide or palette image. Use a dark shade for headings, a mid shade for rules and table headers, a light tint for fills.

```js
const HEADING = '1A5632';  // dark
const ACCENT  = '339933';  // mid — rules, table headers
const LIGHT   = '6FBF6F';  // light — tertiary bands
const TINT    = 'F1F7F1';  // fill
const GREY    = 'C8C8C8';  // borders
```

No logos unless the user asks for them. Client and vendor names in the title block and footer are expected, not branding.

## Render and check — required

Never present a document without looking at every page.

```bash
node build.js
soffice --headless --convert-to pdf out.docx
pdftoppm -jpeg -r 75 out.pdf pg
```

Then view each `pg-*.jpg`. Check for wrapped numbers in narrow columns, unreadable light text, tables split awkwardly across pages, orphaned headings, and page count against the stated review time.

Fix and re-render until clean. Copy to the output directory and present only after that.

## Keeping companion documents in sync

When a deliverable is split across documents, one is the master for each shared topic. Cross-reference by document name and version rather than restating content. When the master's name or version changes, grep the companion for stale references:

```bash
grep -n "<old doc name>\|companion" build-script.js
```

## Versioning

Increment the version on every substantive change and carry it in the title block and footer. Remove superseded files from the output directory so the user is never choosing between versions.
