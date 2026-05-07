// sandbox.js — Free-play code sandbox with logic gate sandbox tab

class SandboxPage {
  constructor() {
    this.currentTab = 'code';
    this.currentLanguage = 'javascript';
  }

  render(container, params) {
    container.innerHTML = `
      <div class="sandbox-page">
        <header class="glass-panel" style="padding: 1rem; margin-bottom: 1rem;">
          <h1 style="font-size: 1.5rem; margin-bottom: 1rem;">Sandbox</h1>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn ${this.currentTab === 'code' ? 'btn-primary' : 'btn-secondary'}" id="tab-code">
              Code Editor
            </button>
            <button class="btn ${this.currentTab === 'circuit' ? 'btn-primary' : 'btn-secondary'}" id="tab-circuit">
              Logic Gates
            </button>
          </div>
        </header>

        <div id="sandbox-content">
          <!-- Content rendered based on tab -->
        </div>
      </div>
    `;

    document.getElementById('tab-code')?.addEventListener('click', () => {
      this.currentTab = 'code';
      this.render(container, params);
    });

    document.getElementById('tab-circuit')?.addEventListener('click', () => {
      this.currentTab = 'circuit';
      this.render(container, params);
    });

    if (this.currentTab === 'code') {
      this.renderCodeEditor();
    } else {
      this.renderCircuitEditor();
    }
  }

