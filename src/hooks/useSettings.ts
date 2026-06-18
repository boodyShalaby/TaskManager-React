import { useState, useCallback } from 'react';
import { useApi } from './useApi';
import { UserSettings } from '../types/api';

/**
 * Hook for managing user settings with the backend API.
 */
export function useSettings() {
  const api = useApi();
  const [settings, setSettings] = useState<UserSettings>({
    language: 'en',
    notifications: true,
    autoSave: true,
    timezone: 'UTC',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchSettings = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await api.settings.get();
      if (data) setSettings(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch settings'));
    } finally {
      setIsLoading(false);
    }
  }, [api]);

  const updateSettings = async (newSettings: UserSettings) => {
    setIsLoading(true);
    try {
      const updated = await api.settings.update(newSettings);
      setSettings(updated);
      return updated;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to update settings');
      setError(error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    settings,
    isLoading,
    error,
    fetchSettings,
    updateSettings,
  };
}
