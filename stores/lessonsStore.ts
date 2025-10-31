import { create } from 'zustand';
import { Category, Lesson, Assessment, LessonContent } from '@/types';

const CATEGORIES: Category[] = [
  {
    id: 'banking',
    name: 'Banking & Financial Institutions',
    description: 'Learn about banking basics, financial planning, and understanding bank services',
    icon: 'calculator',
    color: '#4F46E5', // primary
    lessonCount: 9
  },
  {
    id: 'credit',
    name: 'Understanding Credit & Debt',
    description: 'Explore credit scores, loans, debt management, and responsible borrowing',
    icon: 'book',
    color: '#EC4899', // secondary
    lessonCount: 17
  },
  {
    id: 'saving',
    name: 'Saving & Investing',
    description: 'Discover strategies for saving money and investing for the future',
    icon: 'globe',
    color: '#10B981', // accent
    lessonCount: 9
  },
  {
    id: 'taxes',
    name: 'Understanding Taxes',
    description: 'Learn about different types of taxes and understanding income tax',
    icon: 'calculator',
    color: '#F59E0B', // warning
    lessonCount: 12
  },
  {
    id: 'career',
    name: 'Career & Salary',
    description: 'Develop skills for job searching, career advancement, and salary negotiation',
    icon: 'book',
    color: '#3B82F6', // info
    lessonCount: 6
  },
  {
    id: 'consumer',
    name: 'Consumer Awareness',
    description: 'Learn smart shopping practices and how to protect yourself as a consumer',
    icon: 'globe',
    color: '#6366F1', // indigo
    lessonCount: 6
  },
  {
    id: 'economic',
    name: 'Economic Awareness',
    description: 'Understand economic principles and how they impact your financial life',
    icon: 'globe',
    color: '#8B5CF6', // violet
    lessonCount: 2
  },
  {
    id: 'entrepreneurship',
    name: 'Entrepreneurship',
    description: 'Learn about starting a business and entrepreneurial skills',
    icon: 'book',
    color: '#D946EF', // fuchsia
    lessonCount: 4
  },
  {
    id: 'safety',
    name: 'Online Financial Safety',
    description: 'Protect yourself from scams and ensure your financial data is secure online',
    icon: 'calculator',
    color: '#EF4444', // error
    lessonCount: 12
  }
];

const LESSONS: Lesson[] = [
  // Banking lessons
  {
    id: 'banking-basics',
    categoryId: 'banking',
    title: 'Banking Basics',
    description: 'An introduction to banking services, account types, and how banks work.',
    duration: 5,
    lessonNumber: 1,
    contentType: 'video',
    difficulty: 'beginner',
    progress: 85,
  },
  {
    id: 'banking-safety',
    categoryId: 'banking',
    title: 'Banking Safety and Security',
    description: 'Learn how to keep your banking information secure and protect against fraud.',
    duration: 4,
    lessonNumber: 2,
    contentType: 'audio',
    difficulty: 'beginner',
    progress: 0,
  },
  {
    id: 'mortgages',
    categoryId: 'banking',
    title: 'Mortgages and Buying a Home',
    description: 'Understanding mortgage types, interest rates, and the home buying process.',
    duration: 8,
    lessonNumber: 3,
    contentType: 'video',
    difficulty: 'intermediate',
    progress: 0,
  },
  
  // Credit lessons
  {
    id: 'credit-intro',
    categoryId: 'credit',
    title: 'Understanding Credit',
    description: 'Learn what credit is and how it affects your financial life.',
    duration: 4,
    lessonNumber: 1,
    contentType: 'video',
    difficulty: 'beginner',
    progress: 100,
    completed: true,
    dateCompleted: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'debt-management',
    categoryId: 'credit',
    title: 'Debt Management',
    description: 'Strategies for managing debt effectively and reducing financial stress.',
    duration: 6,
    lessonNumber: 2,
    contentType: 'audio',
    difficulty: 'intermediate',
    progress: 45,
  },
  {
    id: 'credit-scores',
    categoryId: 'credit',
    title: 'Credit Scores and Reports',
    description: 'How credit scores are calculated and how to improve your score.',
    duration: 5,
    lessonNumber: 3,
    contentType: 'video',
    difficulty: 'intermediate',
    progress: 0,
  },
  
  // Saving lessons
  {
    id: 'financial-goals',
    categoryId: 'saving',
    title: 'Setting Financial Goals',
    description: 'Learn how to set SMART financial goals that motivate you to save.',
    duration: 4,
    lessonNumber: 1,
    contentType: 'video',
    difficulty: 'beginner',
    progress: 100,
    completed: true,
    dateCompleted: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    bookmarked: true,
  },
  {
    id: 'investing-basics',
    categoryId: 'saving',
    title: 'Introduction to Investing',
    description: 'Learn the basics of investing and different investment options.',
    duration: 7,
    lessonNumber: 2,
    contentType: 'video',
    difficulty: 'intermediate',
    progress: 65,
  },
  {
    id: 'interest-compound',
    categoryId: 'saving',
    title: 'Understanding Interest',
    description: 'Simple vs compound interest and how they affect your savings and investments.',
    duration: 5,
    lessonNumber: 3,
    contentType: 'audio',
    difficulty: 'intermediate',
    progress: 0,
  },
  
  // Taxes lessons
  {
    id: 'taxes-intro',
    categoryId: 'taxes',
    title: 'Introduction to Taxes',
    description: 'An overview of the tax system and why we pay taxes.',
    duration: 4,
    lessonNumber: 1,
    contentType: 'video',
    difficulty: 'beginner',
    progress: 0,
  },
  
  // Safety lessons
  {
    id: 'online-safety',
    categoryId: 'safety',
    title: 'Online Financial Safety Basics',
    description: 'Essential practices to keep your financial information safe online.',
    duration: 5,
    lessonNumber: 1,
    contentType: 'video',
    difficulty: 'beginner',
    progress: 25,
  },
];

