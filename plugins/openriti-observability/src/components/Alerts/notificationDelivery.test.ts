import {
  formatDeliveryFailureReason,
  formatDeliveryStatus,
  summarizeNotificationDeliveries,
} from './notificationDelivery';

describe('summarizeNotificationDeliveries', () => {
  it('returns null when deliveries are missing or empty', () => {
    expect(summarizeNotificationDeliveries(undefined)).toBeNull();
    expect(summarizeNotificationDeliveries([])).toBeNull();
  });

  it('returns Sent when all channels succeeded', () => {
    expect(
      summarizeNotificationDeliveries([
        {
          channel: 'slack',
          status: 'sent',
          attempts: 1,
          lastAttemptAt: '2026-12-22T10:00:00Z',
        },
      ]),
    ).toEqual({ status: 'sent', label: 'Sent' });

    expect(
      summarizeNotificationDeliveries([
        { channel: 'slack', status: 'sent', attempts: 1 },
        { channel: 'email', status: 'sent', attempts: 2 },
      ]),
    ).toEqual({ status: 'sent', label: 'Sent' });
  });

  it('returns Pending when any channel is pending and none have failed', () => {
    expect(
      summarizeNotificationDeliveries([
        { channel: 'slack', status: 'pending', attempts: 0 },
      ]),
    ).toEqual({ status: 'pending', label: 'Pending' });

    expect(
      summarizeNotificationDeliveries([
        { channel: 'slack', status: 'sent', attempts: 1 },
        { channel: 'email', status: 'pending', attempts: 0 },
      ]),
    ).toEqual({ status: 'pending', label: 'Pending' });
  });

  it('returns partial failure count when some channels failed', () => {
    expect(
      summarizeNotificationDeliveries([
        { channel: 'slack', status: 'sent', attempts: 1 },
        {
          channel: 'email',
          status: 'failed',
          reason: 'smtp_temporary',
          attempts: 3,
        },
      ]),
    ).toEqual({ status: 'failed', label: '1 of 2 failed' });

    expect(
      summarizeNotificationDeliveries([
        { channel: 'slack', status: 'pending', attempts: 0 },
        { channel: 'email', status: 'failed', reason: 'timeout', attempts: 3 },
        {
          channel: 'pagerduty',
          status: 'failed',
          reason: 'http_5xx',
          attempts: 3,
        },
      ]),
    ).toEqual({ status: 'failed', label: '2 of 3 failed' });
  });

  it('returns Failed when all channels failed', () => {
    expect(
      summarizeNotificationDeliveries([
        { channel: 'slack', status: 'failed', reason: 'http_4xx', attempts: 1 },
      ]),
    ).toEqual({ status: 'failed', label: 'Failed' });

    expect(
      summarizeNotificationDeliveries([
        { channel: 'slack', status: 'failed', reason: 'http_5xx', attempts: 3 },
        {
          channel: 'email',
          status: 'failed',
          reason: 'smtp_permanent',
          attempts: 1,
        },
      ]),
    ).toEqual({ status: 'failed', label: 'Failed' });
  });
});

describe('formatDeliveryStatus', () => {
  it('formats known delivery statuses', () => {
    expect(formatDeliveryStatus('sent')).toBe('Sent');
    expect(formatDeliveryStatus('pending')).toBe('Pending');
    expect(formatDeliveryStatus('failed')).toBe('Failed');
  });

  it('falls back cleanly for empty or unknown values', () => {
    expect(formatDeliveryStatus('')).toBe('—');
    expect(formatDeliveryStatus('custom')).toBe('custom');
  });
});

describe('formatDeliveryFailureReason', () => {
  it.each([
    ['timeout', 'Timed out'],
    ['connection', 'Could not reach server'],
    ['http_5xx', 'Webhook server error (HTTP 5xx)'],
    ['http_429', 'Rate limited (HTTP 429)'],
    ['http_4xx', 'Webhook request rejected (HTTP 4xx)'],
    ['smtp_temporary', 'Temporary mail server error (SMTP 4xx)'],
    ['smtp_permanent', 'Mail server rejected message (SMTP 5xx)'],
    ['channel_config', 'Invalid or missing channel configuration'],
    ['template', 'Failed to render notification template'],
    ['interrupted', 'Interrupted before delivery'],
    ['unknown', 'Unknown error'],
  ])('maps %s to a readable message', (reason, expected) => {
    expect(formatDeliveryFailureReason(reason)).toBe(expected);
  });

  it('returns a dash for missing or blank reasons', () => {
    expect(formatDeliveryFailureReason(undefined)).toBe('—');
    expect(formatDeliveryFailureReason('')).toBe('—');
    expect(formatDeliveryFailureReason('   ')).toBe('—');
  });

  it('humanizes unrecognized reason codes', () => {
    expect(formatDeliveryFailureReason('dns_lookup_failed')).toBe(
      'Dns lookup failed',
    );
  });
});
