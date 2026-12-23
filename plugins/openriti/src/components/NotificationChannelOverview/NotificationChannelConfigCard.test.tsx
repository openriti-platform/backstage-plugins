import { render, screen } from '@testing-library/react';
import { NotificationChannelConfigCard } from './NotificationChannelConfigCard';

let mockEntity: any;
jest.mock('@backstage/plugin-catalog-react', () => ({
  useEntity: () => ({ entity: mockEntity }),
  catalogApiRef: { id: 'catalog' },
}));

jest.mock('@backstage/core-plugin-api', () => ({
  useApi: () => ({}),
}));

jest.mock('../../api/OpenRitiClientApi', () => ({
  openRitiClientApiRef: { id: 'openriti-client' },
}));

// Conditions the live channel reports; the card reads them through useOpenRitiQuery.
let mockConditions: any[] | undefined;
// How many channels of the environment the catalog reports as marked default.
let mockMarkedCount: number | undefined;
jest.mock('@openriti/backstage-plugin-react', () => ({
  useOpenRitiQuery: (key: unknown[]) => ({
    data:
      key[0] === 'notification-channel-env-defaults'
        ? mockMarkedCount
        : mockConditions,
  }),
}));

jest.mock('@backstage/core-components', () => ({
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}));

jest.mock('@openriti/backstage-design-system', () => ({
  ...jest.requireActual('@openriti/backstage-design-system'),
  Card: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="card">{children}</div>
  ),
}));

const baseEntity = (spec: Record<string, unknown>, namespace = 'my-ns') => ({
  apiVersion: 'backstage.io/v1alpha1',
  kind: 'ObservabilityAlertsNotificationChannel',
  metadata: { name: 'dev-channel', namespace },
  spec,
});

