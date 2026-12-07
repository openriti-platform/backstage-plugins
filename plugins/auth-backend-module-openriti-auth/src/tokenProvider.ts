import {
  coreServices,
  createBackendModule,
} from '@backstage/backend-plugin-api';
import {
  authProvidersExtensionPoint,
  createProxyAuthProviderFactory,
  createProxyAuthenticator,
  getBearerTokenFromAuthorizationHeader,
} from '@backstage/plugin-auth-node';
import { AuthenticationError } from '@backstage/errors';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { OpenRitiSignInInput, resolveOpenRitiSignIn } from './signIn';
import { extractProfileFromPayload } from './oidcAuthenticator';
import { OpenRitiTokenPayload } from './jwtUtils';

type ThunderResult = {
  token: string;
  email?: string;
  userinfo?: OpenRitiSignInInput['userinfo'];
};

/**
 * The Backstage user name for a verified IDP token: chosen as at browser
 * sign-in, so both give the same user, with the userinfo email as a last
 * resort.
 */
export function tokenUserEmail(
  payload: OpenRitiTokenPayload,
  userinfo?: { email?: unknown },
): string | undefined {
  const fromToken = extractProfileFromPayload(payload).email;
  if (fromToken) return fromToken;
  return typeof userinfo?.email === 'string' && userinfo.email
    ? userinfo.email
    : undefined;
}

type ThunderContext = {
  issuer: string;
  audiences?: string[];
  jwks: ReturnType<typeof createRemoteJWKSet>;
  userinfoUrl: string;
};

/**
 * Backstage auth provider `openriti-token`: turns a verified OpenRiti IDP
 * access token into a Backstage user token, so MCP clients that sign in with
 * the IDP can call Backstage MCP actions as that user.
 *
 * Active only when `auth.providers.openriti-token` is configured and
 * `openriti.features.auth.enabled` is not false.
 */
export const OpenRitiTokenAuthModule = createBackendModule({
  pluginId: 'auth',
  moduleId: 'openriti-token-provider',
  register(reg) {
    reg.registerInit({
      deps: {
        providers: authProvidersExtensionPoint,
        logger: coreServices.logger,
        rootConfig: coreServices.rootConfig,
        discovery: coreServices.discovery,
        auth: coreServices.auth,
      },
      async init({ providers, logger, rootConfig, discovery, auth }) {
        const authEnabled =
          rootConfig.getOptionalBoolean('openriti.features.auth.enabled') ??
          true;
        if (!authEnabled) {
          return;
        }

        providers.registerProvider({
          providerId: 'openriti-token',
          factory: createProxyAuthProviderFactory({
            authenticator: createProxyAuthenticator<
              ThunderContext,
              ThunderResult,
              undefined
            >({
              defaultProfileTransform: async result => ({
                profile: { email: result.email },
              }),
              initialize({ config }) {
                return {
                  issuer: config.getString('issuer'),
                  audiences: config.getOptionalStringArray('audiences'),
                  jwks: createRemoteJWKSet(
                    new URL(config.getString('jwksUrl')),
                  ),
                  userinfoUrl: config.getString('userinfoUrl'),
                };
              },
              async authenticate({ req }, ctx) {
                const token = getBearerTokenFromAuthorizationHeader(
                  req.header('authorization'),
                );
                if (!token) {
                  throw new AuthenticationError('Missing bearer token');
                }
                const { payload } = await jwtVerify(token, ctx.jwks, {
                  issuer: ctx.issuer,
                  audience: ctx.audiences?.length ? ctx.audiences : undefined,
                });
                // Userinfo, as at browser sign-in: it may carry the email
                // and groups the access token leaves out.
                let userinfo:
                  | (ThunderResult['userinfo'] & {
                      email?: unknown;
                    })
                  | undefined;
                const res = await fetch(ctx.userinfoUrl, {
                  headers: { Authorization: `Bearer ${token}` },
                });
                if (res.ok) {
                  userinfo = await res.json();
                }
                const email = tokenUserEmail(
                  payload as OpenRitiTokenPayload,
                  userinfo,
                );
                if (!email) {
                  throw new AuthenticationError(
                    'Neither the token nor userinfo identifies the user',
                  );
                }
                return { result: { token, email, userinfo } };
              },
            }),
            async signInResolver({ result }, ctx) {
              const claims = await resolveOpenRitiSignIn(
                {
                  email: result.email,
                  accessToken: result.token,
                  userinfo: result.userinfo,
                },
                { logger, discovery, auth },
              );
              return ctx.issueToken({ claims });
            },
          }),
        });
      },
    });
  },
});
