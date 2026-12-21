import {
  coreServices,
  createBackendPlugin,
} from '@backstage/backend-plugin-api';
import { createRouter } from './router';
import { openRitiTokenServiceRef } from '@openriti/openriti-auth';
import { WorkflowService } from './services/WorkflowService';

/**
 * OpenRiti CI Backend Plugin
 *
 * This plugin provides backend APIs for CI/Workflow functionality:
 * - Fetching workflow runs and their details
 * - Triggering builds
 * - Managing workflow configuration/parameters
 * - Fetching build logs
 *
 * @public
 */
export const openritiCiBackendPlugin = createBackendPlugin({
  pluginId: 'openriti-ci-backend',
  register(env) {
    env.registerInit({
      deps: {
        httpAuth: coreServices.httpAuth,
        httpRouter: coreServices.httpRouter,
        logger: coreServices.logger,
        config: coreServices.rootConfig,
        tokenService: openRitiTokenServiceRef,
      },
      async init({ httpRouter, logger, config, tokenService }) {
        const openritiConfig = config.getOptionalConfig('openriti');

        if (!openritiConfig) {
          logger.info(
            'OpenRiti CI backend plugin disabled - no configuration found',
          );
          return;
        }

        const baseUrl = openritiConfig.getString('baseUrl');

        // Check if auth feature is enabled (defaults to true)
        // When auth is enabled, mutating operations require a valid user token
        const authEnabled =
          config.getOptionalBoolean('openriti.features.auth.enabled') ?? true;

        logger.info('Initializing OpenRiti CI backend plugin');

        // Initialize service
        const workflowService = new WorkflowService(logger, baseUrl);

        httpRouter.use(
          await createRouter({
            workflowService,
            tokenService,
            authEnabled,
          }),
        );
      },
    });
  },
});
