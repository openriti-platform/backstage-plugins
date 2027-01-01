import { createServer, RequestListener, Server } from 'node:http';
import { AddressInfo } from 'node:net';
import {
  createRemoteJWKSet,
  exportJWK,
  generateKeyPair,
  JWTPayload,
  SignJWT,
} from 'jose';
import { extractProfileFromPayload } from './oidcAuthenticator';
import { authenticateIdpToken, tokenUserEmail } from './tokenProvider';

describe('tokenUserEmail', () => {
  it.each([
    [{ email: 'alice@example.com', username: 'alice' }],
    [{ preferred_username: 'alice' }],
    [{ username: 'alice' }],
    [{ email: '', username: 'alice' }],
  ])('picks the same user as browser sign-in for %j', payload => {
    const browser = extractProfileFromPayload(payload as any).email;
    expect(tokenUserEmail(payload as any)).toBe(browser);
    expect(browser).toBeTruthy();
  });

  it('falls back to the userinfo email', () => {
    expect(tokenUserEmail({} as any, { email: 'alice@example.com' })).toBe(
      'alice@example.com',
    );
  });

  it('is undefined when nothing identifies the user', () => {
    expect(tokenUserEmail({ email: '' } as any, { email: '' })).toBeUndefined();
  });
});

describe('authenticateIdpToken', () => {
  const ISSUER = 'http://idp.test';
  const UNREACHABLE = 'http://127.0.0.1:1';

  let keys: Awaited<ReturnType<typeof generateKeyPair>>;
  let server: Server;
  let baseUrl: string;
  let jwksHandler: RequestListener;
  let userinfoHandler: RequestListener;

  const reply =
    (status: number, body: string): RequestListener =>
    (_req, res) => {
      res.writeHead(status, { 'content-type': 'application/json' }).end(body);
    };

  const sign = (
    claims: JWTPayload = { username: 'alice' },
    opts: { issuer?: string; expired?: boolean; kid?: string } = {},
    key = keys.privateKey,
  ) =>
    new SignJWT(claims)
      .setProtectedHeader({ alg: 'RS256', kid: opts.kid ?? 'key' })
      .setIssuer(opts.issuer ?? ISSUER)
      .setExpirationTime(opts.expired ? 1 : '1h')
      .sign(key);

  const context = (urls: { jwksUrl?: string; userinfoUrl?: string } = {}) => ({
    issuer: ISSUER,
    jwks: createRemoteJWKSet(new URL(urls.jwksUrl ?? `${baseUrl}/jwks`)),
    userinfoUrl: urls.userinfoUrl ?? `${baseUrl}/userinfo`,
  });

  beforeAll(async () => {
    keys = await generateKeyPair('RS256');
    server = createServer((req, res) =>
      (req.url === '/jwks' ? jwksHandler : userinfoHandler)(req, res),
    );
    await new Promise<void>(resolve => {
      server.listen(0, '127.0.0.1', resolve);
    });
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  beforeEach(async () => {
    const jwk = { ...(await exportJWK(keys.publicKey)), kid: 'key' };
    jwksHandler = reply(200, JSON.stringify({ keys: [jwk] }));
    userinfoHandler = reply(200, JSON.stringify({ groups: ['admins'] }));
  });

  afterEach(() => jest.restoreAllMocks());

  afterAll(async () => {
    server.closeAllConnections();
    await new Promise(resolve => {
      server.close(resolve);
    });
  });

  it('returns the user with the userinfo groups', async () => {
    const token = await sign();
    await expect(authenticateIdpToken(token, context())).resolves.toEqual({
      token,
      email: 'alice',
      userinfo: { groups: ['admins'] },
    });
  });

  it.each<[string, () => Promise<string>]>([
    ['expired', () => sign(undefined, { expired: true })],
    ['from another issuer', () => sign(undefined, { issuer: 'http://x.test' })],
    ['signed with an unknown key', () => sign(undefined, { kid: 'other' })],
    [
      'forged',
      async () =>
        sign(undefined, {}, (await generateKeyPair('RS256')).privateKey),
    ],
    ['malformed', async () => 'not-a-jwt'],
  ])('rejects a token that is %s', async (_name, makeToken) => {
    await expect(
      authenticateIdpToken(await makeToken(), context()),
    ).rejects.toMatchObject({ name: 'AuthenticationError' });
  });

  it('rejects a token when nothing identifies the user', async () => {
    await expect(
      authenticateIdpToken(await sign({}), context()),
    ).rejects.toMatchObject({ name: 'AuthenticationError' });
  });

  it('uses the token alone when userinfo refuses it', async () => {
    userinfoHandler = reply(403, '{}');
    await expect(
      authenticateIdpToken(await sign(), context()),
    ).resolves.toMatchObject({ email: 'alice', userinfo: undefined });
  });

  it.each([
    [500, '{}'],
    [503, '{}'],
    [429, '{}'],
    [200, '<html>'],
  ])(
    'reports userinfo as unavailable when it answers %d %s',
    async (status, body) => {
      userinfoHandler = reply(status, body);
      await expect(
        authenticateIdpToken(await sign(), context()),
      ).rejects.toMatchObject({
        name: 'ServiceUnavailableError',
        message: expect.stringContaining('userinfo endpoint is unavailable'),
      });
    },
  );

  it('reports userinfo as unavailable when it is unreachable', async () => {
    await expect(
      authenticateIdpToken(
        await sign(),
        context({ userinfoUrl: `${UNREACHABLE}/userinfo` }),
      ),
    ).rejects.toMatchObject({ name: 'ServiceUnavailableError' });
  });

  it('reports userinfo as unavailable when it does not answer in time', async () => {
    userinfoHandler = () => {};
    const timeoutSpy = jest
      .spyOn(AbortSignal, 'timeout')
      .mockImplementation(() => {
        const controller = new AbortController();
        setTimeout(() => controller.abort(), 50);
        return controller.signal;
      });
    await expect(
      authenticateIdpToken(await sign(), context()),
    ).rejects.toMatchObject({
      name: 'ServiceUnavailableError',
      message: expect.stringContaining('userinfo endpoint is unavailable'),
    });
    expect(timeoutSpy).toHaveBeenCalledWith(5_000);
  });

  it('reports the signing keys as unavailable when they return an error', async () => {
    jwksHandler = reply(503, '{}');
    await expect(
      authenticateIdpToken(await sign(), context()),
    ).rejects.toMatchObject({
      name: 'ServiceUnavailableError',
      message: expect.stringContaining('signing keys are unavailable'),
    });
  });

  it('reports the signing keys as unavailable when they are unreachable', async () => {
    await expect(
      authenticateIdpToken(
        await sign(),
        context({ jwksUrl: `${UNREACHABLE}/jwks` }),
      ),
    ).rejects.toMatchObject({ name: 'ServiceUnavailableError' });
  });
});
