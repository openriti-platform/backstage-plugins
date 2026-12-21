import { render, screen } from '@testing-library/react';
import { TestApiProvider } from '@backstage/test-utils';
import {
  createMockOpenRitiClient,
  type MockOpenRitiClient,
} from '@openriti/test-utils';
import { openRitiClientApiRef } from '../../../../api/OpenRitiClientApi';
import { ResourceEventsTable } from './ResourceEventsTable';
import type { LayoutNode, TreeBindingKind } from './treeTypes';

const routeNode = {
  id: 'uid-1',
  kind: 'HTTPRoute',
  group: 'gateway.networking.k8s.io',
  version: 'v1',
  name: 'orders-route',
  parentIds: [],
  x: 0,
  y: 0,
  width: 100,
  height: 40,
} as LayoutNode;

const events = {
  events: [
    {
      type: 'Normal',
      reason: 'Accepted',
      message: 'route accepted',
      lastTimestamp: '2026-01-01T00:00:00Z',
    },
  ],
};

const renderTable = (
  mockClient: MockOpenRitiClient,
  bindingKind?: TreeBindingKind,
) =>
  render(
    <TestApiProvider apis={[[openRitiClientApiRef, mockClient]]}>
      <ResourceEventsTable
        node={routeNode}
        namespaceName="ns-1"
        releaseBindingName="binding-1"
        bindingKind={bindingKind}
      />
    </TestApiProvider>,
  );

const expectedParams = {
  group: 'gateway.networking.k8s.io',
  version: 'v1',
  kind: 'HTTPRoute',
  name: 'orders-route',
};

describe('ResourceEventsTable', () => {
  it("reads a release binding's events by default", async () => {
    const mockClient = createMockOpenRitiClient();
    mockClient.fetchResourceEvents.mockResolvedValue(events);

    renderTable(mockClient);

    expect(await screen.findByText('route accepted')).toBeInTheDocument();
    expect(mockClient.fetchResourceEvents).toHaveBeenCalledWith(
      'ns-1',
      'binding-1',
      expectedParams,
    );
    expect(mockClient.fetchEndpointResourceEvents).not.toHaveBeenCalled();
  });

  it("reads an endpoint release binding's events from its own API", async () => {
    const mockClient = createMockOpenRitiClient();
    mockClient.fetchEndpointResourceEvents.mockResolvedValue(events);

    renderTable(mockClient, 'EndpointReleaseBinding');

    expect(await screen.findByText('route accepted')).toBeInTheDocument();
    expect(mockClient.fetchEndpointResourceEvents).toHaveBeenCalledWith(
      'ns-1',
      'binding-1',
      expectedParams,
    );
    expect(mockClient.fetchResourceEvents).not.toHaveBeenCalled();
  });
});
