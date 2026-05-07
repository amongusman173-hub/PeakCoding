GamePathsPage.GUIDES = {
  snake_javascript: {
    icon: "🐍", name: "Snake Game",
    steps: [
      {
        title: "Step 1: Set up the HTML canvas",
        explanation: "Snake runs on an HTML5 Canvas. We need a canvas element and a game loop. The canvas is like a drawing board — we clear it and redraw every frame.",
        tip: "The canvas width/height sets the game area. 400x400 is a good size for snake.",
        code: "<!DOCTYPE html>\n<html>\n<head><title>Snake</title></head>\n<body style=\"background:#111;display:flex;justify-content:center;align-items:center;height:100vh;margin:0;\">\n  <canvas id=\"game\" width=\"400\" height=\"400\" style=\"border:2px solid #10b981;\"></canvas>\n  <script>\n    const canvas = document.getElementById(\"game\");\n    const ctx = canvas.getContext(\"2d\");\n    ctx.fillStyle = \"#10b981\";\n    ctx.fillRect(100, 100, 20, 20);\n    console.log(\"Canvas ready!\");\n  </script>\n</body>\n</html>"
      },
      {
        title: "Step 2: Create the snake",
        explanation: "The snake is an array of {x, y} segments. The first element is the head. Each segment is 20x20 pixels. We draw each segment as a green rectangle.",
        tip: "Use an array so you can easily add segments when the snake eats food.",
        code: "<!DOCTYPE html>\n<html>\n<head><title>Snake</title></head>\n<body style=\"background:#111;display:flex;justify-content:center;align-items:center;height:100vh;margin:0;\">\n  <canvas id=\"game\" width=\"400\" height=\"400\" style=\"border:2px solid #10b981;\"></canvas>\n  <script>\n    const canvas = document.getElementById(\"game\");\n    const ctx = canvas.getContext(\"2d\");\n    const SIZE = 20;\n    let snake = [{x:200,y:200},{x:180,y:200},{x:160,y:200}];\n    function draw() {\n      ctx.fillStyle = \"#111\"; ctx.fillRect(0,0,400,400);\n      snake.forEach((seg,i) => {\n        ctx.fillStyle = i===0 ? \"#10b981\" : \"#059669\";\n        ctx.fillRect(seg.x, seg.y, SIZE-2, SIZE-2);\n      });\n    }\n    draw();\n    console.log(\"Snake drawn! Segments:\", snake.length);\n  </script>\n</body>\n</html>"
      },
      {
        title: "Step 3: Move the snake",
        explanation: "To move the snake, add a new head in the direction of movement, then remove the tail. We use setInterval to call move() every 150ms. Arrow keys change direction.",
        tip: "direction is {x:1,y:0} for right, {x:-1,y:0} for left, {x:0,y:-1} for up, {x:0,y:1} for down.",
        code: "<!DOCTYPE html>\n<html>\n<head><title>Snake</title></head>\n<body style=\"background:#111;display:flex;justify-content:center;align-items:center;height:100vh;margin:0;\">\n  <canvas id=\"game\" width=\"400\" height=\"400\" style=\"border:2px solid #10b981;\"></canvas>\n  <script>\n    const canvas=document.getElementById(\"game\"),ctx=canvas.getContext(\"2d\");\n    const SIZE=20;\n    let snake=[{x:200,y:200},{x:180,y:200},{x:160,y:200}];\n    let dir={x:1,y:0};\n    document.addEventListener(\"keydown\",e=>{\n      if(e.key===\"ArrowUp\"&&dir.y===0)dir={x:0,y:-1};\n      if(e.key===\"ArrowDown\"&&dir.y===0)dir={x:0,y:1};\n      if(e.key===\"ArrowLeft\"&&dir.x===0)dir={x:-1,y:0};\n      if(e.key===\"ArrowRight\"&&dir.x===0)dir={x:1,y:0};\n    });\n    function move(){\n      const head={x:snake[0].x+dir.x*SIZE,y:snake[0].y+dir.y*SIZE};\n      snake.unshift(head); snake.pop();\n    }\n    function draw(){\n      ctx.fillStyle=\"#111\";ctx.fillRect(0,0,400,400);\n      snake.forEach((seg,i)=>{\n        ctx.fillStyle=i===0?\"#10b981\":\"#059669\";\n        ctx.fillRect(seg.x,seg.y,SIZE-2,SIZE-2);\n      });\n    }\n    setInterval(()=>{move();draw();},150);\n  </script>\n</body>\n</html>"
      },
      {
        title: "Step 4: Add food and scoring",
        explanation: "Place a red food square at a random position. When the snake head touches the food, grow the snake and place new food. Track the score!",
        tip: "Math.floor(Math.random() * 20) * 20 gives a random grid-aligned position.",
        code: "<!DOCTYPE html>\n<html>\n<head><title>Snake</title></head>\n<body style=\"background:#111;display:flex;flex-direction:column;justify-content:center;align-items:center;height:100vh;margin:0;\">\n  <div id=\"score\" style=\"color:#10b981;font-size:1.5rem;margin-bottom:1rem;font-family:monospace;\">Score: 0</div>\n  <canvas id=\"game\" width=\"400\" height=\"400\" style=\"border:2px solid #10b981;\"></canvas>\n  <script>\n    const canvas=document.getElementById(\"game\"),ctx=canvas.getContext(\"2d\");\n    const SIZE=20;\n    let snake=[{x:200,y:200},{x:180,y:200},{x:160,y:200}];\n    let dir={x:1,y:0},score=0;\n    let food={x:Math.floor(Math.random()*20)*20,y:Math.floor(Math.random()*20)*20};\n    document.addEventListener(\"keydown\",e=>{\n      if(e.key===\"ArrowUp\"&&dir.y===0)dir={x:0,y:-1};\n      if(e.key===\"ArrowDown\"&&dir.y===0)dir={x:0,y:1};\n      if(e.key===\"ArrowLeft\"&&dir.x===0)dir={x:-1,y:0};\n      if(e.key===\"ArrowRight\"&&dir.x===0)dir={x:1,y:0};\n    });\n    function move(){\n      const head={x:snake[0].x+dir.x*SIZE,y:snake[0].y+dir.y*SIZE};\n      snake.unshift(head);\n      if(head.x===food.x&&head.y===food.y){\n        score++;document.getElementById(\"score\").textContent=\"Score: \"+score;\n        food={x:Math.floor(Math.random()*20)*20,y:Math.floor(Math.random()*20)*20};\n      }else{snake.pop();}\n    }\n    function draw(){\n      ctx.fillStyle=\"#111\";ctx.fillRect(0,0,400,400);\n      ctx.fillStyle=\"#ef4444\";ctx.fillRect(food.x,food.y,SIZE-2,SIZE-2);\n      snake.forEach((seg,i)=>{ctx.fillStyle=i===0?\"#10b981\":\"#059669\";ctx.fillRect(seg.x,seg.y,SIZE-2,SIZE-2);});\n    }\n    setInterval(()=>{move();draw();},150);\n  </script>\n</body>\n</html>"
      },
      {
        title: "Step 5: Add collision detection — Game Over!",
        explanation: "The game ends when the snake hits a wall or itself. Check if the head goes out of bounds or if the head position matches any body segment.",
        tip: "Use Array.some() to check if the head collides with any body segment.",
        code: "<!DOCTYPE html>\n<html>\n<head><title>Snake</title></head>\n<body style=\"background:#111;display:flex;flex-direction:column;justify-content:center;align-items:center;height:100vh;margin:0;\">\n  <div id=\"score\" style=\"color:#10b981;font-size:1.5rem;margin-bottom:1rem;font-family:monospace;\">Score: 0</div>\n  <canvas id=\"game\" width=\"400\" height=\"400\" style=\"border:2px solid #10b981;\"></canvas>\n  <script>\n    const canvas=document.getElementById(\"game\"),ctx=canvas.getContext(\"2d\");\n    const SIZE=20,W=400;\n    let snake=[{x:200,y:200},{x:180,y:200},{x:160,y:200}];\n    let dir={x:1,y:0},score=0,gameOver=false;\n    let food={x:Math.floor(Math.random()*20)*20,y:Math.floor(Math.random()*20)*20};\n    document.addEventListener(\"keydown\",e=>{\n      if(e.key===\"ArrowUp\"&&dir.y===0)dir={x:0,y:-1};\n      if(e.key===\"ArrowDown\"&&dir.y===0)dir={x:0,y:1};\n      if(e.key===\"ArrowLeft\"&&dir.x===0)dir={x:-1,y:0};\n      if(e.key===\"ArrowRight\"&&dir.x===0)dir={x:1,y:0};\n      if(e.key===\" \"&&gameOver)restart();\n    });\n    function restart(){snake=[{x:200,y:200},{x:180,y:200},{x:160,y:200}];dir={x:1,y:0};score=0;gameOver=false;document.getElementById(\"score\").textContent=\"Score: 0\";}\n    function move(){\n      const head={x:snake[0].x+dir.x*SIZE,y:snake[0].y+dir.y*SIZE};\n      if(head.x<0||head.x>=W||head.y<0||head.y>=W||snake.some(s=>s.x===head.x&&s.y===head.y)){gameOver=true;return;}\n      snake.unshift(head);\n      if(head.x===food.x&&head.y===food.y){score++;document.getElementById(\"score\").textContent=\"Score: \"+score;food={x:Math.floor(Math.random()*20)*20,y:Math.floor(Math.random()*20)*20};}else{snake.pop();}\n    }\n    function draw(){\n      ctx.fillStyle=\"#111\";ctx.fillRect(0,0,W,W);\n      if(gameOver){ctx.fillStyle=\"#ef4444\";ctx.font=\"bold 32px monospace\";ctx.textAlign=\"center\";ctx.fillText(\"GAME OVER\",W/2,W/2);ctx.font=\"16px monospace\";ctx.fillStyle=\"#aaa\";ctx.fillText(\"Score: \"+score+\" | Space to restart\",W/2,W/2+40);return;}\n      ctx.fillStyle=\"#ef4444\";ctx.fillRect(food.x,food.y,SIZE-2,SIZE-2);\n      snake.forEach((seg,i)=>{ctx.fillStyle=i===0?\"#10b981\":\"#059669\";ctx.fillRect(seg.x,seg.y,SIZE-2,SIZE-2);});\n    }\n    setInterval(()=>{if(!gameOver)move();draw();},150);\n  </script>\n</body>\n</html>"
      },
      {
        title: "Your Snake Game is Complete!",
        explanation: "You built a fully working Snake game! It has: a moving snake, food that makes it grow, score tracking, wall and self-collision detection, and a restart feature.<br><br>Try these challenges:<br>• Add a high score with localStorage<br>• Add speed increase as score goes up<br>• Change the color scheme",
        tip: "Copy the final code from Step 5 into the Sandbox to keep playing with it!"
      }
    ]
  },
  quiz_javascript: {
    icon: "❓", name: "Quiz Game",
    steps: [
      {
        title: "Step 1: Store your questions",
        explanation: "A quiz game needs questions, answer choices, and the correct answer index. Store them in an array of objects.",
        code: "const questions = [\n  {\n    question: \"What is 2 + 2?\",\n    options: [\"3\", \"4\", \"5\", \"6\"],\n    correct: 1\n  },\n  {\n    question: \"What color is the sky?\",\n    options: [\"Green\", \"Red\", \"Blue\", \"Yellow\"],\n    correct: 2\n  }\n];\nconsole.log(\"Questions loaded:\", questions.length);\nconsole.log(\"First question:\", questions[0].question);"
      },
      {
        title: "Step 2: Display a question",
        explanation: "Create a function that takes a question object and renders it to the page. Show the question text and buttons for each answer option.",
        code: "const questions = [\n  {question:\"What is 2+2?\",options:[\"3\",\"4\",\"5\",\"6\"],correct:1},\n  {question:\"Capital of France?\",options:[\"London\",\"Berlin\",\"Paris\",\"Rome\"],correct:2},\n  {question:\"Sides on a triangle?\",options:[\"2\",\"3\",\"4\",\"5\"],correct:1}\n];\nlet current=0,score=0;\nfunction showQuestion(q){\n  const div=document.getElementById(\"quiz\");\n  div.innerHTML=\"<h2>\"+q.question+\"</h2>\";\n  q.options.forEach((opt,i)=>{\n    const btn=document.createElement(\"button\");\n    btn.textContent=opt;\n    btn.style.cssText=\"display:block;margin:8px 0;padding:10px 20px;font-size:1rem;cursor:pointer;width:100%;\";\n    btn.onclick=()=>checkAnswer(i);\n    div.appendChild(btn);\n  });\n}\nfunction checkAnswer(i){\n  console.log(i===questions[current].correct?\"Correct!\":\"Wrong!\");\n}\ndocument.body.innerHTML='<div id=\"quiz\" style=\"font-family:sans-serif;max-width:400px;margin:2rem auto;padding:1rem;\"></div>';\nshowQuestion(questions[0]);"
      },
      {
        title: "Step 3: Track score and advance",
        explanation: "When the player clicks an answer, check if it is correct, update the score, and move to the next question. Show the final score when all questions are done.",
        code: "const questions=[\n  {question:\"What is 2+2?\",options:[\"3\",\"4\",\"5\",\"6\"],correct:1},\n  {question:\"Capital of France?\",options:[\"London\",\"Berlin\",\"Paris\",\"Rome\"],correct:2},\n  {question:\"Sides on a triangle?\",options:[\"2\",\"3\",\"4\",\"5\"],correct:1}\n];\nlet current=0,score=0;\nfunction showQuestion(){\n  if(current>=questions.length){document.getElementById(\"quiz\").innerHTML=\"<h2>Done! Score: \"+score+\"/\"+questions.length+\"</h2>\";return;}\n  const q=questions[current];\n  const div=document.getElementById(\"quiz\");\n  div.innerHTML=\"<h3>Q\"+(current+1)+\"/\"+questions.length+\"</h3><h2>\"+q.question+\"</h2><div id='feedback'></div>\";\n  q.options.forEach((opt,i)=>{\n    const btn=document.createElement(\"button\");\n    btn.textContent=opt;\n    btn.style.cssText=\"display:block;margin:8px 0;padding:10px 20px;font-size:1rem;cursor:pointer;width:100%;border-radius:8px;border:2px solid #ccc;\";\n    btn.onclick=()=>{\n      const correct=i===q.correct;\n      btn.style.background=correct?\"#10b981\":\"#ef4444\";\n      btn.style.color=\"white\";\n      if(correct)score++;\n      document.getElementById(\"feedback\").textContent=correct?\"Correct!\":\"Wrong! Answer: \"+q.options[q.correct];\n      setTimeout(()=>{current++;showQuestion();},1000);\n      div.querySelectorAll(\"button\").forEach(b=>b.disabled=true);\n    };\n    div.appendChild(btn);\n  });\n}\ndocument.body.innerHTML='<div id=\"quiz\" style=\"font-family:sans-serif;max-width:400px;margin:2rem auto;padding:1rem;background:#1a1a2e;color:white;border-radius:12px;\"></div>';\nshowQuestion();"
      },
      {
        title: "Quiz Game Complete!",
        explanation: "Your quiz game works! Ideas to extend it:<br>• Add a timer per question<br>• Add more questions<br>• Shuffle questions randomly<br>• Add a high score with localStorage",
        tip: "Add your own questions about topics you love!"
      }
    ]
  },
  rpg_lua: {
    icon: "⚔️", name: "Text RPG",
    steps: [
      {
        title: "Step 1: Create the player",
        explanation: "In Lua, we use tables to represent game objects. Create a player table with name, health, attack, and gold.",
        code: "-- Create the player\nplayer = {\n  name = \"Hero\",\n  health = 100,\n  maxHealth = 100,\n  attack = 15,\n  gold = 0,\n  level = 1\n}\nprint(\"=== \" .. player.name .. \" ===\")\nprint(\"Health: \" .. player.health .. \"/\" .. player.maxHealth)\nprint(\"Attack: \" .. player.attack)\nprint(\"Gold: \" .. player.gold)"
      },
      {
        title: "Step 2: Create enemies",
        explanation: "Enemies are also tables. Create a function makeEnemy() that returns a new enemy table with different stats per type.",
        code: "function makeEnemy(type)\n  if type == \"goblin\" then\n    return {name=\"Goblin\", health=30, attack=8, gold=5}\n  elseif type == \"orc\" then\n    return {name=\"Orc\", health=60, attack=15, gold=15}\n  elseif type == \"dragon\" then\n    return {name=\"Dragon\", health=150, attack=35, gold=100}\n  end\nend\nlocal goblin = makeEnemy(\"goblin\")\nlocal orc = makeEnemy(\"orc\")\nprint(\"Enemy 1: \" .. goblin.name .. \" HP:\" .. goblin.health)\nprint(\"Enemy 2: \" .. orc.name .. \" HP:\" .. orc.health)"
      },
      {
        title: "Step 3: Build the combat system",
        explanation: "Combat is turn-based: player attacks, then enemy attacks. Reduce health by attack damage. The fight ends when one side reaches 0 health.",
        code: "player = {name=\"Hero\", health=100, attack=15, gold=0}\nfunction makeEnemy(type)\n  if type==\"goblin\" then return {name=\"Goblin\",health=30,attack=8,gold=5} end\n  if type==\"orc\" then return {name=\"Orc\",health=60,attack=15,gold=15} end\nend\nfunction fight(enemy)\n  print(\"\\n--- \" .. player.name .. \" vs \" .. enemy.name .. \"! ---\")\n  while player.health > 0 and enemy.health > 0 do\n    enemy.health = enemy.health - player.attack\n    print(player.name .. \" hits for \" .. player.attack .. \"! (\" .. math.max(0,enemy.health) .. \" HP left)\")\n    if enemy.health <= 0 then break end\n    player.health = player.health - enemy.attack\n    print(enemy.name .. \" hits for \" .. enemy.attack .. \"! (\" .. math.max(0,player.health) .. \" HP left)\")\n  end\n  if enemy.health <= 0 then\n    print(\"Victory! +\" .. enemy.gold .. \" gold\")\n    player.gold = player.gold + enemy.gold\n  else\n    print(\"Defeated!\")\n  end\nend\nfight(makeEnemy(\"goblin\"))\nprint(\"Gold: \" .. player.gold)"
      },
      {
        title: "Text RPG Complete!",
        explanation: "You built a text RPG with a player, enemies, and combat! Ideas to extend it:<br>• Add more enemy types<br>• Add items and inventory<br>• Add experience and leveling up<br>• Add multiple areas",
        tip: "Try running the combat with the dragon enemy!"
      }
    ]
  },
  love2d_lua: {
    icon: "💜", name: "LOVE 2D Game",
    steps: [
      {
        title: "What is LOVE 2D?",
        explanation: "LOVE 2D (LÖVE) is a free framework for making 2D games in Lua. Download it at <strong>love2d.org</strong>.<br><br>A LOVE game has three main functions:<br>• <code>love.load()</code> — runs once at start<br>• <code>love.update(dt)</code> — runs every frame<br>• <code>love.draw()</code> — draws everything each frame",
        tip: "Install LOVE 2D from love2d.org, create a folder with a main.lua file inside, then drag the folder onto love.exe",
        code: "-- main.lua - Your first LOVE 2D game!\n-- Save as main.lua in a folder, drag folder onto love.exe\n\nfunction love.load()\n  playerX = 300\n  playerY = 300\n  speed = 200\nend\n\nfunction love.update(dt)\n  if love.keyboard.isDown(\"right\") then playerX = playerX + speed * dt end\n  if love.keyboard.isDown(\"left\")  then playerX = playerX - speed * dt end\n  if love.keyboard.isDown(\"down\")  then playerY = playerY + speed * dt end\n  if love.keyboard.isDown(\"up\")    then playerY = playerY - speed * dt end\nend\n\nfunction love.draw()\n  love.graphics.setColor(0.4, 0.8, 0.4)\n  love.graphics.rectangle(\"fill\", playerX, playerY, 40, 40)\n  love.graphics.setColor(1, 1, 1)\n  love.graphics.print(\"Use arrow keys to move!\", 10, 10)\nend"
      },
      {
        title: "Step 2: Add a ball and collision",
        explanation: "Add a bouncing ball that the player must avoid. The ball has a position and velocity. Each frame, move it by velocity * dt. When it hits a wall, reverse the velocity.",
        tip: "dt (delta time) makes movement frame-rate independent — always multiply speed by dt!",
        code: "-- main.lua - Player + bouncing ball\nfunction love.load()\n  player = {x=300, y=300, speed=200, size=30}\n  ball = {x=100, y=100, vx=250, vy=180, size=20}\n  score = 0\n  gameOver = false\nend\n\nfunction love.update(dt)\n  if gameOver then return end\n  if love.keyboard.isDown(\"right\") then player.x = player.x + player.speed*dt end\n  if love.keyboard.isDown(\"left\")  then player.x = player.x - player.speed*dt end\n  if love.keyboard.isDown(\"down\")  then player.y = player.y + player.speed*dt end\n  if love.keyboard.isDown(\"up\")    then player.y = player.y - player.speed*dt end\n  ball.x = ball.x + ball.vx * dt\n  ball.y = ball.y + ball.vy * dt\n  if ball.x < 0 or ball.x > 760 then ball.vx = -ball.vx end\n  if ball.y < 0 or ball.y > 560 then ball.vy = -ball.vy end\n  local dx = ball.x - player.x\n  local dy = ball.y - player.y\n  if math.sqrt(dx*dx + dy*dy) < (ball.size + player.size) / 2 then\n    gameOver = true\n  end\n  score = score + dt\nend\n\nfunction love.draw()\n  love.graphics.setColor(0.4, 0.8, 0.4)\n  love.graphics.rectangle(\"fill\", player.x, player.y, player.size, player.size)\n  love.graphics.setColor(0.9, 0.3, 0.3)\n  love.graphics.circle(\"fill\", ball.x, ball.y, ball.size/2)\n  love.graphics.setColor(1,1,1)\n  love.graphics.print(\"Score: \" .. math.floor(score), 10, 10)\n  if gameOver then\n    love.graphics.print(\"GAME OVER! Press R to restart\", 250, 280)\n  end\nend\n\nfunction love.keypressed(key)\n  if key == \"r\" and gameOver then love.load() end\nend"
      },
      {
        title: "LOVE 2D Game Complete!",
        explanation: "You have a working LOVE 2D game! Save the code as <code>main.lua</code> in a folder and drag the folder onto love.exe.<br><br>Ideas to extend it:<br>• Add multiple balls that speed up<br>• Add collectible items<br>• Add background music with love.audio<br>• Add particle effects",
        tip: "The LOVE 2D wiki at love2d.org/wiki has docs for every function."
      }
    ]
  }
};
// ── SNAKE PYTHON ─────────────────────────────────────────────────────────────
GamePathsPage.GUIDES.snake_python = {
  icon: "🐍", name: "Snake Game (Python)",
  steps: [
    { title: "Step 1: Python Snake Concept",
      explanation: "Python's turtle module or a text-based approach works great for Snake. We'll build a text-based version that runs in the console — no graphics library needed!",
      tip: "Python snake in the browser uses a text grid. Each frame we clear and redraw.",
      code: "# Python Snake - Text based\nimport random\n\n# Game settings\nWIDTH, HEIGHT = 20, 10\n\ndef make_grid(snake, food):\n    grid = [['.' for _ in range(WIDTH)] for _ in range(HEIGHT)]\n    for x, y in snake:\n        if 0 <= x < WIDTH and 0 <= y < HEIGHT:\n            grid[y][x] = 'O'\n    grid[snake[0][1]][snake[0][0]] = '@'  # head\n    grid[food[1]][food[0]] = '*'\n    return grid\n\ndef print_grid(grid):\n    for row in grid:\n        print(' '.join(row))\n\nsnake = [(5,5),(4,5),(3,5)]\nfood = (10, 3)\ngrid = make_grid(snake, food)\nprint_grid(grid)\nprint('@ = head, O = body, * = food')" },
    { title: "Step 2: Movement Logic",
      explanation: "The snake moves by adding a new head and removing the tail. Direction is stored as (dx, dy). We check for wall and self collisions.",
      tip: "In Python, tuples are great for positions: (x, y).",
      code: "import random\n\nWIDTH, HEIGHT = 15, 8\n\ndef move_snake(snake, direction):\n    dx, dy = direction\n    new_head = (snake[0][0] + dx, snake[0][1] + dy)\n    return [new_head] + snake[:-1]  # add head, remove tail\n\ndef is_dead(snake):\n    head = snake[0]\n    # Wall collision\n    if head[0] < 0 or head[0] >= WIDTH or head[1] < 0 or head[1] >= HEIGHT:\n        return True\n    # Self collision\n    if head in snake[1:]:\n        return True\n    return False\n\n# Test movement\nsnake = [(5,5),(4,5),(3,5)]\ndirection = (1, 0)  # moving right\nsnake = move_snake(snake, direction)\nprint('New head:', snake[0])\nprint('Dead?', is_dead(snake))" },
    { title: "Step 3: Food & Score",
      explanation: "When the snake eats food, grow it (don't remove the tail). Place new food randomly, avoiding the snake's body.",
      code: "import random\n\nWIDTH, HEIGHT = 15, 8\n\ndef place_food(snake):\n    while True:\n        pos = (random.randint(0, WIDTH-1), random.randint(0, HEIGHT-1))\n        if pos not in snake:\n            return pos\n\ndef move_snake(snake, direction, food):\n    dx, dy = direction\n    new_head = (snake[0][0] + dx, snake[0][1] + dy)\n    new_snake = [new_head] + snake\n    ate = new_head == food\n    if not ate:\n        new_snake = new_snake[:-1]  # remove tail only if didn't eat\n    return new_snake, ate\n\nsnake = [(5,5),(4,5),(3,5)]\nfood = (7, 5)\nscore = 0\n\nsnake, ate = move_snake(snake, (1,0), food)\nif ate:\n    score += 1\n    food = place_food(snake)\n    print('Ate food! Score:', score)\nelse:\n    print('Moved. Head:', snake[0])" },
    { title: "🎉 Python Snake Complete!",
      explanation: "You've built the core Snake logic in Python! The full game would add a game loop with input handling.<br><br>To make it interactive, you'd use:<br>• <code>curses</code> library for terminal graphics<br>• <code>pygame</code> for a proper game window<br>• Or run it in a web framework",
      tip: "Try the full version with pygame: pip install pygame" }
  ]
};

