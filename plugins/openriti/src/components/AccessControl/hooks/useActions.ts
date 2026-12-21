import { useApi } from '@backstage/core-plugin-api';
import { useOpenRitiQuery } from '@openriti/backstage-plugin-react';
import { openRitiClientApiRef } from '../../../api/OpenRitiClientApi';
import type { ActionInfo } from '../../../api/OpenRitiClientApi';

interface UseActionsResult {
  actions: ActionInfo[];
  loading: boolean;
  /** A background refresh is in flight while data is already on screen. */
  isRefetching: boolean;
  error: Error | null;
  fetchActions: () => Promise<void>;
}

export function useActions(): UseActionsResult {
  const client = useApi(openRitiClientApiRef);

  const { data, loading, isRefetching, error, refetch } = useOpenRitiQuery(
    ['actions'],
    () => client.listActions(),
  );

  return {
    actions: data ?? [],
    loading,
    isRefetching,
    error,
    fetchActions: async () => {
      await refetch();
    },
  };
}
