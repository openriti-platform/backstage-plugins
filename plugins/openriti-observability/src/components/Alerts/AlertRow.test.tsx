import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Table, TableBody } from '@material-ui/core';
import { AlertRow } from './AlertRow';
import { AlertSummary } from '../../types';

// ---- Helpers ----

const sampleAlert: AlertSummary = {
  alertId: 'alert-123',
  timestamp: '2024-06-01T10:00:00.000Z',
  ruleName: 'High CPU Alert',
  ruleDescription: 'CPU usage exceeded 90% for 5 minutes',
  severity: 'critical',
  sourceType: 'metric',
  sourceMetric: 'cpu_usage_percent',
  alertValue: '95.2%',
  projectName: 'my-project',
  componentName: 'api-service',
  environmentName: 'production',
  namespaceName: 'prod-ns',
  notificationChannels: ['slack-alerts', 'pagerduty'],
  incidentEnabled: true,
};

function renderRow(
  overrides: Partial<React.ComponentProps<typeof AlertRow>> = {},
) {
  const defaultProps = {
    alert: sampleAlert,
    environmentName: 'production',
    projectName: 'my-project',
    componentName: 'api-service',
    namespaceName: 'prod-ns',
    onViewIncident: jest.fn(),
  };

  return {
    ...render(
      <Table>
        <TableBody>
          <AlertRow {...defaultProps} {...overrides} />
        </TableBody>
      </Table>,
    ),
    props: { ...defaultProps, ...overrides },
  };
}

// ---- Tests ----

