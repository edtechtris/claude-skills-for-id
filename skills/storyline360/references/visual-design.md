# Visual Design for Articulate Storyline 360

## Design Foundations

### Visual Hierarchy

Direct the learner's eye to what matters most. Create hierarchy through:

| Element | High Priority | Low Priority |
|---------|--------------|--------------|
| Size | Large | Small |
| Color | Saturated, high contrast | Muted, low contrast |
| Position | Top-left, center | Edges, bottom |
| Weight | Bold | Light |
| Space | Surrounded by white space | Crowded |

**Rule**: One primary focal point per slide. Everything else supports it.

### Rule of Thirds

Divide your slide into a 3×3 grid (9 equal sections). Place key visual elements — characters, headlines, call-to-action buttons — at the four grid intersections.

**Applying in Storyline**:
1. View > Guides to add alignment guides
2. Divide slide width and height into thirds
3. Position key elements at intersections or along gridlines

### Gestalt Principles

**Proximity**: Elements close together appear related. Group related content.

**Similarity**: Elements that look alike are perceived as a group. Use consistent styling for repeating elements (all buttons same shape, all icons same style).

**Continuity**: The eye follows lines and paths. Use directional cues (arrows, eyelines, pointing hands) to guide attention.

**Figure/Ground**: Ensure subject clearly separates from background. Avoid busy backgrounds behind text.

### Alignment

Everything should align to something else. Random placement looks amateur.

**Types of alignment**:
- **Edge alignment**: Left edges of multiple objects align
- **Center alignment**: Centers of objects align
- **Grid alignment**: Objects align to an underlying grid

**Storyline tools**:
- View > Gridlines and Guides
- Home > Arrange > Align (align to slide or to each other)
- Smart guides (appear when dragging)

---

## Typography

### Font Pairing

Use 2 fonts maximum. One for headlines, one for body.

**Safe pairings**:
- Headline: Montserrat or Raleway + Body: Open Sans or Lato
- Headline: Playfair Display + Body: Source Sans Pro
- Headline: Oswald + Body: Merriweather

**Rules**:
- Never use decorative fonts for body text
- Never use more than 2 font families
- Establish a clear size hierarchy and use it consistently

### Type Hierarchy

| Level | Use | Size (at 1280×720) |
|-------|-----|-------------------|
| H1 | Slide title | 36-44pt |
| H2 | Section heading | 28-32pt |
| H3 | Subheading | 22-24pt |
| Body | Primary content | 18-20pt |
| Caption | Labels, footnotes | 14-16pt |

**Never go below 14pt** for anything learners must read.

### Readability

**Line length**: 50-75 characters per line is optimal. Long lines are tiring to read.

**Line spacing (leading)**: 1.4-1.6× the font size. Storyline default is often too tight.

**Paragraph spacing**: Add space after paragraphs rather than double-spacing lines.

**Contrast**: Minimum 4.5:1 for normal text (WCAG AA). Use: https://webaim.org/resources/contrastchecker

**Avoid**: All caps for body text, justified text (creates uneven spacing), centered body text (difficult to read), light gray on white.

---

## Color Theory

### Color Systems

**60-30-10 Rule**:
- 60% dominant color (backgrounds, large surfaces)
- 30% secondary color (content areas, accents)
- 10% accent color (CTAs, highlights, key points)

### Building a Palette

**Monochromatic**: One hue in different tints/shades → Calm, professional, cohesive
**Complementary**: Opposite colors on the wheel → High contrast, energetic
**Analogous**: Adjacent colors → Harmonious, natural
**Triadic**: Three evenly-spaced colors → Vibrant, balanced

**Tools**:
- Coolors.co — generate and export palettes
- Adobe Color — wheel-based palette builder
- Contrast Checker: https://webaim.org/resources/contrastchecker

### Applying Brand Colors

**Map brand colors to design roles**:
```
Brand Primary (#006BB6) → Interactive elements, headlines
Brand Secondary (#003459) → Dark backgrounds, text
Brand Accent (#F5A623) → Highlights, CTAs, alerts
Neutral Light (#F8F9FA) → Slide backgrounds
Neutral Dark (#333333) → Body text
```

