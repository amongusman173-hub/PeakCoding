// daily.js — Daily challenge page (overhauled)
class DailyPage {
  constructor() {
    this.selectedLanguage = Storage.getSetting('lastUsedLanguage') || 'javascript';
  }

  render(container, params) {
    const challenge = ContentRegistry.getDailyChallengeForLanguage(this.selectedLanguage);
    const dayKey = Math.floor(Date.now() / (1000*60*60*24)) + '_' + this.selectedLanguage;
    const isCompleted = Storage.getDailyCompleted().includes(dayKey);
    const streak = Storage.getStreak();
    const xp = Storage.getXP();

    // Get all available languages from daily challenges
    const langs = [...new Set(ContentRegistry.dailyChallenges.map(c => c.language))].filter(l => l !== 'logic-gates');
    langs.push('logic-gates'); // Always include logic gates

    container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.style.cssText = 'max-width:900px;margin:0 auto;padding:1.5rem;';

    // Header with streak and stats
    const header = document.createElement('div');
    header.className = 'glass-panel';
    header.style.cssText = 'padding:1.5rem;margin-bottom:1rem;';
    header.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;margin-bottom:1rem;">' +
      '<div>' +
      '<h1 style="font-size:1.75rem;margin-bottom:0.25rem;">📅 Daily Challenge</h1>' +
      '<p style="color:var(--text-secondary);font-size:0.9rem;">A new challenge every day. No hearts lost!</p>' +
      '</div>' +
      '<div style="display:flex;gap:0.75rem;">' +
      '<div style="text-align:center;padding:0.75rem 1.25rem;background:var(--bg-secondary);border-radius:var(--radius-lg);">' +
      '<div style="font-size:1.5rem;">��</div>' +
      '<div style="font-weight:700;font-size:1.1rem;">' + streak + '</div>' +
      '<div style="font-size:0.75rem;color:var(--text-tertiary);">Streak</div>' +
      '</div>' +
      '<div style="text-align:center;padding:0.75rem 1.25rem;background:var(--bg-secondary);border-radius:var(--radius-lg);">' +
      '<div style="font-size:1.5rem;">⭐</div>' +
      '<div style="font-weight:700;font-size:1.1rem;">' + xp + '</div>' +
      '<div style="font-size:0.75rem;color:var(--text-tertiary);">Total XP</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      // Language selector
      '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">' +
      '<span style="font-size:0.8rem;color:var(--text-tertiary);">Language:</span>' +
      langs.map(l =>
        '<button class="btn daily-lang-btn ' + (l === this.selectedLanguage ? 'btn-primary' : 'btn-secondary') + '" ' +
        'data-lang="' + l + '" style="font-size:0.8rem;padding:0.3rem 0.75rem;">' + l.toUpperCase() + '</button>'
      ).join('') +
      '</div>';
    wrap.appendChild(header);

    // Completion banner
    if (isCompleted) {
      const banner = document.createElement('div');
      banner.style.cssText = 'padding:1rem 1.25rem;background:#10b98122;border:1px solid #10b981;border-radius:var(--radius-lg);margin-bottom:1rem;display:flex;align-items:center;gap:0.75rem;';
      banner.innerHTML = '<span style="font-size:1.5rem;">✅</span>' +
        '<div><div style="font-weight:700;color:#10b981;">Today\'s ' + this.selectedLanguage.toUpperCase() + ' challenge complete!</div>' +
        '<div style="font-size:0.875rem;color:var(--text-secondary);">Come back tomorrow for a new challenge. Keep your streak going!</div></div>';
      wrap.appendChild(banner);
    }

    // Challenge card
    const challengeCard = document.createElement('div');
    challengeCard.className = 'glass-panel';
    challengeCard.style.cssText = 'padding:1.5rem;margin-bottom:1rem;';
    challengeCard.innerHTML =
      '<div style="display:flex;align-items:start;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">' +
      '<div>' +
      '<h2 style="font-size:1.25rem;margin-bottom:0.25rem;">' + challenge.title + '</h2>' +
      '<p style="color:var(--text-secondary);font-size:0.9rem;">' + challenge.description + '</p>' +
      '</div>' +
      '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
      '<span style="padding:0.3rem 0.75rem;background:var(--bg-tertiary);border-radius:999px;font-size:0.8rem;">' + challenge.language.toUpperCase() + '</span>' +
      '<span style="padding:0.3rem 0.75rem;background:var(--accent-primary)22;color:var(--accent-primary);border-radius:999px;font-size:0.8rem;font-weight:700;">⭐ ' + challenge.xpReward + ' XP</span>' +
      '</div>' +
      '</div>';

    // Editor area
    const editorWrap = document.createElement('div');
    const outputDiv = document.createElement('div');
    outputDiv.style.marginTop = '0.75rem';
    const resultDiv = document.createElement('div');
    resultDiv.style.marginTop = '0.5rem';

    // Logic gate challenges use multiple choice
    if (challenge.type === 'multiple-choice' && challenge.options) {
      const mcDiv = document.createElement('div');
      mcDiv.style.cssText = 'display:flex;flex-direction:column;gap:0.6rem;';
      let answered = false;
      challenge.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.style.cssText = 'text-align:left;padding:0.9rem 1.1rem;background:var(--bg-secondary);border:2px solid transparent;border-radius:var(--radius-md);cursor:pointer;transition:all 0.15s;font-size:1rem;color:var(--text-primary);';
        btn.innerHTML = '<span style="font-weight:700;margin-right:0.75rem;color:var(--accent-primary);">' + String.fromCharCode(65+i) + '.</span>' + opt;
        btn.addEventListener('click', () => {
          if (answered) return;
          const correct = i === challenge.correctAnswer;
          if (correct) {
            answered = true;
            btn.style.borderColor = '#10b981'; btn.style.background = '#10b98122';
            btn.innerHTML += ' ✅';
            mcDiv.querySelectorAll('button').forEach(b => b.style.cursor = 'default');
            if (!isCompleted) {
              Storage.addXP(challenge.xpReward);
              Storage.markDailyComplete(dayKey);
              Storage.updateStreak();
              App.updateUI();
              resultDiv.innerHTML = '<div style="padding:0.75rem;background:#10b98122;border:1px solid #10b981;border-radius:var(--radius-md);color:#10b981;font-weight:600;">🎉 Correct! +' + challenge.xpReward + ' XP<br><span style="font-size:0.875rem;font-weight:400;">' + (challenge.explanation || '') + '</span></div>';
              VFX.confetti(window.innerWidth/2, window.innerHeight/2, 30);
              VFX.toast('Daily complete! +' + challenge.xpReward + ' XP', 'success');
            } else {
              resultDiv.innerHTML = '<div style="padding:0.75rem;background:var(--bg-tertiary);border-radius:var(--radius-md);color:var(--text-secondary);font-size:0.875rem;">✅ Already completed today!</div>';
            }
          } else {
            btn.style.borderColor = '#ef4444'; btn.style.background = '#ef444422';
            btn.disabled = true;
            mcDiv.querySelectorAll('button')[challenge.correctAnswer].style.borderColor = '#f59e0b';
            resultDiv.innerHTML = '<div style="padding:0.6rem 0.75rem;background:#ef444422;border:1px solid #ef4444;border-radius:var(--radius-md);color:#ef4444;font-size:0.875rem;">❌ Not quite — try again!</div>';
          }
        });
        mcDiv.appendChild(btn);
      });
      challengeCard.appendChild(mcDiv);
      challengeCard.appendChild(resultDiv);
    } else {
      // Code editor challenge
      let solved = isCompleted;
      Editor.create(editorWrap, {
        language: challenge.language,
        value: challenge.starterCode || '',
        onRun: async (code) => {
          outputDiv.innerHTML = '<p style="color:var(--text-tertiary);font-size:0.875rem;padding:0.5rem;">Running...</p>';
          const result = await Runner.run(code, challenge.language);
          outputDiv.innerHTML = Exercises.buildOutputHTML(result);
          const correct = challenge.checkFunction
            ? challenge.checkFunction(code, result)
            : (challenge.expectedOutput && result.output.trim() === challenge.expectedOutput.trim());
          if (correct && !solved) {
            solved = true;
            Storage.addXP(challenge.xpReward);
            Storage.markDailyComplete(dayKey);
            Storage.updateStreak();
            App.updateUI();
            resultDiv.innerHTML = '<div style="padding:1rem;background:#10b98122;border:1px solid #10b981;border-radius:var(--radius-md);color:#10b981;font-weight:600;">🎉 Daily challenge complete! +' + challenge.xpReward + ' XP · Streak: ' + (Storage.getStreak()) + ' days 🔥</div>';
            VFX.confetti(window.innerWidth/2, window.innerHeight/2, 40);
            VFX.toast('Daily complete! +' + challenge.xpReward + ' XP', 'success');
          } else if (correct && isCompleted) {
            resultDiv.innerHTML = '<div style="padding:0.75rem;background:var(--bg-tertiary);border-radius:var(--radius-md);color:var(--text-secondary);font-size:0.875rem;">✅ Already completed today — but great practice!</div>';
          }
        }
      });
      challengeCard.appendChild(editorWrap);
      challengeCard.appendChild(outputDiv);
      challengeCard.appendChild(resultDiv);
    }
    wrap.appendChild(challengeCard);

    // Tip
    const tip = document.createElement('div');
    tip.style.cssText = 'padding:0.75rem 1rem;background:var(--bg-secondary);border-radius:var(--radius-md);font-size:0.8rem;color:var(--text-tertiary);text-align:center;';
    tip.textContent = '💡 Daily challenges rotate every day. No hearts are lost on daily challenges!';
    wrap.appendChild(tip);

    container.appendChild(wrap);

    // Language button handlers
    document.querySelectorAll('.daily-lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.selectedLanguage = btn.dataset.lang;
        Storage.setSetting('lastUsedLanguage', this.selectedLanguage);
        const mc = document.getElementById('main-content');
        if (mc) this.render(mc, {});
      });
    });
  }
}