describe('AlertRow', () => {
  it('renders alert timestamp', () => {
    renderRow();

    expect(
      screen.getByText(new Date('2024-06-01T10:00:00.000Z').toLocaleString()),
    ).toBeInTheDocument();
  });

  it('renders rule name', () => {
    renderRow();

    expect(screen.getByText('High CPU Alert')).toBeInTheDocument();
  });

  it('renders severity chip in uppercase', () => {
    renderRow();

    expect(screen.getByText('CRITICAL')).toBeInTheDocument();
  });

  it('renders WARNING severity', () => {
    renderRow({ alert: { ...sampleAlert, severity: 'warning' } });

    expect(screen.getByText('WARNING')).toBeInTheDocument();
  });

  it('renders INFO severity', () => {
    renderRow({ alert: { ...sampleAlert, severity: 'info' } });

    expect(screen.getByText('INFO')).toBeInTheDocument();
  });

  it('renders source type', () => {
    renderRow();

    expect(screen.getByText('metric')).toBeInTheDocument();
  });

  it('renders alert value', () => {
    renderRow();

    expect(screen.getByText('95.2%')).toBeInTheDocument();
  });

  it('shows "View incident" button when incidentEnabled', () => {
    renderRow();

    expect(screen.getByText('View incident')).toBeInTheDocument();
  });

  it('does not show "View incident" when incidentEnabled is false', () => {
    renderRow({
      alert: { ...sampleAlert, incidentEnabled: false },
    });

    expect(screen.queryByText('View incident')).not.toBeInTheDocument();
  });

  it('shows the release line in the details when the alert has one', async () => {
    const user = userEvent.setup();
    renderRow({ alert: { ...sampleAlert, releaseLineName: 'next' } });

    await user.click(screen.getByText('High CPU Alert'));

    expect(screen.getByText('Release Line:')).toBeInTheDocument();
    expect(screen.getByText('next')).toBeInTheDocument();
  });

  it('omits the release line from the details without one', async () => {
    const user = userEvent.setup();
    renderRow();

    await user.click(screen.getByText('High CPU Alert'));

    expect(screen.queryByText('Release Line:')).not.toBeInTheDocument();
  });

  it('expands to show alert details on row click', async () => {
    const user = userEvent.setup();
    renderRow();

    await user.click(screen.getByText('High CPU Alert'));

    expect(screen.getByText('Alert details')).toBeInTheDocument();
    expect(screen.getByText('Alert ID:')).toBeInTheDocument();
    expect(screen.getByText('alert-123')).toBeInTheDocument();
    expect(screen.getByText('Project:')).toBeInTheDocument();
    expect(screen.getByText('Component:')).toBeInTheDocument();
    expect(screen.getByText('Environment:')).toBeInTheDocument();
    expect(screen.getByText('Namespace:')).toBeInTheDocument();
    expect(screen.getByText('Source Type:')).toBeInTheDocument();
  });

  it('shows metric field for metric source type when expanded', async () => {
    const user = userEvent.setup();
    renderRow();

    await user.click(screen.getByText('High CPU Alert'));

    expect(screen.getByText('Metric:')).toBeInTheDocument();
    expect(screen.getByText('cpu_usage_percent')).toBeInTheDocument();
  });

  it('shows log query field for log source type when expanded', async () => {
    const user = userEvent.setup();
    renderRow({
      alert: {
        ...sampleAlert,
        sourceType: 'log',
        sourceQuery: 'level=ERROR',
        sourceMetric: undefined,
      },
    });

    await user.click(screen.getByText('High CPU Alert'));

    expect(screen.getByText('Log Query:')).toBeInTheDocument();
    expect(screen.getByText('level=ERROR')).toBeInTheDocument();
  });

  it('shows notification channels when expanded', async () => {
    const user = userEvent.setup();
    renderRow();

    await user.click(screen.getByText('High CPU Alert'));

    expect(screen.getByText('Notification Channels:')).toBeInTheDocument();
    expect(screen.getByText('slack-alerts, pagerduty')).toBeInTheDocument();
  });

  it('shows rule description when expanded', async () => {
    const user = userEvent.setup();
    renderRow();

    await user.click(screen.getByText('High CPU Alert'));

    expect(screen.getByText('Rule description')).toBeInTheDocument();
    expect(
      screen.getByText('CPU usage exceeded 90% for 5 minutes'),
    ).toBeInTheDocument();
  });

  it('collapses on second click', async () => {
    const user = userEvent.setup();
    renderRow();

    await user.click(screen.getByText('High CPU Alert'));
    expect(screen.getByText('Alert details')).toBeInTheDocument();

    await user.click(screen.getByText('High CPU Alert'));
    expect(screen.queryByText('Alert details')).not.toBeInTheDocument();
  });

  it('calls onViewIncident when View incident is clicked in expanded view', async () => {
    const user = userEvent.setup();
    const onViewIncident = jest.fn();
    renderRow({ onViewIncident });

    // Expand the row first to get the outlined "View incident" button (not the hover one)
    await user.click(screen.getByText('High CPU Alert'));

    // Click the expanded view's "View incident" button (outlined variant in details)
    const detailsSection = screen.getByText('Alert details').closest('tr')!;
    const { getByRole } = within(detailsSection);
    await user.click(getByRole('button', { name: /view incident/i }));

    expect(onViewIncident).toHaveBeenCalledWith(sampleAlert);
  });

  it('falls back to dash for missing fields', () => {
    renderRow({
      alert: {
        alertId: 'a1',
        timestamp: undefined,
        ruleName: undefined,
        severity: undefined,
        sourceType: undefined,
        alertValue: undefined,
      },
    });

    // Missing timestamp shows dash
    expect(screen.getAllByText('—').length).toBeGreaterThanOrEqual(1);
  });

  it('shows dash in notifications column when delivery data is absent', () => {
    renderRow({
      alert: {
        ...sampleAlert,
        notificationDeliveries: undefined,
      },
    });

    expect(screen.getByText('—')).toBeInTheDocument();
    expect(screen.queryByText('Failed')).not.toBeInTheDocument();
  });

  it('shows dash in notifications column when alert has no notification channels', () => {
    renderRow({
      alert: {
        ...sampleAlert,
        notificationChannels: [],
        notificationDeliveries: [],
      },
    });

    expect(screen.getByText('—')).toBeInTheDocument();
    expect(screen.queryByText('Failed')).not.toBeInTheDocument();
  });

  it('shows Sent summary when all notification deliveries succeeded', () => {
    renderRow({
      alert: {
        ...sampleAlert,
        notificationDeliveries: [
          {
            channel: 'slack-alerts',
            status: 'sent',
            attempts: 1,
            lastAttemptAt: '2024-06-01T10:00:05.000Z',
          },
          {
            channel: 'pagerduty',
            status: 'sent',
            attempts: 1,
            lastAttemptAt: '2024-06-01T10:00:06.000Z',
          },
        ],
      },
    });

    expect(screen.getByText('Sent')).toBeInTheDocument();
  });

  it('shows Pending summary when deliveries are in progress', () => {
    renderRow({
      alert: {
        ...sampleAlert,
        notificationDeliveries: [
          { channel: 'slack-alerts', status: 'sent', attempts: 1 },
          { channel: 'pagerduty', status: 'pending', attempts: 0 },
        ],
      },
    });

    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  it('shows partial failure summary when one of multiple channels failed', () => {
    renderRow({
      alert: {
        ...sampleAlert,
        notificationDeliveries: [
          {
            channel: 'slack-alerts',
            status: 'sent',
            attempts: 1,
            lastAttemptAt: '2024-06-01T10:00:05.000Z',
          },
          {
            channel: 'pagerduty',
            status: 'failed',
            reason: 'http_5xx',
            attempts: 3,
            lastAttemptAt: '2024-06-01T10:00:12.000Z',
          },
        ],
      },
    });

    expect(screen.getByText('1 of 2 failed')).toBeInTheDocument();
  });

  it('shows Failed summary when all channels failed', () => {
    renderRow({
      alert: {
        ...sampleAlert,
        notificationDeliveries: [
          {
            channel: 'slack-alerts',
            status: 'failed',
            reason: 'timeout',
            attempts: 3,
            lastAttemptAt: '2024-06-01T10:00:12.000Z',
          },
          {
            channel: 'pagerduty',
            status: 'failed',
            reason: 'connection',
            attempts: 3,
            lastAttemptAt: '2024-06-01T10:00:13.000Z',
          },
        ],
      },
    });

    expect(screen.getByText('Failed')).toBeInTheDocument();
  });

  it('shows per-channel delivery details including readable failure reasons when expanded', async () => {
    const user = userEvent.setup();
    const sentAt = '2024-06-01T10:00:05.000Z';
    const failedAt = '2024-06-01T10:00:12.000Z';

    renderRow({
      alert: {
        ...sampleAlert,
        notificationDeliveries: [
          {
            channel: 'slack-alerts',
            status: 'sent',
            attempts: 1,
            lastAttemptAt: sentAt,
          },
          {
            channel: 'email-oncall',
            status: 'failed',
            reason: 'smtp_temporary',
            attempts: 3,
            lastAttemptAt: failedAt,
          },
        ],
      },
    });

    await user.click(screen.getByText('High CPU Alert'));

    expect(screen.getByText('Notification deliveries')).toBeInTheDocument();
    expect(
      screen.queryByText('Notification Channels:'),
    ).not.toBeInTheDocument();

    const detailsSection = screen.getByText('Alert details').closest('tr')!;
    const details = within(detailsSection);

    expect(details.getByText('Channel')).toBeInTheDocument();
    expect(details.getByText('Status')).toBeInTheDocument();
    expect(details.getByText('Attempts')).toBeInTheDocument();
    expect(details.getByText('Last attempt')).toBeInTheDocument();
    expect(details.getByText('Reason')).toBeInTheDocument();

    expect(details.getByText('slack-alerts')).toBeInTheDocument();
    expect(details.getByText('Sent')).toBeInTheDocument();
    expect(details.getByText('1')).toBeInTheDocument();
    expect(
      details.getByText(new Date(sentAt).toLocaleString()),
    ).toBeInTheDocument();

    expect(details.getByText('email-oncall')).toBeInTheDocument();
    expect(details.getByText('Failed')).toBeInTheDocument();
    expect(details.getByText('3')).toBeInTheDocument();
    expect(
      details.getByText(new Date(failedAt).toLocaleString()),
    ).toBeInTheDocument();
    expect(
      details.getByText('Temporary mail server error (SMTP 4xx)'),
    ).toBeInTheDocument();
  });

  it('omits Reason column and shows dash for missing lastAttemptAt on pending deliveries', async () => {
    const user = userEvent.setup();

    renderRow({
      alert: {
        ...sampleAlert,
        notificationDeliveries: [
          {
            channel: 'slack-alerts',
            status: 'pending',
            attempts: 0,
          },
        ],
      },
    });

    await user.click(screen.getByText('High CPU Alert'));

    const detailsSection = screen.getByText('Alert details').closest('tr')!;
    const details = within(detailsSection);

    expect(details.getByText('Notification deliveries')).toBeInTheDocument();
    expect(details.queryByText('Reason')).not.toBeInTheDocument();
    expect(details.getByText('slack-alerts')).toBeInTheDocument();
    expect(details.getByText('Pending')).toBeInTheDocument();
    expect(details.getByText('0')).toBeInTheDocument();
    expect(details.getByText('—')).toBeInTheDocument();
  });
});