// ── SNAKE LUA ────────────────────────────────────────────────────────────────
GamePathsPage.GUIDES.snake_lua = {
  icon: "🐍", name: "Snake Game (Lua)",
  steps: [
    { title: "Step 1: Snake in Lua Concept",
      explanation: "In Lua, we use tables for everything. The snake is a table of {x,y} tables. We'll build the logic first, then it can run in LÖVE 2D for graphics.",
      tip: "Lua tables start at index 1, not 0!",
      code: "-- Snake game logic in Lua\nlocal WIDTH, HEIGHT = 20, 10\n\n-- Create snake as table of positions\nlocal snake = {{x=5,y=5},{x=4,y=5},{x=3,y=5}}\nlocal dir = {x=1, y=0}  -- moving right\nlocal food = {x=10, y=3}\nlocal score = 0\n\n-- Print the snake state\nprint('Snake head: ' .. snake[1].x .. ',' .. snake[1].y)\nprint('Snake length: ' .. #snake)\nprint('Food at: ' .. food.x .. ',' .. food.y)" },
    { title: "Step 2: Movement",
      explanation: "Move by inserting a new head at the front and removing the last segment. Check for wall and self collisions.",
      code: "local WIDTH, HEIGHT = 20, 10\nlocal snake = {{x=5,y=5},{x=4,y=5},{x=3,y=5}}\nlocal dir = {x=1, y=0}\n\nfunction moveSnake()\n  -- New head position\n  local newHead = {x=snake[1].x + dir.x, y=snake[1].y + dir.y}\n  table.insert(snake, 1, newHead)  -- add to front\n  table.remove(snake)              -- remove from back\nend\n\nfunction isDead()\n  local head = snake[1]\n  -- Wall check\n  if head.x < 0 or head.x >= WIDTH or head.y < 0 or head.y >= HEIGHT then\n    return true\n  end\n  -- Self check\n  for i = 2, #snake do\n    if snake[i].x == head.x and snake[i].y == head.y then\n      return true\n    end\n  end\n  return false\nend\n\nmoveSnake()\nprint('Head: ' .. snake[1].x .. ',' .. snake[1].y)\nprint('Dead? ' .. tostring(isDead()))" },
    { title: "Step 3: Food & Score",
      explanation: "When the snake eats food, don't remove the tail (it grows). Place new food randomly.",
      code: "local WIDTH, HEIGHT = 20, 10\nlocal snake = {{x=5,y=5},{x=4,y=5},{x=3,y=5}}\nlocal dir = {x=1, y=0}\nlocal food = {x=6, y=5}  -- right in front!\nlocal score = 0\n\nfunction moveSnake()\n  local newHead = {x=snake[1].x+dir.x, y=snake[1].y+dir.y}\n  table.insert(snake, 1, newHead)\n  if newHead.x == food.x and newHead.y == food.y then\n    score = score + 1\n    food = {x=math.random(0,WIDTH-1), y=math.random(0,HEIGHT-1)}\n    print('Ate food! Score: ' .. score)\n  else\n    table.remove(snake)\n  end\nend\n\nmoveSnake()\nprint('Length: ' .. #snake)\nprint('Score: ' .. score)" },
    { title: "🎉 Lua Snake Complete!",
      explanation: "You've built Snake logic in Lua! To make it visual, use LÖVE 2D:<br><br><code>love.graphics.rectangle('fill', x*20, y*20, 18, 18)</code><br><br>The logic you wrote works directly in LÖVE — just add love.draw() and love.update()!",
      tip: "Download LÖVE 2D from love2d.org to run it with graphics!" }
  ]
};

