import { useMemo } from 'react';
import { Entity } from '@backstage/catalog-model';
import { useApi } from '@backstage/core-plugin-api';
import { catalogApiRef } from '@backstage/plugin-catalog-react';
import { buildCreateResourcePath } from '../routing/pathBuilders';
import { useOpenRitiQuery } from './useOpenRitiQuery';
import { useClusterNamespace } from './useClusterNamespace';

export interface UseCreateResourcePathResult {
  /** The fully-built scaffolder URL with namespace filters pre-applied. */
  path: string;
  /** True while checking for cluster-level resource templates. */
  loading: boolean;
  /** A background refresh is in flight while data is already on screen. */
  isRefetching: boolean;
}

/**
 * Builds the navigation path to the resource template selection page for a
 * given project entity.
 *
 * Pre-selects the project's namespace in the namespace filter. If cluster-level
 * resource templates exist (templates in the cluster namespace
 * with spec.type === 'Resource', generated from ClusterResourceTypes), the
 * cluster namespace is also pre-selected so those resource types are visible.
 * If no such templates exist, the cluster namespace is omitted so the filter
 * picker does not display it.
 */
export function useCreateResourcePath(
  entity: Entity,
): UseCreateResourcePathResult {
  const catalogApi = useApi(catalogApiRef);
  const clusterNamespace = useClusterNamespace();

  // Entity-independent: the cluster-namespace Resource template facet is the
  // same for every project, so this query is keyed without the entity and is
  // shared/deduped across all callers.
  const {
    data: hasClusterTemplates,
    loading,
    isRefetching,
  } = useOpenRitiQuery(
    ['cluster-resource-templates', clusterNamespace],
    () =>
      catalogApi
        .getEntityFacets({
          filter: {
            kind: 'Template',
            'metadata.namespace': clusterNamespace,
            'spec.type': 'Resource',
          },
          facets: ['metadata.name'],
        })
        .then(({ facets }) => (facets['metadata.name']?.length ?? 0) > 0),
    { staleTime: 5 * 60_000 },
  );

  const namespace = entity.metadata.namespace ?? 'default';

  const path = useMemo(() => {
    // Only strictly-true adds the cluster namespace. While loading (undefined)
    // or on error (data undefined) or when no templates exist, fall back to the
    // project namespace only — a valid safe URL.
    const namespaces =
      hasClusterTemplates === true
        ? [namespace, clusterNamespace]
        : [namespace];
    return buildCreateResourcePath(entity.metadata.name, namespaces);
  }, [entity.metadata.name, namespace, hasClusterTemplates, clusterNamespace]);

  return { path, loading, isRefetching };
}
