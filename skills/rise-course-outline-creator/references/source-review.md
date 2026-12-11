# Source Review

How to read a source set completely and get the most out of it. Read this before opening any files.

## 1. Inventory first

List every file and check its **real** format before trusting the extension. Extensions lie more often than you would expect.

```bash
ls -la <dir> && for f in <dir>/*; do echo "$f :: $(file -b "$f" | cut -c1-70)"; done
```

Traps seen in the wild:

| Looks like | Actually is | How to read it |
|---|---|---|
| `.pdf` | Zip archive of per-page `.jpeg` + `.txt` | `unzip -q file.pdf -d out/`, then read the `.txt` files |
| `.docx` | Plain UTF-8 text | `cat` it directly |
| `.docx` | Real OOXML | `unzip`, parse `word/document.xml` |
| `.pdf` | Real PDF | `pdftotext -layout` |

Extract real `.docx` text with:

```bash
python3 -c "
from xml.etree import ElementTree as ET
W='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
t=ET.parse('word/document.xml').getroot()
for p in t.iter(W+'p'):
    s=''.join(n.text or '' for n in p.iter(W+'t')).strip()
    if s: print(s)
"
```

Visio (`.vsdx`) is a zip; shape text lives in `visio/pages/page*.xml` under the `Text` element. Swimlane labels tell you which actors a process map names — usually less specific than you hope.

Spreadsheets often carry the curriculum plan, audience column, priority flags, and source-to-topic mapping. Read every sheet, not just the first.

Images may be style guides, palettes, or screenshots. Open them.

## 2. Reading order

Read in this order. It surfaces contradictions fastest, because each layer tests the one before it.

1. **Transcripts, call notes, meeting recordings.** What is actually happening now, what generates support tickets, what people get wrong. Highest value, most often overlooked.
2. **Governing documents** — bylaws, charters, governance manuals, policy. Authoritative on terminology and structure.
3. **Manuals and handbooks.** Organisational structure, department remits, process context.
4. **SOPs and job aids.** Procedure. Check dates and version numbers; assume staleness until confirmed.
5. **Process maps.** Sequence and actors, usually at low specificity.
6. **Step-by-step guides and screen recordings.** Confirm current interface state.
7. **Curriculum plans and content inventories.** What has already been scoped or committed.

## 3. What to pull from each source

As you read, collect:

- **Current practice** — what people actually do, especially where it differs from documentation
- **Pain points** — what generates support tickets, what gets asked repeatedly, what people forget
- **Named roles and remits** — who owns what, in the source's own words, quoted exactly
- **Terminology** — the organisation's internal vocabulary and its authoritative definition
- **Escalation paths** — how a problem travels between levels or teams
- **Recommended settings and configurations** — and which source recommends them
- **Existing assets** — recordings, decks, reports that already exist and could reduce build effort
- **Timing and seasonality** — when the audience is busy, when the content is needed

## 4. Mining a SME transcript

Transcripts repay close reading more than any other source. Look specifically for:

- **"The most common issue is…"** — this ranks your video priority list
- **"I always tell them to…"** — this is a practice that belongs in the course
- **Anything described as outdated, broken, or about to change** — invalidates source documents
- **Offhand mentions of existing assets** — "I recorded a session once" is a build shortcut
- **Descriptions of variation** — "some do it this way, others don't" means the content cannot assume either
- **Statements of programme goals** — "we want to stop doing X one-to-one" is the design brief

Quote the transcript exactly in working notes. Paraphrase drifts, and precision matters when you are about to tell a client their SOP is wrong.

## 5. Build the conflict list

Before writing, list every place two sources disagree. For each:

- What each source says, quoted
- Which appears current, and the reason
- What the conflict blocks in the outline

A conflict between a recommended setting and current practice is not a nuisance. It is often the single most useful thing you deliver, because it means some of the client's documentation is actively misleading their staff.

## 6. Note the gaps

Write down every topic the SME treats as important that appears in no document. These belong in the outline's open items, and they frequently indicate documentation work the client has not yet scoped.