// ── QUIZ PYTHON ──────────────────────────────────────────────────────────────
GamePathsPage.GUIDES.quiz_python = {
  icon: "❓", name: "Quiz Game (Python)",
  steps: [
    { title: "Step 1: Store Questions",
      explanation: "Store questions as a list of dictionaries. Each question has text, options, and the correct answer index.",
      code: "questions = [\n    {\n        'question': 'What is 2 + 2?',\n        'options': ['3', '4', '5', '6'],\n        'correct': 1\n    },\n    {\n        'question': 'Capital of France?',\n        'options': ['London', 'Berlin', 'Paris', 'Rome'],\n        'correct': 2\n    },\n    {\n        'question': 'How many sides on a triangle?',\n        'options': ['2', '3', '4', '5'],\n        'correct': 1\n    }\n]\n\nprint('Questions loaded:', len(questions))\nprint('First question:', questions[0]['question'])" },
    { title: "Step 2: Ask Questions",
      explanation: "Loop through questions, show options, get input, check answer, track score.",
      code: "questions = [\n    {'question':'What is 2+2?','options':['3','4','5'],'correct':1},\n    {'question':'Python creator?','options':['Guido','Linus','Bill'],'correct':0},\n]\n\nscore = 0\nfor i, q in enumerate(questions):\n    print(f'\\nQ{i+1}: {q[\"question\"]}')\n    for j, opt in enumerate(q['options']):\n        print(f'  {j+1}. {opt}')\n    # Simulate answer (in real game, use input())\n    answer = 1  # pretend user picked option 1 (index 0)\n    if answer - 1 == q['correct']:\n        print('Correct!')\n        score += 1\n    else:\n        print(f'Wrong! Answer was: {q[\"options\"][q[\"correct\"]]}')\n\nprint(f'\\nFinal score: {score}/{len(questions)}')" },
    { title: "🎉 Python Quiz Complete!",
      explanation: "Your Python quiz works! Replace the simulated answer with <code>int(input('Your answer: '))</code> to make it interactive.<br><br>Ideas to extend:<br>• Add a timer<br>• Shuffle questions with random.shuffle()<br>• Save high scores to a file",
      tip: "Use input() to get real answers from the user!" }
  ]
};

