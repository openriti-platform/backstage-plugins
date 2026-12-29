import { createTemplateAction } from '@backstage/plugin-scaffolder-node';
import {
  createOpenRitiApiClient,
  assertApiResponse,
} from '@openriti/openriti-client-node';
import { Config } from '@backstage/config';
import { getClusterNamespace } from '@openriti/backstage-plugin-common';
import YAML from 'yaml';
import {
  type ImmediateCatalogService,
  translateClusterTraitToEntity,
} from '@openriti/backstage-plugin-catalog-backend-module';

export const createClusterTraitDefinitionAction = (
  config: Config,
  immediateCatalog: ImmediateCatalogService,
) => {
  return createTemplateAction({
    id: 'openriti:clustertrait-definition:create',
    description: 'Create OpenRiti ClusterTrait',
    schema: {
      input: {
        yamlContent: z =>
          z.string({
            description: 'The YAML content of the ClusterTrait definition',
          }),
      },
      output: {
        clusterTraitName: z =>
          z.string({ description: 'The name of the created ClusterTrait' }),
        entityRef: z =>
          z.string({
            description: 'Entity reference for the created ClusterTrait',
          }),
      },
    },
    async handler(ctx) {
      const clusterNamespace = getClusterNamespace(config);
      ctx.logger.debug(
        `Creating ClusterTrait with parameters: ${JSON.stringify(ctx.input)}`,
      );

      // Parse and validate YAML content
      let resourceObj: Record<string, unknown>;
      try {
        resourceObj = YAML.parse(ctx.input.yamlContent);
      } catch (parseError) {
        throw new Error(`Invalid YAML content: ${parseError}`);
      }

      if (!resourceObj || typeof resourceObj !== 'object') {
        throw new Error('YAML content must be a valid object');
      }

      // Validate required fields
      if (resourceObj.kind !== 'ClusterTrait') {
        throw new Error(`Kind must be ClusterTrait, got: ${resourceObj.kind}`);
      }

      if (!resourceObj.apiVersion) {
        throw new Error('apiVersion is required in the YAML content');
      }

      // Get the base URL from configuration
      const baseUrl = config.getString('openriti.baseUrl');

      // Check if authorization is enabled (defaults to true)
      const authzEnabled =
        config.getOptionalBoolean('openriti.features.auth.enabled') ?? true;

      // Get user token from secrets (injected by form decorator) when authz is enabled
      const token = authzEnabled ? ctx.secrets?.OPENRITI_USER_TOKEN : undefined;

      if (authzEnabled && !token) {
        throw new Error(
          'User authentication token not available. Ensure you are logged in.',
        );
      }

      if (token) {
        ctx.logger.debug('Using user token from secrets for OpenRiti API');
      } else {
        ctx.logger.debug(
          'Authorization disabled - calling OpenRiti API without auth',
        );
      }

      const client = createOpenRitiApiClient({
        baseUrl,
        token,
        logger: ctx.logger,
      });

      try {
        // Strip Kubernetes-level fields not expected by the API schema
        const {
          apiVersion: _apiVersion,
          kind: _kind,
          ...apiBody
        } = resourceObj;

        const { data, error, response } = await client.POST(
          '/api/v1/clustertraits',
          {
            body: apiBody as any,
          },
        );

        assertApiResponse({ data, error, response }, 'create ClusterTrait');

        const resultData = data as Record<string, unknown>;
        const metadata = resultData.metadata as
          | Record<string, unknown>
          | undefined;
        const resultName = (metadata?.name as string) || '';

        ctx.logger.debug(
          `ClusterTrait created successfully: ${JSON.stringify(resultData)}`,
        );

        // Immediately insert the ClusterTrait into the catalog
        try {
          ctx.logger.info(
            `Inserting ClusterTrait '${resultName}' into catalog immediately...`,
          );

          // Extract metadata from the parsed YAML
          const yamlMetadata = resourceObj.metadata as
            | Record<string, unknown>
            | undefined;
          const annotations = (yamlMetadata?.annotations || {}) as Record<
            string,
            string
          >;

          const entity = translateClusterTraitToEntity(
            {
              name: resultName || (yamlMetadata?.name as string),
              displayName: annotations['openriti.dev/display-name'],
              description: annotations['openriti.dev/description'],
              createdAt: new Date().toISOString(),
            },
            {
              locationKey: 'OpenRitiEntityProvider',
              clusterNamespace,
            },
          );

          await immediateCatalog.insertEntity(entity);

          ctx.logger.info(
            `ClusterTrait '${resultName}' successfully added to catalog`,
          );
        } catch (catalogError) {
          ctx.logger.error(
            `Failed to immediately add ClusterTrait to catalog: ${catalogError}. ` +
              `ClusterTrait will be visible after the next scheduled catalog sync.`,
          );
        }

        // Set outputs for the scaffolder
        ctx.output('clusterTraitName', resultName);
        ctx.output(
          'entityRef',
          `clustertraittype:${clusterNamespace}/${resultName}`,
        );
      } catch (err) {
        ctx.logger.error(`Error creating ClusterTrait: ${err}`);
        throw new Error(`Failed to create ClusterTrait: ${err}`);
      }
    },
  });
};
