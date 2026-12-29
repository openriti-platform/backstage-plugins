/**
 * Shared types for scaffolder workflow field extensions.
 */

export type WorkflowKind = 'Workflow' | 'ClusterWorkflow' | 'ComponentWorkflow';

export interface WorkflowSelection {
  kind: WorkflowKind;
  name: string;
}
