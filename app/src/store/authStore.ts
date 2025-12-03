import { create } from 'zustand';
import { subscribeToAuthState, signIn, register, logout } from '@/services/firebase/auth';
import { getUserProfile, updateUserProfile, verifyUserAge } from '@/services/firebase/firestore';
import type { User } from '@/types/user';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  initialize: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    username: string,
    displayName: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  verifyAge: (dateOfBirth: Date) => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  setError: (error: string | null) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  initialize: async () => {
    set({ isLoading: true });

    // Subscribe to auth state changes
    subscribeToAuthState(async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userProfile = await getUserProfile(firebaseUser.uid);
          set({
            user: userProfile,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: 'Failed to load user profile',
          });
        }
      } else {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      }
    });
  },

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });

    try {
      const user = await signIn(email, password);
      set({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Login failed',
      });
      throw error;
    }
  },

  register: async (
    email: string,
    password: string,
    username: string,
    displayName: string
  ) => {
    set({ isLoading: true, error: null });

    try {
      const user = await register(email, password, username, displayName);
      set({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Registration failed',
      });
      throw error;
    }
  },

  logout: async () => {
    set({ isLoading: true, error: null });

    try {
      await logout();
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Logout failed',
      });
      throw error;
    }
  },

  verifyAge: async (dateOfBirth: Date) => {
    const { user } = get();
    if (!user) throw new Error('Not authenticated');

    set({ isLoading: true, error: null });

    try {
      await verifyUserAge(user.id, dateOfBirth);
      set({
        user: { ...user, isAgeVerified: true },
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Age verification failed',
      });
      throw error;
    }
  },

  updateProfile: async (updates: Partial<User>) => {
    const { user } = get();
    if (!user) throw new Error('Not authenticated');

    set({ isLoading: true, error: null });

    try {
      await updateUserProfile(user.id, updates);
      set({
        user: { ...user, ...updates },
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Profile update failed',
      });
      throw error;
    }
  },

  setError: (error: string | null) => {
    set({ error });
  },
}));