Set these in Storyline: Design > Colors > Create New Theme Colors

### Accessibility

**WCAG AA requirements**:
- Normal text (under 18pt): 4.5:1 contrast ratio
- Large text (18pt+ or 14pt+ bold): 3:1 minimum
- Interactive elements: 3:1 minimum against adjacent colors

**Never rely on color alone** to communicate meaning. Always pair color with:
- Icon or symbol
- Text label
- Pattern or shape difference

---

## Layout and Grid Systems

### Slide Layouts

**Standard layouts for eLearning**:

**Title slide**:
- Full-width background image
- Overlay for text legibility
- Course title + subtitle + branding

**Content slide**:
- Left 2/3: Content area
- Right 1/3: Supporting visual or character
- Navigation at bottom

**Scenario slide**:
- Background image establishing context
- Character in foreground
- Dialogue/speech bubble or caption bar
- Choice buttons at bottom or right

**Interaction slide**:
- Clear instruction at top
- Interaction in center
- Minimal distracting elements

**Result/feedback slide**:
- Clear visual signal (color, icon)
- Consequence headline
- Brief explanation
- Continue button

### White Space

White space is not wasted space — it is the breathing room that makes content legible.

**Minimum margins**:
- Edges: 40px from slide edge
- Between text blocks: 16-24px
- Inside text boxes: 12-16px padding

**Signs you need more white space**:
- You can't tell what to look at first
- Text feels crowded or hard to read
- The slide looks "busy"

---

## Characters and Images

### Character Styles

**Photo-realistic characters** (Articulate Characters / custom photos):
- Most relatable and professional
- Match your learner demographics
- Consistent lighting and background

**Illustrated characters**:
- More stylized, less realistic
- Good for abstract topics
- Ensure diversity in representation

**Mixing styles**: Avoid mixing photo-realistic and illustrated characters in the same course.

### Image Consistency

**Style consistency checklist**:
- [ ] All photos same tone/mood (not mixing vibrant + dark)
- [ ] All illustrations same style (not mixing flat + detailed)
- [ ] All icons from same icon set
- [ ] Photo backgrounds consistent in color temperature

**Good icon sets** (free):
- Feather Icons
- Heroicons
- Google Material Icons
- Font Awesome (free tier)

### Character Expressions

Storyline includes multiple expressions per character. Use them to:
- Reinforce emotional context
- Show consequences of decisions
- Change expressions as dialogue unfolds

**Best practice**: Match character expression to the emotional tone of the content.

---

## Animation and Motion Design

### When to Animate

Animate with purpose:
- **Entrance effects**: Draw attention to new content
- **Exit effects**: Signal content change
- **Motion paths**: Show process, sequence, or movement
- **State changes**: Signal interaction feedback

**Never animate just to add "flash"** — unnecessary animation increases cognitive load.

### Animation Principles

**Easing**: Always use ease-in-out (not linear) for natural-feeling motion. Linear motion feels mechanical.

**Duration guidelines**:
| Animation type | Duration |
|----------------|----------|
| Subtle hover effect | 0.1-0.2s |
| Button state change | 0.2-0.3s |
| Object entrance | 0.5-0.8s |
| Slide transition | 0.6-1.0s |
| Motion path | 1.0-3.0s |
| Complex sequence | 2.0-5.0s |

**Synchronize with audio**: Use timeline cue points to align animations precisely with narration.

### Transitions

**Subtle transitions** keep learners in "flow":
- Fade (0.5-0.7s) — universal, professional
- Push or Wipe (0.5s) — directional, suggests movement

**Avoid**:
- Fly (too dramatic for most content)
- 3D spin (distracting)
- Random/different transitions on every slide (inconsistent)

**Storyline tip**: Set default transition in Slide Master so it applies everywhere automatically.

### Slide Master Animations

Use the Slide Master to add consistent entrance/exit animations to all slides:
- Title text: Fade in, 0.25s delay
- Content area: Fade in, 0.5s delay
- Navigation buttons: Appear (no animation)

---

## Cinematic and Storytelling Techniques

### Camera Angles

**Close-up**: Shows emotion, intimacy, detail → Use for character reactions, key objects
**Medium shot**: Standard conversation distance → Use for most scenario slides
**Wide shot**: Establishes setting and context → Use for scene-opening slides

