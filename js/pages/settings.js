// settings.js — Settings page with Labs section

class SettingsPage {
  render(container, params) {
    const settings = Storage.getSettings();
    const tw = Storage.getSetting('typewriter', false);
    const twSpeed = Storage.getSetting('twSpeed', 30);
    const animTheme = Storage.getSetting('animTheme', 'none');

    container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.style.cssText = 'max-width:700px;margin:0 auto;padding:1.5rem;';

    wrap.innerHTML =
      '<header style="margin-bottom:1.5rem;display:flex;align-items:center;gap:1rem;">' +
      '<button class="btn btn-secondary" id="back-to-home-btn">← Back</button>' +
      '<div><h1 style="font-size:1.75rem;margin-bottom:0.25rem;">⚙️ Settings</h1>' +
      '<p style="color:var(--text-secondary);font-size:0.9rem;">Customize your experience</p></div>' +
      '</header>' +

      // Appearance
      '<div class="glass-panel" style="padding:1.5rem;margin-bottom:1rem;">' +
      '<h2 style="font-size:1.1rem;margin-bottom:1rem;">🎨 Appearance</h2>' +
      '<div style="margin-bottom:1.25rem;">' +
      '<label style="display:block;margin-bottom:0.5rem;font-weight:600;font-size:0.9rem;">Theme</label>' +
      '<div style="display:flex;gap:0.5rem;">' +
      '<button class="btn theme-btn ' + (settings.theme === 'dark' ? 'btn-primary' : 'btn-secondary') + '" data-theme="dark">🌙 Dark</button>' +
      '<button class="btn theme-btn ' + (settings.theme === 'light' ? 'btn-primary' : 'btn-secondary') + '" data-theme="light">☀️ Light</button>' +
      '</div></div>' +
      '<div style="margin-bottom:1.25rem;">' +
      '<label style="display:block;margin-bottom:0.5rem;font-weight:600;font-size:0.9rem;">Accent Color</label>' +
      '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
      ['indigo','emerald','rose','amber'].map(a =>
        '<button class="btn accent-btn ' + (settings.accent === a ? 'btn-primary' : 'btn-secondary') + '" data-accent="' + a + '" style="text-transform:capitalize;">' + a + '</button>'
      ).join('') +
      '</div></div>' +
      '<div>' +
      '<label style="display:block;margin-bottom:0.5rem;font-weight:600;font-size:0.9rem;">Editor Font Size: <span id="font-size-value">' + (settings.fontSize || 14) + 'px</span></label>' +
      '<input type="range" id="font-size-slider" min="12" max="24" value="' + (settings.fontSize || 14) + '" style="width:100%;accent-color:var(--accent-primary);">' +
      '</div></div>' +

      // Labs section
      '<div class="glass-panel" style="padding:1.5rem;margin-bottom:1rem;">' +
      '<h2 style="font-size:1.1rem;margin-bottom:0.5rem;">🧪 Labs</h2>' +
      '<p style="color:var(--text-secondary);font-size:0.8rem;margin-bottom:1rem;">Experimental features</p>' +

      // Typewriter toggle
      '<div style="margin-bottom:1.25rem;">' +
      '<label style="display:flex;align-items:center;gap:0.75rem;cursor:pointer;margin-bottom:0.75rem;">' +
      '<div style="position:relative;width:44px;height:24px;flex-shrink:0;">' +
      '<input type="checkbox" id="tw-toggle" ' + (tw ? 'checked' : '') + ' style="opacity:0;width:0;height:0;position:absolute;">' +
      '<div id="tw-track" style="position:absolute;inset:0;border-radius:999px;background:' + (tw ? 'var(--accent-primary)' : 'var(--bg-tertiary)') + ';transition:background 0.2s;cursor:pointer;">' +
      '<div id="tw-knob" style="position:absolute;top:2px;left:' + (tw ? '22px' : '2px') + ';width:20px;height:20px;border-radius:50%;background:white;transition:left 0.2s;box-shadow:0 1px 3px rgba(0,0,0,0.3);"></div>' +
      '</div></div>' +
      '<div><div style="font-weight:600;font-size:0.9rem;">⌨️ Typewriter Effect</div>' +
      '<div style="font-size:0.8rem;color:var(--text-secondary);">Makes lesson text appear one character at a time</div>' +
      '</div></label>' +

      // Speed slider (only visible when enabled)
      '<div id="tw-speed-section" style="' + (tw ? '' : 'opacity:0.4;pointer-events:none;') + '">' +
      '<label style="display:block;margin-bottom:0.4rem;font-size:0.875rem;">Speed: <span id="tw-speed-val">' + twSpeed + 'ms per character</span></label>' +
      '<input type="range" id="tw-speed" min="5" max="120" value="' + twSpeed + '" style="width:100%;accent-color:var(--accent-primary);">' +
      '<div style="display:flex;justify-content:space-between;font-size:0.7rem;color:var(--text-tertiary);margin-top:0.2rem;">' +
      '<span>Fast (5ms)</span><span>Slow (120ms)</span></div>' +
      // Demo area
      '<div style="margin-top:0.75rem;">' +
      '<div style="display:flex;gap:0.5rem;align-items:center;margin-bottom:0.4rem;">' +
      '<button class="btn btn-secondary" id="tw-demo-btn" style="font-size:0.8rem;padding:0.3rem 0.75rem;">▶ Preview</button>' +
      '<button class="btn btn-secondary" id="tw-reset-btn" style="font-size:0.8rem;padding:0.3rem 0.75rem;">↺ Reset</button>' +
      '</div>' +
      '<div id="tw-demo" style="padding:0.75rem;background:var(--bg-secondary);border-radius:var(--radius-md);font-size:0.9rem;min-height:2.5rem;line-height:1.6;border:1px solid var(--border-color);"></div>' +
      '</div></div></div>' +

      // Animated themes
      '<div style="margin-bottom:0;">' +
      '<label style="display:block;margin-bottom:0.5rem;font-weight:600;font-size:0.9rem;">🌊 Animated Background</label>' +
      '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;" id="anim-theme-btns">' +
      [
        {id:'none',label:'None'},
        {id:'sea',label:'🌊 Ocean'},
        {id:'galaxy',label:'🌌 Galaxy'},
        {id:'forest',label:'🌲 Forest'},
        {id:'aurora',label:'🌈 Aurora'},
      ].map(t => {
        const owned = Storage.get('shop_owned', []);
        const isOwned = t.id === 'none' || owned.includes('anim_' + t.id);
        const isActive = animTheme === t.id;
        return '<button class="btn anim-theme-btn ' + (isActive ? 'btn-primary' : 'btn-secondary') + '" data-theme-id="' + t.id + '" ' +
          (isOwned ? '' : 'title="Buy in Shop first"') + ' style="font-size:0.8rem;padding:0.3rem 0.75rem;' + (!isOwned ? 'opacity:0.5;' : '') + '">' +
          t.label + (isOwned ? '' : ' 🔒') + '</button>';
      }).join('') +
      '</div></div></div>' +

      // Custom accent
      '<div class="glass-panel" style="padding:1.5rem;margin-bottom:1rem;">' +
      '<h2 style="font-size:1.1rem;margin-bottom:0.5rem;">🎨 Custom Accent Color</h2>' +
      '<p style="color:var(--text-secondary);font-size:0.8rem;margin-bottom:1rem;">Mix up to 3 colors for a custom gradient accent.</p>' +
      '<div style="display:flex;gap:0.75rem;align-items:center;flex-wrap:wrap;margin-bottom:0.75rem;">' +
      '<label style="font-size:0.875rem;">Color 1: <input type="color" id="c1" value="#667eea" style="margin-left:0.4rem;width:2.5rem;height:2rem;border:none;cursor:pointer;border-radius:4px;"></label>' +
      '<label style="font-size:0.875rem;">Color 2: <input type="color" id="c2" value="#764ba2" style="margin-left:0.4rem;width:2.5rem;height:2rem;border:none;cursor:pointer;border-radius:4px;"></label>' +
      '<label style="font-size:0.875rem;">Color 3: <input type="color" id="c3" value="#f093fb" style="margin-left:0.4rem;width:2.5rem;height:2rem;border:none;cursor:pointer;border-radius:4px;"></label>' +
      '<button class="btn btn-primary" id="apply-custom-accent" style="font-size:0.875rem;">Apply</button>' +
      '<button class="btn btn-secondary" id="reset-accent" style="font-size:0.875rem;">Reset</button>' +
      '</div>' +
      '<div id="accent-preview" style="height:36px;border-radius:var(--radius-md);background:linear-gradient(135deg,#667eea,#764ba2,#f093fb);transition:background 0.3s;"></div>' +
      '</div>' +

      // Data management
      '<div class="glass-panel" style="padding:1.5rem;margin-bottom:1rem;">' +
      '<h2 style="font-size:1.1rem;margin-bottom:1rem;">💾 Data</h2>' +
      '<div style="display:flex;gap:0.75rem;flex-wrap:wrap;">' +
      '<button class="btn btn-secondary" id="export-btn">📥 Export</button>' +
      '<button class="btn btn-secondary" id="import-btn">📤 Import</button>' +
      '<button class="btn btn-secondary" id="reset-btn" style="color:#ef4444;border-color:#ef444444;">🗑️ Reset All</button>' +
      '</div>' +
      '<input type="file" id="import-file" accept=".json" style="display:none;">' +
      '</div>' +

      // About
      '<div class="glass-panel" style="padding:1.5rem;">' +
      '<h2 style="font-size:1.1rem;margin-bottom:0.5rem;">ℹ️ About</h2>' +
      '<p style="color:var(--text-secondary);font-size:0.875rem;">CodeLearn — Free Interactive Coding Education</p>' +
      '<p style="color:var(--text-tertiary);font-size:0.8rem;margin-top:0.25rem;">All progress saved locally. No account needed.</p>' +
      '</div>';

    container.appendChild(wrap);
    this.setupEventListeners(tw, twSpeed);
  }

