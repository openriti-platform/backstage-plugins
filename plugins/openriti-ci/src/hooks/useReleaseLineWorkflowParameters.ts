import { useApi, discoveryApiRef } from '@backstage/core-plugin-api';
import { useEntity } from '@backstage/plugin-catalog-react';
import {
  RITI_ANNOTATIONS,
  mergeOverrides,
} from '@openriti/backstage-plugin-common';
import {
  fetchReleaseLineResource,
  openRitiFetchApiRef,
  useOpenRitiQuery,
  useReleaseLine,
} from '@openriti/backstage-plugin-react';

/**
 * The workflow parameters a build uses: the component's, with the current
 * release line's build overrides applied on a release line page.
 */
export function useReleaseLineWorkflowParameters(
  parameters: Record<string, unknown> | undefined,
): Record<string, unknown> | undefined {
  const { entity } = useEntity();
  const { releaseLine } = useReleaseLine();
  const discoveryApi = useApi(discoveryApiRef);
  const fetchApi = useApi(openRitiFetchApiRef);

  const namespaceName =
    entity.metadata.annotations?.[RITI_ANNOTATIONS.NAMESPACE] ?? '';
  const componentName =
    entity.metadata.annotations?.[RITI_ANNOTATIONS.COMPONENT] ??
    entity.metadata.name;

  const { data: line } = useOpenRitiQuery(
    ['release-line-resource', namespaceName, componentName, releaseLine ?? ''],
    () =>
      fetchReleaseLineResource(discoveryApi, fetchApi, {
        namespaceName,
        componentName,
        releaseLineName: releaseLine!,
      }),
    { enabled: Boolean(releaseLine) },
  );

  if (!releaseLine) {
    return parameters;
  }
  return mergeOverrides(parameters, line?.spec?.workflow?.parameters);
}
