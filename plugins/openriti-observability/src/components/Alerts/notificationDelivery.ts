import type {
  NotificationDelivery,
  NotificationDeliveryStatus,
} from '../../types';

export interface DeliverySummary {
  status: NotificationDeliveryStatus;
  label: string;
}

const FAILURE_REASON_LABELS: Record<string, string> = {
  timeout: 'Timed out',
  connection: 'Could not reach server',
  http_5xx: 'Webhook server error (HTTP 5xx)',
  http_429: 'Rate limited (HTTP 429)',
  http_4xx: 'Webhook request rejected (HTTP 4xx)',
  smtp_temporary: 'Temporary mail server error (SMTP 4xx)',
  smtp_permanent: 'Mail server rejected message (SMTP 5xx)',
  channel_config: 'Invalid or missing channel configuration',
  template: 'Failed to render notification template',
  interrupted: 'Interrupted before delivery',
  unknown: 'Unknown error',
};

export function summarizeNotificationDeliveries(
  deliveries?: NotificationDelivery[],
): DeliverySummary | null {
  if (!deliveries || deliveries.length === 0) {
    return null;
  }

  let failedCount = 0;
  let pendingCount = 0;
  let sentCount = 0;

  for (const delivery of deliveries) {
    if (delivery.status === 'failed') {
      failedCount += 1;
    } else if (delivery.status === 'pending') {
      pendingCount += 1;
    } else if (delivery.status === 'sent') {
      sentCount += 1;
    }
  }

  const total = deliveries.length;

  if (failedCount > 0) {
    return {
      status: 'failed',
      label:
        failedCount === total ? 'Failed' : `${failedCount} of ${total} failed`,
    };
  }

  if (pendingCount > 0) {
    return { status: 'pending', label: 'Pending' };
  }

  if (sentCount === total) {
    return { status: 'sent', label: 'Sent' };
  }

  return null;
}

export function formatDeliveryStatus(
  status: NotificationDeliveryStatus | string,
): string {
  switch (status) {
    case 'sent':
      return 'Sent';
    case 'pending':
      return 'Pending';
    case 'failed':
      return 'Failed';
    default:
      return status || '—';
  }
}

export function formatDeliveryFailureReason(reason?: string): string {
  const normalized = reason?.trim();
  if (!normalized) {
    return '—';
  }

  const known = FAILURE_REASON_LABELS[normalized.toLowerCase()];
  if (known) {
    return known;
  }

  const humanized = normalized.replace(/_/g, ' ');
  return humanized.charAt(0).toUpperCase() + humanized.slice(1);
}