// ── QUIZ LUA ─────────────────────────────────────────────────────────────────
GamePathsPage.GUIDES.quiz_lua = {
  icon: "❓", name: "Quiz Game (Lua)",
  steps: [
    { title: "Step 1: Store Questions",
      explanation: "In Lua, use a table of tables. Each question is a table with question text, options, and correct index.",
      code: "local questions = {\n  {question='What is 2+2?', options={'3','4','5','6'}, correct=2},\n  {question='Lua tables start at index?', options={'0','1','2'}, correct=2},\n  {question='How do you print in Lua?', options={'echo()','console.log()','print()'}, correct=3},\n}\n\nprint('Questions: ' .. #questions)\nprint('First: ' .. questions[1].question)" },
    { title: "Step 2: Run the Quiz",
      explanation: "Loop through questions, show options, check answers, track score.",
      code: "local questions = {\n  {question='What is 2+2?', options={'3','4','5','6'}, correct=2},\n  {question='Lua index starts at?', options={'0','1','2'}, correct=2},\n}\n\nlocal score = 0\nfor i, q in ipairs(questions) do\n  print('\\nQ' .. i .. ': ' .. q.question)\n  for j, opt in ipairs(q.options) do\n    print('  ' .. j .. '. ' .. opt)\n  end\n  -- Simulate answer\n  local answer = 2\n  if answer == q.correct then\n    print('Correct!')\n    score = score + 1\n  else\n    print('Wrong! Answer: ' .. q.options[q.correct])\n  end\nend\nprint('\\nScore: ' .. score .. '/' .. #questions)" },
    { title: "🎉 Lua Quiz Complete!",
      explanation: "Your Lua quiz works! To make it interactive in a terminal, use <code>io.read()</code>.<br><br>In LÖVE 2D, you can make a beautiful visual quiz with buttons and animations!",
      tip: "Use io.read() to get real input from the user." }
  ]
};

