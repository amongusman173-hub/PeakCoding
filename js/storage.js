// storage.js — localStorage wrapper for all app data

const AppStorage = {
  // Keys
  KEYS: {
    XP: 'codelearn_xp',
    HEARTS: 'codelearn_hearts',
    LAST_HEART_REGEN: 'codelearn_last_heart_regen',
    STREAK: 'codelearn_streak',
    LAST_ACTIVITY: 'codelearn_last_activity',
    BADGES: 'codelearn_badges',
    COURSE_PROGRESS: 'codelearn_course_progress',
    SETTINGS: 'codelearn_settings',
    LESSON_STATE: 'codelearn_lesson_state',
    DAILY_COMPLETED: 'codelearn_daily_completed',
    CODE_SAVES: 'codelearn_code_saves'
  },

  // Get item with default
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error('Storage get error:', e);
      return defaultValue;
    }
  },

  // Set item
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Storage set error:', e);
      return false;
    }
  },

  // Remove item
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error('Storage remove error:', e);
      return false;
    }
  },

  // Clear all app data
  clearAll() {
    Object.values(this.KEYS).forEach(key => {
      this.remove(key);
    });
  },

  // === XP ===
  getXP() {
    return this.get(this.KEYS.XP, 0);
  },

  setXP(xp) {
    this.set(this.KEYS.XP, Math.max(0, xp));
  },

  addXP(amount) {
    const current = this.getXP();
    this.setXP(current + amount);
    return current + amount;
  },

  // === Hearts ===
  getHearts() {
    return this.get(this.KEYS.HEARTS, 5);
  },

  setHearts(hearts) {
    this.set(this.KEYS.HEARTS, Math.max(0, Math.min(5, hearts)));
  },

  loseHeart() {
    const current = this.getHearts();
    this.setHearts(current - 1);
    this.set(this.KEYS.LAST_HEART_REGEN, Date.now());
    return current - 1;
  },

  // Regenerate hearts (1 per 10 minutes)
  regenerateHearts() {
    const hearts = this.getHearts();
    if (hearts >= 5) return hearts;

    const lastRegen = this.get(this.KEYS.LAST_HEART_REGEN, Date.now());
    const now = Date.now();
    const elapsed = now - lastRegen;
    const minutesElapsed = Math.floor(elapsed / (1000 * 60));
    const heartsToAdd = Math.floor(minutesElapsed / 10);

    if (heartsToAdd > 0) {
      const newHearts = Math.min(5, hearts + heartsToAdd);
      this.setHearts(newHearts);
      this.set(this.KEYS.LAST_HEART_REGEN, now);
      return newHearts;
    }

    return hearts;
  },

  // === Streak ===
  getStreak() {
    return this.get(this.KEYS.STREAK, 0);
  },

  updateStreak() {
    const lastActivity = this.get(this.KEYS.LAST_ACTIVITY, null);
    const now = new Date();
    const today = now.toDateString();

    if (!lastActivity) {
      // First time
      this.set(this.KEYS.STREAK, 1);
      this.set(this.KEYS.LAST_ACTIVITY, today);
      return 1;
    }

    const lastDate = new Date(lastActivity);
    const lastDay = lastDate.toDateString();

    if (lastDay === today) {
      // Already counted today
      return this.getStreak();
    }

    // Check if yesterday
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();

    if (lastDay === yesterdayStr) {
      // Continue streak
      const newStreak = this.getStreak() + 1;
      this.set(this.KEYS.STREAK, newStreak);
      this.set(this.KEYS.LAST_ACTIVITY, today);
      return newStreak;
    } else {
      // Streak broken
      this.set(this.KEYS.STREAK, 1);
      this.set(this.KEYS.LAST_ACTIVITY, today);
      return 1;
    }
  },

  // === Badges ===
  getBadges() {
    return this.get(this.KEYS.BADGES, []);
  },

  addBadge(badgeId) {
    const badges = this.getBadges();
    if (!badges.includes(badgeId)) {
      badges.push(badgeId);
      this.set(this.KEYS.BADGES, badges);
      return true;
    }
    return false;
  },

  hasBadge(badgeId) {
    return this.getBadges().includes(badgeId);
  },

  // === Course Progress ===
  getCourseProgress(courseId) {
    const allProgress = this.get(this.KEYS.COURSE_PROGRESS, {});
    return allProgress[courseId] || { completedLessons: [], currentLesson: 0 };
  },

  setCourseProgress(courseId, progress) {
    const allProgress = this.get(this.KEYS.COURSE_PROGRESS, {});
    allProgress[courseId] = progress;
    this.set(this.KEYS.COURSE_PROGRESS, allProgress);
  },

  markLessonComplete(courseId, lessonIndex) {
    const progress = this.getCourseProgress(courseId);
    if (!progress.completedLessons.includes(lessonIndex)) {
      progress.completedLessons.push(lessonIndex);
    }
    progress.currentLesson = Math.max(progress.currentLesson, lessonIndex + 1);
    this.setCourseProgress(courseId, progress);
  },

  // === Settings ===
  getSettings() {
    return this.get(this.KEYS.SETTINGS, {
      theme: 'dark',
      accent: 'indigo',
      fontSize: 14,
      soundEnabled: true,
      reducedMotion: false
    });
  },

  getSetting(key, defaultValue = null) {
    const settings = this.getSettings();
    return settings.hasOwnProperty(key) ? settings[key] : defaultValue;
  },

  setSetting(key, value) {
    const settings = this.getSettings();
    settings[key] = value;
    this.set(this.KEYS.SETTINGS, settings);
  },

  // === Lesson State (for resuming) ===
  getLessonState() {
    return this.get(this.KEYS.LESSON_STATE, null);
  },

  setLessonState(state) {
    this.set(this.KEYS.LESSON_STATE, state);
  },

  clearLessonState() {
    this.remove(this.KEYS.LESSON_STATE);
  },

  // === Daily Challenges ===
  getDailyCompleted() {
    return this.get(this.KEYS.DAILY_COMPLETED, []);
  },

  markDailyComplete(dayIndex) {
    const completed = this.getDailyCompleted();
    if (!completed.includes(dayIndex)) {
      completed.push(dayIndex);
      this.set(this.KEYS.DAILY_COMPLETED, completed);
    }
  },

  // === Code Saves (sandbox) ===
  getCodeSave(key) {
    const saves = this.get(this.KEYS.CODE_SAVES, {});
    return saves[key] || '';
  },

  setCodeSave(key, code) {
    const saves = this.get(this.KEYS.CODE_SAVES, {});
    saves[key] = code;
    this.set(this.KEYS.CODE_SAVES, saves);
  },

  // === Export/Import ===
  exportData() {
    const data = {};
    Object.values(this.KEYS).forEach(key => {
      const value = localStorage.getItem(key);
      if (value) data[key] = value;
    });
    return JSON.stringify(data, null, 2);
  },

  importData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      Object.entries(data).forEach(([key, value]) => {
        localStorage.setItem(key, value);
      });
      return true;
    } catch (e) {
      console.error('Import error:', e);
      return false;
    }
  }
};

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
  Storage.regenerateHearts();
});

// Alias for backward compatibility
const Storage = AppStorage;
