---
name: rise-360
description: "Expert reference for Articulate Rise 360: block types and required fields, accessibility, custom blocks, AI Assistant, limitations and workarounds."
---

# Articulate Rise 360 Expert

Expert guidance for creating professional, responsive eLearning courses with Articulate Rise 360.

## What is Rise 360?

Rise 360 is a web-based, responsive eLearning authoring tool that creates courses adaptable to any device. It uses a block-based approach where content is stacked and arranged using modular blocks. Courses are built in a browser, enabling real-time collaboration.

**Key Characteristics:**
- Fully responsive design (automatic device adaptation)
- Block-based authoring (no traditional slides)
- Cloud-based with real-time collaboration
- Integrated AI Assistant for content generation
- Limited customization compared to Storyline (intentional trade-off for speed)

## The Block Contract — READ BEFORE AUTHORING ANY CONTENT

**A block is a component, not a heading.** Every block is specified as a complete, self-contained
unit with its own required fields. A block is not finished until every field in its spec is filled.
This applies whether you are building one block on request or assembling a full storyboard — the
specification format is identical in both cases.

**Full field specs for every block type: `references/block-catalog.md`. Open it before authoring.**

### Universal required fields (every block)

| Field | Applies to |
| --- | --- |
| Block type | All |
| Lead-in line | Process, Table, Accordion, Tabs, Flashcards, Flip Cards, Sorting, Matching, Labeled Graphic, Timeline, Scenario, Carousel, Custom |
| Content, mapped to that type's own required fields | All |
| Summary line | Same list as Lead-in |
| Alt text | Any block containing an image |
| Character-limit check | Any type with a documented limit |

### Guardrails

These exist because they are the failures that actually occur.

1. **A lesson-level intro does not satisfy any block's lead-in.** The lead-in and summary sit
   immediately above and below that specific block. A general opening paragraph for the lesson is a
   separate Text block and does not discharge this requirement for any block that follows it.
2. **The lead-in and summary are two separate requirements.** Writing one does not satisfy the
   other. Check for both independently.
3. **Never merge two blocks' content into one.** If content needs two block types, specify two
   blocks. Do not compress an Accordion and a Process into a single list because it reads shorter.
4. **Brevity does not override the contract.** If the response needs to be shorter, reduce the
   number of blocks or the length of the content within them. Do not drop required fields.

### Pre-return checklist

Run this before returning any block or storyboard.

- [ ] Every block names its type explicitly
- [ ] Every block on the lead-in list has a lead-in line *immediately above it*
- [ ] Every block on that list has a summary line *immediately below it*
- [ ] Every type-specific required field from `references/block-catalog.md` is filled
- [ ] Every Process step has a 2–5 word bold title followed by action text
- [ ] Every image has alt text
- [ ] No block exceeds its character limit
- [ ] No two blocks have been merged into one

## Core Capabilities

### Content Types
- **Full courses**: Multi-lesson courses with navigation
- **Microlearning**: Single-lesson focused training
- **Performance support**: Job aids, glossaries, toolkits
- **Assessments**: Knowledge checks and quizzes

### Block Types

The list below is a catalog of what exists. It is not sufficient to author from — each type's
required fields are in `references/block-catalog.md`.

**Text & Media Blocks:**
- Text, Heading, Divider
- Image, Video, Audio
- Labeled Graphic (with hotspots)
- Button, Quote

**Interactive Blocks:**
- Accordion, Tabs, Timeline, Process
- Flashcards, Flip Cards, Sorting, Matching
- Scenario (branching), Carousel
- Knowledge Check (4 question types)

**Note on Matching:** Rise has a native Matching block for term-to-definition or item-to-category pairing. Don't rebuild this as a custom HTML interaction — the native block handles this pattern natively.

**Advanced Blocks:**
- Storyline Block (embed custom Storyline interactions)
- Code Block (HTML/CSS/JavaScript for custom interactions)
- Custom Block (create reusable custom components)

## Design Best Practices

### Visual Design

**Creating Seamless Transitions:**
- Use labeled graphics to create custom transitions between sections
- Design images that bridge background color changes
- Remove padding on transition images for seamless appearance

**Custom Iconography:**
- Create icons on square canvas at 80x80 to 150x150 pixels
- Crop tightly and save as PNG
- Place as images anywhere in course

**Labeled Graphics with Precise Hotspots:**
- Design graphic with hotspot locations marked
- Create layer in design file showing exact hotspot positions
- Remove crosshair markers before final export
- Hotspots will align precisely when imported

**Image Compression Control:**
- Rise automatically compresses images to optimize file size
- To prevent compression: add `_NOPROCESS_` to filename
- Critical for brand colors and logos requiring exact color fidelity
- Example: `company-logo_NOPROCESS_.png`

