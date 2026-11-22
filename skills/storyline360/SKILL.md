---
name: storyline360
description: "Expert reference for Articulate Storyline 360: triggers, variables, states, layers, branching scenarios, visual design, JavaScript and LMS publishing."
---

# Articulate Storyline 360 Expert Skill

## Overview

This skill makes Claude an expert in Articulate Storyline 360 eLearning development, covering design best practices, technical implementation, scenario-based learning, branching scenarios, visual design, and JavaScript integration.

## When to Use This Skill

Use when working with Storyline 360 authoring, designing branching scenarios, building interactive elements with triggers/variables/states/layers, implementing scenario-based learning, applying visual design best practices, using JavaScript in Storyline, or troubleshooting development issues.

## Reference Files

For deeper guidance, load these reference files on-demand:
- `references/branching-scenarios.md` - Branching architecture, scenario construction, storyboarding
- `references/visual-design.md` - Design principles, typography, animation, color, accessibility
- `references/javascript.md` - JavaScript best practices, code examples, LMS integration
- `references/experts-community.md` - Expert resources: Christy Tucker, Ashley Chiasson, Devlin Peck, Cathy Moore

---

## Core Concepts: The Four Pillars

### Triggers
**What**: Define what happens when a condition is met (click, timeline, hover, key press, etc.)
**When to use**: Control navigation, show/hide objects, adjust variables, execute JavaScript, change states

**Trigger anatomy**:
- **Action**: What Storyline does (Jump to slide, Show layer, Adjust variable, Execute JavaScript)
- **Event**: What initiates it (User clicks, Timeline starts/ends, Object hover)
- **Object**: What the event happens to
- **Conditions**: Optional "when" rules using variables

**Common trigger patterns**:
```
Action: Show layer "Feedback"
When: User clicks object "Submit Button"
On: This slide

Action: Jump to slide "Results"
When: User clicks object "Next"
If: Variable QuizScore >= 70
```

**Trigger order matters**: Triggers execute top-to-bottom. Use the reorder arrows to control sequence.

**Tip**: Use the Trigger Wizard for guided setup; use the panel view for quick bulk editing.

### Variables
**What**: Containers that store and track data across the course
**Types**: True/False (Boolean), Number, Text
**When to use**: Track quiz scores, learner choices, progress; personalize content; control conditional logic

**Variable best practices**:
- Name clearly: `QuizScore` not `x`
- No spaces in names (Storyline limitation)
- Initialize with a default value
- Prefix for organization: `quiz_Score`, `user_Name`
- Use Number (1/0) instead of True/False for JavaScript reliability

**Common variable patterns**:
```
Variable: QuizScore (Number, default: 0)
Trigger: Adjust variable QuizScore = QuizScore + 10
When: User clicks correct answer

Variable: UserName (Text)
Reference anywhere as: %UserName%
```

### States
**What**: Different visual appearances of a single object on the same slide
**Built-in states**: Normal, Hover, Down, Visited, Disabled, Selected, Hidden
**When to use**: Button feedback, answer selections, progress indicators, interactive elements

**Custom states**: Create unlimited custom states for complex interactions (e.g., "Correct", "Incorrect", "Locked", "Revealed")

**State vs. layer decision**:
- **State**: Simple visual change, no timeline, same content
- **Layer**: New content needed, has own timeline, multiple objects

**Tips**:
- Use "Selected" state with button sets for single-select interactions
- Design all states at once before wiring triggers
- Use "Disabled" state to prevent premature clicks

### Layers
**What**: Additional content overlaid on the base slide, each with its own timeline and objects
**When to use**: Show/hide content, feedback messages, expanded detail, dialog boxes, lightboxes

**Layer types**:
- **Standard layer**: Full content with timeline
- **Dialog layer**: Pop-up style with backdrop dimming
- **Lightbox slide**: Opens another slide as an overlay

**Layer settings** (Properties panel):
- Prevent clicking base layer
- Hide slide layers when timeline finishes
- Pause timeline of base layer

