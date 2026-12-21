import defaultExport, { OpenRitiAuthModule } from './index';

describe('auth-backend-module-openriti-auth package exports', () => {
  it('exposes the module as the default export so discovery can find it', () => {
    expect(defaultExport).toBe(OpenRitiAuthModule);
  });

  it('exports a backend feature', () => {
    expect((defaultExport as any).$$type).toBe('@backstage/BackendFeature');
  });
});
