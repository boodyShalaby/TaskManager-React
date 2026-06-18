import { useState, useCallback, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useApi } from './useApi';
import { UserProfile } from '../types/api';

/**
 * Hook for managing the user profile and initialization (Lazy Registration).
 */
export function useProfile() {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth0();
  const api = useApi();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const initializeUser = useCallback(async () => {
    if (!isAuthenticated) return;
    
    setIsInitializing(true);
    setError(null);
    try {
      console.log('👤 Initializing user profile (Lazy Registration)...');
      const data = await api.users.getMe();
      setProfile(data);
      setIsReady(true);
      console.log('✅ User profile ready.');
    } catch (err) {
      console.error('❌ Failed to initialize user profile:', err);
      setError(err instanceof Error ? err : new Error('Failed to initialize profile'));
    } finally {
      setIsInitializing(false);
    }
  }, [api, isAuthenticated]);

  // Trigger initialization automatically on login
  useEffect(() => {
    if (isAuthenticated && !isReady && !isInitializing && !isAuthLoading) {
      initializeUser();
    }
  }, [isAuthenticated, isReady, isInitializing, isAuthLoading, initializeUser]);

  return {
    profile,
    isInitializing,
    isReady,
    error,
    refreshProfile: initializeUser,
  };
}
