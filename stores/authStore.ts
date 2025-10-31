import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: Partial<User>, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      // Mocking successful login with a sample student user
      const mockUser: User = {
        id: '1',
        name: 'Alex Johnson',
        email: email,
        role: 'student',
        grade: 8,
        interests: ['science', 'math'],
        parentId: '101',
      };
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      set({ user: mockUser, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to login', 
        isLoading: false 
      });
    }
  },

  register: async (userData, password) => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      // Mocking successful registration
      const mockUser: User = {
        id: Math.random().toString(36).substring(2, 9),
        name: userData.name || 'New User',
        email: userData.email || 'user@example.com',
        role: userData.role || 'student',
        grade: userData.grade || 8,
        interests: userData.interests || ['science', 'math'],
        ...(userData.role === 'parent' ? { childrenIds: [] } : { parentId: '' }),
      };
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      set({ user: mockUser, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to register', 
        isLoading: false 
      });
    }
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  clearError: () => {
    set({ error: null });
  }
}));