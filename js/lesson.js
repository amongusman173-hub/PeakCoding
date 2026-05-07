// lesson.js — Lesson player state machine

const LessonPlayer = {
  currentLesson: null,
  currentExerciseIndex: 0,
  hearts: 5,
  earnedXP: 0,
  hintsUsed: 0,
  perfectRun: true,

  // Start a lesson
  start(lesson) {
    this.currentLesson = lesson;
    this.currentExerciseIndex = 0;
    this.hearts = Storage.getHearts();
    this.earnedXP = 0;
    this.hintsUsed = 0;
    this.perfectRun = true;

    // Update streak
    Storage.updateStreak();
  },

  // Get current exercise
  getCurrentExercise() {
    if (!this.currentLesson) return null;
    return this.currentLesson.exercises[this.currentExerciseIndex];
  },

  // Check if lesson is complete
  isComplete() {
    return this.currentExerciseIndex >= this.currentLesson.exercises.length;
  },

  // Handle correct answer
  onCorrect() {
    const xpGain = 10;
    this.earnedXP += xpGain;
    Storage.addXP(xpGain);

    // Check for level up
    const oldLevel = Levels.computeLevel(Storage.getXP() - xpGain);
    const newLevel = Levels.computeLevel(Storage.getXP());
    
    if (newLevel.level > oldLevel.level) {
      setTimeout(() => {
        VFX.showLevelUp(newLevel);
      }, 500);
    }

    // Check for badges
    const newBadges = Badges.checkBadges();
    newBadges.forEach((badge, index) => {
      setTimeout(() => {
        VFX.showBadge(badge);
      }, 1000 + index * 3500);
    });

    // Move to next exercise
    this.currentExerciseIndex++;

    return {
      correct: true,
      xpGained: xpGain,
      levelUp: newLevel.level > oldLevel.level ? newLevel : null,
      badges: newBadges
    };
  },

  // Handle wrong answer
  onWrong() {
    this.perfectRun = false;
    
    // Lose heart
    const newHearts = Storage.loseHeart();
    this.hearts = newHearts;

    // Screen shake
    VFX.screenShake();

    // Check if out of hearts
    if (newHearts <= 0) {
      return {
        correct: false,
        gameOver: true
      };
    }

    return {
      correct: false,
      gameOver: false,
      heartsRemaining: newHearts
    };
  },

  // Use hint
  useHint() {
    this.hintsUsed++;
    this.perfectRun = false;
    
    const exercise = this.getCurrentExercise();
    return exercise.hint || 'No hint available for this exercise.';
  },

  // Skip exercise
  skip() {
    this.perfectRun = false;
    this.currentExerciseIndex++;
  },

  // Complete lesson
  complete(courseId, lessonIndex) {
    // Mark lesson as complete
    Storage.markLessonComplete(courseId, lessonIndex);

    // Bonus XP for perfect run
    if (this.perfectRun) {
      const bonusXP = 20;
      Storage.addXP(bonusXP);
      this.earnedXP += bonusXP;

      // Check for perfectionist badge
      if (Storage.addBadge('perfect_lesson')) {
        const badge = Badges.getBadge('perfect_lesson');
        setTimeout(() => VFX.showBadge(badge), 500);
      }
    }

    // Check badges again
    const newBadges = Badges.checkBadges();
    newBadges.forEach((badge, index) => {
      setTimeout(() => {
        VFX.showBadge(badge);
      }, 1000 + index * 3500);
    });

    return {
      totalXP: this.earnedXP,
      perfectRun: this.perfectRun,
      hintsUsed: this.hintsUsed,
      badges: newBadges
    };
  },

  // Get progress
  getProgress() {
    if (!this.currentLesson) return 0;
    return this.currentExerciseIndex / this.currentLesson.exercises.length;
  }
};
