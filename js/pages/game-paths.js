// game-paths.js
class GamePathsPage {
  constructor() { this.step=0; this.gameChoice=null; this.langChoice=null; }
  static get GUIDES() { return GamePathsPage._guides || {}; }
  static set GUIDES(v) { GamePathsPage._guides = v; }
  render(container, params) {
    if (params && params.game) {
      this.gameChoice=params.game; this.langChoice=params.lang||'javascript';
      this.step=parseInt(params.step||0); this.renderGuide(container);
    } else { this.renderPicker(container); }
  }
  renderPicker(container) {
    const games = [
      {id:'snake',     icon:'🐍',name:'Snake Game',     desc:'Classic snake — eat food, grow longer, avoid walls',langs:['javascript','python','lua']},
      {id:'pong',      icon:'🏓',name:'Pong',           desc:'Two paddles, one ball — the original arcade game',  langs:['javascript','python','lua']},
      {id:'quiz',      icon:'❓',name:'Quiz Game',       desc:'Build a trivia quiz with score tracking',           langs:['javascript','python','lua']},
      {id:'clicker',   icon:'👆',name:'Clicker Game',   desc:'Cookie-clicker style idle game',                    langs:['javascript','python','lua']},
      {id:'rpg',       icon:'⚔️',name:'Text RPG',        desc:'Text adventure with inventory and combat',          langs:['python','lua','javascript']},
      {id:'number',    icon:'🔢',name:'Number Guesser',  desc:'Guess the secret number with hints',                langs:['javascript','python','lua']},
      {id:'tictactoe', icon:'⭕',name:'Tic-Tac-Toe',    desc:'Classic X and O game for two players',              langs:['javascript','python','lua']},
      {id:'memory',    icon:'🃏',name:'Memory Cards',   desc:'Flip cards and find matching pairs',                langs:['javascript','python','lua']},
      {id:'platformer',icon:'🏃',name:'Platformer',     desc:'Side-scrolling jump game on HTML5 Canvas',          langs:['javascript']},
      {id:'love2d',    icon:'💜',name:'LÖVE 2D Game',   desc:'Make a real Lua game with the LÖVE framework',      langs:['lua']},
    ];
    container.innerHTML = '<div style="max-width:900px;margin:0 auto;padding:1.5rem">' +
      '<header style="margin-bottom:1.5rem;display:flex;align-items:center;gap:1rem">' +
      '<button class="btn btn-secondary" id="gp-back">← Back</button>' +
      '<div><h1 style="font-size:1.75rem;margin-bottom:0.25rem">🎮 Make a Game</h1>' +
      '<p style="color:var(--text-secondary);font-size:0.9rem">Pick a game and language — we guide you step by step to build and play it!</p></div></header>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1rem" id="game-grid"></div></div>';
    document.getElementById('gp-back')?.addEventListener('click', () => App.navigate('home'));
    const grid = document.getElementById('game-grid');
    games.forEach(g => {
      const card = document.createElement('div');
      card.className = 'glass-panel';
      card.style.cssText = 'padding:1.25rem;cursor:pointer;transition:transform 0.15s,box-shadow 0.15s;';
      const langBadges = g.langs.map(l => '<span style="padding:0.15rem 0.5rem;background:var(--accent-primary)22;color:var(--accent-primary);border-radius:999px;font-size:0.7rem;font-weight:700">' + l.toUpperCase() + '</span>').join('');
      card.innerHTML = '<div style="font-size:2.5rem;margin-bottom:0.5rem">' + g.icon + '</div><div style="font-weight:700;margin-bottom:0.25rem">' + g.name + '</div><div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:0.75rem">' + g.desc + '</div><div style="display:flex;gap:0.4rem;flex-wrap:wrap">' + langBadges + '</div>';
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(600px) rotateY(' + (x*14) + 'deg) rotateX(' + (-y*14) + 'deg) scale(1.04)';
        card.style.boxShadow = (-x*12) + 'px ' + (y*12) + 'px 24px rgba(0,0,0,0.25)';
      });
      card.addEventListener('mouseleave', () => { card.style.transform=''; card.style.boxShadow=''; });
      card.addEventListener('click', () => this.renderLangPicker(container, g));
      grid.appendChild(card);
    });
  }
  renderLangPicker(container, game) {
    const langInfo = {
      javascript:{icon:'⚡',desc:'Runs in the browser instantly'},
      python:{icon:'🐍',desc:'Great for logic and text games'},
      lua:{icon:'🌙',desc:'Used in Roblox and LOVE 2D'},
    };
    container.innerHTML = '<div style="max-width:700px;margin:0 auto;padding:1.5rem">' +
      '<button class="btn btn-secondary" id="gp-back2" style="margin-bottom:1rem">← Back</button>' +
      '<div style="text-align:center;margin-bottom:2rem"><div style="font-size:4rem">' + game.icon + '</div>' +
      '<h2 style="font-size:1.5rem;margin-bottom:0.5rem">' + game.name + '</h2>' +
      '<p style="color:var(--text-secondary)">' + game.desc + '</p></div>' +
      '<h3 style="margin-bottom:1rem;text-align:center">Choose your language:</h3>' +
      '<div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap" id="lang-grid"></div></div>';
    document.getElementById('gp-back2')?.addEventListener('click', () => this.renderPicker(container));
    game.langs.forEach(lang => {
      const info = langInfo[lang] || {icon:'💻',desc:''};
      const btn = document.createElement('div');
      btn.className = 'glass-panel';
      btn.style.cssText = 'padding:1.5rem;cursor:pointer;text-align:center;min-width:160px;transition:transform 0.15s;';
      btn.innerHTML = '<div style="font-size:2.5rem;margin-bottom:0.5rem">' + info.icon + '</div><div style="font-weight:700;margin-bottom:0.25rem">' + lang.toUpperCase() + '</div><div style="font-size:0.8rem;color:var(--text-secondary)">' + info.desc + '</div>';
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        btn.style.transform = 'perspective(600px) rotateY(' + (x*14) + 'deg) rotateX(' + (-y*14) + 'deg) scale(1.04)';
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform=''; });
      btn.addEventListener('click', () => App.navigate('game-paths', {game:game.id, lang, step:0}));
      document.getElementById('lang-grid')?.appendChild(btn);
    });
  }
  renderGuide(container) {
    const guides = GamePathsPage.GUIDES;
    const key = this.gameChoice + '_' + this.langChoice;
    const guide = guides[key];
    if (!guide) {
      container.innerHTML = '<div class="glass-panel" style="padding:2rem;text-align:center;margin:2rem"><div style="font-size:3rem;margin-bottom:1rem">🚧</div><h2>Guide coming soon!</h2><p style="color:var(--text-secondary);margin:1rem 0">This guide is being built.</p><button class="btn btn-primary" id="gp-back3">← Pick Another Game</button></div>';
      document.getElementById('gp-back3')?.addEventListener('click', () => this.renderPicker(container));
      return;
    }
    const step = Math.min(this.step, guide.steps.length - 1);
    const totalSteps = guide.steps.length;
    const s = guide.steps[step];
    const pct = totalSteps > 1 ? Math.round((step / (totalSteps-1)) * 100) : 100;
    const isLast = step === totalSteps - 1;
    container.innerHTML = '<div style="max-width:900px;margin:0 auto;padding:1.5rem">' +
      '<div style="display:flex;align-items:center;gap:1rem;margin-bottom:1rem;flex-wrap:wrap">' +
      '<button class="btn btn-secondary" id="gp-quit">✕ Quit</button>' +
      '<div style="flex:1"><div style="font-size:0.8rem;color:var(--text-tertiary);margin-bottom:0.25rem">' + guide.icon + ' ' + guide.name + ' · ' + this.langChoice.toUpperCase() + ' · Step ' + (step+1) + ' of ' + totalSteps + '</div>' +
      '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%;transition:width 0.4s"></div></div></div>' +
      '<div style="font-weight:700;color:var(--accent-primary)">' + pct + '%</div></div>' +
      '<div class="glass-panel" style="padding:1.5rem;margin-bottom:1rem">' +
      '<h2 style="font-size:1.25rem;margin-bottom:0.75rem">' + s.title + '</h2>' +
      '<div style="color:var(--text-secondary);line-height:1.7;margin-bottom:1rem">' + s.explanation + '</div>' +
      (s.tip ? '<div style="background:var(--accent-primary)11;border-left:3px solid var(--accent-primary);padding:0.75rem 1rem;border-radius:0 var(--radius-md) var(--radius-md) 0;font-size:0.875rem;margin-bottom:1rem">💡 ' + s.tip + '</div>' : '') +
      '</div>' +
      '<div class="glass-panel" style="padding:1.5rem;margin-bottom:1rem" id="step-code-area"></div>' +
      '<div style="display:flex;gap:0.75rem;justify-content:space-between">' +
      '<button class="btn btn-secondary" id="gp-prev"' + (step===0?' disabled':'') + '>← Previous</button>' +
      '<button class="btn btn-primary" id="gp-next">' + (isLast ? '🎉 Finish & Play!' : 'Next Step →') + '</button>' +
      '</div></div>';
    document.getElementById('gp-quit')?.addEventListener('click', () => this.renderPicker(container));
    document.getElementById('gp-prev')?.addEventListener('click', () => { this.step--; this.renderGuide(container); });
    document.getElementById('gp-next')?.addEventListener('click', () => {
      if (isLast) this.showCompletion(container, guide);
      else { this.step++; this.renderGuide(container); }
    });
    const codeArea = document.getElementById('step-code-area');
    if (codeArea && s.code !== undefined) {
      const savedKey = 'gamepath_' + this.gameChoice + '_' + this.langChoice + '_step' + step;
      const saved = Storage.getCodeSave(savedKey) || s.code;
      const outDiv = document.createElement('div');
      outDiv.style.marginTop = '0.75rem';
      Editor.create(codeArea, {
        language: this.langChoice, value: saved,
        onChange: (c) => Storage.setCodeSave(savedKey, c),
        onRun: async (c) => { const res = await Runner.run(c, this.langChoice); outDiv.innerHTML = Exercises.buildOutputHTML(res); }
      });
      codeArea.appendChild(outDiv);
    } else if (codeArea) {
      codeArea.innerHTML = '<p style="color:var(--text-tertiary);font-size:0.875rem">Read the explanation above, then click Next Step when ready.</p>';
    }
  }
  showCompletion(container, guide) {
    Storage.addXP(500); Storage.addBadge('game_builder'); App.updateUI();
    container.innerHTML = '<div style="max-width:600px;margin:0 auto;padding:1.5rem;text-align:center">' +
      '<div class="glass-panel" style="padding:2.5rem">' +
      '<div style="font-size:5rem;margin-bottom:1rem">🎉</div>' +
      '<h2 style="font-size:2rem;margin-bottom:0.5rem">You built a game!</h2>' +
      '<p style="color:var(--text-secondary);margin-bottom:1.5rem">' + guide.name + ' complete!</p>' +
      '<div style="font-size:1.5rem;font-weight:700;color:var(--accent-primary);margin-bottom:0.5rem">+500 XP</div>' +
      '<div style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:2rem">🏅 Game Builder badge unlocked!</div>' +
      '<div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">' +
      '<button class="btn btn-primary" id="build-another">🔄 Build Another</button>' +
      '<button class="btn btn-secondary" id="go-home">�� Home</button>' +
      '</div></div></div>';
    document.getElementById('build-another')?.addEventListener('click', () => this.renderPicker(container));
    document.getElementById('go-home')?.addEventListener('click', () => App.navigate('home'));
    setTimeout(() => VFX.confetti(window.innerWidth/2, window.innerHeight/2, 80), 300);
  }
}