export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  lessonCount: number;
}

export interface Lesson {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  duration: number;
  lessonNumber?: number;
  contentType: 'audio' | 'video';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  progress?: number; // 0-100
  completed?: boolean;
  dateCompleted?: string;
  bookmarked?: boolean;
  downloadAvailable?: boolean;
  isDownloaded?: boolean;
  categoryColor?: string; // For UI purposes
  categoryName?: string; // For UI purposes
}

export interface LessonContent {
  lessonId: string;
  videoUrl?: string;
  audioUrl?: string;
  thumbnailUrl?: string;
  transcript?: string;
  keyPoints: string[];
  summary: string;
}

export interface Assessment {
  lessonId: string;
  questions: AssessmentQuestion[];
}

export interface AssessmentQuestion {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Certificate {
  id: string;
  userId: string;
  lessonId: string;
  lessonTitle: string;
  categoryId: string;
  categoryName: string;
  categoryColor: string;
  score: number;
  dateEarned: string;
}

export interface UserProgress {
  userId: string;
  lessonsStarted: string[]; // Lesson IDs
  lessonsCompleted: string[]; // Lesson IDs
  assessmentsCompleted: string[]; // Lesson IDs (assessment is per lesson)
  certificates: Certificate[];
  bookmarkedLessons: string[]; // Lesson IDs
  downloadedLessons: string[]; // Lesson IDs
  categoryProgress: {
    [categoryId: string]: number; // 0-100
  };
  streakDays: number;
  lastActiveDate: string;
}