**Custom Charts:**
- Rise chart options are limited
- Workaround: Create charts in external tool
- Place each chart in grid block columns for responsive layout
- Use text formatting (colored "x" characters) for custom legends

**Side-by-Side Images:**
- Most blocks support one image only
- Create single artboard in Photoshop/Illustrator
- Place multiple images on single artboard
- Add icons/annotations as layers
- Export as single flattened image

### Content Strategy

**DO:**
- Sketch course structure before building
- Add color behind accordion/timeline components for contrast
- Create custom illustrations and photos for unique branding
- Use bite-sized chunks (avoid extremely long chapters)
- Vary block types to maintain engagement
- Define clear learning objectives first
- Create compelling narratives, not content dumps
- Follow **The Block Contract** at the top of this file and the field specs in
  `references/block-catalog.md`. Lead-in lines, summary lines, and Process step titles are required
  fields, not stylistic suggestions — they are specified there, not here.

**DON'T:**
- Overuse unnecessary components (sometimes text is enough)
- Use same components repeatedly (causes staleness)
- Use complex components just for visual interest
- Create excessively long scrolling pages

### Accessibility

**Fully Accessible Components:**
- Text, Heading, Divider, Button, Quote
- Image (with alt text), Video (with captions)
- Continue (course navigation)
- Most quiz question types
- Process, Timeline blocks

**Limited/Not Accessible:**
- Sorting block (drag-and-drop inaccessible)
- Some screen reader limitations with image text
- Not all keyboard navigation supported

**Workarounds:**
- For sorting: Create custom sort in Storyline block
- Provide alternative text-based content
- Use accessibility checker before publishing
- Test with screen readers (NVDA, JAWS, Narrator, VoiceOver)

## Advanced Techniques

### Character Limits

Rise has restrictive character limits on various blocks. Reference this cheat sheet:

**Common Limits:**
- Flip card content: ~500 characters
- Matching quiz choices: ~60 characters per option
- Various interactive blocks: 100-500 characters

**Workarounds:**
- Use images with text for longer content
- Create custom blocks with Storyline
- Break content into multiple blocks
- Use accordion blocks for expandable content

### Block Templates

**Creating Templates:**
1. Select Templates in Block Library
2. Click "Create New"
3. Select blocks to include
4. Save with descriptive name

**Benefits:**
- Reusable across courses and team members
- Maintains consistent formatting
- Saves time on repetitive layouts
- Team-wide access on Articulate 360 Teams

### Leveraging Content Library 360

**Access Method:**
- Open companion Studio 360/Storyline 360 file
- Access Content Library via Articulate tab
- Access 13+ million assets (images, icons, videos, slide layouts)
- Export assets for use in Rise

### Custom Labels

**Creating:**
1. Open course settings → Labels
2. Select "Create New"
3. Customize all text labels
4. Save with name (e.g., "Spanish Labels", "Client Terminology")

**Use Cases:**
- Client-specific terminology
- Multiple language courses
- Brand-specific button text

### Custom Blocks (beta)

Custom blocks let authors build unique block layouts from scratch on a fixed canvas by dragging and dropping text, shapes, lines, images, audio, video, and AI-generated content. Available with the standard Articulate 360 AI license.

