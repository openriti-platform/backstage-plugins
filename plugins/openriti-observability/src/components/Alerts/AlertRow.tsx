import { FC, MouseEvent, useState } from 'react';
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography,
  Box,
  Chip,
  Collapse,
  Button,
  Tooltip,
} from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import OpenInNewIcon from '@material-ui/icons/OpenInNew';
import CheckCircleOutlineIcon from '@material-ui/icons/CheckCircleOutline';
import ScheduleIcon from '@material-ui/icons/Schedule';
import ErrorOutlineIcon from '@material-ui/icons/ErrorOutline';
import type { AlertSummary, NotificationDeliveryStatus } from '../../types';
import { useLogEntryStyles } from '../RuntimeLogs/styles';
import {
  formatDeliveryFailureReason,
  formatDeliveryStatus,
  summarizeNotificationDeliveries,
} from './notificationDelivery';

const useAlertDeliveryStyles = makeStyles(theme => ({
  notificationsCell: {
    position: 'relative',
    fontSize: '0.75rem',
  },
  hoverActions: {
    position: 'absolute',
    right: theme.spacing(1),
    top: '50%',
    transform: 'translateY(-50%)',
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    paddingLeft: theme.spacing(1),
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
  },
  deliveryChip: {
    fontSize: '0.6875rem',
    fontWeight: 600,
    height: '20px !important',
    '& .MuiChip-label': {
      padding: '0 6px',
    },
    '& .MuiChip-icon': {
      fontSize: '0.8rem',
      color: 'inherit',
      marginLeft: 4,
      marginRight: -2,
    },
  },
  deliverySentChip: {
    backgroundColor: theme.palette.success.light,
    color: theme.palette.success.dark,
    outline: `1px solid ${theme.palette.success.main}`,
  },
  deliveryPendingChip: {
    backgroundColor: theme.palette.warning.light,
    color: theme.palette.warning.dark,
    outline: `1px solid ${theme.palette.warning.main}`,
  },
  deliveryFailedChip: {
    backgroundColor: theme.palette.error.light,
    color: theme.palette.error.dark,
    outline: `1px solid ${theme.palette.error.main}`,
  },
  deliveryTable: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  deliveryHeaderCell: {
    fontSize: '11px',
    fontWeight: 'bold',
    color: theme.palette.text.primary,
    padding: theme.spacing(0.5, 1),
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  deliveryCell: {
    fontFamily: 'monospace',
    fontSize: '11px',
    color: theme.palette.text.secondary,
    padding: theme.spacing(0.5, 1),
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  deliveryReasonCell: {
    fontSize: '11px',
    color: theme.palette.error.dark,
    padding: theme.spacing(0.5, 1),
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
}));

interface AlertRowProps {
  alert: AlertSummary;
  environmentName?: string;
  projectName?: string;
  componentName?: string;
  namespaceName?: string;
  onViewIncident: (alert: AlertSummary) => void;
  onViewCostAnalysis?: (alert: AlertSummary) => void;
}

const formatTimestamp = (ts?: string) => {
  if (!ts) return '—';
  try {
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) {
      return ts;
    }
    return d.toLocaleString();
  } catch {
    return ts;
  }
};

const getSeverityChipClass = (
  severity: string | undefined,
  classes: ReturnType<typeof useLogEntryStyles>,
): string => {
  switch (severity?.toLowerCase()) {
    case 'critical':
      return classes.errorChip;
    case 'warning':
      return classes.warnChip;
    case 'info':
      return classes.infoChip;
    default:
      return classes.undefinedChip;
  }
};

const getDeliveryChipClass = (
  status: NotificationDeliveryStatus,
  deliveryClasses: ReturnType<typeof useAlertDeliveryStyles>,
): string => {
  switch (status) {
    case 'sent':
      return deliveryClasses.deliverySentChip;
    case 'pending':
      return deliveryClasses.deliveryPendingChip;
    case 'failed':
      return deliveryClasses.deliveryFailedChip;
    default:
      return deliveryClasses.deliveryPendingChip;
  }
};

const getDeliveryStatusIcon = (status: NotificationDeliveryStatus) => {
  switch (status) {
    case 'sent':
      return <CheckCircleOutlineIcon aria-hidden="true" />;
    case 'pending':
      return <ScheduleIcon aria-hidden="true" />;
    case 'failed':
      return <ErrorOutlineIcon aria-hidden="true" />;
    default:
      return undefined;
  }
};

export const AlertRow: FC<AlertRowProps> = ({
  alert,
  environmentName,
  projectName,
  componentName,
  namespaceName,
  onViewIncident,
  onViewCostAnalysis,
}) => {
  const classes = useLogEntryStyles();
  const deliveryClasses = useAlertDeliveryStyles();
  const [expanded, setExpanded] = useState(false);

  const handleRowClick = () => {
    setExpanded(prev => !prev);
  };

  const handleViewIncidentClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onViewIncident(alert);
  };

  const handleViewCostAnalysisClick = (
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    event.stopPropagation();
    onViewCostAnalysis?.(alert);
  };

  const effectiveProject = alert.projectName || projectName || '—';
  const effectiveComponent = alert.componentName || componentName || '—';
  const effectiveEnvironment = alert.environmentName || environmentName || '—';
  const effectiveNamespace = alert.namespaceName || namespaceName || '—';
  const deliveries = alert.notificationDeliveries;
  const hasDeliveries = Boolean(deliveries && deliveries.length > 0);
  const deliverySummary = summarizeNotificationDeliveries(deliveries);
  const hasFailedDelivery = Boolean(
    deliveries?.some(d => d.status === 'failed'),
  );

  return (
    <>
      <TableRow
        hover
        className={`${classes.logRow} ${expanded ? classes.expandedRow : ''}`}
        onClick={handleRowClick}
      >
        <TableCell style={{ fontSize: '0.75rem' }}>
          {formatTimestamp(alert.timestamp)}
        </TableCell>
        <TableCell>
          <Typography variant="body2" noWrap title={alert.ruleDescription}>
            {alert.ruleName || '—'}
          </Typography>
        </TableCell>
        <TableCell>
          <Chip
            size="small"
            label={(alert.severity || 'info').toUpperCase()}
            className={`${classes.logLevelChip} ${getSeverityChipClass(
              alert.severity,
              classes,
            )}`}
          />
        </TableCell>
        <TableCell style={{ fontSize: '0.75rem' }}>
          {alert.sourceType || '—'}
        </TableCell>
        <TableCell style={{ fontSize: '0.75rem' }}>
          {alert.alertValue ?? '—'}
        </TableCell>
        <TableCell className={deliveryClasses.notificationsCell}>
          {deliverySummary ? (
            <Chip
              size="small"
              icon={getDeliveryStatusIcon(deliverySummary.status)}
              label={deliverySummary.label}
              className={`${
                deliveryClasses.deliveryChip
              } ${getDeliveryChipClass(
                deliverySummary.status,
                deliveryClasses,
              )}`}
            />
          ) : (
            <span>—</span>
          )}
          {(alert.incidentEnabled ||
            (alert.sourceType === 'metric' &&
              alert.sourceMetric === 'budget' &&
              onViewCostAnalysis)) && (
            <Box
              className={`${classes.hoverActionButton} ${deliveryClasses.hoverActions}`}
            >
              {alert.incidentEnabled && (
                <Tooltip title="View associated incident in project Incidents tab">
                  <span>
                    <Button
                      size="small"
                      startIcon={<OpenInNewIcon fontSize="small" />}
                      onClick={handleViewIncidentClick}
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      View incident
                    </Button>
                  </span>
                </Tooltip>
              )}
              {alert.sourceType === 'metric' &&
                alert.sourceMetric === 'budget' &&
                onViewCostAnalysis && (
                  <Tooltip title="View cost analysis for this budget alert">
                    <span>
                      <Button
                        size="small"
                        startIcon={<OpenInNewIcon fontSize="small" />}
                        onClick={handleViewCostAnalysisClick}
                        style={{ whiteSpace: 'nowrap' }}
                      >
                        View cost analysis
                      </Button>
                    </span>
                  </Tooltip>
                )}
            </Box>
          )}
        </TableCell>
      </TableRow>

      {expanded && (
        <TableRow>
          <TableCell colSpan={6} style={{ paddingBottom: 0, paddingTop: 0 }}>
            <Collapse in={expanded} timeout="auto" unmountOnExit>
              <Box className={classes.expandedContent}>
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  style={{ marginBottom: 8 }}
                >
                  <Typography className={classes.expandedSectionTitle}>
                    Alert details
                  </Typography>
                  <Box display="flex" style={{ gap: 8 }}>
                    {alert.incidentEnabled && (
                      <Tooltip title="View associated incident in project Incidents tab">
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<OpenInNewIcon fontSize="small" />}
                          onClick={handleViewIncidentClick}
                        >
                          View incident
                        </Button>
                      </Tooltip>
                    )}
                    {alert.sourceType === 'metric' &&
                      alert.sourceMetric === 'budget' &&
                      onViewCostAnalysis && (
                        <Tooltip title="View cost analysis for this budget alert">
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<OpenInNewIcon fontSize="small" />}
                            onClick={handleViewCostAnalysisClick}
                          >
                            View cost analysis
                          </Button>
                        </Tooltip>
                      )}
                  </Box>
                </Box>

                <Box className={classes.metadataBox}>
                  <Box className={classes.metadataGrid}>
                    <Box className={classes.metadataItem}>
                      <span className={classes.metadataKey}>Alert ID:</span>
                      <span className={classes.metadataValue}>
                        {alert.alertId || '—'}
                      </span>
                    </Box>

                    <Box className={classes.metadataItem}>
                      <span className={classes.metadataKey}>Project:</span>
                      <span className={classes.metadataValue}>
                        {effectiveProject}
                      </span>
                    </Box>

                    <Box className={classes.metadataItem}>
                      <span className={classes.metadataKey}>Component:</span>
                      <span className={classes.metadataValue}>
                        {effectiveComponent}
                      </span>
                    </Box>

                    {alert.releaseLineName && (
                      <Box className={classes.metadataItem}>
                        <span className={classes.metadataKey}>
                          Release Line:
                        </span>
                        <span className={classes.metadataValue}>
                          {alert.releaseLineName}
                        </span>
                      </Box>
                    )}

                    <Box className={classes.metadataItem}>
                      <span className={classes.metadataKey}>Environment:</span>
                      <span className={classes.metadataValue}>
                        {effectiveEnvironment}
                      </span>
                    </Box>

                    <Box className={classes.metadataItem}>
                      <span className={classes.metadataKey}>Namespace:</span>
                      <span className={classes.metadataValue}>
                        {effectiveNamespace}
                      </span>
                    </Box>

                    <Box className={classes.metadataItem}>
                      <span className={classes.metadataKey}>Source Type:</span>
                      <span className={classes.metadataValue}>
                        {alert.sourceType || '—'}
                      </span>
                    </Box>

                    {alert.sourceType === 'log' && alert.sourceQuery && (
                      <Box className={classes.metadataItem}>
                        <span className={classes.metadataKey}>Log Query:</span>
                        <span className={classes.metadataValue}>
                          {alert.sourceQuery}
                        </span>
                      </Box>
                    )}

                    {alert.sourceType === 'metric' && alert.sourceMetric && (
                      <Box className={classes.metadataItem}>
                        <span className={classes.metadataKey}>Metric:</span>
                        <span className={classes.metadataValue}>
                          {alert.sourceMetric}
                        </span>
                      </Box>
                    )}

                    {!hasDeliveries &&
                      alert.notificationChannels &&
                      alert.notificationChannels.length > 0 && (
                        <Box className={classes.metadataItem}>
                          <span className={classes.metadataKey}>
                            Notification Channels:
                          </span>
                          <span className={classes.metadataValue}>
                            {alert.notificationChannels.join(', ')}
                          </span>
                        </Box>
                      )}
                  </Box>

                  {hasDeliveries && deliveries && (
                    <Box style={{ marginTop: 12 }}>
                      <Typography className={classes.metadataTitle}>
                        Notification deliveries
                      </Typography>
                      <Table
                        size="small"
                        className={deliveryClasses.deliveryTable}
                      >
                        <TableHead>
                          <TableRow>
                            <TableCell
                              scope="col"
                              className={deliveryClasses.deliveryHeaderCell}
                            >
                              Channel
                            </TableCell>
                            <TableCell
                              scope="col"
                              className={deliveryClasses.deliveryHeaderCell}
                            >
                              Status
                            </TableCell>
                            <TableCell
                              scope="col"
                              className={deliveryClasses.deliveryHeaderCell}
                            >
                              Attempts
                            </TableCell>
                            <TableCell
                              scope="col"
                              className={deliveryClasses.deliveryHeaderCell}
                            >
                              Last attempt
                            </TableCell>
                            {hasFailedDelivery && (
                              <TableCell
                                scope="col"
                                className={deliveryClasses.deliveryHeaderCell}
                              >
                                Reason
                              </TableCell>
                            )}
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {deliveries.map(delivery => (
                            <TableRow key={delivery.channel}>
                              <TableCell
                                className={deliveryClasses.deliveryCell}
                              >
                                {delivery.channel}
                              </TableCell>
                              <TableCell
                                className={deliveryClasses.deliveryCell}
                              >
                                <Chip
                                  size="small"
                                  icon={getDeliveryStatusIcon(delivery.status)}
                                  label={formatDeliveryStatus(delivery.status)}
                                  className={`${
                                    deliveryClasses.deliveryChip
                                  } ${getDeliveryChipClass(
                                    delivery.status,
                                    deliveryClasses,
                                  )}`}
                                />
                              </TableCell>
                              <TableCell
                                className={deliveryClasses.deliveryCell}
                              >
                                {delivery.attempts}
                              </TableCell>
                              <TableCell
                                className={deliveryClasses.deliveryCell}
                              >
                                {formatTimestamp(delivery.lastAttemptAt)}
                              </TableCell>
                              {hasFailedDelivery && (
                                <TableCell
                                  className={
                                    delivery.status === 'failed'
                                      ? deliveryClasses.deliveryReasonCell
                                      : deliveryClasses.deliveryCell
                                  }
                                >
                                  {delivery.status === 'failed'
                                    ? formatDeliveryFailureReason(
                                        delivery.reason,
                                      )
                                    : '—'}
                                </TableCell>
                              )}
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </Box>
                  )}

                  {alert.ruleDescription && (
                    <Box style={{ marginTop: 12 }}>
                      <Typography className={classes.metadataTitle}>
                        Rule description
                      </Typography>
                      <Typography
                        variant="body2"
                        className={classes.metadataValue}
                      >
                        {alert.ruleDescription}
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>
            </Collapse>
          </TableCell>
        </TableRow>
      )}
    </>
  );
};
