import { useDeferredValue, useMemo } from 'react';
import { Box, Typography } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { lightTokens, darkTokens } from '@openriti/backstage-design-system';
import {
  buildEmailPreviewDocument,
  substituteSampleTemplateValues,
} from './emailTemplatePreview';

const useStyles = makeStyles(theme => {
  const tokens = theme.palette.type === 'dark' ? darkTokens : lightTokens;
  return {
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      border: `1px solid ${tokens.border.default}`,
      borderRadius: theme.shape.borderRadius,
      overflow: 'hidden',
      backgroundColor: theme.palette.background.paper,
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing(1),
      padding: theme.spacing(1, 1.5),
      backgroundColor: theme.palette.background.default,
      borderBottom: `1px solid ${tokens.border.subtle}`,
    },
    title: {
      fontSize: theme.typography.body2.fontSize,
      fontWeight: 600,
      color: theme.palette.text.primary,
    },
    sampleBadge: {
      fontSize: theme.typography.caption.fontSize,
      fontWeight: 600,
      padding: theme.spacing(0.125, 0.75),
      borderRadius: theme.spacing(0.5),
      backgroundColor: tokens.statusBackground.info,
      color: tokens.status.info,
      whiteSpace: 'nowrap',
    },
    subjectRow: {
      display: 'flex',
      alignItems: 'baseline',
      gap: theme.spacing(1),
      padding: theme.spacing(1, 1.5),
      borderBottom: `1px solid ${tokens.border.subtle}`,
      backgroundColor: theme.palette.background.paper,
    },
    subjectLabel: {
      fontSize: theme.typography.caption.fontSize,
      fontWeight: 600,
      color: theme.palette.text.secondary,
      flexShrink: 0,
    },
    subjectValue: {
      fontSize: theme.typography.body2.fontSize,
      color: theme.palette.text.primary,
      wordBreak: 'break-word',
    },
    iframe: {
      width: '100%',
      flex: 1,
      border: 'none',
      display: 'block',
      backgroundColor: lightTokens.common.white,
    },
    emptyState: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing(2),
      textAlign: 'center',
      color: theme.palette.text.secondary,
      fontSize: theme.typography.body2.fontSize,
    },
    footer: {
      padding: theme.spacing(0.75, 1.5),
      borderTop: `1px solid ${tokens.border.subtle}`,
      backgroundColor: theme.palette.background.default,
    },
  };
});

export interface EmailTemplatePreviewProps {
  bodyTemplate: string;
  subjectTemplate?: string;
  title?: string;
  emptyMessage?: string;
  minHeight?: number;
}

export const EmailTemplatePreview = ({
  bodyTemplate,
  subjectTemplate,
  title = 'HTML Preview',
  emptyMessage = 'Enter an HTML body template to see a preview.',
  minHeight = 220,
}: EmailTemplatePreviewProps) => {
  const classes = useStyles();
  const deferredBody = useDeferredValue(bodyTemplate);

  const renderedSubject = useMemo(
    () =>
      subjectTemplate !== undefined
        ? substituteSampleTemplateValues(subjectTemplate)
        : undefined,
    [subjectTemplate],
  );

  const hasBody = deferredBody.trim().length > 0;

  const previewDoc = useMemo(() => {
    if (!hasBody) {
      return '';
    }
    return buildEmailPreviewDocument(
      substituteSampleTemplateValues(deferredBody),
    );
  }, [deferredBody, hasBody]);

  return (
    <Box className={classes.container}>
      <Box className={classes.header}>
        <Typography className={classes.title}>{title}</Typography>
        <span className={classes.sampleBadge}>Preview (sample data)</span>
      </Box>

      {renderedSubject !== undefined && (
        <Box className={classes.subjectRow}>
          <Typography className={classes.subjectLabel}>Subject</Typography>
          <Typography className={classes.subjectValue}>
            {renderedSubject || '—'}
          </Typography>
        </Box>
      )}

      {hasBody ? (
        <iframe
          title="Email HTML template preview"
          sandbox=""
          referrerPolicy="no-referrer"
          srcDoc={previewDoc}
          className={classes.iframe}
          style={{ minHeight }}
        />
      ) : (
        <Box className={classes.emptyState} style={{ minHeight }}>
          <Typography variant="body2" color="textSecondary">
            {emptyMessage}
          </Typography>
        </Box>
      )}

      <Box className={classes.footer}>
        <Typography variant="caption" color="textSecondary">
          Template variables are filled with sample alert data. Expressions that
          cannot be evaluated in the browser are shown as written.
        </Typography>
      </Box>
    </Box>
  );
};
