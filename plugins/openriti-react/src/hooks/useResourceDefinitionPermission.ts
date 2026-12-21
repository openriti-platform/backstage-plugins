import { useEntity } from '@backstage/plugin-catalog-react';
import { stringifyEntityRef } from '@backstage/catalog-model';
import { usePermission } from '@backstage/plugin-permission-react';
import type {
  BasicPermission,
  ResourcePermission,
} from '@backstage/plugin-permission-common';
import {
  openritiComponentUpdatePermission,
  openritiComponentTypeUpdatePermission,
  openritiComponentTypeDeletePermission,
  openritiTraitUpdatePermission,
  openritiTraitDeletePermission,
  openritiWorkflowUpdatePermission,
  openritiWorkflowDeletePermission,
  openritiComponentWorkflowUpdatePermission,
  openritiComponentWorkflowDeletePermission,
  openritiEnvironmentUpdatePermission,
  openritiEnvironmentDeletePermission,
  openritiNotificationChannelUpdatePermission,
  openritiNotificationChannelDeletePermission,
  openritiDataplaneUpdatePermission,
  openritiDataplaneDeletePermission,
  openritiWorkflowplaneUpdatePermission,
  openritiWorkflowplaneDeletePermission,
  openritiObservabilityplaneUpdatePermission,
  openritiObservabilityplaneDeletePermission,
  openritiDeploymentpipelineUpdatePermission,
  openritiDeploymentpipelineDeletePermission,
  openritiClusterComponentTypeUpdatePermission,
  openritiClusterComponentTypeDeletePermission,
  openritiClusterResourceTypeUpdatePermission,
  openritiClusterResourceTypeDeletePermission,
  openritiResourceTypeUpdatePermission,
  openritiResourceTypeDeletePermission,
  openritiProjectTypeUpdatePermission,
  openritiProjectTypeDeletePermission,
  openritiClusterProjectTypeUpdatePermission,
  openritiClusterProjectTypeDeletePermission,
  openritiResourceUpdatePermission,
  openritiResourceDeletePermission,
  openritiEndpointUpdatePermission,
  openritiEndpointDeletePermission,
  openritiEndpointTypeUpdatePermission,
  openritiEndpointTypeDeletePermission,
  openritiClusterEndpointTypeUpdatePermission,
  openritiClusterEndpointTypeDeletePermission,
  openritiClusterTraitUpdatePermission,
  openritiClusterTraitDeletePermission,
  openritiClusterDataplaneUpdatePermission,
  openritiClusterDataplaneDeletePermission,
  openritiClusterWorkflowplaneUpdatePermission,
  openritiClusterWorkflowplaneDeletePermission,
  openritiClusterObservabilityplaneUpdatePermission,
  openritiClusterObservabilityplaneDeletePermission,
  openritiClusterWorkflowUpdatePermission,
  openritiClusterWorkflowDeletePermission,
  openritiProjectUpdatePermission,
  openritiNamespaceUpdatePermission,
  openritiNamespaceDeletePermission,
} from '@openriti/backstage-plugin-common';
import { useComponentUpdateContextPermission } from './useComponentUpdateContextPermission';
import { useResourceUpdateContextPermission } from './useResourceUpdateContextPermission';

/**
 * Result of the useResourceDefinitionPermission hook.
 */
export interface UseResourceDefinitionPermissionResult {
  /** Whether the user has permission to update this resource definition */
  canUpdate: boolean;
  /** Whether the user has permission to delete this resource definition */
  canDelete: boolean;
  /** Whether any permission check is still loading */
  loading: boolean;
  /** Tooltip message when update permission is denied (empty string when allowed/loading) */
  updateDeniedTooltip: string;
  /** Tooltip message when delete permission is denied (empty string when allowed/loading) */
  deleteDeniedTooltip: string;
}

type PermissionEntry = {
  update: ResourcePermission | BasicPermission;
  delete: ResourcePermission | BasicPermission;
  isResourceScoped: boolean;
};

/**
 * Lookup map from entity kind (lowercase) to update/delete permissions.
 * Namespace-scoped kinds use ResourcePermission (require resourceRef).
 * Cluster-scoped kinds use BasicPermission (no resource context).
 *
 * Shared with `useEntityDeletePermission` (internal only — not part of the
 * package's public API).
 */
