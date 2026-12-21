import {
  resolvePackagePath,
  type DatabaseService,
} from '@backstage/backend-plugin-api';

type Knex = Awaited<ReturnType<DatabaseService['getClient']>>;

const PACKAGE =
  '@openriti/backstage-plugin-tech-insights-backend-module-dynamic-checks';

/** Seed migrations of the checks an OpenRiti portal starts with. */
export const OPENRITI_STARTER_CHECKS_DIR = resolvePackagePath(
  PACKAGE,
  'starter-checks/openriti',
);

/**
 * Adds the OpenRiti starter checks that this database hasn't been given
 * yet. Each seed file runs once per database, so a starter check that is
 * later edited, unpublished or deleted stays that way.
 *
 * The seed files keep their own ledger, apart from the schema migrations.
 * Turning the starter checks on later still seeds them, and turning them off
 * again leaves the schema ledger with no entry whose file knex can't find.
 * Call this after the schema migrations, which create the table it fills.
 */
export async function seedOpenRitiStarterChecks(client: Knex): Promise<void> {
  await client.migrate.latest({
    directory: OPENRITI_STARTER_CHECKS_DIR,
    tableName: 'dynamic_checks_openriti_starter_migrations',
  });
}
