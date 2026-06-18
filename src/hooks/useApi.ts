import { useAuth0 } from '@auth0/auth0-react';
import { useMemo } from 'react';
import { TaskManagerClient } from '../api/client';

/**
 * Base hook to get an initialized TaskManager API client.
 * The client is memoized to prevent unnecessary re-initializations.
 */
export function useApi() {
  const { getAccessTokenSilently } = useAuth0();

  const client = useMemo(() => {
    return new TaskManagerClient(getAccessTokenSilently);
  }, [getAccessTokenSilently]);

  return client;
}
