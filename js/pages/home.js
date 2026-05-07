// home.js — Home/dashboard page with resume support

class HomePage {
  render(container, params) {
    const xp = Storage.getXP();
    const level = Levels.computeLevel(xp);
    const streak = Storage.getStreak();
    const progress = Levels.getProgressToNext(xp);
    const xpToNext = Levels.getXPToNext(xp);

    // Check for an in-progress lesson to resume
    const savedState = Storage.getLessonState();
    const resumeBanner = this._buildResumeBanner(savedState);

    container.innerHTML = `
      <div class="home-page" style="max-width:1100px;margin:0 auto;padding:1.5rem;">

        ${resumeBanner}

        <section class="glass-panel" style="padding:2rem;margin-bottom:1.5rem;text-align:center;">
          <h1 style="font-size:2.25rem;margin-bottom:0.75rem;">
            Welcome to
            <span style="background:linear-gradient(135deg,var(--accent-primary),var(--accent-secondary));-webkit-background-clip:text;-webkit-text-fill-color:transparent;">CodeLearn</span>
          </h1>
          <p style="font-size:1.1rem;color:var(--text-secondary);margin-bottom:1.5rem;">
            Learn to code for free with interactive, gamified lessons
          </p>
          <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" id="browse-courses-btn">📚 Browse Courses</button>
            <button class="btn btn-secondary" id="daily-btn">📅 Today's Challenge</button>
          </div>
        </section>

        <section style="margin-bottom:1.5rem;">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;">
            <div class="glass-panel" style="padding:1.25rem;text-align:center;">
              <div style="font-size:1.75rem;margin-bottom:0.25rem;">${level.name}</div>
              <div style="color:var(--text-secondary);font-size:0.875rem;margin-bottom:0.75rem;">Level ${level.level} · ${xp} XP</div>
              <div class="progress-bar"><div class="progress-fill" style="width:${progress * 100}%;"></div></div>
              <div style="margin-top:0.4rem;font-size:0.8rem;color:var(--text-tertiary);">${xpToNext} XP to next level</div>
            </div>
            <div class="glass-panel" style="padding:1.25rem;text-align:center;">
              <div style="font-size:2.5rem;">🔥</div>
              <div style="font-size:1.75rem;font-weight:700;">${streak}</div>
              <div style="color:var(--text-secondary);font-size:0.875rem;">Day Streak</div>
            </div>
            <div class="glass-panel" style="padding:1.25rem;text-align:center;">
              <div style="font-size:2.5rem;">🏅</div>
              <div style="font-size:1.75rem;font-weight:700;">${Badges.getEarnedBadges().length}</div>
              <div style="color:var(--text-secondary);font-size:0.875rem;">Badges Earned</div>
            </div>
          </div>
        </section>

        <section style="margin-bottom:1.5rem;">
          <h2 style="margin-bottom:1rem;font-size:1.25rem;">Continue Learning</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1rem;" id="continue-learning"></div>
        </section>

        <section>
          <h2 style="margin-bottom:1rem;font-size:1.25rem;">Learning Paths</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1rem;" id="featured-paths"></div>
        </section>
      </div>
    `;

    document.getElementById('browse-courses-btn')?.addEventListener('click', () => App.navigate('courses'));
    document.getElementById('daily-btn')?.addEventListener('click', () => App.navigate('daily'));

    // Resume button in banner
    if (savedState) {
      document.getElementById('resume-lesson-btn')?.addEventListener('click', () => {
        App.navigate('lesson-player', { courseId: savedState.courseId, lessonIndex: savedState.lessonIndex });
      });
      document.getElementById('dismiss-resume-btn')?.addEventListener('click', () => {
        Storage.clearLessonState();
        App.navigate('home');
      });
    }

    this.populateContinueLearning();
    this.populateFeaturedPaths();
  }

