import { useApi } from '@backstage/core-plugin-api';
import { useOpenRitiQuery } from '@openriti/backstage-plugin-react';
import {
  openRitiClientApiRef,
  PlatformVersion,
} from '../api/OpenRitiClientApi';

interface UsePlatformVersionResult {
  version: PlatformVersion | undefined;
  loading: boolean;
  error: Error | null;
}

/**
 * Fetches the deployed OpenRiti platform version. The version is immutable
 * for the lifetime of a deployment, so the result is cached for the session.
 */
export function usePlatformVersion(): UsePlatformVersionResult {
  const client = useApi(openRitiClientApiRef);

  const { data, loading, error } = useOpenRitiQuery(
    ['platform', 'version'],
    () => client.getPlatformVersion(),
    { staleTime: Infinity, retry: 1 },
  );

  return { version: data, loading, error };
}
