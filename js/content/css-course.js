// css-course.js — CSS course (interactive)

const CSSCourse = {
  id: 'css',
  name: 'CSS Styling',
  icon: '🎨',
  description: 'Style your web pages with CSS',
  difficulty: 'beginner',
  estimatedHours: 3,
  modules: [
    {
      id: 'css-basics',
      name: 'CSS Basics',
      lessons: [
        {
          id: 'css-intro', title: 'What is CSS?', description: 'Introduction to CSS',
          exercises: [
            { type: 'read-and-run', question: 'CSS styles HTML. Run this to see the difference!',
              explanation: 'CSS (Cascading Style Sheets) controls how HTML looks. A CSS rule has a **selector** (what to style) and **declarations** (how to style it).',
              language: 'html',
              starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  body { background: #1a1a2e; color: white; font-family: sans-serif; }\n  h1 { color: #6366f1; font-size: 2rem; }\n  p { color: #94a3b8; line-height: 1.6; }\n  .highlight { background: #6366f133; padding: 0.5rem; border-radius: 8px; }\n</style>\n</head>\n<body>\n  <h1>CSS is Awesome!</h1>\n  <p>Without CSS, pages look plain.</p>\n  <p class="highlight">With CSS, they look great!</p>\n</body>\n</html>' },
            { type: 'multiple-choice', question: 'What does CSS stand for?',
              options: ['Computer Style Sheets','Cascading Style Sheets','Creative Style System','Colorful Style Sheets'],
              correctAnswer: 1, hint: 'Cascading Style Sheets.' },
          ]
        },
        {
          id: 'css-selectors', title: 'Selectors', description: 'Target elements with selectors',
          exercises: [
            { type: 'read-and-run', question: 'CSS selectors target elements. Run this!',
              explanation: '`.class` targets elements with that class. `#id` targets the element with that id. `tag` targets all elements of that type.',
              language: 'html',
              starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  p { color: blue; }\n  .special { color: red; font-weight: bold; }\n  #unique { background: yellow; padding: 5px; }\n</style>\n</head>\n<body>\n  <p>Regular paragraph (blue)</p>\n  <p class="special">Special class (red bold)</p>\n  <p id="unique">Unique ID (yellow background)</p>\n</body>\n</html>' },
            { type: 'code-writing', question: 'Write CSS to make all h1 tags purple and centered.',
              language: 'css', starterCode: '/* Style h1 tags */\n',
              checkFunction: (code) => code.includes('h1') && (code.includes('purple') || code.includes('#')) && code.includes('center'),
              hint: 'h1 { color: purple; text-align: center; }' },
            { type: 'code-writing', question: 'Write CSS to give elements with class "card" a white background and 1rem padding.',
              language: 'css', starterCode: '',
              checkFunction: (code) => code.includes('.card') && code.includes('background') && code.includes('padding'),
              hint: '.card { background: white; padding: 1rem; }' },
          ]
        },
        {
          id: 'css-colors', title: 'Colors', description: 'Color values in CSS',
          exercises: [
            { type: 'read-and-run', question: 'CSS supports many color formats. Run this!',
              explanation: 'Colors can be named (`red`), hex (`#ff0000`), rgb (`rgb(255,0,0)`), or rgba (with transparency).',
              language: 'html',
              starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .named   { color: tomato; }\n  .hex     { color: #6366f1; }\n  .rgb     { color: rgb(16, 185, 129); }\n  .rgba    { background: rgba(99, 102, 241, 0.2); padding: 5px; }\n  .gradient { background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 10px; }\n</style>\n</head>\n<body>\n  <p class="named">Named color: tomato</p>\n  <p class="hex">Hex color: #6366f1</p>\n  <p class="rgb">RGB color: rgb(16,185,129)</p>\n  <p class="rgba">RGBA with transparency</p>\n  <p class="gradient">Linear gradient background</p>\n</body>\n</html>' },
            { type: 'code-writing', question: 'Set body background to #1a1a2e and text color to white.',
              language: 'css', starterCode: 'body {\n  \n}',
              checkFunction: (code) => code.includes('background') && code.includes('color'),
              hint: 'background-color: #1a1a2e;\ncolor: white;' },
          ]
        },
        {
          id: 'css-box-model', title: 'The Box Model', description: 'margin, padding, border',
          exercises: [
            { type: 'read-and-run', question: 'Every element is a box. Run this to see the box model!',
              explanation: 'From inside out: **content** → **padding** (inside space) → **border** → **margin** (outside space). `box-sizing: border-box` makes sizing predictable.',
              language: 'html',
              starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .box {\n    width: 200px;\n    padding: 20px;\n    border: 3px solid #6366f1;\n    margin: 20px;\n    background: #6366f122;\n    color: white;\n  }\n  * { box-sizing: border-box; }\n</style>\n</head>\n<body style="background:#1a1a2e;">\n  <div class="box">I am a box!\npadding: 20px\nborder: 3px solid\nmargin: 20px</div>\n</body>\n</html>' },
            { type: 'code-writing', question: 'Add 20px padding, 10px margin, and a 2px solid blue border to .card.',
              language: 'css', starterCode: '.card {\n  \n}',
              checkFunction: (code) => code.includes('padding') && code.includes('margin') && code.includes('border'),
              hint: 'padding: 20px;\nmargin: 10px;\nborder: 2px solid blue;' },
          ]
        },
        {
          id: 'css-flexbox', title: 'Flexbox', description: 'Flexible layouts',
          exercises: [
            { type: 'read-and-run', question: 'Flexbox makes layouts easy. Run this!',
              explanation: '`display: flex` turns a container into a flex container. `justify-content` aligns items horizontally, `align-items` vertically.',
              language: 'html',
              starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    gap: 1rem;\n    padding: 1rem;\n    background: #1e293b;\n    min-height: 100px;\n  }\n  .item {\n    padding: 1rem 2rem;\n    background: #6366f1;\n    color: white;\n    border-radius: 8px;\n  }\n</style>\n</head>\n<body style="background:#0f172a;">\n  <div class="container">\n    <div class="item">Item 1</div>\n    <div class="item">Item 2</div>\n    <div class="item">Item 3</div>\n  </div>\n</body>\n</html>' },
            { type: 'code-writing', question: 'Create a flex container that centers its children both horizontally and vertically.',
              language: 'css', starterCode: '.container {\n  height: 200px;\n  \n}',
              checkFunction: (code) => code.includes('display') && code.includes('flex') && code.includes('center'),
              hint: 'display: flex;\njustify-content: center;\nalign-items: center;' },
          ]
        },
        {
          id: 'css-grid', title: 'CSS Grid', description: 'Two-dimensional layouts',
          exercises: [
            { type: 'read-and-run', question: 'CSS Grid creates two-dimensional layouts. Run this!',
              explanation: '`display: grid` with `grid-template-columns` defines columns. `1fr` means one fraction of available space. `gap` adds spacing.',
              language: 'html',
              starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 1rem;\n    padding: 1rem;\n    background: #1e293b;\n  }\n  .cell {\n    padding: 2rem;\n    background: #6366f1;\n    color: white;\n    border-radius: 8px;\n    text-align: center;\n  }\n</style>\n</head>\n<body style="background:#0f172a;">\n  <div class="grid">\n    <div class="cell">1</div>\n    <div class="cell">2</div>\n    <div class="cell">3</div>\n    <div class="cell">4</div>\n    <div class="cell">5</div>\n    <div class="cell">6</div>\n  </div>\n</body>\n</html>' },
            { type: 'code-writing', question: 'Create a 3-column grid with equal columns and 20px gap.',
              language: 'css', starterCode: '.grid {\n  \n}',
              checkFunction: (code) => code.includes('grid') && code.includes('repeat') && code.includes('gap'),
              hint: 'display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: 20px;' },
          ]
        },
        {
          id: 'css-responsive', title: 'Responsive Design', description: 'Media queries',
          exercises: [
            { type: 'read-and-run', question: 'Media queries make pages responsive. Run this!',
              explanation: 'Media queries apply styles only when certain conditions are met (like screen width). Mobile-first means writing mobile styles first, then adding desktop styles.',
              language: 'html',
              starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .box {\n    background: #6366f1;\n    color: white;\n    padding: 1rem;\n    text-align: center;\n    border-radius: 8px;\n  }\n  /* Mobile: 1 column */\n  .grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }\n  \n  /* Tablet and up: 2 columns */\n  @media (min-width: 600px) {\n    .grid { grid-template-columns: 1fr 1fr; }\n  }\n  \n  /* Desktop: 3 columns */\n  @media (min-width: 900px) {\n    .grid { grid-template-columns: 1fr 1fr 1fr; }\n  }\n</style>\n</head>\n<body style="background:#0f172a;">\n  <div class="grid">\n    <div class="box">Box 1</div>\n    <div class="box">Box 2</div>\n    <div class="box">Box 3</div>\n  </div>\n</body>\n</html>' },
            { type: 'code-writing', question: 'Write a media query that changes font-size to 24px when screen is wider than 768px.',
              language: 'css', starterCode: 'body { font-size: 16px; }\n\n/* Add media query */\n',
              checkFunction: (code) => code.includes('@media') && code.includes('768') && code.includes('24px'),
              hint: '@media (min-width: 768px) { body { font-size: 24px; } }' },
          ]
        },
        {
          id: 'css-animations', title: 'Transitions & Animations', description: 'Animate with CSS',
          exercises: [
            { type: 'read-and-run', question: 'CSS can animate elements. Run this!',
              explanation: '`transition` smoothly changes a property over time. `@keyframes` + `animation` creates complex animations.',
              language: 'html',
              starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .btn {\n    padding: 1rem 2rem;\n    background: #6366f1;\n    color: white;\n    border: none;\n    border-radius: 8px;\n    cursor: pointer;\n    transition: background 0.3s ease, transform 0.2s ease;\n  }\n  .btn:hover { background: #4f46e5; transform: scale(1.05); }\n  \n  @keyframes spin {\n    from { transform: rotate(0deg); }\n    to   { transform: rotate(360deg); }\n  }\n  .spinner {\n    width: 40px; height: 40px;\n    background: #10b981;\n    border-radius: 50%;\n    animation: spin 1s linear infinite;\n    margin-top: 1rem;\n  }\n</style>\n</head>\n<body style="background:#0f172a;padding:2rem;">\n  <button class="btn">Hover me!</button>\n  <div class="spinner"></div>\n</body>\n</html>' },
            { type: 'code-writing', question: 'Add a 0.3s ease transition on background-color to .btn.',
              language: 'css', starterCode: '.btn {\n  background: blue;\n  color: white;\n  padding: 1rem;\n  \n}',
              checkFunction: (code) => code.includes('transition') && code.includes('0.3s'),
              hint: 'transition: background-color 0.3s ease;' },
          ]
        },
      ]
    },
  ]
};