**Prebuilt templates available:** Before and After, Bio, Cause and Effect, Do's and Don'ts, Key Words, Key Concept, Myth vs Fact, Stepped Process Vertical, Simple Process Vertical, Simple Process, Tip. Templates can be used as-is (map content to the template's fields), added to a blank canvas, or overlaid onto an existing canvas.

**Not responsive.** Custom blocks are fixed-canvas, not responsive to different screen sizes. Recommended maximum canvas widths matching Rise's block width settings:
- Large: 920px
- Medium: 760px
- Small: 520px

Use a slightly taller canvas with less padding for better mobile legibility. Test on both a real mobile device and at 400% zoom in a desktop browser — not just Preview mode.

**Accessibility behavior for objects:**
- Shapes, lines, and images without alt text are treated as decorative and NOT announced by screen readers.
- Text is always announced, including text inside shapes.
- Groups aren't announced unless given alt text; individual meaningful objects inside a group still announce.
- Audio/video objects announce as "audio player" / "video player" by default; alt text overrides.
- Focus order can be set independently of visual stacking order via the Focus Order panel.

**Authoring discipline for storyboards:** When specifying a Custom Block in a storyboard for a developer, map content to the template's specific fields (e.g., Stepped Process → one row per node with Node #, Title, Body), not as freeform paragraphs. This lets the developer drop the content into the template without interpretation.

**Undo/redo caveat:** Entering or exiting the Custom Block editor resets undo/redo history.

**Source:** https://community.articulate.com/kb/user-guides/rise-360-create-custom-blocks/1230950

### Embedding Storyline Content

**When to Use Storyline Blocks:**
- Need interactions not available in Rise
- Require custom functionality
- Hit character limits in Rise blocks
- Need advanced branching or variables

**Best Practices:**
- Design Storyline interactions to match Rise aesthetic
- Keep file sizes reasonable
- Test on multiple devices
- Only one Storyline quiz can report to LMS per course

### Code Blocks (New Feature)

Use HTML/CSS/JavaScript to create unlimited custom interactions:
- Advanced interactivity beyond native blocks
- Custom data visualizations
- Interactive simulations
- Unique branded experiences

## AI Assistant Integration

### Content Generation Capabilities

**AI can generate:**
- Complete course outlines from source material
- Lesson content with interactions and knowledge checks
- Quiz questions (multiple choice, fill-in-blank, matching)
- Timeline and table blocks
- Image generation in custom styles
- Alt text for images
- Captions for audio/video
- Text-to-speech narration (thousands of AI voices)

**AI can refine:**
- Writing tone and style
- Grammar and readability
- Mobile-optimized scripts
- Inline content based on surrounding material

**AI can convert:**
- Audio/video files to course content
- Storyline courses to Rise courses
- Content between block types

### AI Assistant Best Practices

- Provide source material for better context
- Review and edit AI-generated content
- Use AI for first drafts, refine manually
- AI doesn't replace instructional design judgment
- Always verify factual accuracy
- Save work frequently (AI content doesn't always autosave)
- Long AI sessions may slow browser

## Common Limitations & Workarounds

### Navigation & Branching
**Limitation:** Limited branching compared to Storyline
**Workaround:** Use restricted navigation + scenario blocks, or create branching in Storyline block

### Font Customization
**Limitation:** Cannot embed custom fonts, limited font color palette saving
**Workaround:** Save courses as templates to maintain theme colors; use images for specific typography needs

### Quiz Question Types
**Limitation:** Only 4 native question types (multiple choice, multiple response, fill-in-blank, matching)
**Workaround:** Create additional question types in Storyline blocks

### Knowledge Check Branching
**Limitation:** Knowledge Check blocks and Quiz lessons don't support answer-based branching between questions. Each question shows per-answer feedback if configured, but the next question is always the next question in sequence — you can't route learners to a different question based on their answer. Quiz completion also can't branch based on score.
**Workaround:** Build the branching scenario in a Storyline block embedded in the Rise course. Storyline supports triggers, variables, and conditional navigation between slides.
**Source:** Confirmed against Articulate community threads (November 2022, August 2024) and Rise 360 KC/Quiz documentation.

### Video Size
**Limitation:** Large video files may fail to process
**Workaround:** Compress videos before upload, or host externally and embed

### LMS Tracking
**Limitation:** Only one quiz result can pass to LMS
**Workaround:** Use Storyline blocks as knowledge checks, final Rise quiz for tracking

### Layout Control
**Limitation:** Less layout flexibility than Storyline
**Workaround:** This is by design for responsive behavior; use Storyline blocks when precise control needed

## Organization & Workflow

### Course Management
- Organize courses into folders
- Duplicate courses for similar projects
- Send copies to team members or external collaborators
- Copy lessons between courses
- Create team folders with permissions

### Collaboration
- Multiple team members can edit simultaneously
- Changes sync in real-time
- Share block templates across team
- Use Review 360 for stakeholder feedback with in-context comments
- Publish to Review 360 for integrated commenting

### Snapshots
- Rise automatically creates version snapshots
- Restore previous versions if needed
- Safety net for experimentation

## Publishing & Distribution

### Export Options
- **LMS (SCORM/xAPI)**: For tracking in learning management systems
- **Web**: Standalone web package
- **PDF**: Print version of course content
- **Quick Share**: Direct link for rapid deployment
- **Reach 360**: Integrated LMS for easy distribution and tracking

### Publishing Best Practices
- Test on multiple devices before publishing
- Verify SCORM settings match LMS requirements
- Use Review 360 for final approval
- Check accessibility before deployment

## Quick Reference: When to Use Rise vs. Storyline

**Use Rise for:**
- Rapid development needs
- Responsive design priority
- Text-heavy content
- Straightforward assessments
- Team collaboration requirements
- Non-technical content creators

**Use Storyline for:**
- Complex branching scenarios
- Custom interactions and variables
- Precise layout control
- Advanced quiz types
- Software simulations
- When accessibility requires specific implementations

## Resources

- **User Guide**: https://community.articulate.com/kb/user-guide-series/rise-360-user-guide/1193842
- **Community Forum**: https://community.articulate.com/forums/rise-360
- **Support**: https://www.articulatesupport.com
- **Templates**: 1,000+ templates available in Rise
- **Accessibility Plan**: https://www.articulate.com/about/accessibility/rise-360-accessibility-maturity-plan/