describe('NotificationChannelConfigCard', () => {
  beforeEach(() => {
    mockConditions = undefined;
    mockMarkedCount = undefined;
  });

  it('renders email config details', () => {
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'email',
      emailConfig: {
        from: 'alerts@example.com',
        to: ['team@example.com', 'oncall@example.com'],
        smtp: { host: 'smtp.example.com', port: 587 },
        template: { contentType: 'text/html' },
      },
    });

    render(<NotificationChannelConfigCard />);

    expect(screen.getByText('email')).toBeInTheDocument();
    expect(screen.getByText('alerts@example.com')).toBeInTheDocument();
    expect(
      screen.getByText('team@example.com, oncall@example.com'),
    ).toBeInTheDocument();
    expect(screen.getByText('smtp.example.com:587')).toBeInTheDocument();
    expect(screen.getByText('text/html')).toBeInTheDocument();
  });

  it('renders the sender display name with the from address', () => {
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'email',
      emailConfig: {
        from: 'alerts@example.com',
        fromName: 'Example Alerts',
        to: ['team@example.com'],
        smtp: { host: 'smtp.example.com', port: 587 },
      },
    });

    render(<NotificationChannelConfigCard />);

    expect(
      screen.getByText('Example Alerts <alerts@example.com>'),
    ).toBeInTheDocument();
  });

  it('shows only the from address when the sender display name is blank', () => {
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'email',
      emailConfig: {
        from: 'alerts@example.com',
        fromName: '   ',
        to: ['team@example.com'],
        smtp: { host: 'smtp.example.com', port: 587 },
      },
    });

    render(<NotificationChannelConfigCard />);

    expect(screen.getByText('alerts@example.com')).toBeInTheDocument();
  });

  it('defaults the content type to text/plain when the template omits it', () => {
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'email',
      emailConfig: {
        from: 'alerts@example.com',
        to: ['team@example.com'],
        smtp: { host: 'smtp.example.com', port: 587 },
      },
    });

    render(<NotificationChannelConfigCard />);

    expect(screen.getByText('text/plain')).toBeInTheDocument();
  });

  it('renders webhook config details with inline and secret headers', () => {
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'webhook',
      webhookConfig: {
        url: 'https://hooks.example.com',
        headers: {
          'Content-Type': { value: 'application/json' },
          'X-Api-Key': {
            valueFrom: { secretKeyRef: { name: 'webhook-auth' } },
          },
        },
      },
    });

    render(<NotificationChannelConfigCard />);

    expect(screen.getByText('webhook')).toBeInTheDocument();
    expect(screen.getByText('https://hooks.example.com')).toBeInTheDocument();
    expect(screen.getByText('Content-Type')).toBeInTheDocument();
    expect(screen.getByText('inline')).toBeInTheDocument();
    expect(screen.getByText('X-Api-Key')).toBeInTheDocument();
    expect(screen.getByText('secret: webhook-auth')).toBeInTheDocument();
  });

  it('shows the secret that holds a webhook URL given by urlFrom', () => {
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'webhook',
      webhookConfig: {
        urlFrom: { secretKeyRef: { name: 'slack-webhook', key: 'url' } },
      },
    });

    render(<NotificationChannelConfigCard />);

    expect(screen.getByText('URL')).toBeInTheDocument();
    expect(screen.getByText('secret: slack-webhook / url')).toBeInTheDocument();
  });

  it('omits the headers row when webhook has no headers', () => {
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'webhook',
      webhookConfig: { url: 'https://hooks.example.com' },
    });

    render(<NotificationChannelConfigCard />);

    expect(screen.queryByText('Headers')).not.toBeInTheDocument();
  });

  it('shows the Environment Default badge only when isEnvDefault is true', () => {
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'email',
      isEnvDefault: true,
      emailConfig: { from: 'a@b.com', to: ['c@d.com'], smtp: {} },
    });

    render(<NotificationChannelConfigCard />);
    expect(screen.getByText('Environment Default')).toBeInTheDocument();
  });

  it('does not show the Environment Default badge when isEnvDefault is false', () => {
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'email',
      isEnvDefault: false,
      emailConfig: { from: 'a@b.com', to: ['c@d.com'], smtp: {} },
    });

    render(<NotificationChannelConfigCard />);
    expect(screen.queryByText('Environment Default')).not.toBeInTheDocument();
  });

  describe('when the channel is marked as default', () => {
    const markedEntity = () =>
      baseEntity({
        environment: 'dev',
        type: 'email',
        isEnvDefault: true,
        emailConfig: { from: 'a@b.com', to: ['c@d.com'], smtp: {} },
      });

    it('shows no hint when it is the only marked channel of the environment', () => {
      mockEntity = markedEntity();
      mockMarkedCount = 1;

      render(<NotificationChannelConfigCard />);
      expect(screen.queryByText(/marked as default/)).not.toBeInTheDocument();
    });

    it('shows the hint when several channels of the environment are marked', () => {
      mockEntity = markedEntity();
      mockMarkedCount = 2;

      render(<NotificationChannelConfigCard />);
      expect(
        screen.getByText(
          /Multiple channels in this environment are marked as default/,
        ),
      ).toBeInTheDocument();
    });
  });

  it('links the environment name to its catalog page under the entity namespace', () => {
    mockEntity = baseEntity(
      { environment: 'staging', type: 'email', emailConfig: {} },
      'team-ns',
    );

    render(<NotificationChannelConfigCard />);

    const link = screen.getByText('staging').closest('a');
    expect(link).toHaveAttribute(
      'href',
      '/catalog/team-ns/environment/staging',
    );
  });

  it('renders nothing when the entity has no spec', () => {
    mockEntity = {
      apiVersion: 'backstage.io/v1alpha1',
      kind: 'ObservabilityAlertsNotificationChannel',
      metadata: { name: 'dev-channel', namespace: 'my-ns' },
    };

    const { container } = render(<NotificationChannelConfigCard />);
    expect(container).toBeEmptyDOMElement();
  });

  it('shows the secret references of the SMTP credentials and headers with their keys', () => {
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'email',
      emailConfig: {
        from: 'a@b.com',
        to: ['c@d.com'],
        smtp: {
          host: 'smtp.example.com',
          port: 587,
          auth: {
            username: { secretKeyRef: { name: 'smtp-auth', key: 'username' } },
            password: { secretKeyRef: { name: 'smtp-auth', key: 'password' } },
          },
        },
      },
    });

    render(<NotificationChannelConfigCard />);

    expect(
      screen.getByText('secret: smtp-auth / username'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('secret: smtp-auth / password'),
    ).toBeInTheDocument();
  });

  it('shows the status and no banners for a ready channel', () => {
    mockConditions = [
      { type: 'Ready', status: 'True', reason: 'Reconciled' },
      { type: 'SecretsReady', status: 'True', reason: 'ExternalSecretSynced' },
    ];
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'webhook',
      webhookConfig: { url: 'https://hooks.example.com' },
    });

    render(<NotificationChannelConfigCard />);

    expect(
      screen.getByText('Ready (ExternalSecretSynced)'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('warns when the channel still copies values from Kubernetes Secrets', () => {
    mockConditions = [
      { type: 'Ready', status: 'True', reason: 'Reconciled' },
      {
        type: 'SecretsReady',
        status: 'True',
        reason: 'DeprecatedKubernetesSecret',
      },
    ];
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'webhook',
      webhookConfig: { url: 'https://hooks.example.com' },
    });

    render(<NotificationChannelConfigCard />);

    expect(screen.getByRole('alert')).toHaveTextContent(
      'reads its secret values from Kubernetes Secrets, which is deprecated',
    );
  });

  it('shows why a channel is not ready', () => {
    mockConditions = [
      {
        type: 'Ready',
        status: 'False',
        reason: 'RemoteKeyNotAllowed',
        message: 'SecretReference "creds" points at remote key "platform-key"',
      },
    ];
    mockEntity = baseEntity({
      environment: 'dev',
      type: 'webhook',
      webhookConfig: { url: 'https://hooks.example.com' },
    });

    render(<NotificationChannelConfigCard />);

    expect(screen.getByText('Not Ready')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent(
      'RemoteKeyNotAllowed: SecretReference "creds" points at remote key "platform-key"',
    );
  });

  describe('HTML email template preview', () => {
    it('renders the subject and sandboxed HTML preview for text/html email channels', () => {
      mockEntity = baseEntity({
        environment: 'dev',
        type: 'email',
        emailConfig: {
          from: 'alerts@example.com',
          to: ['team@example.com'],
          smtp: { host: 'smtp.example.com', port: 587 },
          template: {
            subject: '[${alertSeverity}] ${alertName}',
            body: '<h1>${alertName}</h1><p>${alertDescription}</p><p>${unknownExpr()}</p>',
            contentType: 'text/html',
          },
        },
      });

      render(<NotificationChannelConfigCard />);

      expect(screen.getByText('Email Template Preview')).toBeInTheDocument();
      expect(screen.getByText('Preview (sample data)')).toBeInTheDocument();
      expect(
        screen.getByText('[critical] high-error-rate'),
      ).toBeInTheDocument();

      const iframe = screen.getByTitle('Email HTML template preview');
      expect(iframe).toHaveAttribute('sandbox', '');
      expect(iframe).toHaveAttribute('referrerpolicy', 'no-referrer');
      const srcDoc = iframe.getAttribute('srcdoc') ?? '';
      expect(srcDoc).toContain('<h1>high-error-rate</h1>');
      expect(srcDoc).toContain('<p>${unknownExpr()}</p>');
    });

    it('shows an empty-body message when a text/html channel has no body template', () => {
      mockEntity = baseEntity({
        environment: 'dev',
        type: 'email',
        emailConfig: {
          from: 'alerts@example.com',
          to: ['team@example.com'],
          smtp: { host: 'smtp.example.com', port: 587 },
          template: {
            subject: 'Alert: ${alertName}',
            contentType: 'text/html',
          },
        },
      });

      render(<NotificationChannelConfigCard />);

      expect(screen.getByText('Alert: high-error-rate')).toBeInTheDocument();
      expect(
        screen.getByText('No HTML body template configured.'),
      ).toBeInTheDocument();
      expect(
        screen.queryByTitle('Email HTML template preview'),
      ).not.toBeInTheDocument();
    });

    it('does not render an HTML preview for text/plain or webhook channels', () => {
      mockEntity = baseEntity({
        environment: 'dev',
        type: 'email',
        emailConfig: {
          from: 'alerts@example.com',
          to: ['team@example.com'],
          smtp: { host: 'smtp.example.com', port: 587 },
          template: {
            subject: 'Alert: ${alertName}',
            body: '<b>Not HTML</b>',
            contentType: 'text/plain',
          },
        },
      });

      const { rerender } = render(<NotificationChannelConfigCard />);
      expect(
        screen.queryByText('Email Template Preview'),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTitle('Email HTML template preview'),
      ).not.toBeInTheDocument();

      mockEntity = baseEntity({
        environment: 'dev',
        type: 'webhook',
        webhookConfig: { url: 'https://hooks.example.com' },
      });
      rerender(<NotificationChannelConfigCard />);
      expect(
        screen.queryByText('Email Template Preview'),
      ).not.toBeInTheDocument();
    });
  });
});
