import type { FactRetriever } from '@backstage-community/plugin-tech-insights-node';
import { RITI_ANNOTATIONS } from '@openriti/backstage-plugin-common';
import type { OpenRitiTokenService } from '@openriti/openriti-auth';
import {
  collectOpenRitiFacts,
  createServiceClient,
  isReleaseLine,
  type OpenRitiApiClient,
} from './collectOpenRitiFacts';
import { buildFacts, type WorkflowRun } from './buildFacts';

export const OPENRITI_BUILD_FACT_RETRIEVER_ID = 'openritiBuildFactRetriever';

const PAGE_SIZE = 100;

/** Components with more retained runs than this get no build facts. */
export const MAX_RUN_PAGES = 5;

/**
 * Every retained run of `releaseLine`, or of the component's main line when
 * it's undefined. OpenRiti labels a run with its line only when one is
 * named, so main-line runs are the ones without the label. Undefined when
 * there are more than `MAX_RUN_PAGES` pages of them.
 */
async function listRuns(
  client: OpenRitiApiClient,
  namespaceName: string,
  projectName: string,
  componentName: string,
  releaseLine: string | undefined,
  signal: AbortSignal,
): Promise<WorkflowRun[] | undefined> {
  const line = releaseLine
    ? `openriti.dev/release-line=${releaseLine}`
    : '!openriti.dev/release-line';
  const runs: WorkflowRun[] = [];
  let cursor: string | undefined;
  for (let page = 0; page < MAX_RUN_PAGES; page++) {
    const { data, response } = await client.GET(
      '/api/v1/namespaces/{namespaceName}/workflowruns',
      {
        params: {
          path: { namespaceName },
          query: {
            labelSelector: `openriti.dev/project=${projectName},openriti.dev/component=${componentName},${line}`,
            limit: PAGE_SIZE,
            cursor,
          },
        },
        signal,
      },
    );
    if (!data) {
      throw new Error(`GET workflow runs returned HTTP ${response.status}`);
    }
    runs.push(...(data.items as WorkflowRun[]));
    cursor = data.pagination?.nextCursor;
    if (!cursor) {
      return runs;
    }
  }
  return undefined;
}

const schema: FactRetriever['schema'] = {
  openritiBuildLastSucceeded: {
    type: 'boolean',
    description:
      'Whether the newest finished build succeeded. Left out when no finished build is retained.',
  },
  openritiBuildSuccessRate: {
    type: 'float',
    description:
      'Share of the newest 20 finished builds that succeeded, from 0 to 1. Left out when no finished build is retained.',
  },
};

export function createOpenRitiBuildFactRetriever(
  tokenService: OpenRitiTokenService,
): FactRetriever {
  return {
    id: OPENRITI_BUILD_FACT_RETRIEVER_ID,
    version: '0.2.0',
    title: 'OpenRiti Build',
    description:
      "How the builds of an OpenRiti component's main line or of a release line went, read from the line's workflow runs.",
    entityFilter: [{ kind: 'component' }, { kind: 'releaseline' }],
    schema,
    handler: context =>
      collectOpenRitiFacts(
        context,
        () => createServiceClient(context, tokenService),
        async (entity, client, signal) => {
          const annotations = entity.metadata.annotations ?? {};
          const namespaceName = annotations[RITI_ANNOTATIONS.NAMESPACE];
          const projectName = annotations[RITI_ANNOTATIONS.PROJECT];
          const componentName = annotations[RITI_ANNOTATIONS.COMPONENT];
          const releaseLine = isReleaseLine(entity)
            ? annotations[RITI_ANNOTATIONS.RELEASE_LINE]
            : undefined;
          // Not an OpenRiti component or release line, so not this
          // retriever's to judge.
          if (!componentName || (isReleaseLine(entity) && !releaseLine)) {
            return undefined;
          }
          if (!namespaceName || !projectName) {
            return {};
          }

          const runs = await listRuns(
            client,
            namespaceName,
            projectName,
            componentName,
            releaseLine,
            signal,
          );
          if (!runs) {
            context.logger.warn(
              `Leaving out build facts for ${
                releaseLine ? `${componentName}:${releaseLine}` : componentName
              }: more than ${
                MAX_RUN_PAGES * PAGE_SIZE
              } workflow runs are retained`,
            );
            return {};
          }
          return buildFacts(runs);
        },
      ),
  };
}
