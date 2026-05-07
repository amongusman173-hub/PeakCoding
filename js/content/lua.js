// lua.js — Lua Programming Course (game-focused, interactive)

const LuaCourse = {
  id: 'lua',
  name: 'Lua Programming',
  icon: '🌙',
  description: 'Master Lua scripting from basics to advanced',
  difficulty: 'beginner',
  estimatedHours: 4,
  modules: [
    {
      id: 'lua-printing',
      name: 'Printing & Output',
      lessons: [
        {
          id: 'lua-hello', title: 'Hello, Lua!', description: 'Your very first Lua program',
          exercises: [
            { type: 'read-and-run', question: 'Run your first Lua program!',
              explanation: 'In Lua, `print()` shows output. It\'s the most important function you\'ll use. Run the code below!',
              language: 'lua', starterCode: 'print("Hello, Lua!")\nprint("I am learning to code!")\nprint("Lua is awesome!")' },
            { type: 'code-writing', question: 'Print "Hello, Lua!" to the output.',
              language: 'lua', starterCode: '-- Write your code here\n', expectedOutput: 'Hello, Lua!',
              hint: 'Use print("Hello, Lua!")' },
            { type: 'multiple-choice', question: 'What function prints output in Lua?',
              options: ['console.log()', 'print()', 'echo()', 'output()'], correctAnswer: 1,
              hint: 'Lua uses a simple built-in called print().' },
            { type: 'code-writing', question: 'Print three separate lines: "Line 1", "Line 2", "Line 3".',
              language: 'lua', starterCode: '',
              checkFunction: (code, result) => result.output.includes('Line 1') && result.output.includes('Line 3'),
              hint: 'Call print() three times.' },
          ]
        },
        {
          id: 'lua-print-numbers', title: 'Printing Numbers & Math', description: 'Print numbers and do math',
          exercises: [
            { type: 'read-and-run', question: 'Lua can do math inside print(). Run this!',
              explanation: 'You can put math directly inside `print()`. Lua evaluates it first, then prints the result.',
              language: 'lua', starterCode: 'print(10 + 5)\nprint(100 - 37)\nprint(6 * 7)\nprint(10 / 4)\nprint(2^8)\nprint(17 % 5)  -- modulo (remainder)' },
            { type: 'code-writing', question: 'Print the result of 6 * 7.',
              language: 'lua', starterCode: '', expectedOutput: '42', hint: 'print(6 * 7)' },
            { type: 'code-writing', question: 'Print 2 to the power of 10. (Use ^ for power)',
              language: 'lua', starterCode: '', expectedOutput: '1024', hint: 'print(2^10)' },
            { type: 'multiple-choice', question: 'What does print(10 / 4) output in Lua?',
              options: ['2', '2.5', '3', 'Error'], correctAnswer: 1,
              hint: 'Lua division returns a float.' },
            { type: 'code-writing', question: 'Print the result of (8 + 2) * 5.',
              language: 'lua', starterCode: '', expectedOutput: '50', hint: 'print((8 + 2) * 5)' },
          ]
        },
        {
          id: 'lua-comments', title: 'Comments with --', description: 'What are comments and why use them',
          exercises: [
            { type: 'read-and-run', question: 'Comments explain your code. Run this to see how they work!',
              explanation: 'A comment starts with `--`. Lua ignores everything after `--` on that line. Comments are notes for YOU — they don\'t affect how the code runs.',
              language: 'lua', starterCode: '-- This is a comment. Lua ignores this line.\nprint("Hello!") -- comment after code\n\n-- Set the player\'s starting score\nplayerScore = 0\nprint(playerScore)\n\n--[[\n  Multi-line comment block.\n  Lua ignores all of this.\n]]\nprint("Comments are great!")' },
            { type: 'multiple-choice', question: 'What does Lua do with a comment (-- text)?',
              options: ['Runs it as code', 'Ignores it completely', 'Prints it to output', 'Causes an error'],
              correctAnswer: 1, hint: 'Comments are for humans, not computers.' },
            { type: 'code-writing', question: 'Write a comment explaining what the code does, then print "Lua is fun!"',
              language: 'lua', starterCode: '-- (write your comment here)\n',
              checkFunction: (code, result) => code.includes('--') && result.output.includes('Lua is fun!'),
              hint: '-- This prints a message\nprint("Lua is fun!")' },
            { type: 'fill-blank', question: 'In Lua, a single-line comment starts with ___',
              acceptedAnswers: ['--', '-- '], hint: 'Two dashes.' },
            { type: 'multiple-choice', question: 'How do you write a multi-line comment in Lua?',
              options: ['/* comment */', '// comment //', '--[[ comment ]]', '# comment #'],
              correctAnswer: 2, hint: 'Lua uses --[[ to start and ]] to end a block comment.' },
          ]
        },
        {
          id: 'lua-print-concat', title: 'Joining Text with ..', description: 'Combine strings',
          exercises: [
            { type: 'read-and-run', question: 'The .. operator joins strings. Run this!',
              explanation: '`..` is Lua\'s string concatenation operator. It joins text together. You can join strings and numbers.',
              language: 'lua', starterCode: 'print("Hello" .. " " .. "World!")\nprint("Score: " .. 99)\nprint("Level " .. 5 .. " reached!")' },
            { type: 'code-writing', question: 'Print "I love Lua!" by joining "I love " and "Lua!" with ..',
              language: 'lua', starterCode: '', expectedOutput: 'I love Lua!', hint: 'print("I love " .. "Lua!")' },
            { type: 'multiple-choice', question: 'What operator joins strings in Lua?',
              options: ['+', '&', '..', '++'], correctAnswer: 2, hint: 'Two dots: ..' },
            { type: 'code-writing', question: 'Print "Player score: 100" using .. to join the text and number.',
              language: 'lua', starterCode: 'score = 100\n',
              checkFunction: (code, result) => result.output.includes('Player score: 100'),
              hint: 'print("Player score: " .. score)' },
          ]
        },
      ]
    },
    {
      id: 'lua-variables',
      name: 'Variables',
      lessons: [
        {
          id: 'lua-var-basics', title: 'Creating Variables', description: 'Store values in variables',
          exercises: [
            { type: 'read-and-run', question: 'Variables store values. Run this game example!',
              explanation: 'In Lua, create a variable by writing `name = value`. No keyword needed! Variables are like labeled boxes that hold data.',
              language: 'lua', starterCode: '-- Game variables\nplayerScore = 0\nplayerName = "Hero"\nplayerHealth = 100\n\nprint(playerName)\nprint("Score: " .. playerScore)\nprint("Health: " .. playerHealth)' },
            { type: 'code-writing', question: 'Create a variable playerScore = 5 and print it.',
              language: 'lua', starterCode: '-- Create playerScore and print it\n', expectedOutput: '5',
              hint: 'playerScore = 5\nprint(playerScore)' },
            { type: 'code-writing', question: 'Create playerName = "Hero" and print "Player: Hero".',
              language: 'lua', starterCode: 'playerName = "Hero"\n',
              checkFunction: (code, result) => result.output.includes('Player: Hero'),
              hint: 'print("Player: " .. playerName)' },
            { type: 'multiple-choice', question: 'How do you create a variable in Lua?',
              options: ['var score = 5', 'let score = 5', 'score = 5', 'int score = 5'],
              correctAnswer: 2, hint: 'Lua does not need a keyword for global variables.' },
            { type: 'code-writing', question: 'Create x = 10 and y = 20, then print their sum.',
              language: 'lua', starterCode: 'x = 10\ny = 20\n', expectedOutput: '30',
              hint: 'print(x + y)' },
            { type: 'code-writing', question: 'Create three variables: playerScore = 0, playerLevel = 1, playerHealth = 100. Print all three.',
              language: 'lua', starterCode: '',
              checkFunction: (code, result) => result.output.includes('0') && result.output.includes('1') && result.output.includes('100'),
              hint: 'Create each variable then print each one.' },
          ]
        },
        {
          id: 'lua-var-change', title: 'Updating Variables', description: 'Change variable values',
          exercises: [
            { type: 'read-and-run', question: 'Variables can be updated. Run this game score example!',
              explanation: 'Assigning to a variable again replaces its old value. This is how you track scores, health, and levels in games.',
              language: 'lua', starterCode: 'playerScore = 0\nprint("Start: " .. playerScore)\n\nplayerScore = playerScore + 10\nprint("After pickup: " .. playerScore)\n\nplayerScore = playerScore + 25\nprint("After boss: " .. playerScore)\n\nplayerHealth = 100\nplayerHealth = playerHealth - 20\nprint("Health: " .. playerHealth)' },
            { type: 'code-writing', question: 'Start with playerScore = 0, add 10, then print playerScore.',
              language: 'lua', starterCode: 'playerScore = 0\n-- Add 10 to playerScore\n', expectedOutput: '10',
              hint: 'playerScore = playerScore + 10\nprint(playerScore)' },
            { type: 'code-writing', question: 'Start with playerHealth = 100, subtract 25 (damage), then print playerHealth.',
              language: 'lua', starterCode: 'playerHealth = 100\n', expectedOutput: '75',
              hint: 'playerHealth = playerHealth - 25\nprint(playerHealth)' },
            { type: 'code-writing', question: 'Add 10 to playerScore three times starting from 0. Print the final score.',
              language: 'lua', starterCode: 'playerScore = 0\n', expectedOutput: '30',
              hint: 'playerScore = playerScore + 10 (three times)' },
            { type: 'multiple-choice', question: 'What does this output?\ncoins = 5\ncoins = coins + 3\nprint(coins)',
              options: ['5', '3', '8', 'Error'], correctAnswer: 2, hint: '5 + 3 = 8.' },
          ]
        },
        {
          id: 'lua-local-vars', title: 'Local Variables', description: 'The local keyword',
          exercises: [
            { type: 'read-and-run', question: 'local makes variables private to their scope. Run this!',
              explanation: '`local` variables are faster and safer. They only exist in the block where they\'re created. Always use `local` inside functions.',
              language: 'lua', starterCode: 'local playerScore = 100\nlocal playerName = "Warrior"\nlocal isAlive = true\n\nprint(playerName .. " has " .. playerScore .. " points")\nprint("Alive: " .. tostring(isAlive))' },
            { type: 'code-writing', question: 'Create local variables: level = 5 and xp = 250. Print "Level 5 - XP: 250".',
              language: 'lua', starterCode: '',
              checkFunction: (code, result) => code.includes('local') && result.output.includes('Level 5') && result.output.includes('250'),
              hint: 'local level = 5\nlocal xp = 250\nprint("Level " .. level .. " - XP: " .. xp)' },
            { type: 'multiple-choice', question: 'What is the benefit of using local variables?',
              options: ['They are slower', 'They are faster and safer (limited scope)', 'They cannot be changed', 'They are required'],
              correctAnswer: 1, hint: 'local variables are faster and prevent naming conflicts.' },
          ]
        },
      ]
    },
    {
      id: 'lua-control-flow',
      name: 'Control Flow',
      lessons: [
        {
          id: 'lua-if', title: 'If Statements', description: 'Make decisions in your code',
          exercises: [
            { type: 'read-and-run', question: 'if/else lets your code make decisions. Run this game example!',
              explanation: 'Lua if statements end with `end`. Use `then` after the condition. Great for game logic like checking health or score.',
              language: 'lua', starterCode: 'playerHealth = 30\n\nif playerHealth <= 0 then\n  print("Game Over!")\nelseif playerHealth < 50 then\n  print("Warning: Low health!")\nelse\n  print("Health is good.")\nend\n\nplayerScore = 150\nif playerScore >= 100 then\n  print("High score achieved!")\nend' },
            { type: 'code-writing', question: 'If playerHealth <= 0 print "Game Over!", else print "Still alive!". playerHealth = 50.',
              language: 'lua', starterCode: 'playerHealth = 50\n',
              checkFunction: (code, result) => result.output.includes('Still alive!'),
              hint: 'if playerHealth <= 0 then\n  print("Game Over!")\nelse\n  print("Still alive!")\nend' },
            { type: 'code-writing', question: 'Check playerScore: print "S Rank" if >= 1000, "A Rank" if >= 500, else "B Rank". playerScore = 750.',
              language: 'lua', starterCode: 'playerScore = 750\n',
              checkFunction: (code, result) => result.output.trim() === 'A Rank',
              hint: 'Use if/elseif/else/end' },
            { type: 'multiple-choice', question: 'How do you end an if block in Lua?',
              options: ['endif', '}', 'end', 'fi'], correctAnswer: 2, hint: 'Lua uses "end" to close blocks.' },
            { type: 'fill-blank', question: 'if playerHealth > 0 ___\n  print("alive")\nend',
              acceptedAnswers: ['then'], hint: 'The keyword after the condition in Lua.' },
          ]
        },
        {
          id: 'lua-for-loops', title: 'For Loops', description: 'Repeat code with for loops',
          exercises: [
            { type: 'read-and-run', question: 'for loops repeat code. Run this game example!',
              explanation: 'Lua for loops: `for i = start, end do ... end`. Perfect for spawning enemies, counting rounds, etc.',
              language: 'lua', starterCode: '-- Spawn 5 enemies\nfor i = 1, 5 do\n  print("Spawning enemy " .. i)\nend\n\n-- Count down timer\nfor t = 3, 1, -1 do\n  print("Time: " .. t)\nend\nprint("GO!")' },
            { type: 'code-writing', question: 'Use a for loop to print "Round 1" through "Round 5".',
              language: 'lua', starterCode: '',
              checkFunction: (code, result) => result.output.includes('Round 1') && result.output.includes('Round 5'),
              hint: 'for i = 1, 5 do\n  print("Round " .. i)\nend' },
            { type: 'code-writing', question: 'Sum numbers 1 to 10 and print the result.',
              language: 'lua', starterCode: 'total = 0\n', expectedOutput: '55',
              hint: 'for i = 1, 10 do\n  total = total + i\nend\nprint(total)' },
            { type: 'code-writing', question: 'Print "Player scored!" 3 times using a loop.',
              language: 'lua', starterCode: '',
              checkFunction: (code, result) => (result.output.match(/Player scored!/g) || []).length === 3,
              hint: 'for i = 1, 3 do\n  print("Player scored!")\nend' },
            { type: 'multiple-choice', question: 'What is the step in: for i = 10, 1, -2 do',
              options: ['10', '1', '-2', '2'], correctAnswer: 2, hint: 'The third number is the step.' },
          ]
        },
        {
          id: 'lua-while', title: 'While Loops', description: 'Loop while a condition is true',
          exercises: [
            { type: 'read-and-run', question: 'while loops keep going until the condition is false.',
              explanation: '`while condition do ... end` — great for game loops that run until the player dies or wins.',
              language: 'lua', starterCode: 'playerHealth = 100\nround = 1\n\nwhile playerHealth > 50 do\n  print("Round " .. round .. " - Health: " .. playerHealth)\n  playerHealth = playerHealth - 20\n  round = round + 1\nend\nprint("Health dropped below 50!")' },
            { type: 'code-writing', question: 'Use a while loop to print playerScore doubling from 1 until it exceeds 100.',
              language: 'lua', starterCode: 'playerScore = 1\n',
              checkFunction: (code, result) => code.includes('while') && parseInt(result.output.split('\n').pop()) > 100,
              hint: 'while playerScore <= 100 do\n  print(playerScore)\n  playerScore = playerScore * 2\nend' },
          ]
        },
      ]
    },
    {
      id: 'lua-functions',
      name: 'Functions',
      lessons: [
        {
          id: 'lua-func-basics', title: 'Writing Functions', description: 'Create reusable code blocks',
          exercises: [
            { type: 'read-and-run', question: 'Functions are reusable code blocks. Run this game example!',
              explanation: 'Define with `function name() ... end`. Functions are perfect for game actions like attacking, healing, or leveling up.',
              language: 'lua', starterCode: 'function attack(damage)\n  print("Player attacks for " .. damage .. " damage!")\nend\n\nfunction heal(amount)\n  return "Healed for " .. amount .. " HP"\nend\n\nfunction levelUp(currentLevel)\n  local newLevel = currentLevel + 1\n  print("Level up! Now level " .. newLevel)\n  return newLevel\nend\n\nattack(25)\nprint(heal(50))\nlocal level = levelUp(4)' },
            { type: 'code-writing', question: 'Create a function greet(name) that prints "Welcome, [name]!". Call greet("Player").',
              language: 'lua', starterCode: '-- Define greet\n\ngreet("Player")',
              checkFunction: (code, result) => result.output.includes('Welcome, Player!'),
              hint: 'function greet(name)\n  print("Welcome, " .. name .. "!")\nend' },
            { type: 'code-writing', question: 'Create a function addScore(current, points) that returns current + points. Print addScore(50, 25).',
              language: 'lua', starterCode: '\nprint(addScore(50, 25))', expectedOutput: '75',
              hint: 'function addScore(current, points)\n  return current + points\nend' },
            { type: 'code-writing', question: 'Create a function isAlive(health) that returns true if health > 0, else false. Print isAlive(50) and isAlive(0).',
              language: 'lua', starterCode: '\nprint(isAlive(50))\nprint(isAlive(0))',
              checkFunction: (code, result) => result.output.includes('true') && result.output.includes('false'),
              hint: 'function isAlive(health)\n  return health > 0\nend' },
          ]
        },
      ]
    },
    {
      id: 'lua-tables',
      name: 'Tables',
      lessons: [
        {
          id: 'lua-table-basics', title: 'Creating Tables', description: "Lua's main data structure",
          exercises: [
            { type: 'read-and-run', question: 'Tables store collections of data. Run this game inventory example!',
              explanation: 'Tables work as arrays AND dictionaries. First index is 1. Perfect for inventories, stats, and game data.',
              language: 'lua', starterCode: '-- Player inventory\ninventory = {"sword", "shield", "potion"}\nprint("Item 1: " .. inventory[1])\nprint("Items: " .. #inventory)\n\n-- Player stats\nplayer = {name = "Hero", health = 100, level = 5}\nprint(player.name .. " - Level " .. player.level)' },
            { type: 'code-writing', question: 'Create a table inventory with "sword", "bow", "potion". Print the second item.',
              language: 'lua', starterCode: '', expectedOutput: 'bow',
              hint: 'inventory = {"sword", "bow", "potion"}\nprint(inventory[2])' },
            { type: 'code-writing', question: 'Create a player table with name="Hero" and health=100. Print player.name.',
              language: 'lua', starterCode: '', expectedOutput: 'Hero',
              hint: 'player = {name="Hero", health=100}\nprint(player.name)' },
            { type: 'code-writing', question: 'Add "magic staff" to inventory = {"sword","bow"} using table.insert. Print #inventory.',
              language: 'lua', starterCode: 'inventory = {"sword", "bow"}\n', expectedOutput: '3',
              hint: 'table.insert(inventory, "magic staff")\nprint(#inventory)' },
            { type: 'code-writing', question: 'Use ipairs to print all items in {"sword", "bow", "potion"}.',
              language: 'lua', starterCode: 'items = {"sword", "bow", "potion"}\n',
              checkFunction: (code, result) => code.includes('ipairs') && result.output.includes('sword') && result.output.includes('potion'),
              hint: 'for i, item in ipairs(items) do\n  print(i, item)\nend' },
          ]
        },
      ]
    },
  ]
};
