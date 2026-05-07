# CodeLearn - Remaining Tasks

## 🔧 Circuit.js Improvements (Not Yet Done)

The logic gate wiring system in `js/circuit.js` needs these enhancements:

### Current Behavior:
- Click on a pin to start a wire
- Click on another pin to complete the wire
- Double-click input gates to toggle their value

### Requested Improvements:

1. **Wire Follows Mouse**
   - When starting a wire, it should visually follow the mouse cursor
   - Draw a temporary line from the start pin to the current mouse position
   - Update on `mousemove` event

2. **Right-Click to Cancel**
   - Right-click (contextmenu event) should cancel wire placement
   - Clear the `wireStart` variable
   - Prevent the context menu from appearing

3. **Light Bulb Output Component**
   - Add a new gate type: `LIGHTBULB` or `OUTPUT_LIGHT`
   - Visually distinct from regular OUTPUT gates
   - Glows/lights up when input is 1 (true)
   - Stays dim when input is 0 (false)
   - Makes it easier to see circuit results

4. **Actual Logic Gate Symbols**
   - Replace text symbols ('&', '≥1', '1', etc.) with proper gate symbols
   - Use SVG paths or Unicode characters that look like real logic gate diagrams
   - AND gate: D-shaped with flat input side
   - OR gate: Curved input side
   - NOT gate: Triangle with circle at output
   - etc.

### Implementation Hints:

```javascript
// In Circuit.setupEvents(), add:
this.canvas.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  if (this.wireStart) {
    this.wireStart = null;
    this.draw();
  }
});

// In Circuit.onMouseMove(), add wire preview:
if (this.wireStart && !this.dragging) {
  const rect = this.canvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;
  this.tempWireEnd = { x: mouseX, y: mouseY };
  this.draw();
}

// In Circuit.draw(), draw temp wire:
if (this.wireStart && this.tempWireEnd) {
  ctx.strokeStyle = '#3b82f6';
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  const startX = this.wireStart.type === 'output' 
    ? this.wireStart.gate.x + 60 
    : this.wireStart.gate.x;
  const startY = this.wireStart.type === 'output'
    ? this.wireStart.gate.y + 20
    : this.wireStart.gate.y + 10 + this.wireStart.index * 20;
  ctx.moveTo(startX, startY);
  ctx.lineTo(this.tempWireEnd.x, this.tempWireEnd.y);
  ctx.stroke();
  ctx.setLineDash([]);
}

// Add LIGHTBULB gate type:
LIGHTBULB: { 
  symbol: '💡', 
  inputs: 1, 
  eval: (a) => a,
  render: (ctx, gate) => {
    // Custom rendering for light bulb
    ctx.fillStyle = gate.value ? '#fbbf24' : '#374151';
    ctx.beginPath();
    ctx.arc(gate.x + 30, gate.y + 20, 15, 0, Math.PI * 2);
    ctx.fill();
    // Add glow effect if active
    if (gate.value) {
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#fbbf24';
    }
  }
}
```

## 📝 More Challenges (Not Yet Done)

Need to add 10+ challenges per language to `js/content/challenges.js`:

### Python Challenges Needed:
- FizzBuzz
- Reverse a string
- Find prime numbers
- Fibonacci sequence
- Palindrome checker
- List comprehensions
- Dictionary operations
- File I/O simulation
- Class/OOP challenges
- Lambda functions

### JavaScript Challenges Needed:
- Array manipulation (map, filter, reduce)
- DOM manipulation
- Async/await challenges
- Promise chains
- Closure challenges
- Object destructuring
- Spread operator usage
- Arrow function conversions
- Event handling
- Fetch API usage

### Lua Challenges Needed:
- Table manipulation
- String operations
- Function challenges
- Metatables
- Coroutines
- Pattern matching
- Module creation
- Iterator challenges
- Closure challenges
- Game logic puzzles

### HTML/CSS Challenges Needed:
- Build a card component
- Create a navigation bar
- Flexbox layouts
- Grid layouts
- Responsive design
- Form validation (HTML5)
- Semantic HTML
- Accessibility improvements
- CSS animations
- Media queries

### Logic Gate Challenges Needed:
- Build a half adder
- Build a full adder
- Create a 2-to-1 multiplexer
- Create a 4-to-1 multiplexer
- Build a 2-to-4 decoder
- Create an SR latch
- Build a D flip-flop
- Create a 4-bit counter
- Build an XOR from NAND gates
- Create a 4-bit comparator

## 🎯 Priority

1. **High Priority**: Circuit.js improvements (affects user experience significantly)
2. **Medium Priority**: More challenges (adds content variety)

## 📦 Files to Modify

- `js/circuit.js` - For all circuit improvements
- `js/content/challenges.js` - For adding more challenges

## ✅ What's Already Done

- ✅ All courses expanded to 10+ lessons per module
- ✅ Lua course focuses on print() and variables early
- ✅ Back buttons fixed in settings and stats
- ✅ Learning paths expanded to 8 total
- ✅ Storage.getSetting() method added
- ✅ Favicon fixed
- ✅ Error handling improved
