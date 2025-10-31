import { Lesson, Subject, Quiz, Schedule, Analytics, Subscription, User, Notification } from '../types';

export const mockSubjects: Subject[] = [
  {
    id: 's1',
    name: 'Mathematics',
    icon: 'calculator',
    color: '#4F46E5',
    description: 'Algebra, geometry, and problem-solving',
    progress: 65,
    totalLessons: 30,
    completedLessons: 19,
  },
  {
    id: 's2',
    name: 'Science',
    icon: 'flask',
    color: '#10B981',
    description: 'Physics, chemistry, and biology',
    progress: 42,
    totalLessons: 28,
    completedLessons: 12,
  },
  {
    id: 's3',
    name: 'Language Arts',
    icon: 'book',
    color: '#EC4899',
    description: 'Reading, writing, and grammar',
    progress: 78,
    totalLessons: 25,
    completedLessons: 19,
  },
  {
    id: 's4',
    name: 'Social Studies',
    icon: 'globe',
    color: '#F59E0B',
    description: 'History, geography, and current events',
    progress: 55,
    totalLessons: 22,
    completedLessons: 12,
  },
];

export const mockLessons: Lesson[] = [
  {
    id: 'l1',
    title: 'Introduction to Algebra',
    subjectId: 's1',
    duration: 8,
    difficulty: 'beginner',
    status: 'upcoming',
    scheduledFor: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(), // Tomorrow
    progress: 0,
  },
  {
    id: 'l2',
    title: 'The Scientific Method',
    subjectId: 's2',
    duration: 7,
    difficulty: 'beginner',
    status: 'upcoming',
    scheduledFor: new Date(Date.now() + 1000 * 60 * 60 * 48).toISOString(), // Day after tomorrow
    progress: 0,
  },
  {
    id: 'l3',
    title: 'Essay Writing Techniques',
    subjectId: 's3',
    duration: 10,
    difficulty: 'intermediate',
    status: 'upcoming',
    scheduledFor: new Date(Date.now() + 1000 * 60 * 60 * 72).toISOString(), // 3 days from now
    progress: 0,
  },
  {
    id: 'l4',
    title: 'World War II Overview',
    subjectId: 's4',
    duration: 9,
    difficulty: 'intermediate',
    status: 'upcoming',
    scheduledFor: new Date(Date.now() + 1000 * 60 * 60 * 96).toISOString(), // 4 days from now
    progress: 0,
  },
  {
    id: 'l5',
    title: 'Geometry Fundamentals',
    subjectId: 's1',
    duration: 8,
    difficulty: 'intermediate',
    status: 'completed',
    scheduledFor: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // Yesterday
    completed: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    progress: 100,
    quizScore: 85,
  },
  {
    id: 'l6',
    title: 'Chemistry Basics',
    subjectId: 's2',
    duration: 8,
    difficulty: 'beginner',
    status: 'completed',
    scheduledFor: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    completed: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    progress: 100,
    quizScore: 92,
  },
];

export const mockQuizzes: Quiz[] = [
  {
    id: 'q1',
    lessonId: 'l1',
    questions: [
      {
        id: 'q1_1',
        text: 'What is the value of x in the equation 3x + 5 = 20?',
        type: 'multiple_choice',
        options: ['3', '5', '7', '15'],
        correctAnswer: '5',
        explanation: 'To solve this equation, subtract 5 from both sides to get 3x = 15, then divide by 3 to get x = 5.',
      },
      {
        id: 'q1_2',
        text: 'Which of the following is a linear equation?',
        type: 'multiple_choice',
        options: ['y = x²', 'y = 2x + 3', 'y = 1/x', 'y = √x'],
        correctAnswer: 'y = 2x + 3',
        explanation: 'A linear equation has a constant rate of change and can be written in the form y = mx + b.',
      },
      {
        id: 'q1_3',
        text: 'If y = 3x - 7, what is the value of y when x = 5?',
        type: 'multiple_choice',
        options: ['8', '10', '15', '22'],
        correctAnswer: '8',
        explanation: 'Substitute x = 5 into the equation: y = 3(5) - 7 = 15 - 7 = 8.',
      },
    ],
    totalScore: 100,
    completed: false,
  },
  {
    id: 'q2',
    lessonId: 'l2',
    questions: [
      {
        id: 'q2_1',
        text: 'What is the first step in the scientific method?',
        type: 'multiple_choice',
        options: ['Experiment', 'Conclusion', 'Question', 'Hypothesis'],
        correctAnswer: 'Question',
        explanation: 'The scientific method begins with asking a question about something you observe.',
      },
      {
        id: 'q2_2',
        text: 'A hypothesis must be:',
        type: 'multiple_choice',
        options: ['Proven', 'Testable', 'Complex', 'Lengthy'],
        correctAnswer: 'Testable',
        explanation: 'A hypothesis must be something that can be tested through experimentation.',
      },
      {
        id: 'q2_3',
        text: 'True or False: Scientists never change their hypotheses.',
        type: 'true_false',
        correctAnswer: 'false',
        explanation: 'Scientists often revise their hypotheses based on experimental results.',
      },
    ],
    totalScore: 100,
    completed: false,
  },
];