export const KIND_TO_PERMISSIONS: Record<string, PermissionEntry> = {
  system: {
    update: openritiProjectUpdatePermission,
    delete: openritiProjectUpdatePermission, // Projects use update permission; delete is handled separately
    isResourceScoped: true,
  },
  domain: {
    update: openritiNamespaceUpdatePermission,
    delete: openritiNamespaceDeletePermission,
    isResourceScoped: true,
  },
  component: {
    update: openritiComponentUpdatePermission,
    delete: openritiComponentUpdatePermission, // Components use update permission only; delete is not exposed in the UI
    isResourceScoped: true,
  },
  // Release lines are changed and deleted with their component's update permission.
  releaseline: {
    update: openritiComponentUpdatePermission,
    delete: openritiComponentUpdatePermission,
    isResourceScoped: true,
  },
  resource: {
    update: openritiResourceUpdatePermission,
    delete: openritiResourceDeletePermission,
    isResourceScoped: true,
  },
  endpoint: {
    update: openritiEndpointUpdatePermission,
    delete: openritiEndpointDeletePermission,
    isResourceScoped: true,
  },
  endpointtype: {
    update: openritiEndpointTypeUpdatePermission,
    delete: openritiEndpointTypeDeletePermission,
    isResourceScoped: true,
  },
  componenttype: {
    update: openritiComponentTypeUpdatePermission,
    delete: openritiComponentTypeDeletePermission,
    isResourceScoped: true,
  },
  resourcetype: {
    update: openritiResourceTypeUpdatePermission,
    delete: openritiResourceTypeDeletePermission,
    isResourceScoped: true,
  },
  projecttype: {
    update: openritiProjectTypeUpdatePermission,
    delete: openritiProjectTypeDeletePermission,
    isResourceScoped: true,
  },
  traittype: {
    update: openritiTraitUpdatePermission,
    delete: openritiTraitDeletePermission,
    isResourceScoped: true,
  },
  workflow: {
    update: openritiWorkflowUpdatePermission,
    delete: openritiWorkflowDeletePermission,
    isResourceScoped: true,
  },
  componentworkflow: {
    update: openritiComponentWorkflowUpdatePermission,
    delete: openritiComponentWorkflowDeletePermission,
    isResourceScoped: true,
  },
  environment: {
    update: openritiEnvironmentUpdatePermission,
    delete: openritiEnvironmentDeletePermission,
    isResourceScoped: true,
  },
  observabilityalertsnotificationchannel: {
    update: openritiNotificationChannelUpdatePermission,
    delete: openritiNotificationChannelDeletePermission,
    isResourceScoped: true,
  },
  dataplane: {
    update: openritiDataplaneUpdatePermission,
    delete: openritiDataplaneDeletePermission,
    isResourceScoped: true,
  },
  workflowplane: {
    update: openritiWorkflowplaneUpdatePermission,
    delete: openritiWorkflowplaneDeletePermission,
    isResourceScoped: true,
  },
  observabilityplane: {
    update: openritiObservabilityplaneUpdatePermission,
    delete: openritiObservabilityplaneDeletePermission,
    isResourceScoped: true,
  },
  deploymentpipeline: {
    update: openritiDeploymentpipelineUpdatePermission,
    delete: openritiDeploymentpipelineDeletePermission,
    isResourceScoped: true,
  },
  clustercomponenttype: {
    update: openritiClusterComponentTypeUpdatePermission,
    delete: openritiClusterComponentTypeDeletePermission,
    isResourceScoped: false,
  },
  clusterresourcetype: {
    update: openritiClusterResourceTypeUpdatePermission,
    delete: openritiClusterResourceTypeDeletePermission,
    isResourceScoped: false,
  },
  clusterendpointtype: {
    update: openritiClusterEndpointTypeUpdatePermission,
    delete: openritiClusterEndpointTypeDeletePermission,
    isResourceScoped: false,
  },
  clusterprojecttype: {
    update: openritiClusterProjectTypeUpdatePermission,
    delete: openritiClusterProjectTypeDeletePermission,
    isResourceScoped: false,
  },
  clustertraittype: {
    update: openritiClusterTraitUpdatePermission,
    delete: openritiClusterTraitDeletePermission,
    isResourceScoped: false,
  },
  clusterdataplane: {
    update: openritiClusterDataplaneUpdatePermission,
    delete: openritiClusterDataplaneDeletePermission,
    isResourceScoped: false,
  },
  clusterworkflowplane: {
    update: openritiClusterWorkflowplaneUpdatePermission,
    delete: openritiClusterWorkflowplaneDeletePermission,
    isResourceScoped: false,
  },
  clusterobservabilityplane: {
    update: openritiClusterObservabilityplaneUpdatePermission,
    delete: openritiClusterObservabilityplaneDeletePermission,
    isResourceScoped: false,
  },
  clusterworkflow: {
    update: openritiClusterWorkflowUpdatePermission,
    delete: openritiClusterWorkflowDeletePermission,
    isResourceScoped: false,
  },
};

