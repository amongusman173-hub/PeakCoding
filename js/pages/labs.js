// labs.js - Labs: experimental features
class LabsPage {
  render(container, params) {
    const tw = Storage.getSetting('typewriter', false);
    const twSpeed = Storage.getSetting('twSpeed', 30);
    const theme = Storage.getSetting('animTheme', 'none');

    container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.style.cssText = 'max-width:700px;margin:0 auto;padding:1.5rem;';

    // Header
    wrap.innerHTML = `
      <header style="margin-bottom:1.5rem;display:flex;align-items:center;gap:1rem;">
        <button class="btn btn-secondary" id="labs-back">← Back</button>
        <div>
          <h1 style="font-size:1.75rem;margin-bottom:0.25rem;">🧪 Labs</h1>
          <p style="color:var(--text-secondary);font-size:0.9rem;">Experimental features — try them out and give feedback!</p>
        </div>
      </header>

      <div class="glass-panel" style="padding:1.5rem;margin-bottom:1rem;">
        <h2 style="font-size:1.1rem;margin-bottom:0.5rem;">⌨️ Typewriter Effect</h2>
        <p style="color:var(--text-secondary);font-size:0.875rem;margin-bottom:1rem;">Makes lesson explanation text appear one character at a time.</p>
        <label style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1rem;cursor:pointer;">
          <input type="checkbox" id="tw-toggle" ${tw ? 'checked' : ''} style="width:1.2rem;height:1.2rem;accent-color:var(--accent-primary);">
          <span style="font-weight:600;">Enable Typewriter Effect</span>
        </label>
        <label style="display:block;margin-bottom:0.5rem;font-size:0.875rem;">
          Speed: <span id="tw-speed-val">${twSpeed}ms per character</span>
        </label>
        <input type="range" id="tw-speed" min="5" max="120" value="${twSpeed}" style="width:100%;accent-color:var(--accent-primary);">
        <div id="tw-demo" style="margin-top:1rem;padding:1rem;background:var(--bg-secondary);border-radius:var(--radius-md);font-size:1rem;min-height:3rem;line-height:1.6;"></div>
        <button class="btn btn-secondary" id="tw-demo-btn" style="margin-top:0.5rem;font-size:0.875rem;">▶ Preview Effect</button>
      </div>

      <div class="glass-panel" style="padding:1.5rem;margin-bottom:1rem;">
        <h2 style="font-size:1.1rem;margin-bottom:0.5rem;">🌊 Animated Background Themes</h2>
        <p style="color:var(--text-secondary);font-size:0.875rem;margin-bottom:1rem;">Animated backgrounds. Some require purchasing in the Shop first.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:0.75rem;" id="anim-theme-grid"></div>
      </div>

      <div class="glass-panel" style="padding:1.5rem;">
        <h2 style="font-size:1.1rem;margin-bottom:0.5rem;">🎨 Custom Accent Color</h2>
        <p style="color:var(--text-secondary);font-size:0.875rem;margin-bottom:1rem;">Mix up to 3 colors for a custom gradient accent.</p>
        <div style="display:flex;gap:0.75rem;align-items:center;flex-wrap:wrap;margin-bottom:1rem;">
          <label style="font-size:0.875rem;">Color 1: <input type="color" id="c1" value="#667eea" style="margin-left:0.4rem;width:2.5rem;height:2rem;border:none;cursor:pointer;border-radius:4px;"></label>
          <label style="font-size:0.875rem;">Color 2: <input type="color" id="c2" value="#764ba2" style="margin-left:0.4rem;width:2.5rem;height:2rem;border:none;cursor:pointer;border-radius:4px;"></label>
          <label style="font-size:0.875rem;">Color 3: <input type="color" id="c3" value="#f093fb" style="margin-left:0.4rem;width:2.5rem;height:2rem;border:none;cursor:pointer;border-radius:4px;"></label>
          <button class="btn btn-primary" id="apply-custom-accent" style="font-size:0.875rem;">Apply</button>
          <button class="btn btn-secondary" id="reset-accent" style="font-size:0.875rem;">Reset</button>
        </div>
        <div id="accent-preview" style="height:40px;border-radius:var(--radius-md);background:linear-gradient(135deg,#667eea,#764ba2,#f093fb);"></div>
      </div>
    `;

    container.appendChild(wrap);

    document.getElementById('labs-back')?.addEventListener('click', () => App.navigate('home'));

    // Typewriter toggle
    const twToggle = document.getElementById('tw-toggle');
    twToggle?.addEventListener('change', () => Storage.setSetting('typewriter', twToggle.checked));

    // Speed slider
    const twSpeedEl = document.getElementById('tw-speed');
    const twSpeedVal = document.getElementById('tw-speed-val');
    twSpeedEl?.addEventListener('input', () => {
      twSpeedVal.textContent = twSpeedEl.value + 'ms per character';
      Storage.setSetting('twSpeed', parseInt(twSpeedEl.value));
    });

    // Demo button
    document.getElementById('tw-demo-btn')?.addEventListener('click', () => {
      const demo = document.getElementById('tw-demo');
      const text = 'Hello! This is the typewriter effect. Each character appears one by one — just like a real typewriter. Cool, right?';
      const speed = parseInt(twSpeedEl?.value || 30);
      demo.textContent = '';
      let i = 0;
      const t = setInterval(() => {
        demo.textContent += text[i++];
        if (i >= text.length) clearInterval(t);
      }, speed);
    });

    // Animated themes
    const themes = [
      { id: 'none',   name: 'None',    icon: '⬛', free: true },
      { id: 'sea',    name: 'Ocean',   icon: '🌊', free: false, cost: 300 },
      { id: 'galaxy', name: 'Galaxy',  icon: '🌌', free: false, cost: 400 },
      { id: 'forest', name: 'Forest',  icon: '🌲', free: false, cost: 300 },
      { id: 'aurora', name: 'Aurora',  icon: '🌈', free: false, cost: 500 },
    ];
    const owned = Storage.get('shop_owned', []);
    const themeGrid = document.getElementById('anim-theme-grid');
    themes.forEach(t => {
      const isOwned = t.free || owned.includes('anim_' + t.id);
      const isActive = theme === t.id;
      const card = document.createElement('div');
      card.style.cssText = 'padding:1rem;background:var(--bg-secondary);border-radius:var(--radius-md);text-align:center;cursor:pointer;border:2px solid ' + (isActive ? 'var(--accent-primary)' : 'transparent') + ';transition:border-color 0.15s;';
      card.innerHTML = '<div style="font-size:2rem;margin-bottom:0.4rem;">' + t.icon + '</div>' +
        '<div style="font-weight:600;font-size:0.8rem;">' + t.name + '</div>' +
        (isOwned
          ? '<div style="font-size:0.7rem;color:' + (isActive ? 'var(--accent-primary)' : 'var(--text-tertiary)') + ';margin-top:0.25rem;">' + (isActive ? '✓ Active' : 'Owned') + '</div>'
          : '<div style="font-size:0.7rem;color:#f59e0b;margin-top:0.25rem;">⭐ ' + t.cost + ' XP</div>');
      card.addEventListener('click', () => {
        if (!isOwned) { VFX.toast('Buy this in the Shop first! (' + t.cost + ' XP)', 'info'); return; }
        Storage.setSetting('animTheme', t.id);
        LabsPage.applyAnimTheme(t.id);
        App.navigate('labs');
      });
      themeGrid?.appendChild(card);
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
      LabsPage.applyCustomAccent(c1, c2, c3);
      Storage.setSetting('customAccent', [c1, c2, c3]);
      VFX.toast('Custom accent applied!', 'success');
    });

    document.getElementById('reset-accent')?.addEventListener('click', () => {
      const existing = document.getElementById('custom-accent-style');
      if (existing) existing.remove();
      Storage.setSetting('customAccent', null);
      VFX.toast('Accent reset to default', 'info');
    });
  }