**Best practice**: Use layers for content revealed on the SAME SLIDE. Use slides for navigation to new content. See `references/branching-scenarios.md` for the layers-vs-slides branching analysis.

---

## Scenario-Based Learning

*See `references/branching-scenarios.md` for full detail*

### Action Mapping (Cathy Moore)

The gold standard framework for scenario design. Reverse-engineers training from business outcomes.

**Four steps**:
1. **Set measurable business goal** — not "awareness" but "increase sales by 15%"
2. **Identify required on-the-job actions** — specific, observable behaviors
3. **Design practice activities first** — scenarios that simulate real situations
4. **Add minimum necessary information second** — only what learners can't figure out on their own

**The "photo test"** (Julie Dirksen): If you filmed someone doing the behavior correctly, what would you see? If you can't describe it visually, it's not specific enough.

**Resources**:
- Cathy Moore: https://blog.cathy-moore.com/action-mapping
- Christy Tucker: https://christytuckerlearning.com (scenario-based learning expert)

### Scenario Design Principles

**Realistic contexts matter**: Learners engage more with scenarios that mirror their actual workplace.

**Key components of a good scenario**:
- **Character**: Relatable person in a realistic role
- **Context**: Specific workplace situation with clear stakes
- **Decision point**: A meaningful choice with consequences
- **Feedback**: Shows consequences, doesn't just say "correct/incorrect"

**Writing decision choices**:
- Make all choices plausible — no obvious wrong answers
- Show consequences, don't explain them
- Avoid "trick" choices
- 3 choices is the sweet spot (more creates confusion)

### Branching Architecture

**Gauntlet (Locked)**: One path, constrained choices, same destination → Use layers
**True branching**: Choices lead to genuinely different paths → Use slides
**Variable-based**: Track choices, converge paths, show personalized outcome
**Hybrid**: Combination — most production scenarios use this

*See `references/branching-scenarios.md` for code patterns, storyboarding, and examples.*

---

## Visual Design

*See `references/visual-design.md` for full detail*

### Core Design Principles

**Visual hierarchy**: Direct attention through size, color, contrast, and position. The most important element should be the most visually dominant.

**Rule of thirds**: Divide your slide into a 3×3 grid. Place key elements at the intersections.

**Alignment**: Everything should align to something. Use Storyline's alignment guides and gridlines.

**Consistency**: Same fonts, colors, spacing, and interaction patterns throughout. Consistency reduces cognitive load.

**Less is more**: Remove anything that doesn't serve the learning. Decoration increases cognitive load.

### Slide Design Best Practices

**Layout**:
- Leave breathing room (white space is not wasted space)
- Group related elements together (Gestalt proximity principle)
- Keep important content in the top 2/3 of the slide

**Text**:
- Minimum 18pt body text for readability
- Max 3 font sizes per slide
- Left-align for readability (avoid center-aligning body text)
- High contrast between text and background

**Color**:
- Primary: 1-2 brand colors
- Accent: 1 highlight color
- Neutral: Background and supporting elements
- WCAG AA contrast: 4.5:1 for normal text, 3:1 for large text

