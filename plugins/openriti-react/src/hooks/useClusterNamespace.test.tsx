import { PropsWithChildren } from 'react';
import { renderHook } from '@testing-library/react';
import { configApiRef } from '@backstage/core-plugin-api';
import { TestApiProvider, mockApis } from '@backstage/test-utils';
import { useClusterNamespace } from './useClusterNamespace';

function withConfig(data: Record<string, any>) {
  return ({ children }: PropsWithChildren<{}>) => (
    <TestApiProvider apis={[[configApiRef, mockApis.config({ data })]]}>
      {children}
    </TestApiProvider>
  );
}

describe('useClusterNamespace', () => {
  it('returns the default when nothing is configured', () => {
    const { result } = renderHook(() => useClusterNamespace(), {
      wrapper: withConfig({}),
    });
    expect(result.current).toBe('openriti-cluster');
  });

  it('returns the configured namespace', () => {
    const { result } = renderHook(() => useClusterNamespace(), {
      wrapper: withConfig({ openriti: { clusterNamespace: 'platform' } }),
    });
    expect(result.current).toBe('platform');
  });

  it('returns the default when no config API is registered', () => {
    const { result } = renderHook(() => useClusterNamespace(), {
      wrapper: ({ children }: PropsWithChildren<{}>) => (
        <TestApiProvider apis={[]}>{children}</TestApiProvider>
      ),
    });
    expect(result.current).toBe('openriti-cluster');
  });
});
