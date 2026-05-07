// levels.js — Level system and XP thresholds

const Levels = {
  // Level definitions
  LEVELS: [
    { level: 1, name: 'Beginner', minXP: 0, color: '#94a3b8' },
    { level: 2, name: 'Novice', minXP: 100, color: '#10b981' },
    { level: 3, name: 'Apprentice', minXP: 300, color: '#3b82f6' },
    { level: 4, name: 'Intermediate', minXP: 600, color: '#8b5cf6' },
    { level: 5, name: 'Advanced', minXP: 1000, color: '#f59e0b' },
    { level: 6, name: 'Expert', minXP: 1500, color: '#ef4444' },
    { level: 7, name: 'Master', minXP: 2500, color: '#ec4899' }
  ],

  // Compute level from XP
  computeLevel(xp) {
    for (let i = this.LEVELS.length - 1; i >= 0; i--) {
      if (xp >= this.LEVELS[i].minXP) {
        return this.LEVELS[i];
      }
    }
    return this.LEVELS[0];
  },

  // Get next level info
  getNextLevel(currentLevel) {
    const index = this.LEVELS.findIndex(l => l.level === currentLevel);
    if (index < this.LEVELS.length - 1) {
      return this.LEVELS[index + 1];
    }
    return null;
  },

  // Calculate progress to next level (0-1)
  getProgressToNext(xp) {
    const current = this.computeLevel(xp);
    const next = this.getNextLevel(current.level);
    
    if (!next) return 1; // Max level
    
    const progress = (xp - current.minXP) / (next.minXP - current.minXP);
    return Math.min(1, Math.max(0, progress));
  },

  // Get XP needed for next level
  getXPToNext(xp) {
    const current = this.computeLevel(xp);
    const next = this.getNextLevel(current.level);
    
    if (!next) return 0;
    
    return next.minXP - xp;
  }
};
