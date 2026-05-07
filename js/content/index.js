// index.js — Content registry (all courses, challenges, daily challenges, paths)

const ContentRegistry = {
  courses: [],
  challenges: [],
  dailyChallenges: [],
  paths: [],

  init() {
    // Register courses
    this.courses = [
      PythonCourse,
      JavaScriptCourse,
      HTMLCourse,
      CSSCourse,
      LuaCourse,
      LogicGatesCourse
    ];

    // Register challenges
    this.challenges = ChallengesList;

    // Register daily challenges
    this.dailyChallenges = DailyChallengesList;

    // Register paths
    this.paths = LearningPaths;
  },

  getCourse(id) {
    return this.courses.find(c => c.id === id);
  },

  getChallenge(id) {
    return this.challenges.find(c => c.id === id);
  },

  getDailyChallenge(index) {
    return this.dailyChallenges[index % this.dailyChallenges.length];
  },

  getPath(id) {
    return this.paths.find(p => p.id === id);
  },

  // Get today's daily challenge
  getTodaysDailyChallenge() {
    const daysSinceEpoch = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    return this.getDailyChallenge(daysSinceEpoch);
  },

  // Get daily challenge for specific language
  getDailyChallengeForLanguage(language) {
    const filtered = this.dailyChallenges.filter(c => c.language === language);
    if (filtered.length === 0) return this.getTodaysDailyChallenge();
    
    const daysSinceEpoch = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    return filtered[daysSinceEpoch % filtered.length];
  }
};

// Initialize on load
if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    ContentRegistry.init();
  });
}
