import { LoggerService } from '@backstage/backend-plugin-api';
import { createOpenRitiApiClient } from '@openriti/openriti-client-node';
import { OpenRitiTokenService } from '@openriti/openriti-auth';

export type OpenRitiApiClient = ReturnType<typeof createOpenRitiApiClient>;

/**
 * Builds an authenticated OpenRiti API client. Acquires a service token
 * via the optional `OpenRitiTokenService`; if token acquisition fails,
 * logs a warning and returns an unauthenticated client.
 */
export async function createAuthenticatedOpenRitiApiClient(opts: {
  baseUrl: string;
  logger: LoggerService;
  tokenService?: OpenRitiTokenService;
}): Promise<OpenRitiApiClient> {
  const { baseUrl, logger, tokenService } = opts;
  let token: string | undefined;
  if (tokenService?.hasServiceCredentials()) {
    try {
      token = await tokenService.getServiceToken();
    } catch (error) {
      logger.warn(
        `Failed to get service token, continuing without auth: ${error}`,
      );
    }
  }
  return createOpenRitiApiClient({ baseUrl, token, logger });
}
