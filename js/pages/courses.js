// courses.js — Course catalog page with search/filter

class CoursesPage {
  render(container, params) {
    container.innerHTML = `
      <div class="courses-page">
        <header style="margin-bottom: 2rem;">
          <h1 style="font-size: 2rem; margin-bottom: 1rem;">All Courses</h1>
          <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            <input 
              type="search" 
              id="course-search" 
              placeholder="Search courses..." 
              style="flex: 1; min-width: 250px; padding: 0.75rem; border: 2px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-secondary); color: var(--text-primary);"
            />
            <select 
              id="difficulty-filter" 
              style="padding: 0.75rem; border: 2px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-secondary); color: var(--text-primary);"
            >
              <option value="">All Difficulties</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </header>

        <div class="grid grid-3" id="courses-grid">
          <!-- Populated by JS -->
        </div>
      </div>
    `;

    this.renderCourses();
    this.setupFilters();
  }

  renderCourses(searchTerm = '', difficulty = '') {
    const grid = document.getElementById('courses-grid');
    if (!grid) return;

    grid.innerHTML = '';

    let courses = ContentRegistry.courses;

    // Filter by search
    if (searchTerm) {
      courses = courses.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by difficulty
    if (difficulty) {
      courses = courses.filter(c => c.difficulty === difficulty);
    }

    courses.forEach(course => {
      const progress = Storage.getCourseProgress(course.id);
      const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
      const completed = progress.completedLessons.length;
      const progressPercent = totalLessons > 0 ? (completed / totalLessons) * 100 : 0;

      const card = document.createElement('div');
      card.className = 'card';
      card.style.cursor = 'pointer';
      card.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 0.5rem;">${course.icon}</div>
        <h3 class="card-title">${course.name}</h3>
        <p class="card-description">${course.description}</p>
        <div style="display: flex; gap: 0.5rem; margin-top: 1rem; flex-wrap: wrap;">
          <span style="padding: 0.25rem 0.5rem; background: var(--bg-tertiary); border-radius: var(--radius-sm); font-size: 0.75rem;">
            ${course.difficulty}
          </span>
          <span style="padding: 0.25rem 0.5rem; background: var(--bg-tertiary); border-radius: var(--radius-sm); font-size: 0.75rem;">
            ${course.estimatedHours}h
          </span>
        </div>
        ${progressPercent > 0 ? `
          <div class="progress-bar" style="margin-top: 1rem;">
            <div class="progress-fill" style="width: ${progressPercent}%;"></div>
          </div>
          <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-tertiary);">
            ${Math.round(progressPercent)}% complete
          </div>
        ` : ''}
      `;

      card.onclick = () => {
        App.navigate('course-detail', { id: course.id });
      };

      grid.appendChild(card);
    });

    if (courses.length === 0) {
      grid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--text-secondary);">No courses found</p>';
    }
  }

  setupFilters() {
    const searchInput = document.getElementById('course-search');
    const difficultySelect = document.getElementById('difficulty-filter');

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        this.renderCourses(searchInput.value, difficultySelect?.value || '');
      });
    }

    if (difficultySelect) {
      difficultySelect.addEventListener('change', () => {
        this.renderCourses(searchInput?.value || '', difficultySelect.value);
      });
    }
  }
}