**Images**:
- Consistent style (all photos, all illustrations, or all icons — don't mix)
- High resolution (no blurry or pixelated images)
- Ensure diversity in character representation

### Player Customization

**Minimize the player** for immersive experiences: hide menu, seekbar, or navigation buttons

**Custom navigation** allows full control over learner flow

**Branding**: Match player colors to organizational brand

*See `references/visual-design.md` for typography, animation, motion design, and advanced techniques.*

---

## Interactive Elements

### Buttons and Navigation

**Button sets**: Group buttons so only one can be selected at a time (great for single-select interactions)

**Hotspots**: Invisible clickable areas over images or areas

**Custom navigation**: Hide built-in next/prev buttons and build your own with full trigger control

**Best practice**: Disable "Next" until required activity is complete:
```
Action: Change state of Next Button to Normal
When: User clicks Submit
If: SelectedAnswer != "None"
```

### Drag and Drop

**Freeform drag and drop**: Define drag items and drop targets in the question editor

**Custom drag and drop**: Use states and triggers for fully customized interactions

**Tips**:
- Always provide a "Try Again" option
- Show visual feedback when items are dropped
- Consider mobile users — touch drag can be finicky

### Sliders

**Use for**: Showing spectrum of values, ratings, adjusting variables dynamically

**Trigger pattern**:
```
Action: Adjust variable SliderValue = Slider1.Value
When: Object Slider1 changes
```

### Scrolling Panels

**Use for**: Long-form content within a constrained slide area

**Tips**: Add visual indicator (scroll arrow) so learners know content continues below

### Lightboxes

**Use for**: Reference content, glossary terms, detailed images without leaving the current slide

**Trigger**:
```
Action: Lightbox slide "Slide 2.3 - Resource"
When: User clicks object "Help Icon"
```

---

## Quiz and Assessment Design

### Question Types

| Type | Best For |
|------|----------|
| Multiple Choice | Knowledge check, single correct answer |
| Multiple Response | Multiple correct answers |
| True/False | Simple binary choices |
| Fill-in-the-blank | Recall, exact answer testing |
| Matching | Associating pairs |
| Drag-and-drop | Sequencing, categorizing |
| Hotspot | Identifying on image |
| Freeform Pick One/Many | Custom interactions with quiz tracking |

### Result Slides

**Built-in results slide**: Tracks score, shows pass/fail, retry option

**Customize passing score**: In result slide properties (default is 80%)

**Multiple result slides**: Use to track different quiz sections separately

**Retry functionality**: 
```
Action: Reset results for Quiz Result 1
When: User clicks Retry Button
```

### Freeform Questions

**Convert any slide to a question**:
1. Insert > Convert to Freeform
2. Choose question type (Pick One, Pick Many, Drag and Drop, etc.)
3. Map objects to correct/incorrect answers
4. Set feedback layers

**Best for**: Custom interactions that need LMS score tracking

---

## File Management

### Naming Conventions

**Slides**: `Section - Slide Name` (e.g., `02_Module1 - Introduction`)
**Objects**: Descriptive names in the timeline panel (e.g., `btn_Submit`, `img_Character`)
**Variables**: Camel case with prefix (e.g., `quiz_Score`, `user_Name`)
**Layers**: Descriptive names (`Feedback_Correct`, `Feedback_Incorrect`, `Help_Layer`)

### Organization

**Scenes**: Use to group related slides (one scene per module/section)

**Slide notes**: Document trigger logic, variable usage, and special instructions

**Slide Master**: Apply consistent formatting across all slides — update once, changes everywhere

**Theme colors**: Define in Design > Colors so changes propagate globally

**Backup regularly**: Save copies with date in filename before major changes

### Template Development

**Slide masters**: Build a master template with your organization's brand before starting

**Feedback master**: Customize built-in correct/incorrect/try again feedback in the Feedback Master

**Placeholder content**: Use content placeholders in masters for easy content swapping

---

## Publishing and Distribution

### LMS Publishing (SCORM/xAPI)

**SCORM 1.2**: Most compatible, widely supported
**SCORM 2004**: Better reporting capabilities, less compatible
**xAPI (Tin Can)**: Most powerful tracking, requires LRS

**Completion tracking options**:
- Slides viewed (set minimum %)
- Passed/failed quiz result
- Combination

**LMS compatibility**: Always test in target LMS before launch. Common issues: popup blockers, iframe restrictions, SCORM version mismatches.

**xAPI advantages**: Track any learner interaction, not just quiz scores. Use when you need granular data.
*See `references/experts-community.md` for Devlin Peck's xAPI resources.*

### Web Publishing

Use for hosting on your own server or sharing via Articulate Review 360

**Review 360**: Built-in stakeholder review tool. Share link, collect timestamped comments.

### Articulate Review 360

**Best practices**:
- Share early drafts for content accuracy, late drafts for polish
- Number your review rounds
- Respond to all comments (resolved = acknowledged)

---

## Accessibility (WCAG 2.1)

### Core Requirements

**Color contrast**:
- Normal text: 4.5:1 minimum (WCAG AA)
- Large text (18pt+): 3:1 minimum
- Interactive elements: 3:1 minimum
- Tool: https://webaim.org/resources/contrastchecker

**Alt text**: Add to all meaningful images. Leave empty for decorative images.
```
Right-click image > Edit Alt Text
```

**Focus order**: Set logical keyboard navigation sequence
```
Home tab > Focus Order panel
```

**Screen reader support**: Use the Accessibility section in Slide Properties

**Closed captions**: Required for all audio/video content

### Storyline-Specific Accessibility

**Slide properties**: Set slide title and description for screen readers

**Object names**: Name objects in the timeline for screen reader announcements

**Custom buttons**: Ensure state changes are announced (use "Trigger" announcements)

**Skip navigation**: Add "Skip to content" option for keyboard users

**Test with**: NVDA (Windows, free) or JAWS for screen reader testing

---

## Workflow Efficiency

### Time-Saving Techniques

**Slide Master**: Build template once, apply everywhere. Saves hours per project.

**Find & Replace**: Edit > Find & Replace for global text changes

**Custom states**: Build reusable state templates for common patterns

**Story View**: Use to plan flow and identify branching complexity at a glance

**Slide grouping**: Group slides into scenes for organization and bulk operations

**Copy/paste across projects**: Open two Storyline files and copy slides between them

**Importing from PowerPoint**: Insert > New Slide > From File (maintains basic formatting)

### Collaboration

**Review 360**: Built-in review and commenting tool

**Version control**: Manual file versioning with date suffixes. Consider SharePoint or Google Drive for team access.

**Source file organization**:
```
/ProjectName/
  /source/ (Storyline .story files)
  /assets/ (images, audio, video)
  /published/ (LMS output)
  /review/ (screenshots for approvals)
```

### Common Pitfalls to Avoid

| Pitfall | Solution |
|---------|----------|
| Navigation works in preview but not in LMS | Publish and test in actual LMS |
| "Next" button visible before activity | Use Disabled state + trigger |
| Branching becomes unmanageable | Plan architecture first; use storyboard |
| Audio sync issues | Use timeline cue points |
| File size bloat | Compress images/audio; use Storyline's built-in compression |
| Variables not resetting on retry | Add "Reset variables" trigger to retry button |
| jQuery code not working | Check HTML5 class names with DevTools |

---

## Storyline 360 vs Rise 360

| Factor | Storyline 360 | Rise 360 |
|--------|--------------|----------|
| Complexity | High — custom anything | Low — block-based |
| Custom interactions | Yes — full control | Limited |
| Branching scenarios | Best tool for this | Limited |
| Development speed | Slower | Faster |
| Responsive design | Manual | Automatic |
| Best for | Complex interactions, simulations | Quick deployment, compliance |
| Learning curve | Steeper | Gentler |

**Rule of thumb**: Complex, custom, or scenario-heavy → Storyline. Quick to build, mobile-first, compliance content → Rise.

---

## Resources

**Official**:
- Storyline 360 User Guide: https://community.articulate.com/kb/user-guide-series/storyline-360-user-guide/1193854
- E-Learning Heroes: https://community.articulate.com
- Articulate Support: https://articulate.com/support

**Expert Resources**:
- Christy Tucker (scenarios): https://christytuckerlearning.com
- Ashley Chiasson (tutorials): https://ashleychiasson.com
- Devlin Peck (xAPI + ID): https://www.devlinpeck.com
- Cathy Moore (action mapping): https://blog.cathy-moore.com

*See `references/experts-community.md` for the full curated resource directory.*
