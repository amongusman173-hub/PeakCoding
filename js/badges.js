// badges.js — Badge system and milestone checker

const Badges = {
  // Badge catalog
  CATALOG: [
    { id: 'first_lesson', name: 'First Steps', icon: '🎯', description: 'Complete your first lesson', check: () => Storage.getXP() >= 10 },
    { id: 'streak_3', name: '3-Day Streak', icon: '🔥', description: 'Maintain a 3-day streak', check: () => Storage.getStreak() >= 3 },
    { id: 'streak_7', name: 'Week Warrior', icon: '⚡', description: 'Maintain a 7-day streak', check: () => Storage.getStreak() >= 7 },
    { id: 'streak_30', name: 'Monthly Master', icon: '💎', description: 'Maintain a 30-day streak', check: () => Storage.getStreak() >= 30 },
    { id: 'xp_100', name: 'Century', icon: '💯', description: 'Earn 100 XP', check: () => Storage.getXP() >= 100 },
    { id: 'xp_500', name: 'Half Grand', icon: '🌟', description: 'Earn 500 XP', check: () => Storage.getXP() >= 500 },
    { id: 'xp_1000', name: 'Millennium', icon: '🏆', description: 'Earn 1000 XP', check: () => Storage.getXP() >= 1000 },
    { id: 'xp_2500', name: 'Legend', icon: '👑', description: 'Earn 2500 XP', check: () => Storage.getXP() >= 2500 },
    { id: 'level_3', name: 'Apprentice', icon: '📚', description: 'Reach level 3', check: () => Levels.computeLevel(Storage.getXP()).level >= 3 },
    { id: 'level_5', name: 'Advanced Coder', icon: '🚀', description: 'Reach level 5', check: () => Levels.computeLevel(Storage.getXP()).level >= 5 },
    { id: 'level_7', name: 'Master Coder', icon: '🎓', description: 'Reach level 7', check: () => Levels.computeLevel(Storage.getXP()).level >= 7 },
    { id: 'python_complete', name: 'Python Pro', icon: '🐍', description: 'Complete Python course', check: () => {
      const progress = Storage.getCourseProgress('python');
      return progress.completedLessons.length >= 50;
    }},
    { id: 'js_complete', name: 'JavaScript Ninja', icon: '⚡', description: 'Complete JavaScript course', check: () => {
      const progress = Storage.getCourseProgress('javascript');
      return progress.completedLessons.length >= 50;
    }},
    { id: 'html_complete', name: 'HTML Hero', icon: '🌐', description: 'Complete HTML course', check: () => {
      const progress = Storage.getCourseProgress('html');
      return progress.completedLessons.length >= 30;
    }},
    { id: 'css_complete', name: 'CSS Wizard', icon: '🎨', description: 'Complete CSS course', check: () => {
      const progress = Storage.getCourseProgress('css');
      return progress.completedLessons.length >= 30;
    }},
    { id: 'logic_complete', name: 'Logic Master', icon: '🔌', description: 'Complete Logic Gates course', check: () => {
      const progress = Storage.getCourseProgress('logic-gates');
      return progress.completedLessons.length >= 20;
    }},
    { id: 'challenge_10', name: 'Challenge Seeker', icon: '🎯', description: 'Complete 10 challenges', check: () => {
      const progress = Storage.getCourseProgress('challenges');
      return progress.completedLessons.length >= 10;
    }},
    { id: 'daily_7', name: 'Daily Devotee', icon: '📅', description: 'Complete 7 daily challenges', check: () => Storage.getDailyCompleted().length >= 7 },
    { id: 'daily_30', name: 'Daily Legend', icon: '🗓️', description: 'Complete 30 daily challenges', check: () => Storage.getDailyCompleted().length >= 30 },
    { id: 'perfect_lesson', name: 'Perfectionist', icon: '✨', description: 'Complete a lesson without losing hearts', check: () => false } // Checked manually
  ],

  // Check for new badges
  checkBadges() {
    const newBadges = [];
    
    this.CATALOG.forEach(badge => {
      if (!Storage.hasBadge(badge.id) && badge.check()) {
        if (Storage.addBadge(badge.id)) {
          newBadges.push(badge);
        }
      }
    });
    
    return newBadges;
  },

  // Get badge by ID
  getBadge(id) {
    return this.CATALOG.find(b => b.id === id);
  },

  // Get all earned badges
  getEarnedBadges() {
    const earned = Storage.getBadges();
    return this.CATALOG.filter(b => earned.includes(b.id));
  },

  // Get progress (earned / total)
  getProgress() {
    return {
      earned: Storage.getBadges().length,
      total: this.CATALOG.length
    };
  }
};