const ASSESSMENTS: Assessment[] = [
  {
    lessonId: 'banking-basics',
    questions: [
      {
        id: 'bb-q1',
        text: 'Which of the following is typically NOT a service provided by banks?',
        options: [
          'Checking accounts',
          'Stock market guarantees',
          'Savings accounts',
          'Personal loans'
        ],
        correctAnswer: 'Stock market guarantees',
        explanation: 'Banks do not provide guarantees for stock market investments. Investments are subject to market risks and banks typically do not insure against investment losses.'
      },
      {
        id: 'bb-q2',
        text: 'What is the main difference between a checking account and a savings account?',
        options: [
          'Checking accounts earn more interest',
          'Savings accounts are designed for frequent transactions',
          'Checking accounts are designed for frequent transactions',
          'Savings accounts don\'t allow withdrawals'
        ],
        correctAnswer: 'Checking accounts are designed for frequent transactions',
        explanation: 'Checking accounts are designed for everyday transactions with easy access to funds, while savings accounts are meant for saving money and typically earn higher interest but may have transaction limitations.'
      },
      {
        id: 'bb-q3',
        text: 'What does FDIC insurance protect?',
        options: [
          'Stock market investments',
          'Bank deposits up to certain limits',
          'Credit card fraud',
          'Personal property'
        ],
        correctAnswer: 'Bank deposits up to certain limits',
        explanation: 'The Federal Deposit Insurance Corporation (FDIC) insures deposits in member banks up to $250,000 per depositor, per bank, for each account ownership category.'
      },
      {
        id: 'bb-q4',
        text: 'What is typically required to open a bank account?',
        options: [
          'A high credit score',
          'A large initial deposit',
          'Valid identification and personal information',
          'A college degree'
        ],
        correctAnswer: 'Valid identification and personal information',
        explanation: 'To open a bank account, you typically need valid identification (such as a driver\'s license or passport) and personal information like your Social Security number, date of birth, and address.'
      },
      {
        id: 'bb-q5',
        text: 'Which banking feature allows automatic payments to be withdrawn from your account on a regular schedule?',
        options: [
          'Overdraft protection',
          'Online banking',
          'Automatic transfers',
          'ATM access'
        ],
        correctAnswer: 'Automatic transfers',
        explanation: 'Automatic transfers (also called recurring transfers or automatic payments) allow you to set up regular payments that are automatically withdrawn from your account on a schedule you specify.'
      }
    ]
  },
  {
    lessonId: 'credit-intro',
    questions: [
      {
        id: 'ci-q1',
        text: 'What is credit?',
        options: [
          'Money you save in a bank',
          'The ability to borrow money with the agreement to pay it back later',
          'An investment in the stock market',
          'A tax deduction'
        ],
        correctAnswer: 'The ability to borrow money with the agreement to pay it back later',
        explanation: "Credit is the ability to borrow money or access goods or services with the understanding that you'll pay later. It's based on trust that you will repay what you borrowed."
      },
      {
        id: 'ci-q2',
        text: 'Which of the following is NOT a common form of credit?',
        options: [
          'Credit cards',
          'Debit cards',
          'Mortgages',
          'Student loans'
        ],
        correctAnswer: 'Debit cards',
        explanation: 'Debit cards are not a form of credit. They allow you to spend money that you already have in your bank account, whereas credit cards allow you to borrow money up to a certain limit.'
      },
      {
        id: 'ci-q3',
        text: 'What is APR?',
        options: [
          'Annual Percentage Rate - the yearly interest rate charged for borrowing',
          'Automated Payment Return - a refund of overpaid interest',
          'Account Payment Record - a history of your payments',
          'Average Principal Reduction - how quickly you pay down loans'
        ],
        correctAnswer: 'Annual Percentage Rate - the yearly interest rate charged for borrowing',
        explanation: 'APR (Annual Percentage Rate) is the yearly interest rate charged when you borrow money. It includes both the interest rate and sometimes additional fees, expressed as a percentage.'
      },
      {
        id: 'ci-q4',
        text: 'What typically happens if you miss credit card payments?',
        options: [
          'Nothing, as long as you pay eventually',
          'Your credit limit is automatically increased',
          'You may be charged late fees and it can negatively affect your credit score',
          'Your card is immediately canceled'
        ],
        correctAnswer: 'You may be charged late fees and it can negatively affect your credit score',
        explanation: 'Missing credit card payments typically results in late fees, increased interest rates, and negative marks on your credit report, which can lower your credit score.'
      },
      {
        id: 'ci-q5',
        text: 'Why is it important to review your credit report regularly?',
        options: [
          'To see if you qualify for more credit cards',
          'To check for errors and potential identity theft',
          'It\'s not important unless you\'re applying for a loan',
          'To calculate your net worth'
        ],
        correctAnswer: 'To check for errors and potential identity theft',
        explanation: 'Regularly reviewing your credit report is important to check for errors, signs of fraud or identity theft, and to keep track of your credit standing. Errors can negatively impact your credit score.'
      }
    ]
  },
  {
    lessonId: 'financial-goals',
    questions: [
      {
        id: 'fg-q1',
        text: 'What does the "S" in SMART goals stand for?',
        options: [
          'Simple',
          'Specific',
          'Strategic',
          'Sustainable'
        ],
        correctAnswer: 'Specific',
        explanation: 'In SMART goals, "S" stands for Specific. This means the goal should be well-defined and clear about what you want to accomplish.'
      },
      {
        id: 'fg-q2',
        text: 'Which of the following is an example of a specific financial goal?',
        options: [
          'Save more money',
          'Improve my finances',
          'Save $5,000 for a down payment on a car',
          'Be better with credit cards'
        ],
        correctAnswer: 'Save $5,000 for a down payment on a car',
        explanation: '"Save $5,000 for a down payment on a car" is specific because it states exactly what you want to achieve (save $5,000) and why (for a car down payment).'
      },
      {
        id: 'fg-q3',
        text: 'What type of financial goals would paying off a specific debt be categorized as?',
        options: [
          'Long-term goal',
          'Short-term goal',
          'Mid-term goal',
          'It depends on the amount of debt'
        ],
        correctAnswer: 'It depends on the amount of debt',
        explanation: 'The categorization of debt repayment goals depends on the amount and type of debt. Small debts might be short-term goals (under 1 year), while larger debts like mortgages would be long-term goals (5+ years).'
      },
      {
        id: 'fg-q4',
        text: 'Why is it important to write down your financial goals?',
        options: [
          'It\'s not important as long as you remember them',
          'To show other people your plans',
          'Writing them down increases your commitment and clarity',
          'Banks require written goals for loans'
        ],
        correctAnswer: 'Writing them down increases your commitment and clarity',
        explanation: 'Writing down goals helps clarify exactly what you want to achieve, increases your commitment to them, and allows you to track progress more effectively.'
      },
      {
        id: 'fg-q5',
        text: 'What is a good strategy for achieving multiple financial goals simultaneously?',
        options: [
          'Focus all resources on one goal at a time',
          'Prioritize goals and allocate resources based on importance and timeline',
          'Only set one financial goal at a time',
          'Borrow money to achieve all goals immediately'
        ],
        correctAnswer: 'Prioritize goals and allocate resources based on importance and timeline',
        explanation: 'When working toward multiple financial goals, it\'s best to prioritize them based on importance and timeline, then allocate your resources (money, time, attention) accordingly. Some goals may require simultaneous effort but with different levels of resource allocation.'
      }
    ]
  }
];

