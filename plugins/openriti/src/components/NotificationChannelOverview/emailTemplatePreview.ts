import { lightTokens } from '@openriti/backstage-design-system';

// Sample alert values matching AlertDetails.ToMap() in the observer.
export const SAMPLE_ALERT_TEMPLATE_VALUES: Readonly<Record<string, string>> = {
  alertName: 'high-error-rate',
  alertTimestamp: '2026-01-15T10:30:00Z',
  alertSeverity: 'critical',
  alertDescription: 'Error rate exceeded 5% over the last 5 minutes',
  alertThreshold: '5',
  alertValue: '8.4',
  alertType: 'log',
  namespace: 'default',
  component: 'checkout-service',
  project: 'ecommerce',
  environment: 'production',
  componentId: 'comp-01945a2b',
  projectId: 'proj-01945a1a',
  environmentId: 'env-01945a00',
  releaseLine: 'main',
  releaseLineId: 'rl-01945a3c',
  incidentEnabled: 'true',
  triggerAiRca: 'false',
  triggerAiCostAnalysis: 'false',
};

const PREVIEW_CSP =
  "default-src 'none'; style-src 'unsafe-inline'; img-src data: https: http:; font-src data:;";

const SECURITY_META_TAGS = [
  '<meta charset="utf-8">',
  `<meta http-equiv="Content-Security-Policy" content="${PREVIEW_CSP}">`,
  '<meta name="referrer" content="no-referrer">',
].join('');

const FRAGMENT_DEFAULT_STYLE = [
  '<style>',
  `html, body { margin: 0; padding: 0; color-scheme: light; background-color: ${lightTokens.common.white}; color: ${lightTokens.text.primary}; }`,
  "body { padding: 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.5; word-wrap: break-word; }",
  '</style>',
].join('');

// Replaces simple `${variable}` placeholders with sample values and leaves
// complex CEL expressions, unknown variables and unclosed placeholders as written.
export function substituteSampleTemplateValues(
  template: string,
  sampleValues: Readonly<Record<string, string>> = SAMPLE_ALERT_TEMPLATE_VALUES,
): string {
  if (!template.includes('${')) {
    return template;
  }

  let result = '';
  let i = 0;

  while (i < template.length) {
    if (template[i] === '$' && template[i + 1] === '{') {
      const start = i;
      let cursor = i + 2;
      let depth = 1;
      let quote: '"' | "'" | null = null;

      while (cursor < template.length && depth > 0) {
        const ch = template[cursor];
        if (quote) {
          if (ch === '\\' && cursor + 1 < template.length) {
            cursor += 2;
            continue;
          }
          if (ch === quote) {
            quote = null;
          }
        } else if (ch === '"' || ch === "'") {
          quote = ch;
        } else if (ch === '{') {
          depth += 1;
        } else if (ch === '}') {
          depth -= 1;
        }
        cursor += 1;
      }

      if (depth === 0) {
        const inner = template.slice(start + 2, cursor - 1).trim();
        if (Object.prototype.hasOwnProperty.call(sampleValues, inner)) {
          result += sampleValues[inner];
        } else {
          result += template.slice(start, cursor);
        }
        i = cursor;
        continue;
      }

      result += template.slice(start);
      break;
    }

    result += template[i];
    i += 1;
  }

  return result;
}

// Wraps HTML fragments or injects CSP/referrer meta tags into full documents
// for rendering inside a sandboxed iframe.
export function buildEmailPreviewDocument(renderedHtml: string): string {
  const headMatch = /<head(?:\s[^>]*)?>/i.exec(renderedHtml);
  if (headMatch) {
    const insertAt = headMatch.index + headMatch[0].length;
    return `${renderedHtml.slice(
      0,
      insertAt,
    )}${SECURITY_META_TAGS}${renderedHtml.slice(insertAt)}`;
  }

  const htmlMatch = /<html(?:\s[^>]*)?>/i.exec(renderedHtml);
  if (htmlMatch) {
    const insertAt = htmlMatch.index + htmlMatch[0].length;
    return `${renderedHtml.slice(
      0,
      insertAt,
    )}<head>${SECURITY_META_TAGS}</head>${renderedHtml.slice(insertAt)}`;
  }

  return `<!DOCTYPE html><html><head>${SECURITY_META_TAGS}${FRAGMENT_DEFAULT_STYLE}</head><body>${renderedHtml}</body></html>`;
}