export const mockSchedules: Schedule[] = [
  {
    id: 'sch1',
    userId: '1',
    days: ['monday', 'wednesday', 'friday'],
    timeSlot: '07:30',
    subjects: ['s1', 's2', 's3', 's4'],
    active: true,
  },
  {
    id: 'sch2',
    userId: '1',
    days: ['tuesday', 'thursday'],
    timeSlot: '08:00',
    subjects: ['s1', 's4'],
    active: false,
  },
];

export const mockAnalytics: Analytics = {
  userId: '1',
  subjects: {
    's1': {
      lessonsCompleted: 8,
      quizScores: [85, 90, 75, 82, 88, 91, 84, 79],
      averageScore: 84,
      timeSpent: 68,
    },
    's2': {
      lessonsCompleted: 6,
      quizScores: [92, 88, 95, 76, 82, 90],
      averageScore: 87,
      timeSpent: 54,
    },
    's3': {
      lessonsCompleted: 5,
      quizScores: [78, 84, 91, 88, 76],
      averageScore: 83,
      timeSpent: 50,
    },
    's4': {
      lessonsCompleted: 4,
      quizScores: [82, 75, 89, 91],
      averageScore: 84,
      timeSpent: 38,
    },
  },
  weeklyActivity: {
    '2025-01-01': 2,
    '2025-01-02': 1,
    '2025-01-03': 1,
    '2025-01-04': 0,
    '2025-01-05': 1,
    '2025-01-06': 2,
    '2025-01-07': 1,
  },
  streakDays: 12,
  totalLessonsCompleted: 23,
};

export const mockSubscription: Subscription = {
  id: 'sub1',
  userId: '1',
  plan: 'premium',
  startDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(), // 30 days ago
  endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(), // 30 days from now
  status: 'active',
  autoRenew: true,
};

export const mockParentUser: User = {
  id: '101',
  name: 'Sarah Johnson',
  email: 'sarah.johnson@example.com',
  photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=250',
  role: 'parent',
  grade: 0,
  interests: [],
  childrenIds: ['1', '102'],
};

export const mockChildUser: User = {
  id: '102',
  name: 'Max Johnson',
  email: 'max.johnson@example.com',
  photoUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=250',
  role: 'student',
  grade: 6,
  interests: ['science', 'social'],
  parentId: '101',
};

export const mockNotifications: Notification[] = [
  {
    id: 'n1',
    userId: '1',
    title: 'Time for your Math lesson!',
    message: 'Your scheduled Algebra lesson is about to start in 5 minutes.',
    type: 'reminder',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 minutes ago
    action: {
      type: 'navigate',
      payload: '/lesson/l1',
    },
  },
  {
    id: 'n2',
    userId: '1',
    title: 'Achievement Unlocked!',
    message: 'Congratulations! You\'ve completed 5 science lessons.',
    type: 'achievement',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
  },
  {
    id: 'n3',
    userId: '1',
    title: 'Schedule Updated',
    message: 'Your learning schedule has been updated for next week.',
    type: 'schedule',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(), // 12 hours ago
    action: {
      type: 'navigate',
      payload: '/schedule',
    },
  },
  {
    id: 'n4',
    userId: '1',
    title: 'New Feature Available!',
    message: 'Try out our new interactive quizzes for enhanced learning.',
    type: 'update',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
  },
];