const LESSON_CONTENTS: Record<string, LessonContent> = {
  'banking-basics': {
    lessonId: 'banking-basics',
    videoUrl: 'https://example.com/videos/banking-basics.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?q=80&w=500',
    keyPoints: [
      'Banks offer various account types for different needs',
      'Understanding banking fees can save you money',
      'Online and mobile banking provide convenient access to your accounts',
      'Banks offer services beyond just storing money',
      'FDIC insurance protects your deposits up to $250,000'
    ],
    summary: 'Banking is a fundamental part of personal finance. By understanding basic banking services and account types, you can make informed decisions about where to keep your money and how to use banking services effectively.'
  },
  'credit-intro': {
    lessonId: 'credit-intro',
    videoUrl: 'https://example.com/videos/credit-intro.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=500',
    keyPoints: [
      'Credit is borrowing money with a promise to repay it',
      "Your credit score affects your ability to borrow and the interest rates you'll pay",
      'Credit cards, loans, and mortgages are common forms of credit',
      'Responsible credit use builds a positive credit history',
      'Late payments and high utilization can damage your credit score'
    ],
    summary: 'Credit plays a significant role in your financial life. Understanding how credit works helps you use it responsibly, build a strong credit history, and avoid costly mistakes that could impact your financial future.'
  },
  'financial-goals': {
    lessonId: 'financial-goals',
    videoUrl: 'https://example.com/videos/financial-goals.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1580048915913-4f8f5cb481c4?q=80&w=500',
    keyPoints: [
      'SMART goals are Specific, Measurable, Achievable, Relevant, and Time-bound',
      'Financial goals should be written down and reviewed regularly',
      'Short-term, mid-term, and long-term goals work together',
      'Your values should drive your financial goals',
      'Breaking larger goals into smaller milestones makes them more achievable'
    ],
    summary: "Setting clear financial goals is the foundation of financial success. By defining what you want to achieve and creating a plan to get there, you'll be more likely to make progress toward the financial future you want."
  }
};

