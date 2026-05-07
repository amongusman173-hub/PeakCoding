// course-detail.js — Course detail page with lesson path map

class CourseDetailPage {
  render(container, params) {
    const courseId = params.id;
    const course = ContentRegistry.getCourse(courseId);

    if (!course) {
      container.innerHTML = `
        <div class="glass-panel" style="padding:2rem;text-align:center;">
          <h2>Course Not Found</h2>
          <button class="btn btn-primary" id="back-home-cd">← Back to Courses</button>
        </div>`;
      document.getElementById('back-home-cd')?.addEventListener('click', () => App.navigate('courses'));
      return;
    }

    const progress = Storage.getCourseProgress(courseId);
    const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
    const completed = progress.completedLessons.length;
    const progressPercent = totalLessons > 0 ? (completed / totalLessons) * 100 : 0;

    container.innerHTML = `
      <div class="course-detail-page">
        <header class="glass-panel" style="padding: 2rem; margin-bottom: 2rem;">
          <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1rem;">
            <button class="btn btn-secondary" id="back-to-courses-btn">← Courses</button>
            <div style="font-size:4rem;">${course.icon}</div>
            <div style="flex:1;">
              <h1 style="font-size:2rem;margin-bottom:0.5rem;">${course.name}</h1>
              <p style="color:var(--text-secondary);">${course.description}</p>
            </div>
          </div>
          <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:1rem;">
            <span style="padding:0.5rem 1rem;background:var(--bg-tertiary);border-radius:var(--radius-md);">📚 ${totalLessons} lessons</span>
            <span style="padding:0.5rem 1rem;background:var(--bg-tertiary);border-radius:var(--radius-md);">⏱️ ${course.estimatedHours}h</span>
            <span style="padding:0.5rem 1rem;background:var(--bg-tertiary);border-radius:var(--radius-md);">📊 ${course.difficulty}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${progressPercent}%;"></div>
          </div>
          <div style="margin-top:0.5rem;color:var(--text-tertiary);">
            ${completed} / ${totalLessons} lessons completed (${Math.round(progressPercent)}%)
          </div>
        </header>
        <div id="modules-list"></div>
      </div>
    `;

    document.getElementById('back-to-courses-btn')?.addEventListener('click', () => App.navigate('courses'));
    this.renderModules(course, progress);
  }

  renderModules(course, progress) {
    const container = document.getElementById('modules-list');
    if (!container) return;

    let globalLessonIndex = 0;

    course.modules.forEach((module, moduleIndex) => {
      const moduleCard = document.createElement('div');
      moduleCard.className = 'glass-panel';
      moduleCard.style.cssText = 'padding:1.5rem;margin-bottom:1.5rem;';

      const moduleHeader = document.createElement('h2');
      moduleHeader.style.cssText = 'font-size:1.5rem;margin-bottom:1rem;';
      moduleHeader.textContent = `${moduleIndex + 1}. ${module.name}`;
      moduleCard.appendChild(moduleHeader);

      const lessonsList = document.createElement('div');
      lessonsList.style.cssText = 'display:flex;flex-direction:column;gap:0.75rem;';

      module.lessons.forEach((lesson) => {
        const idx = globalLessonIndex;
        const isCompleted = progress.completedLessons.includes(idx);
        // FIX: unlock all lessons (or at least first of each module + completed+1)
        // Allow access to any lesson — let users learn freely
        const isUnlocked = true;

        const lessonItem = document.createElement('div');
        lessonItem.style.cssText = `
          display:flex;align-items:center;gap:1rem;padding:1rem;
          background:var(--bg-secondary);border-radius:var(--radius-md);
          cursor:pointer;transition:all 0.2s;
          border:2px solid ${isCompleted ? 'var(--accent-primary)' : 'transparent'};
        `;
        lessonItem.onmouseenter = () => lessonItem.style.background = 'var(--bg-tertiary)';
        lessonItem.onmouseleave = () => lessonItem.style.background = 'var(--bg-secondary)';

        const icon = document.createElement('div');
        icon.style.cssText = 'font-size:1.5rem;min-width:2rem;text-align:center;';
        icon.textContent = isCompleted ? '✅' : '📖';
        lessonItem.appendChild(icon);

        const content = document.createElement('div');
        content.style.flex = '1';
        content.innerHTML = `
          <div style="font-weight:600;">${lesson.title}</div>
          <div style="font-size:0.875rem;color:var(--text-secondary);">${lesson.description || ''}</div>
        `;
        lessonItem.appendChild(content);

        const xpBadge = document.createElement('span');
        xpBadge.style.cssText = 'font-size:0.75rem;color:var(--text-tertiary);white-space:nowrap;';
        xpBadge.textContent = `${(lesson.exercises || []).length} exercises`;
        lessonItem.appendChild(xpBadge);

        const startBtn = document.createElement('button');
        startBtn.className = 'btn btn-primary';
        startBtn.style.cssText = 'white-space:nowrap;';
        startBtn.textContent = isCompleted ? 'Review' : 'Start';
        startBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          App.navigate('lesson-player', { courseId: course.id, lessonIndex: idx });
        });
        lessonItem.appendChild(startBtn);

        lessonItem.addEventListener('click', () => {
          App.navigate('lesson-player', { courseId: course.id, lessonIndex: idx });
        });

        lessonsList.appendChild(lessonItem);
        globalLessonIndex++;
      });

      moduleCard.appendChild(lessonsList);
      container.appendChild(moduleCard);
    });
  }
}
