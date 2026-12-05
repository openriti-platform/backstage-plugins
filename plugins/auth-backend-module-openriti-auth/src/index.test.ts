import defaultExport, {
  OpenRitiAuthModule,
  OpenRitiTokenAuthModule,
} from './index';

describe('auth-backend-module-openriti-auth package exports', () => {
  it('exposes the module as the default export so discovery can find it', () => {
    expect(defaultExport).toBe(OpenRitiAuthModule);
  });

  it('exports a backend feature', () => {
    expect((defaultExport as any).$$type).toBe('@backstage/BackendFeature');
  });

  it('exports the openriti-token provider as a backend feature', () => {
    expect((OpenRitiTokenAuthModule as any).$$type).toBe(
      '@backstage/BackendFeature',
    );
  });
});
