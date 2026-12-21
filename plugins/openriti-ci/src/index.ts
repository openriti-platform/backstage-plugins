// Plugin exports - Workflows is exported as a routable extension
export { openritiCiPlugin, WorkflowsPage } from './plugin';

// Component exports for direct use (non-routable components only)
export { Workflows } from './components/Workflows';

// Component exports for direct use (non-routable components only)
export { BuildStatusChip } from './components';

// Hook exports
export { useAsyncOperation } from './hooks';
export {
  useLatestFailedRun,
  type LatestFailedRunResult,
} from './hooks/useLatestFailedRun';
export { useWorkflowData } from './hooks/useWorkflowData';

// API exports
export { openRitiCiClientApiRef } from './api/OpenRitiCiClientApi';
export type {
  OpenRitiCiClientApi,
  WorkflowSchemaResponse,
} from './api/OpenRitiCiClientApi';
export { OpenRitiCiClient } from './api/OpenRitiCiClient';
