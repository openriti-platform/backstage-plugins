import {
  SAMPLE_ALERT_TEMPLATE_VALUES,
  buildEmailPreviewDocument,
  substituteSampleTemplateValues,
} from './emailTemplatePreview';

describe('substituteSampleTemplateValues', () => {
  it('replaces known alert template variables with sample values', () => {
    const rendered = substituteSampleTemplateValues(
      '<h1>${alertName} (${alertSeverity})</h1><p>${alertDescription}</p><p>${component} in ${environment}</p>',
    );

    expect(rendered).toBe(
      `<h1>${SAMPLE_ALERT_TEMPLATE_VALUES.alertName} (${SAMPLE_ALERT_TEMPLATE_VALUES.alertSeverity})</h1>` +
        `<p>${SAMPLE_ALERT_TEMPLATE_VALUES.alertDescription}</p>` +
        `<p>${SAMPLE_ALERT_TEMPLATE_VALUES.component} in ${SAMPLE_ALERT_TEMPLATE_VALUES.environment}</p>`,
    );
  });

  it('trims surrounding whitespace inside variable placeholders', () => {
    expect(substituteSampleTemplateValues('Alert: ${  alertName  }')).toBe(
      `Alert: ${SAMPLE_ALERT_TEMPLATE_VALUES.alertName}`,
    );
  });

  it('preserves unknown variables and complex CEL expressions as written', () => {
    const template =
      '${unknownVar} | ${alertSeverity == "critical" ? "URGENT" : "INFO"} | ${merge({a: 1}, {b: 2})} | ${alertName}';

    expect(substituteSampleTemplateValues(template)).toBe(
      `\${unknownVar} | \${alertSeverity == "critical" ? "URGENT" : "INFO"} | \${merge({a: 1}, {b: 2})} | ${SAMPLE_ALERT_TEMPLATE_VALUES.alertName}`,
    );
  });

  it('handles closing braces inside quoted strings within CEL expressions', () => {
    const template = '${alertName == "}" ? "x" : "y"} - ${environment}';

    expect(substituteSampleTemplateValues(template)).toBe(
      `\${alertName == "}" ? "x" : "y"} - ${SAMPLE_ALERT_TEMPLATE_VALUES.environment}`,
    );
  });

  it('does not resolve Object.prototype properties', () => {
    expect(
      substituteSampleTemplateValues('${constructor} ${toString} ${__proto__}'),
    ).toBe('${constructor} ${toString} ${__proto__}');
  });

  it('leaves unclosed placeholders and plain dollar signs intact', () => {
    expect(
      substituteSampleTemplateValues('Cost: $50 for ${alertName} and ${open'),
    ).toBe(
      `Cost: $50 for ${SAMPLE_ALERT_TEMPLATE_VALUES.alertName} and \${open`,
    );
  });

  it('returns input unchanged when no placeholders exist', () => {
    expect(substituteSampleTemplateValues('<p>Static HTML</p>')).toBe(
      '<p>Static HTML</p>',
    );
  });
});

describe('buildEmailPreviewDocument', () => {
  it('wraps HTML fragments with a restrictive CSP, referrer policy and base styles', () => {
    const doc = buildEmailPreviewDocument('<h1>Hello</h1><p>World</p>');

    expect(doc).toContain('<!DOCTYPE html>');
    expect(doc).toContain('http-equiv="Content-Security-Policy"');
    expect(doc).toContain("default-src 'none'");
    expect(doc).toContain('name="referrer" content="no-referrer"');
    expect(doc).toContain('<body><h1>Hello</h1><p>World</p></body>');
  });

  it('injects security meta tags inside an existing <head> element', () => {
    const doc = buildEmailPreviewDocument(
      '<!DOCTYPE html><html><head><style>h1{color:red}</style></head><body><h1>Alert</h1></body></html>',
    );

    expect(doc).toMatch(
      /<head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy"[^>]+><meta name="referrer" content="no-referrer"><style>h1\{color:red\}<\/style><\/head>/,
    );
  });

  it('injects a <head> with security meta tags when <html> has no <head>', () => {
    const doc = buildEmailPreviewDocument(
      '<html><body><h1>Alert</h1></body></html>',
    );

    expect(doc).toMatch(
      /<html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy"[^>]+><meta name="referrer" content="no-referrer"><\/head><body><h1>Alert<\/h1><\/body><\/html>/,
    );
  });
});
