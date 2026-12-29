import { configApiRef, useApiHolder } from '@backstage/core-plugin-api';
import { getClusterNamespace } from '@openriti/backstage-plugin-common';

/**
 * Returns the catalog namespace for cluster-scoped entities, read from
 * `openriti.clusterNamespace` (default `openriti-cluster`).
 *
 * Falls back to the default when no config API is registered, so
 * components still render in tests that don't provide one.
 */
export function useClusterNamespace(): string {
  const configApi = useApiHolder().get(configApiRef);
  return getClusterNamespace(configApi);
}