// ── NUMBER GUESSER (all languages) ───────────────────────────────────────────
GamePathsPage.GUIDES.number_javascript = {
  icon: "🔢", name: "Number Guesser (JavaScript)",
  steps: [
    { title: "Step 1: Generate Secret Number",
      explanation: "Pick a random number between 1 and 100. The player has to guess it with hints.",
      code: "const secret = Math.floor(Math.random() * 100) + 1;\nconsole.log('Secret number generated! (between 1-100)');\nconsole.log('For testing, secret is:', secret);" },
    { title: "Step 2: Check Guesses",
      explanation: "Compare the guess to the secret. Give 'Too high', 'Too low', or 'Correct!' feedback.",
      code: "const secret = 42; // fixed for testing\nlet attempts = 0;\n\nfunction guess(n) {\n  attempts++;\n  if (n === secret) {\n    console.log('🎉 Correct! Got it in ' + attempts + ' attempts!');\n  } else if (n < secret) {\n    console.log(n + ' is too low! Try higher.');\n  } else {\n    console.log(n + ' is too high! Try lower.');\n  }\n}\n\nguess(50);\nguess(25);\nguess(42);" },
    { title: "🎉 Number Guesser Complete!",
      explanation: "Add an HTML input and button to make it interactive in the browser!<br><br><code>&lt;input type='number' id='g'&gt;&lt;button onclick='guess(+document.getElementById(\"g\").value)'&gt;Guess&lt;/button&gt;</code>",
      tip: "Track attempts and show a score based on how few guesses it took!" }
  ]
};

