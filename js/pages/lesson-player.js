// lesson-player.js — Lesson player with full progress persistence

class LessonPlayerPage {
  constructor() {
    this.courseId = null;
    this.lessonIndex = null;
    this.lesson = null;
  }

  render(container, params) {
    const courseId = params.courseId;
    const lessonIndex = parseInt(params.lessonIndex);

    if (!courseId || isNaN(lessonIndex)) {
      this.showError(container, 'Invalid lesson parameters.', courseId);
      return;
    }

    const course = ContentRegistry.getCourse(courseId);
    if (!course) {
      this.showError(container, `Course "${courseId}" not found.`, courseId);
      return;
    }

    // Find lesson by global index
    let globalIndex = 0;
    let lesson = null;
    outer:
    for (const module of course.modules) {
      for (const l of module.lessons) {
        if (globalIndex === lessonIndex) { lesson = l; break outer; }
        globalIndex++;
      }
    }

    if (!lesson) {
      this.showError(container, `Lesson ${lessonIndex} not found in "${course.name}". Course has ${globalIndex} lessons (0–${globalIndex - 1}).`, courseId);
      return;
    }

    if (!lesson.exercises || lesson.exercises.length === 0) {
      this.showError(container, `Lesson "${lesson.title}" has no exercises yet.`, courseId);
      return;
    }

    this.courseId = courseId;
    this.lessonIndex = lessonIndex;
    this.lesson = lesson;

    // ── Restore saved exercise index if available ──────────────────────────
    const savedState = Storage.getLessonState();
    let startExercise = 0;
    if (savedState && savedState.courseId === courseId && savedState.lessonIndex === lessonIndex) {
      startExercise = savedState.exerciseIndex || 0;
      // Don't restore if lesson was already completed
      const progress = Storage.getCourseProgress(courseId);
      if (progress.completedLessons.includes(lessonIndex)) {
        startExercise = 0; // reviewing — start from beginning
      }
    }

    LessonPlayer.start(lesson);
    // Fast-forward to saved position
    LessonPlayer.currentExerciseIndex = startExercise;

    // Save state immediately so a refresh restores here
    this._saveState();

    container.innerHTML = `
      <div class="lesson-player-page">
        <header class="glass-panel" style="padding:1rem;margin-bottom:1rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.5rem;">
            <div>
              <div style="font-size:0.8rem;color:var(--text-tertiary);margin-bottom:0.25rem;">${course.name}</div>
              <h1 style="font-size:1.5rem;">${lesson.title}</h1>
            </div>
            <button class="btn btn-secondary" id="exit-lesson-btn">✕ Exit</button>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" id="lesson-progress" style="width:0%;transition:width 0.4s ease;"></div>
          </div>
          <div style="margin-top:0.5rem;font-size:0.875rem;color:var(--text-tertiary);">
            Exercise <span id="exercise-counter">1</span> of ${lesson.exercises.length}
            ${startExercise > 0 ? `<span style="margin-left:0.5rem;color:var(--accent-primary);">↩ Resumed from exercise ${startExercise + 1}</span>` : ''}
          </div>
        </header>
        <div class="glass-panel" style="padding:2rem;" id="exercise-container"></div>
      </div>
    `;

    document.getElementById('exit-lesson-btn')?.addEventListener('click', () => {
      // Save progress on exit so they can resume
      this._saveState();
      App.navigate('course-detail', { id: courseId });
    });

    this.renderCurrentExercise();
  }

  // Save current exercise position to localStorage
  _saveState() {
    Storage.setLessonState({
      courseId: this.courseId,
      lessonIndex: this.lessonIndex,
      exerciseIndex: LessonPlayer.currentExerciseIndex,
      savedAt: Date.now()
    });
  }

  showError(container, message, courseId) {
    container.innerHTML = `
      <div class="glass-panel" style="padding:2rem;text-align:center;margin:2rem;">
        <div style="font-size:3rem;margin-bottom:1rem;">😕</div>
        <h2 style="margin-bottom:1rem;">Lesson Not Found</h2>
        <p style="color:var(--text-secondary);margin-bottom:2rem;">${message}</p>
        <button class="btn btn-primary" id="back-from-error-btn">← Back to Course</button>
      </div>
    `;
    document.getElementById('back-from-error-btn')?.addEventListener('click', () => {
      if (courseId) App.navigate('course-detail', { id: courseId });
      else App.navigate('courses');
    });
  }

  renderCurrentExercise() {
    const exercise = LessonPlayer.getCurrentExercise();
    const container = document.getElementById('exercise-container');
    if (!container) return;

    if (!exercise) {
      this.showSummary();
      return;
    }

    // Save position every time we move to a new exercise
    this._saveState();

    const progress = LessonPlayer.getProgress();
    const current = LessonPlayer.currentExerciseIndex;

    const progressBar = document.getElementById('lesson-progress');
    if (progressBar) progressBar.style.width = (progress * 100) + '%';
    const counter = document.getElementById('exercise-counter');
    if (counter) counter.textContent = current + 1;

    Exercises.render(exercise, container, {
      onSubmit: (correct) => this.handleAnswer(correct),
      onHint: (stage) => this.showHint(stage),
      onSkip: () => { LessonPlayer.skip(); this._saveState(); this.renderCurrentExercise(); }
    });
  }

