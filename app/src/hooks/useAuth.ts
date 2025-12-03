import { useCallback } from 'react';
import { useAuthStore } from '@/store/authStore';

/**
 * useAuth - Hook for authentication operations
 * 
 * Provides easy access to authentication state and actions.
 */
export function useAuth() {
  const {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    verifyAge,
    updateProfile,
  } = useAuthStore();

  const handleLogin = useCallback(
    async (email: string, password: string) => {
      try {
        await login(email, password);
        return { success: true };
      } catch (err) {
        return { success: false, error: err };
      }
    },
    [login]
  );

  const handleRegister = useCallback(
    async (
      email: string,
      password: string,
      username: string,
      displayName: string
    ) => {
      try {
        await register(email, password, username, displayName);
        return { success: true };
      } catch (err) {
        return { success: false, error: err };
      }
    },
    [register]
  );

  const handleLogout = useCallback(async () => {
    try {
      await logout();
      return { success: true };
    } catch (err) {
      return { success: false, error: err };
    }
  }, [logout]);

  const handleVerifyAge = useCallback(
    async (dateOfBirth: Date) => {
      try {
        await verifyAge(dateOfBirth);
        return { success: true };
      } catch (err) {
        return { success: false, error: err };
      }
    },
    [verifyAge]
  );

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    verifyAge: handleVerifyAge,
    updateProfile,
  };
}
