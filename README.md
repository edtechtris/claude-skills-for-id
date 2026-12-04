# Claude Skills for Instructional Design

Seven [Claude skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) that take a course from raw source material to a Rise 360 build spec a developer can follow, plus the software screen captures that go in it. Each skill turns a piece of instructional design judgment into rules Claude follows every time.

I built these for my own consulting work and use them on real client projects. Client details have been removed.

## The problem these solve

Ask a general AI model for a course outline or a quiz and you get something that looks finished but isn't:

- Gaps in the source material get filled with plausible invented content.
- The correct answer is the longest option, and the wrong ones are obviously absurd.
- Required fields are missing, so a developer has to go back to the designer.
- The tool's limits (block types, import formats, autosave behavior) are ignored.

These skills set rules against each of these problems: trace every claim to a source, flag gaps instead of filling them, check option length and plausibility, and validate against what the authoring tool can actually build.

## The skills

| Skill | What it does | Type |
| --- | --- | --- |
| [course-outline-creator](skills/course-outline-creator) | Reads every source (SOPs, job aids, SME transcripts, process maps), sorts claims into verified, partial and assumed, finds conflicts between sources, and writes an outline a client can review in the time they have. | Design |
| [scenario-design](skills/scenario-design) | Picks the simplest scenario structure that fits the goal (from 11 options) and writes choices a reasonable person might actually make. | Design |
| [knowledge-check-writing](skills/knowledge-check-writing) | Matches question type to what the job requires, writes plausible distractors with no length tells, and writes feedback that explains why. | Design |
| [rise-storyboard-handoff](skills/rise-storyboard-handoff) | Converts an approved Word storyboard into a block-by-block build spec. Copy stays verbatim. Missing fields are marked, never invented. | Build |
| [screen-capture-best-practices](skills/screen-capture-best-practices) | Has Claude work the software and build the screen capture: setup questions, script and source content first, then a short sample to adjust before the full capture. Covers pacing, typing, cursor effects, blur and sharpness. | Build |
| [rise-360](skills/rise-360) | Rise 360 reference: block catalog with required fields, accessibility, custom blocks, limitations and workarounds. | Reference |
| [storyline360](skills/storyline360) | Storyline 360 reference: triggers, variables, layers, branching, visual design, JavaScript, LMS publishing. | Reference |

## How they fit together

```mermaid
flowchart LR
    A[Source material<br/>SOPs, job aids,<br/>SME transcripts] --> B[course-outline-creator]
    B --> C[scenario-design]
    B --> D[knowledge-check-writing]
    C --> G[Approved Word<br/>storyboard]
    D --> G
    G --> H[rise-storyboard-handoff]
    H --> I[Build spec +<br/>issues list]
    J[rise-360 / storyline360<br/>tool reference] -.-> H
```

The design skills work with any authoring tool. The handoff skill is specific to Rise 360.

## Design principles

These rules show up across the skills:

1. **Read everything first.** An SME transcript can invalidate an outline built from SOPs alone. The skills require every source to be opened before writing.
2. **Flag, don't fill.** A missing field becomes `[MISSING: field]`. An unsupported claim becomes an open item. A short list of real questions is worth more than confident invention.
3. **Right-size to the reviewer.** Ask how long the client has to review. Ten minutes means one to three pages.
4. **Ask only what's missing.** Each design skill has a question bank and asks at most three questions, only where the answer isn't already in the content.
5. **Check before delivering.** Every skill ends with a self-check: count option lengths, confirm each decision point earns its place, verify terms against the source.
6. **Respect the tool.** The handoff skill maps every block to its exact Rise name and required fields, and flags blocks that aren't accessible.

## Examples

The [examples](examples) folder shows sample output written to each design skill's rules, using a fictional warehouse safety topic:

- [Scenario: forklift pre-shift inspection](examples/scenario-design-sample.md)
- [Knowledge check: forklift pre-shift inspection](examples/knowledge-check-sample.md)

## Install

**Claude app (claude.ai, desktop, mobile)**

1. Download or clone this repo.
2. Zip a single skill folder, for example `scenario-design/`, so the folder itself is at the top level of the zip.
3. In Claude, go to **Customize > Skills**, click **+**, then **Create skill > Upload a skill**, and choose the zip.
4. Turn the skill on. Code execution and file creation must be on in **Settings > Capabilities**.

**Claude Code**

Copy the skill folders into `~/.claude/skills/` (all projects) or `.claude/skills/` (one project).

Each skill works alone. Install only the ones you need.

## About

I'm Tristia Hennessey, a learning strategist with 10+ years of training and change management experience at Fortune 500 companies. I set up generative AI workflows for learning teams, from prototyping to agentic course creation. I'm a Microsoft Certified AI Transformation Leader, a 3x ATD author, and the winner of eight industry awards, including two peer-voted DevLearn DemoFest wins.

- Website: [edtechtris.com](https://www.edtechtris.com)
- LinkedIn: [linkedin.com/in/tristiav](https://www.linkedin.com/in/tristiav)

## License

Public domain ([The Unlicense](LICENSE)). Copy, change and use these for anything. No credit needed.

Articulate, Rise 360 and Storyline 360 are trademarks of Articulate Global, LLC. This project is not affiliated with or endorsed by Articulate.
