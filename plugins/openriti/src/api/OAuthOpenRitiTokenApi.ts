import type {
  BackstageIdentityApi,
  OAuthApi,
  ProfileInfoApi,
  SessionApi,
} from '@backstage/core-plugin-api';
import type { Observable } from '@backstage/types';
import type {
  OpenRitiSessionState,
  OpenRitiTokenApi,
  OpenRitiTokenRequestOptions,
} from '@openriti/backstage-plugin-react';

type OpenRitiOAuthApi = OAuthApi &
  ProfileInfoApi &
  BackstageIdentityApi &
  SessionApi;

/**
 * Default {@link OpenRitiTokenApi}, sourcing the token from a Backstage
 * OAuth provider — `openriti-auth` unless the host points it elsewhere.
 *
 * Keeping the provider knowledge here means nothing else in the plugins has to
 * know *how* the token is obtained. A host whose existing session already
 * carries an OpenRiti-accepted token can register its own implementation of
 * `openRitiTokenApiRef` instead, without forking.
 */
export class OAuthOpenRitiTokenApi implements OpenRitiTokenApi {
  constructor(private readonly oauthApi: OpenRitiOAuthApi) {}

  async getToken(
    options?: OpenRitiTokenRequestOptions,
  ): Promise<string | undefined> {
    return this.oauthApi.getAccessToken(undefined, options);
  }

  async signIn(): Promise<void> {
    // instantPopup requires a user gesture; callers must invoke this from one.
    await this.oauthApi.getAccessToken(undefined, { instantPopup: true });
  }

  sessionState$(): Observable<OpenRitiSessionState> {
    return this.oauthApi.sessionState$();
  }
}
