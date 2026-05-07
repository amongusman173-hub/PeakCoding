// paths.js — Paths page: redirects to game-paths
class PathsPage {
  render(container, params) {
    // Paths is now the game builder — redirect there
    if (params && params.id) {
      this.renderPathDetail(container, params.id);
    } else {
      // Show both: game builder CTA + classic paths
      container.innerHTML = '';
      const wrap = document.createElement('div');
      wrap.style.cssText = 'max-width:900px;margin:0 auto;padding:1.5rem;';

      // Big CTA for game builder
      const cta = document.createElement('div');
      cta.className = 'glass-panel';
      cta.style.cssText = 'padding:2rem;margin-bottom:1.5rem;text-align:center;background:linear-gradient(135deg,var(--accent-primary)11,var(--accent-secondary)11);border:1px solid var(--accent-primary)33;';
      cta.innerHTML = '<div style="font-size:3rem;margin-bottom:0.75rem;">🎮</div>' +
        '<h2 style="font-size:1.5rem;margin-bottom:0.5rem;">Make a Game</h2>' +
        '<p style="color:var(--text-secondary);margin-bottom:1.25rem;">Pick a game, pick a language — we guide you step by step to build it and play it when done!</p>' +
        '<button class="btn btn-primary" id="go-game-builder" style="font-size:1rem;padding:0.75rem 2rem;">🚀 Start Building</button>';
      wrap.appendChild(cta);

      // Classic learning paths
      const h = document.createElement('h2');
      h.style.cssText = 'font-size:1.1rem;margin-bottom:1rem;color:var(--text-secondary);';
      h.textContent = 'Or follow a structured learning path:';
      wrap.appendChild(h);

      const grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1rem;';

      ContentRegistry.paths.forEach(path => {
        const card = document.createElement('div');
        card.className = 'glass-panel';
        card.style.cssText = 'padding:1.25rem;cursor:pointer;transition:transform 0.15s,box-shadow 0.15s;';
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = 'perspective(600px) rotateY(' + (x*10) + 'deg) rotateX(' + (-y*10) + 'deg) scale(1.02)';
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });

        const progress = path.courses.reduce((acc, c) => {
          const p = Storage.getCourseProgress(c.courseId);
          const course = ContentRegistry.getCourse(c.courseId);
          const total = course ? course.modules.reduce((s,m) => s+m.lessons.length, 0) : 0;
          return { done: acc.done + p.completedLessons.length, total: acc.total + total };
        }, { done: 0, total: 0 });
        const pct = progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

        card.innerHTML = '<div style="font-size:2rem;margin-bottom:0.5rem;">' + path.icon + '</div>' +
          '<div style="font-weight:700;margin-bottom:0.25rem;">' + path.name + '</div>' +
          '<div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:0.75rem;">' + path.description + '</div>' +
          '<div style="font-size:0.75rem;color:var(--text-tertiary);margin-bottom:0.5rem;">' + path.courses.length + ' courses · ' + path.estimatedHours + 'h</div>' +
          '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
          '<div style="font-size:0.75rem;color:var(--text-tertiary);margin-top:0.3rem;">' + pct + '% complete</div>';

        card.addEventListener('click', () => App.navigate('paths', { id: path.id }));
        grid.appendChild(card);
      });

      wrap.appendChild(grid);
      container.appendChild(wrap);

      document.getElementById('go-game-builder')?.addEventListener('click', () => App.navigate('game-paths'));
    }
  }

  renderPathDetail(container, pathId) {
    const path = ContentRegistry.getPath(pathId);
    if (!path) { container.innerHTML = '<p>Path not found</p>'; return; }

    container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.style.cssText = 'max-width:900px;margin:0 auto;padding:1.5rem;';

    const header = document.createElement('div');
    header.className = 'glass-panel';
    header.style.cssText = 'padding:1.5rem;margin-bottom:1.5rem;';
    header.innerHTML = '<button class="btn btn-secondary" id="back-paths" style="margin-bottom:1rem;">← All Paths</button>' +
      '<div style="display:flex;align-items:center;gap:1rem;">' +
      '<div style="font-size:3rem;">' + path.icon + '</div>' +
      '<div><h1 style="font-size:1.5rem;margin-bottom:0.25rem;">' + path.name + '</h1>' +
      '<p style="color:var(--text-secondary);">' + path.description + '</p>' +
      '<div style="display:flex;gap:0.5rem;margin-top:0.5rem;">' +
      '<span style="padding:0.25rem 0.75rem;background:var(--bg-tertiary);border-radius:999px;font-size:0.8rem;">' + path.courses.length + ' courses</span>' +
      '<span style="padding:0.25rem 0.75rem;background:var(--bg-tertiary);border-radius:999px;font-size:0.8rem;">' + path.estimatedHours + 'h</span>' +
      '</div></div></div>';
    wrap.appendChild(header);

    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1rem;';

    path.courses.forEach(({ courseId, required }) => {
      const course = ContentRegistry.getCourse(courseId);
      if (!course) return;
      const progress = Storage.getCourseProgress(courseId);
      const total = course.modules.reduce((s,m) => s+m.lessons.length, 0);
      const done = progress.completedLessons.length;
      const pct = total > 0 ? (done/total)*100 : 0;

      const card = document.createElement('div');
      card.className = 'glass-panel';
      card.style.cssText = 'padding:1.25rem;cursor:pointer;transition:transform 0.15s;';
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(600px) rotateY(' + (x*10) + 'deg) rotateX(' + (-y*10) + 'deg) scale(1.02)';
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });

      card.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:0.75rem;">' +
        '<span style="font-size:2rem;">' + course.icon + '</span>' +
        (required ? '<span style="padding:0.2rem 0.5rem;background:var(--accent-primary);color:white;border-radius:999px;font-size:0.7rem;font-weight:700;">Required</span>' : '<span style="padding:0.2rem 0.5rem;background:var(--bg-tertiary);border-radius:999px;font-size:0.7rem;">Optional</span>') +
        '</div>' +
        '<div style="font-weight:700;margin-bottom:0.25rem;">' + course.name + '</div>' +
        '<div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:0.75rem;">' + course.description + '</div>' +
        '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
        '<div style="font-size:0.75rem;color:var(--text-tertiary);margin-top:0.4rem;">' + done + '/' + total + ' lessons</div>' +
        '<button class="btn btn-primary" style="width:100%;margin-top:0.75rem;font-size:0.875rem;" data-cid="' + courseId + '">' +
        (done === 0 ? '🚀 Start' : done >= total ? '✅ Review' : '▶ Continue') + '</button>';

      card.querySelector('button').addEventListener('click', (e) => {
        e.stopPropagation();
        App.navigate('course-detail', { id: e.currentTarget.dataset.cid });
      });
      card.addEventListener('click', () => App.navigate('course-detail', { id: courseId }));
      grid.appendChild(card);
    });

    wrap.appendChild(grid);
    container.appendChild(wrap);
    document.getElementById('back-paths')?.addEventListener('click', () => App.navigate('paths'));
  }
}