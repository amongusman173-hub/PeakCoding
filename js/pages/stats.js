// stats.js — Stats page (fixed back button)

class StatsPage {
  render(container, params) {
    const xp = Storage.getXP();
    const level = Levels.computeLevel(xp);
    const streak = Storage.getStreak();
    const badges = Badges.getEarnedBadges();
    const progress = Levels.getProgressToNext(xp);

    container.innerHTML = `
      <div class="stats-page">
        <header style="margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem;">
          <button class="btn btn-secondary" id="back-to-home-btn">← Back</button>
          <div>
            <h1 style="font-size: 2rem; margin-bottom: 0.5rem;">Your Stats</h1>
            <p style="color: var(--text-secondary);">Track your learning progress</p>
          </div>
        </header>

        <section class="grid grid-3" style="margin-bottom: 2rem;">
          <div class="glass-panel" style="padding: 1.5rem; text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 0.5rem;">${level.name}</div>
            <div style="color: var(--text-secondary); margin-bottom: 1rem;">Level ${level.level}</div>
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${progress * 100}%;"></div>
            </div>
            <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-tertiary);">
              ${Levels.getXPToNext(xp)} XP to next level
            </div>
          </div>

          <div class="glass-panel" style="padding: 1.5rem; text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 0.5rem;">🔥</div>
            <div style="font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem;">${streak}</div>
            <div style="color: var(--text-secondary);">Day Streak</div>
          </div>

          <div class="glass-panel" style="padding: 1.5rem; text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 0.5rem;">⭐</div>
            <div style="font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem;">${xp}</div>
            <div style="color: var(--text-secondary);">Total XP</div>
          </div>
        </section>

        <section style="margin-bottom: 2rem;">
          <h2 style="margin-bottom: 1rem;">Badges (${badges.length} / ${Badges.CATALOG.length})</h2>
          <div class="grid grid-4" id="badges-grid">
            <!-- Populated by JS -->
          </div>
        </section>

        <section>
          <h2 style="margin-bottom: 1rem;">Course Progress</h2>
          <div class="grid grid-2" id="progress-grid">
            <!-- Populated by JS -->
          </div>
        </section>
      </div>
    `;

    // Back button event listener
    document.getElementById('back-to-home-btn')?.addEventListener('click', () => {
      App.navigate('home');
    });

    this.renderBadges();
    this.renderCourseProgress();
  }

  renderBadges() {
    const grid = document.getElementById('badges-grid');
    if (!grid) return;

    const earnedIds = Storage.getBadges();

    Badges.CATALOG.forEach(badge => {
      const earned = earnedIds.includes(badge.id);
      
      const card = document.createElement('div');
      card.className = 'card';
      card.style.cssText = `text-align: center; opacity: ${earned ? '1' : '0.4'};`;
      card.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 0.5rem;">${badge.icon}</div>
        <div style="font-weight: 600; margin-bottom: 0.25rem;">${badge.name}</div>
        <div style="font-size: 0.875rem; color: var(--text-secondary);">${badge.description}</div>
      `;

      grid.appendChild(card);
    });
  }

  renderCourseProgress() {
    const grid = document.getElementById('progress-grid');
    if (!grid) return;

    ContentRegistry.courses.forEach(course => {
      const progress = Storage.getCourseProgress(course.id);
      const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
      const completed = progress.completedLessons.length;
      const progressPercent = totalLessons > 0 ? (completed / totalLessons) * 100 : 0;

      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">${course.icon}</div>
        <h3 class="card-title">${course.name}</h3>
        <div class="progress-bar" style="margin-top: 1rem;">
          <div class="progress-fill" style="width: ${progressPercent}%;"></div>
        </div>
        <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-tertiary);">
          ${completed} / ${totalLessons} lessons (${Math.round(progressPercent)}%)
        </div>
      `;

      grid.appendChild(card);
    });
  }
}
