export interface Lesson {
  id: string;
  title: string;
  description: string;
  initialCode: string;
  solutionCode: string; // Simplified validation
  hint: string;
  language: 'html' | 'css' | 'javascript' | 'python';
  instruction: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  duration: string;
  icon: string;
  lessons: Lesson[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  level: string;
  tags: string[];
}

export interface UserProgress {
  completedLessons: string[]; // Array of lesson IDs
  completedCourses: string[]; // Array of course IDs
  badges: Badge[];
  streak: number;
  lastLoginDate: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earnedAt?: string;
}

export enum ViewState {
  HOME,
  COURSES,
  LESSON,
  PROJECTS,
  DASHBOARD,
  LOGIN
}