import { Request } from 'express';
import { OpenRitiTokenService } from './OpenRitiTokenService';

/**
 * No-op implementation of OpenRitiTokenService.
 * Used when authentication is disabled (openriti.features.auth.enabled = false).
 * All token operations return undefined or false.
 */
export class NoOpTokenService implements OpenRitiTokenService {
  getUserToken(_req: Request): string | undefined {
    return undefined;
  }

  getUserTokenRequired(_req: Request): string {
    throw new Error(
      'Authentication is disabled (openriti.features.auth.enabled = false)',
    );
  }

  async getServiceToken(): Promise<string> {
    throw new Error('Authentication is disabled - no service token available');
  }

  hasServiceCredentials(): boolean {
    return false;
  }
}