// Fallback permission used when kind is unsupported to satisfy React hook rules
// (hooks must always be called the same number of times).
export const FALLBACK_PERMISSION = openritiComponentTypeUpdatePermission;

/**
 * Hook for checking if the current user has permission to update and/or delete
 * a resource definition based on the current entity's kind.
 *
 * Must be used within an EntityProvider context.
 *
 * Namespace-scoped kinds use resource-based permission checks with the entity ref.
 * Cluster-scoped kinds use basic permission checks (no resource context).
 * If the kind is not recognized, permissions default to denied.
 *
 * @example
 * ```tsx
 * const { canUpdate, canDelete, loading } = useResourceDefinitionPermission();
 *
 * if (loading) return <LoadingState />;
 *
 * return (
 *   <YamlEditor readOnly={!canUpdate} onDelete={canDelete ? handleDelete : undefined} />
 * );
 * ```
 */
export const useResourceDefinitionPermission =
  (): UseResourceDefinitionPermissionResult => {
    const { entity } = useEntity();
    const permissions = KIND_TO_PERMISSIONS[entity.kind.toLowerCase()];
    const resourceRef = stringifyEntityRef(entity);

    const updatePerm = permissions?.update ?? FALLBACK_PERMISSION;
    const deletePerm = permissions?.delete ?? FALLBACK_PERMISSION;
    const isResourceScoped = permissions?.isResourceScoped ?? true;

    // Build usePermission input based on whether the permission is resource-scoped.
    // We need to build the correct discriminated union shape for usePermission.
    const updateInput = isResourceScoped
      ? { permission: updatePerm as ResourcePermission, resourceRef }
      : { permission: updatePerm as BasicPermission };
    const deleteInput = isResourceScoped
      ? { permission: deletePerm as ResourcePermission, resourceRef }
      : { permission: deletePerm as BasicPermission };

    // Always call usePermission twice (React rules of hooks - constant call count)
    const { allowed: canUpdate, loading: updateLoading } =
      usePermission(updateInput);
    const { allowed: canDelete, loading: deleteLoading } =
      usePermission(deleteInput);

    const componentCtx = useComponentUpdateContextPermission();
    const resourceCtx = useResourceUpdateContextPermission();
    const kindLower = entity.kind.toLowerCase();
    const isComponent = kindLower === 'component';
    const isResource = kindLower === 'resource';

    // For components/resources, fold the matching `resource.*Type` ABAC
    // condition into the update decision. For every other kind, keep today's
    // behavior exactly (and deny by default when the kind is not in the map).
    let effectiveCanUpdate: boolean;
    if (isComponent) {
      effectiveCanUpdate = componentCtx.canUpdateComponent;
    } else if (isResource) {
      effectiveCanUpdate = resourceCtx.canUpdateResource;
    } else {
      effectiveCanUpdate = permissions ? canUpdate : false;
    }

    const effectiveCanDelete = permissions ? canDelete : false;
    const loading =
      updateLoading ||
      deleteLoading ||
      (isComponent ? componentCtx.loading : false) ||
      (isResource ? resourceCtx.loading : false);

    return {
      canUpdate: effectiveCanUpdate,
      canDelete: effectiveCanDelete,
      loading,
      updateDeniedTooltip:
        !effectiveCanUpdate && !loading
          ? 'You do not have permission to edit this resource'
          : '',
      deleteDeniedTooltip:
        !effectiveCanDelete && !loading
          ? 'You do not have permission to delete this resource'
          : '',
    };
  };
