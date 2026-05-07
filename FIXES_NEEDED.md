# CodeLearn Fixes Needed

## Critical Issues

### 1. Back Buttons Not Working ✅
- **Location**: Settings and Stats pages
- **Issue**: onclick="App.navigate('home')" doesn't work
- **Fix**: Change to use event listeners instead of inline onclick

### 2. Lesson Content Too Short ❌
- **Issue**: All courses have only 5-7 lessons, need 10+ per module
- **Courses to expand**:
  - Python: Add 10+ lessons per module (currently has 5 modules)
  - JavaScript: Add 10+ lessons per module
  - HTML: Add 10+ lessons per module
  - CSS: Add 10+ lessons per module
  - Lua: Add 10+ lessons per module (focus on print() and variables early)
  - Logic Gates: Add 10+ lessons per module

### 3. Logic Gate Wiring System ❌
- **Current**: Click to start wire, click to end wire
- **Needed**:
  - Wire follows mouse cursor
  - Right-click to cancel wire
  - Add light bulb output component to visualize results
  - Use actual logic gate symbols (clip art style)

### 4. More Learning Paths ❌
- **Current**: Only 3 paths (Web Dev, Game Dev, Data Science)
- **Needed**: Add paths for:
  - Scripting & Automation (Python + Lua)
  - Computer Science Fundamentals (Logic Gates + Python)
  - Full Stack Development (HTML + CSS + JavaScript + Python)
  - Game Scripting (Lua + Logic Gates)

### 5. More Challenges ❌
- **Current**: Limited challenges
- **Needed**: Add 10+ challenges per language:
  - Python challenges
  - JavaScript challenges
  - Lua challenges
  - HTML/CSS challenges
  - Logic gate challenges

## Implementation Plan

1. Fix back buttons (quick fix)
2. Expand Lua course with focus on print() and variables
3. Expand all other courses
4. Improve circuit.js with mouse-following wires
5. Add more paths
6. Add more challenges
