import { UserProgress, Badge } from '../types';
import { BADGES } from '../constants';

const STORAGE_KEY = 'codestarter_progress_v1';

const INITIAL_PROGRESS: UserProgress = {
  completedLessons: [],
  completedCourses: [],
  badges: [],
  streak: 1,
  lastLoginDate: new Date().toISOString()
};

export const getProgress = (): UserProgress => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return INITIAL_PROGRESS;
    return JSON.parse(stored);
  } catch (e) {
    console.warn("Storage access failed:", e);
    return INITIAL_PROGRESS;
  }
};

export const saveProgress = (progress: UserProgress) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.warn("Failed to save progress:", e);
  }
};

export const completeLesson = (lessonId: string): UserProgress => {
  const current = getProgress();
  if (!current.completedLessons.includes(lessonId)) {
    const updated = {
      ...current,
      completedLessons: [...current.completedLessons, lessonId]
    };
    
    // Check for "First Code" badge
    if (updated.completedLessons.length === 1) {
       const badge = BADGES.find(b => b.id === 'b1');
       if (badge && !updated.badges.find(b => b.id === 'b1')) {
         updated.badges.push({ ...badge, earnedAt: new Date().toISOString() });
       }
    }
    
    saveProgress(updated);
    return updated;
  }
  return current;
};