interface LessonsState {
  categories: Category[];
  lessons: Lesson[];
  assessments: Assessment[];
  lessonContents: Record<string, LessonContent>;
  isLoading: boolean;
  error: string | null;
  
  initializeData: () => void;
  getCategoryById: (id: string) => Category | undefined;
  getLessonById: (id: string) => Lesson | undefined;
  getLessonsByCategory: (categoryId: string) => Lesson[];
  getNextLessonById: (lessonId: string) => Lesson | undefined;
  getCurrentLessonAndCategory: () => (Lesson & { categoryName: string; categoryColor: string }) | null;
  getNextLessons: (count: number) => Lesson[];
  getCompletedLessons: (count?: number) => Lesson[];
  getBookmarkedLessons: () => Lesson[];
  fetchRecommendedLessons: () => Lesson[];
  toggleBookmarkLesson: (lessonId: string) => void;
  updateLessonProgress: (lessonId: string, progress: number) => void;
  markLessonCompleted: (lessonId: string) => void;
  getAssessmentQuestions: (lessonId: string) => AssessmentQuestion[];
  getLessonContent: (lessonId: string) => LessonContent | undefined;
}

export const useLessonsStore = create<LessonsState>((set, get) => ({
  categories: [],
  lessons: [],
  assessments: [],
  lessonContents: {},
  isLoading: false,
  error: null,
  
  initializeData: () => {
    set({
      categories: CATEGORIES,
      lessons: LESSONS,
      assessments: ASSESSMENTS,
      lessonContents: LESSON_CONTENTS,
    });
  },
  
  getCategoryById: (id: string) => {
    return get().categories.find(category => category.id === id);
  },
  
  getLessonById: (id: string) => {
    return get().lessons.find(lesson => lesson.id === id);
  },
  
  getLessonsByCategory: (categoryId: string) => {
    return get().lessons.filter(lesson => lesson.categoryId === categoryId);
  },
  
  getNextLessonById: (lessonId: string) => {
    const { lessons } = get();
    const currentLesson = lessons.find(l => l.id === lessonId);
    
    if (!currentLesson) return undefined;
    
    const categoryLessons = lessons
      .filter(l => l.categoryId === currentLesson.categoryId)
      .sort((a, b) => (a.lessonNumber || 0) - (b.lessonNumber || 0));
    
    const currentIndex = categoryLessons.findIndex(l => l.id === lessonId);
    
    if (currentIndex < 0 || currentIndex >= categoryLessons.length - 1) {
      return undefined;
    }
    
    return categoryLessons[currentIndex + 1];
  },
  
  getCurrentLessonAndCategory: () => {
    const { lessons, categories } = get();
    
    // Find the current lesson (in progress, not completed)
    const currentLesson = lessons.find(lesson => 
      lesson.progress && lesson.progress > 0 && lesson.progress < 100 && !lesson.completed
    );
    
    if (!currentLesson) {
      // If no in-progress lesson, find the first non-completed lesson
      const firstIncompleteLesson = lessons.find(lesson => !lesson.completed);
      
      if (!firstIncompleteLesson) return null;
      
      const category = categories.find(cat => cat.id === firstIncompleteLesson.categoryId);
      
      if (!category) return null;
      
      return {
        ...firstIncompleteLesson,
        categoryName: category.name,
        categoryColor: category.color,
      };
    }
    
    const category = categories.find(cat => cat.id === currentLesson.categoryId);
    
    if (!category) return null;
    
    return {
      ...currentLesson,
      categoryName: category.name,
      categoryColor: category.color,
    };
  },
  
  getNextLessons: (count: number = 3) => {
    const { lessons, categories } = get();
    
    // Get uncompleted lessons ordered by lesson number within categories
    const incompleteLessons = lessons
      .filter(lesson => !lesson.completed)
      .sort((a, b) => {
        if (a.categoryId === b.categoryId) {
          return (a.lessonNumber || 0) - (b.lessonNumber || 0);
        }
        return 0;
      })
      .slice(0, count)
      .map(lesson => {
        const category = categories.find(c => c.id === lesson.categoryId);
        return {
          ...lesson,
          categoryName: category?.name,
          categoryColor: category?.color,
        };
      });
    
    return incompleteLessons;
  },
  
  getCompletedLessons: (count?: number) => {
    const { lessons, categories } = get();
    
    const completedLessons = lessons
      .filter(lesson => lesson.completed)
      .sort((a, b) => {
        if (a.dateCompleted && b.dateCompleted) {
          return new Date(b.dateCompleted).getTime() - new Date(a.dateCompleted).getTime();
        }
        return 0;
      })
      .map(lesson => {
        const category = categories.find(c => c.id === lesson.categoryId);
        return {
          ...lesson,
          categoryName: category?.name,
          categoryColor: category?.color,
        };
      });
    
    if (count) {
      return completedLessons.slice(0, count);
    }
    
    return completedLessons;
  },
  
  getBookmarkedLessons: () => {
    const { lessons, categories } = get();
    
    return lessons
      .filter(lesson => lesson.bookmarked)
      .map(lesson => {
        const category = categories.find(c => c.id === lesson.categoryId);
        return {
          ...lesson,
          categoryName: category?.name,
          categoryColor: category?.color,
        };
      });
  },
  
  fetchRecommendedLessons: () => {
    const { lessons, categories } = get();
    
    // Get a mix of in-progress and uncompleted lessons
    const inProgressLessons = lessons
      .filter(lesson => lesson.progress && lesson.progress > 0 && lesson.progress < 100 && !lesson.completed)
      .sort((a, b) => (b.progress || 0) - (a.progress || 0));
    
    const uncompletedLessons = lessons
      .filter(lesson => !lesson.completed && (!lesson.progress || lesson.progress === 0))
      .sort((a, b) => {
        // Sort by lesson number within categories
        if (a.categoryId === b.categoryId) {
          return (a.lessonNumber || 0) - (b.lessonNumber || 0);
        }
        return 0;
      });
    
    // Combine in-progress lessons first, then uncompleted
    const recommendedLessons = [...inProgressLessons, ...uncompletedLessons]
      .slice(0, 5)
      .map(lesson => {
        const category = categories.find(c => c.id === lesson.categoryId);
        return {
          ...lesson,
          categoryName: category?.name,
          categoryColor: category?.color,
        };
      });
    
    return recommendedLessons;
  },
  
  toggleBookmarkLesson: (lessonId: string) => {
    set(state => ({
      lessons: state.lessons.map(lesson => 
        lesson.id === lessonId
          ? { ...lesson, bookmarked: !lesson.bookmarked }
          : lesson
      )
    }));
  },
  
  updateLessonProgress: (lessonId: string, progress: number) => {
    set(state => ({
      lessons: state.lessons.map(lesson => 
        lesson.id === lessonId
          ? { ...lesson, progress }
          : lesson
      )
    }));
  },
  
  markLessonCompleted: (lessonId: string) => {
    set(state => ({
      lessons: state.lessons.map(lesson => 
        lesson.id === lessonId
          ? { 
              ...lesson, 
              completed: true, 
              progress: 100,
              dateCompleted: new Date().toISOString()
            }
          : lesson
      )
    }));
  },
  
  getAssessmentQuestions: (lessonId: string) => {
    const assessment = get().assessments.find(a => a.lessonId === lessonId);
    return assessment ? assessment.questions : [];
  },
  
  getLessonContent: (lessonId: string) => {
    return get().lessonContents[lessonId];
  },
}));