### Depth and Layering

Create depth on flat slides by:
- Foreground character (large, slightly blurred edges or soft shadow)
- Middle ground scene elements
- Background environment (blurred or desaturated)

This "film depth of field" effect makes slides feel cinematic.

### Lighting Mood

Warm lighting (golden tones) → Comfortable, approachable, success
Cool/neutral lighting → Professional, corporate, objective
Dark/dramatic lighting → Tension, risk, danger

Match background/scene lighting to the emotional intent of the scenario.

### Visual Metaphors

Use consistent visual metaphors throughout a course:
- Journey metaphor → Road/path visuals, milestone markers
- Building metaphor → Foundation to completion
- Detective metaphor → Evidence gathering, investigation

Stick to one metaphor per course. Mixing metaphors confuses the narrative.

---

## Responsive Design

### Aspect Ratios

**16:9 (1280×720)**: Standard — most desktop and laptop screens
**4:3**: Legacy standard — some older LMS and projector setups
**16:10**: Some laptop screens

**Best practice**: Design at 1280×720 (16:9). Test at common resolutions.

### Mobile Considerations

Storyline is not automatically responsive. For mobile-friendly content:
- Minimum button size: 44×44px (finger target)
- Minimum font size: 18pt
- Avoid hover states (no hover on touchscreen)
- Test with Articulate Mobile Player
- Consider Rise 360 for content primarily consumed on mobile

---

## Accessibility in Visual Design

### Contrast

**Required ratios (WCAG AA)**:
- Body text: 4.5:1 minimum
- Large text (18pt+): 3:1 minimum
- UI components: 3:1 minimum

**Testing tool**: https://webaim.org/resources/contrastchecker

### Color Independence

Never convey information through color alone:
- ❌ "Red means incorrect"
- ✅ "Red ✗ means incorrect" (pairs color with icon)
- ✅ "Green ✓ means correct" (pairs color with icon)

### Alt Text

Add to all meaningful images:
```
Right-click image → Edit Alt Text → Enter description
```

Leave alt text empty for purely decorative images (Storyline will skip them for screen readers).

### Focus Order

Set logical keyboard navigation order:
```
Home tab → Focus Order → Drag items to reorder
```

Order should match the reading/interaction sequence.

### Safe Color Combinations for Color Blindness

**Avoid** for critical information:
- Red and green together
- Red and black together (low contrast variants)

**Use instead**:
- Blue and orange (safe for most color vision types)
- High contrast with patterns or icons as backup

---

## Brand Integration

### Applying Brand Guidelines

1. **Extract brand assets**: Logo, primary/secondary colors, font files
2. **Create theme colors** in Storyline: Design > Colors > Custom
3. **Set default fonts**: Design > Fonts > Custom theme
4. **Build Slide Master**: Apply brand to all layout templates
5. **Create custom player**: Design > Player Colors > match brand

### Template Structure

For organizational reuse, build templates with:
- Slide master with all layout variations
- Custom color and font themes
- Pre-built feedback master
- Standard placeholder content

---

## Tools and Resources

### Design Inspiration

- Articulate E-Learning Heroes examples: https://community.articulate.com
- eLearning Industry: https://elearningindustry.com
- Awwwards (web design): https://www.awwwards.com
- Behance: https://www.behance.net (search "elearning" or "UI design")

### Color Tools

- Coolors: https://coolors.co
- Adobe Color: https://color.adobe.com
- WebAIM Contrast Checker: https://webaim.org/resources/contrastchecker

### Icon Resources

- Feather Icons: https://feathericons.com (free, open source)
- Heroicons: https://heroicons.com (free)
- The Noun Project: https://thenounproject.com (free + paid)
- Google Material Icons: https://fonts.google.com/icons

### Typography

- Google Fonts: https://fonts.google.com (free, web-safe)
- Font Pair: https://www.fontpair.co (curated pairings)
- Adobe Fonts: https://fonts.adobe.com (requires Creative Cloud)

### Stock Photos

- Unsplash: https://unsplash.com (free, high quality)
- Pexels: https://www.pexels.com (free)
- Articulate Content Library: Included with A360 subscription