GamePathsPage.GUIDES.number_python = {
  icon: "🔢", name: "Number Guesser (Python)",
  steps: [
    { title: "Step 1: The Game Logic",
      explanation: "Use random.randint() to pick a secret number. Loop until the player guesses correctly.",
      code: "import random\n\nsecret = random.randint(1, 100)\nattempts = 0\n\nprint('I picked a number between 1 and 100!')\nprint('(For testing, secret =', secret, ')')\n\n# Simulate guesses\nfor guess in [50, 75, 42, secret]:\n    attempts += 1\n    if guess == secret:\n        print(f'🎉 Correct! {secret} in {attempts} attempts!')\n        break\n    elif guess < secret:\n        print(f'{guess} is too low!')\n    else:\n        print(f'{guess} is too high!')" },
    { title: "🎉 Python Number Guesser Complete!",
      explanation: "Replace the simulated guesses with <code>guess = int(input('Your guess: '))</code> for a real interactive game!",
      tip: "Add a max attempts limit to make it more challenging." }
  ]
};

GamePathsPage.GUIDES.number_lua = {
  icon: "🔢", name: "Number Guesser (Lua)",
  steps: [
    { title: "Step 1: The Game Logic",
      explanation: "Use math.random() to pick a secret number. Give hints after each guess.",
      code: "math.randomseed(os.time())\nlocal secret = math.random(1, 100)\nlocal attempts = 0\n\nprint('I picked a number between 1 and 100!')\nprint('(For testing, secret = ' .. secret .. ')')\n\n-- Simulate guesses\nlocal guesses = {50, 75, secret}\nfor _, guess in ipairs(guesses) do\n  attempts = attempts + 1\n  if guess == secret then\n    print('Correct! Got it in ' .. attempts .. ' attempts!')\n    break\n  elseif guess < secret then\n    print(guess .. ' is too low!')\n  else\n    print(guess .. ' is too high!')\n  end\nend" },
    { title: "🎉 Lua Number Guesser Complete!",
      explanation: "Use <code>io.read()</code> to get real input. In LÖVE 2D, add a text input field for a visual version!",
      tip: "math.random(1, 100) gives a random number between 1 and 100." }
  ]
};

