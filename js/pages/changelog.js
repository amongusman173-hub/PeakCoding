// changelog.js — Changelog page

class ChangelogPage {
  render(container, params) {
    const entries = [
      {
        version: '1.6.0',
        date: 'April 28, 2026',
        tag: 'Bug Fix Mega Update',
        tagColor: '#10b981',
        changes: [
          '🔧 Fixed Lua 2^10 outputting 1024.0 instead of 1024 (integer float cleanup)',
          '🔧 Fixed Cmd+Enter running code while typing in other inputs',
          '🔧 Fixed challenges: example and answer were the same — now separate learn/solve sections',
          '🔧 Fixed challenge completion detection (was not saving progress)',
          '🔧 Fixed Shop XP deduction resetting levels (XP can\'t go below 0)',
          '🔧 Fixed Labs animated theme detection (owned check was wrong)',
          '🔧 Fixed CSS sandbox broken (iframe placement)',
          '🔧 Fixed circuit SWITCH/BUTTON/INPUT not working (eval context bug)',
          '🔧 Fixed circuit switches not movable — right-click drag now moves source gates',
          '✨ Added circuit canvas 2x resolution (no more 180p quality)',
          '✨ Added hint diagram for circuit-builder exercises (shows what to build)',
          '✨ Added logic gate daily challenges (10 new multiple-choice questions)',
          '✨ Added logic gates to challenges page',
          '✨ Improved error explanations with line numbers and more patterns',
          '✨ Hint button now single-use per exercise (no spam)',
          '✨ Skip button now requires confirmation',
          '✨ Challenges now have separate Learn (example) and Solve (your code) sections',
          '✨ Daily page supports logic gate multiple-choice challenges',
        ]
      },
      {
        version: '1.5.0',
        date: 'April 28, 2026',
        tag: 'Major Update',
        tagColor: '#6366f1',
        changes: [
          '✨ Added syntax highlighting to code editor (Lua, JS, Python, HTML, CSS)',
          '✨ Added autocomplete dropdown with Tab/Enter to accept',
          '✨ Added auto-pair brackets and quotes',
          '✨ Added smart auto-indent on Enter',
          '✨ Added "What does this mean?" error explanation button',
          '✨ Added 🛒 Shop — spend XP on themes, badges, and boosts',
          '✨ Added 📋 Changelog page',
          '✨ Added page transitions (fade in/out)',
          '✨ Added hearts hover tooltip showing regen timer',
          '✨ Added delete mode to logic gate circuit builder',
          '✨ Added ✂️ Delete Mode button to circuit builder',
          '🔧 Fixed Settings page causing tab to break on theme/accent change',
          '🔧 Fixed circuit switch not responding to clicks (canvas scaling bug)',
          '🔧 Fixed JS runner cross-origin iframe error',
          '🔧 Fixed multiple choice — wrong answers no longer skip the question',
          '🔧 Fixed lesson progress saving across refreshes',
          '🔧 Added resume banner on home page for mid-lesson saves',
        ]
      },
      {
        version: '1.4.0',
        date: 'April 28, 2026',
        tag: 'Content Update',
        tagColor: '#10b981',
        changes: [
          '✨ Reworked Paths page as guided game builder wizard',
          '✨ Added Sandbox save/load snippets feature',
          '✨ Added SWITCH and BUTTON components to logic gate builder',
          '✨ Wires now follow mouse cursor in circuit builder',
          '✨ Right-click cancels wire placement',
          '✨ Added light bulb output component with glow effect',
          '✨ Proper gate shapes (D-shape AND, curved OR, triangle NOT)',
          '✨ Added 12 Python challenges, 8 Lua challenges, 5 JS challenges',
          '🔧 Lua course reworked with game-focused variables (playerScore, etc.)',
          '🔧 All courses now use read-and-run + code-writing as primary types',
          '🔧 Fixed "Lesson Not Found" bug — all lessons now unlocked',
        ]
      },
      {
        version: '1.3.0',
        date: 'April 27, 2026',
        tag: 'Bug Fixes',
        tagColor: '#f59e0b',
        changes: [
          '✨ Added Storage.getSetting() method (was missing, caused init errors)',
          '✨ Added read-and-run exercise type for interactive lessons',
          '✨ Added circuit-builder exercise type with interactive canvas',
          '✨ Added truth-table exercise type with clickable 0/1 buttons',
          '🔧 Fixed favicon display',
          '🔧 Fixed back buttons in Settings and Stats pages',
          '�� Fixed lesson player appendChild null error',
          '🔧 Improved error handling and debugging output',
        ]
      },
      {
        version: '1.2.0',
        date: 'April 27, 2026',
        tag: 'Content Expansion',
        tagColor: '#8b5cf6',
        changes: [
          '✨ Expanded Lua course to 17 lessons across 5 modules',
          '✨ Expanded JavaScript course to 17 lessons across 6 modules',
          '✨ Expanded HTML course to 11 lessons across 2 modules',
          '✨ Expanded CSS course to 12 lessons across 3 modules',
          '✨ Expanded Logic Gates course to 13 lessons across 3 modules',
          '✨ Added 8 learning paths (was 3)',
          '✨ Added Scripting & Automation, CS Fundamentals, Full Stack, Game Scripting paths',
        ]
      },
      {
        version: '1.1.0',
        date: 'April 27, 2026',
        tag: 'Initial Features',
        tagColor: '#ec4899',
        changes: [
          '✨ Added Lua course (20+ lessons)',
          '✨ Added daily challenge language selector',
          '✨ Added Duolingo-style setup/onboarding page',
          '✨ Redesigned sandbox with better UI',
          '✨ Enhanced VFX system (confetti, ripple, sparkle)',
          '✨ Added custom favicon',
          '🔧 Fixed lesson navigation indexing',
        ]
      },
      {
        version: '1.0.0',
        date: 'April 26, 2026',
        tag: 'Launch',
        tagColor: '#14b8a6',
        changes: [
          '🚀 Initial release of CodeLearn',
          '✨ 5 courses: Python, JavaScript, HTML, CSS, Logic Gates',
          '✨ Gamification: hearts, XP, levels, badges, streaks',
          '✨ Code execution for JS, Python, Lua, HTML, CSS, SQL',
          '✨ Logic gate circuit simulator',
          '✨ Daily challenges',
          '✨ Learning paths',
          '✨ Sandbox with multiple language support',
          '✨ Dark/light themes with accent colors',
          '✨ PWA-ready with manifest',
        ]
      },
    ];

    container.innerHTML = `
      <div style="max-width:800px;margin:0 auto;padding:1.5rem;">
        <header style="margin-bottom:1.5rem;display:flex;align-items:center;gap:1rem;">
          <button class="btn btn-secondary" id="cl-back-btn">← Back</button>
          <div>
            <h1 style="font-size:1.75rem;margin-bottom:0.25rem;">📋 Changelog</h1>
            <p style="color:var(--text-secondary);font-size:0.9rem;">What's new in CodeLearn</p>
          </div>
        </header>
        <div id="changelog-list"></div>
      </div>
    `;

    document.getElementById('cl-back-btn')?.addEventListener('click', () => App.navigate('home'));

    const list = document.getElementById('changelog-list');
    entries.forEach((entry, i) => {
      const card = document.createElement('div');
      card.className = 'glass-panel';
      card.style.cssText = 'padding:1.5rem;margin-bottom:1rem;';
      card.innerHTML = `
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1rem;flex-wrap:wrap;">
          <span style="font-size:1.25rem;font-weight:800;font-family:monospace;">v${entry.version}</span>
          <span style="padding:0.2rem 0.6rem;border-radius:999px;font-size:0.75rem;font-weight:700;background:${entry.tagColor}22;color:${entry.tagColor};">${entry.tag}</span>
          ${i === 0 ? '<span style="padding:0.2rem 0.6rem;border-radius:999px;font-size:0.75rem;font-weight:700;background:#10b98122;color:#10b981;">Latest</span>' : ''}
          <span style="margin-left:auto;font-size:0.8rem;color:var(--text-tertiary);">${entry.date}</span>
        </div>
        <ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:0.4rem;">
          ${entry.changes.map(c => `<li style="font-size:0.9rem;padding:0.25rem 0;border-bottom:1px solid var(--border-color);">${c}</li>`).join('')}
        </ul>
      `;
      list.appendChild(card);
    });
  }
}