  renderCodeEditor() {
    const content = document.getElementById('sandbox-content');
    if (!content) return;

    content.innerHTML = `
      <div class="glass-panel" style="padding: 1rem; margin-bottom: 1rem;">
        <div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap;">
          <label style="font-weight: 600;">Language:</label>
          <select id="language-select" style="padding: 0.5rem; border: 2px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-secondary); color: var(--text-primary);">
            <option value="javascript" ${this.currentLanguage === 'javascript' ? 'selected' : ''}>JavaScript</option>
            <option value="python" ${this.currentLanguage === 'python' ? 'selected' : ''}>Python</option>
            <option value="lua" ${this.currentLanguage === 'lua' ? 'selected' : ''}>Lua</option>
            <option value="html" ${this.currentLanguage === 'html' ? 'selected' : ''}>HTML</option>
            <option value="css" ${this.currentLanguage === 'css' ? 'selected' : ''}>CSS</option>
            <option value="sql" ${this.currentLanguage === 'sql' ? 'selected' : ''}>SQL</option>
          </select>
          <div style="display:flex;gap:0.5rem;margin-left:auto;flex-wrap:wrap;">
            <button class="btn btn-secondary" id="save-snippet-btn" title="Save current code as a named snippet">💾 Save</button>
            <button class="btn btn-secondary" id="load-snippet-btn" title="Load a saved snippet">📂 Load</button>
            <button class="btn btn-secondary" id="clear-editor">🗑 Clear</button>
            <button class="btn btn-secondary" id="reset-editor">↺ Reset</button>
          </div>
        </div>
        <div id="snippets-panel" style="display:none;margin-top:0.75rem;padding:0.75rem;background:var(--bg-secondary);border-radius:var(--radius-md);"></div>
      </div>

      <div class="editor-layout" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; min-height: 500px;">
        <div class="editor-panel">
          <div class="glass-panel" style="height: 100%; display: flex; flex-direction: column;">
            <div style="padding: 1rem; border-bottom: 1px solid var(--border-color); font-weight: 600;">
              Code Editor
            </div>
            <div id="editor-container" style="flex: 1;"></div>
          </div>
        </div>
        
        <div class="output-panel">
          <div class="glass-panel" style="height: 100%; display: flex; flex-direction: column;">
            <div style="padding: 1rem; border-bottom: 1px solid var(--border-color); font-weight: 600; display: flex; justify-content: space-between; align-items: center;">
              <span>Output</span>
              <button class="btn btn-primary btn-icon" id="run-code" title="Run Code (Ctrl+Enter)">▶️</button>
            </div>
            <div id="output-container" style="flex: 1; padding: 1rem; font-family: monospace; white-space: pre-wrap; overflow-y: auto; background: var(--bg-secondary); color: var(--text-primary);">
              Click "Run" or press Ctrl+Enter to execute your code...
            </div>
          </div>
        </div>
      </div>
    `;

    const savedCode = Storage.getCodeSave(`sandbox_${this.currentLanguage}`);
    const starterCode = savedCode || this.getStarterCode(this.currentLanguage);

    // Create editor
    this.currentEditor = Editor.create(document.getElementById('editor-container'), {
      language: this.currentLanguage,
      value: starterCode,
      onChange: (code) => {
        Storage.setCodeSave(`sandbox_${this.currentLanguage}`, code);
      },
      onRun: (code) => this.runCode(code)
    });

    // Event listeners
    document.getElementById('language-select')?.addEventListener('change', (e) => {
      this.currentLanguage = e.target.value;
      Storage.setSetting('lastUsedLanguage', this.currentLanguage);
      this.renderCodeEditor();
    });

    document.getElementById('run-code')?.addEventListener('click', () => {
      if (this.currentEditor) {
        this.runCode(this.currentEditor.getValue());
      }
    });

    document.getElementById('clear-editor')?.addEventListener('click', () => {
      if (this.currentEditor) {
        this.currentEditor.setValue('');
        document.getElementById('output-container').textContent = 'Editor cleared.';
      }
    });

    document.getElementById('reset-editor')?.addEventListener('click', () => {
      if (this.currentEditor) {
        const starterCode = this.getStarterCode(this.currentLanguage);
        this.currentEditor.setValue(starterCode);
        document.getElementById('output-container').textContent = 'Editor reset to starter code.';
      }
    });

    // ── Save snippet ──────────────────────────────────────────────────────
    document.getElementById('save-snippet-btn')?.addEventListener('click', () => {
      const code = this.currentEditor?.getValue() || '';
      if (!code.trim()) { VFX.toast('Nothing to save!', 'info'); return; }
      const name = prompt('Name this snippet:', `${this.currentLanguage}_snippet_${Date.now()}`);
      if (!name) return;
      const snippets = Storage.get('sandbox_snippets', {});
      snippets[name] = { code, language: this.currentLanguage, savedAt: Date.now() };
      Storage.set('sandbox_snippets', snippets);
      VFX.toast(`Saved "${name}"!`, 'success');
    });

    // ── Load snippet ──────────────────────────────────────────────────────
    document.getElementById('load-snippet-btn')?.addEventListener('click', () => {
      const panel = document.getElementById('snippets-panel');
      if (!panel) return;
      const snippets = Storage.get('sandbox_snippets', {});
      const keys = Object.keys(snippets);

      if (panel.style.display !== 'none') { panel.style.display = 'none'; return; }

      if (keys.length === 0) {
        panel.innerHTML = '<p style="color:var(--text-tertiary);font-size:0.875rem;">No saved snippets yet. Write some code and click 💾 Save!</p>';
        panel.style.display = 'block';
        return;
      }

      panel.innerHTML = '<div style="font-weight:600;margin-bottom:0.5rem;font-size:0.875rem;">Saved Snippets:</div>';
      keys.sort((a, b) => snippets[b].savedAt - snippets[a].savedAt).forEach(name => {
        const s = snippets[name];
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;gap:0.5rem;padding:0.4rem 0;border-bottom:1px solid var(--border-color);';
        row.innerHTML = `
          <span style="font-size:0.8rem;flex:1;font-family:monospace;">${name}</span>
          <span style="font-size:0.75rem;color:var(--text-tertiary);">${s.language}</span>
          <button class="btn btn-primary" style="font-size:0.75rem;padding:0.2rem 0.6rem;">Load</button>
          <button class="btn btn-secondary" style="font-size:0.75rem;padding:0.2rem 0.6rem;color:#ef4444;">Delete</button>
        `;
        row.querySelectorAll('button')[0].addEventListener('click', () => {
          this.currentLanguage = s.language;
          this.renderCodeEditor();
          setTimeout(() => {
            this.currentEditor?.setValue(s.code);
            panel.style.display = 'none';
            VFX.toast(`Loaded "${name}"`, 'success');
          }, 50);
        });
        row.querySelectorAll('button')[1].addEventListener('click', () => {
          if (confirm(`Delete snippet "${name}"?`)) {
            delete snippets[name];
            Storage.set('sandbox_snippets', snippets);
            row.remove();
            if (Object.keys(snippets).length === 0) panel.style.display = 'none';
          }
        });
        panel.appendChild(row);
      });
      panel.style.display = 'block';
    });
  }

