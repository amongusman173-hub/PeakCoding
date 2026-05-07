// circuit.js — Logic gate circuit simulator (improved)
// - Wires follow mouse cursor
// - Right-click cancels wire placement
// - Light bulb output component
// - Proper gate symbols drawn with canvas paths

const Circuit = {
  canvas: null,
  ctx: null,
  gates: [],
  wires: [],
  junctions: [],   // {id, x, y, value} — split points on wires
  selectedGate: null,
  dragging: false,
  dragOffset: { x: 0, y: 0 },
  wireStart: null,
  mousePos: { x: 0, y: 0 },
  deleteMode: false,

  // Store logical dimensions (CSS pixels) for hit testing
  logicalW: 760,
  logicalH: 380,   // ← new

  GATE_W: 70,
  GATE_H: 50,

  // Source gates output their stored value — no inputs
  SOURCE_TYPES: new Set(['INPUT', 'SWITCH', 'BUTTON']),

  GATE_TYPES: {
    AND:    { label: 'AND',  inputs: 2, eval: (a, b) => a && b },
    OR:     { label: 'OR',   inputs: 2, eval: (a, b) => a || b },
    NOT:    { label: 'NOT',  inputs: 1, eval: (a)    => !a },
    NAND:   { label: 'NAND', inputs: 2, eval: (a, b) => !(a && b) },
    NOR:    { label: 'NOR',  inputs: 2, eval: (a, b) => !(a || b) },
    XOR:    { label: 'XOR',  inputs: 2, eval: (a, b) => a !== b },
    XNOR:   { label: 'XNOR',inputs: 2, eval: (a, b) => a === b },
    INPUT:  { label: 'IN',   inputs: 0, eval: function() { return this.value || false; } },
    OUTPUT: { label: 'OUT',  inputs: 1, eval: (a) => a },
    LIGHT:  { label: '💡',   inputs: 4, hasOutput: true },  // up to 4 inputs (OR logic), has output pin
    // SWITCH: toggle on/off by double-clicking (stays on)
    SWITCH: { label: 'SW',   inputs: 0, eval: function() { return this.value || false; } },
    // BUTTON: momentary — only on while mouse is held down
    BUTTON: { label: 'BTN',  inputs: 0, eval: function() { return this.value || false; } },
  },

  init(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.gates = [];
    this.wires = [];
    this.junctions = [];
    this.wireStart = null;
    this.deleteMode = false;
    this.dragging = false;
    this.selectedGate = null;

    // Store logical dimensions (CSS pixels) for hit testing
    // Use the canvas CSS size, not the attribute size
    const rect = canvas.getBoundingClientRect();
    this.logicalW = rect.width > 0 ? rect.width : (canvas.width || 760);
    this.logicalH = rect.height > 0 ? rect.height : (canvas.height || 380);

    // Set canvas internal resolution to 2x for sharpness
    canvas.width = this.logicalW * 2;
    canvas.height = this.logicalH * 2;
    this.ctx.scale(2, 2);

    this.setupEvents();
    this.draw();
  },

  setupEvents() {
    const c = this.canvas;

    c.addEventListener('mousedown', (e) => {
      if (e.button === 2) {
        const { x, y } = this.getPos(e);

        // Right-click: cancel wire OR drag source gate
        if (this.wireStart) {
          this.wireStart = null;
          this.draw();
          return;
        }
        // Allow right-click drag for source gates
        const gate = this.getGateAt(x, y);
        if (gate && this.SOURCE_TYPES.has(gate.type)) {
          this.selectedGate = gate;
          this.dragging = true;
          this.dragOffset = { x: x - gate.x, y: y - gate.y };
        }
        return;
      }
      this.onMouseDown(e);
    });
    c.addEventListener('mousemove', (e) => this.onMouseMove(e));
    c.addEventListener('mouseup',   (e) => this.onMouseUp(e));
    c.addEventListener('dblclick',  (e) => this.onDoubleClick(e));

    // Prevent context menu on canvas
    c.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });
  },

  getPos(e) {
    const r = this.canvas.getBoundingClientRect();
    // Canvas internal size is 2x CSS size for sharpness
    // But we scaled ctx by 2, so mouse coords map 1:1 to CSS pixels
    return {
      x: (e.clientX - r.left),
      y: (e.clientY - r.top)
    };
  },

  onMouseDown(e) {
    const { x, y } = this.getPos(e);

    // Delete mode — click a gate, wire, or junction to remove it
    if (this.deleteMode) {
      const gate = this.getGateAt(x, y);
      if (gate) { this.removeGate(gate); return; }
      // Check junction
      const junc = this.getJunctionAt(x, y);
      if (junc) {
        this.wires = this.wires.filter(w =>
          w.toJunction !== junc && w.fromJunction !== junc
        );
        this.junctions = this.junctions.filter(j => j !== junc);
        this.evaluate(); this.draw(); return;
      }
      const wire = this.getWireAt(x, y);
      if (wire) { this.removeWire(wire); return; }
      return;
    }

    // For source gates: check if clicking the output pin (for wiring) vs body (for toggle/drag)
    const gateFirst = this.getGateAt(x, y);
    if (gateFirst && this.SOURCE_TYPES.has(gateFirst.type)) {
      const ox = gateFirst.x + this.GATE_W;
      const oy = gateFirst.y + this.GATE_H / 2;
      const onOutputPin = Math.hypot(x - ox, y - oy) < 10;

      if (!onOutputPin) {
        // Clicking body: toggle SWITCH, press BUTTON, start drag for INPUT
        if (gateFirst.type === 'SWITCH') {
          gateFirst.value = !gateFirst.value;
          this.evaluate();
          this.draw();
          return;
        }
        if (gateFirst.type === 'BUTTON') {
          gateFirst.value = true;
          this.evaluate();
          this.draw();
          return;
        }
        if (gateFirst.type === 'INPUT') {
          // INPUT: start drag on body click
          this.selectedGate = gateFirst;
          this.dragging = true;
          this.dragOffset = { x: x - gateFirst.x, y: y - gateFirst.y };
          return;
        }
      }
      // Clicking output pin: fall through to pin check for wiring
    }

    // Check pin (for wiring)
    const pin = this.getPinAt(x, y);
    if (pin) {
      if (!this.wireStart) {
        this.wireStart = pin;
      } else {
        if (this.wireStart.gate !== pin.gate) {
          let from = this.wireStart, to = pin;
          if (from.type === 'input' && to.type === 'output') [from, to] = [to, from];
          if (from.type === 'output' && to.type === 'input') {
            this.addWire(from, to);
          }
          // output→junction or junction→input
          if (from.type === 'output' && to.type === 'junction') {
            this.addWireToJunction(from, to.junction);
          }
          if (from.type === 'junction' && to.type === 'input') {
            this.addWireFromJunction(from.junction, to);
          }
        }
        this.wireStart = null;
      }
      this.draw();
      return;
    }

    // Check junction (for wiring)
    const junc = this.getJunctionAt(x, y);
    if (junc) {
      if (!this.wireStart) {
        this.wireStart = { type: 'junction', junction: junc };
      } else {
        // Complete wire from previous start to this junction
        const from = this.wireStart;
        if (from.type === 'output') {
          this.addWireToJunction(from, junc);
        } else if (from.type === 'junction') {
          // junction to junction — connect via a bridge wire
          this.addJunctionBridge(from.junction, junc);
        }
        this.wireStart = null;
      }
      this.draw();
      return;
    }

    // If wire is in progress and click on empty space — place a junction node
    if (this.wireStart) {
      const j = this.addJunction(x, y);
      // Connect wireStart to this junction
      if (this.wireStart.type === 'output') {
        this.addWireToJunction(this.wireStart, j);
      } else if (this.wireStart.type === 'junction') {
        this.addJunctionBridge(this.wireStart.junction, j);
      }
      // Continue wiring from the new junction
      this.wireStart = { type: 'junction', junction: j };
      this.draw();
      return;
    }

    // Check gate for dragging (all non-source gates)
    const gate = this.getGateAt(x, y);
    if (gate) {
      this.selectedGate = gate;
      this.dragging = true;
      this.dragOffset = { x: x - gate.x, y: y - gate.y };
    }
  },

  onMouseMove(e) {
    const { x, y } = this.getPos(e);
    this.mousePos = { x, y };

    if (this.dragging && this.selectedGate) {
      this.selectedGate.x = x - this.dragOffset.x;
      this.selectedGate.y = y - this.dragOffset.y;
    }
    this.draw();
  },

  onMouseUp(e) {
    // Release any held BUTTON
    let changed = false;
    this.gates.forEach(g => {
      if (g.type === 'BUTTON' && g.value === true) {
        g.value = false;
        changed = true;
      }
    });
    if (changed) this.evaluate();
    this.dragging = false;
    this.selectedGate = null;
    this.draw();
  },

  onDoubleClick(e) {
    const { x, y } = this.getPos(e);
    const gate = this.getGateAt(x, y);
    // Double-click toggles INPUT (SWITCH uses single click)
    if (gate && gate.type === 'INPUT') {
      gate.value = !gate.value;
      this.evaluate();
      this.draw();
    }
  },

  // Button press/release (mousedown/mouseup on BUTTON gate)
  onButtonPress(gate) {
    gate.value = true;
    this.evaluate();
    this.draw();
  },

  onButtonRelease(gate) {
    gate.value = false;
    this.evaluate();
    this.draw();
  },

  addGate(type, x, y) {
    const gate = {
      id: Date.now() + Math.random(),
      type,
      x: x || 100 + Math.random() * 300,
      y: y || 80 + Math.random() * 200,
      value: false,
      inputs: []
    };
    this.gates.push(gate);
    this.draw();
    return gate;
  },

  addJunction(x, y) {
    const j = { id: Date.now() + Math.random(), x, y, value: false, sources: [], targets: [] };
    this.junctions.push(j);
    return j;
  },

  addWireToJunction(fromPin, junction) {
    // Wire from a gate output pin to a junction
    this.wires.push({ from: fromPin, toJunction: junction });
    junction.sources.push(fromPin.gate);
    this.evaluate();
    this.draw();
  },

  addWireFromJunction(junction, toPin) {
    // Wire from a junction to a gate input pin
    // Remove existing wire to same input slot
    this.wires = this.wires.filter(w => !(w.to && w.to.gate === toPin.gate && w.to.index === toPin.index));
    this.wires.push({ fromJunction: junction, to: toPin });
    toPin.gate.inputs[toPin.index] = { _junction: junction, value: junction.value };
    junction.targets.push(toPin);
    this.evaluate();
    this.draw();
  },

  addJunctionBridge(j1, j2) {
    // Connect two junctions
    this.wires.push({ fromJunction: j1, toJunction: j2 });
    j2.sources.push({ _junction: j1 });
    this.evaluate();
    this.draw();
  },

  getJunctionAt(x, y) {
    const R = 10;
    for (const j of this.junctions) {
      if (Math.hypot(x - j.x, y - j.y) < R) return j;
    }
    return null;
  },

  addWire(from, to) {
    // For LIGHT: find the next free input slot if the specified one is taken
    if (to.gate && to.gate.type === 'LIGHT') {
      let slot = to.index;
      const def = this.GATE_TYPES['LIGHT'];
      for (let i = 0; i < def.inputs; i++) {
        if (!to.gate.inputs[i]) { slot = i; break; }
      }
      to = { ...to, index: slot };
    }
    // Remove existing wire going into same input slot
    this.wires = this.wires.filter(w => !(w.to && w.to.gate === to.gate && w.to.index === to.index));
    this.wires.push({ from, to });
    to.gate.inputs[to.index] = from.gate;
    this.evaluate();
    this.draw();
  },

  removeGate(gate) {
    this.wires = this.wires.filter(w =>
      (w.from ? w.from.gate !== gate : true) &&
      (w.to ? w.to.gate !== gate : true)
    );
    this.gates = this.gates.filter(g => g !== gate);
    this.evaluate();
    this.draw();
  },

  removeWire(wire) {
    this.wires = this.wires.filter(w => w !== wire);
    if (wire.to && wire.to.gate) {
      wire.to.gate.inputs[wire.to.index] = null;
    }
    this.evaluate();
    this.draw();
  },

  getWireAt(x, y) {
    for (const wire of this.wires) {
      const fx = wire.from.gate.x + this.GATE_W;
      const fy = wire.from.gate.y + this.GATE_H / 2;
      const def = this.GATE_TYPES[wire.to.gate.type];
      const tx = wire.to.gate.x;
      const ty = wire.to.gate.y + this.GATE_H / (def.inputs + 1) * (wire.to.index + 1);
      // Check distance from point to bezier (approximate with midpoint)
      const mx = (fx + tx) / 2, my = (fy + ty) / 2;
      if (Math.hypot(x - mx, y - my) < 12) return wire;
    }
    return null;
  },

  getGateAt(x, y) {
    for (let i = this.gates.length - 1; i >= 0; i--) {
      const g = this.gates[i];
      if (x >= g.x && x <= g.x + this.GATE_W && y >= g.y && y <= g.y + this.GATE_H) return g;
    }
    return null;
  },

  getPinAt(x, y) {
    const R = 8;
    for (const gate of this.gates) {
      const def = this.GATE_TYPES[gate.type];

      // Input pins (left side) — only show connected slots + one empty slot
      const connectedCount = gate.inputs.filter(Boolean).length;
      // For LIGHT: show up to connectedCount+1 input pins (dynamic), max def.inputs
      const visibleInputs = gate.type === 'LIGHT'
        ? Math.min(connectedCount + 1, def.inputs)
        : def.inputs;

      for (let i = 0; i < visibleInputs; i++) {
        const px = gate.x;
        const py = gate.y + this.GATE_H / (visibleInputs + 1) * (i + 1);
        if (Math.hypot(x - px, y - py) < R) return { gate, type: 'input', index: i };
      }

      // Output pin (right side) — all gates including LIGHT
      const ox = gate.x + this.GATE_W;
      const oy = gate.y + this.GATE_H / 2;
      if (Math.hypot(x - ox, y - oy) < R) return { gate, type: 'output', index: 0 };
    }
    return null;
  },

  evaluate() {
    const evalGate = (gate, depth = new Set()) => {
      if (depth.has(gate.id)) return gate.value;
      depth.add(gate.id);
      if (this.SOURCE_TYPES.has(gate.type)) return gate.value === true;
      const def = this.GATE_TYPES[gate.type];
      const inputVals = [];
      for (let i = 0; i < def.inputs; i++) {
        const src = gate.inputs[i];
        if (!src) { inputVals.push(false); continue; }
        if (src._junction) inputVals.push(evalJunction(src._junction, new Set(depth)));
        else inputVals.push(evalGate(src, new Set(depth)));
      }
      let result = false;
      switch (gate.type) {
        case 'AND':    result = inputVals[0] && inputVals[1]; break;
        case 'OR':     result = inputVals[0] || inputVals[1]; break;
        case 'NOT':    result = !inputVals[0]; break;
        case 'NAND':   result = !(inputVals[0] && inputVals[1]); break;
        case 'NOR':    result = !(inputVals[0] || inputVals[1]); break;
        case 'XOR':    result = inputVals[0] !== inputVals[1]; break;
        case 'XNOR':   result = inputVals[0] === inputVals[1]; break;
        case 'OUTPUT': result = inputVals[0]; break;
        case 'LIGHT':  result = inputVals.some(v => v === true); break;
        default:       result = false;
      }
      gate.value = result;
      return result;
    };
    const evalJunction = (j, depth = new Set()) => {
      if (depth.has('j_' + j.id)) return j.value;
      depth.add('j_' + j.id);
      let val = false;
      for (const src of (j.sources || [])) {
        if (src._junction) val = val || evalJunction(src._junction, new Set(depth));
        else if (src && src.id) val = val || evalGate(src, new Set(depth));
      }
      j.value = val;
      for (const target of (j.targets || [])) {
        if (target.gate && target.gate.inputs[target.index]?._junction === j) {
          target.gate.inputs[target.index].value = val;
        }
      }
      return val;
    };
    this.junctions.forEach(j => evalJunction(j));
    this.gates.forEach(g => evalGate(g));
  },

  // ─── Drawing ────────────────────────────────────────────────────────────────

  draw() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    // Use logical dimensions (CSS pixels) — ctx is already scaled 2x
    const W = this.logicalW || 760;
    const H = this.logicalH || 380;

    // Background
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg-secondary') || '#1e293b';
    ctx.fillRect(0, 0, W, H);

    // Grid dots
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    for (let gx = 20; gx < W; gx += 20)
      for (let gy = 20; gy < H; gy += 20) {
        ctx.beginPath(); ctx.arc(gx, gy, 1, 0, Math.PI * 2); ctx.fill();
      }

    // Wires (gate-to-gate)
    this.wires.forEach(w => {
      if (w.from && w.to) this.drawWire(ctx, w);
      else if (w.from && w.toJunction) this.drawWireToJunction(ctx, w);
      else if (w.fromJunction && w.to) this.drawWireFromJunction(ctx, w);
      else if (w.fromJunction && w.toJunction) this.drawJunctionBridge(ctx, w);
    });

    // Junctions (dots)
    this.junctions.forEach(j => {
      const active = j.value;
      ctx.save();
      if (active) { ctx.shadowBlur = 12; ctx.shadowColor = '#10b981'; }
      ctx.fillStyle = active ? '#10b981' : '#94a3b8';
      ctx.strokeStyle = active ? '#10b981' : '#64748b';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(j.x, j.y, 7, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Small cross to indicate it's a junction
      ctx.strokeStyle = active ? '#fff' : '#334155';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(j.x - 3, j.y); ctx.lineTo(j.x + 3, j.y);
      ctx.moveTo(j.x, j.y - 3); ctx.lineTo(j.x, j.y + 3);
      ctx.stroke();
      ctx.restore();
    });

    // In-progress wire following mouse
    if (this.wireStart) {
      let sx, sy;
      if (this.wireStart.type === 'junction') {
        sx = this.wireStart.junction.x;
        sy = this.wireStart.junction.y;
      } else {
        sx = this.wireStart.type === 'output'
          ? this.wireStart.gate.x + this.GATE_W
          : this.wireStart.gate.x;
        sy = this.wireStart.type === 'output'
          ? this.wireStart.gate.y + this.GATE_H / 2
          : this.wireStart.gate.y + this.GATE_H / (this.GATE_TYPES[this.wireStart.gate.type].inputs + 1) * (this.wireStart.index + 1);
      }

      ctx.save();
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#3b82f6';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      // Bezier curve to mouse
      const mx = this.mousePos.x, my = this.mousePos.y;
      const cp = Math.abs(mx - sx) / 2;
      ctx.bezierCurveTo(sx + cp, sy, mx - cp, my, mx, my);
      ctx.stroke();
      ctx.restore();

      // Cursor dot
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath(); ctx.arc(mx, my, 5, 0, Math.PI * 2); ctx.fill();

      // Hint: click to place junction
      ctx.fillStyle = 'rgba(59,130,246,0.8)';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('Click empty space = junction node', mx + 10, my + 8);
    }

    // Gates
    this.gates.forEach(g => this.drawGate(ctx, g));
  },

  drawWire(ctx, wire) {
    const fx = wire.from.gate.x + this.GATE_W;
    const fy = wire.from.gate.y + this.GATE_H / 2;

    // For LIGHT destination: use dynamic pin count
    const toGate = wire.to.gate;
    const toDef = this.GATE_TYPES[toGate.type];
    const toConnected = toGate.inputs.filter(Boolean).length;
    const toVisible = toGate.type === 'LIGHT'
      ? Math.min(toConnected + 1, toDef.inputs)
      : toDef.inputs;
    const tx = toGate.x;
    const ty = toGate.y + this.GATE_H / (toVisible + 1) * (wire.to.index + 1);

    const active = wire.from.gate.value;
    ctx.save();
    ctx.strokeStyle = active ? '#10b981' : '#475569';
    ctx.lineWidth = active ? 3 : 2;
    if (active) { ctx.shadowBlur = 10; ctx.shadowColor = '#10b981'; }
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    const cp = Math.abs(tx - fx) / 2;
    ctx.bezierCurveTo(fx + cp, fy, tx - cp, ty, tx, ty);
    ctx.stroke();
    ctx.restore();
  },

  drawGate(ctx, gate) {
    const { x, y } = gate;
    const W = this.GATE_W, H = this.GATE_H;
    const cx = x + W / 2, cy = y + H / 2;
    const active = gate.value;
    const def = this.GATE_TYPES[gate.type];

    ctx.save();

    // Special: LIGHT bulb
    if (gate.type === 'LIGHT') {
      this.drawLightBulb(ctx, gate, active);
      ctx.restore();
      return;
    }

    // Special: INPUT toggle
    if (gate.type === 'INPUT') {
      this.drawInputGate(ctx, gate, active);
      ctx.restore();
      return;
    }

    // Special: SWITCH
    if (gate.type === 'SWITCH') {
      this.drawSwitch(ctx, gate, active);
      ctx.restore();
      return;
    }

    // Special: BUTTON
    if (gate.type === 'BUTTON') {
      this.drawButton(ctx, gate, active);
      ctx.restore();
      return;
    }

    // Gate body — draw proper shape
    ctx.fillStyle = active ? 'rgba(16,185,129,0.25)' : 'rgba(51,65,85,0.8)';
    ctx.strokeStyle = active ? '#10b981' : '#64748b';
    ctx.lineWidth = 2;
    if (active) { ctx.shadowBlur = 12; ctx.shadowColor = '#10b981'; }

    this.drawGateShape(ctx, gate.type, x, y, W, H);

    // Label
    ctx.fillStyle = active ? '#10b981' : '#e2e8f0';
    ctx.font = `bold ${gate.type === 'XNOR' ? '10' : '12'}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowBlur = 0;
    ctx.fillText(def.label, cx, cy);

    // Input pins
    for (let i = 0; i < def.inputs; i++) {
      const py = y + H / (def.inputs + 1) * (i + 1);
      const connected = !!gate.inputs[i];
      const pinActive = gate.inputs[i]?.value;
      ctx.fillStyle = pinActive ? '#10b981' : (connected ? '#64748b' : '#334155');
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.arc(x, py, 5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }

    // Output pin
    const oy = y + H / 2;
    ctx.fillStyle = active ? '#10b981' : '#334155';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    if (active) { ctx.shadowBlur = 8; ctx.shadowColor = '#10b981'; }
    ctx.beginPath(); ctx.arc(x + W, oy, 5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    ctx.restore();
  },

  drawGateShape(ctx, type, x, y, W, H) {
    ctx.beginPath();
    switch (type) {
      case 'AND':
      case 'NAND':
        // Flat left, D-shaped right
        ctx.moveTo(x + 5, y);
        ctx.lineTo(x + W * 0.45, y);
        ctx.bezierCurveTo(x + W + 10, y, x + W + 10, y + H, x + W * 0.45, y + H);
        ctx.lineTo(x + 5, y + H);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // NAND bubble
        if (type === 'NAND') {
          ctx.beginPath(); ctx.arc(x + W + 7, y + H / 2, 5, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
        }
        break;

      case 'OR':
      case 'NOR':
      case 'XOR':
      case 'XNOR':
        // Curved shield shape
        ctx.moveTo(x + 5, y);
        ctx.quadraticCurveTo(x + W * 0.5, y, x + W, y + H / 2);
        ctx.quadraticCurveTo(x + W * 0.5, y + H, x + 5, y + H);
        ctx.quadraticCurveTo(x + W * 0.25, y + H / 2, x + 5, y);
        ctx.fill(); ctx.stroke();
        // XOR extra curve
        if (type === 'XOR' || type === 'XNOR') {
          ctx.beginPath();
          ctx.moveTo(x - 5, y);
          ctx.quadraticCurveTo(x + W * 0.15, y + H / 2, x - 5, y + H);
          ctx.stroke();
        }
        // NOR/XNOR bubble
        if (type === 'NOR' || type === 'XNOR') {
          ctx.beginPath(); ctx.arc(x + W + 7, y + H / 2, 5, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
        }
        break;

      case 'NOT':
        // Triangle
        ctx.moveTo(x + 5, y);
        ctx.lineTo(x + W - 10, y + H / 2);
        ctx.lineTo(x + 5, y + H);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Bubble
        ctx.beginPath(); ctx.arc(x + W - 4, y + H / 2, 5, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        break;

      case 'OUTPUT':
      default:
        ctx.roundRect ? ctx.roundRect(x + 5, y + 5, W - 10, H - 10, 8)
          : (ctx.rect(x + 5, y + 5, W - 10, H - 10));
        ctx.fill(); ctx.stroke();
        break;
    }
  },

  drawInputGate(ctx, gate, active) {
    const { x, y } = gate;
    const W = this.GATE_W, H = this.GATE_H;

    // Rounded rect
    ctx.fillStyle = active ? 'rgba(16,185,129,0.3)' : 'rgba(51,65,85,0.9)';
    ctx.strokeStyle = active ? '#10b981' : '#64748b';
    ctx.lineWidth = 2;
    if (active) { ctx.shadowBlur = 12; ctx.shadowColor = '#10b981'; }
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x + 5, y + 5, W - 10, H - 10, 10);
    else ctx.rect(x + 5, y + 5, W - 10, H - 10);
    ctx.fill(); ctx.stroke();

    // Value text
    ctx.fillStyle = active ? '#10b981' : '#94a3b8';
    ctx.font = 'bold 18px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowBlur = 0;
    ctx.fillText(active ? '1' : '0', x + W / 2, y + H / 2);

    // "IN" label
    ctx.fillStyle = '#64748b';
    ctx.font = '9px sans-serif';
    ctx.fillText('IN (dbl-click)', x + W / 2, y + H - 6);

    // Output pin
    ctx.fillStyle = active ? '#10b981' : '#334155';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    if (active) { ctx.shadowBlur = 8; ctx.shadowColor = '#10b981'; }
    ctx.beginPath(); ctx.arc(x + W, y + H / 2, 5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  },

  drawLightBulb(ctx, gate, active) {
    const { x, y } = gate;
    const W = this.GATE_W, H = this.GATE_H;
    const cx = x + W / 2, cy = y + H / 2 - 4;
    const r = 14;

    // Glow
    if (active) {
      ctx.shadowBlur = 30;
      ctx.shadowColor = '#fbbf24';
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 2);
      grad.addColorStop(0, 'rgba(251,191,36,0.4)');
      grad.addColorStop(1, 'rgba(251,191,36,0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(cx, cy, r * 2, 0, Math.PI * 2); ctx.fill();
    }

    // Bulb circle
    ctx.fillStyle = active ? '#fbbf24' : '#1e293b';
    ctx.strokeStyle = active ? '#f59e0b' : '#475569';
    ctx.lineWidth = 2;
    ctx.shadowBlur = active ? 20 : 0;
    ctx.shadowColor = '#fbbf24';
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Filament lines
    ctx.strokeStyle = active ? '#fff' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.moveTo(cx - 4, cy - 4); ctx.lineTo(cx, cy + 2); ctx.lineTo(cx + 4, cy - 4);
    ctx.stroke();

    // Base
    ctx.fillStyle = active ? '#f59e0b' : '#334155';
    ctx.strokeStyle = active ? '#fbbf24' : '#475569';
    ctx.lineWidth = 1;
    ctx.fillRect(cx - 6, cy + r - 2, 12, 6);
    ctx.strokeRect(cx - 6, cy + r - 2, 12, 6);

    // Input pins — show connected ones + one empty slot
    const connectedCount = gate.inputs.filter(Boolean).length;
    const visibleInputs = Math.min(connectedCount + 1, 4);
    for (let i = 0; i < visibleInputs; i++) {
      const py = y + this.GATE_H / (visibleInputs + 1) * (i + 1);
      const pinActive = gate.inputs[i]?.value;
      ctx.fillStyle = pinActive ? '#10b981' : '#334155';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.arc(x, py, 5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }

    // Output pin (right side) — LIGHT can feed into other gates
    ctx.fillStyle = active ? '#fbbf24' : '#334155';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    if (active) { ctx.shadowBlur = 8; ctx.shadowColor = '#fbbf24'; }
    ctx.beginPath(); ctx.arc(x + W, y + H / 2, 5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Label
    ctx.fillStyle = active ? '#fbbf24' : '#64748b';
    ctx.font = '9px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.shadowBlur = 0;
    ctx.fillText(active ? 'ON' : 'OFF', cx, y + H - 8);
  },

  drawSwitch(ctx, gate, active) {
    const { x, y } = gate;
    const W = this.GATE_W, H = this.GATE_H;
    const cx = x + W / 2, cy = y + H / 2;

    // Body
    ctx.fillStyle = active ? 'rgba(16,185,129,0.2)' : 'rgba(51,65,85,0.9)';
    ctx.strokeStyle = active ? '#10b981' : '#64748b';
    ctx.lineWidth = 2;
    if (active) { ctx.shadowBlur = 12; ctx.shadowColor = '#10b981'; }
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x + 4, y + 4, W - 8, H - 8, 8);
    else ctx.rect(x + 4, y + 4, W - 8, H - 8);
    ctx.fill(); ctx.stroke();

    // Toggle track
    const trackW = 36, trackH = 16;
    const tx = cx - trackW / 2, ty = cy - trackH / 2 - 4;
    ctx.fillStyle = active ? '#10b981' : '#334155';
    ctx.strokeStyle = active ? '#10b981' : '#475569';
    ctx.lineWidth = 1;
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(tx, ty, trackW, trackH, trackH / 2) : ctx.rect(tx, ty, trackW, trackH);
    ctx.fill(); ctx.stroke();

    // Toggle knob
    const knobX = active ? tx + trackW - trackH / 2 - 1 : tx + trackH / 2 + 1;
    ctx.fillStyle = 'white';
    ctx.shadowBlur = active ? 4 : 0;
    ctx.shadowColor = '#10b981';
    ctx.beginPath(); ctx.arc(knobX, ty + trackH / 2, trackH / 2 - 2, 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = active ? '#10b981' : '#94a3b8';
    ctx.font = '9px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.shadowBlur = 0;
    ctx.fillText(active ? 'ON' : 'OFF', cx, ty + trackH + 3);
    ctx.fillText('SWITCH (click)', cx, y + H - 8);

    // Output pin
    ctx.fillStyle = active ? '#10b981' : '#334155';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    if (active) { ctx.shadowBlur = 8; ctx.shadowColor = '#10b981'; }
    ctx.beginPath(); ctx.arc(x + W, y + H / 2, 5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  },

  drawButton(ctx, gate, active) {
    const { x, y } = gate;
    const W = this.GATE_W, H = this.GATE_H;
    const cx = x + W / 2, cy = y + H / 2;

    // Body
    ctx.fillStyle = active ? 'rgba(245,158,11,0.25)' : 'rgba(51,65,85,0.9)';
    ctx.strokeStyle = active ? '#f59e0b' : '#64748b';
    ctx.lineWidth = 2;
    if (active) { ctx.shadowBlur = 15; ctx.shadowColor = '#f59e0b'; }
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x + 4, y + 4, W - 8, H - 8, 8);
    else ctx.rect(x + 4, y + 4, W - 8, H - 8);
    ctx.fill(); ctx.stroke();

    // Button circle
    const br = 12;
    ctx.fillStyle = active ? '#f59e0b' : '#1e293b';
    ctx.strokeStyle = active ? '#fbbf24' : '#475569';
    ctx.lineWidth = 2;
    ctx.shadowBlur = active ? 12 : 0;
    ctx.shadowColor = '#f59e0b';
    ctx.beginPath(); ctx.arc(cx, cy - 4, br, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Label
    ctx.fillStyle = active ? '#f59e0b' : '#94a3b8';
    ctx.font = '9px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.shadowBlur = 0;
    ctx.fillText('BUTTON (hold)', cx, y + H - 8);

    // Output pin
    ctx.fillStyle = active ? '#f59e0b' : '#334155';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    if (active) { ctx.shadowBlur = 8; ctx.shadowColor = '#f59e0b'; }
    ctx.beginPath(); ctx.arc(x + W, y + H / 2, 5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  },

  drawWireToJunction(ctx, wire) {
    const fx = wire.from.gate.x + this.GATE_W;
    const fy = wire.from.gate.y + this.GATE_H / 2;
    const tx = wire.toJunction.x, ty = wire.toJunction.y;
    const active = wire.from.gate.value;
    ctx.save();
    ctx.strokeStyle = active ? '#10b981' : '#475569';
    ctx.lineWidth = active ? 3 : 2;
    if (active) { ctx.shadowBlur = 10; ctx.shadowColor = '#10b981'; }
    ctx.beginPath(); ctx.moveTo(fx, fy);
    const cp = Math.abs(tx - fx) / 2;
    ctx.bezierCurveTo(fx + cp, fy, tx - cp, ty, tx, ty);
    ctx.stroke(); ctx.restore();
  },

  drawWireFromJunction(ctx, wire) {
    const fx = wire.fromJunction.x, fy = wire.fromJunction.y;
    const def = this.GATE_TYPES[wire.to.gate.type];
    const toConnected = wire.to.gate.inputs.filter(Boolean).length;
    const toVisible = wire.to.gate.type === 'LIGHT' ? Math.min(toConnected + 1, def.inputs) : def.inputs;
    const tx = wire.to.gate.x;
    const ty = wire.to.gate.y + this.GATE_H / (toVisible + 1) * (wire.to.index + 1);
    const active = wire.fromJunction.value;
    ctx.save();
    ctx.strokeStyle = active ? '#10b981' : '#475569';
    ctx.lineWidth = active ? 3 : 2;
    if (active) { ctx.shadowBlur = 10; ctx.shadowColor = '#10b981'; }
    ctx.beginPath(); ctx.moveTo(fx, fy);
    const cp = Math.abs(tx - fx) / 2;
    ctx.bezierCurveTo(fx + cp, fy, tx - cp, ty, tx, ty);
    ctx.stroke(); ctx.restore();
  },

  drawJunctionBridge(ctx, wire) {
    const fx = wire.fromJunction.x, fy = wire.fromJunction.y;
    const tx = wire.toJunction.x, ty = wire.toJunction.y;
    const active = wire.fromJunction.value;
    ctx.save();
    ctx.strokeStyle = active ? '#10b981' : '#475569';
    ctx.lineWidth = active ? 3 : 2;
    if (active) { ctx.shadowBlur = 10; ctx.shadowColor = '#10b981'; }
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(tx, ty);
    ctx.stroke(); ctx.restore();
  },

  clear() {
    this.gates = [];
    this.wires = [];
    this.junctions = [];
    this.wireStart = null;
    this.deleteMode = false;
    this.dragging = false;
    this.selectedGate = null;
    this.draw();
  },

  export() {
    return {
      gates: this.gates.map(g => ({ id: g.id, type: g.type, x: g.x, y: g.y, value: g.value })),
      junctions: this.junctions.map(j => ({ id: j.id, x: j.x, y: j.y })),
      wires: this.wires.map(w => {
        if (w.from && w.to) return { type: 'gate-gate', from: { gateId: w.from.gate.id, pinType: w.from.type, index: w.from.index }, to: { gateId: w.to.gate.id, pinType: w.to.type, index: w.to.index } };
        if (w.from && w.toJunction) return { type: 'gate-junction', from: { gateId: w.from.gate.id, pinType: w.from.type, index: w.from.index }, toJunctionId: w.toJunction.id };
        if (w.fromJunction && w.to) return { type: 'junction-gate', fromJunctionId: w.fromJunction.id, to: { gateId: w.to.gate.id, pinType: w.to.type, index: w.to.index } };
        if (w.fromJunction && w.toJunction) return { type: 'junction-junction', fromJunctionId: w.fromJunction.id, toJunctionId: w.toJunction.id };
        return null;
      }).filter(Boolean)
    };
  },

  import(data) {
    this.clear();
    const gateMap = new Map();
    (data.gates || []).forEach(g => {
      const gate = this.addGate(g.type, g.x, g.y);
      gate.value = g.value;
      gateMap.set(g.id, gate);
    });
    const juncMap = new Map();
    (data.junctions || []).forEach(j => {
      const junc = this.addJunction(j.x, j.y);
      juncMap.set(j.id, junc);
    });
    (data.wires || []).forEach(w => {
      if (!w) return;
      if (w.type === 'gate-gate') {
        const fg = gateMap.get(w.from.gateId), tg = gateMap.get(w.to.gateId);
        if (fg && tg) this.addWire({ gate: fg, type: w.from.pinType, index: w.from.index }, { gate: tg, type: w.to.pinType, index: w.to.index });
      } else if (w.type === 'gate-junction') {
        const fg = gateMap.get(w.from.gateId), tj = juncMap.get(w.toJunctionId);
        if (fg && tj) this.addWireToJunction({ gate: fg, type: w.from.pinType, index: w.from.index }, tj);
      } else if (w.type === 'junction-gate') {
        const fj = juncMap.get(w.fromJunctionId), tg = gateMap.get(w.to.gateId);
        if (fj && tg) this.addWireFromJunction(fj, { gate: tg, type: w.to.pinType, index: w.to.index });
      } else if (w.type === 'junction-junction') {
        const fj = juncMap.get(w.fromJunctionId), tj = juncMap.get(w.toJunctionId);
        if (fj && tj) this.addJunctionBridge(fj, tj);
      }
    });
    this.evaluate();
    this.draw();
  }
};
