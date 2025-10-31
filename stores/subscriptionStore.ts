import { create } from 'zustand';
import { Subscription } from '../types';
import { mockSubscription } from '../data/mockData';

interface SubscriptionState {
  subscription: Subscription | null;
  isLoading: boolean;
  error: string | null;
  
  fetchSubscription: (userId: string) => Promise<void>;
  updateSubscription: (plan: 'basic' | 'premium' | 'family', autoRenew?: boolean) => Promise<void>;
  cancelSubscription: () => Promise<void>;
  setPlanDetails: (childrenCount?: number) => Promise<void>;
}

export const useSubscriptionStore = create<SubscriptionState>((set, get) => ({
  subscription: null,
  isLoading: false,
  error: null,
  
  fetchSubscription: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, we'll use mock data
      set({ subscription: mockSubscription, isLoading: false });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to fetch subscription details', 
        isLoading: false 
      });
    }
  },
  
  updateSubscription: async (plan, autoRenew = true) => {
    const { subscription } = get();
    if (!subscription) return;
    
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Calculate new end date (1 month from now)
      const endDate = new Date();
      endDate.setMonth(endDate.getMonth() + 1);
      
      set({
        subscription: {
          ...subscription,
          plan,
          autoRenew,
          status: 'active',
          endDate: endDate.toISOString()
        },
        isLoading: false
      });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to update subscription', 
        isLoading: false 
      });
    }
  },
  
  cancelSubscription: async () => {
    const { subscription } = get();
    if (!subscription) return;
    
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      set({
        subscription: {
          ...subscription,
          autoRenew: false,
          status: 'canceled'
        },
        isLoading: false
      });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to cancel subscription', 
        isLoading: false 
      });
    }
  },
  
  setPlanDetails: async (childrenCount) => {
    const { subscription } = get();
    if (!subscription) return;
    
    set({ isLoading: true, error: null });
    try {
      // This would be an API call in a real app
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      set({
        subscription: {
          ...subscription,
          childrenCount: childrenCount || subscription.childrenCount
        },
        isLoading: false
      });
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to update plan details', 
        isLoading: false 
      });
    }
  }
}));