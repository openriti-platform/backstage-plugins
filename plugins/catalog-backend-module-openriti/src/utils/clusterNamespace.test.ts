import { assertValidClusterNamespace } from './clusterNamespace';

describe('assertValidClusterNamespace', () => {
  it('accepts valid namespaces', () => {
    expect(() => assertValidClusterNamespace('openriti-cluster')).not.toThrow();
    expect(() => assertValidClusterNamespace('platform')).not.toThrow();
  });

  it.each(['Not Valid', 'bad_name', '-cluster', 'a'.repeat(64)])(
    'throws for %p',
    value => {
      expect(() => assertValidClusterNamespace(value)).toThrow(
        `openriti.clusterNamespace '${value}' is not a valid catalog namespace`,
      );
    },
  );
});