  handleAnswer(correct) {
    if (correct) {
      const result = LessonPlayer.onCorrect();
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 3;
      VFX.confetti(cx, cy, 20, 'success');
      VFX.floatingXP(cx, cy, result.xpGained, 'normal');
      VFX.toast('Correct! +' + result.xpGained + ' XP', 'success');
      App.updateUI();
      this._saveState();
      setTimeout(() => this.renderCurrentExercise(), 1200);
    } else {
      const result = LessonPlayer.onWrong();
      VFX.screenShake('medium');

      // Record wrong answer for Train mode
      const exercise = LessonPlayer.getCurrentExercise();
      if (exercise && this.lesson && (exercise.type === 'multiple-choice' || exercise.type === 'fill-blank')) {
        const wrongs = Storage.get('wrong_answers', []);
        const key = (this.courseId||'') + '_' + (exercise.question||'').slice(0,40);
        if (!wrongs.some(w => ((w.courseId||'')+'_'+(w.exercise&&w.exercise.question||'').slice(0,40)) === key)) {
          wrongs.push({
            courseId: this.courseId,
            lessonTitle: this.lesson.title,
            exercise: { type:exercise.type, question:exercise.question, options:exercise.options, correctAnswer:exercise.correctAnswer, acceptedAnswers:exercise.acceptedAnswers, hint:exercise.hint },
            recordedAt: Date.now()
          });
          if (wrongs.length > 50) wrongs.splice(0, wrongs.length - 50);
          Storage.set('wrong_answers', wrongs);
        }
      }

      if (result.gameOver) {
        VFX.toast('Out of hearts! Come back later.', 'error');
        this._saveState();
        setTimeout(() => App.navigate('course-detail', { id: this.courseId }), 2000);
      } else {
        VFX.toast('Not quite — try again!', 'error');
        App.updateUI();
      }
    }
  }

  showHint(stage) {
    const exercise = LessonPlayer.getCurrentExercise();
    if (!exercise) return;

    if (stage === 1) {
      // Stage 1: guidance without giving the answer
      const guidance = this._getGuidance(exercise);
      VFX.toast('💡 ' + guidance, 'info');
    } else {
      // Stage 2: actual hint
      const hint = LessonPlayer.useHint();
      VFX.toast('✅ ' + hint, 'info');
    }
  }

  _getGuidance(exercise) {
    switch (exercise.type) {
      case 'multiple-choice':
        return 'Eliminate options you know are wrong first, then pick the best remaining one.';
      case 'fill-blank':
        return 'Think about what keyword or value belongs there. What does the code need at that position?';
      case 'code-writing':
        if (exercise.language === 'lua') return 'Start with the structure. What function or keyword do you need? Build it step by step.';
        if (exercise.language === 'python') return 'Think about Python syntax — indentation matters! What built-in or operator do you need?';
        return 'Break it down: what should the output look like? Work backwards from the expected result.';
      case 'output-prediction':
        return 'Trace through line by line. What value does each variable hold at each step?';
      case 'truth-table':
        return 'Go row by row. For each input combination, apply the gate\'s rule to find the output.';
      default:
        return 'Re-read the question carefully. What exactly is it asking for?';
    }
  }

  showSummary() {
    // Lesson done — mark complete and clear the in-progress state
    const result = LessonPlayer.complete(this.courseId, this.lessonIndex);
    Storage.clearLessonState(); // no longer mid-lesson

    const container = document.getElementById('exercise-container');
    if (!container) return;

    const nextIndex = this.lessonIndex + 1;
    const course = ContentRegistry.getCourse(this.courseId);
    const totalLessons = course ? course.modules.reduce((s, m) => s + m.lessons.length, 0) : 0;
    const hasNext = nextIndex < totalLessons;

    container.innerHTML = `
      <div style="text-align:center;padding:1rem;">
        <div style="font-size:4rem;margin-bottom:1rem;">🎉</div>
        <h2 style="font-size:2rem;margin-bottom:0.5rem;">Lesson Complete!</h2>
        <p style="color:var(--text-secondary);margin-bottom:1.5rem;">${this.lesson.title}</p>
        <div style="font-size:1.5rem;font-weight:700;color:var(--accent-primary);margin-bottom:1rem;">
          +${result.totalXP} XP earned
        </div>
        ${result.perfectRun ? `
          <div style="padding:1rem;background:var(--bg-tertiary);border-radius:var(--radius-md);margin-bottom:1.5rem;color:#10b981;">
            ✨ Perfect run! No mistakes!
          </div>
        ` : ''}
        <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
          ${hasNext ? `<button class="btn btn-primary" id="next-lesson-btn">Next Lesson →</button>` : ''}
          <button class="btn btn-secondary" id="back-course-btn">Back to Course</button>
        </div>
      </div>
    `;

    document.getElementById('next-lesson-btn')?.addEventListener('click', () => {
      App.navigate('lesson-player', { courseId: this.courseId, lessonIndex: nextIndex });
    });
    document.getElementById('back-course-btn')?.addEventListener('click', () => {
      App.navigate('course-detail', { id: this.courseId });
    });

    setTimeout(() => VFX.confetti(window.innerWidth / 2, window.innerHeight / 2, 60), 300);
  }
}
