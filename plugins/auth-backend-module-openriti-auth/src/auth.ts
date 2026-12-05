import {
  createBackendModule,
  coreServices,
} from '@backstage/backend-plugin-api';
import {
  authProvidersExtensionPoint,
  createOAuthProviderFactory,
} from '@backstage/plugin-auth-node';
import { openRitiAuthenticator } from './oidcAuthenticator';
import { resolveOpenRitiSignIn } from './signIn';

/**
 * OpenRiti authentication backend module for Backstage.
 *
 * This module provides OAuth authentication for OpenRiti.
 * It works with any OAuth2/OIDC-compliant identity provider configured in OpenRiti.
 *
 * Features:
 * - Uses OAuth2 with explicit authorizationUrl and tokenUrl
 * - Includes pseudo-refresh token workaround for IDPs without refresh tokens
 * - Extracts user profile from JWT tokens
 * - Pre-caches user capabilities at sign-in for permission checks
 *
 * Configuration (user sign-in client — separate from the service client used by background tasks):
 * ```yaml
 * auth:
 *   providers:
 *     openriti-auth:
 *       development:
 *         clientId: ${OPENRITI_AUTH_CLIENT_ID}
 *         clientSecret: ${OPENRITI_AUTH_CLIENT_SECRET}
 *         authorizationUrl: ${OPENRITI_AUTH_AUTHORIZATION_URL}
 *         tokenUrl: ${OPENRITI_AUTH_TOKEN_URL}
 *         scope: 'openid profile email'
 * ```
 *
 * Background tasks (Catalog Provider) use a separate service client configured under
 * `openriti.auth` with `OPENRITI_SERVICE_CLIENT_ID` / `OPENRITI_SERVICE_CLIENT_SECRET`.
 *
 * This provider checks the openriti.features.auth.enabled config flag.
 * When disabled (false), this provider skips registration to allow guest mode.
 */
export const OpenRitiAuthModule = createBackendModule({
  pluginId: 'auth',
  moduleId: 'openriti-auth',
  register(reg) {
    reg.registerInit({
      deps: {
        providers: authProvidersExtensionPoint,
        logger: coreServices.logger,
        config: coreServices.rootConfig,
        discovery: coreServices.discovery,
        auth: coreServices.auth,
      },
      async init({ providers, logger, config, discovery, auth }) {
        // Check if auth feature is enabled (defaults to true)
        const authEnabled =
          config.getOptionalBoolean('openriti.features.auth.enabled') ?? true;

        if (!authEnabled) {
          logger.info(
            'OpenRiti auth provider disabled via openriti.features.auth.enabled=false',
          );
          return;
        }

        providers.registerProvider({
          providerId: 'openriti-auth',
          factory: createOAuthProviderFactory({
            authenticator: openRitiAuthenticator,
            signInResolver: async (info, ctx) => {
              const claims = await resolveOpenRitiSignIn(
                {
                  email: info.profile?.email,
                  accessToken: (info.result as any).session?.accessToken,
                  userinfo: (info.result as any).fullProfile?.userinfo,
                },
                { logger, discovery, auth },
              );
              return ctx.issueToken({ claims });
            },
          }),
        });

        logger.info('OpenRiti auth provider registered');
      },
    });
  },
});
