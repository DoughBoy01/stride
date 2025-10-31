import { create } from 'zustand';
import { Lesson, Subject, Quiz } from '../types';
import { mockLessons, mockSubjects, mockQuizzes } from '../data/mockData';

interface LessonState {
  lessons: Lesson[];
  subjects: Subject[];
  quizzes: Quiz[];
  isLoading: boolean;
  error: string | null;
  
  // Lesson actions
  fetchLessons: () => Promise<void>;
  fetchUpcomingLessons: () => Promise<Lesson[]>;
  fetchLessonById: (id: string) => Promise<Lesson | undefined>;
  completeLessonById: (id: string, score?: number) => Promise<void>;
  
  // Subject actions
  fetchSubjects: () => Promise<void>;
  fetchSubjectById: (id: string) => Promise<Subject | undefined>;
  
  // Quiz actions
  fetchQuizByLessonId: (lessonId: string) => Promise<Quiz | undefined>;
  submitQuizAnswers: (quizId: string, answers: Record<string, string | string[]>) => Promise<number>;
}

export const useLessonStore = create<LessonState>((set, get) => ({
  lessons: [],
  subjects: [],
  quizzes: [],
  isLoading: false,
  error: null,
  
  fetchLessons: async () => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      set({ lessons: mockLessons, isLoading: false });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to fetch lessons', 
        isLoading: false 
      });
    }
  },
  
  fetchUpcomingLessons: async () => {
    const { lessons } = get();
    return lessons.filter(lesson => lesson.status === 'upcoming');
  },
  
  fetchLessonById: async (id) => {
    const { lessons } = get();
    return lessons.find(lesson => lesson.id === id);
  },
  
  completeLessonById: async (id, score) => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      set(state => ({
        lessons: state.lessons.map(lesson => 
          lesson.id === id 
            ? { 
                ...lesson, 
                status: 'completed', 
                completed: new Date().toISOString(),
                progress: 100,
                quizScore: score || lesson.quizScore
              } 
            : lesson
        ),
        isLoading: false
      }));
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to complete lesson', 
        isLoading: false 
      });
    }
  },
  
  fetchSubjects: async () => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      set({ subjects: mockSubjects, isLoading: false });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to fetch subjects', 
        isLoading: false 
      });
    }
  },
  
  fetchSubjectById: async (id) => {
    const { subjects } = get();
    return subjects.find(subject => subject.id === id);
  },
  
  fetchQuizByLessonId: async (lessonId) => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const quiz = mockQuizzes.find(quiz => quiz.lessonId === lessonId);
      set({ isLoading: false });
      return quiz;
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to fetch quiz', 
        isLoading: false 
      });
    }
  },
  
  submitQuizAnswers: async (quizId, answers) => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Find the quiz
      const quiz = mockQuizzes.find(q => q.id === quizId);
      if (!quiz) throw new Error('Quiz not found');
      
      // Calculate score
      let correctAnswers = 0;
      
      quiz.questions.forEach(question => {
        const userAnswer = answers[question.id];
        if (Array.isArray(question.correctAnswer)) {
          if (Array.isArray(userAnswer) && 
              question.correctAnswer.length === userAnswer.length && 
              question.correctAnswer.every(a => userAnswer.includes(a))) {
            correctAnswers++;
          }
        } else {
          if (userAnswer === question.correctAnswer) {
            correctAnswers++;
          }
        }
      });
      
      const score = Math.round((correctAnswers / quiz.questions.length) * 100);
      
      // Update quiz in store
      set(state => ({
        quizzes: state.quizzes.map(q => 
          q.id === quizId 
            ? { 
                ...q, 
                completed: true, 
                completedAt: new Date().toISOString(),
                userScore: score
              } 
            : q
        ),
        isLoading: false
      }));
      
      return score;
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to submit quiz', 
        isLoading: false 
      });
      return 0;
    }
  },
}));