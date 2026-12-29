import { ConfigReader } from '@backstage/config';
import {
  DEFAULT_CLUSTER_NAMESPACE,
  getClusterNamespace,
} from './clusterNamespace';

describe('getClusterNamespace', () => {
  it('returns the default when nothing is configured', () => {
    expect(getClusterNamespace(new ConfigReader({}))).toBe('openriti-cluster');
    expect(DEFAULT_CLUSTER_NAMESPACE).toBe('openriti-cluster');
  });

  it('returns the default when no config is given', () => {
    expect(getClusterNamespace()).toBe(DEFAULT_CLUSTER_NAMESPACE);
  });

  it('returns the configured value', () => {
    const config = new ConfigReader({
      openriti: { clusterNamespace: 'platform-cluster' },
    });
    expect(getClusterNamespace(config)).toBe('platform-cluster');
  });

  it('falls back to the default for a blank value', () => {
    const config = new ConfigReader({ openriti: { clusterNamespace: '  ' } });
    expect(getClusterNamespace(config)).toBe(DEFAULT_CLUSTER_NAMESPACE);
  });
});
