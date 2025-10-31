import { create } from 'zustand';
import { Analytics } from '../types';
import { mockAnalytics } from '../data/mockData';

interface AnalyticsState {
  analytics: Analytics | null;
  isLoading: boolean;
  error: string | null;
  
  fetchAnalytics: (userId: string) => Promise<void>;
  updateAnalyticsAfterQuiz: (subjectId: string, score: number, timeSpent: number) => Promise<void>;
  incrementStreak: () => Promise<void>;
}

export const useAnalyticsStore = create<AnalyticsState>((set, get) => ({
  analytics: null,
  isLoading: false,
  error: null,
  
  fetchAnalytics: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, we'll use mock data
      set({ analytics: mockAnalytics, isLoading: false });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to fetch analytics', 
        isLoading: false 
      });
    }
  },
  
  updateAnalyticsAfterQuiz: async (subjectId, score, timeSpent) => {
    const { analytics } = get();
    if (!analytics) return;
    
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const subjectData = analytics.subjects[subjectId] || {
        lessonsCompleted: 0,
        quizScores: [],
        averageScore: 0,
        timeSpent: 0
      };
      
      // Add new quiz score
      const newQuizScores = [...subjectData.quizScores, score];
      
      // Calculate new average
      const newAverage = newQuizScores.reduce((sum, s) => sum + s, 0) / newQuizScores.length;
      
      // Update subject data
      const updatedSubjectData = {
        lessonsCompleted: subjectData.lessonsCompleted + 1,
        quizScores: newQuizScores,
        averageScore: Math.round(newAverage),
        timeSpent: subjectData.timeSpent + timeSpent
      };
      
      // Update weekly activity for today
      const today = new Date().toISOString().split('T')[0];
      const currentActivity = analytics.weeklyActivity[today] || 0;
      
      set({
        analytics: {
          ...analytics,
          subjects: {
            ...analytics.subjects,
            [subjectId]: updatedSubjectData
          },
          weeklyActivity: {
            ...analytics.weeklyActivity,
            [today]: currentActivity + 1
          },
          totalLessonsCompleted: analytics.totalLessonsCompleted + 1
        },
        isLoading: false
      });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to update analytics', 
        isLoading: false 
      });
    }
  },
  
  incrementStreak: async () => {
    const { analytics } = get();
    if (!analytics) return;
    
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 500));
      
      set({
        analytics: {
          ...analytics,
          streakDays: analytics.streakDays + 1
        },
        isLoading: false
      });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to update streak', 
        isLoading: false 
      });
    }
  }
}));