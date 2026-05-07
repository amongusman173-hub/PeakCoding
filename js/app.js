// app.js — Single-page app router (hash-based navigation)

const App = {
  currentPage: null,
  pages: {},

  init() {
    // Register pages
    this.pages = {
      home: HomePage,
      setup: SetupPage,
      courses: CoursesPage,
      'course-detail': CourseDetailPage,
      'lesson-player': LessonPlayerPage,
      sandbox: SandboxPage,
      challenges: ChallengesPage,
      daily: DailyPage,
      paths: PathsPage,
      stats: StatsPage,
      settings: SettingsPage,
      shop: ShopPage,
      changelog: ChangelogPage,
      train: TrainPage,
      'game-paths': GamePathsPage,
      labs: LabsPage,
    };

    // Set up navigation
    this.setupNavigation();
    this.setupKeyboardShortcuts();
    this.updateUI();

    // Handle hash changes
    window.addEventListener('hashchange', () => this.route());

    // Initial route
    this.route();

    // Update UI every second (for heart regen, streak, etc.)
    setInterval(() => this.updateUI(), 1000);
  },

  setupNavigation() {
    // Nav links
    document.querySelectorAll('[data-page]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        this.navigate(page);
      });
    });

    // Mobile menu toggle
    const hamburger = document.getElementById('nav-hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const expanded = !mobileMenu.classList.contains('hidden');
        hamburger.setAttribute('aria-expanded', expanded);
      });

      // Close menu when clicking a link
      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          hamburger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
    }
  },

  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'select' || tag === 'textarea';

      // ? - Show shortcuts (only when not typing)
      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !isTyping) {
        e.preventDefault();
        this.toggleShortcuts();
      }

      // Esc - Close overlays
      if (e.key === 'Escape') {
        this.closeOverlays();
      }

      // Ctrl/Cmd+Enter — only fire if NOT in a regular input/select
      // (editor textareas handle this themselves)
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        // Let editor textareas handle it — don't intercept here
        // This prevents double-firing
      }
    });

    // Close shortcuts button
    const closeBtn = document.getElementById('close-shortcuts');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.toggleShortcuts());
    }
  },

  toggleShortcuts() {
    const overlay = document.getElementById('shortcut-overlay');
    if (overlay) {
      overlay.classList.toggle('hidden');
    }
  },

  closeOverlays() {
    document.getElementById('shortcut-overlay')?.classList.add('hidden');
    document.getElementById('mobile-menu')?.classList.add('hidden');
  },

  navigate(page, params = {}) {
    const hash = params && Object.keys(params).length > 0
      ? `#${page}?${new URLSearchParams(params).toString()}`
      : `#${page}`;
    window.location.hash = hash;
  },

  route() {
    const hash = window.location.hash.slice(1) || 'home';
    const [page, queryString] = hash.split('?');
    const params = queryString ? Object.fromEntries(new URLSearchParams(queryString)) : {};

    // Check if setup is needed (first-time user) - but allow bypassing for testing
    const setupCompleted = Storage.getSetting('setupCompleted');
    const isFirstVisit = Storage.getXP() === 0 && Storage.getStreak() === 0 && Storage.getBadges().length === 0;
    const skipSetup = window.location.search.includes('skip-setup') || localStorage.getItem('skip_setup') === 'true';
    
    if (!setupCompleted && isFirstVisit && page !== 'setup' && !skipSetup) {
      console.log('First-time user detected, redirecting to setup (add ?skip-setup to URL to bypass)');
      window.location.hash = 'setup';
      return;
    }

    this.renderPage(page, params);
    this.updateActiveNav(page);
  },

  renderPage(pageName, params) {
    console.log('Rendering page:', pageName, 'with params:', params);
    
    const PageClass = this.pages[pageName];
    if (!PageClass) {
      console.error('Page not found:', pageName, 'Available pages:', Object.keys(this.pages));
      // Fallback to home page
      const HomePage = this.pages.home;
      if (HomePage) {
        try {
          const pageInstance = new HomePage();
          const mainContent = document.getElementById('main-content');
          if (mainContent) {
            pageInstance.render(mainContent, params);
            this.currentPage = pageInstance;
          }
        } catch (error) {
          console.error('Error rendering fallback home page:', error);
          this.showErrorPage('Page not found and fallback failed');
        }
      } else {
        this.showErrorPage('Page not found: ' + pageName);
      }
      return;
    }
    
    const mainContent = document.getElementById('main-content');
    if (!mainContent) {
      console.error('Main content element not found!');
      return;
    }

    try {
      // Simple fade transition
      mainContent.style.opacity = '0';
      mainContent.style.transition = 'opacity 0.12s ease';

      const doRender = () => {
        try {
          mainContent.innerHTML = '';
          const pageInstance = new PageClass();
          if (typeof pageInstance.render !== 'function') {
            throw new Error(`Page ${pageName} has no render method`);
          }
          pageInstance.render(mainContent, params);
          this.currentPage = pageInstance;
          mainContent.style.opacity = '1';
          window.scrollTo(0, 0);
        } catch (err) {
          mainContent.style.opacity = '1';
          console.error('Render error:', pageName, err);
          this.showErrorPage(`Error loading page: ${pageName}`, err);
        }
      };

      // 120ms matches the CSS transition
      setTimeout(doRender, 120);

    } catch (error) {
      mainContent.style.opacity = '1';
      console.error('Error rendering page:', pageName, error);
      this.showErrorPage(`Error loading page: ${pageName}`, error);
    }
  },

  showErrorPage(message, error = null) {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.innerHTML = `
        <div class="glass-panel" style="padding: 2rem; text-align: center; margin: 2rem;">
          <h2>Oops! Something went wrong</h2>
          <p>${message}</p>
          ${error ? `<p style="color: #ef4444; font-family: monospace; font-size: 0.875rem;">${error.message}</p>` : ''}
          <div style="margin-top: 2rem;">
            <button class="btn btn-primary" onclick="App.navigate('home')">Go Home</button>
            <a href="debug.html" class="btn btn-secondary">Debug Mode</a>
            <a href="test-simple.html" class="btn btn-secondary">Simple Test</a>
          </div>
        </div>
      `;
    }
  },

  updateActiveNav(pageName) {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.dataset.page === pageName) {
        link.classList.add('active');
      }
    });
  },

  updateUI() {
    // Regenerate hearts
    Storage.regenerateHearts();

    // Update hearts display with tooltip showing regen time
    const hearts = Storage.getHearts();
    const heartsDisplay = document.getElementById('hearts-display');
    const heartsStat = document.getElementById('nav-hearts');
    if (heartsDisplay) {
      heartsDisplay.textContent = '❤️'.repeat(hearts) + '🖤'.repeat(5 - hearts);

      if (hearts < 5) {
        const lastRegen = Storage.get(Storage.KEYS.LAST_HEART_REGEN, Date.now());
        const elapsed = Date.now() - lastRegen;
        const msPerHeart = 10 * 60 * 1000;
        const msUntilNext = msPerHeart - (elapsed % msPerHeart);
        const minsLeft = Math.floor(msUntilNext / 60000);
        const secsLeft = Math.ceil((msUntilNext % 60000) / 1000);
        const timeStr = minsLeft > 0 ? `${minsLeft}m ${secsLeft}s` : `${secsLeft}s`;
        const tooltipText = `${hearts}/5 hearts · Next heart in ${timeStr}`;
        heartsDisplay.title = tooltipText;
        if (heartsStat) {
          heartsStat.title = tooltipText;
          heartsStat.style.cursor = 'help';
          // Update or create the regen timer badge
          let badge = document.getElementById('heart-regen-badge');
          if (!badge) {
            badge = document.createElement('span');
            badge.id = 'heart-regen-badge';
            badge.style.cssText = 'font-size:0.65rem;color:#f59e0b;font-weight:600;margin-left:2px;';
            heartsStat.appendChild(badge);
          }
          badge.textContent = minsLeft > 0 ? `+${minsLeft}m` : `+${secsLeft}s`;
        }
      } else {
        heartsDisplay.title = 'Full hearts!';
        if (heartsStat) {
          heartsStat.title = 'Full hearts!';
          heartsStat.style.cursor = '';
          const badge = document.getElementById('heart-regen-badge');
          if (badge) badge.remove();
        }
      }
    }

    // Update XP
    const xp = Storage.getXP();
    const xpCount = document.getElementById('xp-count');
    if (xpCount) {
      xpCount.textContent = xp;
    }

    // Update level
    const level = Levels.computeLevel(xp);
    const levelBadge = document.getElementById('level-badge');
    if (levelBadge) {
      levelBadge.textContent = `Lv.${level.level}`;
      levelBadge.style.background = `linear-gradient(135deg, ${level.color}, ${level.color}dd)`;
    }

    // Update streak
    const streak = Storage.getStreak();
    const streakCount = document.getElementById('streak-count');
    if (streakCount) {
      streakCount.textContent = streak;
    }
  },

  toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    Storage.setSetting('theme', newTheme);

    // Update icon
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.textContent = newTheme === 'dark' ? '🌙' : '☀️';
    }
  },

  // Apply saved settings
  applySettings() {
    const settings = Storage.getSettings();
    document.documentElement.setAttribute('data-theme', settings.theme);
    document.documentElement.setAttribute('data-accent', settings.accent);

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.textContent = settings.theme === 'dark' ? '🌙' : '☀️';
    }

    // Apply animated theme if set
    if (settings.animTheme && settings.animTheme !== 'none' && typeof LabsPage !== 'undefined') {
      LabsPage.applyAnimTheme(settings.animTheme);
    }

    // Apply custom accent if set
    if (settings.customAccent && typeof LabsPage !== 'undefined') {
      const [c1, c2, c3] = settings.customAccent;
      LabsPage.applyCustomAccent(c1, c2, c3);
    }
  }
};

