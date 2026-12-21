import {
  coreServices,
  createBackendPlugin,
} from '@backstage/backend-plugin-api';
import { createRouter } from './router';
import { PlatformEnvironmentInfoService } from './services/PlatformEnvironmentService';
import { openRitiTokenServiceRef } from '@openriti/openriti-auth';

/**
 * platformEngineerCorePlugin backend plugin
 *
 * @public
 */
export const platformEngineerCorePlugin = createBackendPlugin({
  pluginId: 'platform-engineer-core',
  register(env) {
    env.registerInit({
      deps: {
        logger: coreServices.logger,
        httpRouter: coreServices.httpRouter,
        config: coreServices.rootConfig,
        tokenService: openRitiTokenServiceRef,
      },
      async init({ logger, config, httpRouter, tokenService }) {
        const openritiConfig = config.getOptionalConfig('openriti');

        if (!openritiConfig) {
          logger.info(
            'Platform Engineer Core plugin disabled - no OpenRiti configuration found',
          );
          return;
        }

        const platformEnvironmentService = new PlatformEnvironmentInfoService(
          logger,
          openritiConfig.get('baseUrl'),
        );

        httpRouter.use(
          await createRouter({
            platformEnvironmentService,
            tokenService,
          }),
        );

        logger.info('Platform Engineer Core backend plugin initialized');
      },
    });
  },
});
