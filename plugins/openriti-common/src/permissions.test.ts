import {
  openritiProjectTypeCreatePermission,
  openritiProjectTypeUpdatePermission,
  openritiProjectTypeDeletePermission,
  openritiClusterProjectTypeCreatePermission,
  openritiClusterProjectTypeUpdatePermission,
  openritiClusterProjectTypeDeletePermission,
  openritiNotificationChannelCreatePermission,
  openritiNotificationChannelReadPermission,
  openritiNotificationChannelUpdatePermission,
  openritiNotificationChannelDeletePermission,
  openritiPermissions,
  OPENRITI_PERMISSION_TO_ACTION,
  OPENRITI_MANAGED_ENTITY_KINDS,
  CATALOG_KIND_TO_ACTION,
} from './permissions';

describe('ProjectType / ClusterProjectType permissions', () => {
  it('defines namespaced project-type permissions with the expected names and actions', () => {
    expect(openritiProjectTypeCreatePermission.name).toBe(
      'openriti.projecttype.create',
    );
    expect(openritiProjectTypeCreatePermission.attributes.action).toBe(
      'create',
    );
    expect(openritiProjectTypeUpdatePermission.name).toBe(
      'openriti.projecttype.update',
    );
    expect(openritiProjectTypeUpdatePermission.attributes.action).toBe(
      'update',
    );
    expect(openritiProjectTypeDeletePermission.name).toBe(
      'openriti.projecttype.delete',
    );
    expect(openritiProjectTypeDeletePermission.attributes.action).toBe(
      'delete',
    );
  });

  it('defines cluster project-type permissions with the expected names and actions', () => {
    expect(openritiClusterProjectTypeCreatePermission.name).toBe(
      'openriti.clusterprojecttype.create',
    );
    expect(openritiClusterProjectTypeUpdatePermission.name).toBe(
      'openriti.clusterprojecttype.update',
    );
    expect(openritiClusterProjectTypeDeletePermission.name).toBe(
      'openriti.clusterprojecttype.delete',
    );
  });

  it('registers all six project-type permissions in openritiPermissions', () => {
    const names = openritiPermissions.map(p => p.name);
    expect(names).toEqual(
      expect.arrayContaining([
        'openriti.projecttype.create',
        'openriti.projecttype.update',
        'openriti.projecttype.delete',
        'openriti.clusterprojecttype.create',
        'openriti.clusterprojecttype.update',
        'openriti.clusterprojecttype.delete',
      ]),
    );
  });

  it('maps project-type permissions to their authz actions', () => {
    expect(OPENRITI_PERMISSION_TO_ACTION['openriti.projecttype.create']).toBe(
      'projecttype:create',
    );
    expect(OPENRITI_PERMISSION_TO_ACTION['openriti.projecttype.update']).toBe(
      'projecttype:update',
    );
    expect(OPENRITI_PERMISSION_TO_ACTION['openriti.projecttype.delete']).toBe(
      'projecttype:delete',
    );
    expect(
      OPENRITI_PERMISSION_TO_ACTION['openriti.clusterprojecttype.create'],
    ).toBe('clusterprojecttype:create');
    expect(
      OPENRITI_PERMISSION_TO_ACTION['openriti.clusterprojecttype.update'],
    ).toBe('clusterprojecttype:update');
    expect(
      OPENRITI_PERMISSION_TO_ACTION['openriti.clusterprojecttype.delete'],
    ).toBe('clusterprojecttype:delete');
  });

  it('lists ProjectType and ClusterProjectType as managed entity kinds', () => {
    expect(OPENRITI_MANAGED_ENTITY_KINDS).toEqual(
      expect.arrayContaining(['ProjectType', 'ClusterProjectType']),
    );
  });
});

describe('NotificationChannel permissions', () => {
  it('defines notification channel permissions with the expected names and actions', () => {
    expect(openritiNotificationChannelCreatePermission.name).toBe(
      'openriti.notificationchannel.create',
    );
    expect(openritiNotificationChannelReadPermission.name).toBe(
      'openriti.notificationchannel.read',
    );
    expect(openritiNotificationChannelUpdatePermission.name).toBe(
      'openriti.notificationchannel.update',
    );
    expect(openritiNotificationChannelDeletePermission.name).toBe(
      'openriti.notificationchannel.delete',
    );
  });

  it('registers all four notification channel permissions in openritiPermissions', () => {
    const names = openritiPermissions.map(p => p.name);
    expect(names).toEqual(
      expect.arrayContaining([
        'openriti.notificationchannel.create',
        'openriti.notificationchannel.read',
        'openriti.notificationchannel.update',
        'openriti.notificationchannel.delete',
      ]),
    );
  });

  it('maps notification channel permissions to their authz actions', () => {
    expect(
      OPENRITI_PERMISSION_TO_ACTION['openriti.notificationchannel.create'],
    ).toBe('observabilityalertsnotificationchannel:create');
    expect(
      OPENRITI_PERMISSION_TO_ACTION['openriti.notificationchannel.read'],
    ).toBe('observabilityalertsnotificationchannel:view');
    expect(
      OPENRITI_PERMISSION_TO_ACTION['openriti.notificationchannel.update'],
    ).toBe('observabilityalertsnotificationchannel:update');
    expect(
      OPENRITI_PERMISSION_TO_ACTION['openriti.notificationchannel.delete'],
    ).toBe('observabilityalertsnotificationchannel:delete');
  });

  it('lists ObservabilityAlertsNotificationChannel as a managed entity kind', () => {
    expect(OPENRITI_MANAGED_ENTITY_KINDS).toEqual(
      expect.arrayContaining(['ObservabilityAlertsNotificationChannel']),
    );
  });

  it('bridges catalog.entity.read to the view action', () => {
    expect(
      CATALOG_KIND_TO_ACTION.observabilityalertsnotificationchannel[
        'catalog.entity.read'
      ],
    ).toBe('observabilityalertsnotificationchannel:view');
  });
});

describe('ReleaseLine catalog permissions', () => {
  it('lists ReleaseLine as a managed entity kind', () => {
    expect(OPENRITI_MANAGED_ENTITY_KINDS).toEqual(
      expect.arrayContaining(['ReleaseLine']),
    );
  });

  it('bridges catalog permissions to the component actions', () => {
    expect(CATALOG_KIND_TO_ACTION.releaseline).toEqual({
      'catalog.entity.read': 'component:view',
      'catalog.entity.delete': 'component:update',
      'catalog.entity.refresh': 'component:update',
    });
  });
});
