import { create } from 'zustand';
import { UserProgress, Certificate } from '@/types';
import { useLessonsStore } from './lessonsStore';

// Initial mock certificates
const initialCertificates: Certificate[] = [
  {
    id: 'cert-1',
    userId: 'user-1',
    lessonId: 'credit-intro',
    lessonTitle: 'Understanding Credit',
    categoryId: 'credit',
    categoryName: 'Understanding Credit & Debt',
    categoryColor: '#EC4899',
    score: 85,
    dateEarned: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'cert-2',
    userId: 'user-1',
    lessonId: 'financial-goals',
    lessonTitle: 'Setting Financial Goals',
    categoryId: 'saving',
    categoryName: 'Saving & Investing',
    categoryColor: '#10B981',
    score: 92,
    dateEarned: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Initial progress data
const initialProgress: UserProgress = {
  userId: 'user-1',
  lessonsStarted: ['banking-basics', 'credit-intro', 'financial-goals', 'debt-management', 'investing-basics', 'online-safety'],
  lessonsCompleted: ['credit-intro', 'financial-goals'],
  assessmentsCompleted: ['credit-intro', 'financial-goals'],
  certificates: initialCertificates,
  bookmarkedLessons: ['financial-goals'],
  downloadedLessons: [],
  categoryProgress: {
    'banking': 30,
    'credit': 45,
    'saving': 60,
    'taxes': 0,
    'career': 0,
    'consumer': 0,
    'economic': 0,
    'entrepreneurship': 0,
    'safety': 10
  },
  streakDays: 12,
  lastActiveDate: new Date().toISOString()
};

interface ProgressState {
  userProgress: UserProgress;
  isLoading: boolean;
  error: string | null;
  
  // Computed properties for easy access
  overallProgress: number;
  lessonsCompleted: number;
  assessmentsCompleted: number;
  streakDays: number;
  certificates: Certificate[];
  
  // Methods
  getCurrentCategoryProgress: (categoryId: string) => number;
  getCategoryProgress: (categoryId: string) => number;
  getCategoryCompletedCount: (categoryId: string) => number;
  updateLessonProgress: (lessonId: string, progress: number) => void;
  updateLessonCompletion: (lessonId: string) => void;
  completeAssessment: (lessonId: string, score: number) => void;
  getCertificateById: (lessonId: string) => Certificate | undefined;
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  userProgress: initialProgress,
  isLoading: false,
  error: null,
  
  // Computed properties
  get overallProgress() {
    const { userProgress } = get();
    const categoryProgress = Object.values(userProgress.categoryProgress);
    
    if (categoryProgress.length === 0) return 0;
    
    return Math.round(
      categoryProgress.reduce((sum, progress) => sum + progress, 0) / categoryProgress.length
    );
  },
  
  get lessonsCompleted() {
    return get().userProgress.lessonsCompleted.length;
  },
  
  get assessmentsCompleted() {
    return get().userProgress.assessmentsCompleted.length;
  },
  
  get streakDays() {
    return get().userProgress.streakDays;
  },
  
  get certificates() {
    return get().userProgress.certificates;
  },
  
  get currentCategoryProgress() {
    const { getCurrentLessonAndCategory } = useLessonsStore.getState();
    const currentLesson = getCurrentLessonAndCategory();
    
    if (!currentLesson) return 0;
    
    return get().getCategoryProgress(currentLesson.categoryId);
  },
  
  getCurrentCategoryProgress: (categoryId: string) => {
    return get().userProgress.categoryProgress[categoryId] || 0;
  },
  
  getCategoryProgress: (categoryId: string) => {
    return get().userProgress.categoryProgress[categoryId] || 0;
  },
  
  getCategoryCompletedCount: (categoryId: string) => {
    const { userProgress } = get();
    const { getLessonsByCategory } = useLessonsStore.getState();
    
    const categoryLessons = getLessonsByCategory(categoryId);
    const completedLessons = categoryLessons.filter(lesson => 
      userProgress.lessonsCompleted.includes(lesson.id)
    );
    
    return completedLessons.length;
  },
  
  updateLessonProgress: (lessonId: string, progress: number) => {
    const { userProgress } = get();
    const { getLessonById, updateLessonProgress } = useLessonsStore.getState();
    
    const lesson = getLessonById(lessonId);
    if (!lesson) return;
    
    // Update in lessons store
    updateLessonProgress(lessonId, progress);
    
    // Add to lessons started if not already there
    if (!userProgress.lessonsStarted.includes(lessonId)) {
      set(state => ({
        userProgress: {
          ...state.userProgress,
          lessonsStarted: [...state.userProgress.lessonsStarted, lessonId]
        }
      }));
    }
    
    // Recalculate category progress
    get().recalculateCategoryProgress(lesson.categoryId);
  },
  
  updateLessonCompletion: (lessonId: string) => {
    const { userProgress } = get();
    const { getLessonById, markLessonCompleted } = useLessonsStore.getState();
    
    const lesson = getLessonById(lessonId);
    if (!lesson) return;
    
    // Update lesson completion in lessons store
    markLessonCompleted(lessonId);
    
    // Add to lessons completed if not already there
    if (!userProgress.lessonsCompleted.includes(lessonId)) {
      set(state => ({
        userProgress: {
          ...state.userProgress,
          lessonsCompleted: [...state.userProgress.lessonsCompleted, lessonId]
        }
      }));
    }
    
    // Recalculate category progress
    get().recalculateCategoryProgress(lesson.categoryId);
  },
  
  completeAssessment: (lessonId: string, score: number) => {
    const { userProgress } = get();
    const { getLessonById } = useLessonsStore.getState();
    
    const lesson = getLessonById(lessonId);
    if (!lesson) return;
    
    // Add to assessments completed if not already there and score is passing (≥70%)
    if (score >= 70 && !userProgress.assessmentsCompleted.includes(lessonId)) {
      set(state => ({
        userProgress: {
          ...state.userProgress,
          assessmentsCompleted: [...state.userProgress.assessmentsCompleted, lessonId]
        }
      }));
      
      // Create a certificate for the completed assessment
      const { getCategoryById } = useLessonsStore.getState();
      const category = getCategoryById(lesson.categoryId);
      
      if (category) {
        const newCertificate: Certificate = {
          id: `cert-${Date.now()}`,
          userId: userProgress.userId,
          lessonId,
          lessonTitle: lesson.title,
          categoryId: lesson.categoryId,
          categoryName: category.name,
          categoryColor: category.color,
          score,
          dateEarned: new Date().toISOString()
        };
        
        set(state => ({
          userProgress: {
            ...state.userProgress,
            certificates: [...state.userProgress.certificates, newCertificate]
          }
        }));
      }
    }
    
    // Mark the lesson as completed if it's not already
    if (!userProgress.lessonsCompleted.includes(lessonId)) {
      get().updateLessonCompletion(lessonId);
    }
  },
  
  recalculateCategoryProgress: (categoryId: string) => {
    const { getLessonsByCategory } = useLessonsStore.getState();
    const { userProgress } = get();
    
    const categoryLessons = getLessonsByCategory(categoryId);
    
    if (categoryLessons.length === 0) return;
    
    const completedCount = categoryLessons.filter(lesson => 
      userProgress.lessonsCompleted.includes(lesson.id)
    ).length;
    
    const inProgressTotal = categoryLessons
      .filter(lesson => 
        !userProgress.lessonsCompleted.includes(lesson.id) && 
        userProgress.lessonsStarted.includes(lesson.id)
      )
      .reduce((sum, lesson) => sum + (lesson.progress || 0), 0);
    
    const inProgressContribution = inProgressTotal / (categoryLessons.length * 100);
    const completedContribution = completedCount / categoryLessons.length;
    
    const totalProgress = Math.round((completedContribution + inProgressContribution) * 100);
    
    set(state => ({
      userProgress: {
        ...state.userProgress,
        categoryProgress: {
          ...state.userProgress.categoryProgress,
          [categoryId]: totalProgress
        }
      }
    }));
  },
  
  getCertificateById: (lessonId: string) => {
    return get().userProgress.certificates.find(cert => cert.lessonId === lessonId);
  }
}));