  setupEventListeners(tw, twSpeed) {
    document.getElementById('back-to-home-btn')?.addEventListener('click', () => App.navigate('home'));

    // Theme
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        Storage.setSetting('theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
        document.querySelectorAll('.theme-btn').forEach(b => b.className = 'btn theme-btn ' + (b.dataset.theme === theme ? 'btn-primary' : 'btn-secondary'));
        const toggle = document.getElementById('theme-toggle');
        if (toggle) toggle.textContent = theme === 'dark' ? '🌙' : '☀️';
      });
    });

    // Accent
    document.querySelectorAll('.accent-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const accent = btn.dataset.accent;
        Storage.setSetting('accent', accent);
        document.documentElement.setAttribute('data-accent', accent);
        document.querySelectorAll('.accent-btn').forEach(b => b.className = 'btn accent-btn ' + (b.dataset.accent === accent ? 'btn-primary' : 'btn-secondary'));
      });
    });

    // Font size
    const slider = document.getElementById('font-size-slider');
    const sizeLabel = document.getElementById('font-size-value');
    slider?.addEventListener('input', () => { sizeLabel.textContent = slider.value + 'px'; Storage.setSetting('fontSize', parseInt(slider.value)); });

    // Typewriter toggle — custom toggle UI
    const twToggle = document.getElementById('tw-toggle');
    const twTrack = document.getElementById('tw-track');
    const twKnob = document.getElementById('tw-knob');
    const twSpeedSection = document.getElementById('tw-speed-section');

    const updateToggleUI = (checked) => {
      twTrack.style.background = checked ? 'var(--accent-primary)' : 'var(--bg-tertiary)';
      twKnob.style.left = checked ? '22px' : '2px';
      twSpeedSection.style.opacity = checked ? '1' : '0.4';
      twSpeedSection.style.pointerEvents = checked ? 'auto' : 'none';
    };

    twTrack?.addEventListener('click', () => {
      twToggle.checked = !twToggle.checked;
      Storage.setSetting('typewriter', twToggle.checked);
      updateToggleUI(twToggle.checked);
    });

    // Speed slider
    const twSpeedEl = document.getElementById('tw-speed');
    const twSpeedVal = document.getElementById('tw-speed-val');
    twSpeedEl?.addEventListener('input', () => {
      twSpeedVal.textContent = twSpeedEl.value + 'ms per character';
      Storage.setSetting('twSpeed', parseInt(twSpeedEl.value));
    });

    // Typewriter demo — fixed: clears properly, no stacking
    let twTimer = null;
    const demoText = 'Hello! This is the typewriter effect. Each character appears one by one — just like a real typewriter!';

    document.getElementById('tw-demo-btn')?.addEventListener('click', () => {
      const demo = document.getElementById('tw-demo');
      const speed = parseInt(twSpeedEl?.value || 30);
      // Clear any running timer
      if (twTimer) clearInterval(twTimer);
      demo.textContent = '';
      let i = 0;
      twTimer = setInterval(() => {
        if (i < demoText.length) {
          demo.textContent += demoText[i++];
        } else {
          clearInterval(twTimer);
          twTimer = null;
        }
      }, speed);
    });

    document.getElementById('tw-reset-btn')?.addEventListener('click', () => {
      if (twTimer) { clearInterval(twTimer); twTimer = null; }
      const demo = document.getElementById('tw-demo');
      if (demo) demo.textContent = '';
    });

    // Animated themes
    document.querySelectorAll('.anim-theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.themeId;
        const owned = Storage.get('shop_owned', []);
        const isOwned = id === 'none' || owned.includes('anim_' + id);
        if (!isOwned) {
          VFX.toast('Buy this theme in the Shop first!', 'info');
          return;
        }
        Storage.setSetting('animTheme', id);
        if (typeof LabsPage !== 'undefined') LabsPage.applyAnimTheme(id);
        document.querySelectorAll('.anim-theme-btn').forEach(b => b.className = 'btn anim-theme-btn ' + (b.dataset.themeId === id ? 'btn-primary' : 'btn-secondary'));
      });
    });

    // Custom accent
    const updatePreview = () => {
      const c1 = document.getElementById('c1')?.value || '#667eea';
      const c2 = document.getElementById('c2')?.value || '#764ba2';
      const c3 = document.getElementById('c3')?.value || '#f093fb';
      const preview = document.getElementById('accent-preview');
      if (preview) preview.style.background = 'linear-gradient(135deg,' + c1 + ',' + c2 + ',' + c3 + ')';
    };
    ['c1','c2','c3'].forEach(id => document.getElementById(id)?.addEventListener('input', updatePreview));

    document.getElementById('apply-custom-accent')?.addEventListener('click', () => {
      const c1 = document.getElementById('c1')?.value || '#667eea';
      const c2 = document.getElementById('c2')?.value || '#764ba2';
      const c3 = document.getElementById('c3')?.value || '#f093fb';
      if (typeof LabsPage !== 'undefined') LabsPage.applyCustomAccent(c1, c2, c3);
      Storage.setSetting('customAccent', [c1, c2, c3]);
      VFX.toast('Custom accent applied!', 'success');
    });

    document.getElementById('reset-accent')?.addEventListener('click', () => {
      const existing = document.getElementById('custom-accent-style');
      if (existing) existing.remove();
      Storage.setSetting('customAccent', null);
      VFX.toast('Accent reset', 'info');
    });

    // Export
    document.getElementById('export-btn')?.addEventListener('click', () => {
      const data = Storage.exportData();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'codelearn-data.json'; a.click();
      URL.revokeObjectURL(url);
      VFX.toast('Data exported!', 'success');
    });

    document.getElementById('import-btn')?.addEventListener('click', () => document.getElementById('import-file')?.click());
    document.getElementById('import-file')?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (Storage.importData(ev.target.result)) { VFX.toast('Data imported!', 'success'); App.updateUI(); }
        else VFX.toast('Import failed', 'error');
      };
      reader.readAsText(file);
    });

    document.getElementById('reset-btn')?.addEventListener('click', () => {
      if (confirm('Reset ALL data? This cannot be undone.')) {
        Storage.clearAll(); VFX.toast('All data reset.', 'info'); App.updateUI(); App.navigate('home');
      }
    });
  }
}