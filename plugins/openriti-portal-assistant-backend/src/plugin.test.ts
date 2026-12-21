import { mockServices, startTestBackend } from '@backstage/backend-test-utils';

import { openritiPortalAssistantBackendPlugin } from './plugin';

describe('openritiPortalAssistantBackendPlugin', () => {
  it('starts cleanly when openriti.portalAssistantUrl is not set', async () => {
    // The plugin must self-disable rather than crash — the frontend
    // feature flag is the primary gate, so a Backstage that ships the
    // plugin but has no upstream configured should still boot.
    const { server } = await startTestBackend({
      features: [
        openritiPortalAssistantBackendPlugin,
        mockServices.rootConfig.factory({ data: {} }),
      ],
    });

    expect(server).toBeDefined();
  });

  it('starts cleanly with openriti.portalAssistantUrl configured', async () => {
    const { server } = await startTestBackend({
      features: [
        openritiPortalAssistantBackendPlugin,
        mockServices.rootConfig.factory({
          data: {
            openriti: {
              portalAssistantUrl: 'http://example.invalid',
            },
          },
        }),
      ],
    });

    expect(server).toBeDefined();
  });
});
