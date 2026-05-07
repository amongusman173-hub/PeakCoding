# CodeLearn — Free Interactive Coding Education

A Duolingo-style coding education platform built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools — just open `index.html` in your browser!

## ✨ Features

### 🎮 Gamification
- **Hearts System**: 5 hearts, lose 1 per wrong answer, regenerate 1 every 10 minutes
- **XP & Levels**: Earn XP, progress through 7 levels (Beginner → Master)
- **Streak Tracking**: Daily streak counter to keep you motivated
- **Badges**: 20+ achievement badges for milestones
- **Visual Effects**: Confetti, floating XP numbers, screen shake, level-up celebrations

### 📚 Content
- **5 Courses**: Python, JavaScript, HTML, CSS, Logic Gates
- **50+ Lessons**: Interactive exercises across all courses
- **10+ Challenges**: Easy, medium, and hard coding challenges
- **30 Daily Challenges**: Rotating daily challenges for bonus XP
- **3 Learning Paths**: Web Dev, Game Dev, Data Science

### 💻 Code Execution
- **In-Browser**: JavaScript, HTML, CSS run in iframe
- **Python**: Via Pyodide CDN
- **SQL**: Via sql.js CDN
- **Lua**: Via Fengari CDN
- **18+ Languages**: Java, C, C++, Rust, Go, etc. via Piston API

### 🎨 UI/UX
- **Liquid Glass Design**: Frosted glass panels with backdrop-filter blur
- **Dark/Light Themes**: Toggle between themes
- **4 Accent Colors**: Indigo, Emerald, Rose, Amber
- **Fully Responsive**: 320px to 2560px
- **Accessible**: WCAG 2.1 AA compliant, keyboard shortcuts
- **Reduced Motion**: Respects `prefers-reduced-motion`

### 🔌 Logic Gate Simulator
- Drag-and-drop circuit builder on HTML5 Canvas
- 8 gate types: AND, OR, NOT, NAND, NOR, XOR, XNOR, INPUT, OUTPUT
- Real-time boolean evaluation
- Wire drawing between gates

### 💾 Data Persistence
- All progress saved in localStorage
- No accounts needed
- Export/import data as JSON
- Reset option available

## 🚀 Getting Started

1. **Clone or download** this repository
2. **Open `index.html`** in any modern browser
3. **Start learning!** No installation required

### For GitHub Pages

1. Push to GitHub
2. Go to Settings → Pages
3. Select branch and root folder
4. Your site will be live at `https://username.github.io/repo-name/`

## 📁 Project Structure

```
codelearn/
├── index.html              # Main HTML file
├── manifest.json           # PWA manifest
├── css/
│   └── style.css          # All styles (Liquid Glass UI)
├── js/
│   ├── app.js             # Router and app initialization
│   ├── storage.js         # localStorage wrapper
│   ├── levels.js          # Level system
│   ├── badges.js          # Badge system
│   ├── vfx.js             # Visual effects
│   ├── runner.js          # Code execution engine
│   ├── editor.js          # Code editor
│   ├── circuit.js         # Logic gate simulator
│   ├── exercises.js       # Exercise renderers
│   ├── lesson.js          # Lesson player state machine
│   ├── content/           # Course content
│   │   ├── index.js       # Content registry
│   │   ├── python.js      # Python course
│   │   ├── javascript.js  # JavaScript course
│   │   ├── html.js        # HTML course
│   │   ├── css-course.js  # CSS course
│   │   ├── logic-gates.js # Logic Gates course
│   │   ├── challenges.js  # Code challenges
│   │   ├── daily.js       # Daily challenges
│   │   └── paths.js       # Learning paths
│   └── pages/             # Page components
│       ├── home.js        # Home/dashboard
│       ├── courses.js     # Course catalog
│       ├── course-detail.js # Course detail
│       ├── lesson-player.js # Lesson player
│       ├── sandbox.js     # Code sandbox
│       ├── challenges.js  # Challenges page
│       ├── daily.js       # Daily challenge
│       ├── paths.js       # Learning paths
│       ├── stats.js       # Stats dashboard
│       └── settings.js    # Settings page
└── assets/
    └── icon.svg           # App icon
```

## ⌨️ Keyboard Shortcuts

- `?` — Show/hide shortcuts overlay
- `Ctrl+Enter` / `Cmd+Enter` — Run code
- `H` — Get hint (during exercise)
- `→` — Next exercise (after correct answer)
- `Esc` — Close overlays

## 🎯 Exercise Types

1. **Multiple Choice**: Select the correct answer
2. **Fill in the Blank**: Type the missing word/code
3. **Output Prediction**: Predict what code will output
4. **Code Writing**: Write code to solve a problem
5. **Circuit Building**: Build logic gate circuits
6. **Truth Tables**: Complete truth tables for logic gates

## 🏆 Gamification Details

### Hearts
- Start with 5 hearts
- Lose 1 heart per wrong answer
- Regenerate 1 heart every 10 minutes
- Daily challenges don't deduct hearts

### XP & Levels
- Earn 10 XP per correct answer
- Earn 20 XP bonus for perfect lessons
- 7 levels: Beginner (0), Novice (100), Apprentice (300), Intermediate (600), Advanced (1000), Expert (1500), Master (2500)

### Badges
- First Steps, Week Warrior, Monthly Master
- XP milestones (100, 500, 1000, 2500)
- Course completion badges
- Challenge completion badges
- Perfectionist badge

## 🎨 Customization

### Themes
- Dark (default)
- Light

### Accent Colors
- Indigo (default)
- Emerald
- Rose
- Amber

### Editor
- Adjustable font size (12-24px)
- Syntax highlighting (via CodeMirror 6)
- Auto-save to localStorage

## 🔧 Technical Details

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

### Dependencies (CDN)
- Pyodide (Python execution)
- sql.js (SQL execution)
- Fengari (Lua execution)
- Piston API (other languages)

### Performance
- Lazy loading of CDN resources
- Efficient localStorage usage
- Canvas-based circuit rendering
- Minimal DOM manipulation

## 📝 Adding Content

### Add a New Course

1. Create `js/content/your-course.js`
2. Define course object with modules and lessons
3. Register in `js/content/index.js`

Example:
```javascript
const YourCourse = {
  id: 'your-course',
  name: 'Your Course',
  icon: '🎯',
  description: 'Learn something awesome',
  difficulty: 'beginner',
  estimatedHours: 10,
  modules: [
    {
      id: 'module-1',
      name: 'Module 1',
      lessons: [
        {
          id: 'lesson-1',
          title: 'Lesson 1',
          description: 'First lesson',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'What is 2+2?',
              options: ['3', '4', '5', '6'],
              correctAnswer: 1,
              hint: 'Count on your fingers!'
            }
          ]
        }
      ]
    }
  ]
};
```

### Add a Challenge

Add to `js/content/challenges.js`:
```javascript
{
  id: 'my-challenge',
  title: 'My Challenge',
  difficulty: 'easy',
  language: 'javascript',
  description: 'Solve this problem',
  starterCode: '// Your code here\n',
  expectedOutput: '42',
  xpReward: 30
}
```

## 🤝 Contributing

This is a standalone educational project. Feel free to:
- Fork and customize for your own use
- Add more courses and challenges
- Improve the UI/UX
- Fix bugs

## 📄 License

MIT License — Free to use, modify, and distribute.

## 🙏 Credits

- Built with vanilla JavaScript
- Icons: Unicode emoji
- Code execution: Pyodide, sql.js, Fengari, Piston API
- Inspired by Duolingo's gamification approach

---

**Happy Learning! 🚀**
