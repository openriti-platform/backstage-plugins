import { render, screen } from '@testing-library/react';
import { EmailTemplatePreview } from './EmailTemplatePreview';
import { SAMPLE_ALERT_TEMPLATE_VALUES } from './emailTemplatePreview';

describe('EmailTemplatePreview', () => {
  it('renders an isolated sandboxed iframe with sample data substituted', () => {
    render(
      <EmailTemplatePreview bodyTemplate="<h1>${alertName}</h1><p>${alertSeverity == 'critical' ? 'URGENT' : 'INFO'}</p>" />,
    );

    expect(screen.getByText('HTML Preview')).toBeInTheDocument();
    expect(screen.getByText('Preview (sample data)')).toBeInTheDocument();

    const iframe = screen.getByTitle('Email HTML template preview');
    expect(iframe.tagName).toBe('IFRAME');
    expect(iframe).toHaveAttribute('sandbox', '');
    expect(iframe).toHaveAttribute('referrerpolicy', 'no-referrer');

    const srcDoc = iframe.getAttribute('srcdoc') ?? '';
    expect(srcDoc).toContain(
      `<h1>${SAMPLE_ALERT_TEMPLATE_VALUES.alertName}</h1>`,
    );
    expect(srcDoc).toContain(
      "<p>${alertSeverity == 'critical' ? 'URGENT' : 'INFO'}</p>",
    );
    expect(srcDoc).toContain("default-src 'none'");
  });

  it('renders the sample-substituted subject when subjectTemplate is provided', () => {
    render(
      <EmailTemplatePreview
        subjectTemplate="[${alertSeverity}] ${alertName} - ${customExpr()}"
        bodyTemplate="<p>Body</p>"
      />,
    );

    expect(screen.getByText('Subject')).toBeInTheDocument();
    expect(
      screen.getByText(
        `[${SAMPLE_ALERT_TEMPLATE_VALUES.alertSeverity}] ${SAMPLE_ALERT_TEMPLATE_VALUES.alertName} - \${customExpr()}`,
      ),
    ).toBeInTheDocument();
  });

  it('omits the subject row when subjectTemplate is not passed', () => {
    render(<EmailTemplatePreview bodyTemplate="<p>Body</p>" />);

    expect(screen.queryByText('Subject')).not.toBeInTheDocument();
  });

  it('shows the empty state instead of an iframe when bodyTemplate is blank', () => {
    render(
      <EmailTemplatePreview
        bodyTemplate="   "
        emptyMessage="No HTML body template configured."
      />,
    );

    expect(
      screen.getByText('No HTML body template configured.'),
    ).toBeInTheDocument();
    expect(
      screen.queryByTitle('Email HTML template preview'),
    ).not.toBeInTheDocument();
  });
});
