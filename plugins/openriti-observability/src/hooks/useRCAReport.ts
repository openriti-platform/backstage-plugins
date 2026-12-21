import { useApi } from '@backstage/core-plugin-api';
import { observabilityApiRef } from '../api/ObservabilityApi';
import { Entity } from '@backstage/catalog-model';
import { RITI_ANNOTATIONS } from '@openriti/backstage-plugin-common';
import { useOpenRitiQuery } from '@openriti/backstage-plugin-react';

export function useRCAReport(
  reportId: string | undefined,
  environmentName: string | undefined,
  entity: Entity,
) {
  const observabilityApi = useApi(observabilityApiRef);

  const namespace =
    entity.metadata.annotations?.[RITI_ANNOTATIONS.NAMESPACE] || '';

  const { data, loading, isRefetching, error, refetch } = useOpenRitiQuery(
    ['rca-report', reportId ?? null, environmentName ?? null, namespace],
    () => observabilityApi.getRCAReport(reportId!, environmentName!, namespace),
    {
      enabled: !!reportId && !!environmentName,
    },
  );

  return {
    report: data ?? null,
    loading,
    isRefetching,
    error: error ? error.message || 'Failed to fetch RCA report' : null,
    refresh: refetch,
  };
}
