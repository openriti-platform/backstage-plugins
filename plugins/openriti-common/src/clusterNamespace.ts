import type { Config } from '@backstage/config';

/** Catalog namespace for cluster-scoped entities when none is configured. */
export const DEFAULT_CLUSTER_NAMESPACE = 'openriti-cluster';

/**
 * Reads `openriti.clusterNamespace`, falling back to the default.
 * Works with both the backend `Config` and the frontend `ConfigApi`.
 */
export function getClusterNamespace(
  config?: Pick<Config, 'getOptionalString'>,
): string {
  return (
    config?.getOptionalString('openriti.clusterNamespace')?.trim() ||
    DEFAULT_CLUSTER_NAMESPACE
  );
}
