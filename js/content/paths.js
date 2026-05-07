// paths.js — Learning paths (expanded)

const LearningPaths = [
  {
    id: 'web-dev',
    name: 'Web Development',
    icon: '🌐',
    description: 'Become a full-stack web developer',
    estimatedHours: 60,
    courses: [
      { courseId: 'html', required: true },
      { courseId: 'css', required: true },
      { courseId: 'javascript', required: true }
    ],
    milestones: [
      { title: 'HTML Basics', description: 'Complete HTML course', courseId: 'html' },
      { title: 'Styling Master', description: 'Complete CSS course', courseId: 'css' },
      { title: 'Interactive Web', description: 'Complete JavaScript course', courseId: 'javascript' }
    ]
  },
  {
    id: 'game-dev',
    name: 'Game Development',
    icon: '🎮',
    description: 'Create games with JavaScript and Lua',
    estimatedHours: 45,
    courses: [
      { courseId: 'javascript', required: true },
      { courseId: 'lua', required: true },
      { courseId: 'html', required: false }
    ],
    milestones: [
      { title: 'JavaScript Fundamentals', description: 'Master JavaScript basics', courseId: 'javascript' },
      { title: 'Lua Scripting', description: 'Learn Lua for game logic', courseId: 'lua' },
      { title: 'Canvas Graphics', description: 'Learn HTML5 Canvas', courseId: 'html' }
    ]
  },
  {
    id: 'data-science',
    name: 'Data Science',
    icon: '📊',
    description: 'Analyze data with Python',
    estimatedHours: 50,
    courses: [
      { courseId: 'python', required: true },
      { courseId: 'logic-gates', required: false }
    ],
    milestones: [
      { title: 'Python Basics', description: 'Learn Python fundamentals', courseId: 'python' },
      { title: 'Data Structures', description: 'Master lists, dicts, and sets', courseId: 'python' },
      { title: 'Logic & Algorithms', description: 'Understand computational thinking', courseId: 'logic-gates' }
    ]
  },
  {
    id: 'scripting-automation',
    name: 'Scripting & Automation',
    icon: '🤖',
    description: 'Automate tasks with Python and Lua',
    estimatedHours: 40,
    courses: [
      { courseId: 'python', required: true },
      { courseId: 'lua', required: true }
    ],
    milestones: [
      { title: 'Python Scripting', description: 'Write Python automation scripts', courseId: 'python' },
      { title: 'Lua Scripting', description: 'Master Lua for lightweight automation', courseId: 'lua' }
    ]
  },
  {
    id: 'cs-fundamentals',
    name: 'Computer Science Fundamentals',
    icon: '🎓',
    description: 'Learn core CS concepts with logic and Python',
    estimatedHours: 55,
    courses: [
      { courseId: 'logic-gates', required: true },
      { courseId: 'python', required: true }
    ],
    milestones: [
      { title: 'Digital Logic', description: 'Master logic gates and circuits', courseId: 'logic-gates' },
      { title: 'Programming Basics', description: 'Learn Python fundamentals', courseId: 'python' },
      { title: 'Algorithms', description: 'Implement algorithms in Python', courseId: 'python' }
    ]
  },
  {
    id: 'full-stack',
    name: 'Full Stack Development',
    icon: '🚀',
    description: 'Master frontend and backend development',
    estimatedHours: 80,
    courses: [
      { courseId: 'html', required: true },
      { courseId: 'css', required: true },
      { courseId: 'javascript', required: true },
      { courseId: 'python', required: true }
    ],
    milestones: [
      { title: 'Frontend Basics', description: 'HTML, CSS, JavaScript', courseId: 'javascript' },
      { title: 'Backend Development', description: 'Python for servers', courseId: 'python' },
      { title: 'Full Stack Project', description: 'Build a complete web app', courseId: 'python' }
    ]
  },
  {
    id: 'game-scripting',
    name: 'Game Scripting',
    icon: '🕹️',
    description: 'Script games with Lua and understand game logic',
    estimatedHours: 35,
    courses: [
      { courseId: 'lua', required: true },
      { courseId: 'logic-gates', required: true }
    ],
    milestones: [
      { title: 'Lua Basics', description: 'Master Lua fundamentals', courseId: 'lua' },
      { title: 'Game Logic', description: 'Understand boolean logic for games', courseId: 'logic-gates' },
      { title: 'Advanced Scripting', description: 'Build complex game systems', courseId: 'lua' }
    ]
  },
  {
    id: 'frontend-specialist',
    name: 'Frontend Specialist',
    icon: '💻',
    description: 'Master modern frontend development',
    estimatedHours: 50,
    courses: [
      { courseId: 'html', required: true },
      { courseId: 'css', required: true },
      { courseId: 'javascript', required: true }
    ],
    milestones: [
      { title: 'HTML5 Mastery', description: 'Semantic HTML and accessibility', courseId: 'html' },
      { title: 'CSS Expert', description: 'Advanced layouts and animations', courseId: 'css' },
      { title: 'JavaScript Pro', description: 'Modern JS and frameworks', courseId: 'javascript' }
    ]
  }
];
