# JavaScript in Articulate Storyline 360

## Overview

JavaScript extends Storyline's native capabilities, enabling custom interactions, calculations, and integrations beyond what's possible with standard triggers and variables. This guide covers best practices, common use cases, and practical examples.

## Core Concepts

### Two-Way Communication with Storyline

**Get Storyline Variables (Pull from Storyline)**:
```javascript
var player = GetPlayer();
var userName = player.GetVar("UserName");
var score = player.GetVar("QuizScore");
```

**Set Storyline Variables (Push to Storyline)**:
```javascript
var player = GetPlayer();
player.SetVar("UserName", "Jane Doe");
player.SetVar("QuizScore", 85);
```

**Important Notes**:
- Always declare `player` using `GetPlayer()`
- Variable names in Storyline cannot contain spaces
- Variable names are case-sensitive
- Use number variables (1/0) instead of True/False for boolean logic — more reliable in HTML5

### Adding JavaScript to Storyline

**Method 1: Execute JavaScript Trigger** (for short, simple code):
1. Create trigger → "Execute JavaScript when..."
2. Click "..." to open the JavaScript window
3. Paste code
4. Click OK

**Method 2: External JavaScript File** (for complex, reusable code):
- Create a .js file with your functions
- Place in published course folder after publishing
- Reference functions from Storyline triggers
- Must manually add after each publish

**Use external files when**:
- Code is used across multiple triggers/slides
- Complex functions (20+ lines)
- Code that requires ongoing debugging
- Shared library functions

---

## Three Levels of JavaScript Usage

### Level 1: Simple Copy-Paste

No coding knowledge required — just find snippets and use them.

**Print current window**:
```javascript
window.print();
```

**Generate random number**:
```javascript
var player = GetPlayer();
var randomNum = Math.floor(Math.random() * 100) + 1;
player.SetVar("RandomNumber", randomNum);
```

**Get current date**:
```javascript
var player = GetPlayer();
var today = new Date();
player.SetVar("CurrentDate", today.toLocaleDateString());
```

**Count words in text entry**:
```javascript
var player = GetPlayer();
var userInput = player.GetVar("TextEntry");
var wordCount = userInput.trim().split(/\s+/).length;
player.SetVar("WordCount", wordCount);
```

### Level 2: Modifications and String Manipulation

Basic programming knowledge helpful.

**Capitalize first letter**:
```javascript
var player = GetPlayer();
var name = player.GetVar("UserName");
var capitalized = name.charAt(0).toUpperCase() + name.slice(1);
player.SetVar("FormattedName", capitalized);
```

**Email validation**:
```javascript
var player = GetPlayer();
var email = player.GetVar("EmailAddress");
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var isValid = emailRegex.test(email) ? 1 : 0;
player.SetVar("EmailValid", isValid);
```

**Days until a date**:
```javascript
var player = GetPlayer();
var targetDate = new Date("2026-12-31");
var today = new Date();
var diffDays = Math.ceil((targetDate - today) / (1000 * 60 * 60 * 24));
player.SetVar("DaysRemaining", diffDays);
```

### Level 3: Advanced Custom Solutions

Programming knowledge required.

**Dynamic leaderboard sorting**:
```javascript
var player = GetPlayer();
var players = [
    {name: player.GetVar("Player1Name"), score: parseInt(player.GetVar("Player1Score"))},
    {name: player.GetVar("Player2Name"), score: parseInt(player.GetVar("Player2Score"))},
    {name: player.GetVar("Player3Name"), score: parseInt(player.GetVar("Player3Score"))}
];
players.sort(function(a, b) { return b.score - a.score; });
for (var i = 0; i < players.length; i++) {
    player.SetVar("Rank" + (i+1) + "Name", players[i].name);
    player.SetVar("Rank" + (i+1) + "Score", players[i].score);
}
```

---

## Common Use Cases

### LMS Integration

**Get learner name from LMS**:
```javascript
var player = GetPlayer();
var lmsAPI = parent;
var rawName = lmsAPI.GetStudentName();
var nameArray = rawName.split(",");
var niceName = nameArray[1] + " " + nameArray[0];
player.SetVar("LearnerName", niceName);
```

**Send completion status**:
```javascript
var lmsAPI = parent;
lmsAPI.SetScore(90, 100, 0);
lmsAPI.SetStatus("completed");
```

### Player Manipulation (jQuery)

Storyline includes jQuery automatically.

**Hide/show menu**:
```javascript
$('.area-secondary').hide();    // hide
$('.area-secondary').show();    // show
$('.area-secondary').toggle();  // toggle
```

