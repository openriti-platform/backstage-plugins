/**
 * OpenRiti permission policy module for Backstage.
 *
 * This module integrates the OpenRiti authorization system with Backstage's
 * permission framework, allowing enterprises to use OpenRiti's role-based
 * access control for Backstage permissions.
 *
 * @packageDocumentation
 */

export { permissionModuleOpenRitiPolicy as default } from './module';
export { permissionModuleOpenRitiPolicy } from './module';

// Re-export policy for advanced usage
export { OpenRitiPermissionPolicy } from './policy';
export type { OpenRitiPermissionPolicyOptions } from './policy';

// Re-export services for testing and customization
export { AuthzProfileService, AuthzProfileCache } from './services';
export type {
  AuthzProfileServiceOptions,
  UserCapabilitiesResponse,
  OpenRitiScope,
} from './services';

// Re-export permission rules and condition exports for integration
export {
  matchesCapability,
  openritiNamespacedResourceRef,
  openritiPermissionRules,
  openritiConditions,
  createOpenRitiConditionalDecision,
  // Catalog entity permission rule (for catalog-entity resource type)
  matchesCatalogEntityCapability,
  openritiCatalogPermissionRules,
  encodeKindCapabilities,
  decodeKindCapabilities,
} from './rules';
export type {
  MatchesCapabilityParams,
  MatchesCatalogEntityCapabilityParams,
  KindCapability,
  KindCapabilities,
} from './rules';
