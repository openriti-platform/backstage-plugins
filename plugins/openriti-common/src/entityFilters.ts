import type { Entity } from '@backstage/catalog-model';
import { RITI_ANNOTATIONS, RITI_LABELS } from './constants';

/**
 * True when an entity carries the `openriti.io/managed=true` label — the
 * marker every OpenRiti entity provider stamps onto entities it emits.
 *
 * Use this as the discriminator whenever an OpenRiti blueprint's filter
 * targets an entity kind that Backstage adopters may also use (Component,
 * System, Domain, User, Group, API), OR any kind name generic enough that a
 * third-party plugin could contribute an entity of the same kind
 * (Environment, Workflow, ResourceType, etc.). Under NFS with feature
 * discovery, our blueprints auto-attach — this label keeps our layouts,
 * tabs, cards, and context-menu items from leaking onto adopter entities.
 *
 * All OpenRiti entity emitters set this label unconditionally:
 * - `catalog-backend-module-openriti` (`utils/entityTranslation.ts` +
 *   `utils/helpers.ts`) — the primary catalog sync path.
 * - Scaffolder actions do NOT emit Backstage entities directly; they
 *   produce OpenRiti API resources (`apiVersion: openriti.dev/v1alpha1`)
 *   which flow back through the catalog provider — where the label is
 *   applied. So the label survives the round-trip.
 *
 * If a new emitter is added that bypasses the catalog provider, it MUST
 * also set this label or entities will silently fall out of every OC UI.
 */
export function isOpenRitiManagedEntity(entity: Entity): boolean {
  return entity.metadata.labels?.[RITI_LABELS.MANAGED] === 'true';
}

/**
 * Higher-order helper producing a filter predicate for an
 * `EntityContentBlueprint`, `EntityCardBlueprint`, or
 * `EntityContentLayoutBlueprint`. Matches entities whose kind is in the
 * given list AND that carry the `openriti.io/managed=true` label.
 *
 * @example
 *   const componentDeployEntityContent = EntityContentBlueprint.make({
 *     name: 'component-deploy',
 *     params: {
 *       filter: isOpenRitiManagedOfKind('component'),
 *       // ...
 *     },
 *   });
 *
 * Under-the-hood: kinds are lowercased once at helper-call time; each
 * entity's `kind` is lowercased once per filter invocation. Both cheap.
 */
export function isOpenRitiManagedOfKind(
  ...kinds: string[]
): (entity: Entity) => boolean {
  const lc = new Set(kinds.map(k => k.toLowerCase()));
  return entity =>
    lc.has(entity.kind.toLowerCase()) && isOpenRitiManagedEntity(entity);
}

/**
 * True for an OpenRiti Component with release lines besides its implicit
 * main line. Its overview lists the lines, and its own tabs work on the main line.
 */
export function hasReleaseLines(entity: Entity): boolean {
  return (
    entity.kind.toLowerCase() === 'component' &&
    isOpenRitiManagedEntity(entity) &&
    entity.metadata.annotations?.[RITI_ANNOTATIONS.HAS_RELEASE_LINES] === 'true'
  );
}

/** True for an OpenRiti ReleaseLine entity. */
export function isOpenRitiReleaseLine(entity: Entity): boolean {
  return (
    entity.kind.toLowerCase() === 'releaseline' &&
    isOpenRitiManagedEntity(entity)
  );
}
