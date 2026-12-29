import {
  CatalogProcessor,
  CatalogProcessorEmit,
  processingResult,
} from '@backstage/plugin-catalog-node';
import { LocationSpec } from '@backstage/plugin-catalog-common';
import {
  RITI_ANNOTATIONS,
  RELATION_BUILDS_ON,
  RELATION_BUILDS,
  DEFAULT_CLUSTER_NAMESPACE,
} from '@openriti/backstage-plugin-common';
import { ClusterWorkflowEntityV1alpha1 } from '../kinds/ClusterWorkflowEntityV1alpha1';

/**
 * Processor for ClusterWorkflow entities
 */
export class ClusterWorkflowEntityProcessor implements CatalogProcessor {
  private readonly clusterNamespace: string;

  constructor(options: { clusterNamespace?: string } = {}) {
    this.clusterNamespace =
      options.clusterNamespace || DEFAULT_CLUSTER_NAMESPACE;
  }

  getProcessorName(): string {
    return 'ClusterWorkflowEntityProcessor';
  }

  async validateEntityKind(
    entity: ClusterWorkflowEntityV1alpha1,
  ): Promise<boolean> {
    return entity.kind === 'ClusterWorkflow';
  }

  async postProcessEntity(
    entity: ClusterWorkflowEntityV1alpha1,
    _location: LocationSpec,
    emit: CatalogProcessorEmit,
  ): Promise<ClusterWorkflowEntityV1alpha1> {
    if (entity.kind === 'ClusterWorkflow') {
      // Emit buildsOn/builds relationship to ClusterWorkflowPlane
      const annotations = entity.metadata.annotations || {};
      const workflowPlaneRef =
        annotations[RITI_ANNOTATIONS.WORKFLOW_PLANE_REF]?.trim();

      if (workflowPlaneRef) {
        // The workflow plane is cluster-scoped too, so it shares this namespace.
        const clusterNamespace =
          entity.metadata.namespace || this.clusterNamespace;
        const sourceRef = {
          kind: 'clusterworkflow',
          namespace: clusterNamespace,
          name: entity.metadata.name,
        };
        const targetRef = {
          kind: 'clusterworkflowplane',
          namespace: clusterNamespace,
          name: workflowPlaneRef,
        };
        emit(
          processingResult.relation({
            source: sourceRef,
            target: targetRef,
            type: RELATION_BUILDS_ON,
          }),
        );
        emit(
          processingResult.relation({
            source: targetRef,
            target: sourceRef,
            type: RELATION_BUILDS,
          }),
        );
      }
    }

    return entity;
  }

  async preProcessEntity(
    entity: ClusterWorkflowEntityV1alpha1,
    _location: LocationSpec,
    _emit: CatalogProcessorEmit,
  ): Promise<ClusterWorkflowEntityV1alpha1> {
    return entity;
  }

  async processEntity(
    entity: ClusterWorkflowEntityV1alpha1,
    location: LocationSpec,
    emit: CatalogProcessorEmit,
  ): Promise<ClusterWorkflowEntityV1alpha1> {
    if (entity.kind !== 'ClusterWorkflow') {
      return entity;
    }

    emit(processingResult.entity(location, entity));

    return entity;
  }
}
