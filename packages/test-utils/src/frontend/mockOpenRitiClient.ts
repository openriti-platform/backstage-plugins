/**
 * A fully-mocked OpenRitiClientApi backed by a Proxy.
 * Any method accessed on this object is automatically a `jest.fn()`,
 * so it never goes stale when new methods are added to the interface.
 *
 * Use with `TestApiProvider` to inject into components under test.
 *
 * @example
 * ```tsx
 * import { TestApiProvider } from '@backstage/test-utils';
 * import { openRitiClientApiRef } from '@openriti/backstage-plugin';
 * import { createMockOpenRitiClient } from '@openriti/test-utils';
 *
 * const mockClient = createMockOpenRitiClient();
 * mockClient.getEnvironments.mockResolvedValue([...]);
 *
 * render(
 *   <TestApiProvider apis={[[openRitiClientApiRef, mockClient]]}>
 *     <MyComponent />
 *   </TestApiProvider>
 * );
 * ```
 */
export type MockOpenRitiClient = Record<string, jest.Mock>;

export function createMockOpenRitiClient(
  overrides: Partial<Record<string, jest.Mock>> = {},
): MockOpenRitiClient {
  const mocks: Record<string, jest.Mock> = {};
  for (const [key, value] of Object.entries(overrides)) {
    if (value) {
      mocks[key] = value;
    }
  }

  return new Proxy(mocks, {
    get(target, prop: string) {
      if (!(prop in target)) {
        target[prop] = jest.fn();
      }
      return target[prop];
    },
  }) as MockOpenRitiClient;
}
