import { createBackendModule } from '@backstage/backend-plugin-api';
import { techInsightsFactRetrieversExtensionPoint } from '@backstage-community/plugin-tech-insights-node';
import { openRitiTokenServiceRef } from '@openriti/openriti-auth';
import {
  createOpenRitiAlertingFactRetriever,
  OPENRITI_ALERTING_FACT_RETRIEVER_ID,
} from './openritiAlertingFactRetriever';
import {
  createOpenRitiBuildFactRetriever,
  OPENRITI_BUILD_FACT_RETRIEVER_ID,
} from './openritiBuildFactRetriever';
import {
  createOpenRitiComponentTypeFactRetriever,
  OPENRITI_COMPONENT_TYPE_FACT_RETRIEVER_ID,
} from './openritiComponentTypeFactRetriever';
import {
  createOpenRitiDeploymentFactRetriever,
  OPENRITI_DEPLOYMENT_FACT_RETRIEVER_ID,
} from './openritiDeploymentFactRetriever';

export const techInsightsModuleOpenRiti = createBackendModule({
  pluginId: 'tech-insights',
  moduleId: 'openriti',
  register(reg) {
    reg.registerInit({
      deps: {
        factRetrievers: techInsightsFactRetrieversExtensionPoint,
        tokenService: openRitiTokenServiceRef,
      },
      async init({ factRetrievers, tokenService }) {
        factRetrievers.addFactRetrievers({
          [OPENRITI_COMPONENT_TYPE_FACT_RETRIEVER_ID]:
            createOpenRitiComponentTypeFactRetriever(tokenService),
          [OPENRITI_DEPLOYMENT_FACT_RETRIEVER_ID]:
            createOpenRitiDeploymentFactRetriever(tokenService),
          [OPENRITI_BUILD_FACT_RETRIEVER_ID]:
            createOpenRitiBuildFactRetriever(tokenService),
          [OPENRITI_ALERTING_FACT_RETRIEVER_ID]:
            createOpenRitiAlertingFactRetriever(tokenService),
        });
      },
    });
  },
});
