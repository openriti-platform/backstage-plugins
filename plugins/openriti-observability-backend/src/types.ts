import type { ObservabilityComponents } from '@openriti/openriti-client-node';

export type ResourceMetricsTimeSeries =
  ObservabilityComponents['schemas']['ResourceMetricsTimeSeries'];

export type ComponentMetricsTimeSeries =
  ObservabilityComponents['schemas']['ResourceMetricsTimeSeries'] &
    ObservabilityComponents['schemas']['HttpMetricsTimeSeries'];
