# Branching Scenarios in Storyline 360

## Planning Before You Build

### Action Mapping First (Cathy Moore)

**Never open Storyline before you've mapped your scenario.**

1. **Business goal**: Specific, measurable — "Reduce customer escalations by 20%"
2. **Required actions**: Observable behaviors on the job — "Agent asks clarifying questions before offering solutions"
3. **Practice activity**: Simulate the real situation — scenario where learner plays the agent
4. **Minimum information**: Only what the learner can't figure out from consequences

Resources:
- https://blog.cathy-moore.com/action-mapping
- Christy Tucker: https://christytuckerlearning.com/how-to-get-started-writing-a-branching-scenario-for-learning

### Scenario Planning Checklist

Before writing a single word of content:
- [ ] Measurable business goal defined
- [ ] 3-7 specific behaviors identified
- [ ] Character and context chosen
- [ ] Branching architecture selected (see below)
- [ ] Scope agreed with stakeholders
- [ ] SME review process confirmed
- [ ] Success metrics established

### Character and Context Design

**Character design**:
- Relatable to your target learner
- Has a realistic workplace role and situation
- Faces genuine pressure/stakes
- Not a cartoon stereotype

**Context design**:
- Specific workplace setting (not vague "office environment")
- Real problem with real consequences
- Time pressure or emotional weight when appropriate
- Familiar language and jargon

**Example (Customer Service)**:
> "You're Jordan, a customer service rep at TechSupport Co. It's 4:45 PM on a Friday. A frustrated customer, Maria, calls about a billing error that's already stressed her out this week. Your manager just walked by and gave you the "wrap it up" signal. What do you do?"

---

## Branching Architecture Patterns

### 1. Gauntlet (Constrained)

**Structure**: Linear sequence with choices, but all paths converge at each bottleneck
**Use**: Knowledge gates, compliance, "must get this right" scenarios
**Implementation**: Use **layers** (not slides)
**Complexity**: Low — manageable

```
Slide 1 → Decision
  ├── Choice A → Feedback Layer A → Back to main path
  ├── Choice B → Feedback Layer B → Back to main path
  └── Choice C → Feedback Layer C → Back to main path
          ↓
         Slide 2 → Decision
          ↓
         Slide 3 (Outcome)
```

**When to use**:
- Compliance training where everyone must learn correct procedure
- Short scenarios (3-5 decision points)
- Limited development time

**Storyline Implementation**:
- Build each decision point as a slide with layers for each outcome
- Layers contain feedback and a button that hides the layer (returning to base)
- Add a trigger to advance to next slide after feedback is dismissed

### 2. True Branching

**Structure**: Choices lead to genuinely different paths and endings
**Use**: Complex scenarios where different strategies lead to different outcomes
**Implementation**: Use **slides** (one slide per path)
**Complexity**: High — can explode exponentially

**Warning: The "Time Cave" Problem**
3 choices × 3 decision points = 27 possible endings
This is almost always unmanageable. Use sparingly.

```
Slide 1 → Decision
  ├── Choice A → Slide 2A → Decision → Slide 3AA or 3AB
  ├── Choice B → Slide 2B → Decision → Slide 3BA or 3BB
  └── Choice C → Slide 2C → Decision → Slide 3CA or 3CB
```

**Managing complexity**:
- Use bottlenecks to converge paths (see Hybrid pattern)
- Limit to 2 truly different paths with 2-3 sub-choices each
- Color-code your storyboard (red = poor outcome, green = best outcome)

**Christy Tucker's layers vs slides analysis**: https://christytuckerlearning.com/branching-scenarios-in-storyline-layers-or-slides

### 3. Variable-Based (Scoring)

**Structure**: Choices appear to branch, but a score variable tracks cumulative decisions. The final outcome is determined by total score, not individual path.
**Use**: Situations where a combination of behaviors matters, not a single choice
**Implementation**: Use slides + number variables
**Complexity**: Medium — elegant and scalable

```
Variable: RelationshipScore (Number, default: 0)
Variable: TechnicalScore (Number, default: 0)

Decision 1: Choose listening approach → RelationshipScore + 10 or + 5 or + 0
Decision 2: Choose technical solution → TechnicalScore + 10 or + 5 or + 0
Decision 3: Choose follow-up method → RelationshipScore + 10 or + 5 or + 0

Final slide: Show outcome based on score combination
```

**Result slide triggers**:
```
Show layer "Excellent" if RelationshipScore >= 20 AND TechnicalScore >= 20
Show layer "Good" if RelationshipScore >= 15 AND TechnicalScore >= 15
Show layer "Needs Improvement" otherwise
```

**Benefits**:
- Appears to branch (learners feel their choices matter)
- Manageable slide count
- Nuanced feedback based on overall performance
- Easy to update scoring rubric

### 4. Hybrid (Production Standard)

Combines the above. Use true branching for 1-2 pivotal decisions and variable-based tracking for cumulative choices.

```
Intro → Decision 1 (variable-based) 
     → Mid-point pivot (2 true branches)
          ├── Path A → Decisions 2-3 (variable-based) → Converge
          └── Path B → Decisions 2-3 (variable-based) → Converge
                                                            ↓
                                                     Score-based outcome
```

**Target**: 3-7 decision points total for a well-paced scenario.

---

## Building in Storyline

### Layers vs. Slides Decision Tree

**Use LAYERS when**:
- Feedback or consequence stays on the same "scene"
- Learner should return to the same decision after feedback
- Constrained/gauntlet branching
- Short, quick interactions

**Use SLIDES when**:
- Choices lead to different situations/scenes
- New context, characters, or locations are introduced
- Consequence unfolds over multiple slides
- True branching architecture

### Variable Setup for Branching