**Change Next button text**:
```javascript
$('.cs-button-next').text('Continue');
```

**Disable Next button, re-enable after 5 seconds**:
```javascript
$('.cs-button-next').prop('disabled', true).css('opacity', '0.5');
setTimeout(function() {
    $('.cs-button-next').prop('disabled', false).css('opacity', '1');
}, 5000);
```

**Find player element classes**: Use Chrome DevTools (F12) → Elements tab to inspect player structure.

### Calculations

**Calculate percentage**:
```javascript
var player = GetPlayer();
var correct = parseInt(player.GetVar("CorrectAnswers"));
var total = parseInt(player.GetVar("TotalQuestions"));
var percentage = Math.round((correct / total) * 100);
player.SetVar("ScorePercentage", percentage);
```

**Calculate average**:
```javascript
var player = GetPlayer();
var scores = [
    parseInt(player.GetVar("Score1")),
    parseInt(player.GetVar("Score2")),
    parseInt(player.GetVar("Score3"))
];
var average = Math.round(scores.reduce(function(a,b){return a+b;}, 0) / scores.length);
player.SetVar("AverageScore", average);
```

### Form Validation

**Check all required fields**:
```javascript
var player = GetPlayer();
var allComplete = (
    player.GetVar("Field1").trim() !== "" &&
    player.GetVar("Field2").trim() !== "" &&
    player.GetVar("Field3").trim() !== ""
) ? 1 : 0;
player.SetVar("AllFieldsComplete", allComplete);
```

---

## Best Practices

### Variable Naming

**Storyline variables**:
- No spaces allowed
- Case-sensitive
- Use camelCase: `userScore` not `user score`
- Prefix for organization: `quiz_Score`, `form_Email`

**JavaScript variables**:
- Always declare with `var`, `let`, or `const`
- Match Storyline variable names exactly (including case)

```javascript
// Good
var player = GetPlayer();
let userScore = player.GetVar("UserScore");

// Bad
player = GetPlayer();           // missing var
var x = player.GetVar("score"); // case mismatch with "UserScore"
```

### Always Use parseInt/parseFloat for Math

```javascript
// Wrong — concatenates as strings
var num1 = player.GetVar("Num1"); // "5"
var num2 = player.GetVar("Num2"); // "3"
var sum = num1 + num2;            // "53"

// Right
var num1 = parseInt(player.GetVar("Num1")); // 5
var num2 = parseInt(player.GetVar("Num2")); // 3
var sum = num1 + num2;                      // 8
```

### Error Handling

```javascript
try {
    var player = GetPlayer();
    var data = JSON.parse(player.GetVar("JsonData"));
    player.SetVar("Result", data.value);
} catch(error) {
    console.log("Error:", error);
    player.SetVar("ErrorOccurred", 1);
}
```

### Debugging

1. Publish course to web (not preview — JS runs differently)
2. Open in Chrome
3. Press F12 → Console tab
4. Add `console.log("value:", myVar);` to track values
5. Errors show with line numbers referencing `story_content/user.js`

---

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| `var score = player.GetVar(...)` without declaring `player` | Always declare `var player = GetPlayer();` first |
| Variable name "User Score" | No spaces — use "UserScore" |
| Math produces string concatenation | Wrap in `parseInt()` or `parseFloat()` |
| Missing semicolons | Add `;` at end of each statement |
| True/False variable unreliable in HTML5 | Use Number (1/0) instead |
| Code duplicated in 10 triggers | Move to external .js file with a function |

---

## Debugging Workflow

1. Write code in VS Code (syntax highlighting helps catch errors)
2. Paste into Storyline JavaScript trigger
3. Publish to web folder
4. Open in Chrome, press F12, check Console
5. Add `console.log()` statements to trace execution
6. Fix, republish, test again

---

## Resources

**Official**:
- Articulate Support: JavaScript Best Practices
- E-Learning Heroes Community: https://community.articulate.com

**Learning JavaScript**:
- freeCodeCamp: https://www.freecodecamp.org
- MDN Web Docs: https://developer.mozilla.org
- Khan Academy: https://www.khanacademy.org/computing/computer-programming

**Community Experts**:
- Zsolt Olah (rabbitoreg): https://www.rabbitoreg.com — Level 1-3 JS examples
- James Kingsley (eLearning Brothers): https://blog.elblearning.com — jQuery/HTML5 hacking
- Ashley Chiasson: *Mastering Articulate Storyline* (book) — JS chapter

**Tools**:
- VS Code: https://code.visualstudio.com (free code editor)
- Chrome DevTools: F12 in any Chrome window
