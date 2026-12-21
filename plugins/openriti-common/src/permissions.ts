import { createPermission } from '@backstage/plugin-permission-common';

/**
 * Resource type identifiers for OpenRiti entities.
 * Used for resource-based permission checks.
 */
export const OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE =
  'openriti-namespaced-resource';
export const OPENRITI_RESOURCE_TYPE_PROJECT = 'openriti-project';

/**
 * Permission to create a new component.
 * Requires organization and project context.
 */
export const openritiComponentCreatePermission = createPermission({
  name: 'openriti.component.create',
  attributes: { action: 'create' },
});

/**
 * Permission to read/view a component.
 * Resource-based: requires the specific component context.
 */
export const openritiComponentReadPermission = createPermission({
  name: 'openriti.component.read',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to trigger a build for a component.
 * Resource-based: requires the specific component context.
 */
export const openritiComponentBuildPermission = createPermission({
  name: 'openriti.component.build',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to view builds of a component.
 * Resource-based: requires the specific component context.
 */
export const openritiComponentViewBuildsPermission = createPermission({
  name: 'openriti.component.viewbuilds',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to create a release binding (deploy a component to an environment).
 * Resource-based: requires the specific component context.
 */
export const openritiReleaseBindingCreatePermission = createPermission({
  name: 'openriti.releasebinding.create',
  attributes: { action: 'create' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update component configuration (traits, workload, etc.).
 * Resource-based: requires the specific component context.
 */
export const openritiComponentUpdatePermission = createPermission({
  name: 'openriti.component.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update workload configuration.
 * Resource-based: requires the specific component context.
 */
export const openritiWorkloadUpdatePermission = createPermission({
  name: 'openriti.workload.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to create a new project.
 * Requires organization context.
 */
export const openritiProjectCreatePermission = createPermission({
  name: 'openriti.project.create',
  attributes: { action: 'create' },
});

/**
 * Scoped permission to create a component within a specific project/namespace.
 * Resource-based: evaluates deny paths against entity scope.
 * Use on project pages where entity context is available.
 */
export const openritiComponentCreateScopedPermission = createPermission({
  name: 'openriti.component.create.scoped',
  attributes: { action: 'create' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Scoped permission to create a project within a specific namespace.
 * Resource-based: evaluates deny paths against entity scope.
 * Use on namespace pages where entity context is available.
 */
export const openritiProjectCreateScopedPermission = createPermission({
  name: 'openriti.project.create.scoped',
  attributes: { action: 'create' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to read/view a project.
 * Resource-based: requires the specific project context.
 */
export const openritiProjectReadPermission = createPermission({
  name: 'openriti.project.read',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_PROJECT,
});

/**
 * Permission to update a project.
 * Resource-based: requires the specific project context.
 */
export const openritiProjectUpdatePermission = createPermission({
  name: 'openriti.project.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_PROJECT,
});

/**
 * Permission to read/view namespace details.
 * Namespace-scoped permission.
 */
export const openritiNamespaceReadPermission = createPermission({
  name: 'openriti.namespace.read',
  attributes: { action: 'read' },
});

/**
 * Permission to create a new environment.
 * Requires organization context.
 */
export const openritiEnvironmentCreatePermission = createPermission({
  name: 'openriti.environment.create',
  attributes: { action: 'create' },
});

/**
 * Permission to read/view environments.
 * Org-scoped permission.
 */
export const openritiEnvironmentReadPermission = createPermission({
  name: 'openriti.environment.read',
  attributes: { action: 'read' },
});

/**
 * Permission to create a new notification channel.
 * Requires organization context.
 */
export const openritiNotificationChannelCreatePermission = createPermission({
  name: 'openriti.notificationchannel.create',
  attributes: { action: 'create' },
});

/**
 * Permission to read/view notification channels.
 * Org-scoped permission.
 */
export const openritiNotificationChannelReadPermission = createPermission({
  name: 'openriti.notificationchannel.read',
  attributes: { action: 'read' },
});

/**
 * Permission to create a new namespace (organization).
 * Requires organization context.
 */
export const openritiNamespaceCreatePermission = createPermission({
  name: 'openriti.namespace.create',
  attributes: { action: 'create' },
});

/**
 * Permission to update a namespace.
 * Resource-based: requires the specific entity context.
 */
export const openritiNamespaceUpdatePermission = createPermission({
  name: 'openriti.namespace.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a namespace.
 * Resource-based: requires the specific entity context.
 */
export const openritiNamespaceDeletePermission = createPermission({
  name: 'openriti.namespace.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to create a new trait.
 * Requires organization context.
 */
export const openritiTraitCreatePermission = createPermission({
  name: 'openriti.trait.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new component type.
 * Requires organization context.
 */
export const openritiComponentTypeCreatePermission = createPermission({
  name: 'openriti.componenttype.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new resource type.
 * Requires organization context.
 */
export const openritiResourceTypeCreatePermission = createPermission({
  name: 'openriti.resourcetype.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new project type.
 * Requires organization context.
 */
export const openritiProjectTypeCreatePermission = createPermission({
  name: 'openriti.projecttype.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new resource (developer-facing managed
 * infrastructure dependency). Project context resolved server-side.
 */
export const openritiResourceCreatePermission = createPermission({
  name: 'openriti.resource.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new endpoint in a project. Project context resolved
 * server-side.
 */
export const openritiEndpointCreatePermission = createPermission({
  name: 'openriti.endpoint.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new cluster component type.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterComponentTypeCreatePermission = createPermission({
  name: 'openriti.clustercomponenttype.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new cluster resource type.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterResourceTypeCreatePermission = createPermission({
  name: 'openriti.clusterresourcetype.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new cluster project type.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterProjectTypeCreatePermission = createPermission({
  name: 'openriti.clusterprojecttype.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new cluster trait.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterTraitCreatePermission = createPermission({
  name: 'openriti.clustertrait.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new workflow.
 * Requires organization context.
 */
export const openritiWorkflowCreatePermission = createPermission({
  name: 'openriti.workflow.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new cluster workflow.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterWorkflowCreatePermission = createPermission({
  name: 'openriti.clusterworkflow.create',
  attributes: { action: 'create' },
});

/**
 * Permission to create a new component workflow.
 * Requires organization context.
 */
export const openritiComponentWorkflowCreatePermission = createPermission({
  name: 'openriti.componentworkflow.create',
  attributes: { action: 'create' },
});

// --- Update & Delete permissions for resource definition kinds ---

/**
 * Permission to update a component type.
 * Resource-based: requires the specific entity context.
 */
export const openritiComponentTypeUpdatePermission = createPermission({
  name: 'openriti.componenttype.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a component type.
 * Resource-based: requires the specific entity context.
 */
export const openritiComponentTypeDeletePermission = createPermission({
  name: 'openriti.componenttype.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update a resource type.
 * Resource-based: requires the specific entity context.
 */
export const openritiResourceTypeUpdatePermission = createPermission({
  name: 'openriti.resourcetype.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a resource type.
 * Resource-based: requires the specific entity context.
 */
export const openritiResourceTypeDeletePermission = createPermission({
  name: 'openriti.resourcetype.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update a project type.
 * Resource-based: requires the specific entity context.
 */
export const openritiProjectTypeUpdatePermission = createPermission({
  name: 'openriti.projecttype.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a project type.
 * Resource-based: requires the specific entity context.
 */
export const openritiProjectTypeDeletePermission = createPermission({
  name: 'openriti.projecttype.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update a resource.
 * Resource-based: requires the specific entity context.
 */
export const openritiResourceUpdatePermission = createPermission({
  name: 'openriti.resource.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a resource.
 * Resource-based: requires the specific entity context.
 */
export const openritiResourceDeletePermission = createPermission({
  name: 'openriti.resource.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update an endpoint.
 * Resource-based: requires the specific entity context.
 */
export const openritiEndpointUpdatePermission = createPermission({
  name: 'openriti.endpoint.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete an endpoint.
 * Resource-based: requires the specific entity context.
 */
export const openritiEndpointDeletePermission = createPermission({
  name: 'openriti.endpoint.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update an endpoint type.
 * Resource-based: requires the specific entity context.
 */
export const openritiEndpointTypeUpdatePermission = createPermission({
  name: 'openriti.endpointtype.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete an endpoint type.
 * Resource-based: requires the specific entity context.
 */
export const openritiEndpointTypeDeletePermission = createPermission({
  name: 'openriti.endpointtype.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update a trait.
 * Resource-based: requires the specific entity context.
 */
export const openritiTraitUpdatePermission = createPermission({
  name: 'openriti.trait.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a trait.
 * Resource-based: requires the specific entity context.
 */
export const openritiTraitDeletePermission = createPermission({
  name: 'openriti.trait.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update a workflow.
 * Resource-based: requires the specific entity context.
 */
export const openritiWorkflowUpdatePermission = createPermission({
  name: 'openriti.workflow.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a workflow.
 * Resource-based: requires the specific entity context.
 */
export const openritiWorkflowDeletePermission = createPermission({
  name: 'openriti.workflow.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update a component workflow.
 * Resource-based: requires the specific entity context.
 */
export const openritiComponentWorkflowUpdatePermission = createPermission({
  name: 'openriti.componentworkflow.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a component workflow.
 * Resource-based: requires entity context.
 */
export const openritiComponentWorkflowDeletePermission = createPermission({
  name: 'openriti.componentworkflow.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update an environment.
 * Resource-based: requires entity context.
 */
export const openritiEnvironmentUpdatePermission = createPermission({
  name: 'openriti.environment.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete an environment.
 * Resource-based: requires entity context.
 */
export const openritiEnvironmentDeletePermission = createPermission({
  name: 'openriti.environment.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update a notification channel.
 * Resource-based: requires entity context.
 */
export const openritiNotificationChannelUpdatePermission = createPermission({
  name: 'openriti.notificationchannel.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a notification channel.
 * Resource-based: requires entity context.
 */
export const openritiNotificationChannelDeletePermission = createPermission({
  name: 'openriti.notificationchannel.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update a dataplane.
 * Resource-based: requires entity context.
 */
export const openritiDataplaneUpdatePermission = createPermission({
  name: 'openriti.dataplane.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a dataplane.
 * Resource-based: requires entity context.
 */
export const openritiDataplaneDeletePermission = createPermission({
  name: 'openriti.dataplane.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update a workflowplane.
 * Resource-based: requires entity context.
 */
export const openritiWorkflowplaneUpdatePermission = createPermission({
  name: 'openriti.workflowplane.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a workflowplane.
 * Resource-based: requires entity context.
 */
export const openritiWorkflowplaneDeletePermission = createPermission({
  name: 'openriti.workflowplane.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update an observability plane.
 * Resource-based: requires entity context.
 */
export const openritiObservabilityplaneUpdatePermission = createPermission({
  name: 'openriti.observabilityplane.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete an observability plane.
 * Resource-based: requires entity context.
 */
export const openritiObservabilityplaneDeletePermission = createPermission({
  name: 'openriti.observabilityplane.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to create a new deployment pipeline.
 * Org-scoped permission (no resource context required).
 */
export const openritiDeploymentpipelineCreatePermission = createPermission({
  name: 'openriti.deploymentpipeline.create',
  attributes: { action: 'create' },
});

/**
 * Permission to update a deployment pipeline.
 * Resource-based: requires entity context.
 */
export const openritiDeploymentpipelineUpdatePermission = createPermission({
  name: 'openriti.deploymentpipeline.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a deployment pipeline.
 * Resource-based: requires entity context.
 */
export const openritiDeploymentpipelineDeletePermission = createPermission({
  name: 'openriti.deploymentpipeline.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update a cluster component type.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterComponentTypeUpdatePermission = createPermission({
  name: 'openriti.clustercomponenttype.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a cluster component type.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterComponentTypeDeletePermission = createPermission({
  name: 'openriti.clustercomponenttype.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to update a cluster resource type.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterResourceTypeUpdatePermission = createPermission({
  name: 'openriti.clusterresourcetype.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a cluster resource type.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterResourceTypeDeletePermission = createPermission({
  name: 'openriti.clusterresourcetype.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to update a cluster endpoint type.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterEndpointTypeUpdatePermission = createPermission({
  name: 'openriti.clusterendpointtype.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a cluster endpoint type.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterEndpointTypeDeletePermission = createPermission({
  name: 'openriti.clusterendpointtype.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to update a cluster project type.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterProjectTypeUpdatePermission = createPermission({
  name: 'openriti.clusterprojecttype.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a cluster project type.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterProjectTypeDeletePermission = createPermission({
  name: 'openriti.clusterprojecttype.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to update a cluster trait.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterTraitUpdatePermission = createPermission({
  name: 'openriti.clustertrait.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a cluster trait.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterTraitDeletePermission = createPermission({
  name: 'openriti.clustertrait.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to update a cluster dataplane.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterDataplaneUpdatePermission = createPermission({
  name: 'openriti.clusterdataplane.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a cluster dataplane.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterDataplaneDeletePermission = createPermission({
  name: 'openriti.clusterdataplane.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to update a cluster workflowplane.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterWorkflowplaneUpdatePermission = createPermission({
  name: 'openriti.clusterworkflowplane.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a cluster workflowplane.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterWorkflowplaneDeletePermission = createPermission({
  name: 'openriti.clusterworkflowplane.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to update a cluster observability plane.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterObservabilityplaneUpdatePermission =
  createPermission({
    name: 'openriti.clusterobservabilityplane.update',
    attributes: { action: 'update' },
  });

/**
 * Permission to delete a cluster observability plane.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterObservabilityplaneDeletePermission =
  createPermission({
    name: 'openriti.clusterobservabilityplane.delete',
    attributes: { action: 'delete' },
  });

/**
 * Permission to update a cluster workflow.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterWorkflowUpdatePermission = createPermission({
  name: 'openriti.clusterworkflow.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a cluster workflow.
 * Cluster-scoped permission (no namespace context required).
 */
export const openritiClusterWorkflowDeletePermission = createPermission({
  name: 'openriti.clusterworkflow.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to create a new component release.
 * Requires component context.
 */
export const openritiReleaseCreatePermission = createPermission({
  name: 'openriti.release.create',
  attributes: { action: 'create' },
});

/**
 * Permission to read/view component releases.
 * Org-scoped permission.
 */
export const openritiReleaseReadPermission = createPermission({
  name: 'openriti.release.read',
  attributes: { action: 'read' },
});

/**
 * Permission to update a release binding (e.g., undeploy a component from an environment).
 * Resource-based: requires the specific component context.
 */
export const openritiReleaseBindingUpdatePermission = createPermission({
  name: 'openriti.releasebinding.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a release binding (i.e., remove a deployment from an
 * environment). Resource-based — gates the per-env "Remove deployment" button.
 */
export const openritiReleaseBindingDeletePermission = createPermission({
  name: 'openriti.releasebinding.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to read/view release bindings.
 * Org-scoped permission.
 */
export const openritiReleaseBindingReadPermission = createPermission({
  name: 'openriti.releasebinding.read',
  attributes: { action: 'read' },
});

/**
 * Permission to update a ResourceReleaseBinding (e.g., promote to a newer
 * ResourceRelease, toggle retainPolicy). Resource-scoped: requires the
 * specific Resource entity context. Independent of the component-side
 * release-binding permissions so a PE can grant resource-only authority
 * without also granting component-binding authority.
 */
export const openritiResourceReleaseBindingUpdatePermission = createPermission({
  name: 'openriti.resourcereleasebinding.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to create a ResourceReleaseBinding (i.e., deploy a Resource to
 * an environment for the first time). Resource-scoped on the consuming
 * Resource entity.
 */
export const openritiResourceReleaseBindingCreatePermission = createPermission({
  name: 'openriti.resourcereleasebinding.create',
  attributes: { action: 'create' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete a ResourceReleaseBinding (i.e., undeploy a Resource
 * from an environment). The Resource controller's PV-style finalizer honours
 * `spec.retainPolicy=Retain` and may keep DP-side state alive even after the
 * binding is removed; the UI surfaces this explicitly in its confirm dialog.
 */
export const openritiResourceReleaseBindingDeletePermission = createPermission({
  name: 'openriti.resourcereleasebinding.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to update an EndpointReleaseBinding (promote to a newer
 * EndpointRelease, or save per-environment overrides). Resource-scoped on the
 * Endpoint entity, and independent of the component and resource binding
 * permissions.
 */
export const openritiEndpointReleaseBindingUpdatePermission = createPermission({
  name: 'openriti.endpointreleasebinding.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to create an EndpointReleaseBinding (deploy an Endpoint to an
 * environment for the first time). Resource-scoped on the Endpoint entity.
 */
export const openritiEndpointReleaseBindingCreatePermission = createPermission({
  name: 'openriti.endpointreleasebinding.create',
  attributes: { action: 'create' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to delete an EndpointReleaseBinding (undeploy an Endpoint from an
 * environment, removing its routes there). Resource-scoped on the Endpoint
 * entity.
 */
export const openritiEndpointReleaseBindingDeletePermission = createPermission({
  name: 'openriti.endpointreleasebinding.delete',
  attributes: { action: 'delete' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Resource-scoped variant of the release-binding view permission. Used by
 * per-env hooks so ABAC `resource.environment` constraints on
 * `releasebinding:view` can hide the body of individual env cards even
 * when the org-level read permission is allowed.
 */
export const openritiReleaseBindingViewPermission = createPermission({
  name: 'openriti.releasebinding.view',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to view roles.
 * Org-scoped permission.
 */
export const openritiRoleViewPermission = createPermission({
  name: 'openriti.role.view',
  attributes: { action: 'read' },
});

/**
 * Permission to create a new role.
 * Org-scoped permission.
 */
export const openritiRoleCreatePermission = createPermission({
  name: 'openriti.role.create',
  attributes: { action: 'create' },
});

/**
 * Permission to update an existing role.
 * Org-scoped permission.
 */
export const openritiRoleUpdatePermission = createPermission({
  name: 'openriti.role.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a role.
 * Org-scoped permission.
 */
export const openritiRoleDeletePermission = createPermission({
  name: 'openriti.role.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to view cluster roles.
 * Org-scoped permission.
 */
export const openritiClusterRoleViewPermission = createPermission({
  name: 'openriti.clusterrole.view',
  attributes: { action: 'read' },
});

/**
 * Permission to create a new cluster role.
 * Org-scoped permission.
 */
export const openritiClusterRoleCreatePermission = createPermission({
  name: 'openriti.clusterrole.create',
  attributes: { action: 'create' },
});

/**
 * Permission to update an existing cluster role.
 * Org-scoped permission.
 */
export const openritiClusterRoleUpdatePermission = createPermission({
  name: 'openriti.clusterrole.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a cluster role.
 * Org-scoped permission.
 */
export const openritiClusterRoleDeletePermission = createPermission({
  name: 'openriti.clusterrole.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to view role bindings.
 * Org-scoped permission.
 */
export const openritiRoleMappingViewPermission = createPermission({
  name: 'openriti.rolemapping.view',
  attributes: { action: 'read' },
});

/**
 * Permission to create a new role mapping.
 * Org-scoped permission.
 */
export const openritiRoleMappingCreatePermission = createPermission({
  name: 'openriti.rolemapping.create',
  attributes: { action: 'create' },
});

/**
 * Permission to update an existing role mapping.
 * Org-scoped permission.
 */
export const openritiRoleMappingUpdatePermission = createPermission({
  name: 'openriti.rolemapping.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a role mapping.
 * Org-scoped permission.
 */
export const openritiRoleMappingDeletePermission = createPermission({
  name: 'openriti.rolemapping.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to view cluster role bindings.
 * Org-scoped permission.
 */
export const openritiClusterRoleMappingViewPermission = createPermission({
  name: 'openriti.clusterrolemapping.view',
  attributes: { action: 'read' },
});

/**
 * Permission to create a new cluster role mapping.
 * Org-scoped permission.
 */
export const openritiClusterRoleMappingCreatePermission = createPermission({
  name: 'openriti.clusterrolemapping.create',
  attributes: { action: 'create' },
});

/**
 * Permission to update an existing cluster role mapping.
 * Org-scoped permission.
 */
export const openritiClusterRoleMappingUpdatePermission = createPermission({
  name: 'openriti.clusterrolemapping.update',
  attributes: { action: 'update' },
});

/**
 * Permission to delete a cluster role mapping.
 * Org-scoped permission.
 */
export const openritiClusterRoleMappingDeletePermission = createPermission({
  name: 'openriti.clusterrolemapping.delete',
  attributes: { action: 'delete' },
});

/**
 * Permission to exec into a running pod for a component.
 * Resource-based: requires the specific component context.
 * Supports ABAC environment constraints (e.g. restrict to non-production).
 */
export const openritiExecPermission = createPermission({
  name: 'openriti.exec',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to view logs for a component.
 * Resource-based: requires the specific component context.
 */
export const openritiLogsViewPermission = createPermission({
  name: 'openriti.logs.view',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to view platform (system component) logs.
 *
 * Deliberately NOT resource-based. Platform logs are not owned by any project or
 * component, and because collection is not gated this reads every log the
 * observability plane holds - user workload logs included - with no ownership check.
 * It maps to the cluster-scoped `platformlogs:view` action, which only a
 * cluster-scoped role binding can satisfy.
 */
export const openritiPlatformLogsViewPermission = createPermission({
  name: 'openriti.platformlogs.view',
  attributes: { action: 'read' },
});

/**
 * Permission to view Kubernetes events for a component.
 * Resource-based: requires the specific component context.
 */
export const openritiEventsViewPermission = createPermission({
  name: 'openriti.events.view',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to view metrics for a component.
 * Resource-based: requires the specific component context.
 */
export const openritiMetricsViewPermission = createPermission({
  name: 'openriti.metrics.view',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to view traces for a project.
 * Resource-based: requires the specific project context.
 */
export const openritiTracesViewPermission = createPermission({
  name: 'openriti.traces.view',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_PROJECT,
});

/**
 * Permission to view RCA reports for a project.
 * Resource-based: requires the specific project context.
 */
export const openritiRcaViewPermission = createPermission({
  name: 'openriti.rca.view',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_PROJECT,
});

/**
 * Permission to update RCA reports for a project (apply/dismiss fixes).
 * Resource-based: requires the specific project context.
 */
export const openritiRcaUpdatePermission = createPermission({
  name: 'openriti.rca.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_PROJECT,
});

/**
 * Permission to update FinOps reports for a project (apply/dismiss recommendations).
 * Resource-based: requires the specific project context.
 */
export const openritiFinopsUpdatePermission = createPermission({
  name: 'openriti.finops.update',
  attributes: { action: 'update' },
  resourceType: OPENRITI_RESOURCE_TYPE_PROJECT,
});

/**
 * Permission to view traits for a component.
 * Resource-based: requires the specific component context.
 */
export const openritiTraitsViewPermission = createPermission({
  name: 'openriti.traits.view',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to view alerts for a component.
 * Resource-based: requires the specific component context.
 */
export const openritiAlertsViewPermission = createPermission({
  name: 'openriti.alerts.view',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to view Cilium Hubble wirelogs for a project/component.
 * Resource-based: scoped to the component's namespaced resource so the
 * tab is gated alongside Logs/Metrics/Alerts on the component page.
 */
export const openritiWirelogsViewPermission = createPermission({
  name: 'openriti.wirelogs.view',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to view incidents for a project.
 * Resource-based: requires the specific project context.
 */
export const openritiIncidentsViewPermission = createPermission({
  name: 'openriti.incidents.view',
  attributes: { action: 'read' },
  resourceType: OPENRITI_RESOURCE_TYPE_NAMESPACED_RESOURCE,
});

/**
 * Permission to read the audit trail.
 *
 * Not resource-based: the trail spans every namespace, so the observer
 * evaluates `auditlogs:view` at cluster scope. The tenancy filters a query
 * carries narrow the result set and never widen authorization — working in a
 * project does not confer the right to read its audit trail.
 */
export const openritiAuditLogsViewPermission = createPermission({
  name: 'openriti.auditlogs.view',
  attributes: { action: 'read' },
});

/**
 * All OpenRiti permissions exported as an array.
 * Useful for registering all permissions with the permission framework.
 */
export const openritiPermissions = [
  openritiComponentCreatePermission,
  openritiComponentReadPermission,
  openritiComponentBuildPermission,
  openritiComponentViewBuildsPermission,
  openritiReleaseBindingCreatePermission,
  openritiComponentUpdatePermission,
  openritiWorkloadUpdatePermission,
  openritiProjectCreatePermission,
  openritiProjectReadPermission,
  openritiProjectUpdatePermission,
  openritiNamespaceReadPermission,
  openritiNamespaceCreatePermission,
  openritiNamespaceUpdatePermission,
  openritiNamespaceDeletePermission,
  openritiEnvironmentCreatePermission,
  openritiEnvironmentReadPermission,
  openritiNotificationChannelCreatePermission,
  openritiNotificationChannelReadPermission,
  openritiReleaseCreatePermission,
  openritiReleaseReadPermission,
  openritiReleaseBindingReadPermission,
  openritiReleaseBindingViewPermission,
  openritiReleaseBindingUpdatePermission,
  openritiReleaseBindingDeletePermission,
  openritiResourceReleaseBindingUpdatePermission,
  openritiResourceReleaseBindingCreatePermission,
  openritiResourceReleaseBindingDeletePermission,
  openritiEndpointReleaseBindingUpdatePermission,
  openritiEndpointReleaseBindingCreatePermission,
  openritiEndpointReleaseBindingDeletePermission,
  openritiRoleViewPermission,
  openritiRoleCreatePermission,
  openritiRoleUpdatePermission,
  openritiRoleDeletePermission,
  openritiClusterRoleViewPermission,
  openritiClusterRoleCreatePermission,
  openritiClusterRoleUpdatePermission,
  openritiClusterRoleDeletePermission,
  openritiRoleMappingViewPermission,
  openritiRoleMappingCreatePermission,
  openritiRoleMappingUpdatePermission,
  openritiRoleMappingDeletePermission,
  openritiClusterRoleMappingViewPermission,
  openritiClusterRoleMappingCreatePermission,
  openritiClusterRoleMappingUpdatePermission,
  openritiClusterRoleMappingDeletePermission,
  openritiExecPermission,
  openritiLogsViewPermission,
  openritiPlatformLogsViewPermission,
  openritiEventsViewPermission,
  openritiMetricsViewPermission,
  openritiTracesViewPermission,
  openritiRcaViewPermission,
  openritiRcaUpdatePermission,
  openritiFinopsUpdatePermission,
  openritiTraitsViewPermission,
  openritiAlertsViewPermission,
  openritiWirelogsViewPermission,
  openritiIncidentsViewPermission,
  openritiAuditLogsViewPermission,
  openritiTraitCreatePermission,
  openritiComponentTypeCreatePermission,
  openritiResourceTypeCreatePermission,
  openritiProjectTypeCreatePermission,
  openritiResourceCreatePermission,
  openritiEndpointCreatePermission,
  openritiClusterComponentTypeCreatePermission,
  openritiClusterResourceTypeCreatePermission,
  openritiClusterProjectTypeCreatePermission,
  openritiClusterTraitCreatePermission,
  openritiWorkflowCreatePermission,
  openritiClusterWorkflowCreatePermission,
  openritiComponentWorkflowCreatePermission,
  openritiDeploymentpipelineCreatePermission,
  // Update & Delete permissions for resource definition kinds
  openritiComponentTypeUpdatePermission,
  openritiComponentTypeDeletePermission,
  openritiResourceTypeUpdatePermission,
  openritiResourceTypeDeletePermission,
  openritiProjectTypeUpdatePermission,
  openritiProjectTypeDeletePermission,
  openritiResourceUpdatePermission,
  openritiResourceDeletePermission,
  openritiEndpointUpdatePermission,
  openritiEndpointDeletePermission,
  openritiEndpointTypeUpdatePermission,
  openritiEndpointTypeDeletePermission,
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
  openritiClusterEndpointTypeUpdatePermission,
  openritiClusterEndpointTypeDeletePermission,
  openritiClusterProjectTypeUpdatePermission,
  openritiClusterProjectTypeDeletePermission,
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
  // Scoped create permissions (for entity-context pages)
  openritiComponentCreateScopedPermission,
  openritiProjectCreateScopedPermission,
];

/**
 * Mapping from OpenRiti permission names to OpenRiti API action names.
 * Used by the permission policy to translate Backstage permission checks
 * to OpenRiti capability checks.
 */
export const OPENRITI_PERMISSION_TO_ACTION: Record<string, string> = {
  'openriti.component.create': 'component:create',
  'openriti.component.read': 'component:view',
  'openriti.component.update': 'component:update',
  'openriti.workload.update': 'workload:update',
  'openriti.component.build': 'workflowrun:create',
  'openriti.component.viewbuilds': 'workflowrun:view',
  'openriti.releasebinding.create': 'releasebinding:create',
  'openriti.project.create': 'project:create',
  'openriti.component.create.scoped': 'component:create',
  'openriti.project.create.scoped': 'project:create',
  'openriti.project.read': 'project:view',
  'openriti.project.update': 'project:update',
  'openriti.namespace.read': 'namespace:view',
  'openriti.namespace.create': 'namespace:create',
  'openriti.namespace.update': 'namespace:update',
  'openriti.namespace.delete': 'namespace:delete',
  'openriti.environment.create': 'environment:create',
  'openriti.environment.read': 'environment:view',
  'openriti.notificationchannel.create':
    'observabilityalertsnotificationchannel:create',
  'openriti.notificationchannel.read':
    'observabilityalertsnotificationchannel:view',
  'openriti.release.create': 'componentrelease:create',
  'openriti.release.read': 'componentrelease:view',
  'openriti.releasebinding.update': 'releasebinding:update',
  'openriti.releasebinding.delete': 'releasebinding:delete',
  'openriti.releasebinding.read': 'releasebinding:view',
  'openriti.releasebinding.view': 'releasebinding:view',
  'openriti.resourcereleasebinding.update': 'resourcereleasebinding:update',
  'openriti.resourcereleasebinding.create': 'resourcereleasebinding:create',
  'openriti.resourcereleasebinding.delete': 'resourcereleasebinding:delete',
  'openriti.endpointreleasebinding.update': 'endpointreleasebinding:update',
  'openriti.endpointreleasebinding.create': 'endpointreleasebinding:create',
  'openriti.endpointreleasebinding.delete': 'endpointreleasebinding:delete',
  'openriti.role.view': 'authzrole:view',
  'openriti.role.create': 'authzrole:create',
  'openriti.role.update': 'authzrole:update',
  'openriti.role.delete': 'authzrole:delete',
  'openriti.clusterrole.view': 'clusterauthzrole:view',
  'openriti.clusterrole.create': 'clusterauthzrole:create',
  'openriti.clusterrole.update': 'clusterauthzrole:update',
  'openriti.clusterrole.delete': 'clusterauthzrole:delete',
  'openriti.rolemapping.view': 'authzrolebinding:view',
  'openriti.rolemapping.create': 'authzrolebinding:create',
  'openriti.rolemapping.update': 'authzrolebinding:update',
  'openriti.rolemapping.delete': 'authzrolebinding:delete',
  'openriti.clusterrolemapping.view': 'clusterauthzrolebinding:view',
  'openriti.clusterrolemapping.create': 'clusterauthzrolebinding:create',
  'openriti.clusterrolemapping.update': 'clusterauthzrolebinding:update',
  'openriti.clusterrolemapping.delete': 'clusterauthzrolebinding:delete',
  'openriti.exec': 'component:exec',
  'openriti.logs.view': 'logs:view',
  'openriti.platformlogs.view': 'platformlogs:view',
  'openriti.auditlogs.view': 'auditlogs:view',
  'openriti.events.view': 'events:view',
  'openriti.alerts.view': 'alerts:view',
  'openriti.wirelogs.view': 'wirelogs:view',
  'openriti.incidents.view': 'incidents:view',
  'openriti.metrics.view': 'metrics:view',
  'openriti.traces.view': 'traces:view',
  'openriti.rca.view': 'rcareport:view',
  'openriti.rca.update': 'rcareport:update',
  'openriti.finops.update': 'finopsreport:update',
  'openriti.traits.view': 'trait:view',
  'openriti.trait.create': 'trait:create',
  'openriti.componenttype.create': 'componenttype:create',
  'openriti.resourcetype.create': 'resourcetype:create',
  'openriti.resource.create': 'resource:create',
  'openriti.endpoint.create': 'endpoint:create',
  'openriti.workflow.create': 'workflow:create',
  'openriti.clusterworkflow.create': 'clusterworkflow:create',
  'openriti.componentworkflow.create': 'workflow:create',
  'openriti.clustercomponenttype.create': 'clustercomponenttype:create',
  'openriti.clusterresourcetype.create': 'clusterresourcetype:create',
  'openriti.projecttype.create': 'projecttype:create',
  'openriti.clusterprojecttype.create': 'clusterprojecttype:create',
  'openriti.clustertrait.create': 'clustertrait:create',
  // Update & Delete actions for resource definition kinds
  'openriti.componenttype.update': 'componenttype:update',
  'openriti.componenttype.delete': 'componenttype:delete',
  'openriti.resourcetype.update': 'resourcetype:update',
  'openriti.resourcetype.delete': 'resourcetype:delete',
  'openriti.projecttype.update': 'projecttype:update',
  'openriti.projecttype.delete': 'projecttype:delete',
  'openriti.resource.update': 'resource:update',
  'openriti.endpoint.update': 'endpoint:update',
  'openriti.endpoint.delete': 'endpoint:delete',
  'openriti.endpointtype.update': 'endpointtype:update',
  'openriti.endpointtype.delete': 'endpointtype:delete',
  'openriti.resource.delete': 'resource:delete',
  'openriti.trait.update': 'trait:update',
  'openriti.trait.delete': 'trait:delete',
  'openriti.workflow.update': 'workflow:update',
  'openriti.workflow.delete': 'workflow:delete',
  'openriti.componentworkflow.update': 'workflow:update',
  'openriti.componentworkflow.delete': 'workflow:delete',
  'openriti.environment.update': 'environment:update',
  'openriti.environment.delete': 'environment:delete',
  'openriti.notificationchannel.update':
    'observabilityalertsnotificationchannel:update',
  'openriti.notificationchannel.delete':
    'observabilityalertsnotificationchannel:delete',
  'openriti.dataplane.update': 'dataplane:update',
  'openriti.dataplane.delete': 'dataplane:delete',
  'openriti.workflowplane.update': 'workflowplane:update',
  'openriti.workflowplane.delete': 'workflowplane:delete',
  'openriti.observabilityplane.update': 'observabilityplane:update',
  'openriti.observabilityplane.delete': 'observabilityplane:delete',
  'openriti.deploymentpipeline.create': 'deploymentpipeline:create',
  'openriti.deploymentpipeline.update': 'deploymentpipeline:update',
  'openriti.deploymentpipeline.delete': 'deploymentpipeline:delete',
  'openriti.clustercomponenttype.update': 'clustercomponenttype:update',
  'openriti.clustercomponenttype.delete': 'clustercomponenttype:delete',
  'openriti.clusterresourcetype.update': 'clusterresourcetype:update',
  'openriti.clusterendpointtype.update': 'clusterendpointtype:update',
  'openriti.clusterendpointtype.delete': 'clusterendpointtype:delete',
  'openriti.clusterresourcetype.delete': 'clusterresourcetype:delete',
  'openriti.clusterprojecttype.update': 'clusterprojecttype:update',
  'openriti.clusterprojecttype.delete': 'clusterprojecttype:delete',
  'openriti.clustertrait.update': 'clustertrait:update',
  'openriti.clustertrait.delete': 'clustertrait:delete',
  'openriti.clusterdataplane.update': 'clusterdataplane:update',
  'openriti.clusterdataplane.delete': 'clusterdataplane:delete',
  'openriti.clusterworkflowplane.update': 'clusterworkflowplane:update',
  'openriti.clusterworkflowplane.delete': 'clusterworkflowplane:delete',
  'openriti.clusterobservabilityplane.update':
    'clusterobservabilityplane:update',
  'openriti.clusterobservabilityplane.delete':
    'clusterobservabilityplane:delete',
  'openriti.clusterworkflow.update': 'clusterworkflow:update',
  'openriti.clusterworkflow.delete': 'clusterworkflow:delete',
};

/**
 * Mapping from Backstage catalog permissions to OpenRiti API action names.
 * Used to translate native Backstage catalog.entity.* permissions to OpenRiti
 * capability checks when the entity is an OpenRiti-managed component.
 */
export const CATALOG_PERMISSION_TO_ACTION: Record<string, string> = {
  'catalog.entity.read': 'component:view',
  'catalog.entity.delete': 'component:delete',
  'catalog.entity.refresh': 'component:update',
};

/**
 * Entity kinds that should be checked against OpenRiti permissions
 * when catalog.entity.* permissions are evaluated.
 *
 * - Component: Maps to OpenRiti components
 * - System: Maps to OpenRiti projects
 * - Domain: Maps to OpenRiti namespaces
 * - Dataplane, WorkflowPlane, ObservabilityPlane, DeploymentPipeline: Namespace-scoped infrastructure
 * - ClusterDataplane, ClusterWorkflowPlane, ClusterObservabilityPlane: Cluster-scoped infrastructure
 * - ComponentType, TraitType, Workflow, ComponentWorkflow, Environment: Namespace-scoped platform resources
 * - ClusterComponentType, ClusterTraitType, ClusterWorkflow: Cluster-scoped platform resources
 */
export const OPENRITI_MANAGED_ENTITY_KINDS = [
  'Component',
  'ReleaseLine',
  'Resource',
  'Endpoint',
  'System',
  'Domain',
  'Dataplane',
  'WorkflowPlane',
  'ObservabilityPlane',
  'DeploymentPipeline',
  'ClusterDataplane',
  'ClusterWorkflowPlane',
  'ClusterObservabilityPlane',
  'ComponentType',
  'ResourceType',
  'EndpointType',
  'ProjectType',
  'ClusterComponentType',
  'ClusterResourceType',
  'ClusterEndpointType',
  'ClusterProjectType',
  'TraitType',
  'ClusterTraitType',
  'Workflow',
  'ClusterWorkflow',
  'ComponentWorkflow',
  'Environment',
  'ObservabilityAlertsNotificationChannel',
];

/**
 * Mapping from entity kind to the OpenRiti action for each catalog permission.
 * Used to translate native Backstage catalog.entity.* permissions to OpenRiti
 * capability checks based on the entity kind.
 *
 * Each kind maps to a different resource type in OpenRiti:
 * - Component → component:* actions
 * - System → project:* actions
 * - Domain → namespace:* actions
 * - Dataplane/WorkflowPlane/ObservabilityPlane/DeploymentPipeline → respective :view actions
 * - ClusterDataplane/ClusterWorkflowPlane/ClusterObservabilityPlane → respective cluster:view actions
 * - ComponentType/TraitType/Workflow/ComponentWorkflow/Environment → respective :view actions
 * - ClusterComponentType/ClusterTraitType/ClusterWorkflow → respective cluster:view actions
 */
export const CATALOG_KIND_TO_ACTION: Record<string, Record<string, string>> = {
  component: {
    'catalog.entity.read': 'component:view',
    'catalog.entity.delete': 'component:delete',
    'catalog.entity.refresh': 'component:update',
  },
  // Release lines are read and changed through their component.
  releaseline: {
    'catalog.entity.read': 'component:view',
    'catalog.entity.delete': 'component:update',
    'catalog.entity.refresh': 'component:update',
  },
  resource: {
    'catalog.entity.read': 'resource:view',
    'catalog.entity.delete': 'resource:delete',
    'catalog.entity.refresh': 'resource:update',
  },
  endpoint: {
    'catalog.entity.read': 'endpoint:view',
    'catalog.entity.delete': 'endpoint:delete',
    'catalog.entity.refresh': 'endpoint:update',
  },
  system: {
    'catalog.entity.read': 'project:view',
  },
  domain: {
    'catalog.entity.read': 'namespace:view',
  },
  dataplane: {
    'catalog.entity.read': 'dataplane:view',
  },
  workflowplane: {
    'catalog.entity.read': 'workflowplane:view',
  },
  observabilityplane: {
    'catalog.entity.read': 'observabilityplane:view',
  },
  deploymentpipeline: {
    'catalog.entity.read': 'deploymentpipeline:view',
  },
  clusterdataplane: {
    'catalog.entity.read': 'clusterdataplane:view',
  },
  clusterworkflowplane: {
    'catalog.entity.read': 'clusterworkflowplane:view',
  },
  clusterobservabilityplane: {
    'catalog.entity.read': 'clusterobservabilityplane:view',
  },
  componenttype: {
    'catalog.entity.read': 'componenttype:view',
  },
  resourcetype: {
    'catalog.entity.read': 'resourcetype:view',
  },
  endpointtype: {
    'catalog.entity.read': 'endpointtype:view',
  },
  projecttype: {
    'catalog.entity.read': 'projecttype:view',
  },
  clustercomponenttype: {
    'catalog.entity.read': 'clustercomponenttype:view',
  },
  clusterresourcetype: {
    'catalog.entity.read': 'clusterresourcetype:view',
  },
  clusterendpointtype: {
    'catalog.entity.read': 'clusterendpointtype:view',
  },
  clusterprojecttype: {
    'catalog.entity.read': 'clusterprojecttype:view',
  },
  traittype: {
    'catalog.entity.read': 'trait:view',
  },
  clustertraittype: {
    'catalog.entity.read': 'clustertrait:view',
  },
  workflow: {
    'catalog.entity.read': 'workflow:view',
  },
  clusterworkflow: {
    'catalog.entity.read': 'clusterworkflow:view',
  },
  componentworkflow: {
    'catalog.entity.read': 'workflow:view',
  },
  environment: {
    'catalog.entity.read': 'environment:view',
  },
  observabilityalertsnotificationchannel: {
    'catalog.entity.read': 'observabilityalertsnotificationchannel:view',
  },
};
