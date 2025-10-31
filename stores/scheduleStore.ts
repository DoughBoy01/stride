import { create } from 'zustand';
import { Schedule } from '../types';
import { mockSchedules } from '../data/mockData';

interface ScheduleState {
  schedules: Schedule[];
  isLoading: boolean;
  error: string | null;
  
  fetchSchedules: () => Promise<void>;
  createSchedule: (schedule: Omit<Schedule, 'id'>) => Promise<void>;
  updateSchedule: (id: string, schedule: Partial<Schedule>) => Promise<void>;
  deleteSchedule: (id: string) => Promise<void>;
  toggleScheduleActive: (id: string) => Promise<void>;
}

export const useScheduleStore = create<ScheduleState>((set, get) => ({
  schedules: [],
  isLoading: false,
  error: null,
  
  fetchSchedules: async () => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      set({ schedules: mockSchedules, isLoading: false });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to fetch schedules', 
        isLoading: false 
      });
    }
  },
  
  createSchedule: async (schedule) => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newSchedule: Schedule = {
        ...schedule,
        id: Math.random().toString(36).substring(2, 9),
      };
      
      set(state => ({
        schedules: [...state.schedules, newSchedule],
        isLoading: false
      }));
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to create schedule', 
        isLoading: false 
      });
    }
  },
  
  updateSchedule: async (id, schedule) => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      set(state => ({
        schedules: state.schedules.map(s => 
          s.id === id 
            ? { ...s, ...schedule } 
            : s
        ),
        isLoading: false
      }));
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to update schedule', 
        isLoading: false 
      });
    }
  },
  
  deleteSchedule: async (id) => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      set(state => ({
        schedules: state.schedules.filter(s => s.id !== id),
        isLoading: false
      }));
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to delete schedule', 
        isLoading: false 
      });
    }
  },
  
  toggleScheduleActive: async (id) => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      set(state => ({
        schedules: state.schedules.map(s => 
          s.id === id 
            ? { ...s, active: !s.active } 
            : s
        ),
        isLoading: false
      }));
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to toggle schedule', 
        isLoading: false 
      });
    }
  },
}));