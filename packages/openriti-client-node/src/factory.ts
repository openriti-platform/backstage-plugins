/**
 * Factory functions for creating OpenRiti API clients
 *
 * @packageDocumentation
 */

import { LoggerService } from '@backstage/backend-plugin-api';
import createClient, { type ClientOptions } from 'openapi-fetch';
import type { paths as OpenRitiPaths } from './generated/openriti/types';
import type { paths as ObservabilityPaths } from './generated/observability/types';
import type { paths as AIRCAAgentPaths } from './generated/ai-rca-agent/types';
import { isTracingEnabled, createTracingMiddleware } from './tracing';

/**
 * Configuration options for OpenRiti API clients
 */
export interface OpenRitiClientConfig {
  /**
   * Base URL for the OpenRiti API
   * @example 'https://openriti.example.com'
   */
  baseUrl: string;

  /**
   * Authentication token (Bearer token)
   * If not provided, requests will be made without authentication
   */
  token?: string;

  /**
   * Custom fetch implementation
   * Useful for testing or using a specific fetch polyfill
   */
  fetchApi?: typeof fetch;

  /**
   * Optional logger for debugging
   */
  logger?: LoggerService;
}

/**
 * Configuration options for OpenRiti Observability API clients
 */
export interface OpenRitiObservabilityClientConfig {
  /**
   * Base URL for the OpenRiti Observability API
   * This URL is typically dynamically resolved from the main API
   * @example 'https://observability.openriti.example.com'
   */
  baseUrl: string;

  /**
   * Authentication token (passed as Authorization header)
   * If not provided, requests will be made without authentication
   */
  token?: string;

  /**
   * Custom fetch implementation
   * Useful for testing or using a specific fetch polyfill
   */
  fetchApi?: typeof fetch;

  /**
   * Optional logger for debugging
   */
  logger?: LoggerService;
}

/**
 * Configuration options for OpenRiti AI RCA Agent API clients
 */
export interface OpenRitiAIRCAAgentClientConfig {
  /**
   * Base URL for the OpenRiti AI RCA Agent API
   * @example 'https://ai-rca-agent.openriti.example.com'
   */
  baseUrl: string;

  /**
   * Authentication token (passed as Authorization header)
   * If not provided, requests will be made without authentication
   */
  token?: string;

  /**
   * Custom fetch implementation
   * Useful for testing or using a specific fetch polyfill
   */
  fetchApi?: typeof fetch;

  /**
   * Optional logger for debugging
   */
  logger?: LoggerService;
}

/**
 * Creates an OpenRiti API client (new 1.0 API)
 *
 * Uses K8s-style resource descriptors (metadata/spec/status) and dedicated
 * per-resource CRUD endpoints. Routes to the default OpenAPI handlers.
 *
 * @param config - Configuration options for the client
 * @returns Configured OpenRiti API client instance
 */
export function createOpenRitiApiClient(config: OpenRitiClientConfig) {
  const { baseUrl: rawBaseUrl, token, fetchApi, logger } = config;

  // Strip /api/v1 suffix since OpenAPI spec paths already include it
  const baseUrl = rawBaseUrl.replace(/\/api\/v1\/?$/, '');

  logger?.debug(`Creating OpenRiti API client with baseUrl: ${baseUrl}`);

  const clientOptions: ClientOptions = {
    baseUrl,
    fetch: fetchApi,
    headers: token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : undefined,
  };

  const client = createClient<OpenRitiPaths>(clientOptions);

  if (isTracingEnabled()) {
    client.use(createTracingMiddleware(logger));
    logger?.info('OpenRiti API client tracing enabled');
  }

  return client;
}

/**
 * Creates an OpenRiti Observability API client
 *
 * @param config - Configuration options for the client
 * @returns Configured Observability API client instance
 *
 * @example
 * ```typescript
 * const client = createOpenRitiObservabilityApiClient({
 *   baseUrl: 'https://observability.openriti.example.com',
 *   token: 'your-auth-token'
 * });
 *
 * const { data, error } = await client.POST('/api/v1/logs/query', {
 *   body: {
 *     searchScope: { namespace: 'my-namespace', component: 'my-component' },
 *     limit: 100
 *   }
 * });
 * ```
 */
export function createOpenRitiObservabilityApiClient(
  config: OpenRitiObservabilityClientConfig,
) {
  const { baseUrl, token, fetchApi, logger } = config;

  logger?.debug(
    `Creating OpenRiti Observability API client with baseUrl: ${baseUrl}`,
  );

  const clientOptions: ClientOptions = {
    baseUrl: baseUrl,
    fetch: fetchApi,
    headers: token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : undefined,
  };

  const client = createClient<ObservabilityPaths>(clientOptions);

  // Register tracing middleware if enabled via OPENRITI_CLIENT_TRACE_ENABLED env var
  if (isTracingEnabled()) {
    client.use(createTracingMiddleware(logger));
    logger?.info('OpenRiti Observability API client tracing enabled');
  }

  return client;
}

/**
 * Creates an OpenRiti AI RCA Agent API client
 *
 * @param config - Configuration options for the client
 * @returns Configured AI RCA Agent API client instance
 *
 * @example
 * ```typescript
 * const client = createOpenRitiAIRCAAgentApiClient({
 *   baseUrl: 'https://ai-rca-agent.openriti.example.com',
 *   token: 'your-auth-token'
 * });
 *
 * const response = await client.POST('/chat', {
 *   body: {
 *     reportId: 'alert-789_1704067200',
 *     projectUid: '1c4e7a9b-3f6d-4e2a-8b5c-7d9f1e3a4c6b',
 *     environmentUid: '2f5a8c1e-7d9b-4e3f-6a4c-8e1f2d7a9b5c',
 *     messages: [{ role: 'user', content: 'What caused this issue?' }]
 *   }
 * });
 * ```
 */
export function createOpenRitiAIRCAAgentApiClient(
  config: OpenRitiAIRCAAgentClientConfig,
) {
  const { baseUrl, token, fetchApi, logger } = config;

  logger?.debug(
    `Creating OpenRiti AI RCA Agent API client with baseUrl: ${baseUrl}`,
  );

  const clientOptions: ClientOptions = {
    baseUrl: baseUrl,
    fetch: fetchApi,
    headers: token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : undefined,
  };

  const client = createClient<AIRCAAgentPaths>(clientOptions);

  // Register tracing middleware if enabled via OPENRITI_CLIENT_TRACE_ENABLED env var
  if (isTracingEnabled()) {
    client.use(createTracingMiddleware(logger));
    logger?.info('OpenRiti AI RCA Agent API client tracing enabled');
  }

  return client;
}

/**
 * Helper function to create an observability client with a dynamically resolved base URL
 *
 * @param observerBaseUrl - The dynamically resolved observer URL
 * @param token - Authentication token
 * @param logger - Optional logger service
 * @returns Configured Observability API client instance
 *
 * @example
 * ```typescript
 * // After resolving the observer URL from the main API
 * const observerUrl = 'https://observability.openriti.example.com';
 * const obsClient = createObservabilityClientWithUrl(observerUrl, token, logger);
 * ```
 */
export function createObservabilityClientWithUrl(
  observerBaseUrl: string,
  token?: string,
  logger?: LoggerService,
) {
  return createOpenRitiObservabilityApiClient({
    baseUrl: observerBaseUrl,
    token,
    logger,
  });
}