// ── TIC-TAC-TOE ──────────────────────────────────────────────────────────────
GamePathsPage.GUIDES.tictactoe_javascript = {
  icon: "⭕", name: "Tic-Tac-Toe (JavaScript)",
  steps: [
    { title: "Step 1: The Board",
      explanation: "The board is a 3x3 array. Empty = null, X = 'X', O = 'O'. We render it as a simple HTML grid.",
      code: "let board = [null,null,null, null,null,null, null,null,null];\nlet current = 'X';\n\nfunction renderBoard() {\n  let out = '';\n  for (let i = 0; i < 9; i++) {\n    out += (board[i] || '.') + ' ';\n    if ((i+1) % 3 === 0) out += '\\n';\n  }\n  console.log(out);\n}\n\nrenderBoard();" },
    { title: "Step 2: Make Moves & Check Winner",
      explanation: "Place a mark, switch players, check all winning combinations.",
      code: "let board = Array(9).fill(null);\nlet current = 'X';\n\nconst wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n\nfunction checkWinner() {\n  for (const [a,b,c] of wins) {\n    if (board[a] && board[a]===board[b] && board[a]===board[c]) return board[a];\n  }\n  return board.every(Boolean) ? 'Draw' : null;\n}\n\nfunction move(i) {\n  if (board[i]) return;\n  board[i] = current;\n  const w = checkWinner();\n  if (w) { console.log(w === 'Draw' ? \"It's a draw!\" : w + ' wins!'); return; }\n  current = current === 'X' ? 'O' : 'X';\n}\n\nmove(4); move(0); move(8); move(2); move(6);\nconsole.log('Winner:', checkWinner());" },
    { title: "🎉 Tic-Tac-Toe Complete!",
      explanation: "Add HTML buttons for each cell to make it clickable:<br><code>document.querySelectorAll('.cell').forEach((cell,i) => cell.onclick = () => move(i))</code>",
      tip: "Add an AI opponent using the minimax algorithm for a challenge!" }
  ]
};

GamePathsPage.GUIDES.tictactoe_python = {
  icon: "⭕", name: "Tic-Tac-Toe (Python)",
  steps: [
    { title: "Step 1: Board & Logic",
      explanation: "Use a list of 9 cells. Check all 8 winning combinations after each move.",
      code: "board = [' '] * 9\ncurrent = 'X'\n\nWINS = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]\n\ndef print_board():\n    for i in range(0, 9, 3):\n        print('|'.join(board[i:i+3]))\n    print()\n\ndef check_winner():\n    for a,b,c in WINS:\n        if board[a] == board[b] == board[c] != ' ':\n            return board[a]\n    if ' ' not in board:\n        return 'Draw'\n    return None\n\ndef move(pos):\n    global current\n    if board[pos] != ' ': return\n    board[pos] = current\n    current = 'O' if current == 'X' else 'X'\n\nmove(4); move(0); move(8); move(2); move(6)\nprint_board()\nprint('Winner:', check_winner())" },
    { title: "🎉 Python Tic-Tac-Toe Complete!",
      explanation: "Add <code>pos = int(input('Position (0-8): '))</code> for interactive play!",
      tip: "The board positions are 0-8, left to right, top to bottom." }
  ]
};

GamePathsPage.GUIDES.tictactoe_lua = {
  icon: "⭕", name: "Tic-Tac-Toe (Lua)",
  steps: [
    { title: "Step 1: Board & Logic",
      explanation: "Use a table of 9 cells. Check winning combinations after each move.",
      code: "local board = {' ',' ',' ',' ',' ',' ',' ',' ',' '}\nlocal current = 'X'\n\nlocal WINS = {{1,2,3},{4,5,6},{7,8,9},{1,4,7},{2,5,8},{3,6,9},{1,5,9},{3,5,7}}\n\nfunction printBoard()\n  print(board[1]..'|'..board[2]..'|'..board[3])\n  print(board[4]..'|'..board[5]..'|'..board[6])\n  print(board[7]..'|'..board[8]..'|'..board[9])\nend\n\nfunction checkWinner()\n  for _, w in ipairs(WINS) do\n    if board[w[1]] ~= ' ' and board[w[1]]==board[w[2]] and board[w[1]]==board[w[3]] then\n      return board[w[1]]\n    end\n  end\n  return nil\nend\n\nfunction move(pos)\n  if board[pos] ~= ' ' then return end\n  board[pos] = current\n  current = current == 'X' and 'O' or 'X'\nend\n\nmove(5) move(1) move(9) move(3) move(7)\nprintBoard()\nprint('Winner: ' .. tostring(checkWinner()))" },
    { title: "🎉 Lua Tic-Tac-Toe Complete!",
      explanation: "Use io.read() for interactive play, or add it to LÖVE 2D with clickable cells!",
      tip: "In Lua, tables start at index 1, so the board is positions 1-9." }
  ]
};

// ── RPG JAVASCRIPT ───────────────────────────────────────────────────────────
GamePathsPage.GUIDES.rpg_javascript = {
  icon: "⚔️", name: "Text RPG (JavaScript)",
  steps: [
    { title: "Step 1: Player & Enemy",
      explanation: "Create player and enemy objects with health and attack stats.",
      code: "const player = { name:'Hero', health:100, attack:15, gold:0 };\nconst enemy = { name:'Goblin', health:30, attack:8, gold:5 };\n\nconsole.log(player.name + ' vs ' + enemy.name);\nconsole.log('Player HP:', player.health, '| Enemy HP:', enemy.health);" },
    { title: "Step 2: Combat",
      explanation: "Turn-based combat: player attacks, then enemy attacks. Loop until one side reaches 0 HP.",
      code: "const player = {name:'Hero',health:100,attack:15,gold:0};\nconst enemy = {name:'Goblin',health:30,attack:8,gold:5};\n\nfunction fight() {\n  while (player.health > 0 && enemy.health > 0) {\n    enemy.health -= player.attack;\n    console.log('You hit ' + enemy.name + ' for ' + player.attack + '! (' + Math.max(0,enemy.health) + ' HP left)');\n    if (enemy.health <= 0) break;\n    player.health -= enemy.attack;\n    console.log(enemy.name + ' hits you for ' + enemy.attack + '! (' + Math.max(0,player.health) + ' HP left)');\n  }\n  if (enemy.health <= 0) {\n    player.gold += enemy.gold;\n    console.log('Victory! +' + enemy.gold + ' gold. Total: ' + player.gold);\n  } else {\n    console.log('Defeated!');\n  }\n}\n\nfight();" },
    { title: "🎉 JavaScript RPG Complete!",
      explanation: "Add more enemy types, a shop, and inventory to make a full RPG!",
      tip: "Use an array of enemies and a loop to create multiple battles." }
  ]
};