  static applyAnimTheme(id) {
    const existing = document.getElementById('anim-theme-style');
    if (existing) existing.remove();
    if (id === 'none') return;
    const style = document.createElement('style');
    style.id = 'anim-theme-style';
    const themes = {
      sea: `body{background:linear-gradient(180deg,#0a1628,#0d2137,#0a3d5c)!important;animation:seaShift 8s ease-in-out infinite alternate;}@keyframes seaShift{0%{background:linear-gradient(180deg,#0a1628,#0d2137,#0a3d5c)!important}100%{background:linear-gradient(180deg,#0d2137,#0a3d5c,#0d4f7a)!important}}`,
      galaxy: `body{background:radial-gradient(ellipse at 20% 50%,#1a0533,#0a0015,#000510)!important;animation:galaxyPulse 10s ease-in-out infinite alternate;}@keyframes galaxyPulse{0%{background:radial-gradient(ellipse at 20% 50%,#1a0533,#0a0015,#000510)!important}100%{background:radial-gradient(ellipse at 80% 50%,#0a1533,#150025,#000510)!important}}`,
      forest: `body{background:linear-gradient(180deg,#0a1a0a,#0d2d0d,#1a3d1a)!important;animation:forestShift 8s ease-in-out infinite alternate;}@keyframes forestShift{0%{background:linear-gradient(180deg,#0a1a0a,#0d2d0d,#1a3d1a)!important}100%{background:linear-gradient(180deg,#0d2d0d,#1a3d1a,#0a2a0a)!important}}`,
      aurora: `body{background:linear-gradient(135deg,#0a1628,#0d2137,#0a3d5c)!important;animation:aurora 6s ease-in-out infinite alternate;}@keyframes aurora{0%{filter:hue-rotate(0deg)}50%{filter:hue-rotate(40deg)}100%{filter:hue-rotate(80deg)}}`,
    };
    style.textContent = themes[id] || '';
    document.head.appendChild(style);
  }

  static applyCustomAccent(c1, c2, c3) {
    const existing = document.getElementById('custom-accent-style');
    if (existing) existing.remove();
    const style = document.createElement('style');
    style.id = 'custom-accent-style';
    style.textContent = `:root{--accent-primary:${c1};--accent-secondary:${c2};--accent-light:${c3};}`;
    document.head.appendChild(style);
  }
}