**Step 1: Create variables**
```
Home > Variables > + Add Variable

Name: ChoiceTrack (Text, default: "")
Name: ScenarioScore (Number, default: 0)
Name: PathSelected (Number, default: 0)
```

**Step 2: Adjust variables on choices**
```
Trigger: Adjust variable ChoiceTrack = "A"
When: User clicks Choice A Button

Trigger: Adjust variable ScenarioScore = ScenarioScore + 10
When: User clicks Choice A Button
(same trigger panel, add second action)
```

**Step 3: Conditional navigation**
```
Trigger: Jump to slide "Path A - Slide 2"
When: User clicks Continue
If: PathSelected == 1

Trigger: Jump to slide "Path B - Slide 2"
When: User clicks Continue
If: PathSelected == 2
```

### Feedback Design

**Don't just say "correct" or "incorrect"** — show consequences.

**Good feedback**:
> "Maria thanks you for listening. She says that actually helps clarify the issue. She's visibly less frustrated now."

**Bad feedback**:
> "Incorrect! The best answer is to listen empathetically."

**Feedback layer structure**:
- Show realistic consequence (image + text)
- Character reaction
- Brief coaching note (optional, keep minimal)
- Continue/Retry button

---

## Storyboarding

### Color-Coded Storyboard Method

Use a visual storyboard before building in Storyline. Recommended tool: Twine, Whimsical, or even a Google Doc table.

**Color coding**:
- 🟢 Green = Optimal path
- 🟡 Yellow = Acceptable path (minor consequence)
- 🔴 Red = Poor path (significant consequence)
- 🔵 Blue = Information slide or recap

**Template structure per decision point**:
```
[Slide #] [Scene description]
Decision: [What question is the learner answering?]
Choice A: [Text] → [Consequence] → [Path color]
Choice B: [Text] → [Consequence] → [Path color]  
Choice C: [Text] → [Consequence] → [Path color]
Variables adjusted: [List any]
```

### Christy Tucker's Planning Process

Per https://christytuckerlearning.com/planning-a-branching-scenario:

1. **Scenario summary** (2-3 sentences): Character, problem, context
2. **Mistake list**: What wrong choices will learners encounter?
3. **Outline**: Map the full decision tree before writing any content
4. **SME approval**: Get sign-off on outline before full content development

---

## Domain-Specific Examples

### Customer Service

**Scenario**: Handle an escalating customer complaint
**Variables**: CustomerSatisfaction (Number), ProblemResolved (True/False)
**Key decisions**: 
- How to open the conversation (empathy vs. process-first)
- How to respond to emotional outbursts
- Whether to escalate or resolve independently
- Follow-up approach

### Sales

**Scenario**: Navigate a discovery call with an objection
**Variables**: TrustScore (Number), NeedIdentified (True/False)
**Key decisions**:
- Question-asking approach (open vs. closed)
- How to respond to "We're happy with our current vendor"
- Demo vs. more discovery
- Follow-up commitment

### Leadership/Management

**Scenario**: Address a performance issue with a team member
**Variables**: EmployeeEngagement (Number), ProblemAddressed (True/False)
**Key decisions**:
- Open conversation approach
- Response to defensiveness
- Action plan specificity
- Follow-up accountability

### Compliance

**Scenario**: Recognize and respond to a data breach attempt
**Structure**: Gauntlet (must get right)
**Variables**: ComplianceActions (Number — tracks steps taken correctly)
**Key decisions**:
- Identify phishing attempt
- Proper escalation path
- Documentation requirements
- Communication with affected parties

---

## Managing Complexity

### Testing Protocol

1. **Paper test**: Walk through every path manually in your storyboard
2. **Self-test**: Publish to web, test every path yourself
3. **Peer test**: Have a colleague attempt all paths
4. **SME test**: Verify consequences and feedback are realistic
5. **Learner pilot**: Test with 2-3 real learners, observe where they get confused

### Documentation

**Maintain a "decision map"** alongside your .story file:
```
Decision 1 (Slide 1.2):
- Choice A → Slide 2.1 (Path: Professional) → RelScore +10
- Choice B → Slide 2.2 (Path: Casual) → RelScore +5  
- Choice C → Slide 2.1 (Path: Professional, with coaching) → RelScore +5
```

This document is critical for:
- Troubleshooting
- Updates and revisions
- Handing off to another developer

### When Scenarios Get Too Complex

Signs you've over-built:
- More than 10 decision points
- Slide count exceeds 50 for one scenario
- You've lost track of which variables do what
- Testing takes more than an hour

**Solutions**:
- Use variable-based scoring to consolidate paths
- Add more bottlenecks
- Split into two separate scenarios
- Simplify choices from 3 to 2

---

## Advanced Techniques

### Randomized Scenarios

Use variables and JavaScript to randomize which scenario a learner encounters:

```javascript
var player = GetPlayer();
var random = Math.floor(Math.random() * 3) + 1;
player.SetVar("ScenarioVersion", random);
```

Then trigger navigation based on `ScenarioVersion` variable.

### Unlockable Content

Track completions and unlock advanced scenarios:
```
Variable: Module1Complete (True/False)

Trigger: Change state of Module2Button to Normal
When: Variable Module1Complete changes
If: Module1Complete == True
```

### Dynamic Feedback

Pull learner choices into feedback text using variables:
```
You chose to %ChoiceText%. As a result, %OutcomeText%.
```

Set `ChoiceText` and `OutcomeText` variables based on choices made.

### Time-Pressured Decisions

Add a countdown using JavaScript or Storyline's built-in timer:
```
Variable: TimeLeft (Number, default: 30)

Trigger: Adjust variable TimeLeft = TimeLeft - 1
When: Timer reaches 1 second

Trigger: Jump to slide "Time Expired"
When: Variable TimeLeft changes
If: TimeLeft <= 0
```