// Initialize app on load
window.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing CodeLearn...');
  
  const debugDiv = document.getElementById('loading-debug');
  function addDebugLine(text, isError = false) {
    if (debugDiv) {
      const line = document.createElement('div');
      line.textContent = text;
      if (isError) line.style.color = '#ef4444';
      else line.style.color = '#10b981';
      debugDiv.appendChild(line);
    }
    console.log(text);
  }
  
  // Add a small delay to ensure all scripts are loaded
  setTimeout(() => {
    try {
      addDebugLine('✓ DOM ready, checking dependencies...');
      
      // Check if required objects exist — use AppStorage to avoid conflict with window.Storage
      if (typeof AppStorage === 'undefined') {
        throw new Error('AppStorage module not loaded');
      }
      addDebugLine('✓ Storage module loaded');
      
      if (typeof ContentRegistry === 'undefined') {
        throw new Error('ContentRegistry module not loaded');
      }
      addDebugLine('✓ ContentRegistry module loaded');
      
      if (typeof Levels === 'undefined') {
        throw new Error('Levels module not loaded');
      }
      addDebugLine('✓ Levels module loaded');
      
      if (typeof Badges === 'undefined') {
        throw new Error('Badges module not loaded');
      }
      addDebugLine('✓ Badges module loaded');

      // Check page classes
      if (typeof HomePage === 'undefined') {
        throw new Error('HomePage class not loaded');
      }
      addDebugLine('✓ HomePage class loaded');

      // Apply settings first
      App.applySettings();
      addDebugLine('✓ Settings applied');
      
      // Initialize content registry
      ContentRegistry.init();
      addDebugLine('✓ Content registry initialized');
      
      // Then initialize app
      App.init();
      addDebugLine('✓ App initialized successfully');
      
      // Hide debug info after successful init
      if (debugDiv) {
        setTimeout(() => {
          debugDiv.style.display = 'none';
        }, 1000);
      }
    } catch (error) {
      console.error('Error during initialization:', error);
      addDebugLine('✗ Error: ' + error.message, true);
      
      // Show error message
      const mainContent = document.getElementById('main-content');
      if (mainContent) {
        mainContent.innerHTML = `
          <div class="glass-panel" style="padding: 2rem; text-align: center; margin: 2rem;">
            <h2 style="color: #ef4444;">⚠️ Initialization Error</h2>
            <p>There was an error starting CodeLearn:</p>
            <pre style="background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem; text-align: left; margin: 1rem 0; color: #ef4444; white-space: pre-wrap;">${error.message}\n\nStack: ${error.stack}</pre>
            <p>
              <a href="debug.html" class="btn btn-secondary">Try Debug Mode</a>
              <a href="test-simple.html" class="btn btn-secondary">Simple Test</a>
              <button class="btn btn-primary" onclick="location.reload()">Reload Page</button>
              <button class="btn btn-secondary" onclick="localStorage.clear(); location.reload()">Clear Data & Reload</button>
            </p>
          </div>
        `;
      }
    }
  }, 100); // Small delay to ensure all scripts load
});

// Global error handler
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});
