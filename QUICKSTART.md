# Quick Start Guide

## 🚀 Run Locally

1. **Open the project**
   ```bash
   cd path/to/codelearn
   ```

2. **Open in browser**
   - Simply double-click `index.html`, OR
   - Use a local server (recommended):
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (if you have http-server installed)
     npx http-server
     ```
   - Visit `http://localhost:8000`

## 🌐 Deploy to GitHub Pages

1. **Create a GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/codelearn.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under "Source", select **main** branch and **/ (root)** folder
   - Click **Save**
   - Your site will be live at `https://yourusername.github.io/codelearn/`

## 🎯 First Steps

1. **Home Page**: See your stats, streak, and level
2. **Browse Courses**: Click "Courses" to see all available courses
3. **Start Learning**: Pick a course and start your first lesson
4. **Daily Challenge**: Complete daily challenges for bonus XP
5. **Sandbox**: Experiment with code in the free-play sandbox

## 🎮 How to Play

### Hearts System
- You start with 5 hearts ❤️❤️❤️❤️❤️
- Wrong answers cost 1 heart
- Hearts regenerate 1 every 10 minutes
- Daily challenges don't cost hearts!

### XP & Levels
- Earn 10 XP per correct answer
- Earn 20 XP bonus for perfect lessons (no mistakes)
- Progress through 7 levels:
  - Level 1: Beginner (0 XP)
  - Level 2: Novice (100 XP)
  - Level 3: Apprentice (300 XP)
  - Level 4: Intermediate (600 XP)
  - Level 5: Advanced (1000 XP)
  - Level 6: Expert (1500 XP)
  - Level 7: Master (2500 XP)

### Streaks
- Complete at least one lesson per day
- Build your streak to unlock badges
- Don't break the chain! 🔥

## ⌨️ Keyboard Shortcuts

- `?` — Show shortcuts help
- `Ctrl+Enter` (or `Cmd+Enter` on Mac) — Run code
- `H` — Get a hint during exercises
- `Esc` — Close overlays

## 🎨 Customization

### Change Theme
1. Click the moon/sun icon in the navbar, OR
2. Go to Settings → Appearance → Theme

### Change Accent Color
1. Go to Settings → Appearance → Accent Color
2. Choose from Indigo, Emerald, Rose, or Amber

### Adjust Editor Font Size
1. Go to Settings → Appearance → Editor Font Size
2. Drag the slider (12-24px)

## 💾 Data Management

### Export Your Progress
1. Go to Settings → Data Management
2. Click "Export Data"
3. Save the JSON file

### Import Progress
1. Go to Settings → Data Management
2. Click "Import Data"
3. Select your JSON file

### Reset Everything
1. Go to Settings → Data Management
2. Click "Reset All Data"
3. Confirm (⚠️ This cannot be undone!)

## 🐛 Troubleshooting

### Code won't run
- Check your browser console for errors (F12)
- Make sure you're using a modern browser (Chrome 90+, Firefox 88+, Safari 14+)
- For Python/SQL/Lua, wait for CDN libraries to load (first run may be slow)

### Progress not saving
- Check if localStorage is enabled in your browser
- Make sure you're not in private/incognito mode
- Try exporting and re-importing your data

### Hearts not regenerating
- Hearts regenerate 1 every 10 minutes automatically
- Refresh the page to see updated heart count
- Check the navbar for current heart status

## 📚 Course Recommendations

### Complete Beginner
1. Start with **HTML** (basics of web pages)
2. Then **CSS** (styling)
3. Then **JavaScript** (interactivity)
4. Follow the **Web Development** path

### Want to Learn Programming
1. Start with **Python** (easiest to learn)
2. Try **Logic Gates** (computational thinking)
3. Follow the **Data Science** path

### Already Know Some Coding
1. Jump into **Challenges** (test your skills)
2. Try **Daily Challenges** (quick practice)
3. Use **Sandbox** (experiment freely)

## 🎯 Tips for Success

1. **Learn Daily**: Even 10 minutes a day builds your streak
2. **Use Hints Wisely**: Hints help you learn, but try first!
3. **Perfect Runs**: Complete lessons without mistakes for bonus XP
4. **Experiment**: Use the Sandbox to try new ideas
5. **Track Progress**: Check Stats page to see your growth

## 🤝 Need Help?

- Read the full **README.md** for technical details
- Check the **keyboard shortcuts** overlay (press `?`)
- Experiment in the **Sandbox** to test concepts
- Review completed lessons anytime

---

**Happy Learning! 🚀**