// ── CLICKER PYTHON ───────────────────────────────────────────────────────────
GamePathsPage.GUIDES.clicker_python = {
  icon: "👆", name: "Clicker Game (Python)",
  steps: [
    { title: "Step 1: Core Clicker Logic",
      explanation: "A clicker game has a counter that increases when you 'click', and upgrades that increase the click value.",
      code: "# Clicker game simulation\ncoins = 0\nclick_value = 1\nupgrades = []\n\ndef click():\n    global coins\n    coins += click_value\n    print(f'Click! Coins: {coins}')\n\ndef buy_upgrade(name, cost, bonus):\n    global coins, click_value\n    if coins >= cost:\n        coins -= cost\n        click_value += bonus\n        upgrades.append(name)\n        print(f'Bought {name}! Click value: {click_value}')\n    else:\n        print(f'Need {cost - coins} more coins for {name}')\n\n# Simulate gameplay\nfor _ in range(5): click()\nbuy_upgrade('Better Finger', 3, 2)\nfor _ in range(3): click()\nprint(f'Final: {coins} coins, {click_value} per click')" },
    { title: "🎉 Python Clicker Complete!",
      explanation: "Add auto-clickers that earn coins over time using a game loop!",
      tip: "Use time.sleep() and a loop to simulate auto-clicking." }
  ]
};

GamePathsPage.GUIDES.clicker_lua = {
  icon: "👆", name: "Clicker Game (Lua)",
  steps: [
    { title: "Step 1: Core Clicker Logic",
      explanation: "Build the clicker mechanics: coins, click value, and upgrades.",
      code: "local coins = 0\nlocal clickValue = 1\nlocal upgrades = {}\n\nfunction click()\n  coins = coins + clickValue\n  print('Click! Coins: ' .. coins)\nend\n\nfunction buyUpgrade(name, cost, bonus)\n  if coins >= cost then\n    coins = coins - cost\n    clickValue = clickValue + bonus\n    table.insert(upgrades, name)\n    print('Bought ' .. name .. '! Click value: ' .. clickValue)\n  else\n    print('Need ' .. (cost - coins) .. ' more coins for ' .. name)\n  end\nend\n\n-- Simulate gameplay\nfor i = 1, 5 do click() end\nbuyUpgrade('Better Finger', 3, 2)\nfor i = 1, 3 do click() end\nprint('Final: ' .. coins .. ' coins, ' .. clickValue .. ' per click')" },
    { title: "🎉 Lua Clicker Complete!",
      explanation: "In LÖVE 2D, add a big button that calls click() on mouse press for a real clicker game!",
      tip: "love.mousepressed() fires when the player clicks the mouse." }
  ]
};

console.log('Game guides loaded:', Object.keys(GamePathsPage.GUIDES).length, 'guides');

// Additional guides added


// ── Stub guides for missing language variants ──────────────────────────────

GamePathsPage.GUIDES.pong_javascript = {
  icon: "🎮", name: "Pong (JAVASCRIPT)",
  steps: [
    { title: "Introduction", explanation: "Build Pong in Javascript. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '// Write your Pong game here\nconsole.log("Starting Pong...");' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.pong_python = {
  icon: "🎮", name: "Pong (PYTHON)",
  steps: [
    { title: "Introduction", explanation: "Build Pong in Python. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '# Write your Pong game here\nprint("Starting Pong...")' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.pong_lua = {
  icon: "🎮", name: "Pong (LUA)",
  steps: [
    { title: "Introduction", explanation: "Build Pong in Lua. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '-- Write your Pong game here\nprint("Starting Pong...")' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.clicker_javascript = {
  icon: "🎮", name: "Clicker Game (JAVASCRIPT)",
  steps: [
    { title: "Introduction", explanation: "Build Clicker Game in Javascript. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '// Write your Clicker Game game here\nconsole.log("Starting Clicker Game...");' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.rpg_python = {
  icon: "🎮", name: "Text RPG (PYTHON)",
  steps: [
    { title: "Introduction", explanation: "Build Text RPG in Python. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '# Write your Text RPG game here\nprint("Starting Text RPG...")' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.memory_javascript = {
  icon: "🎮", name: "Memory Cards (JAVASCRIPT)",
  steps: [
    { title: "Introduction", explanation: "Build Memory Cards in Javascript. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '// Write your Memory Cards game here\nconsole.log("Starting Memory Cards...");' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.memory_python = {
  icon: "🎮", name: "Memory Cards (PYTHON)",
  steps: [
    { title: "Introduction", explanation: "Build Memory Cards in Python. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '# Write your Memory Cards game here\nprint("Starting Memory Cards...")' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.memory_lua = {
  icon: "🎮", name: "Memory Cards (LUA)",
  steps: [
    { title: "Introduction", explanation: "Build Memory Cards in Lua. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '-- Write your Memory Cards game here\nprint("Starting Memory Cards...")' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.platformer_javascript = {
  icon: "🎮", name: "Platformer (JAVASCRIPT)",
  steps: [
    { title: "Introduction", explanation: "Build Platformer in Javascript. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '// Write your Platformer game here\nconsole.log("Starting Platformer...");' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.platformer_python = {
  icon: "🎮", name: "Platformer (PYTHON)",
  steps: [
    { title: "Introduction", explanation: "Build Platformer in Python. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '# Write your Platformer game here\nprint("Starting Platformer...")' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.platformer_lua = {
  icon: "🎮", name: "Platformer (LUA)",
  steps: [
    { title: "Introduction", explanation: "Build Platformer in Lua. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '-- Write your Platformer game here\nprint("Starting Platformer...")' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.love2d_javascript = {
  icon: "🎮", name: "LOVE 2D (JAVASCRIPT)",
  steps: [
    { title: "Introduction", explanation: "Build LOVE 2D in Javascript. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '// Write your LOVE 2D game here\nconsole.log("Starting LOVE 2D...");' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};

GamePathsPage.GUIDES.love2d_python = {
  icon: "🎮", name: "LOVE 2D (PYTHON)",
  steps: [
    { title: "Introduction", explanation: "Build LOVE 2D in Python. This guide walks you through it step by step." },
    { title: "Step 1: Get Started", explanation: "Run this starter code, then build on it.", code: '# Write your LOVE 2D game here\nprint("Starting LOVE 2D...")' },
    { title: "Keep Building!", explanation: "More steps coming soon! Use the Sandbox to experiment freely in the meantime." }
  ]
};