  async runCode(code) {
    const output = document.getElementById('output-container');
    if (!output) return;

    output.textContent = 'Running...';
    output.style.color = 'var(--text-primary)';
    
    try {
      const result = await Runner.run(code, this.currentLanguage);
      
      if (result.success) {
        output.textContent = result.output || '(no output)';
        output.style.color = 'var(--text-primary)';
      } else {
        output.textContent = result.error || result.output || 'Unknown error';
        output.style.color = '#ef4444';
      }
    } catch (error) {
      output.textContent = 'Error: ' + error.message;
      output.style.color = '#ef4444';
    }
  }

  renderCircuitEditor() {
    const content = document.getElementById('sandbox-content');
    if (!content) return;

    // Gate info for right-click popup
    const GATE_INFO = {
      SWITCH: { name: 'Switch', desc: 'Click to toggle ON/OFF. Stays in position. Use as a manual input.', truth: null, color: '#10b981' },
      BUTTON: { name: 'Button', desc: 'Hold to activate. Releases when you let go. Momentary input.', truth: null, color: '#f59e0b' },
      LIGHT:  { name: 'Light Bulb', desc: 'Turns ON when any input is ON (OR logic). Has an output pin to chain into other gates.', truth: null, color: '#fbbf24' },
      AND:    { name: 'AND Gate', desc: 'Output is 1 only when ALL inputs are 1.', truth: [[0,0,0],[1,0,0],[0,1,0],[1,1,1]], color: '#6366f1' },
      OR:     { name: 'OR Gate', desc: 'Output is 1 when ANY input is 1.', truth: [[0,0,0],[1,0,1],[0,1,1],[1,1,1]], color: '#6366f1' },
      NOT:    { name: 'NOT Gate', desc: 'Inverts the input. 0 becomes 1, 1 becomes 0.', truth: [[0,1],[1,0]], color: '#6366f1' },
      NAND:   { name: 'NAND Gate', desc: 'NOT AND. Output is 0 only when ALL inputs are 1. Universal gate!', truth: [[0,0,1],[1,0,1],[0,1,1],[1,1,0]], color: '#8b5cf6' },
      NOR:    { name: 'NOR Gate', desc: 'NOT OR. Output is 1 only when ALL inputs are 0.', truth: [[0,0,1],[1,0,0],[0,1,0],[1,1,0]], color: '#8b5cf6' },
      XOR:    { name: 'XOR Gate', desc: 'Exclusive OR. Output is 1 when inputs are DIFFERENT.', truth: [[0,0,0],[1,0,1],[0,1,1],[1,1,0]], color: '#8b5cf6' },
      XNOR:   { name: 'XNOR Gate', desc: 'Exclusive NOR. Output is 1 when inputs are the SAME.', truth: [[0,0,1],[1,0,0],[0,1,0],[1,1,1]], color: '#8b5cf6' },
      OUTPUT: { name: 'Output', desc: 'Shows the final output value. Use to label circuit outputs.', truth: null, color: '#64748b' },
    };

    content.innerHTML = `
      <div class="glass-panel" style="padding:1rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;flex-wrap:wrap;gap:0.5rem;">
          <h3 style="font-size:1rem;">🔌 Logic Gate Circuit Builder</h3>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <button class="btn btn-secondary" id="save-circuit-btn" style="font-size:0.8rem;padding:0.3rem 0.75rem;">💾 Save</button>
            <button class="btn btn-secondary" id="load-circuit-btn" style="font-size:0.8rem;padding:0.3rem 0.75rem;">📂 Load</button>
            <button class="btn btn-secondary" id="delete-mode-btn" style="font-size:0.8rem;padding:0.3rem 0.75rem;">✂️ Delete: OFF</button>
            <button class="btn btn-secondary" id="clear-circuit" style="font-size:0.8rem;padding:0.3rem 0.75rem;color:#ef4444;">🗑 Clear</button>
          </div>
        </div>
        <canvas id="circuit-canvas" width="1000" height="550"
          style="border:2px solid var(--border-color);border-radius:var(--radius-md);background:var(--bg-secondary);width:100%;display:block;cursor:crosshair;"></canvas>
        <div style="display:flex;gap:0.4rem;margin-top:0.75rem;flex-wrap:wrap;align-items:center;" id="gate-palette"></div>
        <div id="saved-circuits-panel" style="display:none;margin-top:0.75rem;padding:0.75rem;background:var(--bg-secondary);border-radius:var(--radius-md);border:1px solid var(--border-color);"></div>
        <div style="margin-top:0.75rem;padding:0.75rem;background:var(--bg-tertiary);border-radius:var(--radius-md);font-size:0.8rem;color:var(--text-secondary);line-height:1.5;">
          <strong style="color:var(--text-primary);">How to use:</strong>
          Left-click a component to add it · Right-click a component button for info ·
          Click output pin then input pin to wire · <strong>Right-click canvas</strong> to cancel wire ·
          <strong>Click SWITCH</strong> to toggle · <strong>Hold BUTTON</strong> to activate ·
          💡 LIGHT accepts multiple inputs and has an output pin
        </div>
      </div>

      <!-- Custom popup overlay -->
      <div id="gate-info-popup" style="display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.6);z-index:9999;align-items:center;justify-content:center;">
        <div style="background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-xl);padding:1.5rem;max-width:420px;width:90%;box-shadow:0 20px 60px rgba(0,0,0,0.5);">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
            <h3 id="popup-title" style="font-size:1.25rem;"></h3>
            <button id="popup-close" style="background:none;border:none;font-size:1.5rem;cursor:pointer;color:var(--text-secondary);padding:0.25rem;">✕</button>
          </div>
          <p id="popup-desc" style="color:var(--text-secondary);margin-bottom:1rem;line-height:1.6;"></p>
          <div id="popup-truth" style="margin-bottom:1rem;"></div>
          <canvas id="popup-canvas" width="300" height="120" style="width:100%;border:1px solid var(--border-color);border-radius:var(--radius-md);background:var(--bg-tertiary);display:block;margin-bottom:1rem;"></canvas>
          <button id="popup-add" class="btn btn-primary" style="width:100%;">+ Add to Circuit</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('circuit-canvas');
    if (!canvas) return;

    Circuit.init(canvas);
    Circuit.deleteMode = false;
    let currentPopupType = null;

    // ── Gate palette ──────────────────────────────────────────────────────
    const palette = document.getElementById('gate-palette');
    const label = document.createElement('span');
    label.style.cssText = 'font-size:0.75rem;color:var(--text-tertiary);align-self:center;';
    label.textContent = 'Add (right-click for info):';
    palette.appendChild(label);

    const gateGroups = [
      { label:'🔘 Switch', type:'SWITCH', color:'#10b981' },
      { label:'⚡ Button', type:'BUTTON', color:'#f59e0b' },
      { label:'💡 Light',  type:'LIGHT',  color:'#fbbf24' },
      { label:'AND',  type:'AND',  color:'#6366f1' },
      { label:'OR',   type:'OR',   color:'#6366f1' },
      { label:'NOT',  type:'NOT',  color:'#6366f1' },
      { label:'NAND', type:'NAND', color:'#8b5cf6' },
      { label:'NOR',  type:'NOR',  color:'#8b5cf6' },
      { label:'XOR',  type:'XOR',  color:'#8b5cf6' },
      { label:'XNOR', type:'XNOR', color:'#8b5cf6' },
      { label:'OUT',  type:'OUTPUT',color:'#64748b' },
    ];

    gateGroups.forEach(g => {
      const btn = document.createElement('button');
      btn.className = 'btn btn-secondary';
      btn.style.cssText = `font-size:0.78rem;padding:0.3rem 0.6rem;border-color:${g.color}44;`;
      btn.textContent = g.label;
      // Left click: add gate
      btn.addEventListener('click', () => {
        Circuit.deleteMode = false;
        deleteModeBtn.textContent = '✂️ Delete: OFF';
        deleteModeBtn.className = 'btn btn-secondary';
        canvas.style.cursor = 'crosshair';
        Circuit.addGate(g.type, 80 + Math.random() * 600, 60 + Math.random() * 400);
      });
      // Right click: show info popup
      btn.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        showGateInfo(g.type);
      });
      palette.appendChild(btn);
    });

    // ── Gate info popup ───────────────────────────────────────────────────
    function showGateInfo(type) {
      const info = GATE_INFO[type];
      if (!info) return;
      currentPopupType = type;

      document.getElementById('popup-title').textContent = info.name;
      document.getElementById('popup-title').style.color = info.color;
      document.getElementById('popup-desc').textContent = info.desc;

      // Truth table
      const truthDiv = document.getElementById('popup-truth');
      if (info.truth) {
        const isNot = type === 'NOT';
        let html = '<table style="width:100%;border-collapse:collapse;font-family:monospace;font-size:0.85rem;margin-bottom:0.5rem;">';
        html += '<tr style="background:var(--bg-tertiary);">';
        if (!isNot) html += '<th style="padding:0.3rem 0.5rem;border:1px solid var(--border-color);">A</th>';
        html += '<th style="padding:0.3rem 0.5rem;border:1px solid var(--border-color);">' + (isNot ? 'IN' : 'B') + '</th>';
        html += '<th style="padding:0.3rem 0.5rem;border:1px solid var(--border-color);background:' + info.color + '33;color:' + info.color + ';">OUT</th></tr>';
        info.truth.forEach(row => {
          const out = row[row.length - 1];
          html += '<tr>';
          row.forEach((v, i) => {
            const isOut = i === row.length - 1;
            html += '<td style="padding:0.3rem 0.5rem;border:1px solid var(--border-color);text-align:center;' +
              (isOut ? 'background:' + (v ? '#10b98122' : '#ef444422') + ';color:' + (v ? '#10b981' : '#ef4444') + ';font-weight:700;' : '') +
              '">' + v + '</td>';
          });
          html += '</tr>';
        });
        html += '</table>';
        truthDiv.innerHTML = html;
        truthDiv.style.display = 'block';
      } else {
        truthDiv.style.display = 'none';
      }

      // Draw interactive mini-circuit on popup canvas
      const pc = document.getElementById('popup-canvas');
      drawPopupDemo(pc, type, info.color);

      const popup = document.getElementById('gate-info-popup');
      popup.style.display = 'flex';
    }

    function drawPopupDemo(pc, type, color) {
      const ctx = pc.getContext('2d');
      const W = pc.width, H = pc.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg-tertiary') || '#252b3b';
      ctx.fillRect(0, 0, W, H);

      // Draw a simple demo: switch(es) → gate → light
      const isNot = type === 'NOT';
      const isSrc = ['SWITCH','BUTTON','INPUT'].includes(type);
      const isLight = type === 'LIGHT';

      if (isSrc) {
        // Just show the component
        ctx.fillStyle = color;
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(type === 'SWITCH' ? '🔘 Click to toggle' : type === 'BUTTON' ? '⚡ Hold to activate' : '💡 Output', W/2, H/2);
        return;
      }

      // Draw switch(es) on left
      const sw1y = isNot ? H/2 : H/3;
      const sw2y = H * 2/3;
      drawMiniGate(ctx, 'SWITCH', 20, sw1y - 15, '#10b981', false);
      if (!isNot) drawMiniGate(ctx, 'SWITCH', 20, sw2y - 15, '#10b981', false);

      // Draw gate in middle
      drawMiniGate(ctx, type, W/2 - 25, H/2 - 20, color, false);

      // Draw light on right
      drawMiniGate(ctx, 'LIGHT', W - 70, H/2 - 20, '#fbbf24', false);

      // Draw wires
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
      if (isNot) {
        ctx.beginPath(); ctx.moveTo(80, H/2); ctx.lineTo(W/2 - 25, H/2); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(80, sw1y); ctx.lineTo(W/2 - 25, H/2 - 8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(80, sw2y); ctx.lineTo(W/2 - 25, H/2 + 8); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(W/2 + 45, H/2); ctx.lineTo(W - 70, H/2); ctx.stroke();

      // Labels
      ctx.fillStyle = '#64748b'; ctx.font = '9px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Click to toggle', 40, sw1y + 22);
    }

    function drawMiniGate(ctx, type, x, y, color, active) {
      const W = 50, H = 40;
      ctx.save();
      ctx.fillStyle = active ? color + '44' : 'rgba(51,65,85,0.9)';
      ctx.strokeStyle = active ? color : '#64748b';
      ctx.lineWidth = 1.5;
      if (type === 'SWITCH' || type === 'BUTTON' || type === 'LIGHT') {
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, W, H, 6); else ctx.rect(x, y, W, H);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = active ? color : '#94a3b8';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(type === 'LIGHT' ? '💡' : type === 'SWITCH' ? 'SW' : 'BTN', x + W/2, y + H/2);
      } else {
        ctx.beginPath();
        ctx.moveTo(x+4, y); ctx.lineTo(x+W*0.4, y);
        ctx.bezierCurveTo(x+W+8, y, x+W+8, y+H, x+W*0.4, y+H);
        ctx.lineTo(x+4, y+H); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = active ? color : '#e2e8f0';
        ctx.font = 'bold 9px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(type, x + W/2, y + H/2);
      }
      ctx.restore();
    }

    // Close popup
    document.getElementById('popup-close')?.addEventListener('click', () => {
      document.getElementById('gate-info-popup').style.display = 'none';
    });
    document.getElementById('gate-info-popup')?.addEventListener('click', (e) => {
      if (e.target === document.getElementById('gate-info-popup')) {
        document.getElementById('gate-info-popup').style.display = 'none';
      }
    });
    document.getElementById('popup-add')?.addEventListener('click', () => {
      if (currentPopupType) {
        Circuit.addGate(currentPopupType, 80 + Math.random() * 600, 60 + Math.random() * 400);
        document.getElementById('gate-info-popup').style.display = 'none';
      }
    });

    // ── Delete mode ───────────────────────────────────────────────────────
    const deleteModeBtn = document.getElementById('delete-mode-btn');
    deleteModeBtn?.addEventListener('click', () => {
      Circuit.deleteMode = !Circuit.deleteMode;
      Circuit.wireStart = null;
      deleteModeBtn.textContent = `✂️ Delete: ${Circuit.deleteMode ? 'ON' : 'OFF'}`;
      deleteModeBtn.className = 'btn ' + (Circuit.deleteMode ? 'btn-primary' : 'btn-secondary');
      canvas.style.cursor = Circuit.deleteMode ? 'not-allowed' : 'crosshair';
      Circuit.draw();
    });

    document.getElementById('clear-circuit')?.addEventListener('click', () => {
      Circuit.clear();
      deleteModeBtn.textContent = '✂️ Delete: OFF';
      deleteModeBtn.className = 'btn btn-secondary';
      canvas.style.cursor = 'crosshair';
    });

    // ── Save / Load ───────────────────────────────────────────────────────
    document.getElementById('save-circuit-btn')?.addEventListener('click', () => {
      showSaveDialog();
    });

    document.getElementById('load-circuit-btn')?.addEventListener('click', () => {
      const panel = document.getElementById('saved-circuits-panel');
      if (panel.style.display !== 'none') { panel.style.display = 'none'; return; }
      renderSavedCircuits(panel);
      panel.style.display = 'block';
    });

    function showSaveDialog() {
      // Custom save dialog using the popup
      const popup = document.getElementById('gate-info-popup');
      document.getElementById('popup-title').textContent = '💾 Save Circuit';
      document.getElementById('popup-title').style.color = 'var(--accent-primary)';
      document.getElementById('popup-desc').innerHTML =
        '<input type="text" id="circuit-save-name" placeholder="Circuit name..." ' +
        'style="width:100%;padding:0.75rem;border:2px solid var(--border-color);border-radius:var(--radius-md);background:var(--bg-secondary);color:var(--text-primary);font-size:1rem;box-sizing:border-box;">';
      document.getElementById('popup-truth').style.display = 'none';
      document.getElementById('popup-canvas').style.display = 'none';
      document.getElementById('popup-add').textContent = '💾 Save';
      document.getElementById('popup-add').onclick = () => {
        const name = document.getElementById('circuit-save-name')?.value?.trim();
        if (!name) { VFX.toast('Enter a name!', 'info'); return; }
        const saves = Storage.get('circuit_saves', {});
        saves[name] = { data: Circuit.export(), savedAt: Date.now() };
        Storage.set('circuit_saves', saves);
        VFX.toast('Circuit "' + name + '" saved!', 'success');
        popup.style.display = 'none';
        document.getElementById('popup-canvas').style.display = 'block';
        document.getElementById('popup-add').textContent = '+ Add to Circuit';
        document.getElementById('popup-add').onclick = () => {
          if (currentPopupType) {
            Circuit.addGate(currentPopupType, 80 + Math.random() * 600, 60 + Math.random() * 400);
            popup.style.display = 'none';
          }
        };
      };
      popup.style.display = 'flex';
      setTimeout(() => document.getElementById('circuit-save-name')?.focus(), 100);
    }

    function renderSavedCircuits(panel) {
      const saves = Storage.get('circuit_saves', {});
      const keys = Object.keys(saves);
      if (!keys.length) {
        panel.innerHTML = '<p style="color:var(--text-tertiary);font-size:0.875rem;">No saved circuits yet. Build something and click 💾 Save!</p>';
        return;
      }
      panel.innerHTML = '<div style="font-weight:600;margin-bottom:0.5rem;font-size:0.875rem;">Saved Circuits:</div>';
      keys.sort((a,b) => saves[b].savedAt - saves[a].savedAt).forEach(name => {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;gap:0.5rem;padding:0.4rem 0;border-bottom:1px solid var(--border-color);';
        row.innerHTML =
          '<span style="flex:1;font-size:0.875rem;font-family:monospace;">' + name + '</span>' +
          '<button class="btn btn-primary" style="font-size:0.75rem;padding:0.2rem 0.6rem;">Load</button>' +
          '<button class="btn btn-secondary" style="font-size:0.75rem;padding:0.2rem 0.6rem;color:#ef4444;">Delete</button>';
        row.querySelectorAll('button')[0].addEventListener('click', () => {
          Circuit.import(saves[name].data);
          panel.style.display = 'none';
          VFX.toast('Loaded "' + name + '"', 'success');
        });
        row.querySelectorAll('button')[1].addEventListener('click', () => {
          if (confirm('Delete "' + name + '"?')) {
            delete saves[name];
            Storage.set('circuit_saves', saves);
            renderSavedCircuits(panel);
          }
        });
        panel.appendChild(row);
      });
    }
  }

  getStarterCode(language) {
    const starters = {
      javascript: '// Welcome to JavaScript!\n// Try some code:\nconsole.log("Hello, JavaScript!");\n\n// Variables\nlet name = "Coder";\nlet age = 25;\nconsole.log(`Hello ${name}, you are ${age} years old`);\n\n// Functions\nfunction greet(person) {\n  return `Hello, ${person}!`;\n}\n\nconsole.log(greet("World"));',
      
      python: '# Welcome to Python!\n# Try some code:\nprint("Hello, Python!")\n\n# Variables\nname = "Coder"\nage = 25\nprint(f"Hello {name}, you are {age} years old")\n\n# Functions\ndef greet(person):\n    return f"Hello, {person}!"\n\nprint(greet("World"))',
      
      lua: '-- Welcome to Lua!\n-- Try some code:\nprint("Hello, Lua!")\n\n-- Variables\nname = "Coder"\nage = 25\nprint("Hello " .. name .. ", you are " .. age .. " years old")\n\n-- Functions\nfunction greet(person)\n    return "Hello, " .. person .. "!"\nend\n\nprint(greet("World"))',
      
      html: '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>My Web Page</title>\n    <style>\n        body { font-family: Arial, sans-serif; margin: 2rem; }\n        .highlight { color: #667eea; font-weight: bold; }\n    </style>\n</head>\n<body>\n    <h1>Welcome to HTML!</h1>\n    <p>This is a <span class="highlight">sample</span> web page.</p>\n    <ul>\n        <li>HTML structures content</li>\n        <li>CSS styles content</li>\n        <li>JavaScript adds interactivity</li>\n    </ul>\n    <button onclick="alert(\'Hello from JavaScript!\')">Click me!</button>\n</body>\n</html>',
      
      css: '/* Welcome to CSS! */\n/* This CSS styles a sample HTML page */\n\nbody {\n    font-family: \'Arial\', sans-serif;\n    background: linear-gradient(135deg, #667eea, #764ba2);\n    color: white;\n    margin: 0;\n    padding: 2rem;\n    min-height: 100vh;\n}\n\n.container {\n    max-width: 800px;\n    margin: 0 auto;\n    background: rgba(255, 255, 255, 0.1);\n    padding: 2rem;\n    border-radius: 1rem;\n    backdrop-filter: blur(10px);\n}\n\nh1 {\n    text-align: center;\n    font-size: 2.5rem;\n    margin-bottom: 1rem;\n    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);\n}\n\n.card {\n    background: rgba(255, 255, 255, 0.2);\n    padding: 1.5rem;\n    border-radius: 0.5rem;\n    margin: 1rem 0;\n    transition: transform 0.3s ease;\n}\n\n.card:hover {\n    transform: translateY(-5px);\n}',
      
      sql: '-- Welcome to SQL!\n-- This creates a sample database and queries it\n\n-- Create a table\nCREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    age INTEGER,\n    grade TEXT\n);\n\n-- Insert some data\nINSERT INTO students (name, age, grade) VALUES \n(\'Alice\', 20, \'A\'),\n(\'Bob\', 19, \'B\'),\n(\'Charlie\', 21, \'A\'),\n(\'Diana\', 20, \'B+\');\n\n-- Query the data\nSELECT * FROM students;\n\n-- Filter by grade\nSELECT name, age FROM students WHERE grade = \'A\';\n\n-- Count students\nSELECT COUNT(*) as total_students FROM students;'
    };
    return starters[language] || '// Start coding here...';
  }
}
