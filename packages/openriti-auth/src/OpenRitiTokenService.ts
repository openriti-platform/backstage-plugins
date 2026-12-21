import { Request } from 'express';
import {
  coreServices,
  createServiceFactory,
  createServiceRef,
  LoggerService,
} from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { AuthenticationError } from '@backstage/errors';
import { ClientCredentialsProvider } from './ClientCredentialsProvider';
import { NoOpTokenService } from './NoOpTokenService';
import { OPENRITI_TOKEN_HEADER, OpenRitiAuthConfig } from './types';

/**
 * Service for managing OpenRiti API authentication tokens.
 *
 * Supports two token acquisition methods:
 * 1. User tokens - extracted from request headers (for user-initiated requests)
 * 2. Service tokens - obtained via OAuth2 client credentials (for background tasks)
 */
export interface OpenRitiTokenService {
  /**
   * Extracts the user's IDP access token from the request headers.
   * Returns undefined if no token is present.
   *
   * @param req - Express request object
   * @returns The user's IDP access token, or undefined
   */
  getUserToken(req: Request): string | undefined;

  /**
   * Extracts the user's IDP access token from the request headers.
   * Throws an error if no token is present.
   *
   * @param req - Express request object
   * @returns The user's IDP access token
   * @throws AuthenticationError if no token is present
   */
  getUserTokenRequired(req: Request): string;

  /**
   * Gets a service account token for background tasks.
   * Uses OAuth2 client credentials grant flow.
   * Tokens are cached and automatically refreshed.
   *
   * @returns A valid access token for OpenRiti API
   * @throws Error if client credentials are not configured or token acquisition fails
   */
  getServiceToken(): Promise<string>;

  /**
   * Checks if client credentials are configured.
   * @returns true if service tokens can be obtained
   */
  hasServiceCredentials(): boolean;
}

/**
 * Default implementation of OpenRitiTokenService.
 */
export class DefaultOpenRitiTokenService implements OpenRitiTokenService {
  private readonly clientCredentialsProvider?: ClientCredentialsProvider;

  constructor(logger: LoggerService, authConfig?: OpenRitiAuthConfig) {
    if (authConfig) {
      this.clientCredentialsProvider = new ClientCredentialsProvider(
        authConfig,
        logger,
      );
    }
  }

  getUserToken(req: Request): string | undefined {
    const token = req.headers[OPENRITI_TOKEN_HEADER];
    if (typeof token === 'string' && token.length > 0) {
      return token;
    }
    return undefined;
  }

  getUserTokenRequired(req: Request): string {
    const token = this.getUserToken(req);
    if (!token) {
      throw new AuthenticationError(
        `Missing ${OPENRITI_TOKEN_HEADER} header. User must be authenticated to perform this action.`,
      );
    }
    return token;
  }

  async getServiceToken(): Promise<string> {
    if (!this.clientCredentialsProvider) {
      throw new Error(
        'OpenRiti client credentials are not configured. ' +
          'Configure openriti.auth.clientId, clientSecret, and tokenUrl in app-config.yaml',
      );
    }
    return this.clientCredentialsProvider.getToken();
  }

  hasServiceCredentials(): boolean {
    return !!this.clientCredentialsProvider;
  }
}

/**
 * Service reference for OpenRitiTokenService.
 * Use this to inject the service into backend plugins.
 */
export const openRitiTokenServiceRef = createServiceRef<OpenRitiTokenService>({
  id: 'openriti.token',
  defaultFactory: async service =>
    createServiceFactory({
      service,
      deps: {
        logger: coreServices.logger,
        config: coreServices.rootConfig,
      },
      async factory({ logger, config }) {
        // Check if auth is enabled (defaults to true)
        const authEnabled =
          config.getOptionalBoolean('openriti.features.auth.enabled') ?? true;

        if (!authEnabled) {
          logger.info('OpenRiti auth disabled - using no-op token service');
          return new NoOpTokenService();
        }

        const authConfig = readOpenRitiAuthConfig(config);
        return new DefaultOpenRitiTokenService(logger, authConfig);
      },
    }),
});

/**
 * Reads OpenRiti auth configuration from Backstage config.
 * Returns undefined if auth is not configured.
 */
function readOpenRitiAuthConfig(
  config: Config,
): OpenRitiAuthConfig | undefined {
  const openritiConfig = config.getOptionalConfig('openriti');
  if (!openritiConfig) {
    return undefined;
  }

  const authConfig = openritiConfig.getOptionalConfig('auth');
  if (!authConfig) {
    return undefined;
  }

  const clientId = authConfig.getOptionalString('clientId');
  const clientSecret = authConfig.getOptionalString('clientSecret');
  const tokenUrl = authConfig.getOptionalString('tokenUrl');

  // All three are required for client credentials
  if (!clientId || !clientSecret || !tokenUrl) {
    return undefined;
  }

  const scopeString = authConfig.getOptionalString('scope');
  const scopes = scopeString
    ? scopeString.split(/\s+/).filter(Boolean)
    : undefined;

  return {
    clientId,
    clientSecret,
    tokenUrl,
    scopes,
  };
}
