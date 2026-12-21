import { createBackendModule } from '@backstage/backend-plugin-api';
import { coreServices } from '@backstage/backend-plugin-api';
import { policyExtensionPoint } from '@backstage/plugin-permission-node/alpha';
import { PermissionPolicy } from '@backstage/plugin-permission-node';
import {
  AuthorizeResult,
  PolicyDecision,
} from '@backstage/plugin-permission-common';
import { catalogServiceRef } from '@backstage/plugin-catalog-node';
import { openRitiTokenServiceRef } from '@openriti/openriti-auth';
import { OpenRitiPermissionPolicy } from './policy';
import { AuthzProfileService, AuthzProfileCache } from './services';
import { createRouter } from './router';

/**
 * Simple allow-all policy for when OpenRiti authz is disabled.
 */
class AllowAllPolicy implements PermissionPolicy {
  async handle(): Promise<PolicyDecision> {
    return { result: AuthorizeResult.ALLOW };
  }
}

/**
 * OpenRiti permission policy backend module.
 *
 * This module integrates the OpenRiti authorization system with Backstage's
 * permission framework. When installed, it replaces the default permission policy
 * with one that queries the OpenRiti /authz/profile API for authorization decisions.
 *
 * @example
 * ```typescript
 * // In packages/backend/src/index.ts
 * import { createBackend } from '@backstage/backend-defaults';
 *
 * const backend = createBackend();
 * backend.add(import('@backstage/plugin-permission-backend'));
 * backend.add(import('@openriti/backstage-plugin-permission-backend-module-openriti-policy'));
 * backend.start();
 * ```
 *
 * @example
 * ```yaml
 * # In app-config.yaml
 * openriti:
 *   baseUrl: http://api.openriti.localhost:8080/api/v1
 *   features:
 *     authz:
 *       enabled: true
 * ```
 */
export const permissionModuleOpenRitiPolicy = createBackendModule({
  pluginId: 'permission',
  moduleId: 'openriti-policy',
  register(reg) {
    reg.registerInit({
      deps: {
        policy: policyExtensionPoint,
        config: coreServices.rootConfig,
        logger: coreServices.logger,
        cache: coreServices.cache,
        httpRouter: coreServices.httpRouter,
        auth: coreServices.auth,
        httpAuth: coreServices.httpAuth,
        catalogService: catalogServiceRef,
        tokenService: openRitiTokenServiceRef,
      },
      async init({
        policy,
        config,
        logger,
        cache,
        httpRouter,
        auth,
        httpAuth,
        catalogService,
        tokenService,
      }) {
        const openritiConfig = config.getOptionalConfig('openriti');

        if (!openritiConfig) {
          logger.info(
            'OpenRiti permission policy disabled - no openriti configuration found. Using allow-all policy.',
          );
          policy.setPolicy(new AllowAllPolicy());
          return;
        }

        const authzEnabled =
          openritiConfig.getOptionalBoolean('features.authz.enabled') ?? true;

        if (!authzEnabled) {
          logger.info(
            'OpenRiti permission policy disabled via openriti.features.authz.enabled=false. Using allow-all policy.',
          );
          policy.setPolicy(new AllowAllPolicy());
          return;
        }

        const baseUrl = openritiConfig.getString('baseUrl');

        // Create the cache for capabilities (TTL derived from token expiration)
        const authzCache = new AuthzProfileCache(cache);

        // Create the authz profile service
        const authzService = new AuthzProfileService({
          baseUrl,
          logger,
          cache: authzCache,
        });

        // Create and register the policy
        const openritiPolicy = new OpenRitiPermissionPolicy({
          authzService,
          logger,
        });

        policy.setPolicy(openritiPolicy);

        // Register the router for internal endpoints (cache-capabilities,
        // evaluate-with-context).
        httpRouter.use(
          await createRouter({
            authzService,
            logger,
            auth,
            httpAuth,
            catalogService,
            tokenService,
          }),
        );

        logger.info('OpenRiti permission policy registered successfully');
      },
    });
  },
});
