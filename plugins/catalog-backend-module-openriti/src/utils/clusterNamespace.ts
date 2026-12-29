import { makeValidator } from '@backstage/catalog-model';

/** Throws if the configured cluster namespace is not a valid catalog namespace. */
export function assertValidClusterNamespace(namespace: string): void {
  if (!makeValidator().isValidNamespace(namespace)) {
    throw new Error(
      `openriti.clusterNamespace '${namespace}' is not a valid catalog namespace`,
    );
  }
}
