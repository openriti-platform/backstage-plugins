/**
 * OpenRiti authentication service package.
 *
 * Provides token management for OpenRiti API integration:
 * - User token extraction from request headers
 * - Service token acquisition via OAuth2 client credentials
 * - Middleware for automatic token extraction
 *
 * @packageDocumentation
 */

export type { OpenRitiTokenService } from './OpenRitiTokenService';
export {
  DefaultOpenRitiTokenService,
  openRitiTokenServiceRef,
} from './OpenRitiTokenService';
export { NoOpTokenService } from './NoOpTokenService';

export { ClientCredentialsProvider } from './ClientCredentialsProvider';

export {
  createUserTokenMiddleware,
  getUserTokenFromRequest,
  createRequireAuthMiddleware,
  createIdpTokenHeaderMiddleware,
} from './middleware';

export {
  runWithTokenContext,
  getTokenContext,
  getUserTokenFromContext,
} from './tokenContext';
export type { OpenRitiTokenContext } from './tokenContext';

export type { OpenRitiAuthConfig, CachedToken, TokenResponse } from './types';
export { OPENRITI_TOKEN_HEADER } from './types';