  _buildResumeBanner(savedState) {
    if (!savedState) return '';

    // Validate the saved state still makes sense
    const course = ContentRegistry.getCourse(savedState.courseId);
    if (!course) return '';

    let lessonTitle = '';
    let globalIndex = 0;
    outer:
    for (const mod of course.modules) {
      for (const l of mod.lessons) {
        if (globalIndex === savedState.lessonIndex) { lessonTitle = l.title; break outer; }
        globalIndex++;
      }
    }
    if (!lessonTitle) return '';

    // Don't show banner if lesson is already completed
    const progress = Storage.getCourseProgress(savedState.courseId);
    if (progress.completedLessons.includes(savedState.lessonIndex)) return '';

    const exerciseNum = (savedState.exerciseIndex || 0) + 1;
    const totalExercises = (() => {
      let idx = 0;
      for (const mod of course.modules) {
        for (const l of mod.lessons) {
          if (idx === savedState.lessonIndex) return l.exercises?.length || 0;
          idx++;
        }
      }
      return 0;
    })();

    return `
      <div style="background:linear-gradient(135deg,var(--accent-primary)22,var(--accent-secondary)22);border:1px solid var(--accent-primary)44;border-radius:var(--radius-lg);padding:1rem 1.25rem;margin-bottom:1.5rem;display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
        <div style="font-size:2rem;">📖</div>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:700;margin-bottom:0.2rem;">Pick up where you left off</div>
          <div style="font-size:0.875rem;color:var(--text-secondary);">
            <strong>${course.name}</strong> · ${lessonTitle}
            ${totalExercises ? ` · Exercise ${exerciseNum} of ${totalExercises}` : ''}
          </div>
        </div>
        <div style="display:flex;gap:0.5rem;">
          <button class="btn btn-primary" id="resume-lesson-btn" style="white-space:nowrap;">▶ Resume</button>
          <button class="btn btn-secondary" id="dismiss-resume-btn" style="padding:0.4rem 0.6rem;" title="Dismiss">✕</button>
        </div>
      </div>
    `;
  }

  populateContinueLearning() {
    const container = document.getElementById('continue-learning');
    if (!container) return;

    ContentRegistry.courses.slice(0, 6).forEach(course => {
      const progress = Storage.getCourseProgress(course.id);
      const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
      const completed = progress.completedLessons.length;
      const pct = totalLessons > 0 ? (completed / totalLessons) * 100 : 0;

      // Find the next incomplete lesson index
      let nextLesson = 0;
      for (let i = 0; i < totalLessons; i++) {
        if (!progress.completedLessons.includes(i)) { nextLesson = i; break; }
        if (i === totalLessons - 1) nextLesson = i; // all done, show last
      }

      const card = document.createElement('div');
      card.className = 'glass-panel';
      card.style.cssText = 'padding:1.25rem;cursor:pointer;transition:transform 0.15s;';
      card.onmouseenter = () => card.style.transform = 'translateY(-2px)';
      card.onmouseleave = () => card.style.transform = '';

      card.innerHTML = `
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.75rem;">
          <span style="font-size:2rem;">${course.icon}</span>
          <div>
            <div style="font-weight:700;">${course.name}</div>
            <div style="font-size:0.8rem;color:var(--text-tertiary);">${completed}/${totalLessons} lessons</div>
          </div>
        </div>
        <div class="progress-bar" style="margin-bottom:0.75rem;">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>
        <button class="btn btn-primary" style="width:100%;font-size:0.875rem;" data-course="${course.id}" data-lesson="${nextLesson}">
          ${completed === 0 ? '🚀 Start' : completed >= totalLessons ? '✅ Review' : '▶ Continue'}
        </button>
      `;

      card.querySelector('button').addEventListener('click', (e) => {
        e.stopPropagation();
        const cid = e.currentTarget.dataset.course;
        const lid = parseInt(e.currentTarget.dataset.lesson);
        App.navigate('lesson-player', { courseId: cid, lessonIndex: lid });
      });

      card.addEventListener('click', () => App.navigate('course-detail', { id: course.id }));
      container.appendChild(card);
    });
  }

  populateFeaturedPaths() {
    const container = document.getElementById('featured-paths');
    if (!container) return;

    ContentRegistry.paths.slice(0, 6).forEach(path => {
      const card = document.createElement('div');
      card.className = 'glass-panel';
      card.style.cssText = 'padding:1.25rem;cursor:pointer;transition:transform 0.15s;';
      card.onmouseenter = () => card.style.transform = 'translateY(-2px)';
      card.onmouseleave = () => card.style.transform = '';
      card.innerHTML = `
        <div style="font-size:2rem;margin-bottom:0.5rem;">${path.icon}</div>
        <div style="font-weight:700;margin-bottom:0.25rem;">${path.name}</div>
        <div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:0.5rem;">${path.description}</div>
        <div style="font-size:0.75rem;color:var(--text-tertiary);">${path.estimatedHours}h · ${path.courses.length} courses</div>
      `;
      card.addEventListener('click', () => App.navigate('paths', { id: path.id }));
      container.appendChild(card);
    });
  }
}
